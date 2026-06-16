import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import { Users, Activity, AlertTriangle, ShieldAlert } from 'lucide-react';
import { SectionHeader, GlassPanel, StatCard, Pill } from '../components/common/Common';
import { adminUsers, adminAnalytics, safetyZones } from '../utils/mockData';

export default function AdminDashboard() {
  const activeUsers = adminUsers.filter((u) => u.status === 'active').length;
  const highRiskZones = safetyZones.filter((z) => z.riskLevel === 'high-risk').length;

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Module 9 — Admin Dashboard"
        title="Platform Control Center"
        description="Manage users, view traffic analytics, monitor incidents, and oversee safety reports."
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="Total Users" value={adminUsers.length} icon={<Users size={20} />} accent="cyan" />
        <StatCard label="Active Users" value={activeUsers} icon={<Activity size={20} />} accent="violet" />
        <StatCard label="Open Incidents" value={adminAnalytics.incidentsByType.reduce((a, b) => a + b.count, 0)} icon={<AlertTriangle size={20} />} accent="amber" />
        <StatCard label="High-Risk Zones" value={highRiskZones} icon={<ShieldAlert size={20} />} accent="rose" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <GlassPanel>
          <h3 className="font-display mb-1 text-base font-semibold text-slate-50">Daily Active Users</h3>
          <p className="mb-4 text-xs text-slate-500">Platform engagement over the past week</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={adminAnalytics.dailyActiveUsers}>
                <defs>
                  <linearGradient id="dauGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38E8E0" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#38E8E0" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="day" tick={{ fill: '#94A3B8', fontSize: 11 }} />
                <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ background: '#10162A', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: '#E2E8F0' }}
                />
                <Area type="monotone" dataKey="users" stroke="#38E8E0" fill="url(#dauGradient)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassPanel>

        <GlassPanel>
          <h3 className="font-display mb-1 text-base font-semibold text-slate-50">Incidents by Type</h3>
          <p className="mb-4 text-xs text-slate-500">Reported across the city this week</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={adminAnalytics.incidentsByType}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="type" tick={{ fill: '#94A3B8', fontSize: 11 }} />
                <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ background: '#10162A', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: '#E2E8F0' }}
                />
                <Bar dataKey="count" fill="#9D6BFF" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassPanel>
      </div>

      <GlassPanel>
        <h3 className="font-display mb-1 text-base font-semibold text-slate-50">Safety Reports by Zone</h3>
        <p className="mb-4 text-xs text-slate-500">User-submitted safety reports requiring review</p>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={adminAnalytics.safetyReports} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis type="number" tick={{ fill: '#94A3B8', fontSize: 11 }} />
              <YAxis type="category" dataKey="zone" width={140} tick={{ fill: '#94A3B8', fontSize: 11 }} />
              <Tooltip
                contentStyle={{ background: '#10162A', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: '#E2E8F0' }}
              />
              <Bar dataKey="reports" fill="#FF5C7A" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassPanel>

      <GlassPanel>
        <h3 className="font-display mb-4 text-base font-semibold text-slate-50">User Management</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/5 text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-3 py-2 font-medium">Name</th>
                <th className="px-3 py-2 font-medium">Email</th>
                <th className="px-3 py-2 font-medium">Role</th>
                <th className="px-3 py-2 font-medium">Trips</th>
                <th className="px-3 py-2 font-medium">Joined</th>
                <th className="px-3 py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {adminUsers.map((u) => (
                <tr key={u.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                  <td className="px-3 py-3 font-medium text-slate-100">{u.name}</td>
                  <td className="px-3 py-3 text-slate-400">{u.email}</td>
                  <td className="px-3 py-3">
                    <Pill color={u.role === 'admin' ? 'violet' : 'cyan'}>{u.role}</Pill>
                  </td>
                  <td className="px-3 py-3 font-mono-data text-slate-300">{u.trips}</td>
                  <td className="px-3 py-3 text-slate-400">{u.joined}</td>
                  <td className="px-3 py-3">
                    <Pill color={u.status === 'active' ? 'green' : 'rose'}>{u.status}</Pill>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassPanel>
    </div>
  );
}

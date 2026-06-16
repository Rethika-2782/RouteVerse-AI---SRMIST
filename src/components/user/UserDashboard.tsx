import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { Route, MapPin, Wallet, Leaf, TrendingDown, Clock, ShieldCheck, type LucideIcon } from 'lucide-react';
import { SectionHeader, GlassPanel, StatCard } from '../common/Common';
import { userStats, smartInsights } from '../../utils/mockData';
import { formatCurrency } from '../../utils/helpers';

const PIE_COLORS = ['#38E8E0', '#9D6BFF', '#FF5C7A', '#FFB454', '#5CFF8F'];

const INSIGHT_ICONS: Record<string, LucideIcon> = {
  TrendingDown,
  Clock,
  Leaf,
  ShieldCheck,
};

export default function UserDashboard() {
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Module 8 — User Dashboard"
        title="Your Travel Statistics"
        description="A summary of your trips, savings, environmental impact and AI-generated insights."
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="Trips Completed" value={userStats.tripsCompleted} icon={<Route size={20} />} accent="cyan" />
        <StatCard label="Total Distance" value={userStats.totalDistanceKm} suffix="km" icon={<MapPin size={20} />} accent="violet" />
        <StatCard label="Money Saved" value={formatCurrency(userStats.moneySaved)} icon={<Wallet size={20} />} accent="amber" />
        <StatCard label="CO₂ Saved" value={userStats.co2SavedKg} suffix="kg" icon={<Leaf size={20} />} accent="cyan" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <GlassPanel className="lg:col-span-2">
          <h3 className="font-display mb-1 text-base font-semibold text-slate-50">Weekly Activity</h3>
          <p className="mb-4 text-xs text-slate-500">Trips and distance traveled per day</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={userStats.weeklyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="day" tick={{ fill: '#94A3B8', fontSize: 11 }} />
                <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ background: '#10162A', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: '#E2E8F0' }}
                />
                <Bar dataKey="trips" name="Trips" fill="#38E8E0" radius={[4, 4, 0, 0]} />
                <Bar dataKey="distance" name="Distance (km)" fill="#9D6BFF" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassPanel>

        <GlassPanel>
          <h3 className="font-display mb-1 text-base font-semibold text-slate-50">Mode Breakdown</h3>
          <p className="mb-4 text-xs text-slate-500">Your transport mode usage</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={userStats.modeBreakdown}
                  dataKey="value"
                  nameKey="mode"
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={2}
                >
                  {userStats.modeBreakdown.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} stroke="none" />
                  ))}
                </Pie>
                <Legend wrapperStyle={{ fontSize: 11, color: '#94A3B8' }} />
                <Tooltip
                  contentStyle={{ background: '#10162A', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: '#E2E8F0' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </GlassPanel>
      </div>

      <GlassPanel>
        <h3 className="font-display mb-4 text-base font-semibold text-slate-50">Smart Insights</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {smartInsights.map((insight) => {
            const Icon = INSIGHT_ICONS[insight.icon] ?? TrendingDown;
            return (
              <div key={insight.id} className="flex items-start gap-3 rounded-xl border border-violet-glow/20 bg-violet-glow/5 p-3.5">
                <Icon size={16} className="mt-0.5 shrink-0 text-violet-glow" />
                <p className="text-sm text-slate-300">{insight.message}</p>
              </div>
            );
          })}
        </div>
      </GlassPanel>
    </div>
  );
}

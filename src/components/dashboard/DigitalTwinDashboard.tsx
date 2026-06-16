import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { AlertTriangle, Construction, CalendarClock, Car, Activity, type LucideIcon } from "lucide-react";
import { SectionHeader, GlassPanel, Pill } from '../common/Common';
import TrafficLayer from './TrafficLayer';
import HeatmapView from './HeatmapView';
import { trafficSegments, congestionPredictions, cityIncidents } from '../../utils/mockData';
import type { CityIncident } from '../../utils/types';

const INCIDENT_ICONS: Record<CityIncident['type'], LucideIcon> = {
  accident: Car,
  roadblock: AlertTriangle,
  event: CalendarClock,
  construction: Construction,
};

const SEVERITY_PILL: Record<CityIncident['severity'], 'green' | 'amber' | 'rose'> = {
  low: 'green',
  medium: 'amber',
  high: 'rose',
};

export default function DigitalTwinDashboard() {
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Module 3 — Digital Twin City Dashboard"
        title="Live City Model"
        description="Real-time traffic layers, congestion forecasts, incident tracking and heatmaps for the Chennai metro area."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <GlassPanel className="lg:col-span-2">
          <div className="mb-4 flex items-center gap-2">
            <Activity size={16} className="text-cyan-glow" />
            <h3 className="font-display text-base font-semibold text-slate-50">Live Traffic Layer</h3>
          </div>
          <TrafficLayer segments={trafficSegments} />
        </GlassPanel>

        <GlassPanel>
          <h3 className="font-display mb-4 text-base font-semibold text-slate-50">Incident Layer</h3>
          <div className="space-y-2.5">
            {cityIncidents.map((inc) => {
              const Icon = INCIDENT_ICONS[inc.type];
              return (
                <div key={inc.id} className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2">
                      <Icon size={15} className="mt-0.5 shrink-0 text-violet-glow" />
                      <div>
                        <p className="text-sm font-medium text-slate-100">{inc.title}</p>
                        <p className="text-xs text-slate-500">{inc.location}</p>
                      </div>
                    </div>
                    <Pill color={SEVERITY_PILL[inc.severity]}>{inc.severity}</Pill>
                  </div>
                  <p className="mt-1.5 text-[11px] text-slate-500">{inc.reportedAt}</p>
                </div>
              );
            })}
          </div>
        </GlassPanel>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <GlassPanel>
          <h3 className="font-display mb-1 text-base font-semibold text-slate-50">Prediction Layer</h3>
          <p className="mb-4 text-xs text-slate-500">Forecasted congestion (%) over next 15 / 30 / 60 minutes</p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={transformPredictions()}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="horizon" tick={{ fill: '#94A3B8', fontSize: 11 }} />
                <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ background: '#10162A', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: '#E2E8F0' }}
                />
                <Legend wrapperStyle={{ fontSize: 11, color: '#94A3B8' }} />
                {congestionPredictions.map((p, i) => (
                  <Line
                    key={p.area}
                    type="monotone"
                    dataKey={p.area}
                    stroke={['#38E8E0', '#9D6BFF', '#FFB454', '#FF5C7A', '#5CFF8F'][i % 5]}
                    strokeWidth={2}
                    dot={{ r: 3 }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassPanel>

        <GlassPanel>
          <h3 className="font-display mb-1 text-base font-semibold text-slate-50">Heatmaps</h3>
          <p className="mb-4 text-xs text-slate-500">Traffic, crowd density, and safety overlays across the grid</p>
          <HeatmapView />
        </GlassPanel>
      </div>
    </div>
  );
}

function transformPredictions() {
  const horizons = [
    { key: 'current', label: 'Now' },
    { key: 'in15', label: '+15 min' },
    { key: 'in30', label: '+30 min' },
    { key: 'in60', label: '+60 min' },
  ] as const;

  return horizons.map((h) => {
    const row: Record<string, number | string> = { horizon: h.label };
    for (const p of congestionPredictions) {
      row[p.area] = p[h.key];
    }
    return row;
  });
}

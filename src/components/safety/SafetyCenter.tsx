import { ShieldAlert, MapPinned } from 'lucide-react';
import { SectionHeader, GlassPanel, ScoreRing } from '../common/Common';
import SafetyScore from './SafetyScore';
import SOSSystem from './SOSSystem';
import { safetyZones, mockRoutes } from '../../utils/mockData';

export default function SafetyCenter() {
  const highRisk = safetyZones.filter((z) => z.riskLevel === 'high-risk');
  const safestRoute = [...mockRoutes].sort((a, b) => b.safetyScore - a.safetyScore)[0];

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Module 5 — Women Safety System"
        title="Safety Center"
        description="Live safety scores, safe-route recommendations, SOS system and high-risk zone detection."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Safe route recommendation */}
        <GlassPanel className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-base font-semibold text-slate-50">Recommended Safe Route</h3>
            <ScoreRing score={safestRoute.safetyScore} label="Safety Score" size={56} />
          </div>
          <div className="rounded-xl border border-cyan-glow/20 bg-cyan-glow/5 p-4">
            <p className="text-sm font-medium text-slate-100">{safestRoute.name}</p>
            <p className="mt-1 text-xs text-slate-400">{safestRoute.explanation}</p>
            <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-400">
              <span>ETA: <span className="text-slate-200">{safestRoute.eta}</span></span>
              <span>Cost: <span className="text-slate-200">₹{safestRoute.totalCost}</span></span>
              <span>Reliability: <span className="text-cyan-glow">{safestRoute.reliabilityScore}/100</span></span>
            </div>
          </div>

          <h3 className="font-display mb-3 mt-6 text-base font-semibold text-slate-50">Zone Safety Scores</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {safetyZones.map((zone) => (
              <SafetyScore key={zone.id} zone={zone} />
            ))}
          </div>
        </GlassPanel>

        {/* SOS Panel */}
        <GlassPanel>
          <h3 className="font-display mb-1 text-base font-semibold text-slate-50">SOS System</h3>
          <p className="mb-4 text-xs text-slate-500">Emergency button with location sharing & contact alerts</p>
          <SOSSystem />
        </GlassPanel>
      </div>

      {/* High risk zones */}
      <GlassPanel>
        <div className="mb-4 flex items-center gap-2">
          <ShieldAlert size={16} className="text-rose-glow" />
          <h3 className="font-display text-base font-semibold text-slate-50">High-Risk Zone Detection</h3>
        </div>
        <p className="mb-4 text-sm text-slate-400">
          These zones are automatically avoided when planning routes after dark.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {highRisk.map((zone) => (
            <div key={zone.id} className="flex items-start gap-3 rounded-xl border border-rose-glow/30 bg-rose-glow/5 p-3.5">
              <MapPinned size={16} className="mt-0.5 shrink-0 text-rose-glow" />
              <div>
                <p className="text-sm font-medium text-slate-100">{zone.name}</p>
                <p className="mt-0.5 text-xs text-slate-400">
                  Safety score {zone.score}/100 — poor lighting, low crowd density at night.
                </p>
              </div>
            </div>
          ))}
        </div>
      </GlassPanel>
    </div>
  );
}

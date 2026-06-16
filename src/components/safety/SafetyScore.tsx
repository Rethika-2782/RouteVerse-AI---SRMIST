import type { SafetyZone } from '../../utils/types';
import { riskColor, scoreColor } from '../../utils/helpers';
import { ScoreRing } from '../common/Common';

const RISK_LABELS: Record<SafetyZone['riskLevel'], string> = {
  safe: 'Safe',
  caution: 'Use Caution',
  'high-risk': 'High Risk',
};

const LEVEL_LABELS: Record<string, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  poor: 'Poor',
  moderate: 'Moderate',
  good: 'Good',
};

export default function SafetyScore({ zone }: { zone: SafetyZone }) {
  return (
    <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-100">{zone.name}</p>
          <span className={`mt-1.5 inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${riskColor(zone.riskLevel)}`}>
            {RISK_LABELS[zone.riskLevel]}
          </span>
        </div>
        <ScoreRing score={zone.score} size={52} />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        <Factor label="Crime" value={LEVEL_LABELS[zone.crimeRate]} />
        <Factor label="Lighting" value={LEVEL_LABELS[zone.lighting]} />
        <Factor label="Crowd" value={LEVEL_LABELS[zone.crowdDensity]} />
      </div>
    </div>
  );
}

function Factor({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-white/[0.02] py-1.5">
      <p className="text-xs font-medium text-slate-200">{value}</p>
      <p className="text-[10px] uppercase tracking-wide text-slate-500">{label}</p>
    </div>
  );
}

export function safetyScoreColorClass(score: number) {
  return scoreColor(score);
}

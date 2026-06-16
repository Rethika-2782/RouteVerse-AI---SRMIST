import { TrainFront, Bus, Train, Users, type LucideIcon } from 'lucide-react';
import type { TransitVehicle } from '../../utils/types';
import { Pill } from '../common/Common';

const TYPE_ICON: Record<TransitVehicle['type'], LucideIcon> = {
  metro: TrainFront,
  bus: Bus,
  train: Train,
};

const STATUS_PILL: Record<TransitVehicle['status'], 'green' | 'amber' | 'rose'> = {
  'on-time': 'green',
  delayed: 'amber',
  cancelled: 'rose',
};

const OCCUPANCY_LABEL: Record<TransitVehicle['occupancy'], string> = {
  low: 'Low occupancy',
  medium: 'Medium occupancy',
  high: 'High occupancy',
};

export default function LiveTracking({ vehicles }: { vehicles: TransitVehicle[] }) {
  return (
    <div className="space-y-2.5">
      {vehicles.map((v) => {
        const Icon = TYPE_ICON[v.type];
        return (
          <div key={v.id} className="rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-glow/10 text-cyan-glow">
                  <Icon size={17} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-100">{v.line}</p>
                  <p className="text-xs text-slate-500">
                    {v.currentStation} → {v.nextStation}
                  </p>
                </div>
              </div>
              <Pill color={STATUS_PILL[v.status]}>
                {v.status === 'delayed' ? `+${v.delayMinutes} min` : v.status}
              </Pill>
            </div>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="font-mono-data text-slate-300">
                ETA <span className="text-cyan-glow">{v.etaMinutes} min</span>
              </span>
              <span className="flex items-center gap-1 text-slate-400">
                <Users size={12} />
                {OCCUPANCY_LABEL[v.occupancy]}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

import { NavLink } from 'react-router-dom';
import {
  Route as RouteIcon,
  LayoutDashboard,
  TrainFront,
  ShieldAlert,
  Mic,
  Siren,
  User,
  Settings,
  Compass,
  X,
  type LucideIcon,
} from 'lucide-react';
import { NAV_ITEMS, APP_NAME } from '../../utils/constants';

const ICONS: Record<string, LucideIcon> = {
  Route: RouteIcon,
  LayoutDashboard,
  TrainFront,
  ShieldAlert,
  Mic,
  Siren,
  User,
  Settings,
};

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      {open && (
        <div className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={onClose} aria-hidden="true" />
      )}
      <aside className={`fixed lg:sticky top-0 z-40 h-screen w-72 shrink-0 transform transition-transform duration-300 lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="glass-strong city-grid flex h-full flex-col border-r border-white/5 p-5">
          <div className="mb-8 flex items-center justify-between">
            <a href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-glow to-violet-glow shadow-glow-cyan">
                <Compass size={20} className="text-base-950" strokeWidth={2.5} />
              </div>
              <div className="font-display">
                <p className="text-sm font-semibold leading-none text-slate-50">{APP_NAME}</p>
                <p className="text-[10px] font-mono-data uppercase tracking-widest text-cyan-glow/70">Digital Twin City</p>
              </div>
            </a>
            <button onClick={onClose} className="rounded-md p-1 text-slate-400 hover:text-slate-100 lg:hidden" aria-label="Close menu">
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto">
            {NAV_ITEMS.map((item) => {
              const Icon = ICONS[item.icon];
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-cyan-glow/10 text-cyan-glow shadow-[inset_0_0_0_1px_rgba(56,232,224,0.25)]'
                        : 'text-slate-400 hover:bg-white/5 hover:text-slate-100'
                    }`
                  }
                >
                  {Icon && <Icon size={18} className="shrink-0" />}
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="mt-4 rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
            <p className="font-mono-data text-[10px] uppercase tracking-widest text-violet-glow/80">System Status</p>
            <div className="mt-2 flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-glow opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-glow" />
              </span>
              <p className="text-xs text-slate-300">All systems operational</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

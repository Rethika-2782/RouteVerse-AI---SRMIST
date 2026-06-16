import { useState } from 'react';
import { Menu, Bell, Search, ChevronDown } from 'lucide-react';
import { notifications } from '../../utils/mockData';

interface HeaderProps {
  onMenuClick: () => void;
  title: string;
  subtitle?: string;
}

export default function Header({ onMenuClick, title, subtitle }: HeaderProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <header className="glass sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-white/5 px-4 py-3.5 sm:px-6">
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onMenuClick}
          className="rounded-md p-1.5 text-slate-400 hover:bg-white/5 hover:text-slate-100 lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
        <div className="min-w-0">
          <h1 className="font-display truncate text-base font-semibold text-slate-50 sm:text-lg">{title}</h1>
          {subtitle && <p className="truncate text-xs text-slate-500">{subtitle}</p>}
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <div className="relative hidden md:block">
          <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search routes, stations..."
            className="w-56 rounded-lg border border-white/5 bg-white/[0.03] py-2 pl-9 pr-3 text-sm text-slate-200 placeholder:text-slate-500 focus:border-cyan-glow/40 focus:outline-none"
          />
        </div>

        <div className="relative">
          <button
            onClick={() => setNotifOpen((o) => !o)}
            className="relative rounded-md p-2 text-slate-400 hover:bg-white/5 hover:text-slate-100"
            aria-label="Notifications"
          >
            <Bell size={18} />
            {unread > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-rose-glow shadow-glow-rose" />
            )}
          </button>

          {notifOpen && (
            <div className="glass-strong absolute right-0 top-full mt-2 w-80 rounded-xl border border-white/5 p-2 shadow-2xl">
              <p className="px-2 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Notifications
              </p>
              <div className="max-h-80 space-y-1 overflow-y-auto">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`rounded-lg p-2.5 text-sm ${n.read ? 'opacity-60' : ''} hover:bg-white/5`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-medium text-slate-100">{n.title}</p>
                      <span className="shrink-0 text-[10px] text-slate-500">{n.time}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-400">{n.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <button className="flex items-center gap-2 rounded-lg border border-white/5 bg-white/[0.03] px-2 py-1.5 hover:bg-white/5">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-violet-glow to-cyan-glow text-xs font-semibold text-base-950">
            AI
          </div>
          <span className="hidden text-sm text-slate-300 sm:inline">Aarav</span>
          <ChevronDown size={14} className="hidden text-slate-500 sm:inline" />
        </button>
      </div>
    </header>
  );
}

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Compass,
  ArrowRight,
  Route as RouteIcon,
  ShieldAlert,
  Mic,
  LayoutDashboard,
  TrainFront,
  Siren,
  Zap,
  Leaf,
  Clock,
} from 'lucide-react';
import { APP_NAME } from '../utils/constants';

const FEATURES = [
  {
    icon: RouteIcon,
    title: 'AI Journey Planner',
    desc: 'Compares metro, bus, train, cab, auto, walk & bike combinations and ranks them by time, cost, comfort, and safety.',
    accent: 'cyan',
  },
  {
    icon: LayoutDashboard,
    title: 'Digital Twin Dashboard',
    desc: 'A live virtual model of the city — traffic layers, congestion forecasts, and incident tracking in real time.',
    accent: 'violet',
  },
  {
    icon: TrainFront,
    title: 'Transit Intelligence',
    desc: 'Live ETAs for metro, bus and train with automatic AI rerouting the moment a delay is detected.',
    accent: 'cyan',
  },
  {
    icon: ShieldAlert,
    title: 'Women Safety System',
    desc: 'Every route carries a 0–100 safety score, with SOS alerts and automatic avoidance of high-risk zones.',
    accent: 'rose',
  },
  {
    icon: Mic,
    title: 'Voice Assistant',
    desc: '"Take me to Chennai Central" — speak naturally, and RouteVerse plans and reads back your route.',
    accent: 'violet',
  },
  {
    icon: Siren,
    title: 'Emergency Navigation',
    desc: 'One tap to the nearest hospital, police station, or fire station — speed-optimized, no compromises.',
    accent: 'amber',
  },
];

const STATS = [
  { value: '3.2M+', label: 'Routes analyzed daily', icon: RouteIcon },
  { value: '94%', label: 'AI route accuracy', icon: Zap },
  { value: '186kg', label: 'Avg. CO₂ saved / user / yr', icon: Leaf },
  { value: '18min', label: 'Avg. time saved per trip', icon: Clock },
];

const accentClasses: Record<string, string> = {
  cyan: 'text-cyan-glow bg-cyan-glow/10 group-hover:shadow-glow-cyan',
  violet: 'text-violet-glow bg-violet-glow/10 group-hover:shadow-glow-violet',
  rose: 'text-rose-glow bg-rose-glow/10 group-hover:shadow-glow-rose',
  amber: 'text-amber-glow bg-amber-glow/10',
};

export default function LandingPage() {
  return (
    <div className="relative overflow-x-hidden">
      {/* Ambient signature background: animated digital-twin grid with scanning pulse */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="city-grid absolute inset-0 opacity-40" />
        <div className="absolute inset-x-0 top-0 h-[40%] bg-gradient-to-b from-violet-glow/10 to-transparent" />
        <motion.div
          className="absolute left-0 right-0 h-32 bg-gradient-to-b from-cyan-glow/10 via-cyan-glow/5 to-transparent"
          animate={{ y: ['-10%', '110%'] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-violet-glow/10 blur-3xl" />
        <div className="absolute -right-32 top-1/2 h-96 w-96 rounded-full bg-cyan-glow/10 blur-3xl" />
      </div>

      {/* Nav */}
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-glow to-violet-glow shadow-glow-cyan">
            <Compass size={20} className="text-base-950" strokeWidth={2.5} />
          </div>
          <span className="font-display text-lg font-semibold text-slate-50">{APP_NAME}</span>
        </div>
        <Link
          to="/planner"
          className="group flex items-center gap-2 rounded-lg border border-cyan-glow/30 bg-cyan-glow/5 px-4 py-2 text-sm font-medium text-cyan-glow transition hover:bg-cyan-glow/10"
        >
          Open App
          <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
        </Link>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pt-16 pb-24 sm:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="font-mono-data mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-cyan-glow">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-glow opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-glow" />
            </span>
            Digital Twin City Intelligence — Live
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight text-slate-50 sm:text-6xl">
            Travel <span className="text-gradient">Smarter</span>.<br />
            Travel <span className="text-gradient">Safer</span>.<br />
            Travel with AI.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-slate-400 sm:text-lg">
            RouteVerse AI fuses metro, bus, train, cab, auto, walking and cycling into one
            intelligent plan — scored for time, cost, comfort, carbon footprint, and safety.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/planner"
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-glow to-violet-glow px-6 py-3 text-sm font-semibold text-base-950 shadow-glow-cyan transition hover:opacity-90 sm:w-auto"
            >
              Plan Your Journey
              <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </Link>
            <Link
              to="/digital-twin"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10 sm:w-auto"
            >
              View City Dashboard
            </Link>
          </div>
        </motion.div>

        {/* Live route demo card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="glass-strong mx-auto mt-16 max-w-3xl rounded-2xl border border-white/5 p-5 sm:p-6"
        >
          <div className="mb-4 flex items-center justify-between">
            <p className="font-mono-data text-[11px] uppercase tracking-widest text-violet-glow">
              Live Route Demo
            </p>
            <Pill text="AI Ranked" />
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <DemoRoute name="Route A" mode="Metro + Walk" eta="34 min" cost="₹35" safety={88} highlight />
            <DemoRoute name="Route B" mode="Bus + Cab" eta="44 min" cost="₹128" safety={74} />
            <DemoRoute name="Route C" mode="Train + Auto" eta="36 min" cost="₹120" safety={81} />
          </div>
          <p className="mt-4 text-center text-xs text-slate-500">
            Recommended: Route A — metro congestion is 40% lower than usual right now.
          </p>
        </motion.div>
      </section>

      {/* AI Stats */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-20">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass rounded-2xl border border-white/5 p-4 text-center sm:p-5"
            >
              <s.icon size={20} className="mx-auto mb-2 text-cyan-glow" />
              <p className="font-display text-2xl font-bold text-slate-50 sm:text-3xl">{s.value}</p>
              <p className="mt-1 text-xs text-slate-400">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Feature showcase */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-24">
        <div className="mb-10 text-center">
          <p className="font-mono-data mb-2 text-[11px] uppercase tracking-[0.2em] text-cyan-glow/80">
            Platform Modules
          </p>
          <h2 className="font-display text-3xl font-bold text-slate-50 sm:text-4xl">
            One city. Every mode. One AI.
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group glass rounded-2xl border border-white/5 p-5 transition hover:border-white/10"
            >
              <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl transition ${accentClasses[f.accent]}`}>
                <f.icon size={20} />
              </div>
              <h3 className="font-display text-base font-semibold text-slate-50">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 mx-auto max-w-4xl px-6 pb-24 text-center">
        <div className="glass-strong rounded-3xl border border-white/5 p-10">
          <h2 className="font-display text-2xl font-bold text-slate-50 sm:text-3xl">
            Your city, modeled in real time.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400">
            Jump into the prototype — explore the journey planner, digital twin dashboard, and safety center.
          </p>
          <Link
            to="/planner"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-glow to-violet-glow px-6 py-3 text-sm font-semibold text-base-950 shadow-glow-cyan transition hover:opacity-90"
          >
            Launch RouteVerse AI
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}

function Pill({ text }: { text: string }) {
  return (
    <span className="rounded-full border border-cyan-glow/30 bg-cyan-glow/10 px-2.5 py-0.5 text-[10px] font-medium text-cyan-glow">
      {text}
    </span>
  );
}

function DemoRoute({
  name,
  mode,
  eta,
  cost,
  safety,
  highlight,
}: {
  name: string;
  mode: string;
  eta: string;
  cost: string;
  safety: number;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-3.5 transition ${
        highlight ? 'border-cyan-glow/40 bg-cyan-glow/5 shadow-glow-cyan' : 'border-white/5 bg-white/[0.02]'
      }`}
    >
      <div className="flex items-center justify-between">
        <p className="font-display text-sm font-semibold text-slate-50">{name}</p>
        {highlight && <Pill text="Best" />}
      </div>
      <p className="mt-1 text-xs text-slate-400">{mode}</p>
      <div className="mt-3 flex items-center justify-between text-xs">
        <span className="font-mono-data text-slate-300">{eta}</span>
        <span className="font-mono-data text-slate-300">{cost}</span>
        <span className="font-mono-data text-cyan-glow">{safety} safety</span>
      </div>
    </div>
  );
}

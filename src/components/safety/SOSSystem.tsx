import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Siren, MapPin, Users, CheckCircle2, Phone } from 'lucide-react';
import { emergencyContacts } from '../../utils/mockData';

export default function SOSSystem() {
  const [triggered, setTriggered] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const handleTrigger = () => {
    if (!confirming) {
      setConfirming(true);
      return;
    }
    setTriggered(true);
    setConfirming(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col items-center gap-3 py-4">
        <motion.button
          onClick={handleTrigger}
          whileTap={{ scale: 0.95 }}
          className={`relative flex h-28 w-28 items-center justify-center rounded-full border-2 text-base font-bold transition-all ${
            triggered
              ? 'border-cyan-glow bg-cyan-glow/10 text-cyan-glow shadow-glow-cyan'
              : confirming
              ? 'border-rose-glow bg-rose-glow/20 text-rose-glow shadow-glow-rose'
              : 'border-rose-glow/50 bg-rose-glow/10 text-rose-glow shadow-glow-rose'
          }`}
        >
          {!triggered && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-glow opacity-20" />
          )}
          <span className="relative flex flex-col items-center gap-1">
            {triggered ? <CheckCircle2 size={28} /> : <Siren size={28} />}
            {triggered ? 'Sent' : confirming ? 'Tap to confirm' : 'SOS'}
          </span>
        </motion.button>
        <p className="text-center text-xs text-slate-500">
          {triggered
            ? 'Alert sent to your emergency contacts with live location.'
            : confirming
            ? 'Tap again to send an SOS alert immediately.'
            : 'Press to alert your emergency contacts and share your live location.'}
        </p>
      </div>

      <AnimatePresence>
        {triggered && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-2 rounded-xl border border-cyan-glow/20 bg-cyan-glow/5 p-3"
          >
            <div className="flex items-center gap-2 text-xs text-cyan-glow">
              <MapPin size={13} />
              Live location shared: Anna Salai, Chennai
            </div>
            <div className="flex items-center gap-2 text-xs text-cyan-glow">
              <Users size={13} />
              {emergencyContacts.length} contacts notified
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">Emergency Contacts</p>
        <div className="space-y-2">
          {emergencyContacts.map((c) => (
            <div key={c.id} className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2">
              <div>
                <p className="text-sm text-slate-100">{c.name}</p>
                <p className="text-[11px] text-slate-500">{c.relation}</p>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Phone size={12} />
                {c.phone}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Volume2, MessageSquare, Sparkles } from 'lucide-react';
import { SectionHeader, GlassPanel, Pill } from '../common/Common';
import { voiceQueryHistory } from '../../utils/mockData';
import type { VoiceQuery } from '../../utils/types';

const SAMPLE_RESPONSES: Record<string, Omit<VoiceQuery, 'id' | 'transcript' | 'timestamp'>> = {
  'take me to chennai central': {
    intent: 'navigate',
    response: 'Found 3 routes to Chennai Central. Fastest is 34 minutes via Metro Blue Line, cost ₹35.',
  },
  'find safest route home': {
    intent: 'safe_route',
    response: 'Routing via Anna Nagar — safety score 88/100, well-lit and low crime history reported.',
  },
  'cheapest route to airport': {
    intent: 'cheap_route',
    response: 'Suburban train + auto combo costs ₹85, total time approximately 52 minutes.',
  },
};

const SUGGESTIONS = [
  'Take me to Chennai Central',
  'Find safest route home',
  'Cheapest route to airport',
];

export default function VoiceAssistant() {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState<VoiceQuery | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [history, setHistory] = useState<VoiceQuery[]>(voiceQueryHistory);

  const runQuery = (text: string) => {
    setTranscript(text);
    setListening(false);
    const key = text.toLowerCase();
    const match = SAMPLE_RESPONSES[key] ?? {
      intent: 'general',
      response: `Searching for routes related to "${text}"... Showing best matches sorted by AI score.`,
    };
    const result: VoiceQuery = {
      id: `vq-${Date.now()}`,
      transcript: text,
      timestamp: 'Just now',
      ...match,
    };
    setResponse(result);
    setHistory((h) => [result, ...h]);
    setSpeaking(true);
    setTimeout(() => setSpeaking(false), 2400);
  };

  const handleMic = () => {
    if (listening) {
      setListening(false);
      return;
    }
    setListening(true);
    setTranscript('');
    setResponse(null);
    setTimeout(() => {
      runQuery(SUGGESTIONS[Math.floor(Math.random() * SUGGESTIONS.length)]);
    }, 1600);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Module 6 — Voice Based Travel Assistant"
        title="Speak Your Destination"
        description="Speech-to-text intent recognition with spoken route results. Try the sample phrases or tap the mic."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <GlassPanel className="lg:col-span-2">
          <div className="flex flex-col items-center gap-4 py-6">
            <motion.button
              onClick={handleMic}
              whileTap={{ scale: 0.95 }}
              className={`relative flex h-24 w-24 items-center justify-center rounded-full border-2 transition-all ${
                listening
                  ? 'border-violet-glow bg-violet-glow/20 text-violet-glow shadow-glow-violet'
                  : 'border-cyan-glow/50 bg-cyan-glow/10 text-cyan-glow shadow-glow-cyan'
              }`}
            >
              {listening && (
                <>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-glow opacity-30" />
                  <span className="absolute -inset-3 animate-pulse rounded-full border border-violet-glow/30" />
                </>
              )}
              <Mic size={32} />
            </motion.button>
            <p className="text-sm text-slate-400">
              {listening ? 'Listening...' : 'Tap to speak'}
            </p>

            <AnimatePresence>
              {transcript && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full max-w-md rounded-xl border border-white/5 bg-white/[0.02] p-3 text-center"
                >
                  <p className="flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-wide text-slate-500">
                    <MessageSquare size={12} /> You said
                  </p>
                  <p className="mt-1 text-sm text-slate-100">"{transcript}"</p>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {response && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full max-w-md rounded-xl border border-cyan-glow/20 bg-cyan-glow/5 p-3.5"
                >
                  <div className="mb-1.5 flex items-center justify-between">
                    <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-wide text-cyan-glow">
                      <Sparkles size={12} /> AI Response
                    </p>
                    <Pill color="violet">{response.intent.replace('_', ' ')}</Pill>
                  </div>
                  <p className="text-sm text-slate-200">{response.response}</p>
                  <div className={`mt-2 flex items-center gap-1.5 text-[11px] ${speaking ? 'text-cyan-glow' : 'text-slate-500'}`}>
                    <Volume2 size={12} className={speaking ? 'animate-pulse' : ''} />
                    {speaking ? 'Speaking response...' : 'Text-to-speech ready'}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-2">
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">Try saying</p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => runQuery(s)}
                  className="rounded-lg border border-white/5 bg-white/[0.02] px-3 py-1.5 text-xs text-slate-300 transition hover:border-cyan-glow/30 hover:text-cyan-glow"
                >
                  "{s}"
                </button>
              ))}
            </div>
          </div>
        </GlassPanel>

        <GlassPanel>
          <h3 className="font-display mb-4 text-base font-semibold text-slate-50">Query History</h3>
          <div className="space-y-2.5">
            {history.slice(0, 6).map((q) => (
              <div key={q.id} className="rounded-lg border border-white/5 bg-white/[0.02] p-2.5">
                <p className="text-xs font-medium text-slate-200">"{q.transcript}"</p>
                <p className="mt-1 text-[11px] text-slate-500">{q.response}</p>
                <p className="mt-1 text-[10px] text-slate-600">{q.timestamp}</p>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}

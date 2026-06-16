export function scoreColor(score: number): string {
  if (score >= 80) return 'text-cyan-glow';
  if (score >= 60) return 'text-amber-glow';
  return 'text-rose-glow';
}

export function scoreBg(score: number): string {
  if (score >= 80) return 'bg-cyan-glow';
  if (score >= 60) return 'bg-amber-glow';
  return 'bg-rose-glow';
}

export function riskColor(level: string): string {
  switch (level) {
    case 'safe':
      return 'text-cyan-glow border-cyan-glow/40 bg-cyan-glow/10';
    case 'caution':
      return 'text-amber-glow border-amber-glow/40 bg-amber-glow/10';
    default:
      return 'text-rose-glow border-rose-glow/40 bg-rose-glow/10';
  }
}

export function statusColor(status: string): string {
  switch (status) {
    case 'free':
    case 'on-time':
      return '#5CFF8F';
    case 'moderate':
    case 'delayed':
      return '#FFB454';
    default:
      return '#FF5C7A';
  }
}

export function formatCurrency(value: number): string {
  return `₹${value.toLocaleString('en-IN')}`;
}

export const APP_NAME = 'RouteVerse AI';

export const MODE_COLORS: Record<string, string> = {
  metro: '#38E8E0',
  bus: '#9D6BFF',
  train: '#FFB454',
  cab: '#FF5C7A',
  auto: '#5CFF8F',
  walk: '#94A3B8',
  bicycle: '#60A5FA',
};

export const MODE_LABELS: Record<string, string> = {
  metro: 'Metro',
  bus: 'Bus',
  train: 'Train',
  cab: 'Cab',
  auto: 'Auto',
  walk: 'Walk',
  bicycle: 'Bicycle',
};

export const NAV_ITEMS = [
  { label: 'Journey Planner', path: '/planner', icon: 'Route' },
  { label: 'Digital Twin', path: '/digital-twin', icon: 'LayoutDashboard' },
  { label: 'Transit Intelligence', path: '/transit', icon: 'TrainFront' },
  { label: 'Safety Center', path: '/safety', icon: 'ShieldAlert' },
  { label: 'Voice Assistant', path: '/voice', icon: 'Mic' },
  { label: 'Emergency', path: '/emergency', icon: 'Siren' },
  { label: 'My Dashboard', path: '/dashboard', icon: 'User' },
  { label: 'Admin', path: '/admin', icon: 'Settings' },
] as const;

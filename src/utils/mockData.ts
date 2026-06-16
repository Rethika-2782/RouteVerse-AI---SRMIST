import type {
  RouteOption,
  TrafficSegment,
  CongestionPrediction,
  CityIncident,
  TransitVehicle,
  SafetyZone,
  EmergencyContact,
  EmergencyFacility,
  VoiceQuery,
  UserStats,
  SmartInsight,
  AdminUserRow,
  NotificationItem,
} from './types';

export const mockRoutes: RouteOption[] = [
  {
    id: 'route-a',
    name: 'Route A',
    segments: [
      { mode: 'walk', label: 'Walk to Anna Nagar Metro', duration: 6, distance: 0.5, cost: 0 },
      { mode: 'metro', label: 'Metro: Anna Nagar → Chennai Central', duration: 24, distance: 14.2, cost: 35 },
      { mode: 'walk', label: 'Walk to destination', duration: 4, distance: 0.3, cost: 0 },
    ],
    totalDuration: 34,
    totalCost: 35,
    safetyScore: 88,
    carbonScore: 92,
    reliabilityScore: 90,
    comfortScore: 78,
    overallScore: 94,
    eta: '34 min',
    tag: 'best',
    explanation: 'Recommended because metro congestion is 40% lower than usual and travel time is 18 minutes shorter than the typical road route.',
  },
  {
    id: 'route-b',
    name: 'Route B',
    segments: [
      { mode: 'walk', label: 'Walk to bus stop', duration: 4, distance: 0.3, cost: 0 },
      { mode: 'bus', label: 'Bus 21G: Anna Nagar → T Nagar', duration: 28, distance: 9.8, cost: 18 },
      { mode: 'cab', label: 'Cab: T Nagar → Destination', duration: 12, distance: 4.1, cost: 110 },
    ],
    totalDuration: 44,
    totalCost: 128,
    safetyScore: 74,
    carbonScore: 68,
    reliabilityScore: 71,
    comfortScore: 82,
    overallScore: 81,
    eta: '44 min',
    tag: 'fastest',
    explanation: 'A faster door-to-door option using a cab for the last mile, but bus reliability on this corridor is moderate during peak hours.',
  },
  {
    id: 'route-c',
    name: 'Route C',
    segments: [
      { mode: 'auto', label: 'Auto to railway station', duration: 10, distance: 3.2, cost: 60 },
      { mode: 'train', label: 'Suburban Train: Central → Egmore', duration: 18, distance: 11.5, cost: 15 },
      { mode: 'auto', label: 'Auto to destination', duration: 8, distance: 2.4, cost: 45 },
    ],
    totalDuration: 36,
    totalCost: 120,
    safetyScore: 81,
    carbonScore: 75,
    reliabilityScore: 85,
    comfortScore: 70,
    overallScore: 86,
    eta: '36 min',
    tag: 'eco',
    explanation: 'Balanced route combining suburban rail with autos. Slightly higher cost than Route A but avoids the most crowded metro interchange.',
  },
];

export const trafficSegments: TrafficSegment[] = [
  { id: 'seg-1', name: 'Anna Salai', status: 'congested', coordinates: [[13.0604, 80.2496], [13.0500, 80.2550]] },
  { id: 'seg-2', name: 'OMR (Sholinganallur)', status: 'congested', coordinates: [[12.9010, 80.2270], [12.8950, 80.2350]] },
  { id: 'seg-3', name: 'Anna Nagar 2nd Avenue', status: 'moderate', coordinates: [[13.0850, 80.2100], [13.0900, 80.2180]] },
  { id: 'seg-4', name: 'ECR Coastal Road', status: 'free', coordinates: [[12.9800, 80.2600], [12.9700, 80.2650]] },
  { id: 'seg-5', name: 'Velachery Main Road', status: 'moderate', coordinates: [[12.9750, 80.2200], [12.9800, 80.2250]] },
  { id: 'seg-6', name: 'Mount Road Bridge', status: 'congested', coordinates: [[13.0550, 80.2480], [13.0480, 80.2500]] },
  { id: 'seg-7', name: 'GST Road (Pallavaram)', status: 'free', coordinates: [[12.9650, 80.1500], [12.9600, 80.1450]] },
];

export const congestionPredictions: CongestionPrediction[] = [
  { area: 'Anna Salai', current: 78, in15: 82, in30: 75, in60: 60 },
  { area: 'OMR Corridor', current: 85, in15: 88, in30: 90, in60: 70 },
  { area: 'Velachery', current: 55, in15: 60, in30: 58, in60: 45 },
  { area: 'T Nagar', current: 70, in15: 74, in30: 65, in60: 50 },
  { area: 'Adyar', current: 40, in15: 45, in30: 48, in60: 38 },
];

export const cityIncidents: CityIncident[] = [
  { id: 'inc-1', type: 'accident', title: 'Minor collision reported', location: 'Anna Salai near Spencer Plaza', severity: 'medium', reportedAt: '8 min ago' },
  { id: 'inc-2', type: 'construction', title: 'Metro Phase 2 construction', location: 'Porur Junction', severity: 'low', reportedAt: '2 hr ago' },
  { id: 'inc-3', type: 'event', title: 'Cricket match - crowd surge expected', location: 'M.A. Chidambaram Stadium', severity: 'high', reportedAt: '30 min ago' },
  { id: 'inc-4', type: 'roadblock', title: 'Road closed for procession', location: 'Mylapore Tank Street', severity: 'medium', reportedAt: '15 min ago' },
];

export const transitVehicles: TransitVehicle[] = [
  { id: 'tv-1', line: 'Blue Line', type: 'metro', currentStation: 'Anna Nagar Tower', nextStation: 'Thirumangalam', etaMinutes: 3, delayMinutes: 0, status: 'on-time', occupancy: 'medium' },
  { id: 'tv-2', line: 'Green Line', type: 'metro', currentStation: 'Egmore', nextStation: 'Chennai Central', etaMinutes: 5, delayMinutes: 6, status: 'delayed', occupancy: 'high' },
  { id: 'tv-3', line: 'Bus 21G', type: 'bus', currentStation: 'Koyambedu', nextStation: 'T Nagar', etaMinutes: 8, delayMinutes: 0, status: 'on-time', occupancy: 'high' },
  { id: 'tv-4', line: 'Bus 570', type: 'bus', currentStation: 'Tambaram', nextStation: 'Velachery', etaMinutes: 12, delayMinutes: 4, status: 'delayed', occupancy: 'medium' },
  { id: 'tv-5', line: 'MRTS', type: 'train', currentStation: 'Mylapore', nextStation: 'Triplicane', etaMinutes: 6, delayMinutes: 0, status: 'on-time', occupancy: 'low' },
  { id: 'tv-6', line: 'Suburban EMU', type: 'train', currentStation: 'Tambaram', nextStation: 'Chennai Egmore', etaMinutes: 15, delayMinutes: 0, status: 'on-time', occupancy: 'medium' },
];

export const safetyZones: SafetyZone[] = [
  { id: 'sz-1', name: 'Anna Nagar', score: 88, crimeRate: 'low', lighting: 'good', crowdDensity: 'medium', riskLevel: 'safe' },
  { id: 'sz-2', name: 'T Nagar Market Area', score: 62, crimeRate: 'medium', lighting: 'moderate', crowdDensity: 'high', riskLevel: 'caution' },
  { id: 'sz-3', name: 'Pallikaranai Marshland Road', score: 38, crimeRate: 'high', lighting: 'poor', crowdDensity: 'low', riskLevel: 'high-risk' },
  { id: 'sz-4', name: 'Adyar Riverside', score: 80, crimeRate: 'low', lighting: 'good', crowdDensity: 'low', riskLevel: 'safe' },
  { id: 'sz-5', name: 'Koyambedu Bus Stand', score: 55, crimeRate: 'medium', lighting: 'moderate', crowdDensity: 'high', riskLevel: 'caution' },
  { id: 'sz-6', name: 'Industrial Estate Guindy (Night)', score: 30, crimeRate: 'high', lighting: 'poor', crowdDensity: 'low', riskLevel: 'high-risk' },
];

export const emergencyContacts: EmergencyContact[] = [
  { id: 'ec-1', name: 'Priya Sharma', relation: 'Sister', phone: '+91 98765 43210' },
  { id: 'ec-2', name: 'Ramesh Kumar', relation: 'Father', phone: '+91 98765 11223' },
  { id: 'ec-3', name: 'Anjali Menon', relation: 'Friend', phone: '+91 91234 56780' },
];

export const emergencyFacilities: EmergencyFacility[] = [
  { id: 'ef-1', name: 'Apollo Hospitals, Greams Road', type: 'hospital', distanceKm: 1.8, etaMinutes: 6 },
  { id: 'ef-2', name: 'Government General Hospital', type: 'hospital', distanceKm: 3.2, etaMinutes: 10 },
  { id: 'ef-3', name: 'Egmore Police Station', type: 'police', distanceKm: 1.1, etaMinutes: 4 },
  { id: 'ef-4', name: 'T Nagar Police Station', type: 'police', distanceKm: 2.6, etaMinutes: 8 },
  { id: 'ef-5', name: 'Chennai Fire Station - Anna Salai', type: 'fire', distanceKm: 2.0, etaMinutes: 7 },
];

export const voiceQueryHistory: VoiceQuery[] = [
  { id: 'vq-1', transcript: 'Take me to Chennai Central', intent: 'navigate', response: 'Found 3 routes to Chennai Central. Fastest is 34 minutes via Metro Blue Line.', timestamp: '2 min ago' },
  { id: 'vq-2', transcript: 'Find safest route home', intent: 'safe_route', response: 'Routing via Anna Nagar — safety score 88/100, well-lit and low crime history.', timestamp: '10 min ago' },
  { id: 'vq-3', transcript: 'Cheapest route to airport', intent: 'cheap_route', response: 'Suburban train + auto combo costs ₹85, total time 52 minutes.', timestamp: '1 hr ago' },
];

export const userStats: UserStats = {
  tripsCompleted: 142,
  totalDistanceKm: 1284,
  moneySaved: 4360,
  co2SavedKg: 186,
  weeklyTrend: [
    { day: 'Mon', trips: 4, distance: 32 },
    { day: 'Tue', trips: 6, distance: 48 },
    { day: 'Wed', trips: 3, distance: 22 },
    { day: 'Thu', trips: 5, distance: 38 },
    { day: 'Fri', trips: 7, distance: 55 },
    { day: 'Sat', trips: 2, distance: 14 },
    { day: 'Sun', trips: 1, distance: 8 },
  ],
  modeBreakdown: [
    { mode: 'Metro', value: 45 },
    { mode: 'Bus', value: 22 },
    { mode: 'Cab', value: 14 },
    { mode: 'Auto', value: 10 },
    { mode: 'Walk', value: 9 },
  ],
};

export const smartInsights: SmartInsight[] = [
  { id: 'si-1', icon: 'TrendingDown', message: 'You save 18% on travel cost by using Metro instead of Cab on your usual route.' },
  { id: 'si-2', icon: 'Clock', message: 'Tuesday mornings are your busiest travel period — average 2.3 trips before 10 AM.' },
  { id: 'si-3', icon: 'Leaf', message: 'Your eco-friendly choices saved 186 kg of CO₂ this year — equal to planting 8 trees.' },
  { id: 'si-4', icon: 'ShieldCheck', message: 'You consistently choose routes with safety scores above 80 — great habit!' },
];

export const adminUsers: AdminUserRow[] = [
  { id: 'u-1', name: 'Aarav Iyer', email: 'aarav.iyer@example.com', role: 'user', trips: 142, joined: '2024-11-02', status: 'active' },
  { id: 'u-2', name: 'Sneha Patel', email: 'sneha.patel@example.com', role: 'user', trips: 87, joined: '2025-01-15', status: 'active' },
  { id: 'u-3', name: 'Vikram Singh', email: 'vikram.singh@example.com', role: 'admin', trips: 12, joined: '2024-06-20', status: 'active' },
  { id: 'u-4', name: 'Divya Krishnan', email: 'divya.k@example.com', role: 'user', trips: 56, joined: '2025-03-08', status: 'suspended' },
  { id: 'u-5', name: 'Rohan Mehta', email: 'rohan.mehta@example.com', role: 'user', trips: 203, joined: '2024-08-30', status: 'active' },
];

export const notifications: NotificationItem[] = [
  { id: 'n-1', title: 'Route rerouted', message: 'Metro delay detected on Green Line. Your route was auto-updated.', type: 'warning', time: '3 min ago', read: false },
  { id: 'n-2', title: 'SOS test successful', message: 'Your emergency contacts received the test alert.', type: 'success', time: '1 hr ago', read: false },
  { id: 'n-3', title: 'High-risk zone nearby', message: 'Pallikaranai Marshland Road flagged as high-risk after 9 PM.', type: 'alert', time: '2 hr ago', read: true },
  { id: 'n-4', title: 'Weekly summary ready', message: 'You completed 18 trips this week, saving ₹620.', type: 'info', time: '1 day ago', read: true },
];

export const adminAnalytics = {
  dailyActiveUsers: [
    { day: 'Mon', users: 2200 },
    { day: 'Tue', users: 2600 },
    { day: 'Wed', users: 2350 },
    { day: 'Thu', users: 2800 },
    { day: 'Fri', users: 3200 },
    { day: 'Sat', users: 1800 },
    { day: 'Sun', users: 1500 },
  ],
  incidentsByType: [
    { type: 'Accident', count: 12 },
    { type: 'Roadblock', count: 8 },
    { type: 'Construction', count: 5 },
    { type: 'Event', count: 3 },
  ],
  safetyReports: [
    { zone: 'T Nagar', reports: 14 },
    { zone: 'Koyambedu', reports: 9 },
    { zone: 'Pallikaranai', reports: 21 },
    { zone: 'Guindy Industrial', reports: 17 },
  ],
};

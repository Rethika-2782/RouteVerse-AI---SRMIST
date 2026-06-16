// Core domain types for RouteVerse AI prototype (mock-data driven)

export type TransportMode =
  | 'metro'
  | 'bus'
  | 'train'
  | 'cab'
  | 'auto'
  | 'walk'
  | 'bicycle';

export interface RouteSegment {
  mode: TransportMode;
  label: string;
  duration: number; // minutes
  distance: number; // km
  cost: number; // INR
}

export interface RouteOption {
  id: string;
  name: string; // "Route A"
  segments: RouteSegment[];
  totalDuration: number;
  totalCost: number;
  safetyScore: number; // 0-100
  carbonScore: number; // 0-100 (higher = greener)
  reliabilityScore: number; // 0-100
  comfortScore: number; // 0-100
  overallScore: number; // 0-100, AI ranking
  eta: string;
  tag?: 'best' | 'fastest' | 'cheapest' | 'safest' | 'eco';
  explanation: string;
}

export interface TrafficSegment {
  id: string;
  name: string;
  status: 'free' | 'moderate' | 'congested';
  coordinates: [number, number][];
}

export interface CongestionPrediction {
  area: string;
  current: number;
  in15: number;
  in30: number;
  in60: number;
}

export interface CityIncident {
  id: string;
  type: 'accident' | 'roadblock' | 'event' | 'construction';
  title: string;
  location: string;
  severity: 'low' | 'medium' | 'high';
  reportedAt: string;
}

export interface TransitVehicle {
  id: string;
  line: string;
  type: 'metro' | 'bus' | 'train';
  currentStation: string;
  nextStation: string;
  etaMinutes: number;
  delayMinutes: number;
  status: 'on-time' | 'delayed' | 'cancelled';
  occupancy: 'low' | 'medium' | 'high';
}

export interface SafetyZone {
  id: string;
  name: string;
  score: number; // 0-100
  crimeRate: 'low' | 'medium' | 'high';
  lighting: 'poor' | 'moderate' | 'good';
  crowdDensity: 'low' | 'medium' | 'high';
  riskLevel: 'safe' | 'caution' | 'high-risk';
}

export interface EmergencyContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
}

export interface EmergencyFacility {
  id: string;
  name: string;
  type: 'hospital' | 'police' | 'fire';
  distanceKm: number;
  etaMinutes: number;
}

export interface VoiceQuery {
  id: string;
  transcript: string;
  intent: string;
  response: string;
  timestamp: string;
}

export interface UserStats {
  tripsCompleted: number;
  totalDistanceKm: number;
  moneySaved: number;
  co2SavedKg: number;
  weeklyTrend: { day: string; trips: number; distance: number }[];
  modeBreakdown: { mode: string; value: number }[];
}

export interface SmartInsight {
  id: string;
  icon: string;
  message: string;
}

export interface AdminUserRow {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  trips: number;
  joined: string;
  status: 'active' | 'suspended';
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'alert';
  time: string;
  read: boolean;
}

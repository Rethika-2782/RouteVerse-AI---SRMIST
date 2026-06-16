import { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import LandingPage from './pages/LandingPage';
import JourneyPlanner from './components/journey/JourneyPlanner';
import DigitalTwinDashboard from './components/dashboard/DigitalTwinDashboard';
import TransitIntelligence from './components/transit/TransitIntelligence';
import SafetyCenter from './components/safety/SafetyCenter';
import VoiceAssistant from './components/voice/VoiceAssistant';
import EmergencyNavigation from './components/emergency/EmergencyNavigation';
import UserDashboard from './components/user/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';

const PAGE_META: Record<string, { title: string; subtitle?: string }> = {
  '/planner': { title: 'Journey Planner', subtitle: 'AI-ranked multi-modal routes' },
  '/digital-twin': { title: 'Digital Twin City Dashboard', subtitle: 'Live traffic, predictions & incidents' },
  '/transit': { title: 'Real-Time Transit Intelligence', subtitle: 'Live arrivals across metro, bus & train' },
  '/safety': { title: 'Safety Center', subtitle: 'Route safety scores & SOS system' },
  '/voice': { title: 'Voice Assistant', subtitle: 'Speak your destination' },
  '/emergency': { title: 'Emergency Navigation', subtitle: 'Fastest route to help — speed prioritized' },
  '/dashboard': { title: 'My Dashboard', subtitle: 'Your travel statistics & insights' },
  '/admin': { title: 'Admin Dashboard', subtitle: 'Platform analytics & management' },
};

function AppLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const meta = PAGE_META[location.pathname] ?? { title: 'RouteVerse AI' };

  return (
    <div className="flex min-h-screen">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex min-h-screen flex-1 flex-col">
        <Header onMenuClick={() => setSidebarOpen(true)} title={meta.title} subtitle={meta.subtitle} />
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
        <Footer />
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/planner"
          element={
            <AppLayout>
              <JourneyPlanner />
            </AppLayout>
          }
        />
        <Route
          path="/digital-twin"
          element={
            <AppLayout>
              <DigitalTwinDashboard />
            </AppLayout>
          }
        />
        <Route
          path="/transit"
          element={
            <AppLayout>
              <TransitIntelligence />
            </AppLayout>
          }
        />
        <Route
          path="/safety"
          element={
            <AppLayout>
              <SafetyCenter />
            </AppLayout>
          }
        />
        <Route
          path="/voice"
          element={
            <AppLayout>
              <VoiceAssistant />
            </AppLayout>
          }
        />
        <Route
          path="/emergency"
          element={
            <AppLayout>
              <EmergencyNavigation />
            </AppLayout>
          }
        />
        <Route
          path="/dashboard"
          element={
            <AppLayout>
              <UserDashboard />
            </AppLayout>
          }
        />
        <Route
          path="/admin"
          element={
            <AppLayout>
              <AdminDashboard />
            </AppLayout>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

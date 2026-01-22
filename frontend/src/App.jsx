import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext';
import { LanguageProvider } from '@/contexts/LanguageContext';
import ProtectedRoute from '@/components/common/ProtectedRoute';

// Public pages
import Home from '@/pages/public/Home';
import Login from '@/pages/public/Login';
import SessionExpired from '@/pages/public/SessionExpired';

// Dashboard pages
import DashboardLayout from '@/pages/dashboard/DashboardLayout';
import DashboardOverview from '@/pages/dashboard/DashboardOverview';
import Projects from '@/pages/dashboard/Projects';
import Clients from '@/pages/dashboard/Clients';
import Messages from '@/pages/dashboard/Messages';
import Services from '@/pages/dashboard/Services';
import Settings from '@/pages/dashboard/Settings';

import './index.css';

function App() {
  return (
    <Router>
      <LanguageProvider>
        <AuthProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/session-expired" element={<SessionExpired />} />

            {/* Protected Dashboard Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<DashboardOverview />} />
              <Route path="projects" element={<Projects />} />
              <Route path="clients" element={<Clients />} />
              <Route path="messages" element={<Messages />} />
              <Route path="services" element={<Services />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Routes>
        </AuthProvider>
      </LanguageProvider>
    </Router>
  );
}

export default App;

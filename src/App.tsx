import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import ClientDetail from './pages/ClientDetail';
import { AppLayout } from './layouts/AppLayout';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        {/* App Routes */}
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="clients" element={<div className="text-gray-400">Clients List (Coming Soon)</div>} />
          <Route path="clients/:id" element={<ClientDetail />} />
          <Route path="settings" element={<div className="text-gray-400">Settings (Coming Soon)</div>} />
        </Route>

        {/* Redirect /login to /app for MVP */}
        <Route path="/login" element={<Navigate to="/app" replace />} />
      </Routes>
    </Router>
  );
}

export default App;

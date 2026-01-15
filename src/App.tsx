import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SiteLayout from './layouts/SiteLayout';
import PWALayout from './layouts/PWALayout';
import HomePage from './pages/HomePage';
import ProjetsPage from './pages/ProjetsPage';
import ActualitesPage from './pages/ActualitesPage';
import DashboardPage from './pages/pwa/DashboardPage';
import EngagementPage from './pages/pwa/EngagementPage';
import ActionsLocalesPage from './pages/pwa/ActionsLocalesPage';
import PartagePage from './pages/pwa/PartagePage';

function App() {
  return (
    <Router>
      <Routes>
        {/* Routes du site principal - Layout séparé */}
        <Route path="/" element={
          <SiteLayout>
            <HomePage />
          </SiteLayout>
        } />
        <Route path="/projets" element={
          <SiteLayout>
            <ProjetsPage />
          </SiteLayout>
        } />
        <Route path="/actualites" element={
          <SiteLayout>
            <ActualitesPage />
          </SiteLayout>
        } />
        
        {/* Routes PWA - Layout séparé avec PWAProvider */}
        <Route path="/pwa" element={
          <PWALayout>
            <DashboardPage />
          </PWALayout>
        } />
        <Route path="/pwa/dashboard" element={
          <PWALayout>
            <DashboardPage />
          </PWALayout>
        } />
        <Route path="/pwa/engagement" element={
          <PWALayout>
            <EngagementPage />
          </PWALayout>
        } />
        <Route path="/pwa/actions-locales" element={
          <PWALayout>
            <ActionsLocalesPage />
          </PWALayout>
        } />
        <Route path="/pwa/partage" element={
          <PWALayout>
            <PartagePage />
          </PWALayout>
        } />
      </Routes>
    </Router>
  );
}

export default App;


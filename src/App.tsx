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
import ProfilPage from './pages/pwa/ProfilPage';
import BadgesPage from './pages/pwa/BadgesPage';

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
          <SiteLayout hideNavbar={true}>
            <ProjetsPage />
          </SiteLayout>
        } />
        <Route path="/actualites" element={
          <SiteLayout hideNavbar={true}>
            <ActualitesPage />
          </SiteLayout>
        } />
        
        {/* Routes PWA - Layout séparé avec PWAProvider */}
        <Route path="/pwa" element={
          <PWALayout pageTitle="Tableau de bord">
            <DashboardPage />
          </PWALayout>
        } />
        <Route path="/pwa/dashboard" element={
          <PWALayout pageTitle="Tableau de bord">
            <DashboardPage />
          </PWALayout>
        } />
        <Route path="/pwa/engagement" element={
          <PWALayout pageTitle="Mon engagement">
            <EngagementPage />
          </PWALayout>
        } />
        <Route path="/pwa/actions-locales" element={
          <PWALayout pageTitle="Actions locales">
            <ActionsLocalesPage />
          </PWALayout>
        } />
        <Route path="/pwa/partage" element={
          <PWALayout pageTitle="Partager">
            <PartagePage />
          </PWALayout>
        } />
        <Route path="/pwa/profil" element={
          <PWALayout pageTitle="Mon profil">
            <ProfilPage />
          </PWALayout>
        } />
        <Route path="/pwa/badges" element={
          <PWALayout pageTitle="Mes badges">
            <BadgesPage />
          </PWALayout>
        } />
      </Routes>
    </Router>
  );
}

export default App;


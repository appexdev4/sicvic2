import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ProjetsPage from './pages/ProjetsPage';
import ActualitesPage from './pages/ActualitesPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projets" element={<ProjetsPage />} />
        <Route path="/actualites" element={<ActualitesPage />} />
      </Routes>
    </Router>
  );
}

export default App;


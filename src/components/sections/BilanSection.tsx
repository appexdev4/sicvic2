import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import FadeIn from '../FadeIn';
import InteractiveMap from '../InteractiveMap';

const BilanSection = () => {
  const bilanThemes = [
    {
      id: 1,
      title: 'Économie',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="12" y1="1" x2="12" y2="23"></line>
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
        </svg>
      ),
      stats: [
        { number: '+15%', label: 'Croissance du PIB' },
        { number: '500+', label: 'Projets réalisés' },
        { number: '50K+', label: 'Emplois créés' }
      ],
      text: "Croissance soutenue et création de milliers d'emplois.",
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop&q=80',
      desc: 'Stabilisation économique et diversification des secteurs'
    },
    {
      id: 2,
      title: 'Infrastructures',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
      ),
      stats: [
        { number: '2,500 km', label: 'Routes réhabilitées' },
        { number: '45', label: 'Ponts construits' },
        { number: '12', label: 'Aéroports modernisés' }
      ],
      text: 'Réseau routier étendu et aéroports modernisés.',
      image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&h=400&fit=crop&q=80',
      desc: "Modernisation des infrastructures de transport et d'énergie"
    },
    {
      id: 3,
      title: 'Éducation',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 19.5A2.5 2.5 0 0 0 6.5 17H20"></path>
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
        </svg>
      ),
      stats: [
        { number: '250', label: 'Écoles construites' },
        { number: '85%', label: 'Taux de scolarisation' },
        { number: '15K', label: 'Bourses attribuées' }
      ],
      text: '250 écoles construites et 15 000 bourses attribuées.',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop&q=80',
      desc: "Investissement massif dans l'éducation et la formation"
    },
    {
      id: 4,
      title: 'Santé',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
      ),
      stats: [
        { number: '35', label: 'Hôpitaux modernisés' },
        { number: '120', label: 'Centres de santé' },
        { number: '2.5M', label: 'Personnes soignées' }
      ],
      text: "2,5 millions de personnes soignées dans tout le pays.",
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&h=400&fit=crop&q=80',
      desc: "Amélioration de l'accès aux soins de santé pour tous"
    },
    {
      id: 5,
      title: 'Sécurité & Stabilité',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
      ),
      stats: [
        { number: '-60%', label: 'Insécurité' },
        { number: '100%', label: 'Territoire sécurisé' },
        { number: '0', label: 'Conflits majeurs' }
      ],
      text: "Réduction de 60% de l'insécurité sur tout le territoire.",
      image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=600&h=400&fit=crop&q=80',
      desc: 'Maintien de la paix et de la stabilité sur tout le territoire'
    },
    {
      id: 6,
      title: 'Diplomatie',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="1" x2="12" y2="23"></line>
          <line x1="23" y1="12" x2="1" y2="12"></line>
        </svg>
      ),
      stats: [
        { number: '45', label: 'Accords signés' },
        { number: '12', label: 'Partenariats stratégiques' },
        { number: '3', label: 'Organisations régionales' }
      ],
      text: '45 accords signés et 12 partenariats stratégiques.',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&h=400&fit=crop&q=80',
      desc: "Renforcement de la position du Congo sur la scène internationale"
    }
  ];

  return (
    <section id="bilan" className="section section-alt">
      <div className="container">
        <FadeIn>
          <div className="section-header">
            <h2 className="section-title">Bilan du mandat</h2>
            <p className="section-period">2021-2026</p>
            <p className="section-subtitle">Voici ce qui a été fait, voici ce qui reste à faire</p>
          </div>
        </FadeIn>
        
        <FadeIn>
          <div className="bilan-themes">
            {bilanThemes.map((theme) => (
              <div key={theme.id} className="bilan-theme-card">
                <div className="bilan-theme-image">
                  <img src={theme.image} alt={theme.title} />
                  <div className="bilan-theme-overlay">
                    <div className="bilan-theme-header">
                      <div className="bilan-theme-icon">{theme.icon}</div>
                      <h3 className="bilan-theme-title">{theme.title}</h3>
                    </div>
                    <div className="bilan-stats">
                      {theme.stats.map((stat, idx) => (
                        <div key={idx} className="bilan-stat">
                          <div className="bilan-stat-number">{stat.number}</div>
                          <div className="bilan-stat-label">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                    <p className="bilan-theme-text">{theme.text}</p>
                  </div>
                  <div className="bilan-theme-footer">
                    <h3 className="bilan-theme-footer-title">{theme.title}</h3>
                    <p className="bilan-theme-footer-desc">{theme.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
        
        <FadeIn>
          <div className="map-container" style={{ marginTop: 'var(--spacing-xxl)' }}>
            <div className="section-header">
              <h2 className="section-title">Nos Réalisations sur la Carte</h2>
              <p className="section-subtitle">Cliquez sur les marqueurs pour découvrir nos réalisations à travers la République du Congo</p>
            </div>
            <InteractiveMap />
            <div className="projets-cta">
              <Link to="/projets" className="btn btn-primary btn-large">Voir plus de projets</Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default BilanSection;


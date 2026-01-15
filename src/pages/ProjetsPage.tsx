import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import FadeIn from '../components/FadeIn';

const ProjetsPage = () => {
  // Forcer le scroll en haut de la page au chargement sans animation
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    // Fallback pour les navigateurs qui ne supportent pas 'instant'
    if (window.scrollY !== 0) {
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }, []);
  const projets = [
    {
      id: 1,
      title: 'Route Nationale N°2 - Brazzaville',
      description: 'Réhabilitation complète de 45 km de route bitumée reliant Brazzaville aux départements. Réduction du temps de trajet de 2h30 à 1h15.',
      location: 'Brazzaville, Département de Brazzaville',
      image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&h=400&fit=crop&q=80'
    },
    {
      id: 2,
      title: 'Port de Pointe-Noire Modernisé',
      description: "Amélioration des infrastructures portuaires avec nouveaux quais et équipements de manutention. Capacité doublée pour l'exportation.",
      location: 'Pointe-Noire, Département du Kouilou',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop&q=80'
    },
    {
      id: 3,
      title: 'Hôpital Central de Dolisie',
      description: "Modernisation complète de l'hôpital avec nouveaux équipements médicaux. Capacité d'accueil augmentée de 150 à 400 lits.",
      location: 'Dolisie, Département du Niari',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&h=400&fit=crop&q=80'
    },
    {
      id: 4,
      title: 'Complexe Scolaire Moderne de Nkayi',
      description: 'Construction de 10 salles de classe équipées, bibliothèque et terrain de sport. Accueil de 500 élèves supplémentaires.',
      location: 'Nkayi, Département de la Bouenza',
      image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=400&fit=crop&q=80'
    },
    {
      id: 5,
      title: "Marché Central d'Ouesso",
      description: "Rénovation complète du marché avec 150 stands modernes, système d'éclairage solaire et sanitaires. 400 commerçants bénéficiaires.",
      location: 'Ouesso, Département de la Sangha',
      image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=600&h=400&fit=crop&q=80'
    },
    {
      id: 6,
      title: 'Aéroport International de Maya-Maya',
      description: 'Modernisation complète de la piste et des installations. Capacité d\'accueil portée à 2 millions de passagers par an.',
      location: 'Brazzaville, Département de Brazzaville',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop&q=80'
    }
  ];

  return (
    <>
      <section className="page-header page-header-projets">
        <div className="container">
          <div className="page-header-content" style={{ opacity: 1, transform: 'translateY(0)' }}>
            <Link to="/#bilan" className="back-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              <span>Retour</span>
            </Link>
            <h1 className="page-title">Projets & Réalisations</h1>
            <p className="page-subtitle">Découvrez tous nos projets à travers la République du Congo</p>
          </div>
        </div>
      </section>

      <section className="section projets-page">
        <div className="container">
          <FadeIn>
            <div className="projets-grid">
              {projets.map((projet) => (
                <div key={projet.id} className="projet-card">
                  <div className="projet-card-image">
                    <img src={projet.image} alt={projet.title} />
                  </div>
                  <div className="projet-card-content">
                    <h3 className="projet-card-title">{projet.title}</h3>
                    <p className="projet-card-description">{projet.description}</p>
                    <div className="projet-card-location">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                      </svg>
                      <span>{projet.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
      <BottomNav />
    </>
  );
};

export default ProjetsPage;

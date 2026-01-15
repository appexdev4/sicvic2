import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import FadeIn from '../components/FadeIn';

const ActualitesPage = () => {
  const navigate = useNavigate();

  // Forcer le scroll en haut de la page au chargement sans animation
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    // Fallback pour les navigateurs qui ne supportent pas 'instant'
    if (window.scrollY !== 0) {
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }, []);

  const handleBackClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    e.stopPropagation();
    // Forcer la navigation vers la page d'accueil
    navigate('/', { replace: true });
    // Attendre que la page soit chargée puis scroller vers bilan
    setTimeout(() => {
      const bilanSection = document.getElementById('bilan');
      if (bilanSection) {
        const offsetTop = bilanSection.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
        // Mettre à jour l'URL avec le hash correct
        window.history.replaceState(null, '', '/#bilan');
      } else {
        // Si la section n'existe pas encore, réessayer après un court délai
        setTimeout(() => {
          const bilanSection = document.getElementById('bilan');
          if (bilanSection) {
            const offsetTop = bilanSection.offsetTop - 80;
            window.scrollTo({
              top: offsetTop,
              behavior: 'smooth'
            });
            window.history.replaceState(null, '', '/#bilan');
          }
        }, 500);
      }
    }, 100);
  };
  const socialCards = [
    {
      id: 1,
      type: 'video' as const,
      title: 'Discours du Président',
      text: 'Regardez le discours en direct sur les réalisations du mois.',
      timestamp: 'Il y a 2 heures',
      isLive: true
    },
    {
      id: 2,
      type: 'quote' as const,
      title: '',
      text: "Le changement que nous voulons voir dans le pays commence par chaque citoyen qui s'engage.",
      author: 'Nom du Président',
      timestamp: 'Il y a 5 heures'
    },
    {
      id: 3,
      type: 'photo' as const,
      title: "Inauguration du Grand Pont",
      text: "Cérémonie d'inauguration en présence de milliers de citoyens.",
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&h=400&fit=crop&q=80',
      timestamp: 'Il y a 1 jour'
    },
    {
      id: 4,
      type: 'photo' as const,
      title: "Visite de terrain à Pointe-Noire",
      text: "Le Président rencontre les citoyens et écoute leurs préoccupations.",
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&h=400&fit=crop&q=80',
      timestamp: 'Il y a 2 jours'
    },
    {
      id: 5,
      type: 'quote' as const,
      title: '',
      text: "Ensemble, nous construisons un Congo prospère et uni.",
      author: 'Nom du Président',
      timestamp: 'Il y a 3 jours'
    },
    {
      id: 6,
      type: 'photo' as const,
      title: "Cérémonie de remise de diplômes",
      text: "500 jeunes diplômés formés dans le cadre du programme d'emploi des jeunes.",
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop&q=80',
      timestamp: 'Il y a 4 jours'
    },
    {
      id: 7,
      type: 'video' as const,
      title: 'Conférence de presse',
      text: 'Le Président répond aux questions des journalistes sur les enjeux du développement.',
      timestamp: 'Il y a 5 jours',
      isLive: false
    },
    {
      id: 8,
      type: 'photo' as const,
      title: "Lancement du programme d'éducation",
      text: "Nouveau programme éducatif pour améliorer l'accès à l'éducation dans les zones rurales.",
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop&q=80',
      timestamp: 'Il y a 1 semaine'
    }
  ];

  const handleShare = (platform: 'whatsapp' | 'facebook', card: typeof socialCards[0]) => {
    const url = window.location.href;
    const text = card.title || card.text || '';
    
    if (platform === 'whatsapp') {
      window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
    } else if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
    }
  };

  return (
    <>
      <section className="page-header page-header-actualites">
        <div className="container">
          <div className="page-header-content" style={{ opacity: 1, transform: 'translateY(0)' }}>
            <a href="/#bilan" onClick={handleBackClick} className="back-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              <span>Retour</span>
            </a>
            <h1 className="page-title">Actualités</h1>
            <p className="page-subtitle">Suivez toute l'actualité de la campagne en temps réel</p>
          </div>
        </div>
      </section>

      <section className="section actualites-page">
        <div className="container">
          <FadeIn>
            <div className="social-wall social-wall-full">
              {socialCards.map((card) => (
                <div key={card.id} className={`social-card social-card-${card.type}`}>
                  {card.type === 'video' && (
                    <div className="social-card-media">
                      <div className="video-placeholder">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polygon points="5 3 19 12 5 21 5 3"></polygon>
                        </svg>
                      </div>
                      {card.isLive && <span className="badge badge-live">LIVE</span>}
                    </div>
                  )}
                  
                  {card.type === 'photo' && card.image && (
                    <div className="social-card-media">
                      <img src={card.image} alt={card.title} />
                    </div>
                  )}
                  
                  <div className="social-card-content">
                    {card.type === 'quote' ? (
                      <>
                        <div className="quote-icon">"</div>
                        <blockquote className="social-card-quote-text">{card.text}</blockquote>
                        <div className="social-card-author">
                          <strong>— {card.author}</strong>
                        </div>
                      </>
                    ) : (
                      <>
                        <h4 className="social-card-title">{card.title}</h4>
                        <p className="social-card-text">{card.text}</p>
                      </>
                    )}
                    <div className="social-card-meta">
                      <span>{card.timestamp}</span>
                    </div>
                  </div>
                  
                  <div className="social-share-buttons">
                    <a 
                      href="#" 
                      className="share-btn share-whatsapp" 
                      aria-label="Partager sur WhatsApp"
                      onClick={(e) => {
                        e.preventDefault();
                        handleShare('whatsapp', card);
                      }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                      </svg>
                      <span>WhatsApp</span>
                    </a>
                    <a 
                      href="#" 
                      className="share-btn share-facebook" 
                      aria-label="Partager sur Facebook"
                      onClick={(e) => {
                        e.preventDefault();
                        handleShare('facebook', card);
                      }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                      </svg>
                      <span>Facebook</span>
                    </a>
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

export default ActualitesPage;


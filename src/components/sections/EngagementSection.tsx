import { useState, useEffect } from 'react';
import FadeIn from '../FadeIn';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const EngagementSection = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [canInstall, setCanInstall] = useState(false);

  useEffect(() => {
    // Vérifier si l'app est déjà installée
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
      return;
    }

    // Vérifier si le service worker est actif (nécessaire pour PWA)
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then(() => {
        // Le service worker est prêt, l'app peut être installable
        setCanInstall(true);
      });
    }

    // Écouter l'événement beforeinstallprompt
    // Cet événement peut prendre quelques secondes à apparaître
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setCanInstall(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    // Écouter l'événement appinstalled
    const installedHandler = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setCanInstall(false);
    };

    window.addEventListener('appinstalled', installedHandler);

    // Vérifier périodiquement si l'app devient installable
    // (parfois le prompt n'est pas immédiat)
    const checkInterval = setInterval(() => {
      if (!deferredPrompt && !isInstalled) {
        // Vérifier si on peut détecter l'installabilité autrement
        // Sur Chrome desktop, l'icône apparaît dans la barre d'adresse
        // même si beforeinstallprompt n'est pas encore déclenché
        const isChrome = /Chrome/.test(navigator.userAgent) && /Google Inc/.test(navigator.vendor);
        const isEdge = /Edg/.test(navigator.userAgent);
        
        if (isChrome || isEdge) {
          // Sur Chrome/Edge, l'app peut être installable même sans beforeinstallprompt
          // L'icône apparaîtra dans la barre d'adresse
          setCanInstall(true);
        }
      }
    }, 2000);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
      window.removeEventListener('appinstalled', installedHandler);
      clearInterval(checkInterval);
    };
  }, [deferredPrompt, isInstalled]);

  const handlePWAInstall = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    
    if (!deferredPrompt) {
      // Si le prompt n'est pas disponible, vérifier si on peut utiliser l'API native
      // Sur desktop Chrome/Edge, l'icône apparaît dans la barre d'adresse
      // On peut aussi essayer de forcer l'affichage via le menu
      const isChrome = /Chrome/.test(navigator.userAgent) && /Google Inc/.test(navigator.vendor);
      const isEdge = /Edg/.test(navigator.userAgent);
      
      if (isChrome || isEdge) {
        // Sur Chrome/Edge desktop, l'icône devrait apparaître dans la barre d'adresse
        // Si elle n'apparaît pas, c'est que l'app n'est pas encore éligible
        // (besoin de visiter le site plusieurs fois, ou service worker pas encore actif)
        alert('L\'icône d\'installation apparaîtra dans la barre d\'adresse de votre navigateur.\n\nSi elle n\'apparaît pas encore :\n- Visitez le site plusieurs fois\n- Attendez quelques secondes\n- Vérifiez que vous êtes en HTTPS (ou localhost)\n\nVous pouvez aussi utiliser le menu (⋮) → "Installer l\'application"');
      } else {
        alert('Pour installer l\'application :\n\n- Sur Android : Menu → Installer l\'application\n- Sur iOS : Partager → Sur l\'écran d\'accueil\n- Sur Desktop : Icône d\'installation dans la barre d\'adresse');
      }
      return;
    }

    try {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;

      if (outcome === 'accepted') {
        setDeferredPrompt(null);
      }
    } catch (error) {
      console.error('Erreur lors de l\'installation:', error);
      // Si l'installation échoue, donner des instructions alternatives
      alert('L\'installation a échoué. Essayez d\'utiliser l\'icône dans la barre d\'adresse de votre navigateur.');
    }
  };
  const engagementOptions = [
    {
      id: 1,
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      ),
      title: "S'inscrire comme Volontaire",
      text: "Rejoignez notre équipe de bénévoles et participez activement à la campagne sur le terrain.",
      buttonText: "Devenir Volontaire",
      link: "#inscription"
    },
    {
      id: 2,
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
          <polyline points="22,6 12,13 2,6"></polyline>
        </svg>
      ),
      title: "Recevoir les Infos de Campagne",
      text: "Restez informé des dernières actualités, événements et annonces importantes.",
      buttonText: "S'abonner",
      link: "#inscription"
    },
    {
      id: 3,
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
          <polyline points="16 6 12 2 8 6"></polyline>
          <line x1="12" y1="2" x2="12" y2="15"></line>
        </svg>
      ),
      title: "Partager le Programme",
      text: "Aidez-nous à diffuser notre vision et notre programme à travers vos réseaux.",
      buttonText: "Partager",
      link: "#"
    },
    {
      id: 4,
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
          <line x1="12" y1="18" x2="12.01" y2="18"></line>
        </svg>
      ),
      title: "Installer l'application citoyenne",
      text: "Recevez les informations en temps réel, participez aux actions locales et mobilisez votre entourage.",
      buttonText: "Installer",
      link: "#"
    }
  ];

  return (
    <section id="engagement" className="section section-alt">
      <div className="container">
        <FadeIn>
          <div className="section-header">
            <h2 className="section-title">Engagement Citoyen</h2>
            <p className="section-subtitle">Rejoignez le mouvement, faites partie du changement</p>
          </div>
        </FadeIn>
        
        <FadeIn>
          <div className="engagement-content">
            <div className="engagement-options">
              {engagementOptions.map((option) => (
                <div key={option.id} className="engagement-option-card">
                  <div className="engagement-option-icon">{option.icon}</div>
                  <h3 className="engagement-option-title">{option.title}</h3>
                  <p className="engagement-option-text">{option.text}</p>
                  {option.id === 3 ? (
                    <div className="engagement-share-buttons">
                      <a href={option.link} className="btn btn-secondary share-btn">{option.buttonText}</a>
                    </div>
                  ) : option.id === 4 ? (
                    <a 
                      href={option.link} 
                      className="btn btn-secondary"
                      onClick={handlePWAInstall}
                      style={{ 
                        cursor: (deferredPrompt || canInstall) ? 'pointer' : 'default',
                        opacity: isInstalled ? 0.6 : 1
                      }}
                      title={isInstalled ? 'Application déjà installée' : canInstall ? 'Cliquez pour installer' : 'L\'icône d\'installation apparaîtra dans la barre d\'adresse'}
                    >
                      {isInstalled ? 'Déjà installée' : option.buttonText}
                    </a>
                  ) : (
                    <a href={option.link} className="btn btn-primary">
                      {option.buttonText}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default EngagementSection;


import { useState, useEffect } from 'react';
import { isAppInstalled } from '../utils/pwa';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const InstallPWAButton = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    // Vérifier si l'app est déjà installée
    setIsInstalled(isAppInstalled());

    // Écouter l'événement beforeinstallprompt
    const handleBeforeInstallPrompt = (e: Event) => {
      // Empêcher l'affichage automatique de la bannière
      e.preventDefault();
      // Sauvegarder l'événement pour l'utiliser plus tard
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowButton(true);
    };

    // Écouter l'événement appinstalled
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setShowButton(false);
      setDeferredPrompt(null);
      console.log('[PWA] Application installée avec succès');
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    // Vérifier périodiquement si l'app est installée
    const checkInterval = setInterval(() => {
      if (isAppInstalled()) {
        setIsInstalled(true);
        setShowButton(false);
      }
    }, 1000);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      clearInterval(checkInterval);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      // Si pas d'événement beforeinstallprompt, ouvrir la PWA dans un nouvel onglet
      // et afficher des instructions pour l'installation manuelle
      const userAgent = navigator.userAgent.toLowerCase();
      const isIOS = /iphone|ipad|ipod/.test(userAgent);
      const isAndroid = /android/.test(userAgent);
      
      if (isIOS) {
        alert('Pour installer l\'application sur iOS:\n\n1. Appuyez sur le bouton Partager\n2. Sélectionnez "Sur l\'écran d\'accueil"\n3. Appuyez sur "Ajouter"');
      } else if (isAndroid) {
        alert('Pour installer l\'application sur Android:\n\n1. Ouvrez le menu du navigateur (⋮)\n2. Sélectionnez "Ajouter à l\'écran d\'accueil"\n3. Confirmez l\'installation');
      } else {
        alert('Pour installer l\'application:\n\n1. Cherchez l\'icône d\'installation dans la barre d\'adresse de votre navigateur\n2. Ou utilisez le menu du navigateur pour "Installer l\'application"');
      }
      
      // Ouvrir la PWA dans un nouvel onglet
      window.open('/pwa/dashboard', '_blank');
      return;
    }

    try {
      // Afficher l'invite d'installation native
      await deferredPrompt.prompt();
      
      // Attendre le choix de l'utilisateur
      const { outcome } = await deferredPrompt.userChoice;
      
      if (outcome === 'accepted') {
        console.log('[PWA] L\'utilisateur a accepté l\'installation');
        setIsInstalled(true);
        setShowButton(false);
        // Rediriger vers la PWA après installation
        setTimeout(() => {
          window.location.href = '/pwa/dashboard';
        }, 1000);
      } else {
        console.log('[PWA] L\'utilisateur a refusé l\'installation');
        // Proposer d'ouvrir la PWA quand même
        if (confirm('Voulez-vous quand même accéder à l\'application ?')) {
          window.location.href = '/pwa/dashboard';
        }
      }
      
      // Réinitialiser l'événement
      setDeferredPrompt(null);
    } catch (error) {
      console.error('[PWA] Erreur lors de l\'installation:', error);
      // En cas d'erreur, rediriger vers la PWA
      window.location.href = '/pwa/dashboard';
    }
  };

  // Ne pas afficher si déjà installée
  if (isInstalled) {
    return (
      <div className="install-pwa-installed">
        <div className="install-icon">✅</div>
        <div className="install-text">
          <strong>Application installée</strong>
          <span>L'application est déjà installée sur votre appareil</span>
        </div>
      </div>
    );
  }

  // Toujours afficher le bouton, même si l'installation native n'est pas disponible
  return (
    <div className="install-pwa-container">
      <button
        onClick={handleInstallClick}
        className="btn btn-primary btn-large install-pwa-btn"
        aria-label="Installer l'application"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="7 10 12 15 17 10"></polyline>
          <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>
        <span>Installer l'application</span>
      </button>
      <p className="install-pwa-hint">
        {deferredPrompt 
          ? "Installez l'application pour un accès rapide et une meilleure expérience"
          : "Cliquez pour accéder à l'application ou suivez les instructions de votre navigateur pour l'installer"}
      </p>
    </div>
  );
};

export default InstallPWAButton;


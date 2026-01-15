// Utilitaires pour la PWA

// Enregistrer le Service Worker
export async function registerServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if ('serviceWorker' in navigator) {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js', {
        scope: '/'
      });
      console.log('[PWA] Service Worker enregistré avec succès:', registration.scope);
      return registration;
    } catch (error) {
      console.error('[PWA] Erreur lors de l\'enregistrement du Service Worker:', error);
      return null;
    }
  }
  return null;
}

// Demander la permission pour les notifications
export async function requestNotificationPermission(): Promise<NotificationPermission> {
  if ('Notification' in window) {
    const permission = await Notification.requestPermission();
    console.log('[PWA] Permission de notification:', permission);
    return permission;
  }
  return 'denied';
}

// Vérifier si l'app est installée
export function isAppInstalled(): boolean {
  // Pour les navigateurs qui supportent display-mode
  if (window.matchMedia('(display-mode: standalone)').matches) {
    return true;
  }
  // Pour iOS
  if ((window.navigator as any).standalone) {
    return true;
  }
  return false;
}

// Détecter si on est sur mobile
export function isMobile(): boolean {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
}

// Installer la PWA
export async function installPWA(): Promise<boolean> {
  // Cette fonction sera appelée par le bouton d'installation
  // L'installation se fait via le navigateur
  return true;
}

// Fonction pour déclencher l'invite d'installation
export async function promptInstall(): Promise<boolean> {
  const deferredPrompt = (window as any).deferredPrompt;
  if (deferredPrompt) {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    (window as any).deferredPrompt = null;
    return outcome === 'accepted';
  }
  return false;
}

// Obtenir la géolocalisation
export async function getGeolocation(): Promise<GeolocationPosition | null> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Géolocalisation non supportée'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => resolve(position),
      (error) => reject(error),
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  });
}

// Partager du contenu
export async function shareContent(data: ShareData): Promise<boolean> {
  if (navigator.share) {
    try {
      await navigator.share(data);
      return true;
    } catch (error) {
      console.error('[PWA] Erreur lors du partage:', error);
      return false;
    }
  }
  // Fallback: copier dans le presse-papier
  if (data.url) {
    try {
      await navigator.clipboard.writeText(data.url);
      alert('Lien copié dans le presse-papier !');
      return true;
    } catch (error) {
      console.error('[PWA] Erreur lors de la copie:', error);
      return false;
    }
  }
  return false;
}

// Sauvegarder dans le stockage local
export function saveToLocalStorage(key: string, value: any): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('[PWA] Erreur lors de la sauvegarde:', error);
  }
}

// Charger depuis le stockage local
export function loadFromLocalStorage<T>(key: string): T | null {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.error('[PWA] Erreur lors du chargement:', error);
    return null;
  }
}

// Vérifier la connexion
export function isOnline(): boolean {
  return navigator.onLine;
}

// Écouter les changements de connexion
export function onConnectionChange(callback: (online: boolean) => void): () => void {
  const handleOnline = () => callback(true);
  const handleOffline = () => callback(false);

  window.addEventListener('online', handleOnline);
  window.addEventListener('offline', handleOffline);

  return () => {
    window.removeEventListener('online', handleOnline);
    window.removeEventListener('offline', handleOffline);
  };
}

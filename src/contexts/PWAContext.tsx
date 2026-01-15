import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserStatus, UserRole, Badge, Notification, UserProfile, LocalAction } from '../types/pwa';
import { 
  registerServiceWorker, 
  requestNotificationPermission,
  isAppInstalled,
  isOnline,
  onConnectionChange,
  saveToLocalStorage,
  loadFromLocalStorage
} from '../utils/pwa';

interface PWAContextType {
  // État utilisateur
  userStatus: UserStatus | null;
  userProfile: UserProfile | null;
  setUserStatus: (status: UserStatus) => void;
  setUserProfile: (profile: UserProfile) => void;
  
  // PWA
  isInstalled: boolean;
  isOnline: boolean;
  serviceWorkerRegistered: boolean;
  
  // Actions
  updateRole: (role: UserRole) => void;
  addBadge: (badge: Badge) => void;
  addPoints: (points: number) => void;
  completeAction: () => void;
  addShare: () => void;
  
  // Notifications
  notifications: Notification[];
  addNotification: (notification: Notification) => void;
  markNotificationAsRead: (id: string) => void;
  
  // Actions locales
  localActions: LocalAction[];
  setLocalActions: (actions: LocalAction[]) => void;
}

const PWAContext = createContext<PWAContextType | undefined>(undefined);

export function PWAProvider({ children }: { children: ReactNode }) {
  const [userStatus, setUserStatusState] = useState<UserStatus | null>(null);
  const [userProfile, setUserProfileState] = useState<UserProfile | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isOnlineState, setIsOnlineState] = useState(true);
  const [serviceWorkerRegistered, setServiceWorkerRegistered] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [localActions, setLocalActions] = useState<LocalAction[]>([]);

  // Initialisation
  useEffect(() => {
    // Charger les données depuis le localStorage
    const savedStatus = loadFromLocalStorage<UserStatus>('userStatus');
    const savedProfile = loadFromLocalStorage<UserProfile>('userProfile');
    const savedNotifications = loadFromLocalStorage<Notification[]>('notifications') || [];
    
    if (savedStatus) {
      setUserStatusState(savedStatus);
    } else {
      // État par défaut
      setUserStatusState({
        role: 'visiteur',
        level: 1,
        points: 0,
        badges: [],
        actionsCompleted: 0,
        sharesCount: 0
      });
    }
    
    if (savedProfile) {
      setUserProfileState(savedProfile);
    }
    
    setNotifications(savedNotifications);
    
    // Vérifier si l'app est installée
    setIsInstalled(isAppInstalled());
    
    // Vérifier la connexion
    setIsOnlineState(isOnline());
    
    // Enregistrer le Service Worker
    registerServiceWorker().then((registration) => {
      if (registration) {
        setServiceWorkerRegistered(true);
      }
    });
    
    // Demander la permission pour les notifications
    requestNotificationPermission();
    
    // Écouter les changements de connexion
    const unsubscribe = onConnectionChange((online) => {
      setIsOnlineState(online);
    });
    
    return () => {
      unsubscribe();
    };
  }, []);

  // Sauvegarder les changements
  useEffect(() => {
    if (userStatus) {
      saveToLocalStorage('userStatus', userStatus);
    }
  }, [userStatus]);

  useEffect(() => {
    if (userProfile) {
      saveToLocalStorage('userProfile', userProfile);
    }
  }, [userProfile]);

  useEffect(() => {
    saveToLocalStorage('notifications', notifications);
  }, [notifications]);

  const setUserStatus = (status: UserStatus) => {
    setUserStatusState(status);
  };

  const setUserProfile = (profile: UserProfile) => {
    setUserProfileState(profile);
  };

  const updateRole = (role: UserRole) => {
    if (userStatus) {
      const newStatus = {
        ...userStatus,
        role,
        level: role === 'militant' ? 3 : role === 'ambassadeur' ? 2 : role === 'sympathisant' ? 1 : 0
      };
      setUserStatus(newStatus);
    }
  };

  const addBadge = (badge: Badge) => {
    if (userStatus && !userStatus.badges.find(b => b.id === badge.id)) {
      const newStatus = {
        ...userStatus,
        badges: [...userStatus.badges, { ...badge, unlockedAt: new Date() }]
      };
      setUserStatus(newStatus);
    }
  };

  const addPoints = (points: number) => {
    if (userStatus) {
      const newStatus = {
        ...userStatus,
        points: userStatus.points + points,
        level: Math.floor((userStatus.points + points) / 100) + 1
      };
      setUserStatus(newStatus);
    }
  };

  const completeAction = () => {
    if (userStatus) {
      const newStatus = {
        ...userStatus,
        actionsCompleted: userStatus.actionsCompleted + 1
      };
      setUserStatus(newStatus);
      addPoints(10);
    }
  };

  const addShare = () => {
    if (userStatus) {
      const newStatus = {
        ...userStatus,
        sharesCount: userStatus.sharesCount + 1
      };
      setUserStatus(newStatus);
      addPoints(5);
    }
  };

  const addNotification = (notification: Notification) => {
    setNotifications(prev => [notification, ...prev]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notif => notif.id === id ? { ...notif, read: true } : notif)
    );
  };

  return (
    <PWAContext.Provider
      value={{
        userStatus,
        userProfile,
        setUserStatus,
        setUserProfile,
        isInstalled,
        isOnline: isOnlineState,
        serviceWorkerRegistered,
        updateRole,
        addBadge,
        addPoints,
        completeAction,
        addShare,
        notifications,
        addNotification,
        markNotificationAsRead,
        localActions,
        setLocalActions
      }}
    >
      {children}
    </PWAContext.Provider>
  );
}

export function usePWA() {
  const context = useContext(PWAContext);
  if (context === undefined) {
    throw new Error('usePWA must be used within a PWAProvider');
  }
  return context;
}

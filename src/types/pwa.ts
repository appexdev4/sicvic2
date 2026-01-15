// Types pour la PWA

export type UserRole = 'visiteur' | 'sympathisant' | 'ambassadeur' | 'militant';

export type UserStatus = {
  role: UserRole;
  level: number;
  points: number;
  badges: Badge[];
  actionsCompleted: number;
  sharesCount: number;
};

export type Badge = {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
};

export type LocalAction = {
  id: string;
  title: string;
  description: string;
  type: 'reunion' | 'sensibilisation' | 'evenement' | 'autre';
  location: {
    city: string;
    district?: string;
    address?: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  date: Date;
  contact?: {
    name: string;
    phone?: string;
    email?: string;
  };
  participants?: number;
};

export type ShareContent = {
  id: string;
  type: 'message' | 'visuel' | 'video';
  title: string;
  content: string;
  imageUrl?: string;
  videoUrl?: string;
  shareCount: number;
  createdAt: Date;
};

export type Notification = {
  id: string;
  type: 'actualite' | 'deplacement' | 'mobilisation' | 'action-urgente';
  title: string;
  message: string;
  url?: string;
  read: boolean;
  createdAt: Date;
};

export type UserProfile = {
  id: string;
  name?: string;
  phone?: string;
  email?: string;
  location?: {
    city: string;
    district?: string;
  };
  language: 'fr' | 'ln' | 'kg';
  notificationsEnabled: boolean;
  createdAt: Date;
};


// Types pour les réalisations
export interface Realisation {
  id: number;
  title: string;
  description: string;
  location: string;
  image: string;
  lat: number;
  lng: number;
}

// Types pour les messages du chatbot
export interface ChatMessage {
  text: string;
  isUser: boolean;
  time: string;
}

// Types pour les axes de vision
export interface VisionAxis {
  id: number;
  title: string;
  text: string;
  goals: string[];
  icon: React.ReactNode;
}

// Types pour les cartes sociales
export interface SocialCard {
  id: number;
  type: 'video' | 'quote' | 'photo';
  title: string;
  text?: string;
  image?: string;
  author?: string;
  timestamp: string;
  isLive?: boolean;
}

// Types pour les cartes de vérité
export interface TruthCard {
  id: number;
  title: string;
  text: string;
  isTrue: boolean;
  source?: string;
  backText: string;
}


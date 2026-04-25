export type UserRole = 'artist' | 'buyer';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  role: UserRole;
  bio?: string;
  rating?: number;
  reviewCount?: number;
  social?: {
    instagram?: string;
    twitter?: string;
  };
  createdAt: string;
}

export interface Artwork {
  id: string;
  artistId: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  image: string;
  category: string;
  tags: string[];
  createdAt: string;
}

export type OrderStatus = 'pending' | 'accepted' | 'in-progress' | 'delivered' | 'completed' | 'cancelled';

export interface Order {
  id: string;
  buyerId: string;
  artistId: string;
  artworkId?: string;
  type: 'listing' | 'custom';
  status: OrderStatus;
  price: number;
  customerNote?: string;
  referenceImage?: string;
  estimatedDelivery?: string;
  updates?: { date: string; text: string }[];
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  image?: string;
  timestamp: string;
}

export interface Review {
  id: string;
  orderId: string;
  authorId: string;
  targetId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

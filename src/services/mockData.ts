import { Artwork, UserProfile, Review, Order } from '../types';

export const MOCK_USERS: UserProfile[] = [
  {
    uid: 'artist_1',
    displayName: 'Elena Vance',
    email: 'elena@fylora.studio',
    photoURL: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    role: 'artist',
    bio: 'Contemporary digital artist specializing in ethereal landscapes and portraits.',
    rating: 4.9,
    reviewCount: 128,
    social: { instagram: 'elena_v', twitter: 'elenavart' },
    createdAt: new Date().toISOString(),
  },
  {
    uid: 'artist_2',
    displayName: 'Julian Rivers',
    email: 'julian@fylora.studio',
    photoURL: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    role: 'artist',
    bio: 'Abstract expressionist finding beauty in urban decay and architectural lines.',
    rating: 4.7,
    reviewCount: 85,
    createdAt: new Date().toISOString(),
  },
  {
    uid: 'buyer_1',
    displayName: 'Marcus Aurelius',
    email: 'marcus@patron.com',
    photoURL: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    role: 'buyer',
    createdAt: new Date().toISOString(),
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-7721',
    buyerId: 'buyer_1',
    artistId: 'artist_1',
    artworkId: 'art_1',
    type: 'listing',
    status: 'in-progress',
    price: 450,
    estimatedDelivery: new Date(Date.now() + 86400000 * 7).toISOString(),
    updates: [
      { date: new Date().toISOString(), text: 'Commission accepted. Sketching phase started.' }
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'ORD-9902',
    buyerId: 'buyer_1',
    artistId: 'artist_2',
    artworkId: 'art_3',
    type: 'listing',
    status: 'delivered',
    price: 320,
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

export const MOCK_ARTWORKS: Artwork[] = [
  {
    id: 'art_1',
    artistId: 'artist_1',
    title: 'Neon Dreams',
    description: 'A vibrant exploration of cyber-punk aesthetics in a digital medium.',
    price: 450,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
    category: 'Digital Art',
    tags: ['Cyberpunk', 'Neon', 'Digital'],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'art_2',
    artistId: 'artist_1',
    title: 'Ethereal Forest',
    description: 'The moment where light touches the morning mist in an ancient woodland.',
    price: 600,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=800',
    category: 'Digital Art',
    tags: ['Nature', 'Light', 'Abstract'],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'art_3',
    artistId: 'artist_2',
    title: 'Steel Pulse',
    description: 'An abstract take on the rhythm of city life using industrial textures.',
    price: 320,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=800',
    category: 'Abstract',
    tags: ['Urban', 'Texture', 'Industrial'],
    createdAt: new Date().toISOString(),
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'rev_1',
    orderId: 'ord_1',
    authorId: 'buyer_1',
    targetId: 'artist_1',
    rating: 5,
    comment: 'Absolutely stunning work! The detail is even better in person.',
    createdAt: new Date().toISOString(),
  }
];

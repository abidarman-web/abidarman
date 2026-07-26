export type GameCategory =
  | 'Action'
  | 'Adventure'
  | 'Sandbox'
  | 'Horror'
  | 'Puzzle'
  | 'Platformer'
  | 'Racing'
  | 'Arcade'
  | '3D & Voxel';

export type UserRole = 'player' | 'developer' | 'admin';

export interface Game {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: GameCategory;
  tags: string[];
  coverUrl: string;
  gameUrl: string; // iframe source URL or blob URL
  isFeatured: boolean;
  isTrending: boolean;
  isTopRated: boolean;
  isVerifiedDev: boolean;
  rating: number; // 1-5
  ratingCount: number;
  playCount: number;
  favoriteCount: number;
  authorName: string;
  authorAvatar: string;
  authorRole: UserRole;
  version: string;
  controls: { key: string; action: string }[];
  sandboxVerified: boolean;
  sizeMB: number;
  createdAt: string;
  updatedAt: string;
}

export interface GameComment {
  id: string;
  gameId: string;
  authorName: string;
  authorAvatar: string;
  isVerifiedDev: boolean;
  text: string;
  rating: number; // 1 to 5
  timestamp: string;
  likesCount: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: string; // Lucide icon name
  unlocked: boolean;
  progress: number;
  maxProgress: number;
  badgeType: 'Plays' | 'Rating' | 'Trending' | 'Developer';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  isVerifiedDev: boolean;
  bio: string;
  uploadedGamesCount: number;
  totalPlaysCount: number;
  favorites: string[]; // game IDs
  achievements: Achievement[];
}

export interface LegalDocument {
  id: string;
  title: string;
  slug: string;
  icon: string;
  lastUpdated: string;
  content: string;
}

export interface AdConfig {
  enabled: boolean;
  pubId: string;
  slotSidebar: string;
  slotBetweenLists: string;
  slotBelowDesc: string;
  slotFooter: string;
  showDemoPlaceholders: boolean;
}

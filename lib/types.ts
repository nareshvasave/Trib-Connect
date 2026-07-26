export type Role = 'USER' | 'CREATOR' | 'MODERATOR' | 'ADMIN' | 'SUPER_ADMIN';

export type ReactionType = 'LIKE' | 'LOVE' | 'CARE' | 'LAUGH' | 'WOW' | 'SAD' | 'ANGRY';

export interface User {
  id: string;
  username: string;
  name: string;
  email: string;
  avatar: string;
  coverPhoto?: string;
  bio?: string;
  role: Role;
  isVerified: boolean;
  tribe: string;
  village?: string;
  district?: string;
  state?: string;
  languages: string[];
  skills?: string[];
  followersCount: number;
  followingCount: number;
}

export interface PostReaction {
  userId: string;
  type: ReactionType;
}

export interface Comment {
  id: string;
  postId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  createdAt: string;
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorUsername: string;
  authorAvatar: string;
  authorTribe: string;
  isVerified: boolean;
  content: string;
  mediaUrl?: string;
  mediaType?: 'IMAGE' | 'VIDEO' | 'AUDIO' | 'DOCUMENT';
  tribeTag?: string;
  location?: string;
  pollOptions?: { option: string; votes: number }[];
  reactions: { type: ReactionType; count: number }[];
  commentsCount: number;
  sharesCount: number;
  isPinned?: boolean;
  createdAt: string;
}

export interface Story {
  id: string;
  authorName: string;
  authorAvatar: string;
  mediaUrl: string;
  caption?: string;
  expiresAt: string;
  isUnread?: boolean;
}

export interface Reel {
  id: string;
  authorName: string;
  authorUsername: string;
  authorAvatar: string;
  authorTribe: string;
  videoUrl: string;
  caption: string;
  audioTitle: string;
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  messageType: 'TEXT' | 'VOICE' | 'IMAGE' | 'VIDEO' | 'DOCUMENT';
  attachmentUrl?: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  participantName: string;
  participantAvatar: string;
  participantTribe: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  images: string[];
  category: 'HANDICRAFT' | 'ORGANIC_FOOD' | 'PAINTING' | 'TEXTILE' | 'JEWELRY';
  artisanName: string;
  tribeOrigin: string;
  rating: number;
  stock: number;
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  description: string;
  requirements: string[];
  deadline: string;
}

export interface Scheme {
  id: string;
  title: string;
  department: string;
  category: string;
  benefit: string;
  eligibility: string;
  deadline: string;
  applyUrl: string;
}

export interface MandiPrice {
  id: string;
  cropName: string;
  district: string;
  state: string;
  mspPrice: number;
  marketPrice: number;
  unit: string;
  trend: 'UP' | 'DOWN' | 'STABLE';
}

export interface HealthCenter {
  id: string;
  name: string;
  type: string;
  district: string;
  state: string;
  contact: string;
  isEmergencyAvailable: boolean;
}

export interface LanguageLesson {
  id: string;
  language: string;
  script?: string;
  phrase: string;
  translation: string;
  category: string;
  audioUrl?: string;
}

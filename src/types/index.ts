// Core Types for the Application
export interface User {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatar?: string;
  role: 'fan' | 'artist' | 'producer' | 'admin';
  verified: boolean;
  createdAt: string;
  lastLogin?: string;
  preferences: UserPreferences;
  subscription: SubscriptionStatus;
}

export interface UserPreferences {
  theme: 'dark' | 'light' | 'auto';
  language: 'es' | 'en';
  notifications: NotificationSettings;
  privacy: PrivacySettings;
}

export interface NotificationSettings {
  email: boolean;
  push: boolean;
  newReleases: boolean;
  events: boolean;
  collaborations: boolean;
  comments: boolean;
}

export interface PrivacySettings {
  profileVisibility: 'public' | 'private';
  showActivity: boolean;
  allowMessages: boolean;
}

export interface SubscriptionStatus {
  type: 'free' | 'premium' | 'artist';
  expiresAt?: string;
  features: string[];
}

// Music & Content Types
export interface Track {
  id: string;
  title: string;
  artist: string;
  artistId: string;
  album?: string;
  duration: number;
  audioUrl: string;
  cover: string;
  genre: string[];
  releaseDate: string;
  plays: number;
  likes: number;
  price?: number;
  isExclusive: boolean;
  lyrics?: string;
  credits: TrackCredit[];
  tags: string[];
  waveform?: number[];
}

export interface TrackCredit {
  role: string;
  name: string;
  userId?: string;
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  cover: string;
  tracks: Track[];
  createdBy: string;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

// Events & Live Content
export interface LiveEvent {
  id: string;
  title: string;
  description: string;
  type: 'concert' | 'freestyle' | 'workshop' | 'collaboration' | 'livestream';
  date: string;
  time: string;
  venue?: string;
  address?: string;
  price: number | 'free';
  capacity: number;
  attending: number;
  image: string;
  streamUrl?: string;
  ticketUrl?: string;
  artists: string[];
  tags: string[];
  status: 'upcoming' | 'live' | 'ended' | 'cancelled';
  createdBy: string;
  createdAt: string;
}

// Social & Community
export interface Comment {
  id: string;
  content: string;
  authorId: string;
  author: User;
  targetType: 'track' | 'event' | 'post';
  targetId: string;
  parentId?: string;
  replies?: Comment[];
  likes: number;
  isLiked: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface ChatMessage {
  id: string;
  content: string;
  senderId: string;
  sender: User;
  receiverId?: string;
  roomId?: string;
  type: 'text' | 'audio' | 'file' | 'collaboration_request';
  metadata?: Record<string, any>;
  createdAt: string;
  readAt?: string;
}

export interface ChatRoom {
  id: string;
  name?: string;
  type: 'direct' | 'group' | 'collaboration';
  participants: User[];
  lastMessage?: ChatMessage;
  createdAt: string;
  updatedAt: string;
}

// Marketplace
export interface Beat {
  id: string;
  title: string;
  producerId: string;
  producer: User;
  audioUrl: string;
  cover: string;
  bpm: number;
  key: string;
  genre: string[];
  mood: string[];
  price: number;
  licenses: BeatLicense[];
  tags: string[];
  plays: number;
  likes: number;
  sales: number;
  createdAt: string;
  isExclusive: boolean;
  waveform?: number[];
}

export interface BeatLicense {
  type: 'basic' | 'premium' | 'exclusive';
  price: number;
  features: string[];
  maxStreams?: number;
  commercialUse: boolean;
}

export interface Purchase {
  id: string;
  buyerId: string;
  itemType: 'beat' | 'track' | 'event_ticket';
  itemId: string;
  licenseType?: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  paymentMethod: string;
  createdAt: string;
  completedAt?: string;
}

// Analytics & Tracking
export interface AnalyticsEvent {
  id: string;
  userId?: string;
  sessionId: string;
  event: string;
  properties: Record<string, any>;
  timestamp: string;
  page: string;
  userAgent: string;
  ip?: string;
}

export interface UserBehavior {
  userId: string;
  sessionDuration: number;
  pagesVisited: string[];
  tracksPlayed: string[];
  interactions: AnalyticsEvent[];
  conversionEvents: string[];
  lastActivity: string;
}

// Newsletter & Marketing
export interface NewsletterSubscriber {
  id: string;
  email: string;
  name?: string;
  status: 'active' | 'unsubscribed' | 'bounced';
  tags: string[];
  preferences: {
    frequency: 'daily' | 'weekly' | 'monthly';
    content: string[];
  };
  subscribedAt: string;
  lastEmailSent?: string;
  source: string;
}

export interface Campaign {
  id: string;
  name: string;
  type: 'email' | 'push' | 'in_app';
  subject: string;
  content: string;
  targetAudience: string[];
  scheduledAt?: string;
  sentAt?: string;
  status: 'draft' | 'scheduled' | 'sent' | 'cancelled';
  metrics: CampaignMetrics;
}

export interface CampaignMetrics {
  sent: number;
  delivered: number;
  opened: number;
  clicked: number;
  unsubscribed: number;
  bounced: number;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, any>;
}

// Form Types
export interface ContactForm {
  name: string;
  email: string;
  type: 'collaboration' | 'booking' | 'general' | 'support';
  subject: string;
  message: string;
  eventDate?: string;
  venue?: string;
  attachments?: File[];
}

export interface BookingForm extends ContactForm {
  eventType: 'concert' | 'festival' | 'private' | 'corporate';
  expectedAttendance: number;
  duration: number;
  technicalRequirements: string;
  additionalServices: string[];
}

// PWA Types
export interface PWAInstallPrompt {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export interface ServiceWorkerMessage {
  type: 'SKIP_WAITING' | 'CACHE_UPDATED' | 'OFFLINE_READY';
  payload?: any;
}

// Artist Profile Types
export interface ArtistProfile {
  id: string;
  userId: string;
  stageName: string;
  realName?: string;
  bio: string;
  genres: string[];
  influences: string[];
  location: string;
  avatar: string;
  coverImage: string;
  socialLinks: {
    instagram?: string;
    youtube?: string;
    spotify?: string;
    soundcloud?: string;
    twitter?: string;
  };
  stats: {
    totalPlays: number;
    totalLikes: number;
    followers: number;
    collaborations: number;
  };
  portfolio: {
    tracks: Track[];
    videos: MediaItem[];
    photos: MediaItem[];
    collaborations: Collaboration[];
  };
  availability: {
    isAvailable: boolean;
    calendar: AvailabilitySlot[];
    rates: {
      feature: number;
      production: number;
      mixing: number;
    };
  };
  verification: {
    isVerified: boolean;
    verifiedAt?: string;
    badges: string[];
  };
  createdAt: string;
  updatedAt: string;
}

export interface MediaItem {
  id: string;
  type: 'image' | 'video' | 'audio';
  url: string;
  thumbnail?: string;
  title: string;
  description?: string;
  tags: string[];
  createdAt: string;
}

export interface AvailabilitySlot {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  type: 'recording' | 'collaboration' | 'meeting' | 'performance';
  isBooked: boolean;
  bookedBy?: string;
}

// Collaboration System
export interface Collaboration {
  id: string;
  title: string;
  description: string;
  type: 'track' | 'album' | 'live_performance' | 'video';
  status: 'open' | 'in_progress' | 'completed' | 'cancelled';
  initiatorId: string;
  participants: CollaborationParticipant[];
  requirements: {
    roles: string[];
    genres: string[];
    experience: 'beginner' | 'intermediate' | 'advanced' | 'professional';
    location?: string;
    budget?: {
      min: number;
      max: number;
      currency: string;
    };
  };
  timeline: {
    startDate: string;
    endDate: string;
    milestones: Milestone[];
  };
  files: CollaborationFile[];
  messages: ChatMessage[];
  contract?: Contract;
  createdAt: string;
  updatedAt: string;
}

export interface CollaborationParticipant {
  userId: string;
  user: User;
  role: string;
  status: 'invited' | 'accepted' | 'declined' | 'completed';
  contribution: string;
  payment?: {
    amount: number;
    status: 'pending' | 'paid' | 'disputed';
  };
  joinedAt: string;
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  status: 'pending' | 'in_progress' | 'completed' | 'overdue';
  assignedTo: string[];
  completedAt?: string;
}

export interface CollaborationFile {
  id: string;
  name: string;
  type: 'audio' | 'video' | 'image' | 'document';
  url: string;
  size: number;
  uploadedBy: string;
  version: number;
  isLatest: boolean;
  uploadedAt: string;
}

export interface Contract {
  id: string;
  type: 'collaboration' | 'work_for_hire' | 'revenue_share';
  terms: string;
  participants: string[];
  signatures: ContractSignature[];
  status: 'draft' | 'pending' | 'signed' | 'executed' | 'terminated';
  createdAt: string;
  signedAt?: string;
}

export interface ContractSignature {
  userId: string;
  signedAt: string;
  ipAddress: string;
  signature: string;
}

// Membership & Monetization
export interface Membership {
  id: string;
  userId: string;
  tier: 'fan' | 'supporter' | 'collaborator' | 'producer' | 'label_partner';
  status: 'active' | 'cancelled' | 'expired' | 'suspended';
  startDate: string;
  endDate?: string;
  price: number;
  currency: string;
  features: string[];
  paymentMethod: string;
  autoRenew: boolean;
  createdAt: string;
}

export interface MembershipTier {
  id: string;
  name: string;
  price: number;
  currency: string;
  interval: 'monthly' | 'yearly';
  features: string[];
  limits: {
    downloads: number;
    uploads: number;
    collaborations: number;
    storage: number; // in MB
  };
  benefits: string[];
  isPopular: boolean;
  order: number;
}

// Gamification & Engagement
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'music' | 'collaboration' | 'community' | 'milestone';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  points: number;
  requirements: {
    type: string;
    value: number;
    timeframe?: string;
  };
  unlockedBy: string[];
  createdAt: string;
}

export interface UserAchievement {
  id: string;
  userId: string;
  achievementId: string;
  achievement: Achievement;
  unlockedAt: string;
  progress: number;
}

export interface Leaderboard {
  id: string;
  name: string;
  type: 'weekly' | 'monthly' | 'yearly' | 'all_time';
  category: 'plays' | 'likes' | 'collaborations' | 'points';
  entries: LeaderboardEntry[];
  startDate: string;
  endDate?: string;
  updatedAt: string;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  user: User;
  score: number;
  change: number; // position change from previous period
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'creative' | 'collaboration' | 'engagement' | 'skill';
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
  startDate: string;
  endDate: string;
  requirements: string[];
  prizes: {
    first: string;
    second: string;
    third: string;
    participation: string;
  };
  participants: string[];
  submissions: ChallengeSubmission[];
  status: 'upcoming' | 'active' | 'judging' | 'completed';
  createdAt: string;
}

export interface ChallengeSubmission {
  id: string;
  challengeId: string;
  userId: string;
  user: User;
  title: string;
  description: string;
  files: MediaItem[];
  votes: number;
  rank?: number;
  submittedAt: string;
}

// Recommendations & AI
export interface Recommendation {
  id: string;
  userId: string;
  type: 'artist' | 'track' | 'collaboration' | 'event';
  targetId: string;
  score: number;
  reason: string;
  algorithm: string;
  createdAt: string;
  interactedAt?: string;
  feedback?: 'like' | 'dislike' | 'not_interested';
}

export interface UserPreference {
  userId: string;
  genres: string[];
  moods: string[];
  instruments: string[];
  collaborationTypes: string[];
  activityTimes: string[];
  location: {
    city: string;
    country: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  updatedAt: string;
}

// Promotion & Marketing Tools
export interface EPK {
  id: string;
  artistId: string;
  title: string;
  description: string;
  pressPhotos: MediaItem[];
  biography: string;
  discography: Track[];
  pressQuotes: PressQuote[];
  contactInfo: {
    email: string;
    phone?: string;
    manager?: string;
    label?: string;
  };
  socialStats: {
    instagram: number;
    youtube: number;
    spotify: number;
    soundcloud: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface PressQuote {
  id: string;
  quote: string;
  source: string;
  author: string;
  date: string;
  url?: string;
}

export interface SocialTemplate {
  id: string;
  name: string;
  type: 'instagram_post' | 'instagram_story' | 'twitter' | 'facebook';
  template: string;
  variables: string[];
  preview: string;
  category: 'release' | 'event' | 'collaboration' | 'general';
  createdAt: string;
}

export interface ReleaseCalendar {
  id: string;
  artistId: string;
  title: string;
  type: 'single' | 'ep' | 'album' | 'mixtape';
  releaseDate: string;
  platforms: string[];
  promotionPlan: PromotionActivity[];
  status: 'planned' | 'in_progress' | 'released' | 'cancelled';
  createdAt: string;
}

export interface PromotionActivity {
  id: string;
  type: 'social_post' | 'email' | 'playlist_pitch' | 'press_release';
  title: string;
  scheduledDate: string;
  platform?: string;
  content: string;
  status: 'scheduled' | 'sent' | 'failed';
  metrics?: {
    reach: number;
    engagement: number;
    clicks: number;
  };
}
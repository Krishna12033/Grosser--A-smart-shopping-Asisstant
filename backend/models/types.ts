/**
 * Grosser Backend Data Models - TypeScript Definitions
 *
 * These types match the PostgreSQL schema and provide type safety
 * for the frontend and backend.
 */

// =====================================================
// ENUMS
// =====================================================

export enum UserRole {
  ADMIN = 'admin',
  MEMBER = 'member',
  VIEWER = 'viewer'
}

export enum ItemCategory {
  GROCERY = 'grocery',
  HOUSEHOLD = 'household',
  COSMETICS = 'cosmetics',
  OTHER = 'other'
}

export enum NotificationType {
  PRE_SHOPPING = 'pre_shopping',
  SHOPPING_DAY = 'shopping_day',
  ITEM_PREDICTION = 'item_prediction',
  MISSED_SHOPPING = 'missed_shopping',
  FAMILY_INVITE = 'family_invite',
  SYSTEM = 'system'
}

export enum NotificationFrequency {
  ALWAYS = 'always',
  DAILY = 'daily',
  WEEKLY = 'weekly',
  NEVER = 'never'
}

// =====================================================
// USER MODELS
// =====================================================

export interface User {
  id: string;
  email: string;
  phoneNumber?: string | null;
  passwordHash?: string | null;

  // Profile
  firstName?: string | null;
  lastName?: string | null;
  profilePictureUrl?: string | null;

  // Settings
  defaultShoppingDay?: number | null; // 0=Sunday, 6=Saturday
  timezone: string;

  // OAuth
  googleId?: string | null;

  // Metadata
  createdAt: Date;
  updatedAt: Date;
  lastLoginAt?: Date | null;
  isActive: boolean;
  deletedAt?: Date | null;
}

export interface UserProfile {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  profilePictureUrl?: string;
  defaultShoppingDay?: number;
}

// =====================================================
// FAMILY GROUP MODELS
// =====================================================

export interface FamilyGroup {
  id: string;
  name: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
}

export interface FamilyMember {
  id: string;
  familyGroupId: string;
  userId: string;
  role: UserRole;
  joinedAt: Date;
  invitedBy?: string | null;
}

export interface FamilyMemberWithDetails extends FamilyMember {
  email: string;
  firstName?: string;
  lastName?: string;
  profilePictureUrl?: string;
  familyGroupName: string;
}

// =====================================================
// SHOPPING ITEM MODELS
// =====================================================

export interface ShoppingItem {
  id: string;

  // Ownership
  userId?: string | null;
  familyGroupId?: string | null;

  // Item details
  name: string;
  category: ItemCategory;
  quantity?: string | null;

  // Status
  isPurchased: boolean;
  isPending: boolean;

  // Attribution
  addedBy?: string | null;
  purchasedBy?: string | null;
  purchasedAt?: Date | null;

  // Metadata
  createdAt: Date;
  updatedAt: Date;
}

export interface ShoppingItemWithAttribution extends ShoppingItem {
  addedByEmail?: string;
  addedByName?: string;
  purchasedByEmail?: string;
  purchasedByName?: string;
}

export interface CreateShoppingItemDTO {
  name: string;
  category: ItemCategory;
  quantity?: string;
  userId?: string;
  familyGroupId?: string;
}

export interface UpdateShoppingItemDTO {
  name?: string;
  category?: ItemCategory;
  quantity?: string;
  isPurchased?: boolean;
  isPending?: boolean;
}

// =====================================================
// PURCHASE HISTORY MODELS
// =====================================================

export interface PurchaseHistory {
  id: string;

  // Ownership
  userId?: string | null;
  familyGroupId?: string | null;

  // Item details
  itemName: string;
  category: ItemCategory;
  quantity?: string | null;

  // Purchase details
  purchasedBy?: string | null;
  purchasedAt: Date;

  // AI tracking
  lastPurchaseIntervalDays?: number | null;

  // Reference
  originalItemId?: string | null;

  // Metadata
  createdAt: Date;
}

// =====================================================
// NOTIFICATION MODELS
// =====================================================

export interface Notification {
  id: string;
  userId: string;

  // Notification details
  type: NotificationType;
  title: string;
  body: string;

  // Data payload
  data?: Record<string, any> | null;

  // Status
  isRead: boolean;
  isSent: boolean;
  sentAt?: Date | null;

  // Scheduling
  scheduledFor?: Date | null;

  // Metadata
  createdAt: Date;
}

export interface NotificationPreferences {
  id: string;
  userId: string;

  // Global settings
  notificationsEnabled: boolean;

  // Per-type settings
  preShoppingEnabled: boolean;
  shoppingDayEnabled: boolean;
  itemPredictionEnabled: boolean;
  missedShoppingEnabled: boolean;
  familyInviteEnabled: boolean;
  systemEnabled: boolean;

  // Frequency
  frequency: NotificationFrequency;

  // Quiet hours
  quietHoursEnabled: boolean;
  quietHoursStart?: string | null; // Time string "HH:MM:SS"
  quietHoursEnd?: string | null;

  // Device tokens
  deviceTokens: string[];

  // Metadata
  createdAt: Date;
  updatedAt: Date;
}

export interface UpdateNotificationPreferencesDTO {
  notificationsEnabled?: boolean;
  preShoppingEnabled?: boolean;
  shoppingDayEnabled?: boolean;
  itemPredictionEnabled?: boolean;
  missedShoppingEnabled?: boolean;
  familyInviteEnabled?: boolean;
  systemEnabled?: boolean;
  frequency?: NotificationFrequency;
  quietHoursEnabled?: boolean;
  quietHoursStart?: string;
  quietHoursEnd?: string;
}

// =====================================================
// FAMILY INVITE MODELS
// =====================================================

export interface FamilyInvite {
  id: string;
  familyGroupId: string;

  // Invite details
  invitedPhoneNumber: string;
  invitedBy: string;
  role: UserRole;

  // Invite token
  inviteToken: string;

  // Status
  isAccepted: boolean;
  acceptedBy?: string | null;
  acceptedAt?: Date | null;

  // Expiration
  expiresAt: Date;

  // Metadata
  createdAt: Date;
}

export interface CreateFamilyInviteDTO {
  familyGroupId: string;
  phoneNumber: string;
  role?: UserRole;
}

// =====================================================
// AI PREDICTION MODELS
// =====================================================

export interface AIPrediction {
  id: string;

  // Ownership
  userId?: string | null;
  familyGroupId?: string | null;

  // Prediction details
  itemName: string;
  category: ItemCategory;

  // Prediction data
  averageIntervalDays: number;
  lastPurchaseDate: Date;
  predictedRunOutDate: Date;
  confidenceScore?: number | null; // 0.0 to 1.0

  // Status
  isActive: boolean;
  wasShown: boolean;
  wasActioned: boolean;

  // Metadata
  createdAt: Date;
  updatedAt: Date;
}

// =====================================================
// SESSION MODELS
// =====================================================

export interface Session {
  id: string;
  userId: string;

  // Session details
  token: string;
  deviceInfo?: Record<string, any> | null;

  // Expiration
  expiresAt: Date;

  // Metadata
  createdAt: Date;
  lastAccessedAt: Date;
}

export interface CreateSessionDTO {
  userId: string;
  deviceInfo?: Record<string, any>;
  expiresInDays?: number; // Default 30
}

// =====================================================
// AUDIT LOG MODELS
// =====================================================

export interface AuditLog {
  id: string;
  userId?: string | null;

  // Action details
  action: string;
  entityType?: string | null;
  entityId?: string | null;

  // Request metadata
  ipAddress?: string | null;
  userAgent?: string | null;

  // Additional data
  metadata?: Record<string, any> | null;

  // Timestamp
  createdAt: Date;
}

// =====================================================
// AUTHENTICATION MODELS
// =====================================================

export interface SignupDTO {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
}

export interface LoginDTO {
  email: string;
  password: string;
  deviceInfo?: Record<string, any>;
}

export interface GoogleLoginDTO {
  googleIdToken: string;
  deviceInfo?: Record<string, any>;
}

export interface AuthResponse {
  user: UserProfile;
  token: string;
  expiresAt: Date;
}

// =====================================================
// API RESPONSE MODELS
// =====================================================

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  meta?: {
    timestamp: Date;
    requestId?: string;
  };
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// =====================================================
// CONSTANTS
// =====================================================

export const DAYS_OF_WEEK = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday'
] as const;

export const CATEGORY_ICONS = {
  [ItemCategory.GROCERY]: '🛒',
  [ItemCategory.HOUSEHOLD]: '🏠',
  [ItemCategory.COSMETICS]: '💄',
  [ItemCategory.OTHER]: '📦'
} as const;

export const CATEGORY_LABELS = {
  [ItemCategory.GROCERY]: 'Grocery',
  [ItemCategory.HOUSEHOLD]: 'Household',
  [ItemCategory.COSMETICS]: 'Cosmetics',
  [ItemCategory.OTHER]: 'Other'
} as const;

// =====================================================
// UTILITY TYPES
// =====================================================

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type RequireAtLeastOne<T, Keys extends keyof T = keyof T> =
  Pick<T, Exclude<keyof T, Keys>> &
  {
    [K in Keys]-?: Required<Pick<T, K>> & Partial<Pick<T, Exclude<Keys, K>>>;
  }[Keys];

// =====================================================
// VALIDATION HELPERS
// =====================================================

export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  return emailRegex.test(email);
};

export const isValidPhoneNumber = (phone: string): boolean => {
  // Basic validation - can be enhanced based on region
  const phoneRegex = /^\+?[1-9]\d{1,14}$/;
  return phoneRegex.test(phone.replace(/[\s()-]/g, ''));
};

export const isValidShoppingDay = (day: number): boolean => {
  return day >= 0 && day <= 6;
};

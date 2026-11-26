/**
 * Door2Fix Mobile — Shared TypeScript Type Definitions
 * =====================================================
 * These types mirror the Prisma schema but are safe to use
 * in both server (API routes, Server Actions) and client
 * (React components) contexts.
 *
 * Import from:  import type { ... } from '@/types';
 */

// ─────────────────────────────────────────────────────
// CATALOG TYPES
// ─────────────────────────────────────────────────────

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logoUrl: string | null;
  isActive: boolean;
  order: number;
  createdAt: Date;
  _count?: { models: number };
}

export interface Model {
  id: string;
  brandId: string;
  brand?: Brand;
  name: string;
  slug: string;
  series: string | null;
  imageUrl: string | null;
  isActive: boolean;
  createdAt: Date;
  _count?: { repairParts: number };
}

export interface RepairCategory {
  id: string;
  name: string;         // "Screen", "Battery", "Charging Jack"
  code: string;         // "SCREEN", "BATTERY", "CHARGING_JACK"
  iconName: string | null;
  description: string | null;
  typicalMins: number;
  isDoorstep: boolean;
}

/**
 * Quality tiers — NEVER use "original" or "genuine"
 * Approved values only:
 */
export type QualityTier =
  | 'Door2Fix Premium'
  | 'Local AMOLED'
  | 'Local Incell'
  | 'Door2Fix Battery'
  | 'Local Battery'
  | 'Standard';

export interface RepairPart {
  id: string;
  modelId: string;
  model?: Model;
  categoryId: string;
  category?: RepairCategory;
  partName: string;
  qualityTier: QualityTier;
  offerPrice: number;        // INR
  mrp: number | null;        // INR
  warrantyDays: number;      // 0 | 30 | 90 | 180
  warrantyText: string | null;
  isAvailable: boolean;
}

/** Grouped view for the repair page UI: category → tiers */
export interface RepairGroup {
  category: RepairCategory;
  parts: RepairPart[];
}

// ─────────────────────────────────────────────────────
// BOOKING / CART TYPES
// ─────────────────────────────────────────────────────

export interface CartItem {
  partId: string;
  partName: string;
  qualityTier: QualityTier;
  offerPrice: number;
  warrantyText: string | null;
  categoryName: string;
  modelName: string;
  brandName: string;
}

export interface PriceQuote {
  items: CartItem[];
  partsSubtotal: number;
  visitFee: number;        // Always ₹100
  totalAmount: number;     // partsSubtotal + visitFee
  inspectionFee: number;   // ₹350 — only if customer declines
}

export interface BookingSlotOption {
  label: string;   // "10:00 AM – 12:00 PM"
  value: string;   // "10:00-12:00"
  available: boolean;
}

// ─────────────────────────────────────────────────────
// ORDER TYPES
// ─────────────────────────────────────────────────────

export type OrderStatus =
  | 'REQUEST_RECEIVED'
  | 'CONFIRMED'
  | 'TECHNICIAN_ASSIGNED'
  | 'OUT_FOR_REPAIR'
  | 'REPAIR_IN_PROGRESS'
  | 'REPAIR_COMPLETED'
  | 'CANCELLED';

export interface OrderItem {
  id: string;
  orderId: string;
  partId: string;
  partName: string;
  tier: QualityTier;
  price: number;
  warranty: string | null;
}

export interface OrderStatusHistoryEntry {
  id: string;
  orderId: string;
  status: OrderStatus;
  notes: string | null;
  actor: 'SYSTEM' | 'ADMIN' | 'TECHNICIAN';
  timestamp: Date;
}

export interface Order {
  id: string;
  referenceId: string;    // "D2F-20261116-8921"
  customerName: string;
  customerMobile: string;
  customerEmail: string | null;
  locality: string;
  pincode: string;
  address: string;
  landmark: string | null;
  scheduledDate: Date;
  scheduledSlot: string;
  problemNotes: string | null;
  partsSubtotal: number;
  visitFee: number;        // ₹100 always
  totalAmount: number;
  inspectionFee: number;   // ₹350 (conditional)
  status: OrderStatus;
  technicianId: string | null;
  technician?: Technician;
  items: OrderItem[];
  statusHistory: OrderStatusHistoryEntry[];
  createdAt: Date;
  updatedAt: Date;
}

// ─────────────────────────────────────────────────────
// TECHNICIAN TYPES
// ─────────────────────────────────────────────────────

export interface Technician {
  id: string;
  fullName: string;
  mobile: string;
  serviceArea: string;
  skills: string[];        // Parsed JSON array of category codes
  isActive: boolean;
  dailyMaxJobs: number;
  createdAt: Date;
  _count?: { orders: number };
}

// ─────────────────────────────────────────────────────
// API RESPONSE TYPES
// ─────────────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// ─────────────────────────────────────────────────────
// FORM INPUT TYPES
// ─────────────────────────────────────────────────────

export interface BookingFormInput {
  customerName: string;
  customerMobile: string;
  customerEmail?: string;
  locality: string;
  pincode: string;
  address: string;
  landmark?: string;
  scheduledDate: string;   // ISO date string
  scheduledSlot: string;
  problemNotes?: string;
  partIds: string[];        // Array of RepairPart.id values
}

export interface OtpRequestInput {
  mobile: string;
}

export interface OtpVerifyInput {
  mobile: string;
  otp: string;
}

// ─────────────────────────────────────────────────────
// ADMIN DASHBOARD TYPES
// ─────────────────────────────────────────────────────

export interface DashboardStats {
  pending: number;
  active: number;
  completed: number;
  cancelled: number;
  revenueToday: number;
  revenueThisMonth: number;
}

export interface AdminOrderListItem {
  id: string;
  referenceId: string;
  customerName: string;
  customerMobile: string;
  locality: string;
  scheduledDate: Date;
  scheduledSlot: string;
  totalAmount: number;
  status: OrderStatus;
  technicianName: string | null;
  itemCount: number;
  createdAt: Date;
}

// ─────────────────────────────────────────────────────
// SEO / PAGE METADATA TYPES
// ─────────────────────────────────────────────────────

export interface PageMetadata {
  title: string;
  description: string;
  keywords?: string[];
  canonicalUrl?: string;
  ogImage?: string;
}

export interface LocalAreaPage {
  area: string;         // "Vastrapur"
  slug: string;         // "vastrapur"
  pincode: string;
  description: string;
  nearbyAreas: string[];
}

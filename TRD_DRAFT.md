# DOOR2FIX MOBILE — TECHNICAL REQUIREMENTS DOCUMENT (TRD)
**Document Version:** 1.0 (Draft for Architecture Review)  
**Date:** 16 November 2026  
**Lead Full-Stack Architect:** Antigravity Engineering Team  

---

## 1. Technology Stack Analysis & Architectural Decision

### 1.1 Comparative Evaluation

| Dimension | Option 1: Next.js 15 (App Router) + TypeScript (Recommended) | Option 2: React 19 (Vite) SPA + Django REST Framework |
|---|---|---|
| **Local SEO & Discovery** | **Superior**: Server-Side Rendering (SSR) & Static Site Generation (SSG) allow indexing of all 797 model repair pages and local Ahmedabad area hubs. | **Weak**: Single-Page App (SPA) renders blank HTML on initial crawl. Googlebot must execute heavy client JS; high risk of missed local indexation. |
| **Codebase & Complexity** | **Unified Full-Stack**: Single repository, unified TypeScript types shared across UI, validation (Zod), and database layer (Prisma/Drizzle). | **Fragmented**: Two separate repositories/runtimes (Node + Python/Django). Requires cross-language schema syncing and CORS configuration. |
| **Operational & Hosting Cost** | **Zero/Low Cost**: Can deploy completely on Vercel, Netlify, or single low-cost VPS (< ₹800/mo) with serverless edge caching. Perfectly fits startup budget. | **Higher Cost & DevOps Overhead**: Requires running 2 persistent containers (Gunicorn + Node), Redis, Celery workers, and reverse proxy (Nginx). |
| **Performance & LCP** | Fast initial page loads via server-streamed HTML, automatic image optimization (`next/image`), and minimal client bundle overhead. | Requires loading large client JS bundles before rendering brand/model lists. |

### 1.2 Architect Recommendation & Verdict
We recommend **Next.js 15 (App Router) + TypeScript + Tailwind CSS + Shadcn UI + Prisma ORM with SQLite (Local Prototype) migrating to PostgreSQL (Production)**.

*Note for Founder*: If existing Django business workflows or admin modules are specifically requested by the owner, Next.js can effortlessly interface with Django REST Framework via REST/JSON. However, for a fast, SEO-dominant, conversion-driven mobile repair platform, the unified Next.js App Router architecture provides unmatched agility, SEO power, and cost efficiency.

---

## 2. System Architecture & High-Level Data Flow

```
┌────────────────────────────────────────────────────────────────────────┐
│                        CUSTOMER TOUCHPOINTS                            │
│   Mobile Browser (PWA/Responsive)  •  Desktop  •  WhatsApp Inbound     │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                 NEXT.JS 15 APP ROUTER (PRESENTATION TIER)              │
│  • Theme 2 (Modern Trust) Layout Engine                                │
│  • Unified Selection Engine (Path A: Problem-First & Path B: Brand)   │
│  • Global Selection State (Zustand / React Context)                    │
│  • Dynamic SSR Model Pages (/repair/[brand]/[model])                   │
│  • Interactive 3-Step Doorstep Checkout Wizard                         │
│  • Admin Operations & CRM Dashboard (/admin/*)                         │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                   APPLICATION LOGIC & API SERVICES                     │
│  • Server Actions & API Routes (/api/v1/*)                             │
│  • Zod Validation Schemas (Input Sanitization & Schema Defense)         │
│  • Price Snapshot Engine (Locks verified prices on order submission)   │
│  • Demo OTP & Mobile Verification Service                              │
│  • Technician Dispatch & Status State Machine                          │
│  • Dynamic WhatsApp Deep-Link Generator                                │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                         DATA STORAGE TIER                              │
│  • Prisma ORM / PostgreSQL (SQLite for local rapid prototype)          │
│  • 16 Brands, 797 Models, 4,792 Parts & Quality Tiers                  │
│  • Normalized Schema: Brands, Models, Categories, Parts, Orders,       │
│    OrderItems, Technicians, StatusHistory, CustomerProfiles            │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Database Schema Specification (Prisma Data Model)

```prisma
datasource db {
  provider = "sqlite" // Migrates to "postgresql" in production
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model Brand {
  id        String   @id @default(cuid())
  name      String   @unique
  slug      String   @unique
  logoUrl   String?
  isActive  Boolean  @default(true)
  order     Int      @default(0)
  models    Model[]
  createdAt DateTime @default(now())
}

model Model {
  id           String        @id @default(cuid())
  brandId      String
  brand        Brand         @relation(fields: [brandId], references: [id], onDelete: Cascade)
  name         String
  slug         String        @unique
  series       String?
  imageUrl     String?
  isActive     Boolean       @default(true)
  repairParts  RepairPart[]
  createdAt    DateTime      @default(now())

  @@index([brandId, name])
}

model RepairCategory {
  id           String        @id @default(cuid())
  name         String        @unique // e.g., "Screen", "Battery", "Charging Jack"
  code         String        @unique // e.g., "SCREEN", "BATTERY"
  iconName     String?
  description  String?
  typicalMins  Int           @default(30)
  isDoorstep   Boolean       @default(true)
  parts        RepairPart[]
}

model RepairPart {
  id           String         @id @default(cuid())
  modelId      String
  model        Model          @relation(fields: [modelId], references: [id], onDelete: Cascade)
  categoryId   String
  category     RepairCategory @relation(fields: [categoryId], references: [id], onDelete: Cascade)
  partName     String
  qualityTier  String         // "Door2Fix Premium", "Local AMOLED", "Local Incell", "Door2Fix Battery", "Local Battery", "Standard"
  offerPrice   Float
  mrp          Float?
  warrantyDays Int            @default(0) // 30 (1 mo), 90 (3 mo), 180 (6 mo), 0 (none)
  warrantyText String?        // "1 Month Warranty", "6 Months Warranty", "No Warranty"
  isAvailable  Boolean        @default(true)
  orderItems   OrderItem[]

  @@index([modelId, categoryId])
}

model Technician {
  id           String         @id @default(cuid())
  fullName     String
  mobile       String         @unique
  serviceArea  String         // e.g. "Ahmedabad East", "Ahmedabad West", "Gandhinagar"
  skills       String         // JSON array of category codes
  isActive     Boolean        @default(true)
  dailyMaxJobs Int            @default(6)
  orders       Order[]
  createdAt    DateTime       @default(now())
}

model Order {
  id              String         @id @default(cuid())
  referenceId     String         @unique // e.g. "D2F-20261116-8921"
  customerName    String
  customerMobile  String
  customerEmail   String?
  
  // Locality & Appointment
  locality        String         // e.g. "Vastrapur", "CTM", "Satellite"
  pincode         String
  address         String
  landmark        String?
  scheduledDate   DateTime
  scheduledSlot   String         // e.g. "10:00 AM - 12:00 PM"
  problemNotes    String?

  // Financials (Frozen price snapshot)
  partsSubtotal   Float
  visitFee        Float          @default(100.0) // ₹100 mandatory visit fee
  totalAmount     Float
  inspectionFee   Float          @default(350.0) // ₹350 decline fee condition

  // Operational Lifecycle
  status          String         @default("REQUEST_RECEIVED") 
  // REQUEST_RECEIVED -> CONFIRMED -> TECHNICIAN_ASSIGNED -> OUT_FOR_REPAIR -> REPAIR_IN_PROGRESS -> REPAIR_COMPLETED -> CANCELLED
  
  technicianId    String?
  technician      Technician?    @relation(fields: [technicianId], references: [id])
  
  items           OrderItem[]
  statusHistory   OrderStatusHistory[]
  createdAt       DateTime       @default(now())
  updatedAt       DateTime       @updatedAt

  @@index([customerMobile, status])
}

model OrderItem {
  id         String     @id @default(cuid())
  orderId    String
  order      Order      @relation(fields: [orderId], references: [id], onDelete: Cascade)
  partId     String
  part       RepairPart @relation(fields: [partId], references: [id])
  partName   String     // Snapshot of name
  tier       String     // Snapshot of tier
  price      Float      // Snapshot of price
  warranty   String?    // Snapshot of warranty
}

model OrderStatusHistory {
  id        String   @id @default(cuid())
  orderId   String
  order     Order    @relation(fields: [orderId], references: [id], onDelete: Cascade)
  status    String
  notes     String?
  actor     String   @default("SYSTEM") // "SYSTEM", "ADMIN", "TECHNICIAN"
  timestamp DateTime @default(now())
}
```

---

## 4. API Endpoints Specification

### 4.1 Catalog & Selection APIs
- `GET /api/v1/brands`: Returns all 16 active brands with logo assets and model counts.
- `GET /api/v1/brands/:slug/models`: Returns models for a brand, with series filtering and search.
- `GET /api/v1/models/:slug/repairs`: Returns all compatible repair parts grouped by category, showing quality tiers, offer prices, MRPs, and warranties.
- `GET /api/v1/categories`: Returns all repair categories with icon mapping and typical turnaround times.

### 4.2 Booking & Order APIs
- `POST /api/v1/orders/quote`: Accepts an array of `partIds` and Ahmedabad pincode; calculates verified subtotal, applies ₹100 visit fee, and returns itemized price breakdown.
- `POST /api/v1/auth/request-otp`: Generates and sends a 6-digit OTP to customer mobile (Simulated in prototype with instant verification).
- `POST /api/v1/auth/verify-otp`: Verifies OTP and returns temporary customer session token.
- `POST /api/v1/orders/create`: Validates input using Zod, locks current prices into `OrderItem` snapshots, creates `Order` with unique reference ID (`D2F-YYYYMMDD-XXXX`), logs initial status, and returns confirmation details.
- `GET /api/v1/orders/track/:referenceId`: Customer tracking view showing live timeline and assigned technician.

### 4.3 Admin Operations APIs
- `GET /api/v1/admin/dashboard/stats`: Returns real-time KPI metrics (pending, active, completed, revenue).
- `GET /api/v1/admin/orders`: Filterable and paginated order list.
- `PATCH /api/v1/admin/orders/:id/status`: Updates order state with optional notes and logs to `OrderStatusHistory`.
- `POST /api/v1/admin/orders/:id/assign-technician`: Links technician to order and sets status to `TECHNICIAN_ASSIGNED`.
- `GET /api/v1/admin/technicians`: Lists technicians with real-time daily workload counters.
- `PUT /api/v1/admin/catalog/parts/:id`: Modifies prices or toggles part availability.

---

## 5. Security & Data Protection Architecture
1. **Client-Agnostic Price Calculation**: Prices are never accepted from the frontend request payload. The frontend only transmits `partId` values; the server fetches authoritative prices directly from the database snapshot.
2. **Brute-Force & Rate Limiting Defense**: Next.js middleware enforces IP-based rate limiting on `/api/v1/auth/*` and `/api/v1/orders/create` (max 5 attempts per minute).
3. **Data Privacy Guard**: Customer contact numbers and addresses are masked in public endpoints and accessible only by authenticated admin/technician roles.
4. **Environment Isolation**: All configuration keys (WhatsApp API tokens, database connection strings, JWT secrets) are loaded strictly via `.env.local` with zero hardcoding.

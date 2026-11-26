# DOOR2FIX MOBILE — IMPLEMENTATION PLAN & MILESTONE ROADMAP
**Version:** 1.0  
**Date:** 16 November 2026  
**Status:** Approved for Phase 0 Execution  

---

## 1. Project Phase Overview

```
[Phase 0: Workspace Audit & Discovery] ─────────► [DONE]
              │
              ▼
[Phase 1: Architecture Alignment & Data Prep]
  • Founder Approval of Stack & Open Items
  • Normalized Data Ingestion Script (16 brands, 797 models)
              │
              ▼
[Phase 2: Core Platform Setup & Design System]
  • Next.js 15 + TypeScript + Tailwind CSS Setup
  • Theme 2 (Modern Trust) Layout & Brand Tokens
  • Reusable UI Components (Shadcn UI + Lucide Icons)
              │
              ▼
[Phase 3: Unified Repair Selection Engine]
  • Path A (Problem First) & Path B (Brand First)
  • Dynamic Model Repair Hub with Multi-Tier Options
  • Global Cart State Management & Price Engine
              │
              ▼
[Phase 4: Doorstep Booking Flow & Demo OTP]
  • 3-Step Checkout Wizard with Ahmedabad Area/Pincode
  • Time Slot Picker (10:00 AM - 6:30 PM)
  • Demo OTP Verification & Booking Confirmation
              │
              ▼
[Phase 5: Admin Panel & Dispatch CRM]
  • Dashboard with Real-Time Counters
  • Order Management & Filterable Grid
  • Technician Directory & Manual Allocation Modal
  • Price Catalogue Manager
              │
              ▼
[Phase 6: Testing, Review, SEO & Production Readiness]
  • End-to-End Test Plan Execution
  • Local Ahmedabad JSON-LD SEO & Meta Tags
  • Founder Demo & Review Walkthrough
```

---

## 2. Milestone Details & Acceptance Criteria

### Milestone 1: Data Normalization & Database Seeding (Phase 1)
- **Goal**: Ingest 16 brands, 797 models, and 4,792 parts into a unified SQLite/Prisma database.
- **Deliverables**:
  - `prisma/schema.prisma` with complete relational models.
  - Seeding script `scripts/seed_catalogue.ts` reconciling `price_list_KBv2.csv` (iPhone priority) and `cashify-ahmedabad-all-brands-parts.csv` (Android models).
- **Acceptance Criteria**: Running `npx prisma db seed` populates all 16 brands, 797 models, and verified parts with zero data loss or unmapped models.

### Milestone 2: Design System & Homepage (Theme 2 - Modern Trust) (Phase 2 & 3)
- **Goal**: Implement the approved visual identity based on `Door2FixMobile (main theme)Theme 2.png`.
- **Deliverables**:
  - Header with official logo (`d2f logo.png`), Ahmedabad badge, helpline trigger (`7436020661`), and "Book Repair" CTA.
  - Theme 2 Hero Section: "Your Phone Our Priority", technician in action graphic, floating trust chips (*Doorstep Service*, *Expert Technicians*, *30-Min Service*).
  - Quick Category Icons Bar: Display, Battery, Charging, Camera, Speaker, Mic.
  - 16-Brand Grid with instant search and model counts.
  - Trust Sections: How Door2Fix Works (3 steps), Why Choose Us, Transparent Pricing Rules, Ahmedabad Coverage, FAQs.
  - Modern Footer with full base details (CTM, Ramol Road, Ahmedabad 382449).
- **Acceptance Criteria**: Pixel-crisp typography, perfect mobile responsiveness, brand colors (`#0A2540` Navy, `#FF6B00` Orange), passes accessibility audits.

### Milestone 3: Unified Selection Engine (Core Innovation) (Phase 3)
- **Goal**: Zero-friction, dual-entry repair discovery.
- **Deliverables**:
  - **Path A**: User picks Issue -> Picks Brand -> Picks Model -> lands with selected issue pre-expanded.
  - **Path B**: User picks Brand -> Picks Model -> views all available repairs for that device.
  - Multi-tier option cards: *Door2Fix Premium* (1 mo), *Local AMOLED* (no warranty), *Local Incell* (no warranty); *Door2Fix Battery* (6 mo), *Local Battery* (3 mo).
  - Multi-item cart drawer with live subtotal and single ₹100 visit fee breakdown.
- **Acceptance Criteria**: Seamless navigation with zero reset loops; back button preserves state; adding 2 repairs correctly items both with transparent warranty and pricing.

### Milestone 4: Doorstep Booking Wizard & Customer Experience (Phase 4)
- **Goal**: Convert repair selections into a structured booking request.
- **Deliverables**:
  - 3-Step Wizard: (1) Address & Locality -> (2) Appointment Slot -> (3) Mobile OTP Verification.
  - Ahmedabad area/locality dropdown + pincode validation.
  - Interactive Demo OTP modal (auto-fill or `123456`).
  - Unique booking reference generation (`D2F-YYYYMMDD-XXXX`).
  - Booking Confirmation screen with WhatsApp share button, printable invoice slip, and cancellation rules disclosure.
- **Acceptance Criteria**: Complete end-to-end booking execution in under 60 seconds; locks price snapshot securely.

### Milestone 5: Admin Panel & Dispatch CRM (Phase 5)
- **Goal**: Operational portal for managing requests and dispatches.
- **Deliverables**:
  - Admin Dashboard (`/admin/dashboard`): Metrics cards (Total, Pending Dispatch, In Progress, Completed, Revenue).
  - Booking Grid (`/admin/orders`): Search by customer phone, booking ID, or model; filter by status.
  - Order Detail Modal: Customer contact, Google Maps location link, frozen parts snapshot, status updater.
  - Technician Management (`/admin/technicians`): Directory, daily workload indicator, manual assignment action.
  - Catalogue Manager (`/admin/catalog`): View, search, and update part prices or availability.
- **Acceptance Criteria**: Admin can assign a technician in 2 clicks; order status history logs timestamp and actor.

### Milestone 6: Quality Assurance, SEO & Review (Phase 6)
- **Goal**: Production readiness, local search visibility, and founder sign-off.
- **Deliverables**:
  - `LocalBusiness` JSON-LD schema on all pages with Ahmedabad address and helpline.
  - End-to-end automated and manual test pass (see `TEST_PLAN.md`).
  - Complete prototype walkthrough and demo instructions.

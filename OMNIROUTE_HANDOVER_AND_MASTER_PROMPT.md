# DOOR2FIX MOBILE — COMPLETE PROJECT HANDOVER & MASTER PROMPT FOR OMNIROUTE / AI AGENT

> **Bilingual Note (Hindi / Hinglish & English):** Yeh document aapke project ka complete blueprint aur handover record hai. Agar Gemini ka quota khatam ho raha hai, toh aap is file ke andar diya gaya **Ready-to-Use Master Prompt** seedha OmniRoute ya kisi bhi doosre AI agent me paste kar sakte hain. AI wahin se continue karega jahan humne choda hai, bina kisi information loss ke.

---

## 1. Project Quick Summary (Aapka Business & Rules)

- **Brand Name**: Door2Fix Mobile (Ahmedabad & Gandhinagar ki #1 Doorstep Mobile Repair Service)
- **Base / Workshop**: 83/1 Jantanagar, Near Khoja Jammat Khana, Ramol Road, CTM, Ahmedabad 382449
- **Helpline / WhatsApp**: `7436020661`
- **Working Hours**: 10:00 AM - 7:00 PM (Slots: 10:00 AM - 6:30 PM, 30-min intervals)
- **Core Value Proposition**: 30-Minute Doorstep Repair in front of customer, 100% data safety, No Fix No Fee.
- **Approved Theme**: Theme 2 - Modern Trust (`#0A2540` Deep Navy, `#FF6B00` Vibrant Orange, `#FFFFFF` Clean White, `#10B981` Emerald Green). Logo file: `d2f logo.png`.
- **Visit & Inspection Charges Rules (STRICT)**:
  - Visit Charge: Flat ₹100 for doorstep visits across Ahmedabad.
  - Inspection Rule: Agar customer repair karwata hai, toh inspection fee ₹0 (waived). Agar phone check karwaya aur customer ne repair karane se mana kiya, toh ₹350 inspection fee lagti hai.
  - Parts Category Rule: Third-party parts ko kabhi "Original" nahi bolna hai.
    - Screen: *Premium* (1 month warranty), *Local AMOLED* (no warranty), *Local Incell* (no warranty).
    - Battery: *Door2Fix Battery* (6 months warranty), *Local Battery* (3 months warranty).
  - Payment: Cash, UPI, QR code collected strictly AFTER repair completion.

---

## 2. Abhi Tak Kya Kaam Ho Chuka Hai (Completed Work)

Aapke workspace me structure ready ho chuka hai:
1. **Audit & Analysis Documents Created**:
   - `GEMINI.md`: Core business guidelines & non-negotiable rules.
   - `PRD_DRAFT.md`: Product Requirements Document (User personas, dual-entry discovery Path A & Path B, 3-step booking wizard, admin requirements).
   - `TRD_DRAFT.md`: Technical Architecture (Next.js 15 App Router, TypeScript, Tailwind CSS, Prisma ORM, SQLite database, Zustand, Radix UI).
   - `IMPLEMENTATION_PLAN.md`: 6-Phase Execution Roadmap.
   - `TEST_PLAN.md`: Complete QA matrix with 10 test scenarios.
   - `DATA_CATALOGUE_AUDIT.md` & `BUSINESS_CONFLICTS.md` & `DECISIONS_LOG.md`: Catalogue audits across all brand pricelists.
2. **Next.js Web Application Scaffold (`door2fix-web/`)**:
   - `package.json`: Configured with Next.js 15, React 19, Tailwind CSS, Prisma, Radix UI, Lucide icons, Framer Motion, Zustand, Zod.
   - `prisma/schema.prisma`: Comprehensive database schema (Brand, PhoneModel, RepairCategory, PartItem, Customer, Order, OrderItem, Technician, AuditLog).
   - `prisma/seed.ts` & `scripts/normalize-data.py`: Normalized scripts for 16 brands, 797 models, and 4,792 repair parts from CSV data.
   - `src/lib/constants.ts`: Ahmedabad localities (Vastrapur, Satellite, SG Highway, Maninagar, Bopal, CTM, Chandkheda, etc.), business info, warranty policies.
   - `src/lib/db.ts`: Prisma client singleton.
   - `src/types/index.ts`: TypeScript interfaces for Cart, Orders, Booking Form, etc.

---

## 3. Ab Aage Kya Karna Hai (Next Immediate Action Plan)

Agla AI aakar direct in steps par kaam karega:
- **Step 1 (Dependencies & Database Setup)**:
  - `cd "door2fix-web"`
  - `npm install` (ya `pnpm install`)
  - `npx prisma db push`
  - `npm run db:seed` (SQLite `prisma/dev.db` me catalogue load karna)
- **Step 2 (Theme 2 Layout & Components)**:
  - Header: Logo, Ahmedabad city pill, helpline button (`7436020661`), "Book Repair" CTA.
  - Theme 2 Hero Section: Trust badges (*Doorstep Service*, *Expert Technicians*, *30-Min Service*), search bar.
  - Category selector (Display, Battery, Charging Jack, Camera, Speaker/Mic).
  - 16 Brand grid (Apple, Samsung, Xiaomi, OnePlus, Vivo, Oppo, Realme, Motorola, etc.).
- **Step 3 (Dual-Entry Repair Selection Engine)**:
  - Path A: Select Problem -> Select Brand -> Select Model.
  - Path B: Select Brand -> Select Model -> View all repairs & multi-tier options.
  - Slide-out Cart Drawer with ₹100 visit charge auto-added.
- **Step 4 (3-Step Ahmedabad Doorstep Booking Wizard)**:
  - Step 1: Address, Locality dropdown, Pincode.
  - Step 2: Date & Slot picker (10:00 AM - 6:30 PM).
  - Step 3: Phone number + Demo OTP verification (`123456`) -> Booking Confirmation screen with booking ID & WhatsApp button.
- **Step 5 (Admin Dispatch CRM)**:
  - `/admin/dashboard` & `/admin/orders` to view bookings, assign technicians, update status.

---

## 4. MASTER PROMPT FOR OMNIROUTE / NEXT AI (Copy-Paste Ready)

Neeche diya gaya prompt poora copy karke OmniRoute / ChatGPT / Claude me daal dijiye:

```markdown
You are a Principal Full-Stack Engineer and UI/UX Designer working on the production web application for "Door2Fix Mobile" — Ahmedabad's leading doorstep mobile repair service.

### Context & Current State
The project architecture, PRD, database schema, and Next.js 15 boilerplate are already set up in the workspace.
- Root path: `c:\Users\Farhan Shaikh\OneDrive\Desktop\d2fm new website`
- Web app path: `c:\Users\Farhan Shaikh\OneDrive\Desktop\d2fm new website\door2fix-web`
- Documentation available: `GEMINI.md`, `IMPLEMENTATION_PLAN.md`, `PRD_DRAFT.md`, `TRD_DRAFT.md`, `prisma/schema.prisma`.

### Strict Business & Technical Rules
1. Brand: Door2Fix Mobile (Base: 83/1 Jantanagar, Ramol Road, CTM, Ahmedabad 382449. Helpline/WhatsApp: 7436020661).
2. Theme: Theme 2 (Modern Trust) - Deep Navy `#0A2540`, Vibrant Safety Orange `#FF6B00`, Crisp White `#FFFFFF`, Emerald Green `#10B981`.
3. Pricing & Charges:
   - Doorstep Visit Fee: ₹100 flat across Ahmedabad.
   - Inspection Fee: ₹350 only if customer declines repair after phone inspection. If repair is done, inspection is ₹0 (waived).
   - Third-party parts must NEVER be labelled "Original". Screen: Premium (1 mo warranty), Local AMOLED (no warranty), Local Incell (no warranty). Battery: Door2Fix Battery (6 mo warranty), Local Battery (3 mo warranty).
4. Tech Stack: Next.js 15 (App Router), TypeScript, Tailwind CSS, Radix UI / Shadcn UI, Lucide Icons, Prisma ORM (SQLite `dev.db`), Zustand, Framer Motion.

### Your Objectives Now
Please execute the implementation starting from Milestone 2 & 3:
1. Verify if `node_modules` and database are set up in `door2fix-web`. If not, guide/run `npm install`, `npx prisma db push`, and `npm run db:seed`.
2. Implement the Theme 2 Homepage (`src/app/page.tsx` & components):
   - Header with logo (`d2f logo.png`), Ahmedabad location pill, helpline `7436020661`, and Book Repair CTA.
   - Modern Hero section matching Theme 2 with trust badges (30-Min Doorstep Repair, 100% Data Safe, Certified Techs).
   - Dual-Entry Selection Engine:
     * Path A: Pick Issue -> Pick Brand -> Pick Model.
     * Path B: Pick Brand -> Pick Model -> Select Issue with multi-tier price cards.
   - Slide-out Cart Drawer with itemized repair costs + ₹100 visit charge.
3. Build the 3-Step Doorstep Booking Wizard (`/book` or modal):
   - Step 1: Ahmedabad locality selector + pincode + address.
   - Step 2: Date & 30-min time slot (10:00 AM - 6:30 PM).
   - Step 3: Customer details + Demo OTP verification (`123456`) -> Success confirmation with WhatsApp share link.
4. Build the Admin Dispatch Dashboard (`/admin`):
   - Order list, status updater (Pending -> Assigned -> In Progress -> Completed), technician assignment.

Please inspect `door2fix-web` and start building step-by-step with clean, production-ready code.
```

---

## 5. File Index (Reference For Any AI Agent)

| File / Folder | Purpose |
|---|---|
| `GEMINI.md` | Core business rules, warranty policies, pricing rules. |
| `IMPLEMENTATION_PLAN.md` | Step-by-step roadmap from Phase 0 to Phase 6. |
| `PRD_DRAFT.md` | Product Requirements (UI flows, user stories, requirements). |
| `TRD_DRAFT.md` | Technical Specs (database models, state management, API routes). |
| `door2fix-web/prisma/schema.prisma` | Complete relational database schema for repairs & orders. |
| `door2fix-web/prisma/seed.ts` | Database seeder importing 797 models and 4,792 parts. |
| `door2fix-web/src/lib/constants.ts` | Ahmedabad areas, working hours, brand colors, contact info. |
| `door2fix-web/src/types/index.ts` | Shared TypeScript types (Cart, Order, Model, Part). |
| `d2f logo.png` | Official brand logo. |
| `Door2FixMobile (main theme)Theme 2.png` | Approved homepage visual mockup. |

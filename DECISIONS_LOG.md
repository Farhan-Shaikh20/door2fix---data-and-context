# DOOR2FIX MOBILE — ARCHITECTURAL & BUSINESS DECISIONS LOG
**Document Purpose:** Permanent record of technical, business, and operational design decisions.  
**Maintained By:** Lead Architect & Business Owner  

---

## Decision Matrix Register

| Ref ID | Date | Decision Domain | Decision Summary | Rationale & Alternatives Considered | Impact & Status |
|---|---|---|---|---|---|
| **DEC-001** | 01-Nov-2026 | **Business Policy** | Working Hours confirmed as `10:00 AM - 7:00 PM`. | Replaces old 9 AM - 8 PM draft. Prevents unrealistic late evening appointments in Ahmedabad traffic. | **FINAL** / Implemented in booking slot limits. |
| **DEC-002** | 01-Nov-2026 | **Business Policy** | Mandatory `₹100 Visit Charge` for nearby area (~5 km), even if repair is completed. | Eliminates unprofitable zero-visit calls. Upfront transparency builds customer trust. | **FINAL** / Included in cart total breakdown. |
| **DEC-003** | 01-Nov-2026 | **Business Policy** | `₹350 Inspection Charge` applies only if repair is declined after check. Waived (₹0) if repaired. | Compensates technician time for teardown/diagnosis while incentivizing customer to proceed with repair. | **FINAL** / Disclosed transparently prior to booking. |
| **DEC-004** | 07-Nov-2026 | **Business Policy** | Strict prohibition on calling third-party parts "original" or "genuine". | Avoids consumer deception and legal risk. Use clear tier names: *Door2Fix Premium*, *Local AMOLED*, *Local Incell*. | **FINAL** / Enforced across all UI catalog text. |
| **DEC-005** | 16-Nov-2026 | **UI / Visual Identity** | **Theme 2 (Modern Trust)** approved as Primary Design Direction. | High-trust light aesthetic, clean white/ice-blue background, real technician action visual, official brand colors (`#0A2540` Navy, `#FF6B00` Orange). | **FINAL** / Approved by Owner. |
| **DEC-006** | 16-Nov-2026 | **Architecture** | **Unified Dual-Path Selection Engine** (Path A: Problem-First & Path B: Brand-First). | Directly addresses and fixes the major flaw in Cashify’s booking flow (repetitive selection loops and lost state). | **FINAL** / Central engineering requirement. |
| **DEC-007** | 16-Nov-2026 | **Tech Stack Recommendation** | **Next.js 15 (App Router) + TypeScript + Tailwind CSS + Shadcn UI**. | Compared against React+Vite SPA + Django. Next.js provides critical Server-Side Rendering (SSR) for 797 model repair pages, vital for dominating Ahmedabad Google search. | **PENDING OWNER CONFIRMATION**. |
| **DEC-008** | 16-Nov-2026 | **Operations** | **Manual Technician Allocation by Admin** in Version 1.0. | Avoids overengineering automatic dispatch algorithms before operational volume demands it. | **FINAL** / Approved for first release. |
| **DEC-009** | 16-Nov-2026 | **Customer Auth** | Browse freely without login; **OTP verification gated at booking submission**. | Maximizes top-of-funnel conversion. Users explore 16 brands and verified prices without friction. | **FINAL** / Interactive Demo OTP in prototype. |
| **DEC-010** | 16-Nov-2026 | **Payment Workflow** | **Pay After Service Completed**. No upfront payment gateway required. | Matches customer preference in Ahmedabad (Cash, UPI, QR after testing repaired phone in front of technician). | **FINAL** / Zero upfront payment barrier. |

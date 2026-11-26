# DOOR2FIX MOBILE — PRODUCT REQUIREMENTS DOCUMENT (PRD)
**Document Version:** 1.0 (Draft for Owner Review)  
**Date:** 16 November 2026  
**Lead Product Strategist & Architect:** Antigravity Engineering Team  

---

## 1. Product Vision & Business Objectives

### 1.1 Vision Statement
Door2Fix Mobile is Ahmedabad’s premier on-spot doorstep smartphone repair platform. Our goal is to provide a radically transparent, trustworthy, and frictionless mobile repair experience directly at the customer's home or office within 30–45 minutes, backed by verified pricing, certified technicians, and 100% data privacy.

### 1.2 Core Business Metrics & Objectives
- **Lead-to-Booking Conversion**: Achieve > 8.5% conversion on organic Ahmedabad traffic through instant price transparency and zero-friction booking.
- **Doorstep Efficiency**: 30-minute average turnaround for standard screen and battery replacements.
- **Repeat & Referral Trust**: Eliminate hidden charges by upfront disclosure of the ₹100 visit fee and ₹350 diagnosis decline policy.
- **Operational Scalability**: Support a catalogue of 16 brands, 797 models, and 4,700+ repair options with a unified admin dispatch engine.

---

## 2. Target Personas & Problem Scenarios

### Persona 1: "The Busy Professional / Remote Worker" (e.g., SG Highway, Prahladnagar, Satellite)
- **Problem**: Screen shattered or battery dying during a workday; cannot spend 2 hours visiting a physical repair market (like Relief Road) and leave device for days.
- **Need**: Fast doorstep appointment at office/home; phone repaired right in front of them with zero data risk.

### Persona 2: "The Budget-Conscious Student / Value Seeker" (e.g., Navrangpura, Maninagar, Vastrapur)
- **Problem**: Confused by dishonest local repair shops claiming aftermarket parts are "original" and charging random inflated prices.
- **Need**: Transparent choices (*Premium* vs *Local AMOLED* vs *Incell*), upfront pricing, and clear warranty terms.

### Persona 3: "The Family Tech Decision Maker" (e.g., CTM, Ramol, Vastral, Odhav)
- **Problem**: Needs trustworthy repair for parents' or siblings' phones; prefers vernacular communication (Hindi/Gujarati/Hinglish) and cash/UPI payment after seeing the repair work.
- **Need**: Clear ₹100 visit charge, simple booking, and polite, verified technicians.

---

## 3. Functional Requirements — Customer Experience

### 3.1 Unified Repair Selection Engine (Core Feature)
The platform must support two distinct customer discovery journeys that converge into a single, cohesive cart:

```
[PATH A: Problem-First]
Homepage Repair Category (e.g., "Battery Replacement")
       │
       ▼
Select Brand (e.g., "Apple")
       │
       ▼
Select Model (e.g., "iPhone 13")
       │
       ▼
[Unified Model Repair Hub]
Pre-selects "Battery Replacement", shows Door2Fix Battery (₹X, 6 mo warranty) & Local Battery (₹Y, 3 mo warranty)
Allows 1-click addition of other repairs (Screen, Charging Jack) with zero resets
       │
       ▼
[Multi-Repair Cart & Checkout]
```

```
[PATH B: Brand-First]
Homepage Brand Showcase (e.g., "Samsung")
       │
       ▼
Select Model (e.g., "Galaxy S21 FE")
       │
       ▼
[Unified Model Repair Hub]
Displays all available repairs (Screen, Battery, Speaker, Charging Port) with live Ahmedabad prices
       │
       ▼
[Multi-Repair Cart & Checkout]
```

**Non-Negotiable Selection Rules**:
1. **Shared Global State**: Selections made in Path A or Path B must persist across navigation. Browser back/forward buttons must never wipe user selections.
2. **Context Memory**: If a customer starts with "Screen Repair", selecting Brand and Model must land directly with Screen Repair expanded and pre-selected.
3. **Multi-Repair Addition**: Customers can combine multiple repairs (e.g., Screen + Battery + Charging Port) into a single cart. The system calculates a unified total with only a single ₹100 visit charge applied.
4. **Transparent Quality Tiers**:
   - Screen: *Door2Fix Premium* (1 Month Warranty) vs *Local AMOLED* (No Warranty) vs *Local Incell* (No Warranty).
   - Battery: *Door2Fix Battery* (6 Months Warranty) vs *Local Battery* (3 Months Warranty).
5. **No Fake "Original" Claims**: Strictly enforced across all UI copy and quotation cards.

### 3.2 Doorstep Booking & Checkout Wizard
- **Step 1: Repair Summary & Address**:
  - Itemized breakdown: Parts subtotal + ₹100 Visit Charge (clearly labelled).
  - Customer Name, Contact Number, Alternative Number (optional).
  - Ahmedabad Locality / Area dropdown (e.g., CTM, Vastrapur, Satellite, SG Highway, Maninagar, Bopal, etc.) + Pincode + Full Address / Landmark.
- **Step 2: Preferred Appointment Slot**:
  - Date Picker: Today, Tomorrow, or Custom Date.
  - Time Slot: 10:00 AM – 12:00 PM, 12:00 PM – 2:00 PM, 2:00 PM – 4:00 PM, 4:00 PM – 6:30 PM.
  - Special Instructions / Problem description field.
- **Step 3: Verification & Instant Confirmation**:
  - Mobile Number OTP verification (Interactive Demo OTP in prototype: fixed OTP `123456` or auto-fill).
  - Instant submission creating a unique human-readable Reference ID: `D2F-YYYYMMDD-XXXX`.
  - Booking Summary Screen with one-click "Track Request", "Download Quote Slip", and "Chat with Support on WhatsApp".

### 3.3 Customer Account & Request History
- Customers can log in using their verified mobile number + OTP anytime.
- View active booking requests, assigned technician details (when dispatched), live status timeline, and historic invoices.

---

## 4. Functional Requirements — Admin Operations & CRM

### 4.1 Executive Dashboard
- **Key Metrics (Real-Time Counters)**:
  - Total Bookings (Today / This Week / All Time).
  - Pending Dispatch / Unassigned Requests.
  - Active On-Going Repairs.
  - Completed Repairs & Revenue Total.
  - Cancelled / Declined Requests.
- **Urgent Action Queue**: Immediate alert banner for new incoming requests waiting for technician allocation.

### 4.2 Booking & Order Management
- Searchable & filterable table (by Booking ID, Customer Phone, Brand/Model, Area, Status, Date).
- Full Order Detail View:
  - Customer contact & exact location map link.
  - Selected device & itemized parts list with frozen price snapshots.
  - Manual status updater with timestamped audit log.
  - Reschedule appointment date/time.
  - Cancellation with standardized reason capture (e.g., Customer resolved, Out of area, Customer declined inspection fee).

### 4.3 Manual Technician Allocation Engine
- **Technician Directory**:
  - Profile (Name, Phone, Skill Level: L1 Screen/Battery, L2 Sub-board, L3 Chip-level/Motherboard).
  - Assigned Area / Zone (e.g., East Ahmedabad, West Ahmedabad, Gandhinagar).
  - Current Daily Load (e.g., 2/5 jobs booked today).
- **Manual Assignment Modal**: Admin selects an available technician from a dropdown with workload counters; system updates booking status to `Technician Assigned`.

### 4.4 Catalog & Dynamic Pricing Manager
- Browse and search all 16 brands, 797 models, and 4,700+ repair parts.
- Edit part prices, toggle availability, update warranty text, or add new models.
- Bulk CSV import/export capability for updating seasonal Ahmedabad prices.

### 4.5 Customer CRM & Communication Notes
- Customer profile aggregating all historic bookings, total spend, and preferred contact channel.
- Internal technician/admin notes (e.g., *"Customer had severe water damage history; warned about potential display flickering"*).

---

## 5. Non-Functional Requirements

### 5.1 Performance & Speed
- **Core Web Vitals**: Largest Contentful Paint (LCP) < 1.8s; First Input Delay (FID) < 100ms; Cumulative Layout Shift (CLS) < 0.05.
- Client-side transitions < 150ms using optimistic UI updates and skeleton states.

### 5.2 Local SEO Architecture
- Static/SSR generation for all 16 brand hubs (`/repair/apple`, `/repair/samsung`).
- Structured `LocalBusiness` and `Service` JSON-LD schema with Ahmedabad geo-coordinates (`latitude: 23.0033, longitude: 72.6468`).
- Service area landing pages targeting high-intent local queries (*"Mobile screen repair Vastrapur"*, *"Doorstep iPhone repair Satellite Ahmedabad"*).

### 5.3 Security & Integrity
- Rate limiting on OTP generation and booking submissions (prevent SMS abuse / spamming).
- Role-Based Access Control (RBAC): SuperAdmin, Dispatch Manager, Technician Read-Only.
- Server-side price validation: Client sends part IDs; server re-verifies prices against the database snapshot before creating the order.

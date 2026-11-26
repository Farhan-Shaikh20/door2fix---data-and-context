# DOOR2FIX MOBILE — EXISTING SYSTEM & CODE AUDIT
**Audit Date:** 16 November 2026  
**Audited Archive:** `old website zip/door2door.zip` (102.3 MB, 8,078 files)  
**Legacy Production Site:** `https://door2fixmobile.com/`  
**Status:** Complete Architectural, Security & Functional Audit  

---

## 1. Executive Summary & Verdict
The existing codebase inside `door2door.zip` represents an early Minimum Viable Product (MVP) composed of a **React 19 + Vite** single-page application (SPA) and a rudimentary **Django 5 + Django REST Framework** backend.

**Verdict**: While the legacy application provided basic proof-of-concept functionality, it suffers from severe architectural bottlenecks, unaddressed security holes, empty core modules, zero SEO capabilities for local search, and a fragile pricing schema that cannot support multi-tier repairs or Door2Fix's business policies.

It **cannot** be deployed to production as-is and must be systematically replaced with a robust, modern architecture.

---

## 2. Technology Stack Audit

| Component | Existing Legacy Implementation | Critical Flaws & Deficiencies |
|---|---|---|
| **Frontend Framework** | React 19.2.5 + Vite 5.4.19 | Pure Client-Side Rendering (CSR). **Zero Server-Side Rendering (SSR)**. Googlebot cannot index dynamic model repair pages (`/model/:slug`), destroying local Ahmedabad SEO. |
| **Styling & CSS** | Tailwind CSS v4.2.4 + Custom CSS | Basic styling with inconsistent responsive layouts. Lacks a cohesive design system, accessible token architecture, and mobile touch target optimizations. |
| **Backend Framework** | Django + Django REST Framework (DRF) | Barebones endpoints. Lacks proper validation serializers, throttling, rate limiting, and structured logging. |
| **Database** | SQLite3 (`db.sqlite3` included in zip) | Development SQLite database; completely unsuited for concurrent multi-technician production workload. No migrations for real customer or technician accounts. |
| **Authentication** | Django SimpleJWT (configured in settings) | **`accounts/models.py` is completely empty!** No customer OTP model, no technician profile model, no customer profile management. |
| **Media Handling** | Static image maps (`modelImageMap.js`, `brandLogoMap.js`) | Hardcoded JS dictionary lookups. Missing model images fall back to generic SVG placeholders or fail silently. |

---

## 3. Deep Dive: Architecture & Business Workflow Flaws

### Flaw 1: Flawed Single-Price Catalog Schema (`catalog/models.py`)
- The legacy `Issue` model enforces a database constraint:
  `UniqueConstraint(fields=["model", "name"], name="unique_issue_per_model")`
  with a single `price` field!
- **Business Impact**: This makes it **impossible** to represent Door2Fix's 3-tier screen offerings (*Premium*, *Local AMOLED*, *Local Incell*) or 2-tier battery offerings (*Door2Fix Battery*, *Local Battery*) for a model. If a phone has multiple qualities of screens, the old database cannot store them!
- **Missing Fields**: No `quality_tier`, no `warranty_period`, no `mrp`, no `is_doorstep_serviceable`.

### Flaw 2: Omission of Mandatory Business Charges & Policies
- The `Order` model in `orders/models.py` only computes:
  `total = self.items.aggregate(total=Sum("price"))["total"]`
- **Business Impact**:
  - **Zero Visit Charge calculation**: Fails to include the mandatory ₹100 Doorstep Visit Fee.
  - **No Inspection Charge handling**: No logic for the ₹350 decline fee.
  - **No Distance / Locality awareness**: No field for Ahmedabad area/pincode or distance-based surcharges.
  - **No Appointment Slot**: No date/time slot field in the Order model! Customers could submit an order, but nobody knew what time they wanted the technician to arrive!

### Flaw 3: Complete Absence of Customer CRM & Technician Workflow
- `accounts/models.py` has only `# Create your models here.`
- There is **no Technician model**, no skill tags, no service area mapping, and no technician assignment logic.
- Admin panel only has basic order view; it cannot assign technicians, track dispatch status, or log customer communication history.
- Customers have no account dashboard to view repair progress or access past invoices.

### Flaw 4: Security & Operational Vulnerabilities
- **Sensitive files in zip**: The archive contained `.env` and `.git` folders with local configuration and development artifacts.
- **Unauthenticated Order Submission**: The `create_order` API had no rate-limiting or verification. Anyone could submit thousands of fake orders with arbitrary phone numbers.
- **Insecure Price Calculation**: In several client-side scripts, prices were passed directly from the browser cart rather than verified from a cryptographically secure server snapshot.

---

## 4. UI/UX & Conversion Comparison: Old vs Proposed

| UX Element | Old Website (`door2door`) | Proposed Door2Fix Platform |
|---|---|---|
| **First Impression** | Dark generic banners, stock phone clips, template look | **Theme 2 (Modern Trust)**: High-trust light aesthetic, official brand colors, real technician action imagery, instant Ahmedabad credibility. |
| **Selection Flow** | Linear, disjointed clicks (Brand -> Model -> Issue) | **Unified Dual-Path Engine**: Path A (Problem First) & Path B (Brand First) feeding into one shared cart state with zero repetitive loops. |
| **Price Transparency** | Single static price, no warranty explained | Clear multi-tier comparison (*Premium* vs *AMOLED* vs *Incell*) with live warranty badges and transparent ₹100 visit breakdown. |
| **Mobile Responsiveness**| Sticky cart obstructed checkout buttons on small viewports | Mobile-first bottom sheet drawer, frictionless thumb-zone CTAs, 3-step checkout wizard. |
| **SEO & Indexing** | Single SPA route; 0% indexable model pages | **Next.js SSR/SSG**: 797 distinct indexable landing pages with local Ahmedabad structured schema. |

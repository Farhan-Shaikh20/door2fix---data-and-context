# DOOR2FIX MOBILE — BUSINESS CONFLICTS & SOURCE-OF-TRUTH MATRIX
**Audit Date:** 16 November 2026  
**Status:** Comprehensive Audit & Analysis Complete  
**Reference Document:** `Door2Fix_Master_Document_FINAL_v2.0` & `conflicts_log.csv`  

---

## 1. Executive Summary
During the evolution of Door2Fix Mobile documentation across October and November 2026, multiple draft files (`Doc-c`, `v1.0`, `v1.1`, `faq 75.pdf`, early chat logs) recorded conflicting operational policies, pricing models, and service parameters.

On **1 November 2026**, the business owner finalized key policies, which were consolidated into **Customer Knowledge Base v2** and **Master Document v2.0 (7 Nov 2026)**.

This document serves as the permanent register of:
1. **Resolved Conflicts** (Old vs Approved Final Value).
2. **Current Open Items (P0 & P1 Decisions)** that require owner direction for the new web platform.
3. **Strict Non-Negotiable System Rules**.

---

## 2. Resolved Conflicts Register

| # | Domain / Topic | Legacy / Deprecated Value (Older Files) | Approved Final Value (Source of Truth: KB v2 / Master Doc v2.0) | Technical & Architectural Impact |
|---|---|---|---|---|
| **1** | **Working Hours** | `9:00 AM - 8:00 PM` (Doc-c, v1.1, FAQ 75, old prompts) | **`10:00 AM - 7:00 PM`** (Confirmed by Owner, 1 Nov 2026). Sunday/holiday timing not confirmed. | Slot booking picker must restrict customer selection between 10:00 AM and 6:30 PM (to allow 30-min repair finish before 7 PM). |
| **2** | **Visit Charge** | "Free visit if repair is done on site; ₹100-250 if not" (Doc-c 7.2, v1.1 4.2) | **`₹100 Fixed Visit Charge`** for nearby area (~5 km), **regardless of whether repair is done**. Never say visit is free. | Checkout cart must explicitly display: `Subtotal + ₹100 Visit Charge = Total Payable`. No hidden surprises. |
| **3** | **Inspection / Decline Fee** | Not defined or ambiguous ("technician discretion") | **`₹350 Inspection Charge`** applies **only if customer declines repair** after diagnosis. If repair is accepted, ₹350 is waived (₹0). | Highlighted transparently in the booking policy modal: *"Agar inspection ke baad aap repair nahi karwate, to ₹350 inspection + ₹100 visit fee applicable hoti hai."* |
| **4** | **Workshop Transfer Fee** | `₹100 to ₹250` for taking phone to workshop | **Old ₹100-250 rule is cancelled**. Phone taken to workshop only with customer's explicit consent, pre-agreed quote, and team approval. | Status `Workshop Transfer Required` added to admin panel with customer approval workflow. |
| **5** | **Farther Distance Surcharges** | Ambiguous "Zone A / Zone B" without rates | **5–10 km:** Team confirms exact travel fee. **Beyond 10 km:** Base charges ₹50+ higher; confirmed per booking. | Area/Pincode selector in booking form prompts customer for locality so admin can calculate exact surcharge if outside 5 km. |
| **6** | **Parts Terminology & "Original" Claims** | Ambiguous claims in old chat notes ("Original Apple display") | **STRICT PROHIBITION**: Never call any third-party or aftermarket part "original", "genuine", or "Apple authentic". | UI part cards must use official tiers: **Door2Fix Premium**, **Local AMOLED**, **Local Incell** (Screens); **Door2Fix Battery**, **Local Battery**. |
| **7** | **Warranty Structure** | Blank / "Team confirm karegi" | Official Policy: <br>• **Display Premium**: 1 Month Warranty<br>• **Local AMOLED**: No Warranty (0 days)<br>• **Local Incell**: No Warranty (0 days)<br>• **Door2Fix Battery**: 6 Months Warranty<br>• **Local Battery**: 3 Months Warranty<br>• **All other components**: No Warranty | Warranty badge dynamically displayed next to each part option in the selection engine and stamped onto booking receipts. |
| **8** | **Payment Collection** | Online payment prior to service; confusion over UPI | **Post-Service Only**: Cash, UPI, QR, and Card collected **after repair is completed and tested** in front of customer. | No prepayment gateway required on customer booking; booking status is `Confirmed/Pending Dispatch`, payment recorded on delivery. |
| **9** | **Booking Confirmation Status** | AI was automatically saying "Aapki booking confirm hai. Technician [naam]..." | Customer submission creates a **`Booking Request`**. Official confirmation with technician dispatch happens after team verification. | Web flow shows *"Booking Request Received — Reference #D2F-XXXX"*. Admin verifies area slot and assigns technician. |
| **10** | **Multi-Question Friction** | Old forms asked 6 questions at once | Simplified, progressive single-step questions or frictionless 3-step wizard. | Customer selects device -> picks issues -> enters address & slot -> instant OTP verify -> Done. |

---

## 3. Critical Open Decisions (Requiring Owner Direction)

The following items are flagged in Master Document Section 13 as pending owner decisions. We present architectural recommendations for each:

### Open Item 1: Android Pricing Strategy (P0)
- **Context**: In Master Document v2.0, the curated price list was iPhone-only (iPhone 12-16). Android prices were marked as "Not made yet; team will confirm".
- **Current Workspace Discovery**: The workspace now contains `d2f pricelist all brands/` with 16 brands and `cashify-ahmedabad-all-brands-parts.csv` with 4,792 parts across 797 models in Ahmedabad.
- **Decision Needed**:
  - *Option A (Recommended)*: Use the Ahmedabad benchmark dataset as the active catalogue for Android models with standard Door2Fix warranty rules.
  - *Option B*: Launch with iPhone live pricing only, and show "Get Instant Quote on WhatsApp / Call" for Android models until owner manually reviews rates.
  - *Architect Recommendation*: **Option A** with clear disclaimer *"Competitive Ahmedabad Doorstep Rate — Final quote verified on slot confirmation"*. This maximizes SEO and conversion.

### Open Item 2: Serviceable Localities & PIN Codes (P0)
- **Context**: Older documents had no verified list of PIN codes.
- **Recommendation**: Pre-configure Ahmedabad & Gandhinagar core operational zones:
  - **Zone 1 (Core ~5 km Base - CTM/Ramol/Amraiwadi/Maninagar/Surelia/Vastral)**: ₹100 visit charge.
  - **Zone 2 (Ahmedabad Central & West - Navrangpura, Paldi, Vastrapur, Satellite, Bodakdev, SG Highway, Thaltej, Prahladnagar)**: Standard service.
  - **Zone 3 (Extended - Bopal, Ghuma, Chandkheda, Motera, Gandhinagar)**: Noted as extended zone with team confirmation.

### Open Item 3: Sunday & Holiday Operating Hours (P1)
- **Context**: Master Doc states Sunday timing is unconfirmed.
- **Recommendation**: Web booking engine accepts requests 24/7. Slot selector displays available slots: Monday to Saturday 10:00 AM – 7:00 PM; Sunday marked as "Limited Doorstep Slots (Subject to Technician Availability)".

### Open Item 4: Cancellation & Rescheduling Policy (P1)
- **Context**: No formal cancellation policy defined.
- **Recommendation**: Free cancellation up to 2 hours before the scheduled technician arrival time. If technician has already reached the location and customer cancels without cause, the ₹100 visit charge is billed.

---

## 4. Strict Safety & Business Rules
1. **Never Promise Zero Data Loss**: Technicians always request customer to back up their data prior to repair.
2. **Never Request Sensitive Credentials**: No phone passcodes, UPI PINs, or banking OTPs are ever requested by Door2Fix staff or website.
3. **Safety Protocol for Swollen / Smoking Batteries**: Immediate safety alert rendered if user reports severe battery swelling or heat: *"Do not charge or compress device. Keep in open ventilated area."*

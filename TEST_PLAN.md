# DOOR2FIX MOBILE — MASTER TEST PLAN
**Version:** 1.0  
**Date:** 16 November 2026  
**Status:** Approved for QA Execution  

---

## 1. Test Strategy & Scope
This test plan validates all critical business workflows, pricing integrity, selection engine dynamics, authentication states, admin operations, and responsive viewports for Door2Fix Mobile.

Testing will be conducted across:
- **Unit & Data Integrity Tests**: Verifying normalization of 797 models and 4,792 parts.
- **Workflow & Functional Tests**: Dual-entry selection paths, cart persistence, slot selection, OTP, and booking confirmation.
- **Business Policy & Rule Verification**: Strict enforcement of ₹100 visit charge, ₹350 inspection fee condition, non-use of "original" claims, and accurate warranty tags.
- **Cross-Device & Responsive Tests**: Mobile (iPhone Safari, Android Chrome 360px–430px), Tablet (iPad 768px), Desktop (1280px–1920px).

---

## 2. Test Cases Matrix

### Suite 1: Unified Selection Engine & Cart Dynamics

| ID | Test Scenario | Steps | Expected Result | Status |
|---|---|---|---|---|
| **TC-SEL-01** | **Path A: Problem-First Flow** | 1. Click "Battery Replacement" on Homepage.<br>2. Select "Apple".<br>3. Select "iPhone 13". | Lands on iPhone 13 page with Battery pre-selected and expanded. Shows *Door2Fix Battery (₹3,599, 6M)* & *Local Battery (₹2,599, 3M)*. Does NOT re-ask what problem you have. | Pending |
| **TC-SEL-02** | **Path B: Brand-First Flow** | 1. Click "Samsung" on Homepage.<br>2. Select "Galaxy S21 FE". | Displays all Samsung Galaxy S21 FE available repairs (Screen, Battery, Speaker, Charging Port) with live Ahmedabad prices. | Pending |
| **TC-SEL-03** | **Multi-Repair Addition** | 1. Select iPhone 14 Pro.<br>2. Add "Screen (Door2Fix Premium)".<br>3. Add "Battery (Door2Fix Battery)". | Cart displays 2 items with itemized prices and separate warranties. Subtotal correctly sums both items. Only ONE ₹100 visit fee applied. | Pending |
| **TC-SEL-04** | **Browser Back / Forward Persistence** | 1. Select Vivo V29 Screen.<br>2. Click Back button to brand list.<br>3. Click Forward to return. | Selection state is fully preserved; cart items are not lost or reset. | Pending |
| **TC-SEL-05** | **Multi-Tier Screen Selection Switching** | 1. Select iPhone 13 Screen.<br>2. Toggle between *Premium*, *Local AMOLED*, and *Local Incell*. | Cart updates price and warranty dynamically without creating duplicate screen items. | Pending |

### Suite 2: Business Rules & Financial Integrity

| ID | Test Scenario | Steps | Expected Result | Status |
|---|---|---|---|---|
| **TC-BUS-01** | **Visit Fee Calculation** | Add any single repair (e.g. Realme 11 Pro Battery ₹1,699). View checkout summary. | Summary displays: Subtotal ₹1,699 + ₹100 Doorstep Visit Fee = Total ₹1,799. No hidden charges. | Pending |
| **TC-BUS-02** | **Inspection Fee Condition Transparency** | Inspect booking summary modal. | Clear policy notice: *"Agar inspection ke baad aap repair cancel karte hain, to ₹350 inspection fee + ₹100 visit fee applicable hoti hai. Repair karwane par ₹350 waived hai."* | Pending |
| **TC-BUS-03** | **Prohibition of "Original" Claims** | Search all UI copy, cards, and modal texts for terms: "original", "genuine Apple", "100% genuine". | Zero occurrences of deceptive terms. All parts labelled strictly as *Door2Fix Premium*, *Local AMOLED*, *Local Incell*, or *Door2Fix Battery*. | Pending |
| **TC-BUS-04** | **Warranty Badge Accuracy** | Verify warranty labels across all 14 categories. | • Screen Premium = 1 Month<br>• Local AMOLED/Incell = No Warranty<br>• Door2Fix Battery = 6 Months<br>• Local Battery = 3 Months<br>• Other parts = No Warranty | Pending |

### Suite 3: Doorstep Booking & Customer Flow

| ID | Test Scenario | Steps | Expected Result | Status |
|---|---|---|---|---|
| **TC-BKG-01** | **Ahmedabad Locality & Slot Selection** | 1. Enter Name: "Rahul Patel".<br>2. Select Locality: "Vastrapur", Pincode "380015".<br>3. Pick Date: Tomorrow, Slot: "12:00 PM - 2:00 PM". | Form accepts valid Ahmedabad area and restricts appointment hours strictly between 10:00 AM and 6:30 PM. | Pending |
| **TC-BKG-02** | **Demo OTP Verification** | Enter Mobile Number: `9876543210`. Trigger OTP. Enter `123456`. | Verification succeeds instantly; transitions customer directly to booking confirmation without data loss. | Pending |
| **TC-BKG-03** | **Booking Reference Generation** | Submit completed booking. | Generates unique format reference: `D2F-YYYYMMDD-XXXX`. Order status is set to `REQUEST_RECEIVED`. | Pending |
| **TC-BKG-04** | **WhatsApp Trigger Link** | Click "Share on WhatsApp" on confirmation screen. | Opens WhatsApp (`7436020661`) with pre-filled message: *"Hi Door2Fix, I have submitted booking request #D2F-... for [Model] in [Locality]. Please confirm slot."* | Pending |

### Suite 4: Admin Operations & Dispatch CRM

| ID | Test Scenario | Steps | Expected Result | Status |
|---|---|---|---|---|
| **TC-ADM-01** | **Real-Time KPI Counters** | Submit a new customer order. Check admin dashboard. | "Pending Dispatch" counter increments by 1. "Total Bookings" increments by 1. | Pending |
| **TC-ADM-02** | **Manual Technician Allocation** | 1. Open new order in Admin.<br>2. Select technician "Vikram Sharma" from dropdown.<br>3. Click "Assign Technician". | Order status changes to `TECHNICIAN_ASSIGNED`. Technician workload increments. Status history records action with timestamp. | Pending |
| **TC-ADM-03** | **Status Lifecycle State Machine** | Transition order: `REQUEST_RECEIVED` -> `CONFIRMED` -> `TECHNICIAN_ASSIGNED` -> `OUT_FOR_REPAIR` -> `REPAIR_COMPLETED`. | Status updates cleanly. Completed status updates total revenue metrics. | Pending |
| **TC-ADM-04** | **Catalog Price Update** | Admin updates iPhone 13 Screen Premium price from ₹10,000 to ₹9,800. | New bookings reflect ₹9,800. Existing historic bookings retain snapshot price of ₹10,000. | Pending |

# DOOR2FIX MOBILE — SOURCE INVENTORY
**Audit Date:** 16 November 2026  
**Status:** Verified & Catalogued  
**Lead Architect:** Antigravity Engineering Team  

---

## 1. Executive Summary & Inventory Scope
This document provides a verified, comprehensive inventory of all digital assets, business documents, instructions, datasets, legacy source code, branding assets, and development tooling present in the Door2Fix Mobile workspace (`c:\Users\Farhan Shaikh\OneDrive\Desktop\d2fm new website`).

Every file listed below has been physically inspected, parsed, and catalogued. No asset has been assumed or hallucinated.

---

## 2. Business Documents & Knowledge Bases (Hierarchy of Truth)

| Priority | Asset / File Path | Format & Size | Version / Date | Description & Authority Level |
|---|---|---|---|---|
| **#1 (Top Authority)** | `data/Door2Fix_FINAL_Package/Door2Fix_FINAL_Package/1_Master_Document/Door2Fix_Master_Document_FINAL_v2.0.docx` (.pdf also present) | DOCX / PDF (68.2 KB text) | v2.0 (7 Nov 2026) | **Consolidated Master Business Document**: Integrates all owner approvals (1 Nov 2026), resolving all past contradictions regarding hours (10 AM-7 PM), visit fees (₹100), inspection charges (₹350), warranties, and pricing. |
| **#2** | `data/Door2Fix_FINAL_Package/Door2Fix_FINAL_Package/3_Knowledge_File_For_Agent/Door2Fix_Knowledge_Base_v2.pdf` | PDF | v2.0 (1 Nov 2026) | **Customer Knowledge Base v2**: Active source of truth for all customer-facing policies, iPhone curated price table, warranty terms, and service procedures. |
| **#3** | `data/Door2Fix_FINAL_Package/Door2Fix_FINAL_Package/5_Project_Update/Project_Instructions_Update.txt` | TXT (24 lines) | 7 Nov 2026 | Direct patch instructions for AI prompts replacing deprecated policies (retires old handwritten rules, 9 AM-8 PM timings, and workshop transfer charges). |
| **#4** | `data/Door2Fix_Master_Instructions_FINAL.txt` | TXT (93 lines) | Nov 2026 | Detailed operational guidelines for WhatsApp assistant: tone of voice, empathy, bargaining rules, single-question flow, and safety boundaries. |
| **#5** | `data/Door2Fix_FINAL_Package/Door2Fix_FINAL_Package/2_Meta_Agent_Paste_Files/` (`Prompt_1` to `Prompt_4`) | TXT (4 modular files) | Nov 2026 | Modular prompt set: `Prompt_1_Master_Rules.txt`, `Prompt_2_Warranty_Safety_Handoff.txt`, `Prompt_3_Human_Short_Style.txt`, `Prompt_4_Booking_Request_Confirmation.txt`. |
| **#6** | `data/Door2Fix_FINAL_Package/Door2Fix_FINAL_Package/4_Data/conflicts_log.csv` | CSV (20 entries) | 7 Nov 2026 | Explicit log of 19 resolved legacy business conflicts between old notes and final approved policies. |
| **#7 (Legacy / Deprecated)** | `data/D2F-final- doc(instruction).pdf` & `old metirial/Door_to_Fix_Business_Master_Document_v1.docx` | PDF / DOCX | Oct 2026 (v1.0/v1.1) | Earlier draft business documents. Contains outdated rules (9 AM-8 PM, free visit on site, ₹100-250 workshop charge). Kept for reference only; overridden by v2.0. |
| **#8 (Legacy / Deprecated)** | `old metirial/Door2Fix Mobile — Business Master Document-c.docx` & `old metirial/Executive Summary.docx` | DOCX | Oct 2026 | Executive summary and early business drafts detailing founder's background, initial lead generation goals (Instagram/WhatsApp), and initial operating budget. |

---

## 3. Brand & Design Assets

| Asset / File Path | Dimensions / Type | Description & Usage |
|---|---|---|
| `d2f logo.png` | PNG (Transparent) | **Official Door2Fix Mobile Logo**: Styled orange shield emblem with white 'D' mark, dark navy blue "DOOR2FIX" typography (`#0A2540`), vibrant orange "2" and "MOBILE" (`#FF6B00`). |
| `Door2Fix Mobile Theme Showcase.png` | High-res PNG | Showcase of 4 finalized UI themes: Theme 1 (Premium Tech Dark), Theme 2 (Modern Trust Light), Theme 3 (Service First Inline Selector), Theme 4 (Bold Brand High Contrast). |
| `Door2FixMobile (main theme)Theme 2.png` | High-res PNG | **Primary Design Reference (Theme 2: Modern Trust)**: Clean white/ice-blue background, bold headline ("Your Phone Our Priority"), technician-in-action hero visual, floating trust chips, quick category icon strip. |
| `door2door.zip` frontend assets (`door2door/frontend/src/assets/`) | SVG / PNG icons | Legacy asset pack containing 12 repair issue icons (screen, battery, charging, camera, speaker, mic, receiver, etc.), brand logos, and hero carousel banners. |

---

## 4. Price Lists & Device Catalogue Datasets

### A. Dedicated 16-Brand Datasets (`d2f pricelist all brands/`)
Total Files: 16 CSVs + 15 XLSX files | Total Rows: 1,544 rows across 16 brands:

1. `apple-ahmedabad-pricelist.csv` (404 rows, 45 models, 10 repair categories, long format)
2. `asus-ahmedabad-pricelist.csv` (5 rows, 1 model, 5 repair categories, long format)
3. `google-ahmedabad-pricelist.csv` (119 rows, 18 models, 8 repair categories, long format)
4. `honor-ahmedabad-pricelist.csv` (52 rows, 8 models, 8 repair categories, long format)
5. `infinix-ahmedabad-pricelist.csv` (121 rows, 25 models, 8 repair categories, long format)
6. `iqoo-ahmedabad-pricelist.csv` (79 rows, 18 models, 7 repair categories, long format)
7. `motorola-ahmedabad-matrix.csv` (32 rows, 32 models, 7 repair offer columns, matrix format)
8. `nokia-ahmedabad-pricelist.csv` (165 rows, 23 models, 9 repair categories, long format)
9. `nothing-ahmedabad-pricelist.csv` (14 rows, 4 models, 7 repair categories, long format)
10. `oneplus-ahmedabad-matrix.csv` (39 rows, 39 models, 7 repair offer columns, matrix format)
11. `oppo-ahmedabad-matrix.csv` (108 rows, 108 models, 7 repair offer columns, matrix format)
12. `poco-ahmedabad-matrix.csv` (28 rows, 28 models, 7 repair offer columns, matrix format)
13. `realme-ahmedabad-matrix.csv` (89 rows, 89 models, 7 repair offer columns, matrix format)
14. `samsung-ahmedabad-matrix.csv` (123 rows, 123 models, 7 repair offer columns, matrix format)
15. `vivo-ahmedabad-filtered-matrix.csv` (68 rows, 68 models, 7 repair offer columns, matrix format)
16. `xiaomi-ahmedabad-matrix.csv` (98 rows, 98 models, 7 repair offer columns, matrix format)

### B. Comprehensive Benchmark Datasets (`all brand pricelist/`)
- `cashify-ahmedabad-all-brands-matrix.csv`: 797 models across 16 brands in wide-matrix format.
- `cashify-ahmedabad-all-brands-parts.csv`: **4,792 part records** covering 797 models with Ahmedabad offer prices, MRPs, discounts, and categories.
- `cashify-ahmedabad-all-brands-pricelist.xlsx`: Complete spreadsheet mirror of Ahmedabad market benchmark data.

### C. Curated Door2Fix iPhone Price List (`data/Door2Fix_FINAL_Package/.../4_Data/`)
- `price_list_KBv2.csv`: **287 verified price records** exclusively for iPhones (iPhone 12 through iPhone 16 Pro Max) featuring:
  - 3-tier screen grades: *Door2Fix Premium* (1-month warranty), *Local AMOLED* (no warranty), *Local Incell* (no warranty).
  - 2-tier battery grades: *Door2Fix Battery* (6-month warranty), *Local Battery* (3-month warranty).
  - Exact components: Mic, Receiver, Charging Socket, Back Glass, Camera.

---

## 5. Legacy Codebase (`old website zip/door2door.zip`)
- **Total Archive Size**: 102.3 MB (8,078 files including git history, venv, and node_modules).
- **Frontend Stack**: React 19.2.5, Vite 5.4.19, Tailwind CSS v4.2.4, React Router DOM 7.14.2, Axios, React Hot Toast.
- **Backend Stack**: Django (REST Framework, SimpleJWT, CORS Headers, WhiteNoise, PostgreSQL/SQLite).
- **Scrapers & Tools**: `ongofix_scraper.py`, `ongofix_data_v1.json`.
- **Status & Flaws**: Identified critical architectural deficiencies (single-tier pricing, no warranty model, blank accounts app, lack of technician workflow, zero SEO/SSR). See `EXISTING_SYSTEM_AUDIT.md`.

---

## 6. Advanced Development Skills & Tooling (`tools/` & `.agents/skills/`)
Installed enterprise AI capabilities available in workspace:
- `ui-ux-pro-max`: Design intelligence for 80 styles, 192 product palettes, 74 font pairings, responsive layout algorithms.
- `brand` & `design-system`: Multi-tier design token architecture (primitive -> semantic -> component).
- `hallmark`: Anti-generic web design principles and aesthetics.
- `seo-technical` & `geo-optimizer`: Local SEO, JSON-LD Schema generation, AI crawler visibility (Google AI Overviews, Perplexity).
- `tailwind-patterns`: Tailwind CSS v4 modern container queries and utilities.

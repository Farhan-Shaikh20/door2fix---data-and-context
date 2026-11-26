#!/usr/bin/env python3
"""
Door2Fix Mobile — Data Inspection & Validation Utility
=======================================================
Usage:
    python scripts/normalize-data.py              # Full validation report
    python scripts/normalize-data.py --brand Apple # Filter by brand
    python scripts/normalize-data.py --anomalies   # Only print anomalies

Checks performed:
  1. Row counts per brand, per category
  2. Missing/zero price detection
  3. Duplicate model+category+tier combos
  4. KBv2 "option" value audit (flag non-standard tiers)
  5. Models present in Cashify but missing from KBv2 (Apple)
  6. Category code coverage
"""

import csv
import sys
import argparse
from pathlib import Path
from collections import defaultdict

# ─── Paths ───────────────────────────────────────────────
ROOT = Path(__file__).resolve().parents[2]  # workspace root
CASHIFY_CSV = ROOT / "d2f pricelist all brands" / "all brand pricelist" / "cashify-ahmedabad-all-brands-parts.csv"
KBV2_CSV    = ROOT / "data" / "Door2Fix_FINAL_Package" / "Door2Fix_FINAL_Package" / "4_Data" / "price_list_KBv2.csv"

# ─── Business-approved quality tiers ─────────────────────
VALID_TIERS = {
    "Door2Fix Premium",
    "Local AMOLED",
    "Local Incell",
    "Door2Fix Battery",
    "Local Battery",
    "Standard",
    "Local Market",   # raw KBv2 value → maps to Standard
    "single rate",    # raw KBv2 value → maps to Standard
    "quality parts",  # raw KBv2 value → maps to Standard
    "all options",    # placeholder row → skip
}

CATEGORY_CODE_MAP = {
    "SCREEN": "SCREEN",
    "LCD Screen(Without Fingerprint Sensor)": "SCREEN",
    "BATTERY": "BATTERY",
    "CHARGING JACK": "CHARGING_JACK",
    "SPEAKER": "SPEAKER",
    "MIC": "MIC",
    "RECEIVER": "RECEIVER",
    "FRONT CAMERA": "FRONT_CAMERA",
    "BACK CAMERA": "BACK_CAMERA",
    "AUX JACK": "AUX_JACK",
    "PROXIMITY SENSOR": "PROXIMITY_SENSOR",
    "Motherboard Inspection charges": "MOTHERBOARD",
    "Mobile Cleaning Service": "CLEANING",
    "BACK PANEL": "BACK_PANEL",
    # KBv2 repair names
    "display": "SCREEN",
    "battery": "BATTERY",
    "back glass": "BACK_PANEL",
    "back housing": "BACK_PANEL",
    "camera lens": "BACK_CAMERA",
    "camera repair": "BACK_CAMERA",
    "side button": "BACK_PANEL",
    "SIM tray": "BACK_PANEL",
    "ringer": "SPEAKER",
    "ear speaker": "RECEIVER",
    "microphone repair": "MIC",
    "charging socket repair": "CHARGING_JACK",
}


def load_csv(path: Path) -> list[dict]:
    with open(path, encoding="utf-8-sig") as f:
        return list(csv.DictReader(f))


def hr(char="─", width=60):
    print(char * width)


def report_cashify(rows: list[dict], brand_filter: str | None):
    print("\n📊 CASHIFY CSV ANALYSIS")
    hr()

    # Brand distribution
    by_brand: dict[str, int] = defaultdict(int)
    for r in rows:
        by_brand[r.get("Brand", "").strip()] += 1

    brands_to_show = sorted(by_brand.items(), key=lambda x: -x[1])
    if brand_filter:
        brands_to_show = [(b, c) for b, c in brands_to_show if b.lower() == brand_filter.lower()]

    print("\n  Brand Row Counts:")
    for brand, count in brands_to_show:
        print(f"    {brand:<20} {count:>5} rows")

    total = sum(by_brand.values())
    print(f"\n  Total rows: {total}")

    # Category distribution
    by_cat: dict[str, int] = defaultdict(int)
    unknown_cats: set[str] = set()
    for r in rows:
        cat = r.get("Part Category", "").strip()
        by_cat[cat] += 1
        if cat not in CATEGORY_CODE_MAP:
            unknown_cats.add(cat)

    print("\n  Part Category Distribution:")
    for cat, count in sorted(by_cat.items(), key=lambda x: -x[1]):
        mapped = CATEGORY_CODE_MAP.get(cat, "❌ UNKNOWN")
        print(f"    {cat:<45} {count:>5}  → {mapped}")

    # Anomalies
    zero_price_rows = []
    duplicates: dict[str, int] = defaultdict(int)
    for r in rows:
        price_str = r.get("Offer Price (INR)", "").replace(",", "").strip()
        try:
            price = float(price_str)
        except ValueError:
            price = 0.0
        if price <= 0:
            zero_price_rows.append(r)
        key = f"{r.get('Brand','')}|{r.get('Model Name','')}|{r.get('Part Category','')}"
        duplicates[key] += 1

    dup_entries = {k: v for k, v in duplicates.items() if v > 1}

    print(f"\n  ⚠️  Zero/Invalid Price Rows:  {len(zero_price_rows)}")
    for r in zero_price_rows[:10]:
        print(f"    {r.get('Brand')} | {r.get('Model Name')} | {r.get('Part Category')} | price={r.get('Offer Price (INR)')}")

    print(f"\n  ⚠️  Duplicate brand+model+category combos: {len(dup_entries)}")
    for k, v in list(dup_entries.items())[:10]:
        print(f"    {k}  ({v} occurrences)")

    if unknown_cats:
        print(f"\n  ❌ Unknown categories (not in CATEGORY_CODE_MAP): {unknown_cats}")


def report_kbv2(rows: list[dict], brand_filter: str | None):
    if brand_filter and brand_filter.lower() != "apple":
        return  # KBv2 is Apple-only

    print("\n\n🍎 KBv2 (iPhone) CSV ANALYSIS")
    hr()

    by_repair: dict[str, int] = defaultdict(int)
    by_option: dict[str, int] = defaultdict(int)
    models: set[str] = set()
    anomalies: list[str] = []

    for r in rows:
        model   = r.get("model", "").strip()
        repair  = r.get("repair", "").strip()
        option  = r.get("option", "").strip()
        price   = r.get("price_inr", "").strip()
        warranty = r.get("warranty", "").strip()

        models.add(model)
        by_repair[repair] += 1
        by_option[option] += 1

        if option not in VALID_TIERS:
            anomalies.append(f"Non-standard tier '{option}' on {model} / {repair}")

        try:
            p = float(price)
            if p <= 0 and option != "all options":
                anomalies.append(f"Zero price: {model} / {repair} / {option}")
        except (ValueError, TypeError):
            if option != "all options":
                anomalies.append(f"Non-numeric price '{price}' on {model} / {repair} / {option}")

        if repair not in CATEGORY_CODE_MAP:
            anomalies.append(f"Unmapped repair '{repair}' on {model}")

    print(f"\n  Unique models:  {len(models)}")
    print(f"  Total rows:     {len(rows)}")

    print("\n  Repair Type Distribution:")
    for repair, count in sorted(by_repair.items(), key=lambda x: -x[1]):
        mapped = CATEGORY_CODE_MAP.get(repair, "❌ UNKNOWN")
        print(f"    {repair:<30} {count:>4}  → {mapped}")

    print("\n  Quality Tier (option) Distribution:")
    for opt, count in sorted(by_option.items(), key=lambda x: -x[1]):
        status = "✅" if opt in VALID_TIERS else "❌"
        print(f"    {status} {opt:<25} {count:>4}")

    if anomalies:
        print(f"\n  ⚠️  Anomalies ({len(anomalies)}):")
        for a in anomalies:
            print(f"    • {a}")
    else:
        print("\n  ✅ No anomalies detected in KBv2 CSV")


def report_cross_check(cashify_rows: list[dict], kbv2_rows: list[dict]):
    """
    Check: Apple models in Cashify CSV vs KBv2 coverage
    """
    print("\n\n🔗 CROSS-CHECK: Apple model coverage")
    hr()

    cashify_apple_models = {
        r["Model Name"].strip()
        for r in cashify_rows
        if r.get("Brand", "").strip() == "Apple"
    }
    kbv2_models = {r["model"].strip() for r in kbv2_rows}

    in_cashify_not_kbv2 = cashify_apple_models - kbv2_models
    in_kbv2_not_cashify = kbv2_models - cashify_apple_models

    print(f"\n  Cashify Apple models:  {len(cashify_apple_models)}")
    print(f"  KBv2 models:           {len(kbv2_models)}")
    print(f"  In Cashify but NOT KBv2 ({len(in_cashify_not_kbv2)}): {sorted(in_cashify_not_kbv2)}")
    print(f"  In KBv2 but NOT Cashify ({len(in_kbv2_not_cashify)}): {sorted(in_kbv2_not_cashify)}")


def main():
    parser = argparse.ArgumentParser(description="Door2Fix data validation tool")
    parser.add_argument("--brand",     type=str, help="Filter output to a specific brand")
    parser.add_argument("--anomalies", action="store_true", help="Print only anomaly section")
    args = parser.parse_args()

    print("🔍 Door2Fix Mobile — Data Validation Report")
    print(f"   Cashify CSV: {CASHIFY_CSV}")
    print(f"   KBv2 CSV:    {KBV2_CSV}")

    if not CASHIFY_CSV.exists():
        print(f"❌ ERROR: Cashify CSV not found at {CASHIFY_CSV}")
        sys.exit(1)
    if not KBV2_CSV.exists():
        print(f"❌ ERROR: KBv2 CSV not found at {KBV2_CSV}")
        sys.exit(1)

    cashify_rows = load_csv(CASHIFY_CSV)
    kbv2_rows    = load_csv(KBV2_CSV)

    report_cashify(cashify_rows, args.brand)
    report_kbv2(kbv2_rows, args.brand)
    if not args.brand:
        report_cross_check(cashify_rows, kbv2_rows)

    print("\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
    print("✅ Validation complete. Review anomalies above before seeding.")
    print("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n")


if __name__ == "__main__":
    main()

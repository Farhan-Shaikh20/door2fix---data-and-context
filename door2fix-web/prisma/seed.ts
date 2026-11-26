/**
 * Door2Fix Mobile — Prisma Database Seed Script
 * ------------------------------------------------
 * Sources:
 *   1. cashify-ahmedabad-all-brands-parts.csv  → Android brands (16 brands, ~4,792 rows)
 *   2. price_list_KBv2.csv                     → iPhone curated data (287 rows, 3-tier pricing)
 *
 * Priority Rule:
 *   - Apple/iPhone models → KBv2 is authoritative (correct business tiers & warranty)
 *   - All Android brands  → Cashify CSV, quality_tier mapped to "Standard"
 *
 * Business Rules (never violate):
 *   - Parts NEVER called "original" or "genuine"
 *   - Warranty: Door2Fix Premium display=30d, Door2Fix Battery=180d,
 *               Local Battery=90d, Local AMOLED/Incell/others=0d
 *   - Visit Fee: ₹100 (seeded as constant, not in parts table)
 *   - Inspection Fee: ₹350 (only if customer declines after visit)
 *
 * Run: npx ts-node --compiler-options '{"module":"CommonJS"}' prisma/seed.ts
 */

import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';
import { parse } from 'csv-parse/sync';

const prisma = new PrismaClient();

// ─────────────────────────────────────────────────────
// PATHS (relative to project root door2fix-web/)
// ─────────────────────────────────────────────────────
const WORKSPACE_ROOT = path.resolve(__dirname, '../../..');
const CASHIFY_CSV = path.join(
  WORKSPACE_ROOT,
  'd2f pricelist all brands/all brand pricelist/cashify-ahmedabad-all-brands-parts.csv'
);
const KBV2_CSV = path.join(
  WORKSPACE_ROOT,
  'data/Door2Fix_FINAL_Package/Door2Fix_FINAL_Package/4_Data/price_list_KBv2.csv'
);

// ─────────────────────────────────────────────────────
// CATEGORY MAPPING
// ─────────────────────────────────────────────────────
// Maps raw CSV "Part Category" values → standardised RepairCategory codes
const CATEGORY_CODE_MAP: Record<string, string> = {
  // Cashify CSV columns
  'SCREEN': 'SCREEN',
  'LCD Screen(Without Fingerprint Sensor)': 'SCREEN',
  'BATTERY': 'BATTERY',
  'CHARGING JACK': 'CHARGING_JACK',
  'SPEAKER': 'SPEAKER',
  'MIC': 'MIC',
  'RECEIVER': 'RECEIVER',
  'FRONT CAMERA': 'FRONT_CAMERA',
  'BACK CAMERA': 'BACK_CAMERA',
  'AUX JACK': 'AUX_JACK',
  'PROXIMITY SENSOR': 'PROXIMITY_SENSOR',
  'Motherboard Inspection charges': 'MOTHERBOARD',
  'Mobile Cleaning Service': 'CLEANING',
  'BACK PANEL': 'BACK_PANEL',

  // KBv2 repair column values
  'display': 'SCREEN',
  'battery': 'BATTERY',
  'back glass': 'BACK_PANEL',
  'back housing': 'BACK_PANEL',
  'camera lens': 'BACK_CAMERA',
  'camera repair': 'BACK_CAMERA',
  'side button': 'BACK_PANEL',   // closest physical category
  'SIM tray': 'BACK_PANEL',
  'ringer': 'SPEAKER',
  'ear speaker': 'RECEIVER',
  'microphone repair': 'MIC',
  'charging socket repair': 'CHARGING_JACK',
};

// Full repair category definitions
const REPAIR_CATEGORIES = [
  { code: 'SCREEN',           name: 'Screen',              iconName: 'smartphone',   typicalMins: 30, isDoorstep: true,  description: 'Display & touch replacement' },
  { code: 'BATTERY',          name: 'Battery',             iconName: 'battery',      typicalMins: 20, isDoorstep: true,  description: 'Battery replacement service' },
  { code: 'CHARGING_JACK',    name: 'Charging Jack',       iconName: 'zap',          typicalMins: 30, isDoorstep: true,  description: 'Charging port repair or replacement' },
  { code: 'SPEAKER',          name: 'Speaker',             iconName: 'volume-2',     typicalMins: 25, isDoorstep: true,  description: 'Loudspeaker repair' },
  { code: 'MIC',              name: 'Microphone',          iconName: 'mic',          typicalMins: 25, isDoorstep: true,  description: 'Microphone repair' },
  { code: 'RECEIVER',         name: 'Earpiece / Receiver', iconName: 'phone',        typicalMins: 25, isDoorstep: true,  description: 'Ear receiver repair' },
  { code: 'FRONT_CAMERA',     name: 'Front Camera',        iconName: 'camera',       typicalMins: 30, isDoorstep: true,  description: 'Selfie camera repair or replacement' },
  { code: 'BACK_CAMERA',      name: 'Back Camera',         iconName: 'aperture',     typicalMins: 30, isDoorstep: true,  description: 'Rear camera repair or replacement' },
  { code: 'AUX_JACK',         name: 'Aux / Headphone Jack',iconName: 'headphones',   typicalMins: 25, isDoorstep: true,  description: '3.5mm audio jack repair' },
  { code: 'PROXIMITY_SENSOR', name: 'Proximity Sensor',    iconName: 'activity',     typicalMins: 30, isDoorstep: true,  description: 'Proximity sensor repair' },
  { code: 'MOTHERBOARD',      name: 'Motherboard',         iconName: 'cpu',          typicalMins: 60, isDoorstep: false, description: 'Motherboard inspection & diagnostics (workshop)' },
  { code: 'CLEANING',         name: 'Cleaning Service',    iconName: 'wind',         typicalMins: 20, isDoorstep: true,  description: 'Deep mobile cleaning service' },
  { code: 'BACK_PANEL',       name: 'Back Panel / Glass',  iconName: 'layers',       typicalMins: 30, isDoorstep: true,  description: 'Back cover, housing or glass replacement' },
];

// ─────────────────────────────────────────────────────
// WARRANTY HELPERS
// ─────────────────────────────────────────────────────
function getWarrantyDays(qualityTier: string, categoryCode: string): number {
  const tier = qualityTier.toLowerCase();
  if (tier === 'door2fix premium') return 30;      // 1 month
  if (tier === 'door2fix battery') return 180;     // 6 months
  if (tier === 'local battery')    return 90;      // 3 months
  // Local AMOLED, Local Incell, Standard, all others → no warranty
  return 0;
}

function getWarrantyText(warrantyDays: number): string {
  if (warrantyDays === 180) return '6 Months Warranty';
  if (warrantyDays === 90)  return '3 Months Warranty';
  if (warrantyDays === 30)  return '1 Month Warranty';
  return 'No Warranty';
}

// ─────────────────────────────────────────────────────
// SLUG HELPERS
// ─────────────────────────────────────────────────────
function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function modelSlug(brandName: string, modelName: string): string {
  return slugify(`${brandName}-${modelName}`);
}

// ─────────────────────────────────────────────────────
// KBV2 TIER NORMALISATION
// ─────────────────────────────────────────────────────
// Maps raw KBv2 "option" values to our canonical quality tiers
function normaliseKbTier(option: string, repair: string): string | null {
  switch (option) {
    case 'Door2Fix Premium': return 'Door2Fix Premium';
    case 'Local AMOLED':     return 'Local AMOLED';
    case 'Local Incell':     return 'Local Incell';
    case 'Door2Fix Battery': return 'Door2Fix Battery';
    case 'Local Battery':    return 'Local Battery';
    case 'Local Market':     return 'Standard';        // back glass variants
    case 'single rate':      return 'Standard';        // back housing, camera lens, SIM tray …
    case 'quality parts':    return 'Standard';        // mic, charging socket, camera
    case 'all options':      return null;              // placeholder row — skip
    default:                 return null;
  }
}

// ─────────────────────────────────────────────────────
// BRAND METADATA
// ─────────────────────────────────────────────────────
const BRAND_META: Record<string, { order: number; slug: string }> = {
  'Apple':    { order: 1,  slug: 'apple' },
  'Samsung':  { order: 2,  slug: 'samsung' },
  'Xiaomi':   { order: 3,  slug: 'xiaomi' },
  'Realme':   { order: 4,  slug: 'realme' },
  'Vivo':     { order: 5,  slug: 'vivo' },
  'Oppo':     { order: 6,  slug: 'oppo' },
  'OnePlus':  { order: 7,  slug: 'oneplus' },
  'POCO':     { order: 8,  slug: 'poco' },
  'Nokia':    { order: 9,  slug: 'nokia' },
  'Motorola': { order: 10, slug: 'motorola' },
  'Infinix':  { order: 11, slug: 'infinix' },
  'Google':   { order: 12, slug: 'google' },
  'iQOO':     { order: 13, slug: 'iqoo' },
  'Honor':    { order: 14, slug: 'honor' },
  'Nothing':  { order: 15, slug: 'nothing' },
  'Asus':     { order: 16, slug: 'asus' },
};

// ─────────────────────────────────────────────────────
// MAIN SEED FUNCTION
// ─────────────────────────────────────────────────────
async function main() {
  console.log('🌱 Door2Fix Mobile — Database Seed Starting...\n');

  // ── 1. Wipe existing data (safe for prototype dev) ──
  console.log('🗑️  Clearing existing data...');
  await prisma.orderStatusHistory.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.repairPart.deleteMany();
  await prisma.repairCategory.deleteMany();
  await prisma.model.deleteMany();
  await prisma.brand.deleteMany();
  await prisma.technician.deleteMany();

  // ── 2. Seed Repair Categories ──
  console.log('📂 Seeding repair categories...');
  const categoryMap: Record<string, string> = {}; // code → DB id
  for (const cat of REPAIR_CATEGORIES) {
    const created = await prisma.repairCategory.create({ data: cat });
    categoryMap[cat.code] = created.id;
  }
  console.log(`   ✅ ${REPAIR_CATEGORIES.length} categories created`);

  // ── 3. Read CSV files ──
  console.log('\n📄 Reading CSV files...');
  const cashifyRaw = fs.readFileSync(CASHIFY_CSV, 'utf-8');
  const kbv2Raw    = fs.readFileSync(KBV2_CSV, 'utf-8');

  const cashifyRows: any[] = parse(cashifyRaw, { columns: true, skip_empty_lines: true, trim: true });
  const kbv2Rows: any[]    = parse(kbv2Raw,    { columns: true, skip_empty_lines: true, trim: true });

  console.log(`   Cashify CSV: ${cashifyRows.length} rows`);
  console.log(`   KBv2 CSV:    ${kbv2Rows.length} rows`);

  // ── 4. Build Brand registry ──
  // Collect all brands from Cashify CSV (Apple will be overridden by KBv2)
  const brandNames = new Set<string>();
  cashifyRows.forEach(r => { if (r.Brand) brandNames.add(r.Brand.trim()); });
  brandNames.add('Apple'); // ensure Apple is present

  console.log(`\n🏷️  Seeding ${brandNames.size} brands...`);
  const brandIdMap: Record<string, string> = {}; // name → DB id
  for (const name of Array.from(brandNames)) {
    const meta = BRAND_META[name] ?? { order: 99, slug: slugify(name) };
    const created = await prisma.brand.create({
      data: { name, slug: meta.slug, order: meta.order, isActive: true },
    });
    brandIdMap[name] = created.id;
  }
  console.log(`   ✅ ${brandNames.size} brands created`);

  // ── 5. Build Model registry & Part data structures ──
  // Key: brand+model slug → DB model id
  const modelIdMap: Record<string, string> = {};

  // Helper: upsert model
  async function ensureModel(brandName: string, modelName: string, series?: string): Promise<string> {
    const slug = modelSlug(brandName, modelName);
    if (modelIdMap[slug]) return modelIdMap[slug];

    const brandId = brandIdMap[brandName];
    if (!brandId) throw new Error(`Unknown brand: ${brandName}`);

    const created = await prisma.model.create({
      data: { brandId, name: modelName, slug, series: series ?? null, isActive: true },
    });
    modelIdMap[slug] = created.id;
    return created.id;
  }

  // ── 6. Seed Technicians (3 demo records for prototype) ──
  console.log('\n👷 Seeding demo technicians...');
  await prisma.technician.createMany({
    data: [
      {
        fullName:    'Ravi Kumar',
        mobile:      '9876500001',
        serviceArea: 'Ahmedabad East',
        skills:      JSON.stringify(['SCREEN', 'BATTERY', 'CHARGING_JACK', 'SPEAKER', 'MIC', 'RECEIVER']),
        isActive:    true,
        dailyMaxJobs: 6,
      },
      {
        fullName:    'Mohsin Shaikh',
        mobile:      '9876500002',
        serviceArea: 'Ahmedabad West',
        skills:      JSON.stringify(['SCREEN', 'BATTERY', 'FRONT_CAMERA', 'BACK_CAMERA', 'AUX_JACK', 'PROXIMITY_SENSOR']),
        isActive:    true,
        dailyMaxJobs: 6,
      },
      {
        fullName:    'Deepak Patel',
        mobile:      '9876500003',
        serviceArea: 'Gandhinagar',
        skills:      JSON.stringify(['SCREEN', 'BATTERY', 'CHARGING_JACK', 'BACK_PANEL', 'CLEANING', 'MOTHERBOARD']),
        isActive:    true,
        dailyMaxJobs: 5,
      },
    ],
  });
  console.log('   ✅ 3 demo technicians created');

  // ── 7. Seed Parts from Cashify CSV (Android brands only — skip Apple rows) ──
  console.log('\n📱 Seeding Android parts from Cashify CSV...');
  let androidPartsSeeded = 0;
  let androidSkipped = 0;
  const androidAnomalies: string[] = [];

  // De-duplicate: brand+model+category → one part record
  const androidPartsSeen = new Set<string>();

  for (const row of cashifyRows) {
    const brand = row['Brand']?.trim();
    const modelName = row['Model Name']?.trim();
    const rawCategory = row['Part Category']?.trim();
    const partName = row['Part Name']?.trim();
    const offerPriceStr = row['Offer Price (INR)']?.trim();
    const mrpStr = row['MRP (INR)']?.trim();
    const series = row['Series']?.trim() || undefined;

    // Skip Apple — handled by KBv2
    if (!brand || brand === 'Apple') { androidSkipped++; continue; }
    if (!modelName || !rawCategory || !partName) { androidSkipped++; continue; }

    const categoryCode = CATEGORY_CODE_MAP[rawCategory];
    if (!categoryCode) {
      androidAnomalies.push(`Unknown category "${rawCategory}" for ${brand} ${modelName}`);
      androidSkipped++;
      continue;
    }

    const categoryId = categoryMap[categoryCode];
    if (!categoryId) { androidSkipped++; continue; }

    const offerPrice = parseFloat(offerPriceStr?.replace(/[^0-9.]/g, '') || '0');
    const mrp = mrpStr ? parseFloat(mrpStr.replace(/[^0-9.]/g, '')) : null;

    if (!offerPrice || offerPrice <= 0) {
      androidAnomalies.push(`Zero/invalid price for ${brand} ${modelName} ${rawCategory}`);
      androidSkipped++;
      continue;
    }

    // De-duplicate: same brand+model+category combo — keep first (highest quality)
    const dedupeKey = `${brand}||${modelName}||${categoryCode}`;
    if (androidPartsSeen.has(dedupeKey)) continue;
    androidPartsSeen.add(dedupeKey);

    const modelId = await ensureModel(brand, modelName, series);
    const warrantyDays = getWarrantyDays('Standard', categoryCode);

    await prisma.repairPart.create({
      data: {
        modelId,
        categoryId,
        partName,
        qualityTier: 'Standard',
        offerPrice,
        mrp: mrp ?? null,
        warrantyDays,
        warrantyText: getWarrantyText(warrantyDays),
        isAvailable: true,
      },
    });
    androidPartsSeeded++;
  }
  console.log(`   ✅ ${androidPartsSeeded} Android parts seeded (${androidSkipped} skipped)`);

  // ── 8. Seed Parts from KBv2 CSV (iPhone / Apple) ──
  console.log('\n🍎 Seeding Apple/iPhone parts from KBv2 CSV...');
  let iPhonePartsSeeded = 0;
  let iPhoneSkipped = 0;
  const iPhoneAnomalies: string[] = [];

  for (const row of kbv2Rows) {
    const modelName  = row['model']?.trim();
    const repairType = row['repair']?.trim();
    const optionRaw  = row['option']?.trim();
    const priceStr   = row['price_inr']?.toString().trim();
    const warrantyRaw = row['warranty']?.trim();

    if (!modelName || !repairType || !optionRaw) { iPhoneSkipped++; continue; }

    const qualityTier = normaliseKbTier(optionRaw, repairType);
    if (!qualityTier) {
      // "all options" placeholder — expected skip
      iPhoneSkipped++;
      continue;
    }

    const categoryCode = CATEGORY_CODE_MAP[repairType];
    if (!categoryCode) {
      iPhoneAnomalies.push(`Unknown repair type "${repairType}" for ${modelName}`);
      iPhoneSkipped++;
      continue;
    }

    const categoryId = categoryMap[categoryCode];
    if (!categoryId) { iPhoneSkipped++; continue; }

    const offerPrice = parseFloat(priceStr?.replace(/[^0-9.]/g, '') || '0');
    if (!offerPrice || offerPrice <= 0) {
      iPhoneAnomalies.push(`Zero/invalid price for ${modelName} ${repairType} ${optionRaw}`);
      iPhoneSkipped++;
      continue;
    }

    // Determine series from model name
    const series = modelName.match(/iPhone\s+\d+/)?.[0] ?? 'iPhone';

    const modelId = await ensureModel('Apple', modelName, series);

    // Warranty: use KBv2 field if explicit, else derive from tier
    let warrantyDays: number;
    if (warrantyRaw === '1 month')       warrantyDays = 30;
    else if (warrantyRaw === '6 months') warrantyDays = 180;
    else if (warrantyRaw === '3 months') warrantyDays = 90;
    else                                 warrantyDays = getWarrantyDays(qualityTier, categoryCode);

    await prisma.repairPart.create({
      data: {
        modelId,
        categoryId,
        partName:    `${modelName} ${repairType.charAt(0).toUpperCase() + repairType.slice(1)}`,
        qualityTier,
        offerPrice,
        mrp:         null,
        warrantyDays,
        warrantyText: getWarrantyText(warrantyDays),
        isAvailable: true,
      },
    });
    iPhonePartsSeeded++;
  }
  console.log(`   ✅ ${iPhonePartsSeeded} iPhone parts seeded (${iPhoneSkipped} skipped)`);

  // ── 9. Final Summary ──
  const totalBrands     = await prisma.brand.count();
  const totalModels     = await prisma.model.count();
  const totalCategories = await prisma.repairCategory.count();
  const totalParts      = await prisma.repairPart.count();
  const totalTechs      = await prisma.technician.count();

  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('✅ SEED COMPLETE — Door2Fix Mobile Database');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`   Brands:          ${totalBrands}`);
  console.log(`   Models:          ${totalModels}`);
  console.log(`   Repair Categories: ${totalCategories}`);
  console.log(`   Repair Parts:    ${totalParts}`);
  console.log(`     └─ Android:    ${androidPartsSeeded}`);
  console.log(`     └─ iPhone:     ${iPhonePartsSeeded}`);
  console.log(`   Technicians:     ${totalTechs}`);

  if (androidAnomalies.length > 0 || iPhoneAnomalies.length > 0) {
    console.log('\n⚠️  DATA ANOMALIES DETECTED:');
    [...androidAnomalies, ...iPhoneAnomalies].forEach(a => console.log(`   • ${a}`));
  }

  console.log('\n💡 Business Constants (hardcoded, not in DB):');
  console.log('   Visit Fee:      ₹100 (always added to order total)');
  console.log('   Inspection Fee: ₹350 (only if customer declines repair)');
  console.log('   Working Hours:  10:00 AM – 7:00 PM');
  console.log('   WhatsApp:       7436020661');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

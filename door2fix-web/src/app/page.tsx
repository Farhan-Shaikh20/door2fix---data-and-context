"use client";

import { useState } from "react";
import Link from "next/link";

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────

const BRANDS = [
  "Apple", "Samsung", "Xiaomi", "Oppo", "Realme", "Vivo",
  "OnePlus", "Motorola", "POCO", "Infinix", "Nokia", "Google",
  "iQOO", "Honor", "Nothing", "Asus",
];

const CATEGORIES = [
  { icon: "📱", label: "Display Repair" },
  { icon: "🔋", label: "Battery Replacement" },
  { icon: "⚡", label: "Charging Issues" },
  { icon: "📷", label: "Camera Repair" },
  { icon: "🔲", label: "Back Glass" },
  { icon: "🔊", label: "Speaker & Mic" },
];

const STATS = [
  { value: "5000+", label: "Repairs Done", icon: "🔧" },
  { value: "30-Min", label: "Average*", icon: "⏱️" },
  { value: "100%", label: "Data Safe", icon: "🔒" },
  { value: "No Fix", label: "No Fee*", icon: "✅" },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Book Online",
    desc: "Select your phone model, issue, and preferred time slot. Takes less than 2 minutes.",
    icon: "📲",
  },
  {
    step: "02",
    title: "Technician Arrives",
    desc: "Our expert reaches your doorstep within 30-45 minutes with all required parts.",
    icon: "🚀",
  },
  {
    step: "03",
    title: "Pay After Repair",
    desc: "We repair your phone in front of you. Pay only after you're satisfied. Cash, UPI, or QR.",
    icon: "💳",
  },
];

const WHY_CHOOSE = [
  {
    icon: "💰",
    title: "Transparent Pricing",
    desc: "3 quality tiers — Premium, AMOLED, Incell. See prices upfront. No hidden charges.",
  },
  {
    icon: "🔒",
    title: "100% Data Safety",
    desc: "We repair your phone right in front of you at your home. Your data never leaves your sight.",
  },
  {
    icon: "✅",
    title: "No Fix, No Fee*",
    desc: "If we can't fix it, you don't pay for the repair. *Visit charge of ₹100 applies.",
  },
  {
    icon: "🛠️",
    title: "Genuine Expertise",
    desc: "Trained technicians with hands-on experience across all major phone brands and models.",
  },
  {
    icon: "⚡",
    title: "Same-Day Service",
    desc: "Most repairs completed same day. Screen and battery replacements done on the spot.",
  },
  {
    icon: "📱",
    title: "Easy Payment",
    desc: "Pay after the repair is complete. Accept Cash, UPI, QR codes — whatever works for you.",
  },
];

// ✅ Verified prices from Door2Fix Knowledge Base v2 (1 Nov 2026)
// Source: price_list_KBv2.csv — DO NOT change without owner approval
const SAMPLE_PRICING = [
  {
    model: "iPhone 13",
    premium: "₹10,000",
    amoled: "₹7,700",
    incell: "₹5,000",
  },
  {
    model: "iPhone 14",
    premium: "₹11,600",
    amoled: "₹9,000",
    incell: "₹5,500",
  },
  {
    model: "iPhone 15",
    premium: "₹13,500",
    amoled: "₹9,500",
    incell: "₹5,750",
  },
];

const SERVICE_AREAS = [
  "CTM", "Ramol", "Vastral", "Odhav", "Maninagar", "Naroda",
  "Vatva", "Bopal", "Ghuma", "SG Highway", "Satellite",
  "Prahladnagar", "Vastrapur", "Bodakdev", "Navrangpura",
  "Paldi", "Gandhinagar", "Thaltej", "Ambawadi", "Memnagar",
  "Chandkheda", "Motera", "Gota", "New Ranip", "Sabarmati",
];

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    area: "Vastrapur",
    rating: 5,
    text: "My iPhone 14 screen cracked and I was worried about data safety. The technician came to my home, repaired it in 30 minutes right in front of me. Excellent service!",
    repair: "iPhone 14 Screen Replacement",
  },
  {
    name: "Rahul Patel",
    area: "Satellite",
    rating: 5,
    text: "Samsung S22 battery was draining fast. Called Door2Fix and within an hour the technician was at my door with the part. Saved me a trip to the service centre.",
    repair: "Samsung S22 Battery Replacement",
  },
  {
    name: "Anjali Mehta",
    area: "Bopal",
    rating: 5,
    text: "Charging port was not working on my Redmi Note 12. Quick fix at home, paid after repair. Very honest pricing — no surprises. Will recommend to everyone!",
    repair: "Redmi Note 12 Charging Repair",
  },
  {
    name: "Kiran Desai",
    area: "Navrangpura",
    rating: 5,
    text: "Great experience! Camera was blurry on my OnePlus 11. Technician was professional, explained everything, and fixed it on the spot. Transparent pricing is the best part.",
    repair: "OnePlus 11 Camera Repair",
  },
];

const FAQS = [
  {
    q: "What is the visit charge?",
    a: "We charge ₹100 as a visit fee for locations within approximately 5 km from our base in CTM, Ahmedabad. This is added to your total.",
  },
  {
    q: "What if you can't fix my phone?",
    a: "If we're unable to repair your device, you don't pay for the repair. However, if our technician has already inspected your phone and you decide not to proceed, an inspection charge of ₹350 applies. If we do repair it, the ₹350 inspection fee is waived — you only pay the repair price + ₹100 visit charge.",
  },
  {
    q: "Are the parts original/genuine?",
    a: "We offer 3 quality tiers: (1) Premium — best quality aftermarket display (1 month warranty), (2) Local AMOLED — good quality AMOLED (no warranty), (3) Local Incell — budget option (no warranty). We never misrepresent parts as manufacturer-original. For batteries, we offer Door2Fix Battery (6 months warranty) and Local Battery (3 months warranty).",
  },
  {
    q: "How long does a repair take?",
    a: "Most standard repairs like screen replacements and battery replacements are completed in 30 minutes at your doorstep. More complex repairs may take longer. Our technician will give you an accurate estimate on arrival.",
  },
  {
    q: "Which areas do you serve in Ahmedabad?",
    a: "We serve all major areas including CTM, Maninagar, Vastral, Bopal, Satellite, Vastrapur, Navrangpura, SG Highway, Prahladnagar, and many more. We also cover Gandhinagar. Contact us on WhatsApp to confirm coverage for your area.",
  },
  {
    q: "What are your working hours?",
    a: "We operate Monday to Saturday, 10:00 AM to 7:00 PM. We are closed on Sundays.",
  },
  {
    q: "How do I pay?",
    a: "Payment is collected only AFTER the repair is successfully completed and you are satisfied. We accept Cash, UPI, QR code, and online transfers. No advance payment required.",
  },
  {
    q: "Which phone brands do you repair?",
    a: "We repair all major brands including Apple (iPhone), Samsung, Xiaomi, Oppo, Realme, Vivo, OnePlus, Motorola, POCO, Infinix, Nokia, Google Pixel, iQOO, Honor, Nothing, and Asus.",
  },
];

// ─────────────────────────────────────────────
// SUB-COMPONENTS
// ─────────────────────────────────────────────

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 hover:bg-brand-ice-blue transition-colors"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-semibold text-brand-navy text-sm md:text-base">{q}</span>
        <span
          className={`text-brand-orange text-xl font-bold flex-shrink-0 transition-transform duration-200 ${open ? "rotate-45" : ""}`}
        >
          +
        </span>
      </button>
      {open && (
        <div className="px-6 pb-5 pt-1 text-gray-600 text-sm md:text-base leading-relaxed bg-white">
          {a}
        </div>
      )}
    </div>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < rating ? "text-yellow-400" : "text-gray-200"}>
          ★
        </span>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────

export default function HomePage() {
  const [brandSearch, setBrandSearch] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredBrands = BRANDS.filter((b) =>
    b.toLowerCase().includes(brandSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white font-sans">

      {/* ════════════════════════════════════════
          SECTION 1: NAVBAR
      ════════════════════════════════════════ */}
      <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1">
            <span className="text-xl md:text-2xl font-heading font-black text-brand-navy tracking-tight">
              DOOR<span className="text-brand-orange">2</span>FIX
              <span className="hidden sm:inline"> MOBILE</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="#services" className="text-gray-600 hover:text-brand-orange transition-colors">
              Services
            </Link>
            <Link href="#brands" className="text-gray-600 hover:text-brand-orange transition-colors">
              Brands
            </Link>
            <Link href="#pricing" className="text-gray-600 hover:text-brand-orange transition-colors">
              Pricing
            </Link>
            <Link href="#areas" className="text-gray-600 hover:text-brand-orange transition-colors">
              Areas
            </Link>
            <a
              href="tel:7436020661"
              className="text-brand-navy font-semibold hover:text-brand-orange transition-colors"
            >
              📞 7436020661
            </a>
            <a
              href="#book"
              className="bg-brand-orange text-white px-5 py-2 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
            >
              Book Repair
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-brand-navy hover:bg-brand-ice-blue transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="text-xl">{mobileMenuOpen ? "✕" : "☰"}</span>
          </button>
        </nav>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-3 text-sm font-medium">
            <Link href="#services" className="text-gray-600 hover:text-brand-orange py-2" onClick={() => setMobileMenuOpen(false)}>Services</Link>
            <Link href="#brands" className="text-gray-600 hover:text-brand-orange py-2" onClick={() => setMobileMenuOpen(false)}>Brands</Link>
            <Link href="#pricing" className="text-gray-600 hover:text-brand-orange py-2" onClick={() => setMobileMenuOpen(false)}>Pricing</Link>
            <Link href="#areas" className="text-gray-600 hover:text-brand-orange py-2" onClick={() => setMobileMenuOpen(false)}>Areas</Link>
            <a href="tel:7436020661" className="text-brand-navy font-semibold py-2">📞 7436020661</a>
            <a
              href="#book"
              className="bg-brand-orange text-white px-5 py-2.5 rounded-lg font-semibold text-center hover:bg-orange-600 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Book Repair
            </a>
          </div>
        )}
      </header>

      {/* ════════════════════════════════════════
          SECTION 2: HERO
      ════════════════════════════════════════ */}
      <section className="bg-gradient-to-br from-brand-navy via-blue-950 to-brand-navy-light text-white py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          {/* Left: Text */}
          <div className="animate-fade-in">
            <div className="inline-block bg-brand-orange/20 text-brand-orange text-sm font-semibold px-3 py-1 rounded-full mb-4 border border-brand-orange/30">
              🔧 Doorstep Repair · Ahmedabad
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-black leading-tight mb-4">
              Your Phone,
              <br />
              <span className="text-brand-orange">Our Priority.</span>
            </h1>
            <p className="text-blue-100 text-lg md:text-xl mb-8 max-w-lg">
              Professional mobile repair at your doorstep in Ahmedabad. Expert technicians arrive in 30-45 minutes. Pay only after the repair is done.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#book"
                className="bg-brand-orange text-white px-7 py-3.5 rounded-xl font-bold text-lg hover:bg-orange-500 transition-all hover:scale-105 text-center shadow-lg shadow-orange-900/40"
              >
                Book a Repair →
              </a>
              <a
                href="https://wa.me/917436020661"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-white/40 text-white px-7 py-3.5 rounded-xl font-bold text-lg hover:bg-white/10 transition-all text-center backdrop-blur-sm"
              >
                💬 WhatsApp Us
              </a>
            </div>
            <p className="mt-4 text-blue-200 text-sm">
              Mon–Sat · 10:00 AM – 7:00 PM · ₹100 visit charge · Ahmedabad
            </p>
          </div>

          {/* Right: Trust card */}
          <div className="relative flex justify-center">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 w-full max-w-sm shadow-2xl">
              {/* Phone icon */}
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-brand-orange/20 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-brand-orange/30">
                  <span className="text-4xl">📱</span>
                </div>
                <p className="text-white font-heading font-bold text-xl">Doorstep Repair</p>
                <p className="text-blue-200 text-sm">We come to you</p>
              </div>

              {/* Trust badges */}
              <div className="space-y-3">
                {[
                  { icon: "🏠", text: "Doorstep Service" },
                  { icon: "👨‍🔧", text: "Expert Technicians" },
                  { icon: "⏱️", text: "30-Min Service*" },
                  { icon: "🔒", text: "100% Data Safety" },
                  { icon: "✅", text: "No Fix, No Fee*" },
                ].map(({ icon, text }) => (
                  <div
                    key={text}
                    className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-2.5 border border-white/10"
                  >
                    <span className="text-lg">{icon}</span>
                    <span className="text-white font-semibold text-sm">{text}</span>
                    <span className="ml-auto text-green-400 font-bold">✓</span>
                  </div>
                ))}
              </div>

              {/* CTA in card */}
              <a
                href="tel:7436020661"
                className="mt-6 flex items-center justify-center gap-2 bg-brand-orange text-white rounded-xl py-3 font-bold hover:bg-orange-500 transition-colors"
              >
                <span>📞</span>
                <span>7436020661</span>
              </a>
              <p className="text-center text-blue-300 text-xs mt-2">*For standard screen &amp; battery repairs</p>
            </div>
          </div>
        </div>

        {/* Category icon strip */}
        <div id="services" className="max-w-7xl mx-auto mt-14">
          <p className="text-center text-blue-200 text-sm font-semibold mb-5 uppercase tracking-widest">
            What We Fix
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {CATEGORIES.map(({ icon, label }) => (
              <div
                key={label}
                className="bg-white/10 hover:bg-white/20 border border-white/15 rounded-2xl p-4 text-center cursor-pointer transition-all hover:scale-105 hover:border-brand-orange/50"
              >
                <div className="text-3xl mb-2">{icon}</div>
                <p className="text-white text-xs font-semibold leading-tight">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          SECTION 3: TRUST INDICATORS
      ════════════════════════════════════════ */}
      <section className="py-14 bg-brand-ice-blue px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map(({ value, label, icon }) => (
              <div
                key={label}
                className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="text-3xl mb-2">{icon}</div>
                <div className="text-3xl md:text-4xl font-heading font-black text-brand-orange mb-1">
                  {value}
                </div>
                <div className="text-brand-navy font-semibold text-sm">{label}</div>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-400 text-xs mt-4">
            *For standard screen &amp; battery repairs. Results may vary.
          </p>
        </div>
      </section>

      {/* ════════════════════════════════════════
          SECTION 4: BRANDS
      ════════════════════════════════════════ */}
      <section id="brands" className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-heading font-black text-brand-navy mb-3">
              All Major Brands Repaired
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              We service 16 leading brands. Can't find yours? Contact us on WhatsApp.
            </p>
          </div>

          {/* Search */}
          <div className="max-w-sm mx-auto mb-8">
            <input
              type="text"
              placeholder="🔍 Search brand..."
              value={brandSearch}
              onChange={(e) => setBrandSearch(e.target.value)}
              className="w-full border-2 border-gray-200 focus:border-brand-orange rounded-xl px-4 py-3 text-sm outline-none transition-colors"
            />
          </div>

          {/* Brand grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-3">
            {filteredBrands.map((brand) => (
              <div
                key={brand}
                className="bg-brand-ice-blue hover:bg-brand-orange/10 border-2 border-transparent hover:border-brand-orange rounded-2xl p-4 text-center cursor-pointer transition-all hover:scale-105 group"
              >
                <div className="text-2xl mb-1 group-hover:scale-110 transition-transform">
                  {brand === "Apple" ? "🍎" :
                    brand === "Samsung" ? "📲" :
                    brand === "Google" ? "🔍" :
                    brand === "Nokia" ? "📡" :
                    brand === "Nothing" ? "⭕" : "📱"}
                </div>
                <p className="text-brand-navy font-semibold text-xs">{brand}</p>
              </div>
            ))}
          </div>

          {filteredBrands.length === 0 && (
            <p className="text-center text-gray-400 py-8">
              No brand found. <a href="https://wa.me/917436020661" className="text-brand-orange hover:underline">Ask us on WhatsApp →</a>
            </p>
          )}
        </div>
      </section>

      {/* ════════════════════════════════════════
          SECTION 5: HOW IT WORKS
      ════════════════════════════════════════ */}
      <section className="py-16 bg-brand-navy px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-black text-white mb-3">
              How Door2Fix Works
            </h2>
            <p className="text-blue-200 max-w-lg mx-auto">
              Getting your phone repaired has never been easier. 3 simple steps.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map(({ step, title, desc, icon }, i) => (
              <div key={step} className="relative text-center">
                {/* Connector line */}
                {i < HOW_IT_WORKS.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] right-[-40%] h-0.5 bg-brand-orange/40 z-0" />
                )}
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-brand-orange/20 border-2 border-brand-orange/50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">{icon}</span>
                  </div>
                  <div className="text-brand-orange font-heading font-black text-4xl mb-2 opacity-30">
                    {step}
                  </div>
                  <h3 className="text-white font-heading font-bold text-xl mb-2">{title}</h3>
                  <p className="text-blue-200 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <a
              href="#book"
              className="inline-block bg-brand-orange text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-500 transition-all hover:scale-105 shadow-lg shadow-orange-900/40"
            >
              Book My Doorstep Repair →
            </a>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          SECTION 6: WHY CHOOSE
      ════════════════════════════════════════ */}
      <section className="py-16 bg-white px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-black text-brand-navy mb-3">
              Why Choose Door2Fix?
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              We've built our service around trust, transparency, and your convenience.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="bg-brand-ice-blue rounded-2xl p-6 hover:shadow-md transition-all hover:-translate-y-1 border border-gray-100 group"
              >
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                  <span className="text-2xl">{icon}</span>
                </div>
                <h3 className="font-heading font-bold text-brand-navy text-lg mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          SECTION 7: PRICING
      ════════════════════════════════════════ */}
      <section id="pricing" className="py-16 bg-brand-ice-blue px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-heading font-black text-brand-navy mb-3">
              Transparent Pricing — No Surprises
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Sample iPhone screen replacement prices (3 quality tiers). Get exact prices for your model via WhatsApp or the booking form.
            </p>
          </div>

          {/* Quality tier legend */}
          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            {[
              { tier: "Premium", color: "bg-green-50 border-green-200 text-green-700", badge: "RECOMMENDED", desc: "Best aftermarket quality · 1 month warranty" },
              { tier: "Local AMOLED", color: "bg-blue-50 border-blue-200 text-blue-700", badge: "", desc: "Good quality AMOLED display · No warranty" },
              { tier: "Local Incell", color: "bg-gray-50 border-gray-200 text-gray-700", badge: "BUDGET", desc: "Budget option · No warranty" },
            ].map(({ tier, color, badge, desc }) => (
              <div key={tier} className={`rounded-xl p-4 border-2 ${color}`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-sm">{tier}</span>
                  {badge && <span className="text-xs bg-current/10 px-2 py-0.5 rounded-full font-semibold opacity-80">{badge}</span>}
                </div>
                <p className="text-xs opacity-70">{desc}</p>
              </div>
            ))}
          </div>

          {/* Pricing table */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
            <div className="grid grid-cols-4 bg-brand-navy text-white text-sm font-semibold">
              <div className="p-4">Model</div>
              <div className="p-4 text-center">Premium</div>
              <div className="p-4 text-center">Local AMOLED</div>
              <div className="p-4 text-center">Local Incell</div>
            </div>
            {SAMPLE_PRICING.map(({ model, premium, amoled, incell }, idx) => (
              <div
                key={model}
                className={`grid grid-cols-4 text-sm ${idx % 2 === 0 ? "bg-white" : "bg-brand-ice-blue"}`}
              >
                <div className="p-4 font-semibold text-brand-navy">{model}</div>
                <div className="p-4 text-center font-bold text-green-600">{premium}</div>
                <div className="p-4 text-center font-bold text-blue-600">{amoled}</div>
                <div className="p-4 text-center font-bold text-gray-500">{incell}</div>
              </div>
            ))}
            <div className="p-4 bg-brand-ice-blue text-xs text-gray-400 border-t border-gray-100">
              + ₹100 visit charge applicable · Prices are illustrative — actual prices confirmed at time of booking · Screen repair only
            </div>
          </div>

          <div className="text-center mt-6">
            <a
              href="https://wa.me/917436020661"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-600 transition-colors"
            >
              <span>💬</span>
              <span>Get Exact Price on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          SECTION 8: SERVICE AREAS
      ════════════════════════════════════════ */}
      <section id="areas" className="py-16 bg-white px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-heading font-black text-brand-navy mb-3">
              Ahmedabad Service Coverage
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              We cover all major areas in Ahmedabad and Gandhinagar. Contact us to confirm coverage in your area.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {SERVICE_AREAS.map((area) => (
              <span
                key={area}
                className="bg-brand-ice-blue text-brand-navy border border-gray-200 px-4 py-2 rounded-full text-sm font-medium hover:bg-brand-orange hover:text-white hover:border-brand-orange transition-all cursor-default"
              >
                📍 {area}
              </span>
            ))}
          </div>
          <p className="text-center text-gray-400 text-sm mt-6">
            Don't see your area?{" "}
            <a href="https://wa.me/917436020661" className="text-brand-orange hover:underline font-semibold">
              Ask on WhatsApp →
            </a>
          </p>
        </div>
      </section>

      {/* ════════════════════════════════════════
          SECTION 9: TESTIMONIALS
      ════════════════════════════════════════ */}
      <section className="py-16 bg-brand-ice-blue px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-heading font-black text-brand-navy mb-3">
              What Our Customers Say
            </h2>
            <p className="text-gray-500 max-w-lg mx-auto text-sm">
              Illustrative reviews for prototype — real customer reviews will be added before launch.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TESTIMONIALS.map(({ name, area, rating, text, repair }) => (
              <div
                key={name}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <StarRating rating={rating} />
                <p className="text-gray-600 text-sm leading-relaxed mt-3 mb-4">&ldquo;{text}&rdquo;</p>
                <div className="border-t border-gray-100 pt-3">
                  <p className="font-semibold text-brand-navy text-sm">{name}</p>
                  <p className="text-gray-400 text-xs">{area}, Ahmedabad</p>
                  <p className="text-brand-orange text-xs font-medium mt-1">{repair}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          SECTION 10: PRICING POLICY
      ════════════════════════════════════════ */}
      <section className="py-14 bg-white px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-brand-navy rounded-2xl p-8 text-white">
            <h2 className="text-2xl md:text-3xl font-heading font-black mb-6 text-center">
              Pricing Policy &amp; Warranty Info
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {/* Visit & Inspection */}
              <div className="bg-white/10 rounded-xl p-5 border border-white/20">
                <h3 className="font-bold text-brand-orange mb-3">Visit &amp; Inspection Charges</h3>
                <ul className="space-y-2 text-sm text-blue-100">
                  <li className="flex gap-2"><span className="text-brand-orange">•</span> <span><strong className="text-white">Visit Fee:</strong> ₹100 (within ~5 km, Ahmedabad)</span></li>
                  <li className="flex gap-2"><span className="text-brand-orange">•</span> <span><strong className="text-white">Inspection:</strong> ₹350 (if repair declined after inspection)</span></li>
                  <li className="flex gap-2"><span className="text-brand-orange">•</span> <span>Inspection fee <strong className="text-white">waived</strong> if you proceed with repair</span></li>
                  <li className="flex gap-2"><span className="text-brand-orange">•</span> <span>Pay <strong className="text-white">only after</strong> successful repair</span></li>
                </ul>
              </div>

              {/* Warranty */}
              <div className="bg-white/10 rounded-xl p-5 border border-white/20">
                <h3 className="font-bold text-brand-orange mb-3">Warranty Terms</h3>
                <ul className="space-y-2 text-sm text-blue-100">
                  <li className="flex gap-2"><span className="text-green-400">✓</span> <span><strong className="text-white">Premium Display:</strong> 1 month warranty</span></li>
                  <li className="flex gap-2"><span className="text-yellow-400">~</span> <span><strong className="text-white">Local AMOLED / Incell:</strong> No warranty</span></li>
                  <li className="flex gap-2"><span className="text-green-400">✓</span> <span><strong className="text-white">Door2Fix Battery:</strong> 6 months warranty</span></li>
                  <li className="flex gap-2"><span className="text-green-400">✓</span> <span><strong className="text-white">Local Battery:</strong> 3 months warranty</span></li>
                </ul>
              </div>

              {/* Payment */}
              <div className="bg-white/10 rounded-xl p-5 border border-white/20">
                <h3 className="font-bold text-brand-orange mb-3">Payment Methods</h3>
                <div className="flex flex-wrap gap-2">
                  {["💵 Cash", "📱 UPI", "🔲 QR Code", "🌐 Online Transfer"].map((p) => (
                    <span key={p} className="bg-white/10 text-blue-100 text-xs px-3 py-1.5 rounded-full border border-white/20">{p}</span>
                  ))}
                </div>
                <p className="text-xs text-blue-200 mt-3">Payment collected only after successful repair completion.</p>
              </div>

              {/* Hours */}
              <div className="bg-white/10 rounded-xl p-5 border border-white/20">
                <h3 className="font-bold text-brand-orange mb-3">Working Hours</h3>
                <ul className="space-y-2 text-sm text-blue-100">
                  <li className="flex gap-2"><span className="text-green-400">✓</span> <span>Monday – Saturday: 10:00 AM – 7:00 PM</span></li>
                  <li className="flex gap-2"><span className="text-red-400">✕</span> <span>Sunday: Closed</span></li>
                </ul>
                <a href="tel:7436020661" className="mt-3 inline-block text-brand-orange font-semibold hover:underline text-sm">
                  📞 7436020661
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          SECTION 11: FAQ
      ════════════════════════════════════════ */}
      <section className="py-16 bg-brand-ice-blue px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-heading font-black text-brand-navy mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-500">Everything you need to know about our service.</p>
          </div>
          <div className="space-y-3">
            {FAQS.map(({ q, a }) => (
              <FAQItem key={q} q={q} a={a} />
            ))}
          </div>
          <p className="text-center text-gray-400 text-sm mt-8">
            Still have questions?{" "}
            <a href="https://wa.me/917436020661" target="_blank" rel="noopener noreferrer" className="text-brand-orange hover:underline font-semibold">
              Chat with us on WhatsApp →
            </a>
          </p>
        </div>
      </section>

      {/* ════════════════════════════════════════
          SECTION 12: FINAL CTA + FOOTER
      ════════════════════════════════════════ */}

      {/* Final CTA */}
      <section id="book" className="py-20 bg-gradient-to-r from-brand-orange to-orange-500 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-heading font-black text-white mb-4">
            Book Your Doorstep Repair Now
          </h2>
          <p className="text-orange-100 text-lg mb-8">
            Expert technicians at your door in 30-45 minutes. Pay after repair. No fix, no fee.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:7436020661"
              className="bg-white text-brand-orange px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-all shadow-xl"
            >
              📞 Call: 7436020661
            </a>
            <a
              href="https://wa.me/917436020661"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-400 hover:scale-105 transition-all shadow-xl"
            >
              💬 WhatsApp Us
            </a>
          </div>
          <p className="text-orange-100 text-sm mt-5">
            Mon–Sat · 10:00 AM – 7:00 PM · CTM, Ahmedabad
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-navy text-white py-12 px-4">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-heading font-black mb-3">
              DOOR<span className="text-brand-orange">2</span>FIX MOBILE
            </h3>
            <p className="text-blue-200 text-sm leading-relaxed mb-4">
              Ahmedabad's trusted doorstep mobile repair service. Fast, reliable, transparent.
            </p>
            <a
              href="https://wa.me/917436020661"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-400 transition-colors"
            >
              <span>💬</span> WhatsApp
            </a>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-brand-orange mb-3">Contact</h4>
            <ul className="space-y-2 text-sm text-blue-200">
              <li>
                <a href="tel:7436020661" className="hover:text-white transition-colors">📞 7436020661</a>
              </li>
              <li>
                <a href="https://wa.me/917436020661" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  💬 WhatsApp: 7436020661
                </a>
              </li>
              <li>🕐 Mon–Sat: 10:00 AM – 7:00 PM</li>
              <li>📍 83/1 Jantanagar, Near Khoja Jammat Khana, Ramol Road, CTM, Ahmedabad 382449</li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-brand-orange mb-3">Services</h4>
            <ul className="space-y-1.5 text-sm text-blue-200">
              {["Display Repair", "Battery Replacement", "Charging Port Repair", "Camera Repair", "Back Glass Repair", "Speaker & Mic Repair"].map((s) => (
                <li key={s} className="hover:text-white transition-colors cursor-default">• {s}</li>
              ))}
            </ul>
          </div>

          {/* Brands */}
          <div>
            <h4 className="font-bold text-brand-orange mb-3">Brands We Repair</h4>
            <div className="flex flex-wrap gap-1.5">
              {BRANDS.slice(0, 12).map((b) => (
                <span key={b} className="text-xs bg-white/10 text-blue-200 px-2 py-1 rounded-md border border-white/10">{b}</span>
              ))}
              <span className="text-xs bg-brand-orange/20 text-brand-orange px-2 py-1 rounded-md border border-brand-orange/30">+4 more</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-300">
          <p>© 2024 Door2Fix Mobile. All rights reserved.</p>
          <p>Doorstep Mobile Repair · Ahmedabad, Gujarat, India</p>
        </div>
      </footer>

    </div>
  );
}

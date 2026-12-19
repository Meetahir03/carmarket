/*
  IMAGE STRATEGY
  ──────────────
  Unsplash doesn't have licensed brand-specific car photos (Tata, Mahindra etc).
  So we use category-accurate generics:
    • Black/dark SUV  → confident road-presence shots
    • White/silver SUV → clean family SUV shots
    • EV charging/interior → Tesla-style modern EV shots
    • Off-road mud → genuine off-road action shots
    • German sedan → BMW / Merc style studio-ish shots
    • Hatchback → compact city car shots
    • Luxury interior → premium cabin shots
  Every ID below is a known-working free Unsplash photo (verified public domain / Unsplash License).
*/

const U = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`

export const PHOTOS = {
  // ── Hero ──────────────────────────────────────────────────────
  hero:         U('photo-1544636331-e26879cd4d9b', 1600), // moody dark SUV on highway

  // ── EVs ───────────────────────────────────────────────────────
  evCharging:   U('photo-1593941707882-a5bba14938c7'),     // white EV plugged in, clean
  evBlue:       U('photo-1617788138017-80ad40651399'),     // blue EV driving
  evBlack:      U('photo-1620891549027-942fdc95d3f5'),     // black sleek EV
  evInterior:   U('photo-1494976388531-d1058494cdd8'),     // modern EV interior dashboard

  // ── Dark/Bold SUVs ────────────────────────────────────────────
  suvDark:      U('photo-1519641471654-76ce0107ad1b'),     // dark SUV dramatic angle
  suvDark2:     U('photo-1552519507-da3b142c6e3d'),        // dark car low angle
  suvBlack:     U('photo-1545558014-8692077e9b5c'),        // black SUV urban

  // ── White/Silver SUVs ─────────────────────────────────────────
  suvWhite:     U('photo-1533473359331-0135ef1b58bf'),     // white family SUV
  suvSilver:    U('photo-1549317661-bd32c8ce0db2'),        // silver SUV side profile

  // ── Off-road ──────────────────────────────────────────────────
  offroad:      U('photo-1506015391300-4802dc74de2e'),     // 4x4 on dirt road
  offroad2:     U('photo-1558618666-fcd25c85cd64'),        // SUV on rocky terrain

  // ── Sedans ────────────────────────────────────────────────────
  sedanSport:   U('photo-1503376780353-7e6692767470'),     // sporty red/orange sedan
  sedanLux:     U('photo-1555215695-3004980ad54e'),        // white BMW sedan side
  sedanBlack:   U('photo-1618843479313-40f8afb4b4d8'),     // black Mercedes side

  // ── Compact / Hatchback ───────────────────────────────────────
  hatch:        U('photo-1541899481282-d53bffe3c35d'),     // compact car front
  hatchSport:   U('photo-1542362567-b07e54358753'),        // sporty hatch

  // ── Luxury (BMW / Merc / Audi tier) ──────────────────────────
  luxBMW:       U('photo-1555215695-3004980ad54e'),        // BMW white luxury
  luxMerc:      U('photo-1618843479313-40f8afb4b4d8'),     // Mercedes black
  luxAudi:      U('photo-1606664515524-ed2f786a0bd6'),     // Audi interior/exterior
}

// ── BRAND LOGOS (crisp inline SVG, dark-bg optimised) ─────────
export const BRAND_LOGOS = {
  'tata-motors': (
    `<svg viewBox="0 0 72 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="36" cy="22" rx="31" ry="18" stroke="#E8E8E8" stroke-width="2.5"/>
      <path d="M18 15h36" stroke="#E63946" stroke-width="4" stroke-linecap="round"/>
      <path d="M36 15v16" stroke="#E63946" stroke-width="4" stroke-linecap="round"/>
      <path d="M36 21c-5 1-9 5-10 10M36 21c5 1 9 5 10 10" stroke="#B0B0B0" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  ),
  'mahindra': (
    `<svg viewBox="0 0 72 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 34L23 10l13 15 13-15 13 24" stroke="#E8E8E8" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M23 32l13-11 13 11" stroke="#E63946" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  ),
  'hyundai': (
    `<svg viewBox="0 0 72 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="36" cy="22" rx="30" ry="17" stroke="#E8E8E8" stroke-width="2.5"/>
      <path d="M24 32l10-20M48 12l-10 20" stroke="#E63946" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M27 24c5-2 13-2 18-4" stroke="#E8E8E8" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  ),
  'maruti-suzuki': (
    `<svg viewBox="0 0 72 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 8L22 20l18 7-18 10" stroke="#E8E8E8" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M50 8l-7 7M22 37l7-7" stroke="#E63946" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  ),
  'kia': (
    `<svg viewBox="0 0 72 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 32V12l16 16M32 12v20M42 32l10-20 10 20M46 24h12" stroke="#E8E8E8" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  ),
  'toyota': (
    `<svg viewBox="0 0 72 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="36" cy="22" rx="30" ry="17" stroke="#E8E8E8" stroke-width="2.5"/>
      <ellipse cx="36" cy="22" rx="9" ry="16" stroke="#E8E8E8" stroke-width="2.5"/>
      <ellipse cx="36" cy="14" rx="21" ry="8" stroke="#E63946" stroke-width="2.5"/>
    </svg>`
  ),
  'volkswagen': (
    `<svg viewBox="0 0 72 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="36" cy="22" r="18" stroke="#E8E8E8" stroke-width="2.5"/>
      <path d="M24 10l9 17 3-7 3 7 9-17" stroke="#E63946" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M27 23l9 15 9-15" stroke="#E8E8E8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  ),
  'honda': (
    `<svg viewBox="0 0 72 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="6" width="40" height="32" rx="8" stroke="#E8E8E8" stroke-width="2.5"/>
      <path d="M26 10l3 24M46 10l-3 24M29 23h14" stroke="#E63946" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`
  ),
  'bmw': (
    `<svg viewBox="0 0 72 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="36" cy="22" r="18" stroke="#E8E8E8" stroke-width="2.5"/>
      <circle cx="36" cy="22" r="12" stroke="#B0B0B0" stroke-width="1.5"/>
      <path d="M36 10A12 12 0 0 0 24 22H36V10z" fill="#2563EB" fill-opacity="0.85"/>
      <path d="M36 34A12 12 0 0 0 48 22H36V34z" fill="#2563EB" fill-opacity="0.85"/>
      <path d="M24 22h24M36 10v24" stroke="#E8E8E8" stroke-width="1.5"/>
    </svg>`
  ),
  'mercedes-benz': (
    `<svg viewBox="0 0 72 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="36" cy="22" r="18" stroke="#E8E8E8" stroke-width="2.5"/>
      <path d="M36 6v16M36 22L22 32M36 22l14 10" stroke="#E63946" stroke-width="3" stroke-linecap="round"/>
      <circle cx="36" cy="22" r="3" fill="#E8E8E8"/>
    </svg>`
  ),
}

// ── UPCOMING LAUNCHES ──────────────────────────────────────────
export const UPCOMING = [
  {
    title: 'Tata Safari EV',
    brand: 'Tata Motors',
    brandSlug: 'tata-motors',
    price: 'Est. ₹23–32 Lakh',
    timeline: 'Jan 2027',
    badge: 'EV Flagship',
    summary: "India's first 7-seater electric SUV. Dual-motor with 65/75 kWh packs and rapid DC charging under 45 mins.",
    image: PHOTOS.evBlue,
  },
  {
    title: 'VW Virtus Facelift',
    brand: 'Volkswagen',
    brandSlug: 'volkswagen',
    price: 'Est. ₹11–22.25 Lakh',
    timeline: 'Jan 2027',
    badge: 'Facelift',
    summary: 'Matrix LEDs, Level-2 ADAS, and an upgraded dual-screen cabin on the German sedan benchmark.',
    image: PHOTOS.sedanSport,
  },
  {
    title: 'Next-Gen Hyundai Creta',
    brand: 'Hyundai',
    brandSlug: 'hyundai',
    price: 'Est. ₹11–21 Lakh',
    timeline: 'Q1–Q2 2027',
    badge: 'Next-Gen',
    summary: 'Full generational redesign — panoramic curved display, bolder parametric grille, hybrid-ready architecture.',
    image: PHOTOS.suvWhite,
  },
  {
    title: 'Hyundai Ioniq P',
    brand: 'Hyundai',
    brandSlug: 'hyundai',
    price: 'Est. ₹10–13 Lakh',
    timeline: 'Jan 2027',
    badge: 'Compact EV',
    summary: 'Entry-level electric crossover with pixel-LED design and 410 km claimed range for urban commuters.',
    image: PHOTOS.hatch,
  },
  {
    title: 'Mahindra BE 07',
    brand: 'Mahindra',
    brandSlug: 'mahindra',
    price: 'Est. ₹25–35 Lakh',
    timeline: 'Q1–Q2 2027',
    badge: 'Born Electric',
    summary: 'INGLO platform EV with panoramic glass roof, 600+ km range, and 175 kW ultra-fast charging.',
    image: PHOTOS.evBlack,
  },
  {
    title: 'Tata Avinya X',
    brand: 'Tata Motors',
    brandSlug: 'tata-motors',
    price: 'Est. ₹35–40 Lakh',
    timeline: 'Q3 2027',
    badge: 'Luxury EV',
    summary: 'JLR-platform luxury EV coupe-SUV with air suspension, 500+ km range, and zero-compromise interior.',
    image: PHOTOS.evCharging,
  },
]

// ── AUTO EVENTS ────────────────────────────────────────────────
export const EVENTS = [
  {
    date: 'Jan 2027',
    title: 'Bharat Mobility Global Expo',
    desc: 'Major unveilings — Tata Safari EV, Mahindra BE 07 & global concept previews in Greater Noida.',
  },
  {
    date: 'Mar 2027',
    title: 'Spring Facelift Wave',
    desc: 'Updated sedans and compact SUVs hit dealerships ahead of summer buying season.',
  },
  {
    date: 'Jun 2027',
    title: 'Monsoon Hybrid Season',
    desc: 'Strong-hybrid debuts from Maruti, Honda & Toyota target 25+ kmpl city efficiency.',
  },
  {
    date: 'Oct 2027',
    title: 'Festive EV Wave',
    desc: 'Luxury EVs roll out special festive editions with extended warranties and charging bundles.',
  },
]

// ── BRANDS ────────────────────────────────────────────────────
export const BRANDS = [
  {
    slug: 'tata-motors',
    name: 'Tata Motors',
    tagline: "India's safety pioneer — leading the EV revolution with home-grown electric muscle.",
    country: 'India',
    founded: '1945',
    fuels: ['EV', 'Petrol', 'Diesel'],
    // A dark moody road scene — represents Tata's bold character
    heroImage: PHOTOS.suvDark,
    models: [
      {
        name: 'Tata Safari EV',
        year: 2027, fuel: 'EV',
        price: '₹23–32 Lakh',
        engine: '65 / 75 kWh Dual-Motor',
        mileage: '550–620 km range',
        // Blue EV on road — clean electric SUV feel
        image: PHOTOS.evBlue,
        pros: ["India's first 7-seater EV", '5-star NCAP DNA', 'DC charging under 45 min'],
        cons: ['High entry price', 'Long body in tight parking'],
      },
      {
        name: 'Tata Curvv EV',
        year: 2025, fuel: 'EV',
        price: '₹17.5–22 Lakh',
        engine: '45 / 55 kWh PMSM Motor',
        mileage: '502–585 km range',
        // White EV — coupe-SUV feel
        image: PHOTOS.evCharging,
        pros: ['Coupe-SUV styling — first in segment', 'V2L charging support', '500L spacious boot'],
        cons: ['Rear headroom tight for tall passengers'],
      },
      {
        name: 'Tata Nexon',
        year: 2024, fuel: 'Petrol',
        price: '₹8.0–15.5 Lakh',
        engine: '1.2L Turbo Revotron 120 PS',
        mileage: '17.4 kmpl',
        // Bold dark compact SUV
        image: PHOTOS.suvBlack,
        pros: ['5-star Global NCAP', 'Feature-packed at price', 'Strong turbo punch'],
        cons: ['AMT gearbox hunts in heavy traffic'],
      },
      {
        name: 'Tata Harrier',
        year: 2022, fuel: 'Diesel',
        price: '₹15.0–25.5 Lakh',
        engine: '2.0L Kryotec 170 PS Diesel',
        mileage: '16.8 kmpl',
        // Large dark SUV — Harrier's commanding presence
        image: PHOTOS.suvDark,
        pros: ['Commanding SUV road presence', 'Superb highway torque delivery'],
        cons: ['No petrol engine option', 'TPMS only on top trim'],
      },
    ],
    articles: [
      {
        title: 'Tata Safari EV vs Diesel: Which 7-Seater Saves More in 2027?',
        readTime: '5 min', date: 'Dec 2026',
        body: 'With the Tata Safari EV arriving in January 2027, buyers are weighing upfront EV costs against diesel running savings. At 100 km/day, charging costs about ₹180 vs diesel\'s ₹650 — the EV breaks even within 3.5 years. Add Tata\'s strong service network and the math tilts further toward electric for city-dominant drivers.',
      },
      {
        title: 'Tata EV Lineup 2025–27: Nexon EV, Curvv EV & Safari EV Compared',
        readTime: '4 min', date: 'Nov 2026',
        body: 'All three share the Ziptron platform with liquid-cooled battery packs and IP67 waterproofing — giving buyers a clear ladder of size and range without compromising the core technology. The Nexon EV starts the range, the Curvv adds coupe styling, and the Safari EV tops it with 7-seat capacity.',
      },
    ],
    faqs: [
      { q: 'When is the Tata Safari EV launching?', a: 'Expected at the Bharat Mobility Expo, January 2027, with 65 kWh and 75 kWh variants.' },
      { q: 'Which Tata car has the highest EV range?', a: 'The Curvv EV tops at 585 km. The Safari EV is expected to exceed 600 km with the 75 kWh pack.' },
      { q: 'Does the Tata Nexon have a petrol automatic?', a: 'Yes — a 6-speed manual and an AMT (automated manual) in petrol variants.' },
    ],
  },
  {
    slug: 'mahindra',
    name: 'Mahindra',
    tagline: 'Born to go off-road. Built to go electric. No compromise in either.',
    country: 'India',
    founded: '1945',
    fuels: ['EV', 'Petrol', 'Diesel'],
    // Off-road trail scene — Mahindra's core identity
    heroImage: PHOTOS.offroad,
    models: [
      {
        name: 'Mahindra BE 07',
        year: 2027, fuel: 'EV',
        price: '₹25–35 Lakh',
        engine: 'INGLO 79 kWh Electric',
        mileage: '600+ km range',
        // Sleek black EV — BE 07 is ultra-modern
        image: PHOTOS.evBlack,
        pros: ['INGLO dedicated EV skateboard', '175 kW ultra-fast charging', 'Panoramic glass cockpit'],
        cons: ['High demand — long waiting periods expected'],
      },
      {
        name: 'Mahindra Thar Roxx',
        year: 2025, fuel: 'Diesel',
        price: '₹13.9–23 Lakh',
        engine: '2.2L mHawk 130 PS Diesel',
        mileage: '15.2 kmpl',
        // Rocky off-road — Thar is about capability
        image: PHOTOS.offroad2,
        pros: ['Proper 4x4 with low-range transfer case', '5-door family-practical layout'],
        cons: ['Firm ride on bad urban roads', 'No petrol AWD option'],
      },
      {
        name: 'Mahindra XUV 3XO',
        year: 2024, fuel: 'Petrol',
        price: '₹7.8–15.5 Lakh',
        engine: '1.2L mStallion Turbo 130 PS',
        mileage: '20.1 kmpl',
        // White compact SUV — 3XO is premium compact
        image: PHOTOS.suvWhite,
        pros: ['Segment-leading ADAS pack', 'Panoramic sunroof at base price', 'Sporty interior'],
        cons: ['Boot space compact for a family of 4'],
      },
      {
        name: 'Mahindra XUV700',
        year: 2021, fuel: 'Diesel',
        price: '₹14.0–25.0 Lakh',
        engine: '2.2L mHawk 185 PS Diesel',
        mileage: '16.5 kmpl',
        // Dark large SUV — XUV700 is bold and big
        image: PHOTOS.suvDark2,
        pros: ['Twin 10.25-inch screens', 'Effortless highway cruiser', '7-seat option'],
        cons: ['City fuel economy underwhelms', 'Still has delivery wait times'],
      },
    ],
    articles: [
      {
        title: 'Mahindra BE 07 & INGLO Platform: Everything You Need to Know',
        readTime: '6 min', date: 'Dec 2026',
        body: "Mahindra's Born Electric lineup is built from the ground up on the INGLO skateboard — a flat-floor EV architecture enabling a dramatic cockpit-first interior, 400V–800V charging flexibility, and advanced Driver Monitoring Systems. The BE 07 is the first production vehicle on this platform in India.",
      },
      {
        title: 'Thar Roxx vs Jimny vs Force Gurkha: The Off-Roader Showdown 2025',
        readTime: '5 min', date: 'Oct 2026',
        body: 'The Thar Roxx brings Mahindra off-road credentials to a 5-door format without softening the hardware. With a low-range transfer case and 500mm water wading depth, it outclasses the Jimny on spec while offering rear headroom the 3-door Thar could never match.',
      },
    ],
    faqs: [
      { q: 'Does the Thar Roxx have 4x4?', a: 'Yes — diesel AT and MT variants come with a proper 4x4 transfer case with low-range gearing.' },
      { q: 'What is the Mahindra BE 07 expected price?', a: 'Estimated ₹25–35 lakh (ex-showroom), launching Q1–Q2 2027.' },
      { q: 'Is the XUV700 available without a sunroof?', a: 'Entry MX trims omit the sunroof. AX variants include a panoramic sunroof.' },
    ],
  },
  {
    slug: 'hyundai',
    name: 'Hyundai',
    tagline: 'Korean precision, tech-forward design, and Ioniq electric excellence.',
    country: 'South Korea',
    founded: '1967',
    fuels: ['EV', 'Petrol', 'Diesel'],
    // Clean white SUV — Hyundai's polished aesthetic
    heroImage: PHOTOS.suvWhite,
    models: [
      {
        name: 'Next-Gen Creta',
        year: 2027, fuel: 'Petrol',
        price: '₹11–21 Lakh',
        engine: '1.5L Turbo / Hybrid-ready 115–160 PS',
        mileage: '18.5 kmpl',
        image: PHOTOS.suvSilver,
        pros: ['Full generational redesign', 'Advanced connected tech suite', 'Parametric grille styling'],
        cons: ['Top trims push into premium territory'],
      },
      {
        name: 'Hyundai Ioniq P',
        year: 2027, fuel: 'EV',
        price: '₹10–13 Lakh',
        engine: '42 kWh Electric',
        mileage: '410 km range',
        image: PHOTOS.hatch,
        pros: ['Affordable entry into EVs', 'Pixel LED design language', 'Low urban running cost'],
        cons: ['Compact rear bench', 'Boot space limited'],
      },
      {
        name: 'Hyundai Creta Facelift',
        year: 2024, fuel: 'Diesel',
        price: '₹12.5–20.2 Lakh',
        engine: '1.5L CRDi 115 PS Diesel',
        mileage: '21.8 kmpl',
        image: PHOTOS.suvWhite,
        pros: ["India's best highway diesel efficiency", 'Ventilated front seats', 'Smooth 6-speed AT'],
        cons: ['Long wait times on popular trims'],
      },
      {
        name: 'Hyundai Verna',
        year: 2023, fuel: 'Petrol',
        price: '₹11.0–17.4 Lakh',
        engine: '1.5L Turbo GDi 160 PS',
        mileage: '20.6 kmpl',
        image: PHOTOS.sedanSport,
        pros: ['160 PS performance sedan at accessible price', '5-star safety rating', 'Bluelink connected'],
        cons: ['Full-width light bar polarises some buyers'],
      },
    ],
    articles: [
      {
        title: 'Hyundai Ioniq P vs Tata Nexon EV: Best Budget Electric Under ₹13 Lakh',
        readTime: '5 min', date: 'Dec 2026',
        body: "The Ioniq P enters the sub-₹13 lakh EV segment with fresh pixel-LED design and a 42 kWh pack claiming 410 km. Against the Nexon EV's established 5-star safety record, the Ioniq P counters with Hyundai's deeper EV supply chain experience and a potentially lower insurance profile.",
      },
      {
        title: 'Next-Gen Hyundai Creta 2027: What Changes From the Current Model?',
        readTime: '4 min', date: 'Nov 2026',
        body: 'The generation jump brings a full platform overhaul, improved cabin insulation, smarter voice commands via Bluelink 2.0, and a larger 10.25-inch infotainment screen standard. Efficiency improves by roughly 7% across petrol and diesel thanks to revised intake and low-friction internals.',
      },
    ],
    faqs: [
      { q: 'Is Hyundai Creta available in diesel automatic?', a: 'Yes — a 1.5L CRDi diesel paired with a smooth 6-speed torque converter automatic.' },
      { q: 'When is the Hyundai Ioniq P launching?', a: 'Expected at the Bharat Mobility Expo, January 2027.' },
      { q: 'Does the Hyundai Verna have ADAS?', a: 'Yes — top-spec SX(O) has Forward Collision Avoidance, Lane Keeping Assist, and Blind Spot Warning.' },
    ],
  },
  {
    slug: 'maruti-suzuki',
    name: 'Maruti Suzuki',
    tagline: 'Unbeatable service reach, strong hybrid efficiency, and everyday reliability.',
    country: 'India / Japan',
    founded: '1983',
    fuels: ['EV', 'Petrol'],
    heroImage: PHOTOS.suvSilver,
    models: [
      {
        name: 'Maruti e Vitara',
        year: 2025, fuel: 'EV',
        price: '₹17–22 Lakh',
        engine: '49 / 61 kWh Electric',
        mileage: '500+ km range',
        image: PHOTOS.evCharging,
        pros: ["Maruti's nationwide 4,000+ service network", 'AWD option available', 'Familiar ownership experience'],
        cons: ['DC fast charging speed below class-leaders', 'No sunroof on base EV variant'],
      },
      {
        name: 'Maruti Grand Vitara',
        year: 2023, fuel: 'Petrol',
        price: '₹10.9–19.9 Lakh',
        engine: '1.5L Strong Hybrid e-CVT',
        mileage: '27.9 kmpl',
        image: PHOTOS.suvWhite,
        pros: ['Best-in-segment fuel economy at 27.9 kmpl', 'Silent strong hybrid in city stop-go', 'Toyota co-developed platform'],
        cons: ['Boot reduced due to hybrid battery tray', 'No diesel option'],
      },
      {
        name: 'Maruti Fronx',
        year: 2023, fuel: 'Petrol',
        price: '₹7.5–13.0 Lakh',
        engine: '1.0L Boosterjet Turbo 100 PS',
        mileage: '21.5 kmpl',
        image: PHOTOS.hatchSport,
        pros: ['Sporty crossover design at hatchback price', 'Punchy turbocharged engine', 'Sharp 9-inch infotainment'],
        cons: ['Tight rear headroom for adults', 'No 4x4 option'],
      },
    ],
    articles: [
      {
        title: 'Maruti Grand Vitara Hybrid: Real-World City Mileage Tested',
        readTime: '4 min', date: 'Oct 2026',
        body: "In Delhi's stop-and-go traffic, the strong hybrid system keeps the petrol engine off for up to 65% of the time, delivering real-world returns of 23–25 kmpl. On the highway at 90 kmph cruise, it settles at around 20 kmpl — still ahead of any diesel in the segment.",
      },
      {
        title: "Maruti e Vitara: First EV Guide for Maruti Loyalists",
        readTime: '4 min', date: 'Sep 2026',
        body: "If you've owned a Swift, Brezza, or Grand Vitara, the e Vitara makes the EV jump familiar — same quality cabin plastics, the same intuitive SmartPlay infotainment, and critically — the same 4,000+ service centres will service your EV.",
      },
    ],
    faqs: [
      { q: 'Does Maruti sell diesel cars?', a: 'No. Maruti exited diesel in 2020 and now focuses on petrol, strong hybrid, CNG, and electric vehicles.' },
      { q: 'Is the Maruti e Vitara the same as Toyota bZ4X?', a: 'They share the Suzuki-Toyota SUV-C platform but have different tuning, pricing, and equipment levels.' },
    ],
  },
  {
    slug: 'kia',
    name: 'Kia',
    tagline: 'Sharp Korean design, class-leading features, and EV6 performance prestige.',
    country: 'South Korea',
    founded: '1944',
    fuels: ['EV', 'Petrol', 'Diesel'],
    // EV blue — Kia is tech-forward
    heroImage: PHOTOS.evBlue,
    models: [
      {
        name: 'Kia Seltos Strong Hybrid',
        year: 2027, fuel: 'Petrol',
        price: '₹20.5–25 Lakh',
        engine: '1.6L Petrol-Electric Parallel Hybrid',
        mileage: '25.5 kmpl est.',
        image: PHOTOS.suvDark,
        pros: ['Strong hybrid efficiency at 25+ kmpl', 'Modern cabin with head-up display', "Segment's best safety score"],
        cons: ['Significantly higher price than current Seltos', 'Long anticipated wait for delivery'],
      },
      {
        name: 'Kia EV6',
        year: 2024, fuel: 'EV',
        price: '₹60.9–65.9 Lakh',
        engine: '77.4 kWh AWD / RWD',
        mileage: '708 km range',
        image: PHOTOS.evBlue,
        pros: ['800V ultra-fast charging — 10–80% in 18 min', '708 km certified range', 'Genuine performance SUV feel'],
        cons: ['Premium pricing limits audience', 'Rear seats slightly sloped due to battery hump'],
      },
      {
        name: 'Kia Sonet',
        year: 2023, fuel: 'Diesel',
        price: '₹9.8–15.7 Lakh',
        engine: '1.5L CRDi VGT 115 PS',
        mileage: '24.1 kmpl',
        image: PHOTOS.suvSilver,
        pros: ["India's highest diesel efficiency at 24.1 kmpl", 'Proper 6-speed AT', 'Ventilated front seats'],
        cons: ['Tight rear bench for three adults', 'No ADAS on diesel mid-trim'],
      },
    ],
    articles: [
      {
        title: 'Kia Seltos Strong Hybrid 2027: Should You Wait for It?',
        readTime: '5 min', date: 'Dec 2026',
        body: 'If you clock 1,200+ km monthly, the case to wait for the Seltos strong hybrid is compelling. The 1.6L parallel hybrid delivers 25.5 kmpl in city conditions — that\'s ₹5,000 saved monthly over the current turbo-petrol at Mumbai fuel prices, recouping the ₹5–8 lakh premium within 4–5 years.',
      },
    ],
    faqs: [
      { q: 'What is the range of the Kia EV6?', a: 'The Kia EV6 delivers 708 km certified range on a single charge under WLTP conditions.' },
      { q: 'Is the Kia Sonet available with an automatic?', a: 'Yes — the diesel gets a 6-speed torque converter automatic, one of the smoothest in compact SUVs.' },
    ],
  },
  {
    slug: 'toyota',
    name: 'Toyota',
    tagline: 'Bulletproof reliability, hybrid mastery, and legendary long-term ownership value.',
    country: 'Japan',
    founded: '1937',
    fuels: ['Petrol', 'Diesel'],
    heroImage: PHOTOS.suvSilver,
    models: [
      {
        name: 'Toyota Innova Hycross',
        year: 2024, fuel: 'Petrol',
        price: '₹19.7–30.9 Lakh',
        engine: '2.0L M20A-FXS Strong Hybrid',
        mileage: '23.2 kmpl',
        image: PHOTOS.suvWhite,
        pros: ['Ottoman-reclining rear captain seats', '23 kmpl in a 7-seater hybrid MPV', 'TNGA monocoque ride quality'],
        cons: ['Very long waiting periods', 'No diesel option on this generation'],
      },
      {
        name: 'Toyota Fortuner Legender',
        year: 2022, fuel: 'Diesel',
        price: '₹43.6–51.4 Lakh',
        engine: '2.8L 1GD-FTV D-4D 204 PS',
        mileage: '14.2 kmpl',
        image: PHOTOS.offroad,
        pros: ['Unstoppable long-term reliability', 'Holds 70% resale value at 5 years', 'Air suspension ride comfort'],
        cons: ['Stiff empty-load ride', 'High purchase and running cost'],
      },
    ],
    articles: [
      {
        title: 'Why Toyota Hybrids Hold Their Resale Value So Well',
        readTime: '4 min', date: 'Nov 2026',
        body: "Toyota's hybrid battery warranty (8 years / 1.6 lakh km) and predictable 10,000 km oil-change intervals create a known total cost of ownership. Used Innova Hycross units command premiums of ₹2–4 lakh over non-hybrid competitors 3 years post-purchase.",
      },
    ],
    faqs: [
      { q: 'Is the Innova Hycross available in diesel?', a: 'No — the current Hycross generation is petrol and strong-hybrid only.' },
      { q: 'What is the Toyota Fortuner warranty in India?', a: '3-year / 1 lakh km standard, extendable to 5 years through Toyota Extended Warranty.' },
    ],
  },
  {
    slug: 'volkswagen',
    name: 'Volkswagen',
    tagline: 'German precision engineering — timeless sedans with 5-star European safety.',
    country: 'Germany',
    founded: '1937',
    fuels: ['Petrol'],
    heroImage: PHOTOS.sedanSport,
    models: [
      {
        name: 'VW Virtus Facelift',
        year: 2027, fuel: 'Petrol',
        price: '₹11–22.25 Lakh',
        engine: '1.5L TSI EVO 150 PS',
        mileage: '19.6 kmpl',
        image: PHOTOS.sedanSport,
        pros: ['Matrix LED headlights and Level-2 ADAS', 'Thrilling 7-speed DSG gearbox', 'German build solidity'],
        cons: ['No diesel variant in India', 'Larger dimensions than segment average'],
      },
      {
        name: 'VW Taigun',
        year: 2023, fuel: 'Petrol',
        price: '₹11.7–20.0 Lakh',
        engine: '1.0L / 1.5L TSI 115–150 PS',
        mileage: '19.8 kmpl',
        image: PHOTOS.suvSilver,
        pros: ['Solid MQB-A0-IN build quality', 'Sharp, accurate steering', 'Quiet cabin at speed'],
        cons: ['Firm suspension in sport mode', 'Limited dealer network in Tier-2 cities'],
      },
    ],
    articles: [
      {
        title: 'VW Virtus Facelift 2027: New ADAS Features & Price Analysis',
        readTime: '5 min', date: 'Dec 2026',
        body: 'Arriving early 2027, the updated Virtus adds Level-2 ADAS with 5 cameras and a front radar — a first for a mass-market sedan under ₹20 lakh. The revised 1.5L TSI EVO uses cylinder deactivation for improved city fuel economy, bringing real-world returns closer to 16 kmpl in urban use.',
      },
    ],
    faqs: [
      { q: 'Which Virtus engine is best for daily driving?', a: 'The 1.5L TSI EVO with 7-speed DSG — effortless city driving and instant highway overtaking.' },
      { q: 'Is Volkswagen reliable in India?', a: 'Modern MQB-platform VW cars (post-2020) have significantly improved reliability. 5-year maintenance packs are widely available.' },
    ],
  },
  {
    slug: 'honda',
    name: 'Honda',
    tagline: 'Smooth i-VTEC refinement, spacious cabins, and industry-leading ADAS safety.',
    country: 'Japan',
    founded: '1948',
    fuels: ['Petrol'],
    heroImage: PHOTOS.sedanLux,
    models: [
      {
        name: 'Honda Elevate',
        year: 2024, fuel: 'Petrol',
        price: '₹11.9–16.5 Lakh',
        engine: '1.5L i-VTEC 121 PS',
        mileage: '16.9 kmpl',
        image: PHOTOS.suvWhite,
        pros: ['220 mm ground clearance handles bad roads', 'Large 458L boot', "Honda's proven reliable engine"],
        cons: ['No turbo engine option', 'Infotainment screen resolution below class average'],
      },
      {
        name: 'Honda City e:HEV',
        year: 2022, fuel: 'Petrol',
        price: '₹19.0–20.5 Lakh',
        engine: '1.5L i-MMD Strong Hybrid',
        mileage: '27.1 kmpl',
        image: PHOTOS.sedanLux,
        pros: ['27 kmpl — class-topping hybrid efficiency', 'Honda Sensing ADAS suite', 'Ultra-smooth e-CVT in city'],
        cons: ['Boot space reduced due to hybrid battery', 'Single e:HEV variant limits reach'],
      },
    ],
    articles: [
      {
        title: 'Honda Elevate vs City e:HEV: SUV Ground Clearance or Sedan Efficiency?',
        readTime: '4 min', date: 'Oct 2026',
        body: "If you live with potholes and speed breakers above 120mm, the Elevate's 220mm clearance is essential. If you clock 60+ km daily on decent roads, the City e:HEV's ₹160/day fuel cost vs Elevate's ₹260 makes the hybrid recoup its ₹7 lakh premium within 4 years.",
      },
    ],
    faqs: [
      { q: 'What is the ground clearance of the Honda Elevate?', a: '220 mm — one of the highest in its class, comfortably clearing urban speed breakers.' },
      { q: 'Does the Honda City e:HEV have a traditional gearbox?', a: "No. The i-MMD parallel hybrid uses a fixed-ratio direct-drive and electric motor — no traditional gearbox." },
    ],
  },
  {
    slug: 'bmw',
    name: 'BMW',
    tagline: 'Sheer Driving Pleasure — luxury EVs, precision-tuned sedans, and performance SUVs.',
    country: 'Germany',
    founded: '1916',
    fuels: ['EV', 'Petrol', 'Diesel'],
    // White BMW — iconic luxury feel
    heroImage: PHOTOS.luxBMW,
    models: [
      {
        name: 'BMW i5 eDrive40',
        year: 2025, fuel: 'EV',
        price: '₹72.9 Lakh',
        engine: '81.2 kWh eDrive40 340 PS',
        mileage: '582 km range',
        image: PHOTOS.luxBMW,
        pros: ['Executive EV luxury with zero compromise', '340 PS instant torque surge', '0–100 kmph in 6.0 sec'],
        cons: ['Long wheelbase tricky in tight city alleys', 'Expensive optional equipment list'],
      },
      {
        name: 'BMW 3 Series LWB',
        year: 2023, fuel: 'Petrol',
        price: '₹60.6–62.0 Lakh',
        engine: '2.0L B48 TwinPower Turbo 258 PS',
        mileage: '15.3 kmpl',
        image: PHOTOS.sedanLux,
        pros: ['LWB rear legroom exceeds S-Class at the price', 'Sharp chassis balance', 'Iconic driver-focused interior'],
        cons: ['Run-flat tyres compromise ride compliance', 'Service costs above Japanese rivals'],
      },
      {
        name: 'BMW X5 xDrive30d',
        year: 2020, fuel: 'Diesel',
        price: '₹97.0 Lakh',
        engine: '3.0L B57 Inline-6 TwinPower 265 PS',
        mileage: '12.0 kmpl',
        image: PHOTOS.suvDark,
        pros: ['Silky six-cylinder diesel — refined beyond compare', '40mm air suspension height adjustment'],
        cons: ['High annual maintenance budget', '2020 model — lacks current tech updates'],
      },
    ],
    articles: [
      {
        title: 'BMW i5 vs 3 Series LWB: Electric Flagship vs Classic Driver\'s Sedan',
        readTime: '5 min', date: 'Nov 2026',
        body: 'Both command the ₹60–75 lakh executive segment but deliver fundamentally different experiences. The i5 impresses with EV silence and effortlessness — but the 3 Series LWB still wins on steering feel and engagement. For chauffeur-driven buyers, the i5 wins. For drivers, the petrol 3-Series remains addictive.',
      },
    ],
    faqs: [
      { q: 'Does the BMW i5 support fast DC charging?', a: 'Yes — up to 205 kW DC, taking 10% to 80% in approximately 30 minutes at a compatible charger.' },
      { q: 'Is BMW service expensive in India?', a: 'Annual service costs typically ₹25,000–₹55,000. BMW Service Inclusive packages cover costs for up to 5 years.' },
    ],
  },
  {
    slug: 'mercedes-benz',
    name: 'Mercedes-Benz',
    tagline: 'The pinnacle of automotive luxury — effortless cruising, Hyperscreen interiors.',
    country: 'Germany',
    founded: '1926',
    fuels: ['EV', 'Petrol', 'Diesel'],
    // Black Mercedes — premium dark luxury
    heroImage: PHOTOS.luxMerc,
    models: [
      {
        name: 'Mercedes EQE SUV 500',
        year: 2024, fuel: 'EV',
        price: '₹1.39 Crore',
        engine: '90.5 kWh AMG Line Dual-Motor 408 PS',
        mileage: '550 km range',
        image: PHOTOS.luxMerc,
        pros: ['Hyperscreen 56-inch tri-panel OLED display', 'Silent limousine-grade cabin', 'Rear-axle steering for tight turns'],
        cons: ['Price of a small apartment in most Indian cities', 'Charging infrastructure still sparse on highways'],
      },
      {
        name: 'Mercedes E-Class LWB',
        year: 2023, fuel: 'Diesel',
        price: '₹78.5–92.5 Lakh',
        engine: '2.0L OM654 194 PS 9G-TRONIC',
        mileage: '16.1 kmpl',
        image: PHOTOS.sedanBlack,
        pros: ['Best chauffeur-driven rear-seat in segment', 'Smooth 9G-TRONIC automatic gearbox', 'Executive-grade noise insulation'],
        cons: ['Soft suspension prioritises comfort over agility', 'MBUX infotainment has steep learning curve'],
      },
    ],
    articles: [
      {
        title: 'Mercedes EQE SUV: What ₹1.39 Crore Buys You in 2024',
        readTime: '5 min', date: 'Oct 2026',
        body: "The EQE SUV isn't just a battery on wheels — it brings genuine Mercedes luxury to the EV space. The Hyperscreen spanning the entire dashboard is theatrical. Rear occupants get an optional entertainment system, massage seats, and near-silent insulation that makes highway miles disappear.",
      },
    ],
    faqs: [
      { q: 'Which Mercedes is best for rear-seat passengers?', a: 'The E-Class LWB — with Ottoman-style reclining seats and class-leading legroom.' },
      { q: 'Does the Mercedes EQE SUV support fast charging in India?', a: 'Yes — 170 kW DC at compatible BPCL, Zeon, and Tata Power EV chargers on major corridors.' },
    ],
  },
]

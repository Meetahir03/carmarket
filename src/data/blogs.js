const U = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`

export const BLOGS = [
  {
    id: 'ev-vs-petrol-2027',
    title: 'EV vs Petrol in 2027: Kaunsa Sahi Hai Aapke Liye?',
    subtitle: 'Real numbers, real roads — ek honest comparison bina bakwaas ke.',
    category: 'Buying Guide',
    author: 'carMarKet Team',
    date: 'Dec 18, 2026',
    readTime: '6 min',
    coverImage: U('photo-1593941707882-a5bba14938c7'),
    tags: ['EV', 'Petrol', 'Buying Guide', 'Cost Analysis'],
    excerpt:
      'EV ya Petrol — yeh sawaal 2027 mein bhi utna hi confusing hai. Hum ne real charging costs, service bills aur resale data compare kiya hai.',
    content: [
      {
        type: 'para',
        text: 'Agar aap 2027 mein naya car lene ka soch rahe ho aur decide nahi kar pa rahe ki EV lein ya Petrol, toh yeh article bilkul aapke liye hai. Hum yahan koi brand promote nahi kar rahe — sirf numbers aur real-world experience.',
      },
      {
        type: 'heading',
        text: 'Running Cost: EV Clear Winner Hai',
      },
      {
        type: 'para',
        text: 'Mumbai mein agar aap roz 60 km chalate ho, toh EV pe monthly charging cost aayegi roughly ₹1,800–₹2,200 (home charging at ₹8/unit). Same distance pe petrol car mein ₹5,500–₹6,500 jaayenge. Yani ₹3,500–₹4,000 monthly savings — ₹42,000–₹48,000 saalna.',
      },
      {
        type: 'heading',
        text: 'Service Cost Mein Kya Farak Hai?',
      },
      {
        type: 'para',
        text: 'EV mein engine oil nahi, timing belt nahi, exhaust nahi — isliye annual service ₹3,000–₹6,000 mein ho jaati hai. Petrol car ki same service ₹8,000–₹18,000 tak jaati hai depending on brand. 5 saal mein ₹50,000–₹60,000 ka farak pad sakta hai.',
      },
      {
        type: 'callout',
        text: '💡 Break-even point: EV ₹8–10 lakh premium pe bhi 4–5 saal mein financially justify ho jaata hai agar aap roz 50+ km chalate ho.',
      },
      {
        type: 'heading',
        text: 'Kab Petrol Better Hai?',
      },
      {
        type: 'para',
        text: 'Agar aap Tier-2/3 city mein ho jahan charging infrastructure nahi hai, aap mahine mein 1–2 baar 500+ km ka long trip karte ho, ya apartment mein rehte ho bina parking ke — toh petrol abhi bhi zyada practical hai. Reliability aur resale dono zyada predictable hain.',
      },
      {
        type: 'heading',
        text: 'Verdict',
      },
      {
        type: 'para',
        text: 'Delhi, Mumbai, Pune, Bangalore, Hyderabad — in cities mein daily 40+ km chalane walon ke liye EV clear choice hai. Baaki sab ke liye strong hybrid (Grand Vitara, City e:HEV) ek solid middle ground hai.',
      },
    ],
  },
  {
    id: 'best-suv-under-20-lakh-2027',
    title: 'Best SUV Under ₹20 Lakh in 2027: Top 5 Picks',
    subtitle: 'Creta, XUV 3XO, Sonet, Taigun — ek ek ko practically tola.',
    category: 'Top Lists',
    author: 'carMarKet Team',
    date: 'Dec 15, 2026',
    readTime: '7 min',
    coverImage: U('photo-1519641471654-76ce0107ad1b'),
    tags: ['SUV', 'Under 20 Lakh', 'Top List', '2027'],
    excerpt:
      '₹20 lakh ke andar best SUV kaunsa hai? 5 strong contenders ko specs, ownership cost aur real-world value pe compare kiya.',
    content: [
      {
        type: 'para',
        text: '₹20 lakh ka budget — yeh wo sweet spot hai jahan India ka sabse competitive car segment exist karta hai. Har doosra brand yahan apni best product laata hai. Confusion obvious hai. Hum ne 5 strongest options ko ek framework pe compare kiya: value, safety, running cost, aur ownership experience.',
      },
      {
        type: 'heading',
        text: '#1 Hyundai Creta Diesel AT — ₹18.5 Lakh',
      },
      {
        type: 'para',
        text: 'Segment ka benchmark. 21.8 kmpl diesel efficiency, ventilated seats, smooth 6-speed AT, aur Hyundai ki bulletproof reliability. Resale value consistently top 3 mein rehti hai. Agar confusion mein ho toh yeh safe bet hai.',
      },
      {
        type: 'heading',
        text: '#2 Mahindra XUV 3XO Turbo Petrol — ₹15.5 Lakh',
      },
      {
        type: 'para',
        text: 'Segment ka sabse zyada features wala car. Panoramic sunroof, Level-2 ADAS, wireless charging — sab kuch ₹15.5 lakh mein. Cabin quality Creta se thodi below hai but feature list mein aage hai.',
      },
      {
        type: 'heading',
        text: '#3 Kia Sonet Diesel AT — ₹15.7 Lakh',
      },
      {
        type: 'para',
        text: "India's highest diesel efficiency at 24.1 kmpl. Proper 6-speed AT — not AMT. Ventilated front seats. Build quality pe Kia ne serious kaam kiya hai. Rear seat thodi tight hai but highway efficiency unmatched hai.",
      },
      {
        type: 'callout',
        text: '📊 Mileage comparison: Sonet 24.1 > Creta 21.8 > XUV 3XO 20.1 kmpl — agar fuel economy priority hai toh Sonet clear winner.',
      },
      {
        type: 'heading',
        text: '#4 VW Taigun 1.5 TSI — ₹20.0 Lakh',
      },
      {
        type: 'para',
        text: 'German build quality jo aap feel kar sakte ho door close karte waqt. 7-speed DSG aur 150 PS engine — yeh sabse fun-to-drive option hai is list mein. Maintenance slightly higher hai but driving pleasure alag level pe hai.',
      },
      {
        type: 'heading',
        text: '#5 Maruti Grand Vitara Strong Hybrid — ₹19.9 Lakh',
      },
      {
        type: 'para',
        text: "27.9 kmpl — yeh number kisi bhi competitor se double hai city mein. Maruti ki service network aur strong hybrid silence alag hi peace of mind deta hai. Boot space thoda kam hai but fuel bills dekh ke sab maaf ho jaata hai.",
      },
    ],
  },
  {
    id: 'tata-safari-ev-preview',
    title: 'Tata Safari EV: Jaane Se Pehle Yeh 5 Cheezein Jaan Lo',
    subtitle: 'India ki pehli 7-seater EV — hype real hai ya sirf marketing?',
    category: 'First Look',
    author: 'carMarKet Team',
    date: 'Dec 10, 2026',
    readTime: '5 min',
    coverImage: U('photo-1617788138017-80ad40651399'),
    tags: ['Tata', 'Safari EV', 'EV', 'First Look', '2027'],
    excerpt:
      'January 2027 mein aane wali Tata Safari EV ke baare mein sab kuch — battery, range, pricing aur jo cheezein Tata nahi batayegi.',
    content: [
      {
        type: 'para',
        text: 'January 2027 ke Bharat Mobility Expo mein Tata Safari EV launch hone wali hai aur yeh India ki pehli mass-market 7-seater electric SUV hogi. Excitement real hai — lekin kuch cheezein hain jo showroom jaane se pehle aapko pata honi chahiye.',
      },
      {
        type: 'heading',
        text: '1. Battery: 65 kWh ya 75 kWh — Kaunsa Lena?',
      },
      {
        type: 'para',
        text: '65 kWh pack roughly ₹23–26 lakh range mein aayega aur 550 km claimed range dega. 75 kWh wala ₹28–32 lakh mein hoga aur 620 km tak jaayega. Agar aap highway trips karte ho ya 7 seater fully loaded chalate ho, 75 kWh lena — real-world range 15–20% drop hoti hai full load pe.',
      },
      {
        type: 'heading',
        text: '2. Charging: DC Fast Charging Hai, Lekin...',
      },
      {
        type: 'para',
        text: 'Tata claims 45 minutes mein 10–80% charge (DC fast). Real world mein yeh 50–55 minutes ho sakta hai. Home AC charging (7.2 kW) se full charge mein 9–10 ghante lagenge. Agar apartment mein rehte ho, charging planning bahut zaroori hai.',
      },
      {
        type: 'callout',
        text: '⚡ Tata Power ke 400+ fast chargers Tata EV owners ke liye priority access denge — yeh ek genuine advantage hai.',
      },
      {
        type: 'heading',
        text: '3. 7-Seater Reality Check',
      },
      {
        type: 'para',
        text: 'Battery floor pe hone ki wajah se third row legroom diesel Safari se thoda kam hoga. Adults ke liye third row short trips ke liye theek hai, 2+ ghante ke liye uncomfortable. Family of 5 ke liye perfect, 7 adults ke liye compromise.',
      },
      {
        type: 'heading',
        text: '4. Price vs Competition',
      },
      {
        type: 'para',
        text: '₹23 lakh mein yeh MG Hector EV aur BYD Atto 3 se compete karega. Safari brand value aur Tata service network is price pe strong justification deta hai. Lekin ₹30 lakh cross karte karte Kia EV6 territory mein aa jaate ho.',
      },
      {
        type: 'heading',
        text: '5. Wait Karo Ya Abhi Book Karo?',
      },
      {
        type: 'para',
        text: 'Launch ke baad first 3 mahine waiting period 4–6 months tak jaayegi. Agar aapko urgent zaroorat nahi hai, Q2 2027 tak wait karo — initial production issues (jo har nayi EV mein hoti hain) aur early buyer reviews clear ho jaayenge.',
      },
    ],
  },
  {
    id: 'highway-road-trip-ev-guide',
    title: 'EV Pe Highway Road Trip: Complete Survival Guide',
    subtitle: 'Mumbai se Goa EV mein — planning, charging stops, aur real experience.',
    category: 'Road Trip',
    author: 'carMarKet Team',
    date: 'Dec 5, 2026',
    readTime: '8 min',
    coverImage: U('photo-1506015391300-4802dc74de2e'),
    tags: ['EV', 'Road Trip', 'Highway', 'Charging', 'Tips'],
    excerpt:
      'EV pe long highway trip ka plan karna petrol se alag hai. Yeh guide aapko range anxiety se bachayegi aur trip enjoyable banayegi.',
    content: [
      {
        type: 'para',
        text: 'Mumbai se Goa — 600 km. Nexon EV ki claimed range 465 km. Math seedha nahi lagta. Lekin yeh trip successfully ho sakti hai, aur lakhs of EV owners kar bhi rahe hain. Secret hai planning mein, panic mein nahi.',
      },
      {
        type: 'heading',
        text: 'Step 1: Route Pe Chargers Map Karo',
      },
      {
        type: 'para',
        text: 'PlugShare, Tata Power app, aur BPCL Charge+ app se route pe chargers dhundo. Mumbai–Goa highway (NH66) pe Pune, Kolhapur, aur Panaji ke paas reliable DC fast chargers hain. Hamesha 2 backup chargers note karo har stop ke liye.',
      },
      {
        type: 'callout',
        text: '📍 Key charging stops: Khopoli (60 km), Pune (150 km), Kolhapur (350 km), Panaji (600 km). 20–25 min each stop kaafi hai.',
      },
      {
        type: 'heading',
        text: 'Step 2: 80% Rule Follow Karo',
      },
      {
        type: 'para',
        text: 'EV battery 20–80% range mein fastest charge hoti hai. 100% tak charge karna time waste hai — last 20% bahut slow ho jaata hai. 80% pe nikal jao, agle charger pe 20% arrive karo. Yeh "20-80 rule" road trip ko efficient banata hai.',
      },
      {
        type: 'heading',
        text: 'Step 3: Real Range Calculate Karo',
      },
      {
        type: 'para',
        text: 'Highway pe 100–110 kmph speed mein claimed range se 25–30% less milegi. AC on hai toh aur 10% ghata do. Nexon EV 465 km claimed → real highway range roughly 310–330 km. Isi basis pe plan karo, claimed numbers pe nahi.',
      },
      {
        type: 'heading',
        text: 'Step 4: Charging Ko Meal Break Ke Saath Sync Karo',
      },
      {
        type: 'para',
        text: 'Smart EV travelers charger pe ruke aur saath mein khana kha lete hain. 30 min ka charging break = khana + stretch + fresh ho jaao. Petrol car wale bhi toh ruk ke khaate hain — farak sirf yeh hai ki aapka car bhi charge ho raha hai.',
      },
      {
        type: 'heading',
        text: 'Reality Check: Kya Yeh Petrol Se Mushkil Hai?',
      },
      {
        type: 'para',
        text: 'Honestly — thoda zyada planning chahiye pehli baar. Dusri baar se aapko exact stops pata hote hain aur anxiety khatam ho jaati hai. Fuel savings pe baat karo toh Mumbai–Goa mein roughly ₹2,500 bachenge EV pe vs petrol. Aur drive smoother, quieter hoti hai.',
      },
    ],
  },
  {
    id: 'car-buying-mistakes-india',
    title: '7 Mistakes Jo Indian Car Buyers Karte Hain — Aur Kaise Bachein',
    subtitle: 'EMI trap se lekar unnecessary add-ons tak — paise bachane ka guide.',
    category: 'Buying Guide',
    author: 'carMarKet Team',
    date: 'Nov 28, 2026',
    readTime: '6 min',
    coverImage: U('photo-1552519507-da3b142c6e3d'),
    tags: ['Buying Guide', 'Tips', 'Finance', 'India'],
    excerpt:
      'Naya car khareedna exciting hota hai lekin yeh 7 common mistakes aapko lakhs mein ghata kar sakti hain. Real dealer tactics expose kiye.',
    content: [
      {
        type: 'para',
        text: 'India mein car khareedna ek emotional decision ban jaata hai. Dealers isko jaante hain aur bahut systematically is emotion ka faayda uthate hain. Yeh 7 mistakes hain jo repeatedly hoti hain — aur inse bachna mushkil nahi hai, bas awareness chahiye.',
      },
      {
        type: 'heading',
        text: 'Mistake 1: On-Road Price Nahi Poochna',
      },
      {
        type: 'para',
        text: 'Ex-showroom price aur on-road price mein ₹1–3 lakh ka farak hota hai. Registration, insurance, TCS, handling charges, accessories — sab add hote hain. Hamesha "on-road price with standard insurance" poochho comparison ke liye.',
      },
      {
        type: 'heading',
        text: 'Mistake 2: Dealer Insurance Lena',
      },
      {
        type: 'para',
        text: 'Dealer ki bundled insurance ₹20,000–₹40,000 mehgi hoti hai vs direct insurer se. Zero depreciation + engine protection + RSA policy aap khud Acko, HDFC Ergo, ya ICICI Lombard se ₹15,000–₹25,000 mein le sakte ho. Dealers commission pe insurance bechte hain.',
      },
      {
        type: 'callout',
        text: '💰 Sirf insurance pe smart decision se ₹15,000–₹30,000 bachaye ja sakte hain.',
      },
      {
        type: 'heading',
        text: 'Mistake 3: Dealer Accessories Ka Trap',
      },
      {
        type: 'para',
        text: "Seat covers ₹8,000, dash cam ₹5,000, floor mats ₹3,000 — dealer pe. Same cheez Amazon ya local market se 40–60% sasti milegi. Dealer ka accessories package mostly 'mandatory' bolke push kiya jaata hai — yeh mandatory nahi hota.",
      },
      {
        type: 'heading',
        text: 'Mistake 4: Sirf EMI Dekhna, Total Cost Nahi',
      },
      {
        type: 'para',
        text: "₹15,000 EMI sunke comfortable lagta hai. Lekin 7 saal ke loan pe 9% interest rate mein ₹12 lakh ki car aapko ₹15.1 lakh mein padti hai. Total amount payable hamesha calculate karo — EMI × months = aapka real cost.",
      },
      {
        type: 'heading',
        text: 'Mistake 5: Test Drive Nahi Karna',
      },
      {
        type: 'para',
        text: 'India mein log test drive skip karte hain kyunki "time waste" lagta hai. Lekin sitting position, visibility, NVH (noise/vibration), aur clutch feel — yeh sab cheezein daily use mein matter karti hain. Minimum 20 min ki test drive lo, apni normal roads pe.',
      },
      {
        type: 'heading',
        text: 'Mistake 6: Resale Value Ignore Karna',
      },
      {
        type: 'para',
        text: '5 saal baad car bechte waqt pata chalta hai. Maruti, Toyota, Hyundai top resale value dete hain. MG, Renault, Citroen significantly more depreciate karte hain. ₹14 lakh ki Brezza 5 saal mein ₹8–9 lakh mein bik sakti hai. ₹14 lakh ki ZS EV ₹5–6 lakh.',
      },
      {
        type: 'heading',
        text: 'Mistake 7: Last Day Of Month Pe Nahi Jaana',
      },
      {
        type: 'para',
        text: 'Dealers ke monthly targets hote hain. Month ke last 3-4 days mein jaao — dealer ko target poora karna hota hai aur discounts, free accessories, ya extended warranty milne ke chances significantly high ho jaate hain. Yeh negotiation leverage hai.',
      },
    ],
  },
  {
    id: 'mahindra-be07-vs-tata-avinya',
    title: 'Mahindra BE 07 vs Tata Avinya X: Future EV Battle 2027',
    subtitle: 'Dono Indian brands ki premium EV — kaun jeetega dil aur wallet?',
    category: 'Comparison',
    author: 'carMarKet Team',
    date: 'Nov 20, 2026',
    readTime: '5 min',
    coverImage: U('photo-1620891549027-942fdc95d3f5'),
    tags: ['Mahindra', 'Tata', 'EV', 'Comparison', '2027'],
    excerpt:
      'India ke do bade EV players apne most ambitious EVs laa rahe hain. Specs, pricing aur positioning — ek honest head-to-head.',
    content: [
      {
        type: 'para',
        text: "2027 mein India ke do sabse ambitious Indian EVs launch honge — Mahindra BE 07 aur Tata Avinya X. Dono ₹25–40 lakh range mein hain, dono futuristic design ke saath, dono world-class platforms pe built. Lekin dono fundamentally alag cars hain.",
      },
      {
        type: 'heading',
        text: 'Platform: INGLO vs EMA',
      },
      {
        type: 'para',
        text: 'Mahindra BE 07 INGLO platform pe hai — Mahindra ka dedicated ground-up EV architecture. 400V–800V charging flexibility, flat floor, aur skateboard design. Tata Avinya X Jaguar Land Rover ki EMA platform use karta hai — British luxury engineering ka DNA.',
      },
      {
        type: 'heading',
        text: 'Design Philosophy',
      },
      {
        type: 'para',
        text: 'BE 07 aggressive aur futuristic hai — coupe-SUV silhouette, full-width LED, panoramic glass. Avinya X zyada coupe-ish aur European hai, JLR influence clearly dikhta hai. BE 07 street pe zyada attention grab karega. Avinya X premium lounge feel dega.',
      },
      {
        type: 'callout',
        text: '🔋 Range estimate: BE 07 — 600+ km | Avinya X — 500+ km. Charging speed mein BE 07 aage hai with 175 kW vs Avinya X ke expected 150 kW.',
      },
      {
        type: 'heading',
        text: 'Target Buyer',
      },
      {
        type: 'para',
        text: 'BE 07 un logon ke liye hai jo tech-forward, design-led statement car chahte hain — young professionals, startup founders. Avinya X un logon ke liye hai jo JLR quality aur silent luxury chahte hain bina import price ke — established professionals, chauffeur-driven buyers.',
      },
      {
        type: 'heading',
        text: 'Verdict',
      },
      {
        type: 'para',
        text: 'Dono Indian EV market ke liye milestone hain. BE 07 lena chahiye agar design aur charging speed priority hai. Avinya X lena chahiye agar refinement aur brand legacy matter karta hai. India ke liye asli jeet yeh hai ki dono options exist karte hain.',
      },
    ],
  },
]

export const CATEGORIES = ['All', 'Buying Guide', 'Top Lists', 'First Look', 'Comparison', 'Road Trip']

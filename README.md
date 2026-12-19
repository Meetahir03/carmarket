# carMarKet 🚗

India's premier car discovery platform — built with React + Vite + Tailwind CSS.

## Features

- **10 major car brands** — Tata, Mahindra, Hyundai, Maruti, Kia, Toyota, VW, Honda, BMW, Mercedes-Benz
- **EV / Petrol / Diesel filters** with sort by year
- **Live search** — brand and model instant dropdown
- **Upcoming 2026–27 launches** — Safari EV, BE 07, Ioniq P and more
- **Auto Events timeline** — Bharat Mobility Expo and beyond
- **Car detail modals** with Pros/Cons
- **In-depth articles** and **FAQ accordions** per brand
- Dark premium theme — built to look like a real auto magazine

## Tech Stack

| Layer | Tool |
|-------|------|
| Framework | React 18 |
| Build | Vite 5 |
| Styling | Tailwind CSS 3 |
| Fonts | Rajdhani + Inter (Google Fonts) |
| Images | Unsplash (free license) |
| Deploy | GitHub Pages |

## Getting Started

```bash
npm install
npm run dev        # http://localhost:5173/carmarket/
npm run build      # production build → dist/
```

## Deploy to GitHub Pages

```bash
npm run build
# Push dist/ to gh-pages branch, or use the Actions workflow
```

## Project Structure

```
src/
├── App.jsx                  # App state & routing (home ↔ brand page)
├── index.css                # Global styles + custom classes
├── data/brands.js           # All brand/model data + image URLs
├── utils/helpers.js         # fuelClass(), IMG_FALLBACK
└── components/
    ├── Navbar.jsx
    ├── Hero.jsx
    ├── SearchBar.jsx
    ├── BrandsGrid.jsx
    ├── UpcomingSection.jsx
    ├── StatsStrip.jsx
    ├── BrandPage.jsx        # Brand detail view
    ├── CarModal.jsx
    ├── ArticleModal.jsx
    └── Footer.jsx
```

---

© 2026 carMarKet · Prices and launch timelines are indicative estimates.

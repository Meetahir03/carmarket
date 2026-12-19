import { useRef } from 'react'
import { PHOTOS } from '../data/brands'

export default function Hero({ onSearch, onNavigate }) {
  const inputRef = useRef(null)

  const handleKey = (e) => {
    if (e.key === 'Enter') onSearch(e.target.value)
  }

  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden">
      {/* BG image */}
      <div className="absolute inset-0 z-0">
        <img
          src={PHOTOS.hero}
          alt="Luxury car on highway at night"
          className="w-full h-full object-cover object-center"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="scanlines absolute inset-0" />
        {/* Glow blobs */}
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />
        <div className="absolute top-20 right-10 w-64 h-64 bg-amber/5 rounded-full blur-3xl pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 w-full">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10
          text-xs font-semibold text-silver mb-6 backdrop-blur-sm animate-fade-up">
          <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse-slow" />
          India's Premier Car Discovery Platform · 2026
        </div>

        {/* Headline */}
        <h1 className="font-display font-bold text-5xl sm:text-7xl lg:text-8xl text-chrome leading-[0.95]
          tracking-tight mb-6 animate-fade-up delay-1">
          FIND YOUR<br />
          <span className="text-gradient">NEXT DRIVE.</span>
        </h1>

        <p className="text-silver text-base sm:text-lg max-w-xl mb-10 leading-relaxed animate-fade-up delay-2">
          Explore 10 major brands. Compare EV, Petrol &amp; Diesel specs side by side.
          Stay ahead of every 2026–27 launch before it hits the showroom.
        </p>

        {/* Search */}
        <div className="relative max-w-2xl animate-fade-up delay-3">
          <div className="flex items-center gap-2 bg-white/[0.06] backdrop-blur-md border border-white/10
            rounded-xl p-1.5 focus-within:border-brand/60 focus-within:bg-white/[0.08] transition-all">
            <div className="pl-3 text-silver shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"/>
              </svg>
            </div>
            <input
              ref={inputRef}
              type="text"
              placeholder="Search brands or models — Nexon EV, Fortuner, EV6…"
              className="w-full bg-transparent text-chrome placeholder-silver/50 py-3 pr-2 text-sm sm:text-base focus:outline-none"
              onChange={e => onSearch(e.target.value)}
              onKeyDown={handleKey}
              aria-label="Search car brands and models"
            />
            <button
              onClick={() => onSearch(inputRef.current?.value || '')}
              className="btn-red px-5 py-2.5 rounded-lg text-sm tracking-wide shrink-0"
            >
              Search
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-12 flex flex-wrap gap-8 animate-fade-up delay-4">
          {[
            ['10', 'Car Brands'],
            ['8',  '2026–27 Launches'],
            ['3',  'Fuel Types'],
            ['30+','Car Models'],
          ].map(([n, l]) => (
            <div key={l}>
              <div className="stat-number text-4xl">{n}</div>
              <div className="text-[11px] text-silver mt-1 font-semibold uppercase tracking-widest">{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-silver/40 animate-bounce">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
        </svg>
      </div>
    </section>
  )
}

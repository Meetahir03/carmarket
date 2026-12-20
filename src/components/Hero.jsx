import { useState, useRef, useEffect } from 'react'
import { PHOTOS } from '../data/brands'
import { BRANDS } from '../data/brands'
import { fuelClass } from '../utils/helpers'

export default function Hero({ onNavigate, onSelectBrand }) {
  const [query,    setQuery]    = useState('')
  const [open,     setOpen]     = useState(false)
  const wrapRef  = useRef(null)

  /* close dropdown on outside click */
  useEffect(() => {
    const handler = (e) => { if (!wrapRef.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const q = query.trim().toLowerCase()
  const matchBrands = q ? BRANDS.filter(b => b.name.toLowerCase().includes(q)) : []
  const matchModels = q
    ? BRANDS.flatMap(b =>
        b.models
          .filter(m => m.name.toLowerCase().includes(q) || m.fuel.toLowerCase().includes(q))
          .map(m => ({ brand: b, model: m }))
      )
    : []
  const hasResults = matchBrands.length > 0 || matchModels.length > 0

  const handleSelect = (slug) => {
    setQuery('')
    setOpen(false)
    onSelectBrand(slug)
  }

  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 z-0">
        <img
          src={PHOTOS.hero}
          alt="Luxury car on highway"
          className="w-full h-full object-cover object-center"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="scanlines absolute inset-0" />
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

        {/* ── Single Search Bar with live dropdown ── */}
        <div ref={wrapRef} className="relative max-w-2xl animate-fade-up delay-3">
          <div className={`flex items-center gap-2 bg-white/[0.06] backdrop-blur-md border rounded-xl p-1.5 transition-all
            ${open && q ? 'border-brand/60 bg-white/[0.08]' : 'border-white/10'}`}>
            <div className="pl-3 text-silver shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"/>
              </svg>
            </div>
            <input
              value={query}
              onChange={e => { setQuery(e.target.value); setOpen(true) }}
              onFocus={() => q && setOpen(true)}
              onKeyDown={e => {
                if (e.key === 'Enter' && matchBrands.length > 0) handleSelect(matchBrands[0].slug)
                if (e.key === 'Escape') setOpen(false)
              }}
              placeholder="Search brands or models — Nexon EV, Fortuner, EV6…"
              className="w-full bg-transparent text-chrome placeholder-silver/50 py-3 pr-2 text-sm sm:text-base focus:outline-none"
              aria-label="Search car brands and models"
            />
            {query && (
              <button
                onClick={() => { setQuery(''); setOpen(false) }}
                className="px-2.5 py-1.5 text-xs font-semibold text-silver hover:text-brand transition-colors"
              >✕</button>
            )}
            <button
              onClick={() => { if (matchBrands.length > 0) handleSelect(matchBrands[0].slug) }}
              className="btn-red px-5 py-2.5 rounded-lg text-sm tracking-wide shrink-0"
            >
              Search
            </button>
          </div>

          {/* Live dropdown */}
          {open && q && (
            <div className="absolute left-0 right-0 mt-2 bg-charcoal rounded-xl border border-white/[0.08] shadow-2xl shadow-black/50 overflow-hidden z-30 max-h-80 overflow-y-auto">
              {!hasResults ? (
                <div className="p-4 text-sm text-silver text-center">
                  No matches for "<span className="text-chrome font-semibold">{q}</span>"
                </div>
              ) : (
                <>
                  {matchBrands.length > 0 && (
                    <>
                      <div className="px-4 pt-3 pb-1 text-[10px] font-bold uppercase tracking-widest text-brand">Brands</div>
                      {matchBrands.slice(0, 4).map(b => (
                        <button key={b.slug} onClick={() => handleSelect(b.slug)}
                          className="w-full px-4 py-2.5 flex items-center justify-between hover:bg-iron text-left transition-colors">
                          <span className="font-semibold text-chrome text-sm">{b.name}</span>
                          <span className="text-xs text-silver">{b.models.length} models →</span>
                        </button>
                      ))}
                    </>
                  )}
                  {matchModels.length > 0 && (
                    <>
                      <div className="px-4 pt-3 pb-1 text-[10px] font-bold uppercase tracking-widest text-amber border-t border-white/[0.06]">Models</div>
                      {matchModels.slice(0, 6).map(({ brand, model }) => (
                        <button key={`${brand.slug}-${model.name}`} onClick={() => handleSelect(brand.slug)}
                          className="w-full px-4 py-2.5 flex items-center justify-between hover:bg-iron text-left transition-colors">
                          <div>
                            <span className="font-semibold text-chrome text-sm">{model.name}</span>
                            <span className="text-xs text-silver ml-1.5">{model.year}</span>
                          </div>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${fuelClass(model.fuel)}`}>{model.fuel}</span>
                        </button>
                      ))}
                    </>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="mt-12 flex flex-wrap gap-8 animate-fade-up delay-4">
          {[
            ['10',  'Car Brands'],
            ['8',   '2026–27 Launches'],
            ['3',   'Fuel Types'],
            ['30+', 'Car Models'],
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

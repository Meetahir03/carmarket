import { useState, useRef, useEffect } from 'react'
import { BRANDS } from '../data/brands'
import { fuelClass } from '../utils/helpers'

export default function SearchBar({ onSelectBrand }) {
  const [query, setQuery] = useState('')
  const [open, setOpen]   = useState(false)
  const wrapRef           = useRef(null)

  /* close on outside click */
  useEffect(() => {
    const handler = (e) => { if (!wrapRef.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const q = query.trim().toLowerCase()
  const matchBrands = q ? BRANDS.filter(b => b.name.toLowerCase().includes(q)) : []
  const matchModels = q
    ? BRANDS.flatMap(b => b.models
        .filter(m => m.name.toLowerCase().includes(q) || m.fuel.toLowerCase().includes(q))
        .map(m => ({ brand: b, model: m })))
    : []

  const handleSelect = (slug) => {
    setQuery('')
    setOpen(false)
    onSelectBrand(slug)
  }

  return (
    <div ref={wrapRef} className="relative max-w-2xl mx-auto">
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
          placeholder="Search brands or models — Nexon EV, Fortuner, EV6…"
          className="w-full bg-transparent text-chrome placeholder-silver/50 py-3 pr-2 text-sm sm:text-base focus:outline-none"
          aria-label="Search car brands and models"
        />
        {query && (
          <button onClick={() => { setQuery(''); setOpen(false) }}
            className="px-3 py-1.5 text-xs font-semibold text-silver hover:text-brand transition-colors">✕</button>
        )}
        <button className="btn-red px-5 py-2.5 rounded-lg text-sm tracking-wide shrink-0">Search</button>
      </div>

      {/* Dropdown */}
      {open && q && (matchBrands.length > 0 || matchModels.length > 0) && (
        <div className="absolute left-0 right-0 mt-2 bg-charcoal rounded-xl border border-white/[0.08] shadow-2xl overflow-hidden z-30 max-h-80 overflow-y-auto">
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
        </div>
      )}

      {/* No results */}
      {open && q && matchBrands.length === 0 && matchModels.length === 0 && (
        <div className="absolute left-0 right-0 mt-2 bg-charcoal rounded-xl border border-white/[0.08] shadow-2xl overflow-hidden z-30 p-4 text-sm text-silver text-center">
          No matches for "<span className="text-chrome font-semibold">{q}</span>"
        </div>
      )}
    </div>
  )
}

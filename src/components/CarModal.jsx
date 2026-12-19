import { useEffect } from 'react'
import { fuelClass, IMG_FALLBACK } from '../utils/helpers'

export default function CarModal({ model, onClose }) {
  /* close on Escape */
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-charcoal border border-white/[0.08] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-up">

        {/* Image */}
        <div className="relative h-56 sm:h-64 overflow-hidden rounded-t-2xl">
          <img
            src={model.image}
            alt={model.name}
            onError={e => { e.target.src = IMG_FALLBACK }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg bg-black/60 hover:bg-brand text-chrome transition-colors"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
          <div className="absolute bottom-4 left-5">
            <div className="flex items-center gap-2 mb-1.5">
              <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md ${fuelClass(model.fuel)}`}>{model.fuel}</span>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-md bg-black/60 border border-white/10 text-chrome">{model.year}</span>
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">{model.name}</h2>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {/* Specs row */}
          <div className="grid grid-cols-3 gap-3">
            {[
              ['Price', model.price, 'text-brand'],
              ['Engine', model.engine, 'text-chrome'],
              [model.fuel === 'EV' ? 'Range' : 'Mileage', model.mileage, 'text-green-400'],
            ].map(([label, val, cls]) => (
              <div key={label} className="bg-iron rounded-lg p-3 border border-white/[0.06]">
                <p className="text-[10px] text-silver uppercase tracking-wider">{label}</p>
                <p className={`font-bold text-sm mt-0.5 leading-tight ${cls}`}>{val}</p>
              </div>
            ))}
          </div>

          {/* Pros & Cons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-green-950/40 border border-green-900/40 rounded-xl p-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-green-400 mb-3">Pros</h3>
              <ul className="space-y-2">
                {model.pros.map(p => (
                  <li key={p} className="flex items-start gap-2 text-sm text-chrome/90">
                    <span className="text-green-400 font-bold mt-0.5 shrink-0">✓</span>{p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-red-950/30 border border-red-900/30 rounded-xl p-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-brand mb-3">Cons</h3>
              <ul className="space-y-2">
                {model.cons.map(c => (
                  <li key={c} className="flex items-start gap-2 text-sm text-chrome/90">
                    <span className="text-brand font-bold mt-0.5 shrink-0">!</span>{c}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-iron border border-white/[0.08] hover:border-brand text-chrome font-semibold text-sm transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { BRAND_LOGOS } from '../data/brands'
import { fuelClass, IMG_FALLBACK } from '../utils/helpers'
import CarModal from './CarModal'
import ArticleModal from './ArticleModal'

export default function BrandPage({ brand, onBack }) {
  const [fuelFilter, setFuelFilter] = useState('All')
  const [sortOrder,  setSortOrder]  = useState('newest')
  const [openCar,    setOpenCar]    = useState(null)   // model index
  const [openArt,    setOpenArt]    = useState(null)   // article index
  const [openFaqs,   setOpenFaqs]   = useState({})

  // ── Filtered + sorted models ────────────────────────────────
  let models = [...brand.models]
  if (fuelFilter !== 'All') models = models.filter(m => m.fuel === fuelFilter)
  models.sort((a, b) => sortOrder === 'newest' ? b.year - a.year : a.year - b.year)

  const toggleFaq = (i) => setOpenFaqs(prev => ({ ...prev, [i]: !prev[i] }))

  return (
    <div className="animate-fade-in">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs sm:text-sm text-silver mb-8">
          <button onClick={onBack} className="flex items-center gap-1.5 hover:text-chrome font-semibold transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
            </svg>
            Home
          </button>
          <span className="text-white/20">/</span>
          <span className="text-brand font-bold">{brand.name}</span>
        </nav>

        {/* Brand Hero */}
        <div className="card rounded-2xl overflow-hidden mb-8">
          <div className="relative">
            <img
              src={brand.heroImage}
              alt={brand.name}
              onError={e => { e.target.src = IMG_FALLBACK }}
              className="w-full h-52 sm:h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-transparent" />
            <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-md bg-white/10 border border-white/15 text-silver">
                  {brand.country} · Est. {brand.founded}
                </span>
                {brand.fuels.map(f => (
                  <span key={f} className={`text-[10px] font-bold px-2.5 py-0.5 rounded-md ${fuelClass(f)}`}>{f}</span>
                ))}
              </div>
              <h1 className="font-display font-bold text-4xl sm:text-5xl text-white leading-tight">{brand.name}</h1>
              <p className="text-silver text-sm sm:text-base mt-1 max-w-2xl leading-relaxed">{brand.tagline}</p>
            </div>
            {/* Logo badge */}
            <div className="absolute top-5 right-5 w-16 h-16 rounded-xl bg-iron/80 border border-smoke flex items-center justify-center backdrop-blur-sm"
              dangerouslySetInnerHTML={{ __html: BRAND_LOGOS[brand.slug] || '' }}
            />
          </div>
        </div>

        {/* Filter + Sort toolbar */}
        <div className="card rounded-xl p-4 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-silver uppercase tracking-widest mr-1">Filter:</span>
            {['All','EV','Petrol','Diesel'].map(f => (
              <button
                key={f}
                onClick={() => setFuelFilter(f)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all border
                  ${fuelFilter === f
                    ? 'bg-brand border-brand text-white shadow-md shadow-brand/25'
                    : f === 'All'
                      ? 'border-white/10 text-silver hover:border-brand hover:text-chrome'
                      : `${fuelClass(f)} hover:opacity-80`}`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2.5">
            <label className="text-xs font-bold text-silver uppercase tracking-widest">Sort:</label>
            <select
              value={sortOrder}
              onChange={e => setSortOrder(e.target.value)}
              className="px-4 py-1.5 rounded-lg bg-iron border border-white/10 text-chrome text-xs font-bold focus:outline-none focus:border-brand cursor-pointer"
            >
              <option value="newest">New → Old</option>
              <option value="oldest">Old → New</option>
            </select>
          </div>
        </div>

        {/* Models grid */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-chrome">
              <span className="red-line">Model Lineup</span>
            </h2>
            <span className="text-xs text-silver font-semibold bg-iron px-3 py-1.5 rounded-lg border border-white/[0.06]">
              {models.length} of {brand.models.length} models
            </span>
          </div>

          {models.length === 0 ? (
            <div className="card rounded-2xl p-10 text-center text-silver">
              No models match the selected filter. Try <strong className="text-brand">All</strong>.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {models.map((model, i) => {
                const realIdx = brand.models.indexOf(model)
                return (
                  <article key={model.name}
                    className={`card rounded-xl overflow-hidden flex flex-col group animate-fade-up delay-${Math.min(i+1,5)}`}>
                    <div className="relative h-48 overflow-hidden bg-iron">
                      <img
                        src={model.image}
                        alt={model.name}
                        onError={e => { e.target.src = IMG_FALLBACK }}
                        className="model-img w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <span className={`absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-md ${fuelClass(model.fuel)}`}>
                        {model.fuel}
                      </span>
                      <span className="absolute top-3 right-3 text-[10px] font-bold px-2.5 py-1 rounded-md bg-black/60 text-chrome border border-white/10">
                        {model.year}
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-display font-bold text-xl text-chrome group-hover:text-brand transition-colors">
                          {model.name}
                        </h3>
                        <p className="text-brand font-bold text-lg mt-0.5">{model.price}</p>
                        <div className="grid grid-cols-2 gap-2 mt-4">
                          <div className="bg-iron rounded-lg p-3 border border-white/[0.05]">
                            <p className="text-[10px] text-silver uppercase tracking-wider">Powertrain</p>
                            <p className="text-chrome font-semibold text-xs mt-0.5 leading-snug">{model.engine}</p>
                          </div>
                          <div className="bg-iron rounded-lg p-3 border border-white/[0.05]">
                            <p className="text-[10px] text-silver uppercase tracking-wider">
                              {model.fuel === 'EV' ? 'Range' : 'Mileage'}
                            </p>
                            <p className="text-green-400 font-semibold text-xs mt-0.5">{model.mileage}</p>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => setOpenCar(realIdx)}
                        className="mt-5 w-full py-2.5 rounded-lg bg-iron border border-white/[0.08] hover:border-brand hover:bg-brand/10 text-chrome font-semibold text-sm transition-all"
                      >
                        View Full Specs
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </section>

        {/* Articles */}
        <section className="border-t border-white/[0.06] pt-14 mb-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber mb-2">Buyer Guides</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-chrome">
                <span className="red-line">In-Depth Articles</span>
              </h2>
            </div>
            <p className="text-sm text-silver max-w-sm leading-relaxed">
              Real-world comparisons and ownership insights to help you decide.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {brand.articles.map((art, i) => (
              <article
                key={art.title}
                onClick={() => setOpenArt(i)}
                className="card rounded-xl p-6 cursor-pointer group flex flex-col justify-between overflow-hidden"
              >
                <div className="read-bar mb-5" />
                <div>
                  <div className="flex items-center justify-between text-xs text-silver mb-3">
                    <span className="px-2.5 py-0.5 rounded-md bg-amber/10 border border-amber/20 text-amber font-bold">Guide</span>
                    <span>{art.readTime} · {art.date}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-chrome group-hover:text-brand transition-colors leading-snug">
                    {art.title}
                  </h3>
                  <p className="text-sm text-silver mt-3 leading-relaxed line-clamp-3">{art.body}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-end">
                  <span className="text-brand font-bold text-sm group-hover:text-amber transition-colors">Read Article →</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-white/[0.06] pt-14">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand mb-2">Quick Answers</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-chrome">
              <span className="red-line">FAQ</span>
            </h2>
          </div>
          <div className="space-y-3 max-w-3xl">
            {brand.faqs.map((faq, i) => (
              <div key={i} className={`card rounded-xl overflow-hidden ${openFaqs[i] ? 'faq-open' : ''}`}>
                <button
                  onClick={() => toggleFaq(i)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-display font-bold text-sm sm:text-base text-chrome hover:text-brand transition-colors"
                >
                  <span>{faq.q}</span>
                  <svg className="faq-chevron w-5 h-5 text-brand shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
                  </svg>
                </button>
                <div className="faq-answer px-5 text-sm text-silver leading-relaxed">
                  <p className="pb-4">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </section>

      {/* Modals */}
      {openCar !== null && (
        <CarModal model={brand.models[openCar]} onClose={() => setOpenCar(null)} />
      )}
      {openArt !== null && (
        <ArticleModal article={brand.articles[openArt]} brandName={brand.name} onClose={() => setOpenArt(null)} />
      )}
    </div>
  )
}

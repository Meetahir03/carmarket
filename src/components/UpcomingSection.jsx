import { UPCOMING, EVENTS } from '../data/brands'
import { IMG_FALLBACK } from '../utils/helpers'

export default function UpcomingSection({ onSelectBrand }) {
  return (
    <section id="upcoming" className="border-t border-white/[0.06] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber mb-2">2026 – 2027 Launch Radar</p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-chrome">
              <span className="red-line">Upcoming Cars</span>
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber/10 border border-amber/25 text-amber text-xs font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-amber animate-pulse-slow" />
            Live · Updated Dec 2026
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Cards */}
          <div id="events" className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {UPCOMING.map((item) => (
              <article key={item.title} className="card rounded-xl overflow-hidden flex flex-col group">
                <div className="relative h-44 overflow-hidden bg-iron">
                  <img
                    src={item.image}
                    alt={item.title}
                    onError={e => { e.target.src = IMG_FALLBACK }}
                    className="model-img w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <span className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-md bg-brand text-white tracking-wide">
                    {item.badge}
                  </span>
                  <span className="absolute bottom-3 left-3 text-xs font-bold text-white/80 tracking-wider">
                    {item.timeline}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] font-bold text-brand uppercase tracking-widest">{item.brand}</p>
                    <h3 className="font-display font-bold text-lg text-chrome mt-0.5 group-hover:text-brand transition-colors leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs text-silver mt-2 leading-relaxed">{item.summary}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs">
                    <span className="font-bold text-chrome">{item.price}</span>
                    <button
                      onClick={() => onSelectBrand(item.brandSlug)}
                      className="text-brand hover:text-amber font-bold transition-colors"
                    >
                      Full Details →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Events sidebar */}
          <aside className="card rounded-2xl p-6 h-fit">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-lg bg-brand/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-brand" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="3" y="4" width="18" height="18" rx="2"/>
                  <path d="M16 2v4M8 2v4M3 10h18"/>
                </svg>
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-chrome">Auto Events</h3>
                <p className="text-xs text-silver">Key dates to watch</p>
              </div>
            </div>

            <div className="timeline-wrap space-y-6 pl-1">
              {EVENTS.map((ev) => (
                <div key={ev.title} className="relative pl-7">
                  <span className="absolute left-0 top-1 w-5 h-5 rounded-full bg-iron border-2 border-brand flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand" />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand">{ev.date}</span>
                  <h4 className="font-display font-bold text-sm text-chrome mt-0.5">{ev.title}</h4>
                  <p className="text-xs text-silver mt-1 leading-relaxed">{ev.desc}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

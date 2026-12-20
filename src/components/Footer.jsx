import { BRANDS } from '../data/brands'

export default function Footer({ onSelectBrand, onNavigate, onBlog }) {
  return (
    <footer className="border-t border-white/[0.06] bg-charcoal mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center">
              <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/>
                <circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>
              </svg>
            </div>
            <span className="font-display font-bold text-xl text-chrome">
              car<span className="text-brand">Mar</span>Ket
            </span>
          </div>
          <p className="text-silver text-sm leading-relaxed">
            India's sharpest guide to car brands, real specs, and upcoming launches — no fluff, no paid reviews.
          </p>
          <div className="mt-5">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex p-2 rounded-lg bg-iron border border-white/[0.06] text-silver hover:text-chrome hover:border-brand transition-all"
              aria-label="GitHub"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Popular brands */}
        <div>
          <h3 className="text-xs font-bold text-chrome uppercase tracking-widest mb-4">Popular Brands</h3>
          <div className="flex flex-wrap gap-2 text-xs">
            {BRANDS.slice(0, 8).map(b => (
              <button
                key={b.slug}
                onClick={() => onSelectBrand(b.slug)}
                className="px-2.5 py-1 rounded-md bg-iron border border-white/[0.08] hover:border-brand hover:text-chrome text-silver font-semibold transition-all"
              >
                {b.name}
              </button>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-xs font-bold text-chrome uppercase tracking-widest mb-4">Quick Links</h3>
          <ul className="space-y-2.5 text-sm text-silver">
            {[
              ['brands', 'All 10 Car Brands'],
              ['upcoming', 'Upcoming 2026–27 Cars'],
              ['events', 'Auto Events Timeline'],
            ].map(([s, l]) => (
              <li key={s}>
                <button onClick={() => onNavigate(s)} className="hover:text-chrome hover:text-brand transition-colors">
                  {l}
                </button>
              </li>
            ))}
            <li>
              <button onClick={onBlog} className="hover:text-chrome hover:text-brand transition-colors flex items-center gap-1.5">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                </svg>
                Car Blog
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/[0.06] py-5 text-center text-xs text-silver/40">
        © 2026 carMarKet · Prices and timelines are indicative estimates · Built for GitHub Pages
      </div>
    </footer>
  )
}

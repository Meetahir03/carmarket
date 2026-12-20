import { useState } from 'react'

export default function Navbar({ onNavigate, onBlog }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const go = (section) => {
    setMenuOpen(false)
    onNavigate(section)
  }

  const goBlog = () => {
    setMenuOpen(false)
    onBlog()
  }

  return (
    <header className="sticky top-0 z-50 bg-carbon/90 backdrop-blur-xl border-b border-white/[0.06]">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">

        {/* Logo */}
        <button onClick={() => go(null)} className="flex items-center gap-2.5 group shrink-0">
          <div className="w-9 h-9 rounded-lg bg-brand flex items-center justify-center shadow-lg shadow-brand/30">
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/>
              <circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>
            </svg>
          </div>
          <span className="font-display font-bold text-2xl tracking-wide text-chrome group-hover:text-white transition-colors">
            car<span className="text-brand">Mar</span>Ket
          </span>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7 text-sm font-semibold text-silver">
          <button onClick={() => go('brands')}   className="nav-link hover:text-chrome transition-colors">Brands</button>
          <button onClick={() => go('upcoming')} className="nav-link hover:text-chrome transition-colors">Upcoming</button>
          <button onClick={() => go('events')}   className="nav-link hover:text-chrome transition-colors">Auto Events</button>
          <button onClick={goBlog}               className="nav-link hover:text-chrome transition-colors flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
            </svg>
            Blog
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={goBlog} className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/10 hover:border-brand text-silver hover:text-chrome text-sm font-semibold transition-all">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
            </svg>
            Blog
          </button>
          <button onClick={() => go('brands')} className="btn-red px-5 py-2 rounded-lg text-sm tracking-wide">
            Explore Brands
          </button>
          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(o => !o)}
            className="md:hidden p-2 rounded-lg text-silver hover:text-chrome hover:bg-iron transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
                : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/>}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`md:hidden border-t border-white/[0.06] bg-charcoal overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-56' : 'max-h-0'}`}>
        <div className="px-4 py-4 space-y-1">
          {[['brands','Brands'],['upcoming','Upcoming Cars'],['events','Auto Events']].map(([s,l]) => (
            <button key={s} onClick={() => go(s)}
              className="w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold text-silver hover:text-chrome hover:bg-iron transition-colors">
              {l}
            </button>
          ))}
          <button onClick={goBlog}
            className="w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold text-brand hover:text-chrome hover:bg-iron transition-colors flex items-center gap-2">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
            </svg>
            Blog
          </button>
        </div>
      </div>
    </header>
  )
}

import { useState, useEffect, useRef } from 'react'
import Navbar         from './components/Navbar'
import Hero           from './components/Hero'
import SearchBar      from './components/SearchBar'
import BrandsGrid     from './components/BrandsGrid'
import UpcomingSection from './components/UpcomingSection'
import StatsStrip     from './components/StatsStrip'
import BrandPage      from './components/BrandPage'
import Footer         from './components/Footer'
import { BRANDS }     from './data/brands'

export default function App() {
  const [view,         setView]        = useState('home')   // 'home' | 'brand'
  const [activeBrand,  setActiveBrand] = useState(null)
  const [searchQuery,  setSearchQuery] = useState('')
  const brandsRef   = useRef(null)
  const upcomingRef = useRef(null)
  const eventsRef   = useRef(null)

  /* update document title */
  useEffect(() => {
    if (view === 'brand' && activeBrand) {
      document.title = `${activeBrand.name} Cars, Prices & Specs | carMarKet`
    } else {
      document.title = "carMarKet — India's Premier Car Discovery Platform"
    }
  }, [view, activeBrand])

  const openBrand = (slug) => {
    const brand = BRANDS.find(b => b.slug === slug)
    if (!brand) return
    setActiveBrand(brand)
    setView('brand')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goHome = (section = null) => {
    setView('home')
    setActiveBrand(null)
    if (section) {
      /* Wait for home view to mount then scroll */
      setTimeout(() => {
        const map = { brands: brandsRef, upcoming: upcomingRef, events: eventsRef }
        map[section]?.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 80)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  /* Hero search handler — if query matches brand, open it; else scroll to brands */
  const handleSearch = (q) => {
    setSearchQuery(q)
    if (!q) return
    const found = BRANDS.find(b =>
      b.name.toLowerCase().includes(q.toLowerCase()) ||
      b.models.some(m => m.name.toLowerCase().includes(q.toLowerCase()))
    )
    if (found) openBrand(found.slug)
  }

  /* Scroll targets refs (passed down) */
  const sectionRef = { brands: brandsRef, upcoming: upcomingRef, events: eventsRef }

  return (
    <div className="min-h-screen flex flex-col bg-carbon text-chrome">
      <Navbar onNavigate={goHome} />

      <main className="flex-1">
        {view === 'home' && (
          <div className="animate-fade-in">
            <Hero onSearch={handleSearch} onNavigate={goHome} />

            {/* Global search bar below hero */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20 mb-10">
              <SearchBar onSelectBrand={openBrand} />
            </div>

            <div ref={brandsRef}>
              <BrandsGrid onSelectBrand={openBrand} />
            </div>

            <div ref={upcomingRef}>
              <UpcomingSection onSelectBrand={openBrand} />
            </div>

            <StatsStrip />
          </div>
        )}

        {view === 'brand' && activeBrand && (
          <BrandPage
            brand={activeBrand}
            onBack={() => goHome()}
          />
        )}
      </main>

      <Footer onSelectBrand={openBrand} onNavigate={goHome} />
    </div>
  )
}

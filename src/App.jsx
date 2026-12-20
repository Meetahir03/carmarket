import { useState, useEffect, useRef } from 'react'
import Navbar          from './components/Navbar'
import Hero            from './components/Hero'
import SearchBar       from './components/SearchBar'
import BrandsGrid      from './components/BrandsGrid'
import UpcomingSection from './components/UpcomingSection'
import StatsStrip      from './components/StatsStrip'
import BrandPage       from './components/BrandPage'
import BlogPage        from './components/BlogPage'
import BlogPostPage    from './components/BlogPostPage'
import Footer          from './components/Footer'
import { BRANDS }      from './data/brands'

// view: 'home' | 'brand' | 'blog' | 'post'
export default function App() {
  const [view,        setView]        = useState('home')
  const [activeBrand, setActiveBrand] = useState(null)
  const [activePost,  setActivePost]  = useState(null)

  const brandsRef   = useRef(null)
  const upcomingRef = useRef(null)
  const eventsRef   = useRef(null)

  /* Document title */
  useEffect(() => {
    const titles = {
      home:  "carMarKet — India's Premier Car Discovery Platform",
      blog:  'Car Blog — carMarKet',
      post:  'Blog — carMarKet',
      brand: activeBrand ? `${activeBrand.name} Cars, Prices & Specs | carMarKet` : 'carMarKet',
    }
    document.title = titles[view] || titles.home
  }, [view, activeBrand])

  /* ── Navigation helpers ──────────────────────────────── */
  const openBrand = (slug) => {
    const brand = BRANDS.find(b => b.slug === slug)
    if (!brand) return
    setActiveBrand(brand)
    setView('brand')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openBlog = () => {
    setView('blog')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openPost = (id) => {
    setActivePost(id)
    setView('post')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goHome = (section = null) => {
    setView('home')
    setActiveBrand(null)
    setActivePost(null)
    if (section) {
      setTimeout(() => {
        const map = { brands: brandsRef, upcoming: upcomingRef, events: eventsRef }
        map[section]?.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 80)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleSearch = (q) => {
    if (!q) return
    const found = BRANDS.find(b =>
      b.name.toLowerCase().includes(q.toLowerCase()) ||
      b.models.some(m => m.name.toLowerCase().includes(q.toLowerCase()))
    )
    if (found) openBrand(found.slug)
  }

  return (
    <div className="min-h-screen flex flex-col bg-carbon text-chrome">
      <Navbar onNavigate={goHome} onBlog={openBlog} />

      <main className="flex-1">

        {/* HOME */}
        {view === 'home' && (
          <div className="animate-fade-in">
            <Hero onSearch={handleSearch} onNavigate={goHome} />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20 mb-10">
              <SearchBar onSelectBrand={openBrand} />
            </div>
            <div ref={brandsRef}><BrandsGrid onSelectBrand={openBrand} /></div>
            <div ref={upcomingRef}><UpcomingSection onSelectBrand={openBrand} /></div>
            <StatsStrip />

            {/* Blog teaser strip */}
            <BlogTeaser onOpenBlog={openBlog} onOpenPost={openPost} />
          </div>
        )}

        {/* BRAND DETAIL */}
        {view === 'brand' && activeBrand && (
          <BrandPage brand={activeBrand} onBack={() => goHome()} />
        )}

        {/* BLOG LIST */}
        {view === 'blog' && (
          <BlogPage onOpenPost={openPost} />
        )}

        {/* BLOG POST */}
        {view === 'post' && activePost && (
          <BlogPostPage
            postId={activePost}
            onBack={openBlog}
            onOpenPost={openPost}
          />
        )}

      </main>

      <Footer onSelectBrand={openBrand} onNavigate={goHome} onBlog={openBlog} />
    </div>
  )
}

/* ── Blog teaser on homepage ─────────────────────────────── */
import { BLOGS } from './data/blogs'
import { IMG_FALLBACK } from './utils/helpers'

function BlogTeaser({ onOpenBlog, onOpenPost }) {
  const preview = BLOGS.slice(0, 3)
  return (
    <section className="border-t border-white/[0.06] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand mb-2">The carMarKet Journal</p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-chrome">
              <span className="red-line">Latest Blog</span>
            </h2>
          </div>
          <button
            onClick={onOpenBlog}
            className="btn-red px-6 py-2.5 rounded-lg text-sm tracking-wide self-start sm:self-auto"
          >
            All Articles →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {preview.map((blog, i) => (
            <article
              key={blog.id}
              onClick={() => onOpenPost(blog.id)}
              className={`card rounded-xl overflow-hidden flex flex-col cursor-pointer group animate-fade-up delay-${i + 1}`}
            >
              <div className="relative h-44 overflow-hidden bg-iron">
                <img
                  src={blog.coverImage}
                  alt={blog.title}
                  onError={e => { e.target.src = IMG_FALLBACK }}
                  className="model-img w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-md bg-brand text-white">
                  {blog.category}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <h3 className="font-display font-bold text-lg text-chrome group-hover:text-brand transition-colors leading-snug">
                  {blog.title}
                </h3>
                <div className="mt-4 flex items-center justify-between text-xs text-silver">
                  <span>{blog.date}</span>
                  <span className="text-brand font-bold group-hover:text-amber transition-colors">Read →</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

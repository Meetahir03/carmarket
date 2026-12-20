import { useState } from 'react'
import { BLOGS, CATEGORIES } from '../data/blogs'
import { IMG_FALLBACK } from '../utils/helpers'

export default function BlogPage({ onOpenPost }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = BLOGS.filter(b => {
    const matchCat = activeCategory === 'All' || b.category === activeCategory
    const q = searchQuery.toLowerCase()
    const matchSearch = !q ||
      b.title.toLowerCase().includes(q) ||
      b.excerpt.toLowerCase().includes(q) ||
      b.tags.some(t => t.toLowerCase().includes(q))
    return matchCat && matchSearch
  })

  const featured = BLOGS[0]
  const rest = filtered.filter(b => b.id !== featured.id)

  return (
    <div className="animate-fade-in">

      {/* ── Page Header ───────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-white/[0.06] py-16 sm:py-20">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="absolute top-0 left-0 w-96 h-96 bg-brand/8 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand mb-3">The carMarKet Journal</p>
          <h1 className="font-display font-bold text-5xl sm:text-6xl text-chrome mb-4 leading-tight">
            <span className="red-line">Car Blog</span>
          </h1>
          <p className="text-silver text-base sm:text-lg max-w-xl leading-relaxed">
            Buying guides, comparisons, road trip diaries, aur EV reviews — seedha, bina sponsored content ke.
          </p>

          {/* Search */}
          <div className="mt-8 max-w-md">
            <div className="flex items-center gap-2 bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3
              focus-within:border-brand/60 focus-within:bg-white/[0.08] transition-all">
              <svg className="w-4 h-4 text-silver shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"/>
              </svg>
              <input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                className="bg-transparent text-chrome placeholder-silver/40 text-sm focus:outline-none w-full"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="text-silver hover:text-brand transition-colors text-xs">✕</button>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* ── Category Filter ────────────────────────────── */}
        <div className="flex flex-wrap gap-2 mb-12">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all border
                ${activeCategory === cat
                  ? 'bg-brand border-brand text-white shadow-md shadow-brand/25'
                  : 'border-white/10 text-silver hover:border-brand/50 hover:text-chrome'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ── Featured Post ──────────────────────────────── */}
        {activeCategory === 'All' && !searchQuery && (
          <div className="mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand mb-5">Featured</p>
            <article
              onClick={() => onOpenPost(featured.id)}
              className="card rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 cursor-pointer group"
            >
              <div className="relative h-64 lg:h-auto overflow-hidden">
                <img
                  src={featured.coverImage}
                  alt={featured.title}
                  onError={e => { e.target.src = IMG_FALLBACK }}
                  className="model-img w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-black/60 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 text-[10px] font-bold px-3 py-1 rounded-md bg-brand text-white tracking-wide">
                  {featured.category}
                </span>
              </div>
              <div className="p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {featured.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-silver">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-chrome group-hover:text-brand transition-colors leading-snug">
                    {featured.title}
                  </h2>
                  <p className="text-silver text-sm mt-3 leading-relaxed line-clamp-3">{featured.excerpt}</p>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-silver">
                    <span className="w-7 h-7 rounded-full bg-brand/20 border border-brand/30 flex items-center justify-center text-brand font-bold text-[10px]">CM</span>
                    <span>{featured.author}</span>
                    <span className="text-white/20">·</span>
                    <span>{featured.date}</span>
                    <span className="text-white/20">·</span>
                    <span>{featured.readTime} read</span>
                  </div>
                  <span className="text-brand font-bold text-sm group-hover:text-amber transition-colors">Read →</span>
                </div>
              </div>
            </article>
          </div>
        )}

        {/* ── Posts Grid ─────────────────────────────────── */}
        {filtered.length === 0 ? (
          <div className="card rounded-2xl p-14 text-center text-silver">
            <p className="text-4xl mb-3">🔍</p>
            <p className="font-display font-bold text-xl text-chrome mb-1">Koi article nahi mila</p>
            <p className="text-sm">Try a different category ya search term.</p>
          </div>
        ) : (
          <>
            {(activeCategory !== 'All' || searchQuery) ? null : (
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-silver mb-6">All Articles</p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {(activeCategory === 'All' && !searchQuery ? rest : filtered).map((blog, i) => (
                <BlogCard key={blog.id} blog={blog} index={i} onOpen={() => onOpenPost(blog.id)} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function BlogCard({ blog, index, onOpen }) {
  return (
    <article
      onClick={onOpen}
      className={`card rounded-xl overflow-hidden flex flex-col cursor-pointer group animate-fade-up delay-${Math.min(index + 1, 6)}`}
    >
      <div className="relative h-48 overflow-hidden bg-iron">
        <img
          src={blog.coverImage}
          alt={blog.title}
          onError={e => { e.target.src = IMG_FALLBACK }}
          className="model-img w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <span className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-md bg-brand text-white tracking-wide">
          {blog.category}
        </span>
        <span className="absolute bottom-3 right-3 text-[10px] font-semibold text-white/70 bg-black/40 px-2 py-0.5 rounded-md">
          {blog.readTime} read
        </span>
      </div>
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-display font-bold text-lg text-chrome group-hover:text-brand transition-colors leading-snug">
            {blog.title}
          </h3>
          <p className="text-xs text-silver mt-2 leading-relaxed line-clamp-2">{blog.excerpt}</p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {blog.tags.slice(0, 2).map(tag => (
              <span key={tag} className="text-[9px] font-semibold px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-silver/70">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-silver">
          <span>{blog.date}</span>
          <span className="text-brand font-bold group-hover:text-amber transition-colors">Read →</span>
        </div>
      </div>
    </article>
  )
}

import { BLOGS } from '../data/blogs'
import { IMG_FALLBACK } from '../utils/helpers'

export default function BlogPostPage({ postId, onBack, onOpenPost }) {
  const post = BLOGS.find(b => b.id === postId)
  if (!post) return null

  const related = BLOGS.filter(b => b.id !== postId && b.tags.some(t => post.tags.includes(t))).slice(0, 3)

  return (
    <div className="animate-fade-in">

      {/* ── Cover Image ───────────────────────────────────── */}
      <div className="relative h-72 sm:h-96 overflow-hidden">
        <img
          src={post.coverImage}
          alt={post.title}
          onError={e => { e.target.src = IMG_FALLBACK }}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-carbon/50 to-transparent" />

        {/* Back button */}
        <button
          onClick={onBack}
          className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 rounded-lg bg-black/60 backdrop-blur-sm border border-white/10 text-chrome hover:border-brand transition-all text-sm font-semibold"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
          </svg>
          Back
        </button>

        {/* Category badge */}
        <span className="absolute top-6 right-6 text-[10px] font-bold px-3 py-1 rounded-md bg-brand text-white tracking-wide">
          {post.category}
        </span>
      </div>

      {/* ── Article Body ──────────────────────────────────── */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10 pb-20">

        {/* Title block */}
        <div className="mb-10">
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-chrome leading-tight mb-3">
            {post.title}
          </h1>
          <p className="text-silver text-base sm:text-lg leading-relaxed mb-5">{post.subtitle}</p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-silver border-t border-white/[0.06] pt-5">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-brand/20 border border-brand/30 flex items-center justify-center text-brand font-bold text-[10px]">CM</span>
              <span className="font-semibold text-chrome">{post.author}</span>
            </div>
            <span className="text-white/20">·</span>
            <span>{post.date}</span>
            <span className="text-white/20">·</span>
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
              </svg>
              {post.readTime} read
            </span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {post.tags.map(tag => (
              <span key={tag} className="text-[10px] font-semibold px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-silver">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Content blocks */}
        <div className="space-y-6">
          {post.content.map((block, i) => {
            if (block.type === 'heading') return (
              <h2 key={i} className="font-display font-bold text-2xl sm:text-3xl text-chrome mt-10 leading-snug">
                <span className="red-line">{block.text}</span>
              </h2>
            )
            if (block.type === 'callout') return (
              <div key={i} className="bg-brand/8 border border-brand/20 rounded-xl px-5 py-4 text-sm text-chrome leading-relaxed">
                {block.text}
              </div>
            )
            return (
              <p key={i} className="text-silver text-base leading-relaxed">
                {block.text}
              </p>
            )
          })}
        </div>

        {/* Share / divider */}
        <div className="mt-14 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-silver">
            Helpful laga? Share karo dosto ke saath. 🚗
          </p>
          <button
            onClick={onBack}
            className="btn-red px-5 py-2.5 rounded-lg text-sm tracking-wide"
          >
            ← More Articles
          </button>
        </div>
      </div>

      {/* ── Related Posts ─────────────────────────────────── */}
      {related.length > 0 && (
        <div className="border-t border-white/[0.06] bg-charcoal py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand mb-6">Related Articles</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map(blog => (
                <article
                  key={blog.id}
                  onClick={() => onOpenPost(blog.id)}
                  className="card rounded-xl overflow-hidden flex flex-col cursor-pointer group"
                >
                  <div className="relative h-40 overflow-hidden bg-iron">
                    <img
                      src={blog.coverImage}
                      alt={blog.title}
                      onError={e => { e.target.src = IMG_FALLBACK }}
                      className="model-img w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 text-[10px] font-bold px-2 py-0.5 rounded-md bg-brand text-white">
                      {blog.category}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-bold text-base text-chrome group-hover:text-brand transition-colors leading-snug">
                      {blog.title}
                    </h3>
                    <div className="mt-3 flex items-center justify-between text-xs text-silver">
                      <span>{blog.readTime} read</span>
                      <span className="text-brand font-bold">Read →</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

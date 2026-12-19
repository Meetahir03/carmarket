import { useEffect } from 'react'

export default function ArticleModal({ article, brandName, onClose }) {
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
      <div className="bg-charcoal border border-white/[0.08] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-up">
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div className="flex-1">
              <span className="text-[10px] font-bold px-3 py-1 rounded-md bg-brand/10 border border-brand/20 text-brand">
                {brandName} · Buyer Guide
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-chrome mt-3 leading-tight">
                {article.title}
              </h2>
              <p className="text-xs text-silver mt-2">{article.date} · {article.readTime} read</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-iron hover:bg-brand text-silver hover:text-white transition-all shrink-0"
              aria-label="Close"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>

          <div className="border-t border-white/[0.06] pt-6 space-y-5 text-silver text-sm sm:text-base leading-relaxed">
            <h3 className="font-display font-bold text-lg text-chrome">Overview</h3>
            <p>{article.body}</p>
            <h3 className="font-display font-bold text-lg text-chrome">Key Takeaways</h3>
            <p>
              When evaluating {brandName} models, weigh your daily commute distance, charging or fuel access,
              service availability in your city, and 5-year total cost of ownership — not just the sticker price.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

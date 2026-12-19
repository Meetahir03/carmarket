const STATS = [
  ['100%', 'Original Content'],
  ['0',    'Paid Promotions'],
  ['2027', 'Data Current To'],
  ['∞',   'Free Forever'],
]

export default function StatsStrip() {
  return (
    <section className="border-t border-white/[0.06] py-14 bg-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {STATS.map(([n, l]) => (
            <div key={l}>
              <div className="stat-number text-4xl mb-1">{n}</div>
              <p className="text-xs text-silver uppercase tracking-widest font-semibold">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

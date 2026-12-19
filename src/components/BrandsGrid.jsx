import { BRANDS, BRAND_LOGOS } from '../data/brands'
import { fuelClass } from '../utils/helpers'

export default function BrandsGrid({ onSelectBrand }) {
  return (
    <section id="brands" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand mb-2">Browse Manufacturers</p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-chrome">
            <span className="red-line">All Car Brands</span>
          </h2>
        </div>
        <p className="text-sm text-silver max-w-sm leading-relaxed">
          Click any brand to explore full model lineups, filter by fuel type, and read in-depth buying guides.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {BRANDS.map((brand, i) => (
          <button
            key={brand.slug}
            onClick={() => onSelectBrand(brand.slug)}
            className={`card rounded-xl p-5 text-center group flex flex-col items-center gap-3 cursor-pointer
              animate-fade-up delay-${Math.min(i + 1, 6)}`}
          >
            {/* Logo */}
            <div className="w-16 h-16 rounded-xl bg-steel border border-smoke flex items-center justify-center
              group-hover:border-brand/40 group-hover:bg-iron transition-all"
              dangerouslySetInnerHTML={{ __html: BRAND_LOGOS[brand.slug] || '' }}
            />
            <div>
              <h3 className="font-display font-bold text-sm text-chrome group-hover:text-brand transition-colors leading-tight">
                {brand.name}
              </h3>
              <p className="text-[11px] text-silver mt-0.5">{brand.models.length} models</p>
            </div>
            <div className="flex flex-wrap justify-center gap-1">
              {brand.fuels.map(f => (
                <span key={f} className={`text-[9px] font-bold px-2 py-0.5 rounded-md ${fuelClass(f)}`}>{f}</span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}

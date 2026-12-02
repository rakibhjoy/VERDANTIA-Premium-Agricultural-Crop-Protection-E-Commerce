import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { RevealText, FadeUp } from '../components/MotionPrimitives';

export default function CategoriesPage() {
  return (
    <div className="pt-20 bg-ivory min-h-screen">
      <section className="bg-forest text-ivory py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] uppercase tracking-eyebrow text-gold mb-3">
            Complete Directory
          </p>
          <RevealText as="h1" className="font-serif text-5xl sm:text-6xl leading-tight">
            Ten Agricultural Divisions
          </RevealText>
          <p className="text-sm sm:text-base text-ivory/75 max-w-2xl mt-4">
            Every category is curated with verified formulations, clear active ingredients, and
            field-tested recommendations for Bangladesh’s diverse agro-ecological zones.
          </p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="grid md:grid-cols-2 gap-8">
          {CATEGORIES.map((cat, idx) => {
            const count = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
            return (
              <FadeUp key={cat.id} delay={(idx % 4) * 0.06}>
                <Link
                  to={`/shop?category=${cat.id}`}
                  className="group grid sm:grid-cols-12 bg-cream/65 border border-forest/10 overflow-hidden hover:border-forest/35 transition-colors h-full"
                >
                  <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto overflow-hidden bg-forest">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-expo group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 bg-forest/90 text-gold font-mono text-[10px] px-2.5 py-1">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="sm:col-span-7 p-7 flex flex-col justify-between">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-eyebrow text-emerald-brand">
                        {cat.featuredTag}
                      </p>
                      <h2 className="font-serif text-3xl text-forest mt-1.5 group-hover:text-emerald-brand transition-colors">
                        {cat.name}
                      </h2>
                      <p className="text-sm text-charcoal/75 mt-3 leading-relaxed">
                        {cat.shortDesc}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-forest/10 flex items-center justify-between text-xs">
                      <span className="font-mono text-charcoal/60">
                        {count > 0 ? `${count} Featured Solutions` : 'Explore Range'}
                      </span>
                      <span className="font-semibold text-forest group-hover:text-emerald-brand inline-flex items-center gap-1">
                        View Division <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </FadeUp>
            );
          })}
        </div>
      </section>
    </div>
  );
}


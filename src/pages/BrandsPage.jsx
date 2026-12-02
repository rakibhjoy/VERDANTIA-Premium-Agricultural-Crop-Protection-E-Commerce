import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { BRANDS, PRODUCTS } from '../data/catalog';
import { RevealText, FadeUp } from '../components/MotionPrimitives';

export default function BrandsPage() {
  return (
    <div className="pt-20 bg-ivory min-h-screen">
      <section className="bg-forest text-ivory py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] uppercase tracking-eyebrow text-gold mb-3">
            Direct Manufacturer Partnerships
          </p>
          <RevealText as="h1" className="font-serif text-5xl sm:text-6xl leading-tight">
            Authorized Agricultural Brands
          </RevealText>
          <p className="text-sm sm:text-base text-ivory/75 max-w-2xl mt-4">
            We source exclusively from licensed national and international agricultural science
            leaders, ensuring every batch carries verifiable lot numbers and factory seals.
          </p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BRANDS.map((brand, idx) => {
            const count = PRODUCTS.filter((p) => p.brandId === brand.id).length;
            return (
              <FadeUp
                key={brand.id}
                delay={idx * 0.06}
                className="bg-cream/65 border border-forest/10 p-8 flex flex-col justify-between hover:border-forest/35 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-emerald-brand mb-4">
                    <span>{brand.origin}</span>
                    <ShieldCheck className="w-4 h-4 text-gold" />
                  </div>
                  <h2 className="font-serif text-3xl text-forest">{brand.name}</h2>
                  <p className="font-mono text-[11px] text-charcoal/60 mt-1.5">{brand.specialty}</p>
                  <p className="text-sm text-charcoal/75 leading-relaxed mt-4">{brand.description}</p>
                </div>

                <div className="mt-8 pt-4 border-t border-forest/10 flex items-center justify-between text-xs">
                  <span className="font-mono text-charcoal/60">{count} Verified Formulations</span>
                  <Link
                    to={`/shop?brand=${brand.id}`}
                    className="font-semibold text-forest hover:text-emerald-brand inline-flex items-center gap-1"
                  >
                    Shop Brand <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </section>
    </div>
  );
}


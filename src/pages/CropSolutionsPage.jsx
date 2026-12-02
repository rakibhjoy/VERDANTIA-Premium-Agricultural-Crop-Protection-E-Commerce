import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FlaskConical } from 'lucide-react';
import { CROP_SOLUTIONS, PRODUCTS, formatBDT } from '../data/catalog';
import { RevealText, FadeUp } from '../components/MotionPrimitives';
import { useStore } from '../context/StoreContext';

export default function CropSolutionsPage() {
  const { addToCart } = useStore();

  return (
    <div className="pt-20 bg-ivory min-h-screen">
      <section className="bg-forest text-ivory py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] uppercase tracking-eyebrow text-gold mb-3">
            Stage-Wise Agronomy
          </p>
          <RevealText as="h1" className="font-serif text-5xl sm:text-6xl leading-tight">
            Crop Protection & Nutrition Programs
          </RevealText>
          <p className="text-sm sm:text-base text-ivory/75 max-w-2xl mt-4">
            Complete seasonal protocols engineered by our agronomists for Bangladesh’s highest-value
            paddy, orchard, and winter vegetable crops.
          </p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-16 lg:py-24 space-y-20">
        {CROP_SOLUTIONS.map((sol, idx) => (
          <FadeUp key={sol.id} delay={idx * 0.06} className="grid lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 relative min-h-[340px] bg-forest text-ivory overflow-hidden">
              <img src={sol.image} alt={sol.crop} className="w-full h-full object-cover opacity-85" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/35 to-transparent" />
              <div className="absolute bottom-7 left-7 right-7">
                <span className="inline-block bg-gold text-forest font-mono text-[10px] font-bold uppercase tracking-wider px-3 py-1 mb-3">
                  {sol.yieldLift}
                </span>
                <h2 className="font-serif text-4xl">{sol.crop}</h2>
                <p className="text-xs text-ivory/80 mt-1">{sol.subtitle}</p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-cream/65 border border-forest/10 p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="text-sm text-charcoal/80 leading-relaxed mb-7">{sol.summary}</p>
                <div className="space-y-4">
                  {sol.stages.map((st) => {
                    const product = PRODUCTS.find((p) => p.id === st.productId);
                    return (
                      <div
                        key={st.stage}
                        className="bg-ivory border border-forest/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-brand">
                            {st.stage}
                          </p>
                          <p className="text-xs text-charcoal/70 mt-0.5">{st.focus}</p>
                          {product && (
                            <Link
                              to={`/product/${product.id}`}
                              className="font-serif text-xl text-forest hover:text-emerald-brand inline-flex items-center gap-1 mt-1"
                            >
                              {product.name} <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                          )}
                        </div>
                        {product && (
                          <div className="flex items-center gap-3 shrink-0">
                            <span className="font-mono text-sm font-semibold text-forest">
                              {formatBDT(product.price)}
                            </span>
                            <button
                              type="button"
                              onClick={() => addToCart(product.id, 1, product.defaultPack)}
                              className="px-4 py-2 bg-forest text-ivory hover:bg-emerald-brand text-[11px] font-semibold uppercase tracking-wider transition-colors"
                            >
                              Add
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="mt-7 pt-5 border-t border-forest/10 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-forest font-medium">
                  <FlaskConical className="w-4 h-4 text-emerald-brand" /> Need a custom soil-test dosage?
                </span>
                <Link to="/contact" className="font-semibold text-emerald-brand hover:underline">
                  Consult an Agronomist
                </Link>
              </div>
            </div>
          </FadeUp>
        ))}
      </section>
    </div>
  );
}


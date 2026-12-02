import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/catalog';
import ProductCard from '../components/ProductCard';

export default function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="pt-20 bg-ivory min-h-screen">
      <section className="bg-forest text-ivory py-14 lg:py-18">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] uppercase tracking-eyebrow text-gold mb-2">
            Saved Collection
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl">Your Wishlist ({savedProducts.length})</h1>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-14 lg:py-20">
        {savedProducts.length === 0 ? (
          <div className="bg-cream/65 border border-forest/10 p-16 text-center max-w-xl mx-auto">
            <Heart className="w-10 h-10 text-forest/30 mx-auto mb-4" strokeWidth={1.3} />
            <h2 className="font-serif text-3xl text-forest">No saved items yet</h2>
            <p className="text-sm text-charcoal/70 mt-2">
              Save crop protection bottles, fertilizers, and hybrid seeds for your next season.
            </p>
            <Link
              to="/shop"
              className="inline-block mt-6 bg-forest text-ivory hover:bg-emerald-brand px-8 py-3.5 text-xs font-bold uppercase tracking-wider"
            >
              Browse Catalog
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {savedProducts.map((p, idx) => (
              <ProductCard key={p.id} product={p} variant="editorial" index={idx} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}


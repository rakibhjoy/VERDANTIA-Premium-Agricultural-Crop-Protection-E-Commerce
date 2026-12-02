import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingBag, Star, ArrowUpRight } from 'lucide-react';
import { formatBDT } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { EASE_EXPO } from './MotionPrimitives';

export default function ProductCard({ product, variant = 'editorial', index = 0 }) {
  const { addToCart, toggleWishlist, wishlist, setQuickViewProduct } = useStore();
  const isWishlisted = wishlist.includes(product.id);

  if (variant === 'featured-wide') {
    return (
      <motion.article
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.75, delay: index * 0.08, ease: EASE_EXPO }}
        className="group grid md:grid-cols-12 bg-cream/65 border border-forest/10 overflow-hidden"
      >
        <div className="md:col-span-6 relative aspect-[4/4] md:aspect-auto overflow-hidden bg-cream">
          <Link to={`/product/${product.id}`} className="block w-full h-full">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 ease-expo group-hover:scale-105"
            />
          </Link>
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            {product.badges?.slice(0, 1).map((badge) => (
              <span
                key={badge}
                className="bg-forest text-ivory font-mono text-[10px] uppercase tracking-wider px-3 py-1"
              >
                {badge}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label="Toggle wishlist"
            className={`absolute top-4 right-4 w-9 h-9 flex items-center justify-center backdrop-blur-md transition-colors ${
              isWishlisted
                ? 'bg-forest text-gold'
                : 'bg-ivory/85 text-forest hover:bg-forest hover:text-ivory'
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>

        <div className="md:col-span-6 p-7 lg:p-9 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="font-mono text-[10px] uppercase tracking-eyebrow text-emerald-brand">
                {product.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-mono text-charcoal/70">
                <Star className="w-3.5 h-3.5 fill-gold text-gold" />
                {product.rating}
              </span>
            </div>

            <Link to={`/product/${product.id}`}>
              <h3 className="font-serif text-3xl text-forest leading-tight group-hover:text-emerald-brand transition-colors">
                {product.name}
              </h3>
            </Link>
            <p className="text-xs font-medium text-charcoal/60 mt-1.5">{product.brand}</p>

            <div className="mt-4 py-2.5 px-3 bg-ivory border-l-2 border-emerald-brand">
              <p className="font-mono text-[10px] uppercase tracking-wider text-charcoal/55">
                Active Ingredient
              </p>
              <p className="text-xs font-medium text-forest mt-0.5">{product.activeIngredient}</p>
            </div>

            <p className="text-sm text-charcoal/75 leading-relaxed mt-4 line-clamp-3">
              {product.shortDescription}
            </p>
          </div>

          <div className="mt-7 pt-5 border-t border-forest/10">
            <div className="flex items-baseline justify-between mb-4">
              <div>
                <span className="font-mono text-xl font-semibold text-forest">
                  {formatBDT(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="font-mono text-xs text-charcoal/45 line-through ml-2">
                    {formatBDT(product.originalPrice)}
                  </span>
                )}
              </div>
              <span className="font-mono text-[11px] text-charcoal/60">{product.defaultPack}</span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => addToCart(product.id, 1, product.defaultPack)}
                className="flex-1 bg-forest text-ivory hover:bg-emerald-brand transition-colors py-3 px-4 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-3.5 h-3.5" /> Add to Cart
              </button>
              <button
                type="button"
                onClick={() => setQuickViewProduct(product)}
                aria-label="Quick view"
                className="p-3 border border-forest/25 text-forest hover:bg-forest hover:text-ivory transition-colors"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.06, ease: EASE_EXPO }}
      className={`group flex flex-col ${
        variant === 'minimal' ? 'bg-transparent' : 'bg-ivory border border-forest/10 p-4'
      }`}
    >
      {/* Visual Frame */}
      <div className="relative aspect-[3/4] overflow-hidden bg-cream">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-expo group-hover:scale-105"
          />
          {product.gallery?.[1] && (
            <img
              src={product.gallery[1]}
              alt={`${product.name} field view`}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Top Badges & Wishlist */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badges?.slice(0, 1).map((badge) => (
            <span
              key={badge}
              className="bg-forest/90 backdrop-blur-sm text-ivory font-mono text-[9px] uppercase tracking-wider px-2.5 py-1"
            >
              {badge}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Wishlist"
          className={`absolute top-3 right-3 w-8 h-8 flex items-center justify-center transition-all ${
            isWishlisted
              ? 'bg-forest text-gold'
              : 'bg-ivory/85 text-forest hover:bg-forest hover:text-ivory'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Hover Quick Action Bar */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-expo">
          <button
            type="button"
            onClick={() => addToCart(product.id, 1, product.defaultPack)}
            className="flex-1 bg-forest text-ivory hover:bg-emerald-brand py-2.5 px-3 text-[11px] font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-lg"
          >
            <ShoppingBag className="w-3.5 h-3.5" /> Add
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label="Quick view"
            className="bg-ivory text-forest hover:bg-gold py-2.5 px-3 shadow-lg transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Product Typography Hierarchy */}
      <div className="pt-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-emerald-brand mb-1.5">
            <span>{product.category}</span>
            <span className="inline-flex items-center gap-1 text-charcoal/70">
              <Star className="w-3 h-3 fill-gold text-gold" /> {product.rating}
            </span>
          </div>

          <Link to={`/product/${product.id}`} className="group/title flex items-start justify-between gap-2">
            <h3 className="font-serif text-[21px] leading-snug text-forest group-hover/title:text-emerald-brand transition-colors">
              {product.name}
            </h3>
            <ArrowUpRight className="w-4 h-4 text-forest/35 group-hover/title:text-emerald-brand shrink-0 mt-1" />
          </Link>

          <p className="text-xs text-charcoal/60 mt-1">{product.brand}</p>
          <p className="font-mono text-[11px] text-charcoal/65 mt-2 line-clamp-1">
            {product.activeIngredient}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-forest/10 flex items-baseline justify-between">
          <div>
            <span className="font-mono text-base font-semibold text-forest">
              {formatBDT(product.price)}
            </span>
            {product.originalPrice && (
              <span className="font-mono text-[11px] text-charcoal/45 line-through ml-2">
                {formatBDT(product.originalPrice)}
              </span>
            )}
          </div>
          <span className="font-mono text-[10px] text-charcoal/55 uppercase">
            {product.defaultPack}
          </span>
        </div>
      </div>
    </motion.article>
  );
}


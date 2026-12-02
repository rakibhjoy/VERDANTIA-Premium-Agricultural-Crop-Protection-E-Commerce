import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Heart, Star, ArrowUpRight, ShieldCheck, Plus, Minus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatBDT } from '../data/catalog';
import { EASE_EXPO } from './MotionPrimitives';

export default function QuickViewModal() {
  const {
    quickViewProduct: product,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    wishlist,
  } = useStore();

  const [packSize, setPackSize] = useState('');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (product) {
      setPackSize(product.defaultPack);
      setQty(1);
    }
  }, [product]);

  if (!product) return null;
  const isWishlisted = wishlist.includes(product.id);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setQuickViewProduct(null)}
        className="fixed inset-0 z-[90] bg-charcoal/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.97 }}
          transition={{ duration: 0.35, ease: EASE_EXPO }}
          onClick={(e) => e.stopPropagation()}
          className="bg-ivory text-charcoal max-w-4xl w-full grid md:grid-cols-12 overflow-hidden shadow-2xl border border-forest/15 max-h-[90vh] overflow-y-auto relative"
        >
          <button
            type="button"
            onClick={() => setQuickViewProduct(null)}
            aria-label="Close quick view"
            className="absolute top-4 right-4 z-10 w-9 h-9 bg-ivory/90 text-forest border border-forest/15 flex items-center justify-center hover:bg-forest hover:text-ivory transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="md:col-span-5 bg-cream aspect-[4/4] md:aspect-auto">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="md:col-span-7 p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-wider text-emerald-brand">
                <span>{product.category}</span>
                <span>•</span>
                <span>{product.brand}</span>
              </div>

              <h3 className="font-serif text-3xl text-forest mt-2 leading-tight">
                {product.name}
              </h3>

              <div className="flex items-center gap-4 mt-3">
                <span className="font-mono text-2xl font-semibold text-forest">
                  {formatBDT(product.price)}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-mono text-charcoal/70">
                  <Star className="w-3.5 h-3.5 fill-gold text-gold" />
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>

              <div className="mt-4 p-3.5 bg-cream/70 border-l-2 border-forest">
                <p className="font-mono text-[10px] uppercase tracking-wider text-charcoal/60">
                  Active Ingredient & Dosage
                </p>
                <p className="text-xs font-semibold text-forest mt-0.5">
                  {product.activeIngredient}
                </p>
                <p className="text-xs text-charcoal/75 mt-1">
                  Recommended: {product.usageInfo?.dosage}
                </p>
              </div>

              <p className="text-sm text-charcoal/75 leading-relaxed mt-4">
                {product.shortDescription}
              </p>

              {/* Pack Size */}
              <div className="mt-5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-charcoal/60 mb-2">
                  Select Pack Size
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.packSizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setPackSize(size)}
                      className={`px-3.5 py-2 text-xs font-mono border transition-colors ${
                        packSize === size
                          ? 'bg-forest text-ivory border-forest'
                          : 'border-forest/25 text-forest hover:border-forest'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-forest/10 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-forest/25">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-3.5 hover:bg-forest/5"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 font-mono text-xs">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="p-3.5 hover:bg-forest/5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToCart(product.id, qty, packSize);
                    setQuickViewProduct(null);
                  }}
                  className="flex-1 bg-forest text-ivory hover:bg-emerald-brand py-3.5 px-5 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" /> Add to Cart
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-3.5 border transition-colors ${
                    isWishlisted
                      ? 'bg-forest text-gold border-forest'
                      : 'border-forest/25 text-forest hover:bg-forest hover:text-ivory'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-charcoal/65">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-brand" />
                  {product.usageInfo?.daeReg}
                </span>
                <Link
                  to={`/product/${product.id}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="font-semibold text-forest hover:text-emerald-brand inline-flex items-center gap-1"
                >
                  Full Agronomy Sheet <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}


import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatBDT } from '../data/catalog';
import { EASE_EXPO } from './MotionPrimitives';

export default function CartDrawer() {
  const navigate = useNavigate();
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  const freeShippingThreshold = 5000;
  const remaining = Math.max(0, freeShippingThreshold - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-[85] bg-charcoal/55 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: EASE_EXPO }}
            className="fixed top-0 right-0 bottom-0 z-[90] w-full max-w-md bg-ivory text-charcoal shadow-2xl flex flex-col border-l border-forest/15"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-forest/10 flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl text-forest">Your Harvest Cart</h2>
                <p className="font-mono text-[11px] uppercase tracking-wider text-charcoal/60">
                  {cartCount} {cartCount === 1 ? 'Item' : 'Items'} Selected
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="p-2 border border-forest/15 hover:bg-forest hover:text-ivory transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free Delivery Progress */}
            <div className="px-6 py-3.5 bg-cream/70 border-b border-forest/10">
              <p className="text-xs text-forest font-medium mb-2">
                {remaining === 0
                  ? 'Unlocked: Complimentary Insured Delivery Across Bangladesh'
                  : `Add ${formatBDT(remaining)} more for Free Nationwide Agri-Delivery`}
              </p>
              <div className="h-1.5 w-full bg-forest/15 overflow-hidden">
                <div
                  className="h-full bg-emerald-brand transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-10 h-10 text-forest/30 mb-4" strokeWidth={1.3} />
                  <p className="font-serif text-2xl text-forest">Your cart is empty</p>
                  <p className="text-xs text-charcoal/65 mt-2 max-w-xs">
                    Explore DAE-verified crop protection, chelated fertilizers, and certified hybrid
                    seeds.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/shop');
                    }}
                    className="mt-6 bg-forest text-ivory px-6 py-3 text-xs font-semibold uppercase tracking-wider hover:bg-emerald-brand transition-colors"
                  >
                    Browse Catalog
                  </button>
                </div>
              ) : (
                cart.map(({ product, packSize, quantity }) => (
                  <div
                    key={`${product.id}-${packSize}`}
                    className="flex gap-4 pb-5 border-b border-forest/10"
                  >
                    <Link
                      to={`/product/${product.id}`}
                      onClick={() => setIsCartOpen(false)}
                      className="w-20 h-24 bg-cream shrink-0 overflow-hidden"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/product/${product.id}`}
                            onClick={() => setIsCartOpen(false)}
                            className="font-serif text-lg text-forest leading-tight hover:text-emerald-brand"
                          >
                            {product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id, packSize)}
                            aria-label="Remove item"
                            className="text-charcoal/40 hover:text-red-700 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="font-mono text-[11px] text-charcoal/60 mt-1">
                          Pack: {packSize} • {product.brand}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-forest/20">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(product.id, packSize, quantity - 1)}
                            className="p-1.5 hover:bg-forest/10"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 font-mono text-xs">{quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(product.id, packSize, quantity + 1)}
                            className="p-1.5 hover:bg-forest/10"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="font-mono text-sm font-semibold text-forest">
                          {formatBDT(product.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Totals */}
            {cart.length > 0 && (
              <div className="p-6 bg-cream/80 border-t border-forest/10 space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-charcoal/75">
                    <span>Subtotal</span>
                    <span className="font-mono">{formatBDT(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-charcoal/75">
                    <span>Estimated Delivery</span>
                    <span className="font-mono">
                      {cartSubtotal >= freeShippingThreshold ? 'FREE' : formatBDT(120)}
                    </span>
                  </div>
                  <div className="flex justify-between font-semibold text-forest text-base pt-2 border-t border-forest/10">
                    <span>Total</span>
                    <span className="font-mono">
                      {formatBDT(
                        cartSubtotal + (cartSubtotal >= freeShippingThreshold ? 0 : 120)
                      )}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/cart');
                    }}
                    className="py-3.5 border border-forest text-forest text-xs font-semibold uppercase tracking-wider hover:bg-forest/5 transition-colors"
                  >
                    View Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/checkout');
                    }}
                    className="py-3.5 bg-forest text-ivory text-xs font-semibold uppercase tracking-wider hover:bg-emerald-brand transition-colors flex items-center justify-center gap-1.5"
                  >
                    Checkout <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="flex items-center justify-center gap-1.5 text-[11px] text-charcoal/60">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-brand" />
                  bKash, Nagad, Card & Cash on Delivery Accepted
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}


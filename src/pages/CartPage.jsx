import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, Tag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatBDT, PRODUCTS } from '../data/catalog';
import ProductCard from '../components/ProductCard';

export default function CartPage() {
  const navigate = useNavigate();
  const { cart, cartSubtotal, updateCartQuantity, removeFromCart, showToast } = useStore();
  const [promo, setPromo] = useState('');
  const [discount, setDiscount] = useState(0);

  const shipping = cartSubtotal >= 5000 || cartSubtotal === 0 ? 0 : 120;
  const total = Math.max(0, cartSubtotal + shipping - discount);

  const applyPromo = (e) => {
    e.preventDefault();
    if (promo.trim().toUpperCase() === 'VERDANT10') {
      const amount = Math.round(cartSubtotal * 0.1);
      setDiscount(amount);
      showToast('Promo VERDANT10 applied — 10% seasonal savings!');
    } else {
      showToast('Try code VERDANT10 for 10% off', 'info');
    }
  };

  return (
    <div className="pt-20 bg-ivory min-h-screen">
      <section className="bg-forest text-ivory py-14 lg:py-18">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] uppercase tracking-eyebrow text-gold mb-2">
            Shopping Bag
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl">Your Harvest Cart</h1>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-16">
        {cart.length === 0 ? (
          <div className="bg-cream/65 border border-forest/10 p-16 text-center max-w-2xl mx-auto">
            <ShoppingBag className="w-12 h-12 text-forest/30 mx-auto mb-4" strokeWidth={1.3} />
            <h2 className="font-serif text-3xl text-forest">Your shopping cart is empty</h2>
            <p className="text-sm text-charcoal/70 mt-2">
              Discover authentic crop protection, fertilizers, and certified hybrid seeds.
            </p>
            <Link
              to="/shop"
              className="inline-block mt-6 bg-forest text-ivory hover:bg-emerald-brand px-8 py-3.5 text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Items Table */}
            <div className="lg:col-span-8 space-y-4">
              {cart.map(({ product, packSize, quantity }) => (
                <div
                  key={`${product.id}-${packSize}`}
                  className="bg-cream/55 border border-forest/10 p-5 flex flex-col sm:flex-row gap-5 items-start sm:items-center"
                >
                  <Link
                    to={`/product/${product.id}`}
                    className="w-24 h-28 bg-cream shrink-0 overflow-hidden"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-brand">
                      {product.category} • {product.brand}
                    </p>
                    <Link
                      to={`/product/${product.id}`}
                      className="font-serif text-2xl text-forest hover:text-emerald-brand block mt-0.5"
                    >
                      {product.name}
                    </Link>
                    <p className="font-mono text-xs text-charcoal/60 mt-1">Pack: {packSize}</p>
                  </div>

                  <div className="flex items-center gap-5 w-full sm:w-auto justify-between sm:justify-end">
                    <div className="flex items-center border border-forest/25 bg-ivory">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(product.id, packSize, quantity - 1)}
                        className="p-2.5 hover:bg-forest/5"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3.5 font-mono text-xs">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(product.id, packSize, quantity + 1)}
                        className="p-2.5 hover:bg-forest/5"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="font-mono text-base font-semibold text-forest min-w-[80px] text-right">
                      {formatBDT(product.price * quantity)}
                    </span>

                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id, packSize)}
                      className="text-charcoal/40 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-4 bg-cream/80 border border-forest/15 p-7 space-y-6">
              <h2 className="font-serif text-3xl text-forest">Order Summary</h2>

              <form onSubmit={applyPromo} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-forest/45 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    value={promo}
                    onChange={(e) => setPromo(e.target.value)}
                    placeholder="Promo (try VERDANT10)"
                    className="w-full bg-ivory border border-forest/20 pl-9 pr-3 py-2.5 text-xs focus:outline-none focus:border-forest"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 bg-forest text-ivory text-xs font-semibold uppercase tracking-wider hover:bg-emerald-brand"
                >
                  Apply
                </button>
              </form>

              <div className="space-y-3 text-sm pt-2 border-t border-forest/10">
                <div className="flex justify-between text-charcoal/75">
                  <span>Subtotal</span>
                  <span className="font-mono">{formatBDT(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between text-charcoal/75">
                  <span>Nationwide Agri-Delivery</span>
                  <span className="font-mono">{shipping === 0 ? 'FREE' : formatBDT(shipping)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-brand font-medium">
                    <span>Promo Discount (VERDANT10)</span>
                    <span className="font-mono">-{formatBDT(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-semibold text-forest pt-3 border-t border-forest/15">
                  <span>Total</span>
                  <span className="font-mono">{formatBDT(total)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate('/checkout', { state: { discount } })}
                className="w-full bg-forest text-ivory hover:bg-emerald-brand py-4 text-xs font-bold uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition-colors"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </button>
            </aside>
          </div>
        )}

        {/* Recommended Products */}
        <div className="mt-20 pt-14 border-t border-forest/10">
          <h3 className="font-serif text-3xl text-forest mb-8">Recommended Additions</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.slice(2, 6).map((p, i) => (
              <ProductCard key={p.id} product={p} variant="minimal" index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


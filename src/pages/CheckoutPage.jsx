import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, Truck, CreditCard, Wallet, Banknote, Smartphone } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatBDT } from '../data/catalog';

const BD_DISTRICTS = [
  'Dhaka',
  'Bogura',
  'Rajshahi',
  'Jashore',
  'Chattogram',
  'Dinajpur',
  'Rangpur',
  'Comilla',
  'Mymensingh',
  'Sylhet',
  'Khulna',
  'Barishal',
];

const PAYMENT_OPTIONS = [
  {
    id: 'Cash on Delivery',
    title: 'Cash on Delivery (COD)',
    subtitle: 'Pay in cash upon inspecting sealed parcels at your farm gate or doorstep.',
    icon: Banknote,
    badge: 'Most Popular',
  },
  {
    id: 'bKash',
    title: 'bKash Mobile Payment',
    subtitle: 'Instant payment via bKash Merchant Wallet (+880 1711-837326).',
    icon: Smartphone,
    badge: 'Instant',
  },
  {
    id: 'Nagad',
    title: 'Nagad Digital Payment',
    subtitle: 'Fast nationwide checkout using your Nagad mobile account.',
    icon: Wallet,
    badge: 'Zero Fee',
  },
  {
    id: 'Card Payment',
    title: 'Visa / Mastercard / Amex',
    subtitle: '256-bit SSL encrypted local & international card processing.',
    icon: CreditCard,
    badge: 'SSL Secure',
  },
];

export default function CheckoutPage() {
  const location = useLocation();
  const { cart, cartSubtotal, user, placeOrder } = useStore();
  const discount = location.state?.discount || 0;

  const [step, setStep] = useState(1);
  const [customer, setCustomer] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    district: user?.district || 'Dhaka',
    address: user?.address || '',
    notes: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [walletNumber, setWalletNumber] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const shipping = cartSubtotal >= 5000 || cartSubtotal === 0 ? 0 : 120;
  const total = Math.max(0, cartSubtotal + shipping - discount);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const created = placeOrder({ customer, paymentMethod, discount });
    setConfirmedOrder(created);
    setStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <div className="pt-20 bg-ivory min-h-screen flex items-center justify-center py-16 px-6">
        <div className="max-w-2xl w-full bg-cream/70 border border-forest/15 p-10 sm:p-12 text-center space-y-6">
          <div className="w-16 h-16 bg-forest text-gold mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-eyebrow text-emerald-brand">
              Order Confirmed
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-forest mt-2">
              Thank You for Growing With Verdantia
            </h1>
            <p className="text-sm text-charcoal/75 mt-3">
              Your batch-verified parcel has been queued for inspection and dispatch to{' '}
              <strong>{confirmedOrder.customer.district}</strong>.
            </p>
          </div>

          <div className="bg-ivory border border-forest/10 p-6 text-left grid sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="font-mono text-[10px] uppercase text-charcoal/55">Order Reference</p>
              <p className="font-mono font-semibold text-forest mt-0.5">{confirmedOrder.id}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase text-charcoal/55">Payment Method</p>
              <p className="font-medium text-forest mt-0.5">{confirmedOrder.paymentMethod}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase text-charcoal/55">Recipient</p>
              <p className="text-charcoal/85 mt-0.5">{confirmedOrder.customer.name}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase text-charcoal/55">Total Paid / Due</p>
              <p className="font-mono font-semibold text-forest mt-0.5">
                {formatBDT(confirmedOrder.total)}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to={`/track-order?id=${confirmedOrder.id}`}
              className="bg-forest text-ivory hover:bg-emerald-brand px-7 py-3.5 text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Track This Order
            </Link>
            <Link
              to="/shop"
              className="border border-forest text-forest hover:bg-forest/5 px-7 py-3.5 text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 bg-ivory min-h-screen">
      {/* Header + Progress Indicator */}
      <section className="bg-forest text-ivory py-12">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-eyebrow text-gold mb-1">
              Secure Checkout
            </p>
            <h1 className="font-serif text-4xl">Complete Your Order</h1>
          </div>

          <div className="flex items-center gap-3 sm:gap-6 text-xs font-mono">
            {[
              { num: 1, label: 'Delivery' },
              { num: 2, label: 'Payment' },
              { num: 3, label: 'Confirmation' },
            ].map((s) => (
              <div key={s.num} className="flex items-center gap-2">
                <span
                  className={`w-7 h-7 flex items-center justify-center border ${
                    step >= s.num
                      ? 'bg-gold text-forest border-gold font-bold'
                      : 'border-ivory/30 text-ivory/50'
                  }`}
                >
                  {s.num}
                </span>
                <span className={step >= s.num ? 'text-ivory' : 'text-ivory/45'}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-16">
        {cart.length === 0 ? (
          <div className="bg-cream/65 border border-forest/10 p-12 text-center">
            <h2 className="font-serif text-3xl text-forest">No items in cart</h2>
            <Link
              to="/shop"
              className="inline-block mt-5 bg-forest text-ivory px-7 py-3 text-xs font-bold uppercase tracking-wider"
            >
              Return to Shop
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <form onSubmit={handlePlaceOrder} className="lg:col-span-8 space-y-8">
              {/* Step 1: Shipping */}
              <div className="bg-cream/60 border border-forest/10 p-7 sm:p-9 space-y-6">
                <div className="flex items-center justify-between border-b border-forest/10 pb-4">
                  <h2 className="font-serif text-3xl text-forest flex items-center gap-2.5">
                    <Truck className="w-6 h-6 text-emerald-brand" /> 1. Farm / Doorstep Delivery
                  </h2>
                  <span className="font-mono text-[10px] uppercase text-emerald-brand">
                    64 Districts BD
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-charcoal/65 mb-2">
                      Full Name *
                    </label>
                    <input
                      required
                      value={customer.name}
                      onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                      className="w-full bg-ivory border border-forest/20 px-4 py-3 text-sm focus:outline-none focus:border-forest"
                      placeholder="Recipient name"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-charcoal/65 mb-2">
                      Mobile Number (BD) *
                    </label>
                    <input
                      required
                      value={customer.phone}
                      onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                      className="w-full bg-ivory border border-forest/20 px-4 py-3 text-sm focus:outline-none focus:border-forest"
                      placeholder="+880 1XXX-XXXXXX"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-charcoal/65 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={customer.email}
                      onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                      className="w-full bg-ivory border border-forest/20 px-4 py-3 text-sm focus:outline-none focus:border-forest"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-charcoal/65 mb-2">
                      District *
                    </label>
                    <select
                      value={customer.district}
                      onChange={(e) => setCustomer({ ...customer, district: e.target.value })}
                      className="w-full bg-ivory border border-forest/20 px-4 py-3 text-sm focus:outline-none focus:border-forest"
                    >
                      {BD_DISTRICTS.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-charcoal/65 mb-2">
                    Full Delivery Address (Upazila, Village / Road) *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={customer.address}
                    onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                    className="w-full bg-ivory border border-forest/20 px-4 py-3 text-sm focus:outline-none focus:border-forest"
                    placeholder="House, road, upazila, or nearest bazar landmark"
                  />
                </div>
              </div>

              {/* Step 2: Bangladesh Payment Methods */}
              <div className="bg-cream/60 border border-forest/10 p-7 sm:p-9 space-y-6">
                <div className="border-b border-forest/10 pb-4">
                  <h2 className="font-serif text-3xl text-forest">2. Payment Method</h2>
                  <p className="text-xs text-charcoal/65 mt-1">
                    Select your preferred Bangladesh payment gateway or pay cash on delivery.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {PAYMENT_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    const active = paymentMethod === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setPaymentMethod(opt.id);
                          setStep(2);
                        }}
                        className={`text-left p-5 border transition-all ${
                          active
                            ? 'bg-forest text-ivory border-forest shadow-md'
                            : 'bg-ivory text-charcoal border-forest/20 hover:border-forest'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <Icon className={`w-5 h-5 ${active ? 'text-gold' : 'text-emerald-brand'}`} />
                          <span
                            className={`font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 ${
                              active ? 'bg-gold text-forest font-bold' : 'bg-cream text-forest'
                            }`}
                          >
                            {opt.badge}
                          </span>
                        </div>
                        <p className="font-semibold text-sm">{opt.title}</p>
                        <p className={`text-xs mt-1 ${active ? 'text-ivory/75' : 'text-charcoal/65'}`}>
                          {opt.subtitle}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {(paymentMethod === 'bKash' || paymentMethod === 'Nagad') && (
                  <div className="bg-ivory border border-forest/20 p-5 space-y-3">
                    <p className="text-xs font-medium text-forest">
                      Enter your {paymentMethod} Wallet Number for verification:
                    </p>
                    <input
                      required
                      value={walletNumber}
                      onChange={(e) => setWalletNumber(e.target.value)}
                      placeholder="01XXX-XXXXXX"
                      className="w-full sm:w-80 bg-cream/60 border border-forest/25 px-4 py-2.5 text-sm font-mono focus:outline-none focus:border-forest"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-forest text-ivory hover:bg-emerald-brand transition-colors py-4 text-xs font-bold uppercase tracking-[0.18em]"
                >
                  Confirm & Place Order ({formatBDT(total)})
                </button>
              </div>
            </form>

            {/* Right Summary */}
            <aside className="lg:col-span-4 bg-cream/80 border border-forest/15 p-7 space-y-5 sticky top-28">
              <h3 className="font-serif text-2xl text-forest">Order Items ({cart.length})</h3>
              <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
                {cart.map(({ product, packSize, quantity }) => (
                  <div key={`${product.id}-${packSize}`} className="flex gap-3 text-sm">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-14 h-16 object-cover bg-cream shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-forest truncate">{product.name}</p>
                      <p className="font-mono text-[11px] text-charcoal/60">
                        {packSize} × {quantity}
                      </p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-forest">
                      {formatBDT(product.price * quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 text-sm pt-4 border-t border-forest/10">
                <div className="flex justify-between text-charcoal/75">
                  <span>Subtotal</span>
                  <span className="font-mono">{formatBDT(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between text-charcoal/75">
                  <span>Shipping ({customer.district})</span>
                  <span className="font-mono">{shipping === 0 ? 'FREE' : formatBDT(shipping)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-brand">
                    <span>Discount</span>
                    <span className="font-mono">-{formatBDT(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-bold text-forest pt-3 border-t border-forest/15">
                  <span>Total</span>
                  <span className="font-mono">{formatBDT(total)}</span>
                </div>
              </div>

              <p className="flex items-center gap-2 text-xs text-charcoal/65 pt-2">
                <ShieldCheck className="w-4 h-4 text-emerald-brand shrink-0" />
                Every bottle ships with intact factory authenticity seals.
              </p>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}


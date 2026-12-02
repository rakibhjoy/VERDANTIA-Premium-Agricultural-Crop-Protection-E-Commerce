import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sprout, ArrowRight, MapPin, Phone, Mail } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast('Subscribed to Verdantia Field Advisory & Seasonal Briefs');
    setEmail('');
  };

  return (
    <footer className="bg-forest text-ivory relative overflow-hidden">
      {/* Subtle botanical architectural lines */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-grain" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 pt-20 pb-12 relative z-10">
        {/* Top Editorial Band */}
        <div className="grid lg:grid-cols-12 gap-12 pb-16 border-b border-ivory/15">
          <div className="lg:col-span-5 space-y-6">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="w-10 h-10 border border-gold/60 text-gold flex items-center justify-center">
                <Sprout className="w-5 h-5" strokeWidth={1.6} />
              </span>
              <div>
                <span className="font-serif text-3xl tracking-[0.06em] block leading-none">
                  VERDANTIA
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-lime-soft">
                  Agro Sciences Bangladesh
                </span>
              </div>
            </Link>
            <p className="text-ivory/75 text-sm leading-relaxed max-w-md">
              Bangladesh’s premier destination for authentic, DAE-registered crop protection,
              precision micronutrients, certified hybrid seeds, and agronomist-backed field programs
              across all 64 districts.
            </p>
            <div className="space-y-2.5 text-xs text-ivory/75 pt-2">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>Verdantia Flagship & Agronomy Desk, House 42, Road 11, Banani, Dhaka-1213</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span>+880 9612-837326 (Agronomist Hotline: 8 AM – 9 PM)</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span>advisory@verdantia-agro.com.bd</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-eyebrow text-gold mb-5">
              Categories
            </h4>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              {CATEGORIES.slice(0, 7).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/shop?category=${cat.id}`}
                    className="hover:text-gold transition-colors link-editorial"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-eyebrow text-gold mb-5">
              Customer Care
            </h4>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              <li>
                <Link to="/track-order" className="hover:text-gold transition-colors link-editorial">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link to="/crop-solutions" className="hover:text-gold transition-colors link-editorial">
                  Crop Programs
                </Link>
              </li>
              <li>
                <Link to="/brands" className="hover:text-gold transition-colors link-editorial">
                  Authorized Brands
                </Link>
              </li>
              <li>
                <Link to="/account" className="hover:text-gold transition-colors link-editorial">
                  My Account & Orders
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-gold transition-colors link-editorial">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-gold transition-colors link-editorial">
                  Authenticity Guarantee
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gold transition-colors link-editorial">
                  Dealer & Farm Inquiry
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-mono text-[11px] uppercase tracking-eyebrow text-gold mb-5">
              Field Advisory Brief
            </h4>
            <p className="text-sm text-ivory/75 leading-relaxed mb-5">
              Receive seasonal pest alerts, monsoon spray calendars, and exclusive Boro & Aman seed
              releases.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="flex border border-ivory/25 focus-within:border-gold transition-colors">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="bg-transparent px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 flex-1 focus:outline-none min-w-0"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="px-4 bg-gold text-forest hover:bg-lime-soft transition-colors flex items-center justify-center"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[11px] text-ivory/50">
                Trusted by 42,000+ progressive farmers & agri-entrepreneurs across Bangladesh.
              </p>
            </form>

            {/* Social Links */}
            <div className="flex items-center gap-4 mt-7 text-xs font-mono uppercase tracking-wider text-ivory/65">
              <a href="#top" className="hover:text-gold transition-colors">
                Facebook
              </a>
              <span>/</span>
              <a href="#top" className="hover:text-gold transition-colors">
                YouTube
              </a>
              <span>/</span>
              <a href="#top" className="hover:text-gold transition-colors">
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Payment & Legal Row */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-ivory/60">
          <p>© {new Date().getFullYear()} Verdantia Agro Sciences Ltd. All rights reserved. DAE Registered Agro-Retailer.</p>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-ivory/50 mr-1">
              Payments:
            </span>
            {['bKash', 'Nagad', 'Visa / Mastercard', 'Cash on Delivery'].map((method) => (
              <span
                key={method}
                className="px-2.5 py-1 border border-ivory/20 text-[11px] font-mono text-ivory/85"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}


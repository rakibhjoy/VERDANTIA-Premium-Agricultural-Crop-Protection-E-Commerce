import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Package, Heart, MapPin, LogOut, ArrowUpRight, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatBDT } from '../data/catalog';

export default function AccountPage() {
  const navigate = useNavigate();
  const { user, orders, wishlist, logout } = useStore();

  const profile = user || {
    name: 'Mahmudul Hasan',
    email: 'mahmudul.farm@verdantia-agro.com.bd',
    phone: '+880 1711-004821',
    district: 'Bogura',
    address: 'Sherpur Road, Bogura Sadar, Rajshahi',
    memberSince: '2024',
  };

  return (
    <div className="pt-20 bg-ivory min-h-screen">
      <section className="bg-forest text-ivory py-14 lg:py-18">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-eyebrow text-gold mb-2">
              Member Dashboard
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl">Welcome, {profile.name}</h1>
            <p className="text-xs text-ivory/75 mt-2">
              {profile.email} • Member since {profile.memberSince}
            </p>
          </div>
          {user ? (
            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="inline-flex items-center gap-2 border border-ivory/30 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider hover:bg-ivory hover:text-forest transition-colors self-start sm:self-auto"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-2 bg-gold text-forest px-5 py-2.5 text-xs font-bold uppercase tracking-wider self-start sm:self-auto"
            >
              Sign In / Switch Account
            </Link>
          )}
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-16 grid lg:grid-cols-12 gap-10">
        {/* Profile Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-cream/65 border border-forest/10 p-7 space-y-4">
            <h2 className="font-serif text-2xl text-forest flex items-center gap-2">
              <User className="w-5 h-5 text-emerald-brand" /> Account Profile
            </h2>
            <div className="text-sm space-y-2 text-charcoal/80">
              <p><strong className="text-forest">Name:</strong> {profile.name}</p>
              <p><strong className="text-forest">Phone:</strong> {profile.phone}</p>
              <p><strong className="text-forest">District:</strong> {profile.district}</p>
            </div>
          </div>

          <div className="bg-cream/65 border border-forest/10 p-7 space-y-3">
            <h3 className="font-serif text-2xl text-forest flex items-center gap-2">
              <MapPin className="w-5 h-5 text-emerald-brand" /> Default Farm Address
            </h3>
            <p className="text-sm text-charcoal/75">{profile.address}</p>
          </div>

          <Link
            to="/wishlist"
            className="flex items-center justify-between bg-forest text-ivory p-6 hover:bg-emerald-brand transition-colors"
          >
            <span className="flex items-center gap-3 font-serif text-2xl">
              <Heart className="w-5 h-5 text-gold" /> Saved Wishlist ({wishlist.length})
            </span>
            <ArrowUpRight className="w-5 h-5 text-gold" />
          </Link>
        </aside>

        {/* Order History */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between border-b border-forest/15 pb-4">
            <h2 className="font-serif text-3xl text-forest flex items-center gap-2.5">
              <Package className="w-6 h-6 text-emerald-brand" /> Order History ({orders.length})
            </h2>
            <Link
              to="/track-order"
              className="text-xs font-semibold uppercase tracking-wider text-emerald-brand hover:underline"
            >
              Track a Parcel
            </Link>
          </div>

          <div className="space-y-5">
            {orders.map((ord) => (
              <div key={ord.id} className="bg-cream/60 border border-forest/10 p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-forest/10">
                  <div>
                    <p className="font-mono text-sm font-bold text-forest">{ord.id}</p>
                    <p className="text-xs text-charcoal/60 mt-0.5">
                      Placed on {ord.date} • {ord.paymentMethod}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="px-3 py-1 bg-forest text-gold font-mono text-[10px] uppercase tracking-wider">
                      {ord.status}
                    </span>
                    <span className="font-mono text-base font-semibold text-forest">
                      {formatBDT(ord.total)}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {ord.items.map((item) => (
                    <div
                      key={`${ord.id}-${item.productId}-${item.packSize}`}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-charcoal/85">
                        {item.name} <span className="text-xs text-charcoal/55">({item.packSize} × {item.quantity})</span>
                      </span>
                      <span className="font-mono text-xs text-forest">
                        {formatBDT(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 flex justify-end">
                  <Link
                    to={`/track-order?id=${ord.id}`}
                    className="text-xs font-bold uppercase tracking-wider text-forest hover:text-emerald-brand inline-flex items-center gap-1"
                  >
                    View Live Tracking <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


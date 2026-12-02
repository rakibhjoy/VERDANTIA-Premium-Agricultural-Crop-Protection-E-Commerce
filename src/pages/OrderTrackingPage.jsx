import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, CheckCircle2, Clock, Truck, Package } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatBDT } from '../data/catalog';

export default function OrderTrackingPage() {
  const [searchParams] = useSearchParams();
  const { orders } = useStore();
  const initialId = searchParams.get('id') || orders[0]?.id || 'VRD-2026-8412';

  const [query, setQuery] = useState(initialId);
  const [activeId, setActiveId] = useState(initialId);

  useEffect(() => {
    const paramId = searchParams.get('id');
    if (paramId) {
      setQuery(paramId);
      setActiveId(paramId);
    }
  }, [searchParams]);

  const foundOrder = orders.find((o) => o.id.toLowerCase() === activeId.trim().toLowerCase());

  const handleTrack = (e) => {
    e.preventDefault();
    setActiveId(query);
  };

  return (
    <div className="pt-20 bg-ivory min-h-screen">
      <section className="bg-forest text-ivory py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] uppercase tracking-eyebrow text-gold mb-2">
            Agri-Courier Telemetry
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl">Track Your Parcel</h1>
          <p className="text-sm text-ivory/75 mt-2 max-w-xl">
            Enter your Verdantia order reference (e.g. <code className="text-gold">VRD-2026-8412</code>) to
            inspect batch verification and live hub dispatch progress.
          </p>

          <form onSubmit={handleTrack} className="mt-7 flex flex-col sm:flex-row gap-3 max-w-xl">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Order ID (e.g. VRD-2026-8412)"
              className="flex-1 bg-ivory/10 border border-ivory/30 px-4 py-3.5 text-sm font-mono text-ivory placeholder:text-ivory/45 focus:outline-none focus:border-gold"
            />
            <button
              type="submit"
              className="bg-gold text-forest hover:bg-ivory transition-colors px-7 py-3.5 text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" /> Track Order
            </button>
          </form>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 sm:px-8 py-14 lg:py-20">
        {!foundOrder ? (
          <div className="bg-cream/65 border border-forest/10 p-12 text-center">
            <h2 className="font-serif text-3xl text-forest">Order Reference Not Found</h2>
            <p className="text-sm text-charcoal/70 mt-2">
              Check your order ID or try sample reference <strong className="font-mono">VRD-2026-8412</strong>.
            </p>
          </div>
        ) : (
          <div className="bg-cream/65 border border-forest/15 p-8 sm:p-10 space-y-8">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-forest/10">
              <div>
                <p className="font-mono text-xs text-emerald-brand uppercase tracking-wider">
                  Live Shipment Status
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-forest mt-1">{foundOrder.id}</h2>
                <p className="text-xs text-charcoal/65 mt-1">
                  Destination: {foundOrder.customer.address}
                </p>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center gap-1.5 bg-forest text-gold font-mono text-xs uppercase tracking-wider px-4 py-1.5">
                  {foundOrder.status === 'Delivered' ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : foundOrder.status === 'Confirmed' ? (
                    <Package className="w-3.5 h-3.5" />
                  ) : (
                    <Truck className="w-3.5 h-3.5" />
                  )}{' '}
                  {foundOrder.status}
                </span>
                <p className="font-mono text-sm font-semibold text-forest mt-2">
                  {formatBDT(foundOrder.total)} ({foundOrder.paymentMethod})
                </p>
              </div>
            </div>

            {/* Vertical Stepper Timeline */}
            <div className="space-y-6">
              {foundOrder.timeline.map((step, i) => (
                <div key={step.label} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-8 h-8 flex items-center justify-center border ${
                        step.done
                          ? 'bg-forest text-gold border-forest'
                          : 'bg-ivory text-charcoal/40 border-forest/20'
                      }`}
                    >
                      {step.done ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                    </div>
                    {i < foundOrder.timeline.length - 1 && (
                      <div
                        className={`w-[1px] flex-1 my-1 ${
                          step.done ? 'bg-forest' : 'bg-forest/15'
                        }`}
                      />
                    )}
                  </div>
                  <div className="pb-4">
                    <p className={`font-semibold text-sm ${step.done ? 'text-forest' : 'text-charcoal/55'}`}>
                      {step.label}
                    </p>
                    <p className="font-mono text-[11px] text-emerald-brand mt-0.5">{step.date}</p>
                    <p className="text-xs text-charcoal/70 mt-1">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}


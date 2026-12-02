import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { RevealText } from '../components/MotionPrimitives';
import { useStore } from '../context/StoreContext';

export default function ContactPage() {
  const { showToast } = useStore();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    district: 'Dhaka',
    crop: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast('Inquiry received! Our agronomist desk will contact you shortly.');
    setForm({ name: '', phone: '', district: 'Dhaka', crop: '', message: '' });
  };

  return (
    <div className="pt-20 bg-ivory min-h-screen">
      <section className="bg-forest text-ivory py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] uppercase tracking-eyebrow text-gold mb-3">
            Agronomy Desk & Distribution
          </p>
          <RevealText as="h1" className="font-serif text-5xl sm:text-6xl leading-tight">
            Connect With Verdantia
          </RevealText>
          <p className="text-sm sm:text-base text-ivory/75 max-w-2xl mt-4">
            Speak with our licensed agricultural advisors for crop prescriptions, bulk estate
            orders, or regional dealership inquiries across Bangladesh.
          </p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-16 lg:py-24 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-cream/70 border border-forest/10 p-8 space-y-5">
            <h2 className="font-serif text-3xl text-forest">Flagship Office & Hubs</h2>
            <div className="space-y-4 text-sm text-charcoal/80">
              <p className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-brand shrink-0 mt-0.5" />
                <span>
                  <strong className="text-forest block">Dhaka Headquarters</strong>
                  House 42, Road 11, Block F, Banani, Dhaka-1213
                </span>
              </p>
              <p className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-emerald-brand shrink-0 mt-0.5" />
                <span>
                  <strong className="text-forest block">Agronomist Hotline</strong>
                  +880 9612-837326 / +880 1711-837326
                </span>
              </p>
              <p className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-emerald-brand shrink-0 mt-0.5" />
                <span>advisory@verdantia-agro.com.bd</span>
              </p>
              <p className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-emerald-brand shrink-0 mt-0.5" />
                <span>Saturday – Thursday: 8:00 AM – 9:00 PM (BST)</span>
              </p>
            </div>
          </div>

          <div className="bg-forest text-ivory p-8">
            <p className="font-mono text-[10px] uppercase tracking-eyebrow text-gold mb-2">
              Regional Dispatch Hubs
            </p>
            <p className="text-sm text-ivory/80 leading-relaxed">
              Bogura • Rajshahi • Jashore • Chattogram • Rangpur • Sylhet • Mymensingh • Comilla
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-cream/60 border border-forest/10 p-8 sm:p-10">
          <h2 className="font-serif text-3xl text-forest mb-2">Request Agronomy Consultation</h2>
          <p className="text-xs text-charcoal/65 mb-7">
            Share your crop stage or bulk requirement and an advisor will call you back.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-wider text-charcoal/65 mb-2">
                  Full Name *
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-ivory border border-forest/20 px-4 py-3 text-sm focus:outline-none focus:border-forest"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-wider text-charcoal/65 mb-2">
                  Mobile Number (BD) *
                </label>
                <input
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-ivory border border-forest/20 px-4 py-3 text-sm focus:outline-none focus:border-forest"
                  placeholder="+880 1XXX-XXXXXX"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-wider text-charcoal/65 mb-2">
                  District
                </label>
                <input
                  value={form.district}
                  onChange={(e) => setForm({ ...form, district: e.target.value })}
                  className="w-full bg-ivory border border-forest/20 px-4 py-3 text-sm focus:outline-none focus:border-forest"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-wider text-charcoal/65 mb-2">
                  Primary Crop / Acreage
                </label>
                <input
                  value={form.crop}
                  onChange={(e) => setForm({ ...form, crop: e.target.value })}
                  className="w-full bg-ivory border border-forest/20 px-4 py-3 text-sm focus:outline-none focus:border-forest"
                  placeholder="e.g. Boro Paddy, 10 Acres"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-charcoal/65 mb-2">
                Message / Field Observation *
              </label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-ivory border border-forest/20 px-4 py-3 text-sm focus:outline-none focus:border-forest"
                placeholder="Describe pest symptoms, soil goals, or bulk order needs..."
              />
            </div>

            <button
              type="submit"
              className="bg-forest text-ivory hover:bg-emerald-brand transition-colors px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center gap-2"
            >
              <Send className="w-4 h-4" /> Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}


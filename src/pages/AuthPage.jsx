import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sprout, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function AuthPage({ mode = 'login' }) {
  const navigate = useNavigate();
  const { login } = useStore();
  const isRegister = mode === 'register';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email || 'grower@verdantia-agro.com.bd', isRegister && name ? name : 'Mahmudul Hasan');
    navigate('/account');
  };

  return (
    <div className="pt-20 bg-ivory min-h-screen grid lg:grid-cols-12">
      {/* Left Editorial Photography */}
      <div className="hidden lg:block lg:col-span-6 relative bg-forest text-ivory overflow-hidden">
        <img
          src="./images/hero-field.jpg"
          alt="Verdantia Fields"
          className="w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/40 to-transparent" />
        <div className="absolute bottom-14 left-12 right-12">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-eyebrow text-gold mb-3">
            <Sprout className="w-4 h-4" /> Verdantia Member Portal
          </span>
          <h2 className="font-serif text-5xl leading-tight">
            Manage seasonal orders, soil prescriptions & estate deliveries.
          </h2>
        </div>
      </div>

      {/* Right Auth Form */}
      <div className="lg:col-span-6 flex items-center justify-center px-6 py-16 sm:px-12">
        <div className="max-w-md w-full space-y-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-eyebrow text-emerald-brand mb-2">
              {isRegister ? 'Create Account' : 'Welcome Back'}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-forest">
              {isRegister ? 'Join Verdantia' : 'Sign In'}
            </h1>
            <p className="text-sm text-charcoal/70 mt-2">
              {isRegister
                ? 'Register for order history, fast bKash/Nagad checkout, and seasonal crop alerts.'
                : 'Access your farm account, saved wishlist, and live parcel tracking.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {isRegister && (
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-wider text-charcoal/65 mb-2">
                  Full Name
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-cream/60 border border-forest/20 px-4 py-3.5 text-sm focus:outline-none focus:border-forest"
                  placeholder="Mahmudul Hasan"
                />
              </div>
            )}

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-charcoal/65 mb-2">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-cream/60 border border-forest/20 px-4 py-3.5 text-sm focus:outline-none focus:border-forest"
                placeholder="grower@example.com"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-charcoal/65 mb-2">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-cream/60 border border-forest/20 px-4 py-3.5 text-sm focus:outline-none focus:border-forest"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-forest text-ivory hover:bg-emerald-brand transition-colors py-4 text-xs font-bold uppercase tracking-[0.16em] flex items-center justify-center gap-2"
            >
              {isRegister ? 'Create Account' : 'Sign In'} <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-sm text-charcoal/70 text-center">
            {isRegister ? (
              <>
                Already have an account?{' '}
                <Link to="/login" className="font-semibold text-forest hover:text-emerald-brand">
                  Sign In
                </Link>
              </>
            ) : (
              <>
                New to Verdantia?{' '}
                <Link to="/register" className="font-semibold text-forest hover:text-emerald-brand">
                  Create an Account
                </Link>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}


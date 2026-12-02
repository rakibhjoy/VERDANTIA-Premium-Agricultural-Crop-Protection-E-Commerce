import React, { useState, useEffect, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Sprout,
} from 'lucide-react';
import { CATEGORIES, PRODUCTS, formatBDT } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { EASE_EXPO } from './MotionPrimitives';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    cartCount,
    wishlist,
    user,
    setIsCartOpen,
    isSearchOpen,
    setIsSearchOpen,
  } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const isHeroPage = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [location.pathname]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.activeIngredient.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [searchQuery]);

  const transparentMode = isHeroPage && !scrolled && !megaOpen && !mobileOpen;

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Shop', to: '/shop' },
    { label: 'Crop Solutions', to: '/crop-solutions' },
    { label: 'Brands', to: '/brands' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setIsSearchOpen(false);
    navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <>
      <header
        onMouseLeave={() => setMegaOpen(false)}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          transparentMode
            ? 'bg-transparent text-ivory border-b border-ivory/15'
            : 'bg-ivory/95 backdrop-blur-md text-charcoal border-b border-forest/10 shadow-sm'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <span
              className={`w-9 h-9 flex items-center justify-center border transition-colors duration-300 ${
                transparentMode
                  ? 'border-gold/60 text-gold group-hover:bg-gold group-hover:text-forest'
                  : 'border-forest text-forest group-hover:bg-forest group-hover:text-ivory'
              }`}
            >
              <Sprout className="w-4 h-4" strokeWidth={1.6} />
            </span>
            <div className="leading-none">
              <span className="font-serif text-2xl tracking-[0.06em] font-semibold block">
                VERDANTIA
              </span>
              <span
                className={`font-mono text-[9px] uppercase tracking-[0.26em] ${
                  transparentMode ? 'text-lime-soft/90' : 'text-emerald-brand'
                }`}
              >
                Agro Sciences BD
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-7 text-[13px] font-medium tracking-[0.04em]">
            {navLinks.slice(0, 2).map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`link-editorial py-1 ${
                  location.pathname === item.to ? 'text-gold font-semibold' : ''
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* Categories Mega Trigger */}
            <button
              type="button"
              onMouseEnter={() => setMegaOpen(true)}
              onClick={() => setMegaOpen((v) => !v)}
              className="flex items-center gap-1.5 py-1 link-editorial"
            >
              <span>Categories</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-300 ${
                  megaOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {navLinks.slice(2).map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`link-editorial py-1 ${
                  location.pathname === item.to ? 'text-emerald-brand font-semibold' : ''
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search products"
              className={`p-2.5 transition-colors ${
                transparentMode ? 'hover:bg-ivory/10' : 'hover:bg-forest/5'
              }`}
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.7} />
            </button>

            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className={`relative p-2.5 transition-colors ${
                transparentMode ? 'hover:bg-ivory/10' : 'hover:bg-forest/5'
              }`}
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.7} />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1 w-4 h-4 rounded-full bg-gold text-forest text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              to={user ? '/account' : '/login'}
              aria-label="Account"
              className={`hidden sm:flex items-center gap-2 px-2.5 py-2 transition-colors ${
                transparentMode ? 'hover:bg-ivory/10' : 'hover:bg-forest/5'
              }`}
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.7} />
              <span className="hidden lg:inline text-xs font-medium">
                {user ? user.name.split(' ')[0] : 'Account'}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Shopping Cart"
              className={`flex items-center gap-2 px-3.5 py-2 text-xs font-semibold tracking-wider uppercase transition-all ${
                transparentMode
                  ? 'bg-ivory text-forest hover:bg-gold'
                  : 'bg-forest text-ivory hover:bg-emerald-brand'
              }`}
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.8} />
              <span className="hidden sm:inline">Cart</span>
              <span className="font-mono text-[11px] opacity-90">({cartCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="xl:hidden p-2.5"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Animated Mega Menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: EASE_EXPO }}
              className="hidden xl:block bg-ivory text-charcoal border-t border-forest/10 shadow-2xl"
            >
              <div className="max-w-[1440px] mx-auto px-12 py-10 grid grid-cols-12 gap-8">
                <div className="col-span-8">
                  <div className="flex items-center justify-between mb-6 pb-3 border-b border-forest/10">
                    <span className="font-mono text-[11px] uppercase tracking-eyebrow text-emerald-brand">
                      10 Agricultural Divisions
                    </span>
                    <Link
                      to="/categories"
                      className="text-xs font-medium text-forest flex items-center gap-1 hover:text-emerald-brand"
                    >
                      Explore All Categories <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        to={`/shop?category=${cat.id}`}
                        className="group flex items-start justify-between py-2 border-b border-transparent hover:border-forest/15 transition-colors"
                      >
                        <div>
                          <p className="font-serif text-lg font-medium text-forest group-hover:text-emerald-brand transition-colors">
                            {cat.name}
                          </p>
                          <p className="text-xs text-charcoal/65 line-clamp-1">{cat.shortDesc}</p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-forest/40 group-hover:text-emerald-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Editorial Preview Card */}
                <div className="col-span-4 bg-forest text-ivory p-6 flex flex-col justify-between relative overflow-hidden">
                  <img
                    src="./images/cat-protection.jpg"
                    alt="Seasonal Crop Care"
                    className="absolute inset-0 w-full h-full object-cover opacity-30"
                  />
                  <div className="relative z-10">
                    <span className="font-mono text-[10px] uppercase tracking-eyebrow text-gold">
                      Seasonal Advisory
                    </span>
                    <h4 className="font-serif text-3xl mt-2 leading-tight">
                      Boro & Winter Harvest Protection
                    </h4>
                    <p className="text-xs text-ivory/80 mt-3 leading-relaxed">
                      Curated stage-by-stage crop protection programs verified by our Dhaka agronomy
                      desk.
                    </p>
                  </div>
                  <Link
                    to="/crop-solutions"
                    className="relative z-10 mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold hover:text-ivory transition-colors"
                  >
                    View Crop Programs <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-[80] bg-forest/95 backdrop-blur-xl text-ivory flex flex-col"
          >
            <div className="max-w-4xl w-full mx-auto px-6 pt-12 pb-16 flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-12">
                <span className="font-mono text-[11px] uppercase tracking-eyebrow text-lime-soft">
                  Search Formulations, Active Ingredients & Crops
                </span>
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  className="p-2 border border-ivory/20 hover:border-gold hover:text-gold transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSearchSubmit} className="relative border-b border-ivory/30 pb-4">
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Try 'Chlorantraniliprole', 'Mango', 'Zinc', or 'Boro Seed'..."
                  className="w-full bg-transparent font-serif text-3xl sm:text-5xl text-ivory placeholder:text-ivory/35 focus:outline-none pr-12"
                />
                <button
                  type="submit"
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-gold hover:text-ivory"
                >
                  <Search className="w-7 h-7" />
                </button>
              </form>

              <div className="mt-10 overflow-y-auto flex-1 no-scrollbar">
                <p className="font-mono text-[11px] uppercase tracking-eyebrow text-ivory/50 mb-5">
                  {searchQuery ? `Matching Solutions (${searchResults.length})` : 'Popular Formulations'}
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {searchResults.map((prod) => (
                    <Link
                      key={prod.id}
                      to={`/product/${prod.id}`}
                      onClick={() => setIsSearchOpen(false)}
                      className="flex items-center gap-4 p-3.5 bg-ivory/5 hover:bg-ivory/10 border border-ivory/10 transition-colors group"
                    >
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="w-16 h-20 object-cover shrink-0 bg-cream"
                      />
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-lime-soft">
                          {prod.category} • {prod.brand}
                        </p>
                        <p className="font-serif text-xl text-ivory group-hover:text-gold truncate">
                          {prod.name}
                        </p>
                        <p className="font-mono text-xs text-ivory/75 mt-1">{formatBDT(prod.price)}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: EASE_EXPO }}
            className="fixed inset-0 z-[75] bg-forest text-ivory flex flex-col overflow-y-auto"
          >
            <div className="flex items-center justify-between px-6 h-20 border-b border-ivory/15 shrink-0">
              <span className="font-serif text-2xl tracking-[0.06em]">VERDANTIA</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 border border-ivory/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-8 flex-1 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Shop All Products', to: '/shop' },
                  { label: 'Categories (10)', to: '/categories' },
                  { label: 'Crop Solutions', to: '/crop-solutions' },
                  { label: 'Authorized Brands', to: '/brands' },
                  { label: 'Track Order', to: '/track-order' },
                  { label: 'About Us', to: '/about' },
                  { label: 'Contact & Advisory', to: '/contact' },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block font-serif text-3xl text-ivory hover:text-gold transition-colors border-b border-ivory/10 pb-3"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4">
                <Link
                  to={user ? '/account' : '/login'}
                  className="py-3.5 text-center border border-ivory/25 text-xs font-semibold uppercase tracking-wider"
                >
                  {user ? 'My Account' : 'Sign In'}
                </Link>
                <Link
                  to="/wishlist"
                  className="py-3.5 text-center bg-gold text-forest text-xs font-semibold uppercase tracking-wider"
                >
                  Wishlist ({wishlist.length})
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}


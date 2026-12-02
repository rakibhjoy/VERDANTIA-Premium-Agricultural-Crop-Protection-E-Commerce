import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Truck,
  Microscope,
  CreditCard,
  ChevronLeft,
  ChevronRight,
  Quote,
} from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  BRANDS,
  CROP_SOLUTIONS,
  TESTIMONIALS,
  formatBDT,
} from '../data/catalog';
import ProductCard from '../components/ProductCard';
import {
  RevealText,
  FadeUp,
  ParallaxImage,
  MagneticButton,
  AnimatedCounter,
  EASE_EXPO,
} from '../components/MotionPrimitives';
import { useStore } from '../context/StoreContext';

export default function HomePage() {
  const navigate = useNavigate();
  const { showToast } = useStore();
  const prefersReduced = useReducedMotion();

  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroBgY = useTransform(heroScroll, [0, 1], ['0%', '22%']);
  const heroFloatY = useTransform(heroScroll, [0, 1], [0, -45]);

  const carouselRef = useRef(null);
  const [activeCropId, setActiveCropId] = useState(CROP_SOLUTIONS[0].id);
  const [hoveredCat, setHoveredCat] = useState(CATEGORIES[0]);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const activeCrop = CROP_SOLUTIONS.find((c) => c.id === activeCropId) || CROP_SOLUTIONS[0];
  const featuredProducts = PRODUCTS.filter((p) => p.badges?.includes('Featured'));
  const carouselProducts = PRODUCTS.filter(
    (p) => p.badges?.includes('New Arrival') || p.badges?.includes('Popular Solution') || p.badges?.includes('Best Seller')
  );

  const scrollCarousel = (dir) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    showToast('Welcome to Verdantia Field Advisory!');
    setNewsletterEmail('');
  };

  return (
    <div id="top" className="bg-ivory text-charcoal">
      {/* ================================================================
          1. CINEMATIC FULL-SCREEN HERO
      ================================================================ */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col justify-between bg-forest text-ivory overflow-hidden pt-20"
      >
        {/* Parallax Background Photography */}
        <motion.div
          style={prefersReduced ? undefined : { y: heroBgY }}
          className="absolute inset-0 z-0"
        >
          <img
            src="./images/hero-field.jpg"
            alt="Lush emerald rice paddy fields in Bangladesh at golden hour"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest/92 via-forest/65 to-forest/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest via-transparent to-forest/40" />
        </motion.div>

        {/* Subtle Animated Sunlit Glow */}
        <motion.div
          animate={prefersReduced ? undefined : { opacity: [0.18, 0.32, 0.18], scale: [1, 1.08, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 right-[12%] w-[520px] h-[520px] rounded-full bg-gold/20 blur-[120px] pointer-events-none z-0"
        />

        {/* Subtle Botanical Line Ornament */}
        <svg
          className="absolute right-0 bottom-24 w-72 h-72 text-lime-soft/10 pointer-events-none hidden lg:block z-0"
          viewBox="0 0 200 200"
          fill="none"
        >
          <path
            d="M180 190C150 120 95 65 20 25M120 110C145 85 165 55 170 20M95 85C65 95 35 115 15 145"
            stroke="currentColor"
            strokeWidth="0.9"
          />
        </svg>

        {/* Main Hero Composition */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-8 lg:px-12 flex-1 flex items-center py-14 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
            {/* Editorial Typography Column */}
            <div className="lg:col-span-7 space-y-7">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15, ease: EASE_EXPO }}
                className="inline-flex items-center gap-3 border border-ivory/25 bg-forest/40 backdrop-blur-md px-4 py-2"
              >
                <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                <span className="font-mono text-[11px] uppercase tracking-eyebrow text-lime-soft">
                  DAE-Verified Crop Science • 64 Districts Bangladesh
                </span>
              </motion.div>

              <div className="space-y-1">
                <RevealText
                  as="h1"
                  delay={0.22}
                  className="font-serif text-5xl sm:text-6xl lg:text-[78px] xl:text-[86px] leading-[0.98] tracking-editorial font-medium text-ivory"
                >
                  Protect Every Harvest.
                </RevealText>
                <RevealText
                  as="h1"
                  delay={0.34}
                  className="font-serif italic text-5xl sm:text-6xl lg:text-[78px] xl:text-[86px] leading-[1.02] tracking-editorial font-normal text-gold"
                >
                  Grow Every Possibility.
                </RevealText>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.48, ease: EASE_EXPO }}
                className="text-base sm:text-lg text-ivory/85 max-w-xl leading-relaxed font-light"
              >
                Premium crop protection, chelated fertilizers, certified hybrid seeds, and
                agronomist-backed agricultural solutions crafted for a healthier, higher-yielding
                tomorrow.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6, ease: EASE_EXPO }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <MagneticButton
                  onClick={() => navigate('/shop')}
                  className="bg-gold text-forest hover:bg-ivory transition-colors px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center gap-3 shadow-xl"
                >
                  <span>Explore Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>

                <MagneticButton
                  onClick={() => navigate('/crop-solutions')}
                  className="border border-ivory/40 bg-forest/35 backdrop-blur-md text-ivory hover:bg-ivory hover:text-forest transition-colors px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-3"
                >
                  <span>Crop Programs</span>
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
              </motion.div>
            </div>

            {/* Right Floating Product & Botanical Photography Composition */}
            <motion.div
              style={prefersReduced ? undefined : { y: heroFloatY }}
              className="lg:col-span-5 relative hidden md:flex justify-end items-center"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 28 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.35, ease: EASE_EXPO }}
                className="relative w-full max-w-[420px]"
              >
                {/* Macro Dew Leaf Editorial Frame */}
                <div className="aspect-[3/4] overflow-hidden border border-ivory/20 shadow-2xl">
                  <img
                    src="./images/hero-leaf.jpg"
                    alt="Healthy dew-kissed crop foliage"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Overlapping Floating Studio Product Card */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.9, delay: 0.65, ease: EASE_EXPO }}
                  className="absolute -left-10 bottom-8 w-64 bg-ivory text-charcoal p-4 shadow-2xl border border-forest/15"
                >
                  <div className="flex gap-3.5 items-center">
                    <img
                      src="./images/prod-insecticide.jpg"
                      alt="Virtako Chlorantraniliprole"
                      className="w-16 h-20 object-cover bg-cream shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-emerald-brand block">
                        Flagship Defense
                      </span>
                      <p className="font-serif text-lg text-forest leading-tight mt-0.5">
                        Virtako 18.5 SC
                      </p>
                      <p className="font-mono text-xs text-charcoal/70 mt-1">
                        {formatBDT(1280)} • 150 ml
                      </p>
                      <Link
                        to="/product/coragen-pro-sc"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest hover:text-emerald-brand mt-1.5"
                      >
                        Inspect Formula <ArrowUpRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </motion.div>

                {/* Floating Botanical Spec Tag */}
                <div className="absolute -top-5 -right-4 bg-forest/90 backdrop-blur-md border border-gold/40 px-4 py-2.5 text-right">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-gold">
                    Batch Purity
                  </p>
                  <p className="font-serif text-xl text-ivory leading-none mt-1">100% Sealed</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Trust Strip */}
        <div className="relative z-10 border-t border-ivory/15 bg-forest/55 backdrop-blur-md">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
            {[
              { icon: ShieldCheck, title: 'DAE-Registered Authentic', sub: 'Zero counterfeit guarantee' },
              { icon: Microscope, title: 'Agronomist Advisory', sub: 'Free dosage & crop support' },
              { icon: Truck, title: '64-District Delivery', sub: 'Temperature-safe farm courier' },
              { icon: CreditCard, title: 'bKash, Nagad & COD', sub: 'Flexible Bangladesh payments' },
            ].map(({ icon: Icon, title, sub }) => (
              <div key={title} className="flex items-center gap-3">
                <Icon className="w-5 h-5 text-gold shrink-0" strokeWidth={1.6} />
                <div>
                  <p className="font-semibold text-ivory tracking-wide">{title}</p>
                  <p className="text-ivory/65 text-[11px]">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          2. EDITORIAL MANIFESTO & ANIMATED STATISTICS
      ================================================================ */}
      <section className="py-24 lg:py-32 bg-ivory border-b border-forest/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-eyebrow text-emerald-brand mb-4">
                01 / The Verdantia Standard
              </p>
              <RevealText
                as="h2"
                className="font-serif text-4xl sm:text-5xl lg:text-6xl text-forest leading-[1.06] tracking-editorial"
              >
                Elevating Bangladesh’s agriculture with precision science and uncompromising purity.
              </RevealText>
            </div>
            <FadeUp delay={0.15} className="lg:col-span-5">
              <p className="text-sm sm:text-base text-charcoal/75 leading-relaxed">
                Every bottle, seed packet, and micronutrient pouch in our catalog is sourced
                directly from authorized global and national manufacturers—complete with transparent
                active ingredients, calibrated dosage schedules, and legal safety guidance.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 mt-6 text-xs font-bold uppercase tracking-[0.16em] text-forest hover:text-emerald-brand transition-colors link-editorial"
              >
                Read Our Agronomy Charter <ArrowUpRight className="w-4 h-4" />
              </Link>
            </FadeUp>
          </div>

          {/* Animated Metrics Band */}
          <div className="mt-16 pt-12 border-t border-forest/15 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: 64, suffix: '', label: 'Districts Delivered Nationwide' },
              { value: 42000, suffix: '+', label: 'Progressive Farmers & Estates' },
              { value: 100, suffix: '%', label: 'Authentic Sealed Batch Guarantee' },
              { value: 28, suffix: '%', label: 'Avg. Marketable Harvest Lift' },
            ].map((stat, idx) => (
              <FadeUp key={stat.label} delay={idx * 0.08} className="space-y-2">
                <p className="font-serif text-5xl sm:text-6xl text-forest font-medium">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-charcoal/65">
                  {stat.label}
                </p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          3. ASYMMETRIC PRODUCT CATEGORY EXPERIENCE (ALL 10 CATEGORIES)
      ================================================================ */}
      <section className="py-24 lg:py-32 bg-cream/65 border-b border-forest/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-eyebrow text-emerald-brand mb-3">
                02 / Agricultural Divisions
              </p>
              <RevealText
                as="h2"
                className="font-serif text-4xl sm:text-5xl lg:text-6xl text-forest leading-tight"
              >
                Curated by Discipline
              </RevealText>
            </div>
            <Link
              to="/categories"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-forest hover:text-emerald-brand link-editorial self-start md:self-auto"
            >
              Explore All 10 Categories <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Asymmetric Editorial Grid for Primary 4 Divisions */}
          <div className="grid lg:grid-cols-12 gap-6 mb-14">
            {/* Large Primary Feature */}
            <Link
              to="/shop?category=insecticides"
              className="lg:col-span-7 group relative min-h-[420px] lg:min-h-[520px] overflow-hidden bg-forest text-ivory flex flex-col justify-end p-8 sm:p-10"
            >
              <img
                src="./images/cat-protection.jpg"
                alt="Insecticides & Crop Protection"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-expo group-hover:scale-105 opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/45 to-transparent" />
              <div className="relative z-10 max-w-md">
                <span className="font-mono text-[10px] uppercase tracking-eyebrow text-gold">
                  01 / Precision Defense
                </span>
                <h3 className="font-serif text-4xl sm:text-5xl mt-2 group-hover:text-gold transition-colors">
                  Insecticides & Fungicides
                </h3>
                <p className="text-sm text-ivory/80 mt-3 leading-relaxed">
                  Systemic diamides, dual-mode strobilurins, and IPM defense systems formulated for
                  Bengal’s monsoon humidity.
                </p>
                <span className="inline-flex items-center gap-2 mt-5 text-xs font-semibold uppercase tracking-wider text-gold">
                  Shop Crop Defense <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>

            {/* Stacked Right Pair */}
            <div className="lg:col-span-5 grid gap-6">
              <Link
                to="/shop?category=fertilizers"
                className="group relative min-h-[245px] overflow-hidden bg-forest text-ivory flex flex-col justify-end p-7"
              >
                <img
                  src="./images/cat-fertilizers.jpg"
                  alt="Fertilizers & Soil Vitality"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-expo group-hover:scale-105 opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/95 via-forest/40 to-transparent" />
                <div className="relative z-10">
                  <span className="font-mono text-[10px] uppercase tracking-eyebrow text-lime-soft">
                    02 / Soil Vitality
                  </span>
                  <h3 className="font-serif text-3xl mt-1 group-hover:text-gold transition-colors">
                    Fertilizers & Organic Nutrition
                  </h3>
                  <p className="text-xs text-ivory/80 mt-2">
                    Chelated Zinc-Boron, potassium humate, and cold-extracted kelp bio-stimulants.
                  </p>
                </div>
              </Link>

              <Link
                to="/shop?category=seeds"
                className="group relative min-h-[245px] overflow-hidden bg-forest text-ivory flex flex-col justify-end p-7"
              >
                <img
                  src="./images/cat-seeds.jpg"
                  alt="Certified Hybrid Seeds"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-expo group-hover:scale-105 opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/95 via-forest/40 to-transparent" />
                <div className="relative z-10">
                  <span className="font-mono text-[10px] uppercase tracking-eyebrow text-gold">
                    03 / Certified Genetics
                  </span>
                  <h3 className="font-serif text-3xl mt-1 group-hover:text-gold transition-colors">
                    Hybrid Paddy & Vegetable Seeds
                  </h3>
                  <p className="text-xs text-ivory/80 mt-2">
                    94%+ tested germination F1 hybrids bred for resilience and superior yield.
                  </p>
                </div>
              </Link>
            </div>
          </div>

          {/* Interactive 10-Category Editorial Index */}
          <div className="grid lg:grid-cols-12 gap-8 items-center pt-6 border-t border-forest/15">
            <div className="lg:col-span-7 divide-y divide-forest/10">
              {CATEGORIES.map((cat, idx) => (
                <Link
                  key={cat.id}
                  to={`/shop?category=${cat.id}`}
                  onMouseEnter={() => setHoveredCat(cat)}
                  className="group flex items-center justify-between py-4 transition-colors"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[11px] text-emerald-brand">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-serif text-2xl sm:text-3xl text-forest group-hover:text-emerald-brand group-hover:translate-x-2 transition-all duration-300">
                      {cat.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-wider text-charcoal/55">
                      {cat.featuredTag}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-forest/40 group-hover:text-emerald-brand transition-colors" />
                  </div>
                </Link>
              ))}
            </div>

            {/* Live Hover Preview Frame */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="bg-ivory p-6 border border-forest/10 shadow-lg">
                <div className="aspect-[4/3] overflow-hidden bg-cream relative">
                  <motion.img
                    key={hoveredCat.id}
                    initial={{ opacity: 0.4, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.45, ease: EASE_EXPO }}
                    src={hoveredCat.image}
                    alt={hoveredCat.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 right-3 w-24 h-28 border-2 border-ivory shadow-xl overflow-hidden bg-cream">
                    <img
                      src={hoveredCat.accentImage}
                      alt={hoveredCat.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="mt-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-eyebrow text-emerald-brand">
                      {hoveredCat.featuredTag}
                    </p>
                    <h4 className="font-serif text-3xl text-forest mt-1">{hoveredCat.name}</h4>
                    <p className="text-xs text-charcoal/70 mt-1.5 leading-relaxed">
                      {hoveredCat.shortDesc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          4. STICKY SCROLLING FEATURED PRODUCT SHOWCASE
      ================================================================ */}
      <section className="py-24 lg:py-32 bg-ivory">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Left Sticky Editorial Intro */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <p className="font-mono text-[11px] uppercase tracking-eyebrow text-emerald-brand">
                03 / Flagship Formulations
              </p>
              <RevealText
                as="h2"
                className="font-serif text-4xl sm:text-5xl text-forest leading-[1.05]"
              >
                Engineered for Resilient Yields
              </RevealText>
              <p className="text-sm text-charcoal/75 leading-relaxed">
                Explore our highest-rated crop protection bottles, chelated nutrients, and
                architectural-grade field equipment. Every listing discloses its exact active
                ingredient, DAE registration, and recommended field dosage.
              </p>
              <div className="pt-2">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-3 bg-forest text-ivory hover:bg-emerald-brand transition-colors px-7 py-3.5 text-xs font-semibold uppercase tracking-wider"
                >
                  View Full Catalog <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Varied Product Compositions */}
            <div className="lg:col-span-8 space-y-8">
              {featuredProducts[0] && (
                <ProductCard product={featuredProducts[0]} variant="featured-wide" index={0} />
              )}

              <div className="grid sm:grid-cols-2 gap-6">
                {featuredProducts.slice(1, 5).map((prod, idx) => (
                  <ProductCard key={prod.id} product={prod} variant="editorial" index={idx + 1} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          5. SPLIT-SCREEN STORYTELLING SECTION (DEEP FOREST GREEN)
      ================================================================ */}
      <section className="bg-forest text-ivory overflow-hidden">
        <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12">
          <div className="lg:col-span-6 min-h-[460px] lg:min-h-[680px] relative">
            <ParallaxImage
              src="./images/story-farmer.jpg"
              alt="Bangladeshi farmer inspecting golden-green rice stalks at sunrise"
              className="w-full h-full"
              speed={35}
            />
          </div>

          <div className="lg:col-span-6 px-6 sm:px-12 lg:px-16 py-20 lg:py-28 flex flex-col justify-center">
            <p className="font-mono text-[11px] uppercase tracking-eyebrow text-gold mb-4">
              04 / Field Stewardship
            </p>
            <RevealText
              as="h2"
              className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.06] text-ivory"
            >
              Science that honors the soil—and the hands that cultivate it.
            </RevealText>

            <FadeUp delay={0.15} className="space-y-5 mt-8 text-ivory/80 text-sm sm:text-base leading-relaxed">
              <p>
                Counterfeit pesticides and miscalculated dosages cost Bangladeshi farmers millions
                of tonnes in lost yield every season. Verdantia was founded to replace guesswork with
                traceable chemistry, clean safety documentation, and direct agronomist guidance.
              </p>
              <p>
                Whether you manage 50 acres of Boro paddy in Bogura, an export mango orchard in
                Rajshahi, or a thriving rooftop sanctuary in Dhaka, every parcel ships with
                batch-sealed authenticity and pre-harvest interval clarity.
              </p>
            </FadeUp>

            <div className="grid grid-cols-2 gap-6 mt-10 pt-8 border-t border-ivory/15">
              <div>
                <p className="font-serif text-3xl text-gold">24-Hr</p>
                <p className="text-xs text-ivory/70 mt-1">Agronomist prescription response</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-lime-soft">Zero</p>
                <p className="text-xs text-ivory/70 mt-1">Unregistered or grey-market stock</p>
              </div>
            </div>

            <div className="mt-10">
              <Link
                to="/crop-solutions"
                className="inline-flex items-center gap-3 border border-gold text-gold hover:bg-gold hover:text-forest transition-colors px-7 py-3.5 text-xs font-bold uppercase tracking-wider"
              >
                Explore Crop Protection Guides <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          6. HORIZONTAL PRODUCT CAROUSEL (NEW ARRIVALS & BEST SELLERS)
      ================================================================ */}
      <section className="py-24 lg:py-32 bg-ivory border-b border-forest/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-eyebrow text-emerald-brand mb-3">
                05 / Seasonal Releases & Best Sellers
              </p>
              <RevealText as="h2" className="font-serif text-4xl sm:text-5xl text-forest">
                Trusted Across Every Season
              </RevealText>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Previous products"
                className="w-11 h-11 border border-forest/25 text-forest hover:bg-forest hover:text-ivory transition-colors flex items-center justify-center"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Next products"
                className="w-11 h-11 border border-forest/25 text-forest hover:bg-forest hover:text-ivory transition-colors flex items-center justify-center"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto no-scrollbar pb-4 snap-x snap-mandatory"
          >
            {carouselProducts.map((prod, idx) => (
              <div key={prod.id} className="w-[290px] sm:w-[320px] shrink-0 snap-start">
                <ProductCard product={prod} variant="minimal" index={idx} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          7. INTERACTIVE CROP PROTECTION SOLUTIONS BAND
      ================================================================ */}
      <section className="py-24 lg:py-32 bg-cream/70">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-eyebrow text-emerald-brand mb-3">
                06 / Stage-Wise Agronomy
              </p>
              <RevealText as="h2" className="font-serif text-4xl sm:text-5xl text-forest">
                Tailored Crop Programs
              </RevealText>
            </div>
            <div className="flex flex-wrap gap-2">
              {CROP_SOLUTIONS.map((sol) => (
                <button
                  key={sol.id}
                  type="button"
                  onClick={() => setActiveCropId(sol.id)}
                  className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider border transition-colors ${
                    activeCropId === sol.id
                      ? 'bg-forest text-ivory border-forest'
                      : 'bg-ivory text-forest border-forest/20 hover:border-forest'
                  }`}
                >
                  {sol.crop}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            key={activeCrop.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_EXPO }}
            className="grid lg:grid-cols-12 bg-ivory border border-forest/10 overflow-hidden shadow-sm"
          >
            <div className="lg:col-span-5 relative min-h-[320px]">
              <img
                src={activeCrop.image}
                alt={activeCrop.crop}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-ivory">
                <span className="inline-block bg-gold text-forest font-mono text-[10px] font-bold uppercase tracking-wider px-3 py-1 mb-3">
                  {activeCrop.yieldLift}
                </span>
                <h3 className="font-serif text-3xl">{activeCrop.crop}</h3>
                <p className="text-xs text-ivory/80 mt-1">{activeCrop.subtitle}</p>
              </div>
            </div>

            <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="text-sm text-charcoal/75 leading-relaxed mb-7">{activeCrop.summary}</p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {activeCrop.stages.map((st) => {
                    const linkedProduct = PRODUCTS.find((p) => p.id === st.productId);
                    return (
                      <Link
                        key={st.stage}
                        to={linkedProduct ? `/product/${linkedProduct.id}` : '/shop'}
                        className="group p-4 bg-cream/60 hover:bg-forest hover:text-ivory border border-forest/10 transition-colors"
                      >
                        <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-brand group-hover:text-gold">
                          {st.stage}
                        </p>
                        <p className="text-xs mt-1.5 opacity-80">{st.focus}</p>
                        {linkedProduct && (
                          <p className="font-serif text-lg mt-2.5 flex items-center justify-between">
                            <span className="truncate">{linkedProduct.name}</span>
                            <ArrowUpRight className="w-4 h-4 shrink-0" />
                          </p>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-forest/10 flex items-center justify-between">
                <span className="font-mono text-[11px] text-charcoal/60">
                  Verified by Verdantia Agronomy Lab
                </span>
                <Link
                  to="/crop-solutions"
                  className="text-xs font-bold uppercase tracking-wider text-forest hover:text-emerald-brand inline-flex items-center gap-1.5"
                >
                  Full Program Guide <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================================================================
          8. AUTHORIZED BRAND SHOWCASE MARQUEE
      ================================================================ */}
      <section className="py-16 bg-ivory border-y border-forest/10 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 mb-8 flex items-center justify-between">
          <p className="font-mono text-[11px] uppercase tracking-eyebrow text-charcoal/60">
            Authorized Partner Brands
          </p>
          <Link
            to="/brands"
            className="text-xs font-semibold text-forest hover:text-emerald-brand inline-flex items-center gap-1"
          >
            All Partners <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="animate-marquee">
          {[...BRANDS, ...BRANDS].map((brand, idx) => (
            <Link
              key={`${brand.id}-${idx}`}
              to={`/shop?brand=${brand.id}`}
              className="mx-8 sm:mx-12 flex items-center gap-6 group"
            >
              <span className="font-serif text-3xl sm:text-4xl text-forest/75 group-hover:text-emerald-brand transition-colors whitespace-nowrap">
                {brand.name}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            </Link>
          ))}
        </div>
      </section>

      {/* ================================================================
          9. CUSTOMER TESTIMONIALS
      ================================================================ */}
      <section className="py-24 lg:py-32 bg-ivory">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-14">
            <p className="font-mono text-[11px] uppercase tracking-eyebrow text-emerald-brand mb-3">
              07 / Voices from the Field
            </p>
            <RevealText as="h2" className="font-serif text-4xl sm:text-5xl text-forest">
              Trusted by Growers & Agronomists Nationwide
            </RevealText>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item, idx) => (
              <FadeUp
                key={item.name}
                delay={idx * 0.1}
                className="bg-cream/65 border border-forest/10 p-8 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-8 h-8 text-gold mb-5" strokeWidth={1.4} />
                  <p className="font-serif text-2xl text-forest leading-snug">“{item.quote}”</p>
                </div>
                <div className="mt-8 pt-5 border-t border-forest/10">
                  <p className="font-semibold text-sm text-forest">{item.name}</p>
                  <p className="text-xs text-charcoal/65 mt-0.5">
                    {item.role} • {item.location}
                  </p>
                  <span className="inline-block mt-2.5 font-mono text-[10px] uppercase tracking-wider text-emerald-brand">
                    {item.crop}
                  </span>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          10. FULL-BLEED NEWSLETTER & ADVISORY CALLOUT
      ================================================================ */}
      <section className="relative py-24 lg:py-28 bg-forest text-ivory overflow-hidden">
        <img
          src="./images/cat-seeds.jpg"
          alt="Golden paddy grains and seeds"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <p className="font-mono text-[11px] uppercase tracking-eyebrow text-gold mb-3">
            Seasonal Agronomy Dispatch
          </p>
          <h2 className="font-serif text-4xl sm:text-6xl leading-tight">
            Stay Ahead of Every Season’s Pest & Weather Shift.
          </h2>
          <p className="text-sm sm:text-base text-ivory/80 mt-4 max-w-xl mx-auto">
            Join 42,000+ Bangladeshi growers receiving curated spray calendars, soil health briefs,
            and early access to certified F1 seed releases.
          </p>
          <form
            onSubmit={handleNewsletter}
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
          >
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 bg-ivory/10 border border-ivory/30 px-5 py-4 text-sm text-ivory placeholder:text-ivory/50 focus:outline-none focus:border-gold"
            />
            <button
              type="submit"
              className="bg-gold text-forest hover:bg-ivory transition-colors px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}


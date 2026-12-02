import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  Star,
  ShieldAlert,
  CheckCircle2,
  Sprout,
  FlaskConical,
  AlertTriangle,
  ChevronRight,
  Plus,
  Minus,
} from 'lucide-react';
import { PRODUCTS, formatBDT } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart, toggleWishlist, wishlist, setIsCartOpen } = useStore();

  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  const [activeImage, setActiveImage] = useState(product.gallery?.[0] || product.image);
  const [selectedPack, setSelectedPack] = useState(product.defaultPack);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('application');

  useEffect(() => {
    setActiveImage(product.gallery?.[0] || product.image);
    setSelectedPack(product.defaultPack);
    setQty(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  const isWishlisted = wishlist.includes(product.id);
  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.categoryId === product.categoryId || p.brandId === product.brandId)
  ).slice(0, 3);

  const isChemical = ['insecticides', 'fungicides', 'herbicides', 'plant-growth-regulators'].includes(
    product.categoryId
  );

  return (
    <div className="pt-20 bg-ivory min-h-screen">
      {/* Breadcrumb */}
      <div className="border-b border-forest/10 bg-cream/50">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-4 flex flex-wrap items-center gap-2 text-xs text-charcoal/65">
          <Link to="/" className="hover:text-forest">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/shop" className="hover:text-forest">Shop</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to={`/shop?category=${product.categoryId}`} className="hover:text-forest">
            {product.category}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-forest font-medium">{product.name}</span>
        </div>
      </div>

      {/* Main Split-Screen Product Experience */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Left Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-4">
            <div className="aspect-[4/4] bg-cream overflow-hidden border border-forest/10">
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.gallery && product.gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.gallery.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    className={`aspect-square overflow-hidden border transition-all ${
                      activeImage === img
                        ? 'border-forest ring-1 ring-forest'
                        : 'border-forest/15 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Agronomy & Purchase Column */}
          <div className="lg:col-span-6 space-y-7">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-wider text-emerald-brand">
                <span>{product.category}</span>
                <span>•</span>
                <span>{product.brand}</span>
                <span>•</span>
                <span className="text-charcoal/70">{product.usageInfo?.daeReg}</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl text-forest leading-tight mt-3">
                {product.name}
              </h1>

              <div className="flex flex-wrap items-center gap-5 mt-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-3xl font-semibold text-forest">
                    {formatBDT(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="font-mono text-sm text-charcoal/45 line-through">
                      {formatBDT(product.originalPrice)}
                    </span>
                  )}
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-charcoal/75">
                  <Star className="w-4 h-4 fill-gold text-gold" />
                  {product.rating} ({product.reviewCount} verified grower reviews)
                </span>
              </div>
            </div>

            {/* Technical Spec Box */}
            <div className="grid sm:grid-cols-2 gap-3 bg-cream/70 p-5 border border-forest/10">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-charcoal/55">
                  Active Ingredient
                </p>
                <p className="text-sm font-semibold text-forest mt-1">{product.activeIngredient}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-charcoal/55">
                  Recommended Dosage
                </p>
                <p className="text-sm font-semibold text-forest mt-1">{product.usageInfo?.dosage}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-charcoal/55">
                  Application Method
                </p>
                <p className="text-xs text-charcoal/80 mt-1">{product.usageInfo?.method}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-charcoal/55">
                  Pre-Harvest Interval (PHI)
                </p>
                <p className="text-xs text-charcoal/80 mt-1">{product.usageInfo?.phi}</p>
              </div>
            </div>

            <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
              {product.description}
            </p>

            {/* Pack Size & Quantity */}
            <div className="space-y-4 pt-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-charcoal/65 mb-2.5">
                  Pack Size
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.packSizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedPack(size)}
                      className={`px-4 py-2.5 font-mono text-xs border transition-colors ${
                        selectedPack === size
                          ? 'bg-forest text-ivory border-forest'
                          : 'border-forest/25 text-forest hover:border-forest'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <div className="flex items-center border border-forest/25 bg-ivory">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-4 hover:bg-forest/5"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 font-mono text-sm">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="p-4 hover:bg-forest/5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToCart(product.id, qty, selectedPack);
                    setIsCartOpen(true);
                  }}
                  className="flex-1 bg-forest text-ivory hover:bg-emerald-brand transition-colors py-4 px-6 text-xs font-bold uppercase tracking-[0.16em] flex items-center justify-center gap-2.5"
                >
                  <ShoppingBag className="w-4 h-4" /> Add to Cart
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Save to wishlist"
                  className={`p-4 border transition-colors ${
                    isWishlisted
                      ? 'bg-forest text-gold border-forest'
                      : 'border-forest/25 text-forest hover:bg-forest hover:text-ivory'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              <p className="text-xs text-emerald-brand font-medium flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                In Stock ({product.stock} sealed units available for nationwide dispatch)
              </p>
            </div>

            {/* Pesticide Legal & Safety Compliance Notice */}
            {isChemical && (
              <div className="bg-forest text-ivory p-5 border-l-4 border-gold space-y-2">
                <div className="flex items-center gap-2 text-gold font-mono text-xs uppercase tracking-wider">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Legal & Safe Pesticide Stewardship (DAE Bangladesh)</span>
                </div>
                <p className="text-xs text-ivory/85 leading-relaxed">
                  Always read the physical product label carefully prior to mixing. Use strictly on
                  approved crops at the calibrated dosage, wear full PPE, and observe the{' '}
                  <strong>{product.usageInfo?.phi}</strong> before harvest.
                </p>
              </div>
            )}

            {/* Tabbed Detailed Agronomy Information */}
            <div className="pt-4 border-t border-forest/15">
              <div className="flex flex-wrap gap-5 border-b border-forest/10 text-xs font-mono uppercase tracking-wider">
                {[
                  { id: 'application', label: 'Application & Crops' },
                  { id: 'safety', label: 'Safety & Label' },
                  { id: 'manufacturer', label: 'Manufacturer & Reviews' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-3 transition-colors border-b-2 ${
                      activeTab === tab.id
                        ? 'border-forest text-forest font-semibold'
                        : 'border-transparent text-charcoal/55 hover:text-forest'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="pt-6 text-sm text-charcoal/80 leading-relaxed">
                {activeTab === 'application' && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="font-serif text-2xl text-forest flex items-center gap-2 mb-2">
                        <FlaskConical className="w-5 h-5 text-emerald-brand" /> Application Instructions
                      </h3>
                      <p>{product.applicationInstructions}</p>
                    </div>
                    <div>
                      <h4 className="font-mono text-[11px] uppercase tracking-wider text-charcoal/60 mb-2.5">
                        Compatible Crops
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {product.cropCompatibility.map((crop) => (
                          <span
                            key={crop}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-cream border border-forest/15 text-xs text-forest"
                          >
                            <Sprout className="w-3.5 h-3.5 text-emerald-brand" /> {crop}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'safety' && (
                  <div className="space-y-4">
                    <h3 className="font-serif text-2xl text-forest flex items-center gap-2">
                      <ShieldAlert className="w-5 h-5 text-emerald-brand" /> Safety Precautions & Handling
                    </h3>
                    <ul className="space-y-2.5">
                      {product.safetyInstructions.map((rule) => (
                        <li key={rule} className="flex items-start gap-2.5 text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-brand mt-2 shrink-0" />
                          <span>{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeTab === 'manufacturer' && (
                  <div className="space-y-6">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-charcoal/55">
                        Authorized Manufacturer / Importer
                      </p>
                      <p className="font-medium text-forest mt-1">{product.manufacturer}</p>
                    </div>
                    <div className="space-y-4 pt-4 border-t border-forest/10">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-charcoal/55">
                        Recent Grower Reviews
                      </p>
                      <div className="p-4 bg-cream/60 border border-forest/10">
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <strong className="text-forest">Kamrul Islam • Dinajpur</strong>
                          <span className="text-gold">★★★★★</span>
                        </div>
                        <p className="text-xs text-charcoal/75">
                          Sealed original bottle delivered within 48 hours. Excellent field control
                          within two days of spraying at the exact recommended dosage.
                        </p>
                      </div>
                      <div className="p-4 bg-cream/60 border border-forest/10">
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <strong className="text-forest">Anisur Rahman • Rajshahi</strong>
                          <span className="text-gold">★★★★★</span>
                        </div>
                        <p className="text-xs text-charcoal/75">
                          Genuine batch code verified with manufacturer. Great guidance from
                          Verdantia’s agronomist hotline.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Solutions */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-forest/10 bg-cream/55 py-16 lg:py-24">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
            <h2 className="font-serif text-4xl text-forest mb-10">Complementary Formulations</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} variant="editorial" index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}


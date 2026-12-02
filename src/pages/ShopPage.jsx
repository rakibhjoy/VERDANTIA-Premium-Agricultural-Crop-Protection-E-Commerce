import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Search, X } from 'lucide-react';
import { PRODUCTS, CATEGORIES, BRANDS } from '../data/catalog';
import ProductCard from '../components/ProductCard';
import { RevealText } from '../components/MotionPrimitives';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get('brand') || 'all');
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [maxPrice, setMaxPrice] = useState(5000);
  const [sortBy, setSortBy] = useState('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'all');
    setSelectedBrand(searchParams.get('brand') || 'all');
    setSearchTerm(searchParams.get('q') || '');
  }, [searchParams]);

  const updateCategory = (cat) => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  const updateBrand = (br) => {
    setSelectedBrand(br);
    const next = new URLSearchParams(searchParams);
    if (br === 'all') next.delete('brand');
    else next.set('brand', br);
    setSearchParams(next, { replace: true });
  };

  const clearAll = () => {
    setSelectedCategory('all');
    setSelectedBrand('all');
    setSearchTerm('');
    setMaxPrice(5000);
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.categoryId === selectedCategory);
    }
    if (selectedBrand !== 'all') {
      list = list.filter((p) => p.brandId === selectedBrand);
    }
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.activeIngredient.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    list = list.filter((p) => p.price <= maxPrice);

    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);

    return list;
  }, [selectedCategory, selectedBrand, searchTerm, maxPrice, sortBy]);

  const activeCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory);

  const FilterPanel = (
    <div className="space-y-8">
      {/* Search */}
      <div>
        <label className="font-mono text-[10px] uppercase tracking-eyebrow text-charcoal/60 block mb-2.5">
          Search Catalog
        </label>
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Formula, crop, brand..."
            className="w-full bg-ivory border border-forest/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest pr-9"
          />
          <Search className="w-4 h-4 text-forest/45 absolute right-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Category Filter */}
      <div>
        <p className="font-mono text-[10px] uppercase tracking-eyebrow text-charcoal/60 mb-3">
          Categories
        </p>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => updateCategory('all')}
            className={`w-full text-left px-3 py-2 text-sm flex justify-between transition-colors ${
              selectedCategory === 'all'
                ? 'bg-forest text-ivory font-medium'
                : 'text-charcoal/80 hover:bg-forest/5'
            }`}
          >
            <span>All Products</span>
            <span className="font-mono text-xs opacity-70">{PRODUCTS.length}</span>
          </button>
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => updateCategory(cat.id)}
                className={`w-full text-left px-3 py-2 text-sm flex justify-between transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-forest text-ivory font-medium'
                    : 'text-charcoal/80 hover:bg-forest/5'
                }`}
              >
                <span className="truncate">{cat.name}</span>
                <span className="font-mono text-xs opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Brand Filter */}
      <div>
        <p className="font-mono text-[10px] uppercase tracking-eyebrow text-charcoal/60 mb-3">
          Authorized Brands
        </p>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => updateBrand('all')}
            className={`w-full text-left px-3 py-2 text-sm transition-colors ${
              selectedBrand === 'all'
                ? 'bg-forest text-ivory font-medium'
                : 'text-charcoal/80 hover:bg-forest/5'
            }`}
          >
            All Brands
          </button>
          {BRANDS.map((brand) => (
            <button
              key={brand.id}
              type="button"
              onClick={() => updateBrand(brand.id)}
              className={`w-full text-left px-3 py-2 text-sm transition-colors ${
                selectedBrand === brand.id
                  ? 'bg-forest text-ivory font-medium'
                  : 'text-charcoal/80 hover:bg-forest/5'
              }`}
            >
              {brand.name}
            </button>
          ))}
        </div>
      </div>

      {/* Price Slider */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <span className="font-mono text-[10px] uppercase tracking-eyebrow text-charcoal/60">
            Max Price (BDT)
          </span>
          <span className="font-mono text-xs font-semibold text-forest">
            ৳{maxPrice.toLocaleString('en-BD')}
          </span>
        </div>
        <input
          type="range"
          min={400}
          max={5000}
          step={100}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-forest"
        />
      </div>

      <button
        type="button"
        onClick={clearAll}
        className="w-full py-2.5 border border-forest/25 text-xs font-semibold uppercase tracking-wider text-forest hover:bg-forest hover:text-ivory transition-colors"
      >
        Reset All Filters
      </button>
    </div>
  );

  return (
    <div className="pt-20 bg-ivory min-h-screen">
      {/* Editorial Header Banner */}
      <section className="bg-forest text-ivory py-16 lg:py-20 border-b border-ivory/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <p className="font-mono text-[11px] uppercase tracking-eyebrow text-gold mb-3">
            Verdantia Catalog / {activeCategoryObj ? activeCategoryObj.name : 'All Divisions'}
          </p>
          <RevealText as="h1" className="font-serif text-4xl sm:text-6xl leading-tight">
            {activeCategoryObj ? activeCategoryObj.name : 'Agricultural Solutions Catalog'}
          </RevealText>
          <p className="text-sm sm:text-base text-ivory/75 max-w-2xl mt-3">
            {activeCategoryObj
              ? activeCategoryObj.shortDesc
              : 'Browse authentic, DAE-approved crop protection formulations, chelated fertilizers, certified F1 seeds, and precision sprayers.'}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-16">
        {/* Top Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-forest/15">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2 border border-forest/25 text-xs font-semibold uppercase tracking-wider text-forest"
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>
            <p className="font-mono text-xs text-charcoal/70">
              Showing <strong className="text-forest">{filteredProducts.length}</strong> formulations
            </p>
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="sort-select" className="font-mono text-[11px] uppercase text-charcoal/60">
              Sort:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-cream border border-forest/20 px-3.5 py-2 text-xs font-medium text-forest focus:outline-none focus:border-forest"
            >
              <option value="featured">Featured First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-10">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-28 bg-cream/60 border border-forest/10 p-6">
              {FilterPanel}
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="bg-cream/60 border border-forest/10 p-14 text-center">
                <h3 className="font-serif text-3xl text-forest">No matching products found</h3>
                <p className="text-sm text-charcoal/70 mt-2">
                  Try widening your price limit or resetting category and brand filters.
                </p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="mt-6 bg-forest text-ivory px-6 py-3 text-xs font-semibold uppercase tracking-wider hover:bg-emerald-brand"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product, idx) => (
                  <ProductCard key={product.id} product={product} variant="editorial" index={idx} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Modal */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[80] bg-charcoal/60 backdrop-blur-sm lg:hidden flex justify-end">
          <div className="w-full max-w-sm bg-ivory h-full p-6 overflow-y-auto">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-forest/10">
              <h3 className="font-serif text-2xl text-forest">Refine Catalog</h3>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-2 border border-forest/20"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {FilterPanel}
          </div>
        </div>
      )}
    </div>
  );
}


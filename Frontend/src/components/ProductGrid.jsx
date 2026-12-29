import React, { useState, useMemo, useEffect } from 'react';
import ProductCard from './ProductCard';
import { CATEGORIES, PRODUCTS as LOCAL_PRODUCTS } from '../data/products';
import { Search, SlidersHorizontal, Sparkles } from 'lucide-react';

export default function ProductGrid({ 
  activeCategory, 
  onSelectCategory, 
  onCustomize, 
  onAddToCart,
  onViewDetail
}) {
  const [productsList, setProductsList] = useState(LOCAL_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular');

  // Fetch live products from backend if available, fallback to authentic local catalog
  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data && data.data.length > 0) {
          setProductsList(data.data);
        }
      })
      .catch(() => {
        // Fallback to local catalog silently (Zero-downtime)
        setProductsList(LOCAL_PRODUCTS);
      });
  }, []);

  // Filter & Sort computation (Fast client-side, zero lag)
  const filteredProducts = useMemo(() => {
    let result = [...productsList];

    // Filter by Category
    if (activeCategory && activeCategory !== 'all') {
      result = result.filter(p => p.category === activeCategory);
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        (p.tagline && p.tagline.toLowerCase().includes(q)) ||
        (p.description && p.description.toLowerCase().includes(q))
      );
    }

    // Sort
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [productsList, activeCategory, searchQuery, sortBy]);

  return (
    <section id="products" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-6 border-b border-white/10 gap-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#E5A93C]/10 border border-[#E5A93C]/30 text-[#F5C563] text-xs font-semibold uppercase tracking-widest mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Luxury Gift Catalog</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-luxury">
            Trending Personalized <span className="gold-gradient-text">Gifts</span>
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Capture every priceless memory with high-definition customized printing.
          </p>
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search mug, lamp, t-shirt..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-slate-500 focus:border-[#E5A93C] focus:outline-none"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="relative w-full sm:w-48">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#0F1522] border border-white/10 text-slate-300 text-xs focus:border-[#E5A93C] focus:outline-none cursor-pointer"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated (★ 4.9+)</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Pills Filter */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeCategory === cat.id
                ? 'bg-[#E5A93C] text-black shadow-lg shadow-[#E5A93C]/20 font-bold'
                : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/5'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard
              key={product._id || product.id}
              product={product}
              onCustomize={onCustomize}
              onAddToCart={onAddToCart}
              onViewDetail={onViewDetail}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 p-8 rounded-3xl bg-white/[0.02] border border-white/5">
          <p className="text-base text-slate-300">No gifts found matching your search.</p>
          <button
            onClick={() => { setSearchQuery(''); onSelectCategory('all'); }}
            className="mt-4 px-4 py-2 rounded-xl bg-[#E5A93C] text-black font-semibold text-xs cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}

    </section>
  );
}

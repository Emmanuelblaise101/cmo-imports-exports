'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Check, ShoppingBag, Eye } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';

export default function ExportsCatalog({ initialProducts }) {
  const { addItem } = useEnquiry();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = ['All'];
    initialProducts.forEach(p => {
      if (p.category && !cats.includes(p.category)) {
        cats.push(p.category);
      }
    });
    return cats;
  }, [initialProducts]);

  // Filter products based on search & category selection
  const filteredProducts = useMemo(() => {
    return initialProducts.filter(p => {
      // Status must be published
      if (p.status !== 'published') return false;

      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.short_desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            (p.category && p.category.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [initialProducts, selectedCategory, searchQuery]);

  return (
    <div>
      {/* Search and Category Filter Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12 bg-white p-6 rounded-[2rem] border border-slate-200/50 shadow-sm">
        {/* Search */}
        <div className="relative w-full md:max-w-xs">
          <input
            type="text"
            placeholder="Search export goods..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-accent text-sm"
          />
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto justify-start md:justify-end">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200/50 text-slate-500">
          <p className="text-sm font-medium">No exported products found matching your criteria.</p>
          <button
            onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
            className="mt-4 text-xs font-bold text-accent hover:underline"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/50 shadow-sm hover-lift flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <img
                    src={p.images?.[0] || 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=300'}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 bg-accent text-primary font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                    {p.badge_label || p.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-bold text-lg text-primary mb-1 truncate">{p.name}</h3>
                  <p className="text-xs text-slate-500 mb-4 line-clamp-1">{p.short_desc}</p>
                  
                  <div className="bg-primary/5 rounded-2xl p-3 mb-4">
                    <span className="block text-[10px] text-slate-500 font-semibold uppercase tracking-wider">
                      FOB Price (Lagos Port)
                    </span>
                    <span className="font-heading font-extrabold text-xl text-primary">
                      ₦{p.price_ngn?.toLocaleString()} / {p.price_unit?.replace('per ', '') || 'MT'}
                    </span>
                    <span className="text-[10px] text-slate-600 font-medium block mt-0.5">
                      Reference Value: ${p.price_usd?.toLocaleString()} USD / {p.price_unit?.replace('per ', '') || 'MT'}
                    </span>
                  </div>

                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {p.min_order && (
                      <li className="flex items-center gap-1.5 text-accent font-bold">
                        <Check className="w-3.5 h-3.5 text-accent shrink-0" />
                        <span>Min Order Volume: {p.min_order}</span>
                      </li>
                    )}
                    {p.specs?.slice(0, 3).map((spec, sidx) => (
                      <li key={sidx} className="flex items-start gap-1.5">
                        <Check className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                        <span className="truncate">
                          <strong>{spec.key}:</strong> {spec.value}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="p-6 pt-0 space-y-2">
                <button
                  onClick={() => addItem(p, 1)}
                  className="btn-premium w-full text-center bg-primary text-white py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  <ShoppingBag className="w-3.5 h-3.5" /> Add to Enquiry List
                  <span className="btn-hover-bg bg-accent"></span>
                </button>
                <Link
                  href={`/products/export/${p.slug}`}
                  className="w-full text-center border border-slate-200 text-slate-700 py-2.5 rounded-xl font-bold text-xs hover:bg-slate-50 transition-colors flex items-center justify-center gap-1.5 hover-lift"
                >
                  <Eye className="w-3.5 h-3.5" /> View Specifications
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

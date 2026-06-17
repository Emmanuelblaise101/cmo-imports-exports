'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { UploadCloud, Plus, Search, Trash2, Edit, Check, AlertCircle } from 'lucide-react';

export default function AdminExportProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState({ type: '', text: '' });

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/admin/products?type=export');
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      }
    } catch (e) {
      console.error('Error fetching exports', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id, name) => {
    if (!confirm(`Are you sure you want to delete "${name}"? This action cannot be undone.`)) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/products/${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setFeedbackMsg({ type: 'success', text: `Commodity "${name}" deleted successfully.` });
        setProducts(products.filter(p => p.id !== id));
        setTimeout(() => setFeedbackMsg({ type: '', text: '' }), 4000);
      } else {
        const err = await response.json();
        setFeedbackMsg({ type: 'error', text: err.message || 'Failed to delete commodity.' });
      }
    } catch (e) {
      console.error(e);
      setFeedbackMsg({ type: 'error', text: 'Network error occurred.' });
    }
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Top action header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-heading font-bold text-primary">Exported Commodities Catalog</h2>
          <p className="text-xs text-slate-500 mt-0.5">Manage West African agricultural crops and minerals live on the public exports catalog</p>
        </div>
        <Link
          href="/admin/export-products/new"
          className="btn-premium bg-primary text-white font-bold px-5 py-3 rounded-xl text-xs flex items-center gap-1.5 shadow-md shrink-0"
        >
          <Plus className="w-4.5 h-4.5" /> Add Export Crop
          <span className="btn-hover-bg bg-accent"></span>
        </Link>
      </div>

      {feedbackMsg.text && (
        <div className={`p-4 rounded-xl text-xs flex items-center gap-2 border ${
          feedbackMsg.type === 'success'
            ? 'bg-green-50 text-green-700 border-green-200'
            : 'bg-red-50 text-red-700 border-red-200'
        }`}>
          {feedbackMsg.type === 'success' ? <Check className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          <span>{feedbackMsg.text}</span>
        </div>
      )}

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/50 shadow-sm flex items-center max-w-md relative">
        <input
          type="text"
          placeholder="Search by crop name or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-11 pr-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-accent text-sm"
        />
        <Search className="w-5 h-5 text-slate-400 absolute left-8 top-1/2 -translate-y-1/2" />
      </div>

      {/* Products table */}
      <div className="bg-white rounded-3xl border border-slate-200/50 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-slate-500 text-sm">
            Loading commodities...
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-sm">
            No commodities found matching your search.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 font-bold text-slate-500 uppercase tracking-wider">
                  <th className="p-4">Commodity Info</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">FOB Price (NGN)</th>
                  <th className="p-4">Reference Cost (USD)</th>
                  <th className="p-4">Min Order</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.images?.[0] || 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=300'}
                          alt={p.name}
                          className="w-12 h-12 object-cover rounded-xl bg-slate-100 border border-slate-200/40 shrink-0"
                        />
                        <div>
                          <div className="font-bold text-primary text-sm">{p.name}</div>
                          <div className="text-[10px] text-slate-400 mt-0.5 truncate max-w-xs">{p.short_desc}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full font-semibold uppercase tracking-wider text-[9px]">
                        {p.category}
                      </span>
                    </td>
                    <td className="p-4 font-bold text-primary">₦{p.price_ngn?.toLocaleString()} / {p.price_unit?.replace('per ', '') || 'MT'}</td>
                    <td className="p-4 text-slate-600 font-medium">${p.price_usd?.toLocaleString()} USD</td>
                    <td className="p-4 text-slate-500 font-mono">{p.min_order || 'N/A'}</td>
                    <td className="p-4 text-right space-x-2">
                      <Link
                        href={`/admin/export-products/${p.id}/edit`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 text-primary font-bold hover:bg-slate-200 transition-colors"
                      >
                        <Edit className="w-3.5 h-3.5" /> Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(p.id, p.name)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 text-red-600 font-bold hover:bg-red-100 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}

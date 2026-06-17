'use client';

import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';

export default function EnquiryDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, clearCart } = useEnquiry();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    location: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.length === 0) return;

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_info: formData,
          items: items.map(item => ({
            product_id: item.id,
            product_name: item.name,
            product_type: item.type,
            quantity: item.quantity,
            notes: item.notes || ''
          }))
        })
      });

      if (response.ok) {
        setIsSuccess(true);
        clearCart();
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          location: '',
          message: ''
        });
      } else {
        const err = await response.json();
        setErrorMsg(err.message || 'Failed to submit enquiry. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('A network error occurred. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-primary/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsOpen(false)}
      />

      <div className="absolute inset-y-0 right-0 w-full flex">
        <div className="w-full sm:max-w-md bg-white shadow-2xl flex flex-col h-full ml-auto">
          {/* Header */}
          <div className="px-6 py-5 bg-primary text-white flex items-center justify-between">
            <h2 className="text-xl font-heading font-bold">Enquiry Cart</h2>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-accent transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Scrollable Content Container */}
          <div className="flex-1 overflow-y-auto px-6 py-6 scrollbar-thin">
            {isSuccess ? (
              <div className="text-center py-12 flex flex-col items-center justify-center h-full">
                <CheckCircle2 className="w-16 h-16 text-green-500 mb-4 animate-bounce" />
                <h3 className="text-2xl font-heading font-extrabold text-primary mb-2">Request Received!</h3>
                <p className="text-sm text-slate-600 mb-8 max-w-sm">
                  Thank you for submitting your enquiry. Our trade desk will review the specifications and send a formal quote in less than 24 hours.
                </p>
                <button
                  onClick={() => {
                    setIsSuccess(false);
                    setIsOpen(false);
                  }}
                  className="btn-premium bg-primary text-white font-bold px-8 py-3 rounded-xl"
                >
                  Continue Browsing
                  <span className="btn-hover-bg bg-accent"></span>
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="text-center py-16 flex flex-col items-center justify-center h-full text-slate-500">
                <Trash2 className="w-12 h-12 text-slate-300 mb-4" />
                <p className="text-sm font-medium">Your enquiry cart is empty.</p>
                <p className="text-xs text-slate-400 mt-1">Browse our catalogs to add items and request a trade quote.</p>
                <button
                  onClick={() => setIsOpen(false)}
                  className="mt-6 px-5 py-2 border border-primary text-primary font-bold rounded-lg text-xs hover:bg-slate-50 transition-colors"
                >
                  Explore Products
                </button>
              </div>
            ) : (
              <div>
                {/* List of items */}
                <h3 className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-4">Selected Products</h3>
                <div className="space-y-4 mb-8">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 p-3 bg-slate-50 rounded-2xl border border-slate-100"
                    >
                      <img
                        src={item.images?.[0] || 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=300'}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-xl bg-slate-200"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-primary truncate">{item.name}</h4>
                        <p className="text-xs text-slate-500 capitalize">{item.type} • {item.category}</p>
                        
                        {/* Quantity controls */}
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 bg-white rounded border border-slate-200 flex items-center justify-center hover:bg-slate-50 text-slate-600"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-primary w-6 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 bg-white rounded border border-slate-200 flex items-center justify-center hover:bg-slate-50 text-slate-600"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                          {item.min_order && (
                            <span className="text-[10px] text-slate-400 ml-2">Min order: {item.min_order}</span>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-slate-400 hover:text-red-500 p-2 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <hr className="border-slate-100 my-6" />

                {/* Submission Form */}
                <h3 className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-4 font-heading">Submit Quote Enquiry</h3>
                
                {errorMsg && (
                  <div className="bg-red-50 text-red-600 text-xs p-3 rounded-lg border border-red-100 mb-4">
                    {errorMsg}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="e.g. john@company.com"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="e.g. +234 803..."
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Company Name</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="e.g. Acme Corp Ltd"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Port / Delivery Location *</label>
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Apapa Port, Lagos"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Enquiry Details / Specs Notes</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="3"
                      placeholder="Specify customized packaging, configurations, or shipping speed preferences..."
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-premium w-full text-center bg-primary text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 mt-6"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Bulk Enquiry Request'}
                    {!isSubmitting && <ArrowRight className="w-4 h-4" />}
                    <span className="btn-hover-bg bg-accent"></span>
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

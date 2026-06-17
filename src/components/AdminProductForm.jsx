'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Trash2, ArrowLeft, Save, Upload, Check, AlertCircle } from 'lucide-react';

export default function AdminProductForm({ initialData, type }) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    short_desc: '',
    full_desc: '',
    price_ngn: '',
    price_usd: '',
    price_unit: type === 'import' ? 'per Unit' : 'per MT',
    min_order: '',
    badge_label: '',
    images: [],
    specs: []
  });
  const [newImageUrI, setNewImageUrI] = useState('');
  const [specKey, setSpecKey] = useState('');
  const [specValue, setSpecValue] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        price_ngn: initialData.price_ngn || '',
        price_usd: initialData.price_usd || '',
        specs: initialData.specs || [],
        images: initialData.images || []
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle file uploads
  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setFeedback({ type: '', text: '' });

    const uploadForm = new FormData();
    uploadForm.append('file', file);

    try {
      const response = await fetch('/api/admin/upload', {
        method: 'POST',
        body: uploadForm
      });

      if (response.ok) {
        const result = await response.json();
        setFormData(prev => ({
          ...prev,
          images: [...prev.images, result.url]
        }));
      } else {
        const err = await response.json();
        setFeedback({ type: 'error', text: err.message || 'File upload failed.' });
      }
    } catch (err) {
      console.error(err);
      setFeedback({ type: 'error', text: 'Network error during upload.' });
    } finally {
      setIsUploading(false);
    }
  };

  const addImageUri = () => {
    if (!newImageUrI) return;
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, newImageUrI]
    }));
    setNewImageUrI('');
  };

  const removeImage = (idx) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx)
    }));
  };

  const addSpec = () => {
    if (!specKey || !specValue) return;
    setFormData(prev => ({
      ...prev,
      specs: [...prev.specs, { key: specKey, value: specValue }]
    }));
    setSpecKey('');
    setSpecValue('');
  };

  const removeSpec = (idx) => {
    setFormData(prev => ({
      ...prev,
      specs: prev.specs.filter((_, i) => i !== idx)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFeedback({ type: '', text: '' });

    const payload = {
      ...formData,
      type
    };

    const isEdit = !!initialData?.id;
    const url = isEdit ? `/api/admin/products/${initialData.id}` : '/api/admin/products';
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setFeedback({
          type: 'success',
          text: `Product ${isEdit ? 'updated' : 'created'} successfully.`
        });
        setTimeout(() => {
          router.push(`/admin/${type}-products`);
          router.refresh();
        }, 1500);
      } else {
        const err = await response.json();
        setFeedback({ type: 'error', text: err.message || 'Failed to save product.' });
      }
    } catch (err) {
      console.error(err);
      setFeedback({ type: 'error', text: 'A network error occurred.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Back button */}
      <button
        onClick={() => router.push(`/admin/${type}-products`)}
        className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-primary font-bold transition-all hover-lift"
      >
        <ArrowLeft className="w-4 h-4" /> Back to listings
      </button>

      {feedback.text && (
        <div className={`p-4 rounded-xl text-xs flex items-center gap-2 border ${
          feedback.type === 'success'
            ? 'bg-green-50 text-green-700 border-green-200'
            : 'bg-red-50 text-red-700 border-red-200'
        }`}>
          {feedback.type === 'success' ? <Check className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          <span>{feedback.text}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-[2rem] border border-slate-200/50 shadow-sm p-6 md:p-8 space-y-8">
        
        {/* Section 1: Basic Info */}
        <div>
          <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-6 pb-2 border-b border-slate-100 font-heading">
            1. Basic Information
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Product Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="e.g. Lexus RX 350 2021"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Category *</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                placeholder={type === 'import' ? 'e.g. Automotive, Computing, Appliances' : 'e.g. Agricultural Commodities'}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Short Description / Subtitle *</label>
              <input
                type="text"
                name="short_desc"
                value={formData.short_desc}
                onChange={handleChange}
                required
                placeholder="e.g. Foreign Used SUV - F-Sport Edition"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Badge Label (optional)</label>
              <input
                type="text"
                name="badge_label"
                value={formData.badge_label}
                onChange={handleChange}
                placeholder="e.g. AVAILABLE, PREMIUM, OUT OF STOCK"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent text-sm"
              />
            </div>
          </div>

          <div className="space-y-2 mt-6">
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Full Description (HTML Supported) *</label>
            <textarea
              name="full_desc"
              value={formData.full_desc}
              onChange={handleChange}
              rows="5"
              placeholder="Provide a detailed specifications description with paragraphs. E.g. <p>Sourced from North America...</p>"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent text-sm font-mono"
            />
          </div>
        </div>

        {/* Section 2: Pricing & Volume */}
        <div>
          <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-6 pb-2 border-b border-slate-100 font-heading">
            2. Pricing & Quantities
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Price (NGN) *</label>
              <input
                type="number"
                name="price_ngn"
                value={formData.price_ngn}
                onChange={handleChange}
                required
                placeholder="e.g. 28000000"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Price Reference (USD) *</label>
              <input
                type="number"
                name="price_usd"
                value={formData.price_usd}
                onChange={handleChange}
                required
                placeholder="e.g. 36000"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Price Unit *</label>
              <input
                type="text"
                name="price_unit"
                value={formData.price_unit}
                onChange={handleChange}
                required
                placeholder="e.g. per Unit, per MT, per Bale"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Minimum Order Volume</label>
              <input
                type="text"
                name="min_order"
                value={formData.min_order}
                onChange={handleChange}
                placeholder="e.g. 1 Unit, 10 MT (Leave blank if not applicable)"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent text-sm"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Technical Specifications */}
        <div>
          <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-6 pb-2 border-b border-slate-100 font-heading">
            3. Product Specifications (Key/Value pairs)
          </h3>

          {formData.specs.length > 0 && (
            <div className="border border-slate-200 rounded-2xl overflow-hidden mb-6 text-xs bg-slate-50">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 font-bold text-slate-500 text-left">
                    <th className="p-3">Specification Key</th>
                    <th className="p-3">Specification Value</th>
                    <th className="p-3 text-right">Remove</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {formData.specs.map((s, idx) => (
                    <tr key={idx} className="hover:bg-slate-100/50">
                      <td className="p-3 font-semibold text-primary">{s.key}</td>
                      <td className="p-3 text-slate-600">{s.value}</td>
                      <td className="p-3 text-right">
                        <button
                          type="button"
                          onClick={() => removeSpec(idx)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4 inline" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="flex gap-4 items-end bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex-1 space-y-1">
              <label className="block text-[10px] font-bold text-slate-500 uppercase">Spec Key</label>
              <input
                type="text"
                value={specKey}
                onChange={(e) => setSpecKey(e.target.value)}
                placeholder="e.g. Engine, Outturn (KOR), Moisture"
                className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-accent"
              />
            </div>
            <div className="flex-1 space-y-1">
              <label className="block text-[10px] font-bold text-slate-500 uppercase">Spec Value</label>
              <input
                type="text"
                value={specValue}
                onChange={(e) => setSpecValue(e.target.value)}
                placeholder="e.g. 3.5L V6 AWD, 48-50 lbs, Max 7.5%"
                className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-accent"
              />
            </div>
            <button
              type="button"
              onClick={addSpec}
              className="bg-primary hover:bg-slate-800 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1 inline-block shrink-0 h-[38px] transition-colors"
            >
              <Plus className="w-4 h-4" /> Add Row
            </button>
          </div>
        </div>

        {/* Section 4: Images */}
        <div>
          <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-6 pb-2 border-b border-slate-100 font-heading">
            4. Product Gallery Images
          </h3>

          {formData.images.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              {formData.images.map((img, idx) => (
                <div key={idx} className="relative group aspect-video rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                  <img src={img} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="absolute inset-0 bg-red-600/80 text-white flex items-center justify-center font-bold text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-5 h-5 mr-1" /> Delete
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-4 rounded-2xl border border-slate-100">
            {/* File Upload */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-500 uppercase">Upload Local Image File</label>
              <div className="flex items-center gap-3">
                <label className="cursor-pointer bg-white border border-slate-200 hover:bg-slate-50 px-4 py-3 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-1.5 shadow-sm transition-colors">
                  <Upload className="w-4.5 h-4.5 text-slate-400" /> {isUploading ? 'Uploading...' : 'Select File'}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    disabled={isUploading}
                  />
                </label>
                <span className="text-[10px] text-slate-400">JPG, PNG, WebP format (stored in /uploads/)</span>
              </div>
            </div>

            {/* URL Input */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-500 uppercase">Or Add Image URL Link</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newImageUrI}
                  onChange={(e) => setNewImageUrI(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-accent"
                />
                <button
                  type="button"
                  onClick={addImageUri}
                  className="bg-primary hover:bg-slate-800 text-white font-bold px-4 py-2.5 rounded-xl text-xs shrink-0 transition-colors"
                >
                  Add Link
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Form controls */}
        <div className="pt-6 border-t border-slate-100 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => router.push(`/admin/${type}-products`)}
            className="px-6 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-3 rounded-xl bg-accent text-primary font-bold text-xs flex items-center gap-1.5 shadow-md hover:shadow-lg transition-all"
          >
            <Save className="w-4.5 h-4.5" /> {isSubmitting ? 'Saving Item...' : 'Save Product Listing'}
          </button>
        </div>

      </form>
    </div>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save, Upload, Check, AlertCircle, Trash2 } from 'lucide-react';

export default function AdminBoardMemberForm({ initialData }) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    bio: '',
    initials: '',
    image: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        role: initialData.role || '',
        bio: initialData.bio || '',
        initials: initialData.initials || '',
        image: initialData.image || ''
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle local file upload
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
          image: result.url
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

  const removeImage = () => {
    setFormData(prev => ({
      ...prev,
      image: ''
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFeedback({ type: '', text: '' });

    const isEdit = !!initialData?.id;
    const url = isEdit ? `/api/admin/board/${initialData.id}` : '/api/admin/board';
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setFeedback({
          type: 'success',
          text: `Board member ${isEdit ? 'updated' : 'created'} successfully.`
        });
        setTimeout(() => {
          router.push('/admin/board');
          router.refresh();
        }, 1500);
      } else {
        const err = await response.json();
        setFeedback({ type: 'error', text: err.message || 'Failed to save board member.' });
      }
    } catch (err) {
      console.error(err);
      setFeedback({ type: 'error', text: 'A network error occurred.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const nameInitials = formData.name 
    ? formData.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
    : '??';

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Back button */}
      <button
        onClick={() => router.push('/admin/board')}
        className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-primary font-bold transition-all hover-lift"
      >
        <ArrowLeft className="w-4 h-4" /> Back to members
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
        
        {/* Basic Info */}
        <div className="space-y-6">
          <h3 className="text-sm font-bold text-primary uppercase tracking-wider pb-2 border-b border-slate-100 font-heading">
            Board Member Details
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="e.g. Chief O. Onyekwelu"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Role / Position *</label>
              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
                placeholder="e.g. Managing Director & CEO"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Initials Fallback <span className="text-slate-400 font-normal">(Optional, e.g. CO)</span>
              </label>
              <input
                type="text"
                name="initials"
                value={formData.initials}
                onChange={handleChange}
                placeholder={`Auto: ${nameInitials}`}
                maxLength="3"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent text-sm font-mono"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Biography *</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows="4"
              required
              placeholder="e.g. 20+ years of global trade, procurement, and import-export operations."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent text-sm"
            />
          </div>
        </div>

        {/* Photo Upload */}
        <div className="space-y-6">
          <h3 className="text-sm font-bold text-primary uppercase tracking-wider pb-2 border-b border-slate-100 font-heading">
            Member Photo
          </h3>

          <div className="flex flex-col sm:flex-row gap-6 items-center">
            {/* Visual Preview */}
            <div className="w-32 h-40 bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 flex items-center justify-center shrink-0 shadow-inner relative group">
              {formData.image ? (
                <>
                  <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute inset-0 bg-red-600/80 text-white flex items-center justify-center text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-4.5 h-4.5 mr-1" /> Remove
                  </button>
                </>
              ) : (
                <div className="font-heading text-4xl font-bold text-primary/30 uppercase">
                  {formData.initials || nameInitials}
                </div>
              )}
            </div>

            <div className="flex-1 w-full space-y-4">
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-4">
                {/* Local Upload */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-500 uppercase">Upload Photo File</label>
                  <div className="flex items-center gap-3">
                    <label className="cursor-pointer bg-white border border-slate-200 hover:bg-slate-50 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-1.5 shadow-sm transition-colors hover-lift">
                      <Upload className="w-4 h-4 text-slate-400" /> {isUploading ? 'Uploading...' : 'Select Image'}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                        disabled={isUploading}
                      />
                    </label>
                    <span className="text-[10px] text-slate-400">JPG, PNG, WebP format (saved to uploads)</span>
                  </div>
                </div>

                {/* URL Direct link */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-500 uppercase">Or Specify Image URL Link</label>
                  <input
                    type="text"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    placeholder="https://images.unsplash.com/photo-..."
                    className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="pt-6 border-t border-slate-100 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => router.push('/admin/board')}
            className="px-6 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-3 rounded-xl bg-accent text-primary font-bold text-xs flex items-center gap-1.5 shadow-md hover:shadow-lg transition-all hover-lift"
          >
            <Save className="w-4 h-4" /> {isSubmitting ? 'Saving Member...' : 'Save Member Details'}
          </button>
        </div>

      </form>
    </div>
  );
}

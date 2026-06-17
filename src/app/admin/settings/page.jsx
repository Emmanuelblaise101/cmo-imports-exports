'use client';

import React, { useState, useEffect } from 'react';
import { Settings, Phone, Mail, Clock, MapPin, Save, Check, AlertCircle, Shield, Key } from 'lucide-react';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    contact_phone: '',
    contact_email: '',
    working_hours: '',
    address: '',
    whatsapp_number: '',
    stat_years: '',
    stat_shipments: '',
    stat_countries: '',
    stat_retention: '',
  });
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch('/api/admin/settings');
        if (res.ok) {
          const data = await res.json();
          setSettings(prev => ({
            ...prev,
            ...data,
          }));
        }
      } catch (e) {
        console.error('Error loading settings', e);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setFeedback({ type: '', text: '' });

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });

      if (res.ok) {
        setFeedback({ type: 'success', text: 'Settings saved successfully.' });
        setTimeout(() => setFeedback({ type: '', text: '' }), 4000);
      } else {
        const err = await res.json();
        setFeedback({ type: 'error', text: err.message || 'Failed to save settings.' });
      }
    } catch (e) {
      console.error(e);
      setFeedback({ type: 'error', text: 'Network error occurred.' });
    } finally {
      setIsSaving(false);
    }
  };

  const Field = ({ label, icon: Icon, fieldKey, type = 'text', placeholder }) => (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
        {label}
      </label>
      <div className="relative">
        <input
          type={type}
          value={settings[fieldKey] || ''}
          onChange={(e) => setSettings(s => ({ ...s, [fieldKey]: e.target.value }))}
          placeholder={placeholder}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-accent text-sm transition-all"
        />
        {Icon && <Icon className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />}
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-500 text-sm">
        Loading settings...
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-3xl">

      {/* Page header */}
      <div>
        <h2 className="text-xl font-heading font-bold text-primary">Site Settings</h2>
        <p className="text-xs text-slate-500 mt-0.5">Manage your public contact information and site configuration</p>
      </div>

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

      <form onSubmit={handleSave} className="space-y-6">

        {/* Contact Information */}
        <div className="bg-white rounded-3xl border border-slate-200/50 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-slate-800 text-base">Contact Information</h3>
              <p className="text-xs text-slate-400 mt-0.5">This appears on the public website contact and footer sections</p>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <Field label="Business Phone Number" icon={Phone} fieldKey="contact_phone" placeholder="+234 800 000 0000" />
            <Field label="Business Email Address" icon={Mail} fieldKey="contact_email" type="email" placeholder="info@cmoimports.com" />
            <Field label="Working Hours" icon={Clock} fieldKey="working_hours" placeholder="Mon - Fri: 8:00 AM - 5:00 PM WAT" />
            <Field label="Office Address" icon={MapPin} fieldKey="address" placeholder="CMO Plaza, Apapa, Lagos, Nigeria" />
            <Field label="WhatsApp Number (no + or spaces)" icon={Phone} fieldKey="whatsapp_number" placeholder="234803123456" />
          </div>
        </div>

        {/* Stats / Counter Section */}
        <div className="bg-white rounded-3xl border border-slate-200/50 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
              <Settings className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-slate-800 text-base">Homepage Statistics</h3>
              <p className="text-xs text-slate-400 mt-0.5">Numbers shown in the counters section on the homepage</p>
            </div>
          </div>

          <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Field label="Years in Business (number)" icon={null} fieldKey="stat_years" placeholder="15+" />
            <Field label="Shipments Handled" icon={null} fieldKey="stat_shipments" placeholder="500+" />
            <Field label="Countries Served" icon={null} fieldKey="stat_countries" placeholder="20+" />
            <Field label="Client Retention" icon={null} fieldKey="stat_retention" placeholder="98%" />
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={isSaving}
            className="btn-premium bg-primary text-white font-bold px-6 py-3 rounded-xl text-sm flex items-center gap-2 shadow-md"
          >
            <Save className="w-4 h-4" />
            {isSaving ? 'Saving Changes...' : 'Save All Settings'}
            <span className="btn-hover-bg bg-accent"></span>
          </button>
        </div>
      </form>

      {/* Admin Credentials Info Card */}
      <div className="bg-white rounded-3xl border border-slate-200/50 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-slate-800 text-base">Admin Credentials</h3>
            <p className="text-xs text-slate-400 mt-0.5">Login credentials are managed via Supabase Authentication</p>
          </div>
        </div>
        <div className="p-6">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-start gap-3">
              <Key className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-amber-800">To change admin credentials:</p>
                <p className="text-xs text-amber-700 mt-1 leading-relaxed">
                  Go to your <strong>Supabase Dashboard → Authentication → Users</strong> and click the user to update their email or password directly from the Supabase console.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

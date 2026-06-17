'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ShieldAlert, Lock, Mail } from 'lucide-react';
import { createClient } from '../../../lib/supabase/client';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });

      if (error) {
        setErrorMsg('Invalid email or password credentials.');
      } else {
        router.replace('/admin/dashboard');
        router.refresh();
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('A network error occurred. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Noise Overlay */}
      <div className="noise-overlay opacity-[0.03]" />

      {/* Decorative gradient blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/40 rounded-full blur-3xl -z-10" />

      <div className="w-full max-w-md bg-slate-950/80 backdrop-blur-md rounded-[2.5rem] border border-slate-800 p-8 md:p-10 shadow-2xl relative z-10">
        
        {/* Header logo */}
        <div className="text-center mb-8">
          <img src="/assets/images/logo.png" alt="CMO Imports Logo" className="h-16 w-auto object-contain mx-auto mb-4 logo-on-dark" />
          <h2 className="font-heading text-2xl font-extrabold text-white">Owner Portal</h2>
          <p className="text-slate-500 text-xs mt-1">Authenticate access to manage inventories &amp; quote requests</p>
        </div>

        {errorMsg && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-4 rounded-xl flex items-center gap-2.5 mb-6">
            <ShieldAlert className="w-5 h-5 text-red-500 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@cmoimports.com"
                required
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3.5 pl-11 pr-4 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-accent text-sm"
              />
              <Mail className="w-5 h-5 text-slate-600 absolute left-4 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Password</label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3.5 pl-11 pr-4 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-accent text-sm"
              />
              <Lock className="w-5 h-5 text-slate-600 absolute left-4 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-premium w-full text-center bg-accent text-primary py-4 rounded-xl font-bold text-sm shadow-md mt-8 flex items-center justify-center"
          >
            {isSubmitting ? 'Verifying Session...' : 'Authenticate Credentials'}
            <span className="btn-hover-bg bg-white"></span>
          </button>
        </form>

        <div className="text-center mt-8">
          <Link href="/" className="text-xs text-slate-500 hover:text-accent transition-colors font-medium">
            ← Return to public website
          </Link>
        </div>

      </div>
    </div>
  );
}

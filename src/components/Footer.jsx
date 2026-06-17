'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Linkedin, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  const [systemTime, setSystemTime] = useState('18:00:00 WAT');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'Africa/Lagos',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      };
      setSystemTime(`${now.toLocaleTimeString('en-US', options)} WAT`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setIsSubscribed(false), 4000);
    }, 1200);
  };

  return (
    <footer className="bg-primary text-white pt-20 pb-8 border-t border-white/5 relative z-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-16">
        {/* Col 1: Logo & Tagline */}
        <div>
          <img src="/assets/images/logo.png" alt="CMO Imports Logo" className="h-16 w-auto object-contain mb-6 logo-on-dark" />
          <p className="text-sm text-white/60 leading-relaxed mb-6">
            Leading direct importers of premium consumer goods and reliable exporters of West African agricultural commodities.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-accent hover:text-primary transition-all flex items-center justify-center text-white/70 hover-lift"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-accent hover:text-primary transition-all flex items-center justify-center text-white/70 hover-lift"
              aria-label="Twitter"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-accent hover:text-primary transition-all flex items-center justify-center text-white/70 hover-lift"
              aria-label="Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Col 2: Navigation Links */}
        <div>
          <h4 className="font-heading font-bold text-sm uppercase tracking-widest text-accent mb-6">Quick Links</h4>
          <ul className="flex flex-col gap-3 text-sm text-white/70">
            <li>
              <Link href="/" className="hover:text-accent hover-lift inline-block">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-accent hover-lift inline-block">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/imports" className="hover:text-accent hover-lift inline-block">
                Import Goods
              </Link>
            </li>
            <li>
              <Link href="/exports" className="hover:text-accent hover-lift inline-block">
                Export Goods
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-accent hover-lift inline-block">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Services Short Links */}
        <div>
          <h4 className="font-heading font-bold text-sm uppercase tracking-widest text-accent mb-6">Trade Goods</h4>
          <ul className="flex flex-col gap-3 text-sm text-white/70">
            <li>
              <Link href="/imports" className="hover:text-accent hover-lift inline-block">
                Imported Cars
              </Link>
            </li>
            <li>
              <Link href="/imports" className="hover:text-accent hover-lift inline-block">
                Laptops & Computers
              </Link>
            </li>
            <li>
              <Link href="/imports" className="hover:text-accent hover-lift inline-block">
                Smart Refrigerators
              </Link>
            </li>
            <li>
              <Link href="/imports" className="hover:text-accent hover-lift inline-block">
                Home Appliances
              </Link>
            </li>
            <li>
              <Link href="/exports" className="hover:text-accent hover-lift inline-block">
                Agricultural Exports
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Newsletter */}
        <div>
          <h4 className="font-heading font-bold text-sm uppercase tracking-widest text-accent mb-6">Stay Updated</h4>
          <p className="text-xs text-white/60 mb-4">
            Subscribe to our newsletter for trade commodity prices and import inventory updates.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Your email address"
              className="bg-white/10 text-white placeholder-white/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm w-full focus:outline-none focus:ring-2 focus:ring-accent"
              required
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className={`btn-premium px-4 py-2.5 rounded-xl text-sm shrink-0 font-bold ${
                isSubscribed
                  ? 'bg-green-600 text-white'
                  : 'bg-accent text-primary hover:shadow-lg'
              }`}
            >
              {isSubmitting ? '...' : isSubscribed ? 'Subbed!' : 'Join'}
              <span className="btn-hover-bg bg-white"></span>
            </button>
          </form>
        </div>
      </div>

      {/* Bottom copyright band */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
        <p>© 2026 CMO Imports Limited. All rights reserved.</p>

        {/* System Operational indicator */}
        <div className="flex items-center gap-3 font-mono text-[11px]">
          <div className="flex items-center gap-1.5 bg-green-500/10 text-green-400 border border-green-500/25 px-2.5 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 pulse-dot-green"></span>
            <span>SYSTEM OPERATIONAL</span>
          </div>
          <span>{systemTime}</span>
        </div>

        <div className="flex gap-6">
          <a href="#" className="hover:text-accent transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-accent transition-colors">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}

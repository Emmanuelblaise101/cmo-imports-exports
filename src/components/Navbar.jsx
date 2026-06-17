'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, Mail, Clock, ShoppingBag } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { setIsOpen: setDrawerOpen, totalCount } = useEnquiry();
  const pathname = usePathname();
  const [settings, setSettings] = useState({
    contact_phone: '+234 803 123 4567',
    contact_email: 'info@cmo-imports.com',
    working_hours: 'Mon - Fri: 8:00 AM - 5:00 PM WAT',
  });

  const isHomePage = pathname === '/' || pathname === '/index.html';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => {
        if (data && data.contact_phone) {
          setSettings(data);
        }
      })
      .catch(err => console.error('Error loading navigation settings:', err));
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Import Goods', href: '/imports' },
    { name: 'Export Goods', href: '/exports' },
    { name: 'Contact', href: '/contact' }
  ];

  // On home page: transparent until scrolled. On other pages: always solid
  const isTransparent = isHomePage && !isScrolled;

  return (
    <>
      {/* FIXED NAVIGATION WRAPPER */}
      <div className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isTransparent ? '' : 'shadow-lg'}`}>
        
        {/* TOP UTILITY BAR — Desktop only, hides on scroll */}
        <div
          className={`hidden md:flex bg-primary text-white text-xs px-6 justify-between items-center border-b border-white/10 transition-all duration-300 overflow-hidden ${
            isScrolled ? 'max-h-0 py-0 opacity-0' : 'max-h-10 py-2 opacity-100'
          }`}
        >
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-accent" /> {settings.contact_phone}
            </span>
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-accent" /> {settings.contact_email}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-accent" /> {settings.working_hours}
            </span>
            <span className="bg-accent/20 text-accent font-bold px-2 py-0.5 rounded text-[10px] uppercase tracking-wide">
              Lagos HQ
            </span>
          </div>
        </div>

        {/* MAIN NAVIGATION BAR */}
        <header
          className={`w-full transition-all duration-300 px-4 sm:px-6 md:px-12 ${
            isTransparent
              ? 'bg-transparent py-4 md:py-5'
              : 'bg-primary py-3 md:py-4 border-b border-white/10'
          }`}
        >
          <nav className="flex justify-between items-center max-w-7xl mx-auto">
            {/* Logo */}
            <Link href="/" className="flex items-center group shrink-0">
              <img
                src="/assets/images/logo.png"
                alt="CMO Imports Logo"
                className="h-12 sm:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105 logo-on-dark"
              />
            </Link>

            {/* Nav Links — Desktop */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.map((link) => {
                const isActive =
                  link.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`font-medium text-sm transition-all duration-200 pb-1 border-b-2 ${
                      isActive
                        ? 'border-accent text-accent'
                        : 'border-transparent text-white/90 hover:text-white hover:border-accent'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* CTA & Cart — Desktop */}
            <div className="hidden md:flex items-center gap-4 lg:gap-6">
              <button
                onClick={() => setDrawerOpen(true)}
                className="relative p-2 text-white hover:text-accent transition-colors"
                aria-label="Open Enquiry Drawer"
              >
                <ShoppingBag className="w-6 h-6" />
                {totalCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-accent text-primary text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-primary">
                    {totalCount}
                  </span>
                )}
              </button>

              <Link
                href="/quote"
                className="btn-premium bg-accent hover:shadow-xl text-primary font-semibold px-5 py-2.5 rounded-full text-sm whitespace-nowrap"
              >
                Get a Quote
                <span className="btn-hover-bg bg-white"></span>
              </Link>
            </div>

            {/* Mobile controls */}
            <div className="flex items-center gap-3 md:hidden">
              <button
                onClick={() => setDrawerOpen(true)}
                className="relative p-2 text-white hover:text-accent transition-colors"
                aria-label="Open Enquiry Drawer"
              >
                <ShoppingBag className="w-6 h-6" />
                {totalCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-accent text-primary text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {totalCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="text-white hover:text-accent transition-colors p-1"
                aria-label="Open Menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </nav>
        </header>
      </div>

      {/* MOBILE MENU OVERLAY */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-all duration-300 ${
          isMobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-primary/60 backdrop-blur-sm transition-opacity duration-300 ${
            isMobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Drawer Panel */}
        <div
          className={`absolute inset-y-0 right-0 w-[85%] max-w-sm bg-primary text-white shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="flex justify-between items-center p-6 border-b border-white/10">
            <img
              src="/assets/images/logo.png"
              alt="CMO Imports Logo"
              className="h-11 w-auto object-contain logo-on-dark"
            />
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-white hover:text-accent transition-colors p-1"
              aria-label="Close Menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 flex flex-col gap-1 p-4 overflow-y-auto">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-semibold transition-all ${
                    isActive
                      ? 'bg-accent/20 text-accent'
                      : 'text-white hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Bottom CTA */}
          <div className="p-4 border-t border-white/10 space-y-3">
            <Link
              href="/quote"
              onClick={() => setIsMobileMenuOpen(false)}
              className="btn-premium w-full text-center bg-accent text-primary font-bold py-4 rounded-xl block text-sm"
            >
              Get a Quote
              <span className="btn-hover-bg bg-white"></span>
            </Link>
            <div className="text-center space-y-1">
              <p className="text-xs text-white/50">{settings.contact_phone}</p>
              <p className="text-xs text-white/50">{settings.contact_email}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

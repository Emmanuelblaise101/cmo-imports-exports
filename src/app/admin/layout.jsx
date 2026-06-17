'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  DownloadCloud,
  UploadCloud,
  FileText,
  Settings as SettingsIcon,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Users
} from 'lucide-react';

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // If we are on the login page, don't show the layout
  const isLoginPage = pathname === '/admin/login';
  if (isLoginPage) {
    return <>{children}</>;
  }

  const menuItems = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { name: 'Import Goods', href: '/admin/import-products', icon: <DownloadCloud className="w-5 h-5" /> },
    { name: 'Export Goods', href: '/admin/export-products', icon: <UploadCloud className="w-5 h-5" /> },
    { name: 'Quote Requests', href: '/admin/quotes', icon: <FileText className="w-5 h-5" /> },
    { name: 'Board Members', href: '/admin/board', icon: <Users className="w-5 h-5" /> },
    { name: 'Settings', href: '/admin/settings', icon: <SettingsIcon className="w-5 h-5" /> }
  ];

  const handleLogout = async () => {
    try {
      const response = await fetch('/api/admin/logout', { method: 'POST' });
      if (response.ok) {
        router.push('/admin/login');
        router.refresh();
      }
    } catch (e) {
      console.error('Logout failed', e);
    }
  };

  return (
    <div className="flex h-screen bg-slate-100 font-sans text-slate-800">
      
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-primary text-white border-r border-slate-800 shrink-0">
        <div className="p-6 border-b border-slate-800">
          <img src="/assets/images/logo.png" alt="CMO Logo" className="h-12 w-auto object-contain mx-auto logo-on-dark" />
          <span className="block text-center text-[10px] text-accent uppercase font-bold tracking-widest mt-2">Owner Admin Console</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-accent text-primary shadow-lg shadow-accent/15'
                    : 'text-white/80 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-1">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl text-xs font-medium text-white/60 hover:bg-white/5 hover:text-white transition-all"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-4 h-4" /> View Public Site
            </span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all text-left"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout Session</span>
          </button>
        </div>
      </aside>

      {/* Sidebar - Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 md:hidden bg-primary/60 backdrop-blur-sm transition-opacity duration-300 ${
          isSidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsSidebarOpen(false)}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-primary text-white border-r border-slate-800 flex flex-col md:hidden transform transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <img src="/assets/images/logo.png" alt="CMO Logo" className="h-10 w-auto object-contain logo-on-dark" />
          <button onClick={() => setIsSidebarOpen(false)} className="text-white hover:text-accent">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  isActive ? 'bg-accent text-primary' : 'text-white/80 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-1">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl text-xs font-medium text-white/60"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-4 h-4" /> Public Site
            </span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold text-red-400 text-left"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout Session</span>
          </button>
        </div>
      </aside>

      {/* Main viewport */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Header */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="text-slate-600 hover:text-primary md:hidden"
            >
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="font-heading font-extrabold text-lg text-primary uppercase tracking-wide">
              {menuItems.find(m => pathname.startsWith(m.href))?.name || 'Admin Console'}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-xs text-slate-500 font-medium">Logged in: Owner Control Panel</span>
            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs">
              AD
            </div>
          </div>
        </header>

        {/* Content scroll frame */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 scrollbar-thin">
          {children}
        </main>
      </div>

    </div>
  );
}

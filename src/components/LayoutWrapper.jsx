'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { EnquiryProvider } from '../context/EnquiryContext';
import Navbar from './Navbar';
import Footer from './Footer';
import EnquiryDrawer from './EnquiryDrawer';

export default function LayoutWrapper({ children }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith('/admin') || pathname.startsWith('/api/admin');

  return (
    <EnquiryProvider>
      <div className="bg-bglight text-darktext relative min-h-screen flex flex-col">
        {/* Noise Overlay for Cinematic Texture */}
        <div className="noise-overlay" />

        {!isAdminRoute && <Navbar />}
        
        {/* 
          Padding-top accounts for the fixed navbar height:
          - Mobile: ~72px (logo height ~48px + padding ~24px)
          - Desktop: ~106px (utility bar ~34px + navbar ~72px)
          
          Pages with cinematic hero banners use -mt-[72px] / -mt-[106px] 
          to "pull" the hero behind the navbar for full-bleed effect.
        */}
        <main className={`flex-1 ${!isAdminRoute ? 'pt-[72px] md:pt-[106px]' : ''}`}>
          {children}
        </main>

        {!isAdminRoute && <EnquiryDrawer />}
        {!isAdminRoute && <Footer />}
      </div>
    </EnquiryProvider>
  );
}

import React from 'react';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import LayoutWrapper from '../components/LayoutWrapper';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata = {
  title: 'CMO Imports & Exports | Premium Vehicles, Computing & Agro-commodities',
  description: 'CMO Imports & Exports is a premier trading partner, importing high-grade cars, laptops, and home appliances, and exporting premium West African agricultural commodities.',
  keywords: 'imports, exports, Nigeria, vehicles, agricultural commodities, cocoa beans, sesame seeds, laptops, home appliances, trade',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${plusJakartaSans.variable}`}>
      <body className="antialiased">
        <LayoutWrapper>{children}</LayoutWrapper>
        {/* Global SVG Color Filter to selectively turn Navy blue to White while keeping Red intact */}
        <svg xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute', width: 0, height: 0, pointerEvents: 'none' }} aria-hidden="true">
          <defs>
            <filter id="logo-on-dark-filter" colorInterpolationFilters="sRGB">
              <feColorMatrix type="matrix" values="0.20 2.00 2.15 0 0 -0.60 2.00 2.05 0 0 -0.50 1.70 1.95 0 0 0 0 0 1 0" />
            </filter>
          </defs>
        </svg>
      </body>
    </html>
  );
}

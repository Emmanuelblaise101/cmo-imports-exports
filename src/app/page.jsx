import React from 'react';
import Link from 'next/link';
import { createAdminClient } from '../lib/supabase/admin';
import HeroSlider from '../components/HeroSlider';
import { Zap, ShieldCheck, Globe, FileText, ArrowRight, DownloadCloud, UploadCloud, Headphones } from 'lucide-react';
import HomeClientSection from '../components/HomeClientSection';

export default async function HomePage() {
  const supabase = createAdminClient();

  // Fetch active hero slides
  const { data: slidesData } = await supabase
    .from('hero_slides')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  const slides = (slidesData || []).map(s => ({
    id: s.id,
    image: s.image_url || 'assets/images/lexus_rx350.png',
    headline: s.headline,
    tagline: s.tagline,
    buttonLabel: s.cta_primary_label || 'Explore',
    buttonLink: s.cta_primary_href || '/',
    active: s.is_active
  }));

  // Fetch settings for stats
  const { data: settingsData } = await supabase
    .from('site_settings')
    .select('*');

  const stats = {
    years: parseInt(settingsData?.find(s => s.key === 'stat_years')?.value) || 15,
    years_label: settingsData?.find(s => s.key === 'stat_years_label')?.value || 'Years in Business',
    shipments: parseInt(settingsData?.find(s => s.key === 'stat_shipments')?.value) || 500,
    shipments_label: settingsData?.find(s => s.key === 'stat_shipments_label')?.value || 'Shipments Handled',
    countries: parseInt(settingsData?.find(s => s.key === 'stat_countries')?.value) || 20,
    countries_label: settingsData?.find(s => s.key === 'stat_countries_label')?.value || 'Countries Served',
    retention: parseInt(settingsData?.find(s => s.key === 'stat_retention')?.value) || 98,
    retention_label: settingsData?.find(s => s.key === 'stat_retention_label')?.value || 'Client Retention',
  };

  // Fetch active testimonials
  const { data: testimonialsData } = await supabase
    .from('testimonials')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  const testimonials = (testimonialsData || []).map(t => ({
    text: t.quote_text,
    author: t.author_name,
    role: `${t.author_title}${t.author_company ? `, ${t.author_company}` : ''}`,
    initials: t.author_initials || t.author_name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
  }));

  return (
    <div>
      {/* Dynamic Hero Slider */}
      <HeroSlider slides={slides} />

      {/* FEATURES STRIP (HIGHLIGHTS BAND) */}
      <section className="bg-primary text-white py-12 relative z-20 shadow-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {/* Item 1 */}
            <div className="flex items-center gap-4 group hover-lift">
              <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Fast & Reliable</h4>
                <p className="text-xs text-white/60 mt-0.5">Prompt transits and secure clearing</p>
              </div>
            </div>
            {/* Item 2 */}
            <div className="flex items-center gap-4 group hover-lift">
              <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Secured Cargo</h4>
                <p className="text-xs text-white/60 mt-0.5">Fully insured and monitored goods</p>
              </div>
            </div>
            {/* Item 3 */}
            <div className="flex items-center gap-4 group hover-lift">
              <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Global Network</h4>
                <p className="text-xs text-white/60 mt-0.5">Connections in major shipping hubs</p>
              </div>
            </div>
            {/* Item 4 */}
            <div className="flex items-center gap-4 group hover-lift">
              <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Customs Clearance</h4>
                <p className="text-xs text-white/60 mt-0.5">Hassle-free brokerage handling</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-2xl">
            <span className="text-accent font-bold text-sm uppercase tracking-widest block mb-3">Global Trade Catalog</span>
            <h2 className="font-heading text-3xl md:text-5xl font-extrabold text-primary">Our Imported & Exported Goods</h2>
          </div>
          <div className="mt-6 md:mt-0">
            <Link href="/imports" className="inline-flex items-center gap-2 text-primary hover:text-accent font-bold transition-colors hover-lift">
              View Imports <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Double Column Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Import Goods Card */}
          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-200/60 service-card group flex flex-col justify-between">
            <div>
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-8">
                <DownloadCloud className="w-8 h-8" />
              </div>
              <h3 className="font-heading text-3xl font-bold text-primary mb-4">Imported Goods</h3>
              <p className="text-sm text-slate-600 mb-8 leading-relaxed">
                CMO Imports brings the world's finest retail and commercial products directly to West Africa. We manage procurement, custom clearance, and port logistics for:
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-primary"><span className="text-xs font-bold font-mono">01</span></div>
                  <span className="text-sm font-semibold text-slate-700">Premium Vehicles & Cars (e.g. Lexus, Toyota)</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-primary"><span className="text-xs font-bold font-mono">02</span></div>
                  <span className="text-sm font-semibold text-slate-700">Laptops & Computing Equipment (e.g. MacBook Pro)</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-primary"><span className="text-xs font-bold font-mono">03</span></div>
                  <span className="text-sm font-semibold text-slate-700">Smart Refrigerators & Cold Storage</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-primary"><span className="text-xs font-bold font-mono">04</span></div>
                  <span className="text-sm font-semibold text-slate-700">Home Electrical Appliances (e.g. Split A/Cs)</span>
                </li>
              </ul>
            </div>
            <Link href="/imports" className="btn-premium w-full text-center bg-primary text-white py-4 rounded-xl font-bold text-sm">
              Explore Import Catalog
              <span className="btn-hover-bg bg-accent"></span>
            </Link>
          </div>

          {/* Export Goods Card */}
          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-200/60 service-card group flex flex-col justify-between">
            <div>
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-8">
                <UploadCloud className="w-8 h-8" />
              </div>
              <h3 className="font-heading text-3xl font-bold text-primary mb-4">Exported Goods</h3>
              <p className="text-sm text-slate-600 mb-8 leading-relaxed">
                Connecting Nigerian agriculture and resources to international buyers. We process, package, and containerize top-grade domestic cargo:
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-primary"><span className="text-xs font-bold font-mono">01</span></div>
                  <span className="text-sm font-semibold text-slate-700">Premium Cocoa Beans & Cashews</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-primary"><span className="text-xs font-bold font-mono">02</span></div>
                  <span className="text-sm font-semibold text-slate-700">Sesame Seeds & Split Ginger</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-primary"><span className="text-xs font-bold font-mono">03</span></div>
                  <span className="text-sm font-semibold text-slate-700">Hardwood Charcoal (Grade A)</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-primary"><span className="text-xs font-bold font-mono">04</span></div>
                  <span className="text-sm font-semibold text-slate-700">African Cotton Lint & Ankara Prints</span>
                </li>
              </ul>
            </div>
            <Link href="/exports" className="btn-premium w-full text-center bg-primary text-white py-4 rounded-xl font-bold text-sm">
              Explore Export Catalog
              <span className="btn-hover-bg bg-accent"></span>
            </Link>
          </div>
        </div>
      </section>

      {/* Render the stats counter and testimonials via HomeClientSection */}
      <HomeClientSection initialStats={stats} initialTestimonials={testimonials} />

      {/* PARTNERS LOGO MARQUEE */}
      <section className="py-12 bg-white border-y border-slate-200/60 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <p className="text-center text-xs uppercase tracking-widest text-slate-400 font-semibold mb-8">Registered certifications & carrier alliances</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-40 hover:opacity-60 transition-opacity">
            <span className="font-heading font-extrabold text-base tracking-widest text-primary">FIATA ALLIANCE</span>
            <span className="font-heading font-extrabold text-base tracking-widest text-primary">IATA AGENT</span>
            <span className="font-heading font-extrabold text-base tracking-widest text-primary">AEO CERTIFIED</span>
            <span className="font-heading font-extrabold text-base tracking-widest text-primary">NPA REGISTERED</span>
            <span className="font-heading font-extrabold text-base tracking-widest text-primary">ISO 9001:2015</span>
          </div>
        </div>
      </section>

      {/* CTA CONVERSION SECTION */}
      <section className="py-20 bg-secondary text-white relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-heading text-3xl md:text-5xl font-extrabold mb-6 leading-tight">Ready to Partner with CMO Imports?</h2>
            <p className="text-white/80 text-sm md:text-base leading-relaxed mb-8 max-w-lg">
              Talk to our trade desk or submit a quick quotation request. Get transparent pricing, inventory availability, and shipping timelines for your imported or exported goods.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                <Headphones className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-white/55">Direct Trade Support Desk</p>
                <p className="font-bold text-sm md:text-base">+234 803 123 4567</p>
              </div>
            </div>
          </div>
          <div className="bg-primary/40 backdrop-blur-xl p-8 md:p-12 rounded-3xl border border-white/10">
            <h3 className="font-heading text-xl font-bold mb-6">Need a Quick Estimate?</h3>
            <p className="text-xs text-white/70 mb-6">Use our multi-step RFQ system to submit your product order or export inquiry. We review your requirements and respond in less than 24 hours.</p>
            <Link href="/quote" className="btn-premium w-full text-center bg-accent text-primary font-bold py-4 rounded-xl block">
              Start Quote Request
              <span className="btn-hover-bg bg-white"></span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

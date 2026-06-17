import React from 'react';
import { createAdminClient } from '../../lib/supabase/admin';
import ImportsCatalog from '../../components/ImportsCatalog';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export const metadata = {
  title: 'Import Catalog | CMO Imports & Exports',
  description: 'Explore the CMO Imports catalog of premium consumer and commercial imported goods, including Grade-A vehicles, computing equipment, and home appliances.',
};

export default async function ImportsPage() {
  const supabase = createAdminClient();

  const { data: productsData } = await supabase
    .from('products')
    .select('*')
    .eq('type', 'import')
    .eq('status', 'published')
    .order('created_at', { ascending: false });

  const products = productsData || [];

  const { data: faqsData } = await supabase
    .from('faqs')
    .select('*')
    .eq('page', 'import')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  const faqs = faqsData || [];

  return (
    <div>
      {/* PAGE HEADER SECTION */}
      <section className="relative flex items-end overflow-hidden bg-primary -mt-[72px] pt-[72px] md:-mt-[106px] md:pt-[106px] min-h-[280px] sm:min-h-[350px] md:min-h-[400px]">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=2070&auto=format&fit=crop"
            alt="Imported Goods"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/75 to-primary/30" />
        </div>
        <div className="relative z-10 w-full px-6 md:px-12 max-w-7xl mx-auto text-white pb-10 md:pb-14">
          <span className="text-accent font-bold text-xs uppercase tracking-widest block mb-3">Consumer & Commercial Imports</span>
          <h1 className="font-heading text-4xl md:text-6xl font-extrabold tracking-tight mb-4">Imported Global Goods</h1>
          <p className="text-white/80 max-w-2xl text-sm md:text-base leading-relaxed">
            Sourcing premium vehicles, laptops, and home appliances globally, cleared and delivered directly to the Nigerian domestic market.
          </p>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 text-sm text-slate-500 flex gap-2 items-center">
        <Link href="/" className="hover:text-primary transition-colors hover-lift">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-primary font-medium">Import Catalog</span>
      </div>

      {/* IMPORT CATALOG SECTION */}
      <section className="py-16 max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-12 border-l-4 border-accent pl-4">
          <span className="text-accent font-bold text-sm uppercase tracking-widest block mb-1">Import Catalog</span>
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-primary font-heading">Imported Consumer & Commercial Goods</h2>
          <p className="text-slate-600 text-sm mt-2 max-w-3xl">Premium global items procured, cleared, and delivered directly to the Nigerian domestic market. Every shipment is fully compliant and duty-paid.</p>
        </div>

        {/* Dynamic Imports Catalog Component (Client-Side Filterable) */}
        <ImportsCatalog initialProducts={products} />
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 bg-[#F1F3F5]/40 border-t border-slate-200/50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-accent font-bold text-sm uppercase tracking-widest block mb-3">Common Questions</span>
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-primary font-heading">Import FAQs</h2>
            <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full" />
          </div>

          <div className="space-y-6">
            {faqs.length === 0 ? (
              <div className="text-center text-slate-500 text-sm py-4">No FAQs available.</div>
            ) : (
              faqs.map(faq => (
                <div key={faq.id} className="bg-white p-6 rounded-2xl border border-slate-200/55 shadow-sm animate-[fadeIn_0.4s_ease]">
                  <h4 className="font-heading font-bold text-primary text-base mb-2 font-heading">{faq.question}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{faq.answer}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h2 className="font-heading text-3xl md:text-5xl font-extrabold mb-6 font-heading">Looking for Specific Imported Inventory?</h2>
          <p className="text-white/60 text-sm md:text-base leading-relaxed mb-10 max-w-xl mx-auto">
            Whether you are a corporate entity looking to acquire a fleet of premium vehicles or specific smart appliance inventory for your retail outlet, our trade desk is ready to assist.
          </p>
          <Link href="/contact" className="btn-premium bg-accent text-primary font-bold px-8 py-4 rounded-xl inline-block">
            Contact Our Offices
            <span className="btn-hover-bg bg-white"></span>
          </Link>
        </div>
      </section>
    </div>
  );
}

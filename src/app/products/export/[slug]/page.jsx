import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createAdminClient } from '../../../../../lib/supabase/admin';
import { ChevronRight, ArrowLeft } from 'lucide-react';
import ProductDetailClient from '../../../../components/ProductDetailClient';

export async function generateMetadata({ params }) {
  const supabase = createAdminClient();
  const { data: product } = await supabase
    .from('products')
    .select('*')
    .eq('type', 'export')
    .eq('slug', params.slug)
    .single();

  if (!product) return { title: 'Product Not Found' };
  return {
    title: `${product.name} | CMO Exports Catalog`,
    description: product.short_desc,
  };
}

export default async function ExportProductDetailPage({ params }) {
  console.log('EXPORT DETAIL PAGE PARAMS:', params);
  const supabase = createAdminClient();

  const { data: product, error } = await supabase
    .from('products')
    .select('*')
    .eq('type', 'export')
    .eq('slug', params.slug)
    .single();

  console.log('EXPORT DETAIL PRODUCT:', product, 'ERROR:', error);

  if (!product) {
    notFound();
  }

  const { data: relatedProductsData } = await supabase
    .from('products')
    .select('*')
    .eq('type', 'export')
    .eq('status', 'published')
    .neq('id', product.id)
    .limit(4);

  const relatedProducts = relatedProductsData || [];

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-8">
      {/* BREADCRUMB */}
      <div className="text-sm text-slate-500 flex gap-2 items-center mb-6">
        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <Link href="/exports" className="hover:text-primary transition-colors">Export Catalog</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-primary font-medium truncate">{product.name}</span>
      </div>

      <Link
        href="/exports"
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-primary mb-8 hover-lift"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Export Catalog
      </Link>

      {/* Main product showcase */}
      <ProductDetailClient product={product} />

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <div className="mt-20 border-t border-slate-200/60 pt-16">
          <h3 className="font-heading text-2xl font-bold text-primary mb-8">Related Export Commodities</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map(p => (
              <Link
                key={p.id}
                href={`/products/export/${p.slug}`}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200/50 shadow-sm hover-lift flex flex-col justify-between group p-4"
              >
                <div>
                  <div className="relative h-40 w-full overflow-hidden bg-slate-100 rounded-2xl mb-4">
                    <img
                      src={p.images?.[0] || 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=300'}
                      alt={p.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h4 className="font-heading font-bold text-sm text-primary group-hover:text-accent transition-colors truncate">{p.name}</h4>
                  <p className="text-[11px] text-slate-500 truncate mt-1">{p.short_desc}</p>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs border-t border-slate-50 pt-3">
                  <span className="font-bold text-primary">₦{p.price_ngn?.toLocaleString()}</span>
                  <span className="text-accent font-bold">Details →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

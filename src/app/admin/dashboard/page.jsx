import React from 'react';
import Link from 'next/link';
import { createAdminClient } from '../../../../lib/supabase/admin';
import { createClient } from '../../../../lib/supabase/server';
import {
  DownloadCloud,
  UploadCloud,
  FileText,
  Plus,
  ArrowRight,
  Clock,
} from 'lucide-react';

export const metadata = {
  title: 'Dashboard Overview | Owner Admin',
};

async function verifyAuth() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Unauthorized');
  return user;
}

export default async function AdminDashboardPage() {
  try {
    await verifyAuth();
  } catch {
    // middleware handles redirect, this is a fallback
  }

  const supabase = createAdminClient();

  const [
    { count: totalImports },
    { count: totalExports },
    { data: quotes },
  ] = await Promise.all([
    supabase.from('products').select('*', { count: 'exact', head: true }).eq('type', 'import'),
    supabase.from('products').select('*', { count: 'exact', head: true }).eq('type', 'export'),
    supabase.from('quote_requests').select('*').order('created_at', { ascending: false }).limit(5),
  ]);

  const quoteList = quotes || [];
  const { count: pendingQuotes } = await supabase
    .from('quote_requests')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'new');

  const { count: totalQuotes } = await supabase
    .from('quote_requests')
    .select('*', { count: 'exact', head: true });

  const getStatusColor = (status) => {
    switch (status) {
      case 'new':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'responded':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'closed':
        return 'bg-slate-100 text-slate-800 border-slate-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease]">
      
      {/* Overview stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Card 1: Imports */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Import Products</span>
            <p className="font-heading text-3xl font-extrabold text-primary">{totalImports || 0}</p>
            <span className="text-[10px] text-slate-400 block font-medium">Active listings in database</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-600">
            <DownloadCloud className="w-6 h-6" />
          </div>
        </div>

        {/* Card 2: Exports */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Export Crops</span>
            <p className="font-heading text-3xl font-extrabold text-primary">{totalExports || 0}</p>
            <span className="text-[10px] text-slate-400 block font-medium">Commodities active</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-600">
            <UploadCloud className="w-6 h-6" />
          </div>
        </div>

        {/* Card 3: Total Quotes */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Quote Requests</span>
            <p className="font-heading text-3xl font-extrabold text-primary">{totalQuotes || 0}</p>
            <span className="text-[10px] text-slate-400 block font-medium">Total logged RFQs</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-600">
            <FileText className="w-6 h-6" />
          </div>
        </div>

        {/* Card 4: Pending Inbox */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">New Enquiries</span>
            <p className="font-heading text-3xl font-extrabold text-primary">{pendingQuotes || 0}</p>
            <span className="text-[10px] text-slate-400 block font-medium">Awaiting response</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-600">
            <Clock className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* QUICK ACTIONS BANNER */}
      <div className="bg-primary text-white p-6 rounded-3xl border border-slate-800 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h3 className="font-heading text-lg font-bold">Catalog Management Quick Actions</h3>
          <p className="text-xs text-white/60 mt-1">Direct paths to append items or download the entire quote request backup database</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/import-products/new"
            className="px-4 py-2.5 rounded-xl bg-accent text-primary font-bold text-xs flex items-center gap-1.5 hover:shadow-lg transition-all"
          >
            <Plus className="w-4 h-4" /> Add Import Product
          </Link>
          <Link
            href="/admin/export-products/new"
            className="px-4 py-2.5 rounded-xl bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5 hover:bg-slate-700 transition-all border border-slate-700"
          >
            <Plus className="w-4 h-4" /> Add Export Crop
          </Link>
          <a
            href="/api/admin/quotes?export=csv"
            className="px-4 py-2.5 rounded-xl bg-white/10 text-white font-bold text-xs flex items-center gap-1.5 hover:bg-white/15 transition-all border border-white/10"
          >
            Download Quotes CSV
          </a>
        </div>
      </div>

      {/* RECENT REQUESTS TABLE */}
      <div className="bg-white rounded-3xl border border-slate-200/50 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h3 className="font-heading font-bold text-slate-800 text-base">Recent Quote Requests</h3>
            <p className="text-xs text-slate-400 mt-0.5">The 5 most recent enquiries submitted by visitors</p>
          </div>
          <Link
            href="/admin/quotes"
            className="text-xs text-primary hover:text-accent font-bold flex items-center gap-1 transition-colors"
          >
            View Quotes Inbox <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {quoteList.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-sm">
            No quote requests found in database.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 font-bold text-slate-500 uppercase tracking-wider">
                  <th className="p-4">RFQ Ref ID</th>
                  <th className="p-4">Client Name</th>
                  <th className="p-4">Phone / Email</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Date</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {quoteList.map((q) => (
                  <tr key={q.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-mono font-extrabold text-primary text-[10px]">{String(q.id).substring(0, 8)}...</td>
                    <td className="p-4 font-semibold text-slate-700">{q.customer_name}</td>
                    <td className="p-4 text-slate-500">
                      <div>{q.phone}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{q.email}</div>
                    </td>
                    <td className="p-4 text-slate-500">{q.delivery_location || q.country || '—'}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase ${getStatusColor(q.status)}`}>
                        {q.status}
                      </span>
                    </td>
                    <td className="p-4 text-slate-400">
                      {q.created_at ? new Date(q.created_at).toLocaleDateString() : 'N/A'}
                    </td>
                    <td className="p-4 text-right">
                      <Link
                        href={`/admin/quotes/${q.id}`}
                        className="px-3 py-1 rounded bg-slate-100 text-primary font-bold hover:bg-slate-200 transition-colors text-[10px]"
                      >
                        Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}

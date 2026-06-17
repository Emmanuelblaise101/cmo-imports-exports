'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft, Printer, Trash2, Check, AlertCircle,
  User, Mail, Phone, MapPin, Briefcase, FileText, Calendar
} from 'lucide-react';

export default function AdminQuoteDetailPage({ params }) {
  const router = useRouter();
  const [quote, setQuote] = useState(null);
  const [feedbackMsg, setFeedbackMsg] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(true);

  // Fetch quote on mount
  React.useEffect(() => {
    const fetchQuote = async () => {
      try {
        const res = await fetch(`/api/admin/quotes/${params.id}`);
        if (res.ok) {
          const data = await res.json();
          setQuote(data);
        } else {
          router.push('/admin/quotes');
        }
      } catch (e) {
        console.error(e);
        router.push('/admin/quotes');
      } finally {
        setLoading(false);
      }
    };
    fetchQuote();
  }, [params.id]);

  const handleStatusChange = async (newStatus) => {
    try {
      const res = await fetch(`/api/admin/quotes/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        const updated = await res.json();
        setQuote(updated);
        setFeedbackMsg({ type: 'success', text: `Status updated to "${newStatus}".` });
        setTimeout(() => setFeedbackMsg({ type: '', text: '' }), 3000);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Delete this quote request? This cannot be undone.')) return;
    try {
      const res = await fetch(`/api/admin/quotes/${params.id}`, { method: 'DELETE' });
      if (res.ok) {
        router.push('/admin/quotes');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'new': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'responded': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'closed': return 'bg-slate-100 text-slate-800 border-slate-200';
      default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-500 text-sm">
        Loading quote details...
      </div>
    );
  }

  if (!quote) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-6">

      {/* Top action links */}
      <div className="flex justify-between items-center print:hidden">
        <button
          onClick={() => router.push('/admin/quotes')}
          className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-primary font-bold transition-all hover-lift"
        >
          <ArrowLeft className="w-4 h-4" /> Back to quotes
        </button>
        <div className="flex gap-2">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs shadow-sm transition-all"
          >
            <Printer className="w-4 h-4" /> Print RFQ Page
          </button>
          <button
            onClick={handleDelete}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 text-red-600 font-bold text-xs hover:bg-red-100 transition-all"
          >
            <Trash2 className="w-4 h-4" /> Delete Request
          </button>
        </div>
      </div>

      {feedbackMsg.text && (
        <div className={`p-4 rounded-xl text-xs flex items-center gap-2 border print:hidden ${
          feedbackMsg.type === 'success'
            ? 'bg-green-50 text-green-700 border-green-200'
            : 'bg-red-50 text-red-700 border-red-200'
        }`}>
          {feedbackMsg.type === 'success' ? <Check className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          <span>{feedbackMsg.text}</span>
        </div>
      )}

      {/* Main Quote Card */}
      <div className="bg-white rounded-[2.5rem] border border-slate-200/50 shadow-sm overflow-hidden p-6 md:p-10 space-y-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xl font-extrabold text-primary">{quote.id}</span>
              <span className={`px-2.5 py-0.5 rounded-full border text-[9px] font-bold uppercase ${getStatusColor(quote.status)}`}>
                {quote.status}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> Date Submitted: {new Date(quote.created_at).toLocaleString()}
            </p>
          </div>

          <div className="flex items-center gap-2 print:hidden">
            <span className="text-xs text-slate-500 font-semibold">Change Status:</span>
            <select
              value={quote.status}
              onChange={(e) => handleStatusChange(e.target.value)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-bold uppercase ${getStatusColor(quote.status)} focus:ring-0 focus:outline-none`}
            >
              <option value="new">new</option>
              <option value="responded">responded</option>
              <option value="closed">closed</option>
            </select>
          </div>
        </div>

        {/* Client Info Grid */}
        <div>
          <h3 className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-4 flex items-center gap-1">
            <User className="w-4 h-4" /> Client Contact Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-6 rounded-3xl border border-slate-100 text-xs">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-slate-400" />
                <div>
                  <span className="text-slate-400 block">Full Name</span>
                  <span className="font-bold text-slate-800 text-sm">{quote.client_info?.name}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-400" />
                <div>
                  <span className="text-slate-400 block">Email Address</span>
                  <a href={`mailto:${quote.client_info?.email}`} className="font-bold text-primary hover:underline text-sm">
                    {quote.client_info?.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-400" />
                <div>
                  <span className="text-slate-400 block">Phone / WhatsApp</span>
                  <span className="font-bold text-slate-800 text-sm">{quote.client_info?.phone}</span>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-slate-400" />
                <div>
                  <span className="text-slate-400 block">Company Name</span>
                  <span className="font-bold text-slate-800 text-sm">{quote.client_info?.company || 'Individual'}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-400" />
                <div>
                  <span className="text-slate-400 block">Delivery Port / Location</span>
                  <span className="font-bold text-slate-800 text-sm">{quote.client_info?.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Requested Items */}
        <div>
          <h3 className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-4 flex items-center gap-1">
            <FileText className="w-4 h-4" /> Requested Commodities & Quantities
          </h3>
          <div className="border border-slate-200/60 rounded-3xl overflow-hidden text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-500">
                  <th className="p-4">Item ID</th>
                  <th className="p-4">Product Name</th>
                  <th className="p-4">Operation</th>
                  <th className="p-4 text-right">Requested Qty</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(quote.items || []).map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50">
                    <td className="p-4 font-mono text-slate-400">{item.product_id}</td>
                    <td className="p-4 font-bold text-primary">{item.product_name}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                        item.product_type === 'export'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        {item.product_type}
                      </span>
                    </td>
                    <td className="p-4 text-right font-extrabold text-slate-700 text-sm">{item.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Notes */}
        {(quote.items?.[0]?.notes || quote.step_data?.contactNotes) && (
          <div className="space-y-2 border-t border-slate-100 pt-6">
            <h3 className="text-xs uppercase tracking-widest text-slate-400 font-bold">Client Specifications & Notes</h3>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-sm text-slate-600 leading-relaxed font-mono whitespace-pre-line">
              {quote.items?.[0]?.notes || quote.step_data?.contactNotes}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

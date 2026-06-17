'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FileText, Search, Trash2, Edit, Check, AlertCircle, FileDown, Eye } from 'lucide-react';

export default function AdminQuotesPage() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [feedbackMsg, setFeedbackMsg] = useState({ type: '', text: '' });

  const fetchQuotes = async () => {
    try {
      const response = await fetch('/api/admin/quotes');
      if (response.ok) {
        const data = await response.json();
        setQuotes(data);
      }
    } catch (e) {
      console.error('Error fetching quotes', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuotes();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await fetch(`/api/admin/quotes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });

      if (response.ok) {
        setQuotes(quotes.map(q => q.id === id ? { ...q, status: newStatus } : q));
        setFeedbackMsg({ type: 'success', text: `Quote status updated to "${newStatus}".` });
        setTimeout(() => setFeedbackMsg({ type: '', text: '' }), 3000);
      } else {
        setFeedbackMsg({ type: 'error', text: 'Failed to update quote status.' });
      }
    } catch (e) {
      console.error(e);
      setFeedbackMsg({ type: 'error', text: 'Network error occurred.' });
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this quote request?')) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/quotes/${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setQuotes(quotes.filter(q => q.id !== id));
        setFeedbackMsg({ type: 'success', text: 'Quote request deleted successfully.' });
        setTimeout(() => setFeedbackMsg({ type: '', text: '' }), 3000);
      } else {
        setFeedbackMsg({ type: 'error', text: 'Failed to delete quote request.' });
      }
    } catch (e) {
      console.error(e);
      setFeedbackMsg({ type: 'error', text: 'Network error occurred.' });
    }
  };

  const filteredQuotes = quotes.filter(q => {
    const matchesStatus = statusFilter === 'All' || q.status === statusFilter;
    const matchesSearch =
      (q.client_info?.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (q.client_info?.email || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (q.client_info?.phone || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (q.id || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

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
    <div className="space-y-6">
      
      {/* Top action header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-heading font-bold text-primary">Quote Requests Inbox</h2>
          <p className="text-xs text-slate-500 mt-0.5">Review, update status, and manage client enquiries from the public wizard and catalogs</p>
        </div>
        <a
          href="/api/admin/quotes?export=csv"
          className="btn-premium bg-primary text-white font-bold px-5 py-3 rounded-xl text-xs flex items-center gap-1.5 shadow-md shrink-0 transition-all hover:bg-slate-800"
        >
          <FileDown className="w-4.5 h-4.5" /> Download Quotes CSV
          <span className="btn-hover-bg bg-accent"></span>
        </a>
      </div>

      {feedbackMsg.text && (
        <div className={`p-4 rounded-xl text-xs flex items-center gap-2 border ${
          feedbackMsg.type === 'success'
            ? 'bg-green-50 text-green-700 border-green-200'
            : 'bg-red-50 text-red-700 border-red-200'
        }`}>
          {feedbackMsg.type === 'success' ? <Check className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          <span>{feedbackMsg.text}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200/50 shadow-sm">
        {/* Search */}
        <div className="relative w-full md:max-w-xs">
          <input
            type="text"
            placeholder="Search by client or RFQ ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-11 pr-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-accent text-sm"
          />
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
        </div>

        {/* Status Filters */}
        <div className="flex flex-wrap gap-1.5 w-full md:w-auto justify-start">
          {['All', 'new', 'responded', 'closed'].map(status => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3.5 py-2 rounded-xl text-[10px] uppercase font-bold transition-all ${
                statusFilter === status
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Quotes Table */}
      <div className="bg-white rounded-3xl border border-slate-200/50 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-slate-500 text-sm">
            Loading quote requests...
          </div>
        ) : filteredQuotes.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-sm">
            No quote requests found matching your search.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 font-bold text-slate-500 uppercase tracking-wider">
                  <th className="p-4">RFQ Ref ID</th>
                  <th className="p-4">Client Name</th>
                  <th className="p-4">Phone & Email</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Date</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredQuotes.map((q) => (
                  <tr key={q.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-mono font-extrabold text-primary">{q.id}</td>
                    <td className="p-4 font-semibold text-slate-700">{q.client_info?.name}</td>
                    <td className="p-4 text-slate-500">
                      <div>{q.client_info?.phone}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{q.client_info?.email}</div>
                    </td>
                    <td className="p-4 text-slate-500">{q.client_info?.location}</td>
                    <td className="p-4">
                      <select
                        value={q.status}
                        onChange={(e) => handleStatusChange(q.id, e.target.value)}
                        className={`px-2.5 py-1 rounded-full border text-[10px] font-bold uppercase ${getStatusColor(q.status)} focus:ring-0 focus:outline-none`}
                      >
                        <option value="new">new</option>
                        <option value="responded">responded</option>
                        <option value="closed">closed</option>
                      </select>
                    </td>
                    <td className="p-4 text-slate-400">
                      {q.created_at ? new Date(q.created_at).toLocaleDateString() : 'N/A'}
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <Link
                        href={`/admin/quotes/${q.id}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 text-primary font-bold hover:bg-slate-200 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" /> Details
                      </Link>
                      <button
                        onClick={() => handleDelete(q.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 text-red-600 font-bold hover:bg-red-100 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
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

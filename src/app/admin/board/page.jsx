'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Users, Plus, Search, Trash2, Edit, Check, AlertCircle } from 'lucide-react';

export default function AdminBoardMembersPage() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState({ type: '', text: '' });

  const fetchMembers = async () => {
    try {
      const response = await fetch('/api/admin/board');
      if (response.ok) {
        const data = await response.json();
        setMembers(data);
      }
    } catch (e) {
      console.error('Error fetching board members:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleDelete = async (id, name) => {
    if (!confirm(`Are you sure you want to delete board member "${name}"? This action cannot be undone.`)) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/board/${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setFeedbackMsg({ type: 'success', text: `Board member "${name}" deleted successfully.` });
        setMembers(members.filter(m => m.id !== id));
        setTimeout(() => setFeedbackMsg({ type: '', text: '' }), 4000);
      } else {
        const err = await response.json();
        setFeedbackMsg({ type: 'error', text: err.message || 'Failed to delete board member.' });
      }
    } catch (e) {
      console.error(e);
      setFeedbackMsg({ type: 'error', text: 'Network error occurred.' });
    }
  };

  const filteredMembers = members.filter(m =>
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-heading font-bold text-primary">Board of Management Catalog</h2>
          <p className="text-xs text-slate-500 mt-0.5">Manage executive team members displayed live on the public About page</p>
        </div>
        <Link
          href="/admin/board/new"
          className="btn-premium bg-primary text-white font-bold px-5 py-3 rounded-xl text-xs flex items-center gap-1.5 shadow-md shrink-0 hover-lift"
        >
          <Plus className="w-4.5 h-4.5" /> Add Board Member
          <span className="btn-hover-bg bg-accent"></span>
        </Link>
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

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/50 shadow-sm flex items-center max-w-md relative">
        <input
          type="text"
          placeholder="Search by name or role..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-11 pr-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-accent text-sm"
        />
        <Search className="w-5 h-5 text-slate-400 absolute left-8 top-1/2 -translate-y-1/2" />
      </div>

      {/* Members table */}
      <div className="bg-white rounded-3xl border border-slate-200/50 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-slate-500 text-sm">
            Loading board members...
          </div>
        ) : filteredMembers.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-sm">
            No board members found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 font-bold text-slate-500 uppercase tracking-wider">
                  <th className="p-4">Member Info</th>
                  <th className="p-4">Position / Role</th>
                  <th className="p-4">Biography Summary</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredMembers.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        {m.image ? (
                          <img
                            src={m.image}
                            alt={m.name}
                            className="w-12 h-15 object-cover rounded-xl bg-slate-100 border border-slate-200/40 shrink-0"
                          />
                        ) : (
                          <div className="w-12 h-15 rounded-xl bg-primary/5 border border-primary/10 text-primary flex items-center justify-center font-bold text-lg shrink-0">
                            {m.initials || m.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                          </div>
                        )}
                        <div>
                          <div className="font-bold text-primary text-sm">{m.name}</div>
                          <div className="text-[10px] text-slate-400 mt-0.5">ID: {m.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="bg-accent/15 text-primary border border-accent/25 px-2.5 py-1 rounded-full font-semibold uppercase tracking-wider text-[9px]">
                        {m.role}
                      </span>
                    </td>
                    <td className="p-4 text-slate-600 font-medium max-w-sm truncate">
                      {m.bio}
                    </td>
                    <td className="p-4 text-right space-x-2 whitespace-nowrap">
                      <Link
                        href={`/admin/board/${m.id}/edit`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 text-primary font-bold hover:bg-slate-200 transition-colors hover-lift"
                      >
                        <Edit className="w-3.5 h-3.5" /> Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(m.id, m.name)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 text-red-600 font-bold hover:bg-red-100 transition-colors hover-lift"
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

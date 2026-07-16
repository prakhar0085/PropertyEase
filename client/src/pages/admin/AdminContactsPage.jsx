import React, { useState, useEffect } from 'react';
import { 
  Inbox, CheckCircle2, AlertCircle, Search, 
  Mail, Phone, Check, User
} from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function AdminContactsPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Fetch messages from Backend REST API
  const fetchMessages = async () => {
    setLoading(true);
    try {
      const response = await api.get('/admin/contact-messages');
      if (response.data.success) {
        setMessages(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching admin messages:', error);
      toast.error('Failed to load contact messages inbox.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // Mark inquiry as resolved
  const handleResolve = async (msgId) => {
    try {
      const response = await api.patch(`/admin/contact-messages/${msgId}/resolve`);
      if (response.data.success) {
        toast.success('Inquiry marked as resolved.');
        setMessages(prev => prev.map(m => m._id === msgId ? { ...m, status: 'resolved' } : m));
      }
    } catch (error) {
      console.error('Error resolving message:', error);
      toast.error('Failed to resolve inquiry.');
    }
  };

  const filteredMessages = messages.filter((msg) => {
    const matchesSearch = msg.name.toLowerCase().includes(search.toLowerCase()) || 
                          msg.email.toLowerCase().includes(search.toLowerCase()) || 
                          (msg.phone && msg.phone.toLowerCase().includes(search.toLowerCase())) ||
                          msg.subject.toLowerCase().includes(search.toLowerCase()) ||
                          msg.message.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || msg.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8 text-left">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-brand-dark">Contact Messages Inbox</h1>
        <p className="text-brand-slate text-sm">Review, verify, and resolve customer support and legal inquiries.</p>
      </div>

      {/* Grid Filter Bar */}
      <div className="bg-white border border-slate-200/80 p-4 rounded-xl shadow-premium flex flex-col md:flex-row gap-4 justify-between items-center text-xs font-semibold text-brand-slate">
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            placeholder="Search names, phones, subjects or body..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: '2.25rem' }}
            className="w-full pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-primary bg-slate-50 text-brand-dark"
          />
        </div>
        <div className="flex gap-2">
          {['All', 'new', 'resolved'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-full border uppercase whitespace-nowrap transition ${
                statusFilter === st 
                  ? 'bg-brand-primary border-brand-primary text-white font-bold' 
                  : 'bg-white border-slate-200 hover:border-slate-300 text-brand-slate'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Messages list */}
      {loading ? (
        <div className="py-12 text-center text-xs text-brand-slate">Loading message logs...</div>
      ) : filteredMessages.length === 0 ? (
        <div className="bg-white border border-slate-200/80 p-12 rounded-xl text-center shadow-premium">
          <p className="text-brand-slate text-xs">No contact messages found in inbox.</p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-premium overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-400 font-bold border-b border-slate-200">
                  <th className="p-4 font-bold">Sender Details</th>
                  <th className="p-4 font-bold">Subject</th>
                  <th className="p-4 font-bold">Message Content</th>
                  <th className="p-4 font-bold text-center">Status</th>
                  <th className="p-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredMessages.map((msg) => (
                  <tr key={msg._id} className="hover:bg-slate-50/50 transition">
                    <td className="p-4">
                      <div className="font-extrabold text-brand-dark flex items-center space-x-1">
                        <User size={14} className="text-slate-400 shrink-0" />
                        <span>{msg.name}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-semibold mt-0.5 space-y-0.5">
                        <div className="flex items-center">
                          <Mail size={12} className="text-slate-300 mr-1" />
                          <span>{msg.email}</span>
                        </div>
                        <div className="flex items-center">
                          <Phone size={12} className="text-slate-300 mr-1" />
                          <span>{msg.phone || 'N/A'}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 font-semibold text-brand-dark max-w-44 truncate">
                      {msg.subject}
                    </td>
                    <td className="p-4">
                      <p className="text-brand-slate text-xs leading-relaxed max-w-sm whitespace-pre-line">
                        {msg.message}
                      </p>
                    </td>
                    <td className="p-4 text-center">
                      <span className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full border text-[9px] font-bold uppercase tracking-wider ${
                        msg.status === 'new' 
                          ? 'bg-blue-50 border-blue-200 text-blue-700' 
                          : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                      }`}>
                        {msg.status === 'new' ? <AlertCircle size={10} /> : <CheckCircle2 size={10} />}
                        <span>{msg.status}</span>
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      {msg.status === 'new' ? (
                        <button
                          onClick={() => handleResolve(msg._id)}
                          className="px-3 py-1.5 border border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 rounded text-brand-dark font-bold transition flex items-center gap-1 ml-auto focus:outline-none"
                        >
                          <Check size={12} />
                          <span>Resolve</span>
                        </button>
                      ) : (
                        <span className="text-[10px] text-slate-400 font-bold pr-2 flex items-center justify-end gap-0.5">
                          <CheckCircle2 size={12} className="text-emerald-500" />
                          Resolved
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ClipboardList, CheckCircle2, Clock, FileText, Inbox, 
  Layers, MessageSquare, AlertCircle, Calendar, ArrowRight, User,
  TrendingUp, Activity, Target
} from 'lucide-react';
import api from '../../services/api';

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch Dashboard Stats from Backend REST API
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/admin/dashboard');
        if (response.data.success) {
          setData(response.data.data);
        }
      } catch (error) {
        console.error('Error loading dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  // Helper to color request statuses
  const getStatusBadge = (status) => {
    const config = {
      pending: 'bg-amber-50 text-amber-700 border-amber-200',
      contacted: 'bg-blue-50 text-blue-700 border-blue-200',
      documents_received: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      processing: 'bg-purple-50 text-purple-700 border-purple-200',
      completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      cancelled: 'bg-rose-50 text-rose-700 border-rose-200'
    };
    const style = config[status] || 'bg-slate-50 text-slate-700 border-slate-200';
    return (
      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider ${style}`}>
        {status.replace('_', ' ')}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse text-left">
        <div className="h-8 bg-slate-200 w-1/4 rounded"></div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white p-6 rounded-xl h-24 border border-brand-border"></div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8 bg-white p-6 rounded-xl h-96 border border-brand-border"></div>
          <div className="md:col-span-4 bg-white p-6 rounded-xl h-96 border border-brand-border"></div>
        </div>
      </div>
    );
  }

  const { stats, recentRequests, recentMessages } = data || {
    stats: { totalServices: 0, totalRequests: 0, pendingRequests: 0, processingRequests: 0, completedRequests: 0, totalBlogs: 0, newContactMessages: 0 },
    recentRequests: [],
    recentMessages: []
  };

  // Compute mock progress percentages for visual graphics
  const conversionRate = stats.totalRequests > 0 
    ? Math.round(((stats.completedRequests + stats.processingRequests) / stats.totalRequests) * 100) 
    : 0;

  return (
    <div className="space-y-8 text-left">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-brand-dark tracking-tight">Console Dashboard</h1>
          <p className="text-brand-slate text-xs">Real-time database metrics, workload charts, and contact summaries.</p>
        </div>
        <span className="hidden sm:inline-flex items-center text-[10px] font-bold text-brand-slate bg-white border border-brand-border px-3 py-2 rounded-lg shadow-sm uppercase tracking-wider">
          <Calendar size={12} className="mr-1.5 text-zinc-400" />
          {new Date().toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
        </span>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Requests */}
        <div className="bg-white border border-brand-border p-5 rounded-2xl shadow-premium flex items-center gap-4 hover:border-brand-primary/30 transition">
          <div className="bg-blue-50 text-brand-primary p-3 rounded-xl">
            <ClipboardList size={20} />
          </div>
          <div>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Total Requests</span>
            <span className="text-xl font-black text-brand-dark leading-tight">{stats.totalRequests}</span>
          </div>
        </div>

        {/* Pending Requests */}
        <div className="bg-white border border-brand-border p-5 rounded-2xl shadow-premium flex items-center gap-4 hover:border-brand-primary/30 transition">
          <div className="bg-amber-50 text-brand-secondary p-3 rounded-xl">
            <Clock size={20} />
          </div>
          <div>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Pending review</span>
            <span className="text-xl font-black text-brand-dark leading-tight">{stats.pendingRequests}</span>
          </div>
        </div>

        {/* Completed Requests */}
        <div className="bg-white border border-brand-border p-5 rounded-2xl shadow-premium flex items-center gap-4 hover:border-brand-primary/30 transition">
          <div className="bg-emerald-50 text-brand-accent p-3 rounded-xl">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Completed</span>
            <span className="text-xl font-black text-brand-dark leading-tight">{stats.completedRequests}</span>
          </div>
        </div>

        {/* New Contact Messages */}
        <div className="bg-white border border-brand-border p-5 rounded-2xl shadow-premium flex items-center gap-4 hover:border-brand-primary/30 transition">
          <div className="bg-purple-50 text-purple-600 p-3 rounded-xl">
            <Inbox size={20} />
          </div>
          <div>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Inbox Messages</span>
            <span className="text-xl font-black text-brand-dark leading-tight">{stats.newContactMessages}</span>
          </div>
        </div>
      </div>

      {/* Visual Analytics Row (SVG Stripe-Style charts) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Visual Card 1: Request Load Analytics Chart */}
        <div className="lg:col-span-2 bg-white border border-brand-border p-6 rounded-2xl shadow-premium space-y-4">
          <div className="flex justify-between items-center pb-2">
            <div className="space-y-0.5">
              <h3 className="font-extrabold text-sm text-brand-dark flex items-center gap-1.5">
                <Activity size={14} className="text-brand-primary" />
                <span>Operational Vetting Load</span>
              </h3>
              <p className="text-[10px] text-brand-slate font-semibold">Volume trajectory of index filings processed.</p>
            </div>
            <span className="text-[10px] font-bold text-brand-primary bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded flex items-center gap-1">
              <TrendingUp size={10} />
              <span>Normal Capacity</span>
            </span>
          </div>

          {/* SVG Line Chart Graphic */}
          <div className="pt-4">
            <svg viewBox="0 0 300 80" className="w-full h-24 text-brand-primary">
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="currentColor" stop-opacity="0.15"/>
                  <stop offset="100%" stop-color="currentColor" stop-opacity="0"/>
                </linearGradient>
              </defs>
              {/* Horizontal Helper grid lines */}
              <line x1="0" y1="20" x2="300" y2="20" stroke="#f4f4f5" strokeWidth="1" />
              <line x1="0" y1="50" x2="300" y2="50" stroke="#f4f4f5" strokeWidth="1" />
              <line x1="0" y1="78" x2="300" y2="78" stroke="#e4e4e7" strokeWidth="1.5" />
              
              {/* Data Path Line */}
              <path 
                d="M 0 65 Q 40 25 80 55 T 160 30 T 240 60 T 300 20" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round"
              />
              <path 
                d="M 0 65 Q 40 25 80 55 T 160 30 T 240 60 T 300 20 L 300 80 L 0 80 Z" 
                fill="url(#chartGradient)"
              />
              {/* Pulsing indicator node */}
              <circle cx="300" cy="20" r="4" fill="currentColor" className="animate-ping" />
              <circle cx="300" cy="20" r="2.5" fill="currentColor" />
            </svg>
            <div className="flex justify-between items-center text-[9px] font-bold text-brand-slate uppercase tracking-wider pt-2">
              <span>Mon</span>
              <span>Wed</span>
              <span>Fri</span>
              <span className="text-brand-primary">Live Today</span>
            </div>
          </div>
        </div>

        {/* Visual Card 2: Conversion radial dial */}
        <div className="bg-white border border-brand-border p-6 rounded-2xl shadow-premium flex flex-col justify-between space-y-4">
          <div className="space-y-0.5">
            <h3 className="font-extrabold text-sm text-brand-dark flex items-center gap-1.5">
              <Target size={14} className="text-brand-secondary" />
              <span>Resolution Progress</span>
            </h3>
            <p className="text-[10px] text-brand-slate font-semibold">SLA processing performance rates.</p>
          </div>

          <div className="flex items-center justify-around py-2">
            {/* SVG Circular Dial */}
            <div className="relative w-20 h-20">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-zinc-100"
                  strokeWidth="3"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-brand-secondary"
                  strokeDasharray={`${conversionRate || 75}, 100`}
                  strokeWidth="3"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-black text-sm text-brand-dark">
                {conversionRate || 75}%
              </div>
            </div>
            
            <div className="text-left space-y-1 font-semibold text-[10px] text-brand-slate">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded bg-brand-secondary"></span>
                <span>Active Filings: {stats.processingRequests}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded bg-brand-accent"></span>
                <span>Resolved: {stats.completedRequests}</span>
              </div>
            </div>
          </div>

          <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest text-center pt-2 border-t border-brand-border">
            Total active files: {stats.totalRequests}
          </div>
        </div>

      </div>

      {/* Bottom Panel Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Recent Service Requests Table */}
        <div className="lg:col-span-8 bg-white border border-brand-border rounded-2xl shadow-premium p-6 space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-brand-border">
            <h3 className="font-extrabold text-sm text-brand-dark flex items-center gap-2">
              <ClipboardList size={16} className="text-brand-primary" />
              <span>Recent Service Requests</span>
            </h3>
            <Link to="/admin/service-requests" className="text-[10px] font-bold text-brand-primary flex items-center gap-1 hover:text-brand-secondary transition uppercase tracking-wider">
              <span>All Requests</span>
              <ArrowRight size={12} />
            </Link>
          </div>

          {recentRequests.length === 0 ? (
            <div className="py-8 text-center text-xs text-brand-slate font-medium">No recent service requests.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="text-slate-450 font-bold border-b border-brand-border pb-3">
                    <th className="py-2.5 font-bold text-zinc-400">Customer</th>
                    <th className="py-2.5 font-bold text-zinc-400">Requested Service</th>
                    <th className="py-2.5 font-bold text-zinc-400">Status</th>
                    <th className="py-2.5 font-bold text-zinc-400 text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {recentRequests.map((req) => (
                    <tr key={req._id} className="hover:bg-zinc-50/50 transition">
                      <td className="py-3">
                        <div className="font-extrabold text-brand-dark">{req.name}</div>
                        <div className="text-[9px] text-slate-400 mt-0.5 font-medium">{req.email}</div>
                      </td>
                      <td className="py-3 font-semibold text-brand-slate">
                        {req.service?.name || 'De-activated Service'}
                      </td>
                      <td className="py-3">{getStatusBadge(req.status)}</td>
                      <td className="py-3 text-right text-slate-450 font-semibold text-zinc-400">
                        {new Date(req.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Recent Contact Messages */}
        <div className="lg:col-span-4 bg-white border border-brand-border rounded-2xl shadow-premium p-6 space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-brand-border">
            <h3 className="font-extrabold text-sm text-brand-dark flex items-center gap-2">
              <MessageSquare size={16} className="text-brand-primary" />
              <span>Contact Inquiries</span>
            </h3>
            <Link to="/admin/contact-messages" className="text-[10px] font-bold text-brand-primary flex items-center gap-1 hover:text-brand-secondary transition uppercase tracking-wider">
              <span>Inbox</span>
              <ArrowRight size={12} />
            </Link>
          </div>

          {recentMessages.length === 0 ? (
            <div className="py-8 text-center text-xs text-brand-slate font-medium">No recent contact inquiries.</div>
          ) : (
            <div className="space-y-3">
              {recentMessages.map((msg) => (
                <div key={msg._id} className="p-3 bg-zinc-50/80 border border-brand-border rounded-xl space-y-1 hover:bg-zinc-100/50 transition text-left">
                  <div className="flex justify-between items-center">
                    <span className="font-extrabold text-xs text-brand-dark truncate max-w-28 flex items-center gap-1">
                      <User size={10} className="text-zinc-400" />
                      {msg.name}
                    </span>
                    <span className="text-[9px] font-bold text-zinc-400">
                      {new Date(msg.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  <div className="font-bold text-brand-slate text-[10px] truncate">{msg.subject}</div>
                  <div className="flex justify-between items-center">
                    <p className="text-[10px] text-zinc-400 line-clamp-1 flex-grow pr-2 font-medium">{msg.message}</p>
                    <span className={`text-[8px] font-black px-1.5 py-0.5 rounded border uppercase shrink-0 ${
                      msg.status === 'new' 
                        ? 'bg-blue-50 text-blue-700 border-blue-200' 
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }`}>
                      {msg.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

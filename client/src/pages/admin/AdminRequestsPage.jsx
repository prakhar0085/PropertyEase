import React, { useState, useEffect } from 'react';
import { 
  ClipboardList, Search, Eye, X, Check, Clock, 
  User, Mail, Phone, Calendar, Save, ListTodo, ShieldAlert
} from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';

const STATUS_OPTIONS = [
  { value: 'pending', label: 'Pending Callback' },
  { value: 'contacted', label: 'Contact Established' },
  { value: 'documents_received', label: 'Documents Received' },
  { value: 'processing', label: 'Active Processing' },
  { value: 'completed', label: 'Completed Vetting' },
  { value: 'cancelled', label: 'Cancelled / Rejected' }
];

export default function AdminRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Modal Detail States
  const [showModal, setShowModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  // Edit fields (in modal)
  const [status, setStatus] = useState('pending');
  const [adminNotes, setAdminNotes] = useState('');
  const [updating, setUpdating] = useState(false);

  // Fetch Requests List
  const fetchRequests = async () => {
    setLoading(true);
    try {
      const response = await api.get('/admin/service-requests');
      if (response.data.success) {
        setRequests(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching admin service requests:', error);
      toast.error('Failed to load service requests database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // Open Details Modal
  const handleOpenDetails = async (reqId) => {
    setShowModal(true);
    setModalLoading(true);
    try {
      const response = await api.get(`/admin/service-requests/${reqId}`);
      if (response.data.success) {
        const reqData = response.data.data;
        setSelectedRequest(reqData);
        setStatus(reqData.status);
        setAdminNotes(reqData.adminNotes || '');
      }
    } catch (error) {
      console.error('Error loading request details:', error);
      toast.error('Failed to load request details.');
      setShowModal(false);
    } finally {
      setModalLoading(false);
    }
  };

  // Submit Status Update
  const handleStatusChange = async (newStatus) => {
    setStatus(newStatus);
    setUpdating(true);
    try {
      const response = await api.patch(`/admin/service-requests/${selectedRequest._id}/status`, {
        status: newStatus
      });
      if (response.data.success) {
        toast.success('Request status updated.');
        // Refresh details statusHistory locally
        setSelectedRequest(prev => ({
          ...prev,
          status: newStatus,
          statusHistory: response.data.data.statusHistory
        }));
        // Update item in main list without full reload
        setRequests(prev => prev.map(r => r._id === selectedRequest._id ? { ...r, status: newStatus } : r));
      }
    } catch (error) {
      console.error('Error saving status:', error);
      toast.error('Failed to transition status.');
    } finally {
      setUpdating(false);
    }
  };

  // Submit Admin Notes Update
  const handleSaveNotes = async () => {
    setUpdating(true);
    try {
      const response = await api.patch(`/admin/service-requests/${selectedRequest._id}/notes`, {
        adminNotes
      });
      if (response.data.success) {
        toast.success('Admin notes saved.');
        setSelectedRequest(prev => ({ ...prev, adminNotes }));
      }
    } catch (error) {
      console.error('Error saving notes:', error);
      toast.error('Failed to save notes.');
    } finally {
      setUpdating(false);
    }
  };

  // Status badge colors helper
  const getStatusBadge = (statusVal) => {
    const config = {
      pending: 'bg-amber-50 text-amber-700 border-amber-200',
      contacted: 'bg-blue-50 text-blue-700 border-blue-200',
      documents_received: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      processing: 'bg-purple-50 text-purple-700 border-purple-200',
      completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      cancelled: 'bg-rose-50 text-rose-700 border-rose-200'
    };
    const style = config[statusVal] || 'bg-slate-50 text-slate-700 border-slate-200';
    return (
      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border uppercase tracking-wider ${style}`}>
        {statusVal.replace('_', ' ')}
      </span>
    );
  };

  // Local grid search & filters
  const filteredRequests = requests.filter((req) => {
    const matchesSearch = req.name.toLowerCase().includes(search.toLowerCase()) || 
                          req.email.toLowerCase().includes(search.toLowerCase()) || 
                          req.phone.toLowerCase().includes(search.toLowerCase()) || 
                          (req.service && req.service.name.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus = statusFilter === 'All' || req.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8 text-left">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-brand-dark">Service Requests Tracker</h1>
        <p className="text-brand-slate text-sm">Track customer documentation, check RERA coordinate uploads, and update transition states.</p>
      </div>

      {/* Grid Filter Bar */}
      <div className="bg-white border border-slate-200/80 p-4 rounded-xl shadow-premium flex flex-col md:flex-row gap-4 justify-between items-center text-xs font-semibold text-brand-slate">
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            placeholder="Search clients, phone or service..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: '2.25rem' }}
            className="w-full pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-primary bg-slate-50 text-brand-dark"
          />
        </div>
        <div className="flex gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          {['All', 'pending', 'contacted', 'documents_received', 'processing', 'completed', 'cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-full border uppercase whitespace-nowrap text-[9px] transition ${
                statusFilter === st 
                  ? 'bg-brand-primary border-brand-primary text-white font-bold' 
                  : 'bg-white border-slate-200 hover:border-slate-300 text-brand-slate'
              }`}
            >
              {st.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Requests Logs Table */}
      {loading ? (
        <div className="py-12 text-center text-xs text-brand-slate">Loading service requests...</div>
      ) : filteredRequests.length === 0 ? (
        <div className="bg-white border border-slate-200/80 p-12 rounded-xl text-center shadow-premium">
          <p className="text-brand-slate text-xs">No service requests found in database.</p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-premium overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-400 font-bold border-b border-slate-200">
                  <th className="p-4 font-bold">Client Information</th>
                  <th className="p-4 font-bold">Requested Service</th>
                  <th className="p-4 font-bold">Lifecycle State</th>
                  <th className="p-4 font-bold">Date Submitted</th>
                  <th className="p-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRequests.map((req) => (
                  <tr key={req._id} className="hover:bg-slate-50/50 transition">
                    <td className="p-4">
                      <div className="font-extrabold text-brand-dark flex items-center space-x-1">
                        <User size={14} className="text-slate-400 shrink-0" />
                        <span>{req.name}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-semibold space-y-0.5 mt-0.5">
                        <div className="flex items-center">
                          <Mail size={12} className="text-slate-300 mr-1" />
                          <span>{req.email}</span>
                        </div>
                        <div className="flex items-center">
                          <Phone size={12} className="text-slate-300 mr-1" />
                          <span>{req.phone}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 font-semibold text-brand-slate">
                      <div>{req.service?.name || 'De-activated Service'}</div>
                      <div className="text-[9px] text-slate-400 font-normal uppercase tracking-wide mt-1">
                        {req.service?.category}
                      </div>
                    </td>
                    <td className="p-4">{getStatusBadge(req.status)}</td>
                    <td className="p-4 text-slate-400 font-semibold">
                      {new Date(req.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleOpenDetails(req._id)}
                        className="px-3 py-2 border border-slate-200 hover:bg-slate-50 hover:text-brand-primary rounded font-bold transition inline-flex items-center gap-1 focus:outline-none"
                      >
                        <Eye size={12} />
                        <span>Vetting Details</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Details & State Transition Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-100 rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8 space-y-6 text-left relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-600 focus:outline-none animate-pulse"
            >
              <X size={20} />
            </button>

            <h3 className="font-extrabold text-xl text-brand-dark flex items-center gap-2">
              <ClipboardList className="text-brand-primary" />
              <span>Service Request Details</span>
            </h3>

            {modalLoading ? (
              <div className="py-12 text-center text-xs text-brand-slate animate-pulse">Retrieving document history logs...</div>
            ) : selectedRequest && (
              <div className="space-y-6 text-xs md:text-sm">
                
                {/* 1. Client Card */}
                <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Customer Details</span>
                    <h4 className="font-bold text-brand-dark flex items-center gap-1"><User size={14} className="text-slate-400" />{selectedRequest.name}</h4>
                    <p className="text-slate-500 text-xs flex items-center gap-1"><Mail size={12} className="text-slate-400" />{selectedRequest.email}</p>
                    <p className="text-slate-500 text-xs flex items-center gap-1"><Phone size={12} className="text-slate-400" />{selectedRequest.phone}</p>
                  </div>
                  <div className="space-y-1.5 md:border-l md:border-slate-200/60 md:pl-4">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Requested Catalog Service</span>
                    <h4 className="font-bold text-brand-dark">{selectedRequest.service?.name || 'De-activated Service'}</h4>
                    <span className="text-[10px] font-bold text-brand-primary bg-blue-50 px-2 py-0.5 rounded border border-blue-100 uppercase tracking-wide inline-block mt-1">
                      {selectedRequest.service?.category}
                    </span>
                  </div>
                </div>

                {/* 2. Message / Customer coordinates */}
                <div className="space-y-2">
                  <h4 className="font-bold text-brand-dark text-xs uppercase tracking-wider text-slate-400">Customer Message / Specifications</h4>
                  <div className="p-4 bg-white border border-slate-100 rounded-xl leading-relaxed text-brand-slate text-xs italic">
                    {selectedRequest.message ? `"${selectedRequest.message}"` : 'No custom message specified by client.'}
                  </div>
                </div>

                {/* 3. Status Transition editor */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                  <div className="space-y-3">
                    <h4 className="font-bold text-brand-dark text-xs uppercase tracking-wider text-slate-400">Update Lifecycle Status</h4>
                    <select
                      value={status}
                      disabled={updating}
                      onChange={(e) => handleStatusChange(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50 text-brand-dark font-semibold uppercase tracking-wider"
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label.toUpperCase()}</option>
                      ))}
                    </select>
                    <p className="text-[10px] text-slate-400 leading-normal">
                      Changing status automatically writes a timestamp entry inside the audit logging record.
                    </p>
                  </div>

                  {/* Notes Textarea */}
                  <div className="space-y-3">
                    <h4 className="font-bold text-brand-dark text-xs uppercase tracking-wider text-slate-400">Internal Admin Notes</h4>
                    <textarea
                      rows="3"
                      value={adminNotes}
                      onChange={(e) => setAdminNotes(e.target.value)}
                      placeholder="Add municipal IDs, advocate comments, RERA update dates..."
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50"
                    ></textarea>
                    <button
                      type="button"
                      disabled={updating}
                      onClick={handleSaveNotes}
                      className="bg-brand-primary hover:bg-opacity-95 text-white font-bold text-[10px] py-1.5 px-3 rounded shadow transition flex items-center gap-1 w-fit ml-auto uppercase"
                    >
                      <Save size={12} />
                      <span>Save Notes</span>
                    </button>
                  </div>
                </div>

                {/* 4. Audit history timeline logs */}
                <div className="space-y-3 pt-4 border-t border-slate-100">
                  <h4 className="font-bold text-brand-dark text-xs uppercase tracking-wider text-slate-400 flex items-center gap-1">
                    <ListTodo size={14} className="text-slate-400" />
                    <span>Status History Logs</span>
                  </h4>
                  
                  <div className="space-y-3 pl-3 border-l-2 border-slate-200">
                    {selectedRequest.statusHistory?.map((hist, index) => (
                      <div key={index} className="relative text-left text-xs">
                        <div className="absolute -left-[17px] top-1.5 w-2 h-2 rounded-full bg-slate-400 border border-white"></div>
                        <div className="flex flex-col sm:flex-row sm:justify-between font-semibold text-brand-slate">
                          <span className="uppercase text-brand-dark tracking-wide">{hist.status.replace('_', ' ')}</span>
                          <span className="text-[10px] text-slate-400 font-normal">
                            {new Date(hist.updatedAt).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

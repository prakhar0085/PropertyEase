import React, { useState, useEffect } from 'react';
import { 
  Plus, Edit2, Trash2, Check, X, Search, 
  HelpCircle, Eye, EyeOff
} from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';

const FAQ_CATEGORIES = [
  'General',
  'Rental & Leases',
  'Title & Conveyance',
  'Taxes & Duties',
  'Advisory Checks'
];

export default function AdminFAQsPage() {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  // Form Modal States
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form Fields
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [category, setCategory] = useState(FAQ_CATEGORIES[0]);
  const [displayOrder, setDisplayOrder] = useState('1');
  const [isActive, setIsActive] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Fetch FAQs from Backend REST API
  const fetchFaqs = async () => {
    setLoading(true);
    try {
      const response = await api.get('/admin/faqs');
      if (response.data.success) {
        setFaqs(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching admin faqs:', error);
      toast.error('Failed to load FAQs database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

  // Open Form for Creation
  const handleCreateOpen = () => {
    setEditingId(null);
    setQuestion('');
    setAnswer('');
    setCategory(FAQ_CATEGORIES[0]);
    const nextOrder = faqs.length > 0 ? Math.max(...faqs.map(f => f.displayOrder || 0)) + 1 : 1;
    setDisplayOrder(nextOrder.toString());
    setIsActive(true);
    setShowModal(true);
  };

  // Open Form for Editing
  const handleEditOpen = (fq) => {
    setEditingId(fq._id);
    setQuestion(fq.question);
    setAnswer(fq.answer);
    setCategory(fq.category);
    setDisplayOrder(fq.displayOrder.toString());
    setIsActive(fq.isActive);
    setShowModal(true);
  };

  // Handle Form Submit (Create / Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question || !answer || displayOrder === undefined) {
      toast.error('Please enter question, answer, and displayOrder fields.');
      return;
    }

    setSubmitting(true);
    const payload = {
      question,
      answer,
      category,
      displayOrder: Number(displayOrder),
      isActive
    };

    try {
      if (editingId) {
        const response = await api.patch(`/admin/faqs/${editingId}`, payload);
        if (response.data.success) {
          toast.success('FAQ updated successfully.');
          setShowModal(false);
          fetchFaqs();
        }
      } else {
        const response = await api.post('/admin/faqs', payload);
        if (response.data.success) {
          toast.success('New FAQ added successfully.');
          setShowModal(false);
          fetchFaqs();
        }
      }
    } catch (error) {
      console.error('Error saving FAQ:', error);
      toast.error(error.response?.data?.message || 'Error occurred saving FAQ.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleActive = async (fq) => {
    try {
      const response = await api.patch(`/admin/faqs/${fq._id}`, {
        isActive: !fq.isActive
      });
      if (response.data.success) {
        toast.success(`FAQ ${!fq.isActive ? 'activated' : 'de-activated'} successfully.`);
        setFaqs(prev => prev.map(f => f._id === fq._id ? { ...f, isActive: !fq.isActive } : f));
      }
    } catch (error) {
      toast.error('Failed to toggle active status.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this FAQ? This action cannot be undone.')) {
      return;
    }

    try {
      const response = await api.delete(`/admin/faqs/${id}`);
      if (response.data.success) {
        toast.success('FAQ deleted from database.');
        setFaqs(prev => prev.filter(f => f._id !== id));
      }
    } catch (error) {
      console.error('Error deleting FAQ:', error);
      toast.error('Failed to delete FAQ.');
    }
  };

  const filteredFaqs = faqs.filter((fq) => {
    const matchesSearch = fq.question.toLowerCase().includes(search.toLowerCase()) || 
                          fq.answer.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || fq.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-brand-dark">Manage FAQs</h1>
          <p className="text-brand-slate text-sm">Add, order, and edit help questions shown on the public homepage accordion.</p>
        </div>
        <button
          onClick={handleCreateOpen}
          className="bg-brand-primary text-white text-xs font-semibold px-4 py-2.5 rounded-lg hover:bg-opacity-95 shadow transition flex items-center space-x-1 w-fit"
        >
          <Plus size={16} />
          <span>Add FAQ</span>
        </button>
      </div>

      {/* Grid Filter Bar */}
      <div className="bg-white border border-slate-200/80 p-4 rounded-xl shadow-premium flex flex-col md:flex-row gap-4 justify-between items-center text-xs font-semibold text-brand-slate">
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            placeholder="Search questions or answers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: '2.25rem' }}
            className="w-full pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-primary bg-slate-50 text-brand-dark"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          {['All', ...FAQ_CATEGORIES].map((catName) => (
            <button
              key={catName}
              onClick={() => setCategoryFilter(catName)}
              className={`px-3 py-1.5 rounded-full border whitespace-nowrap transition ${
                categoryFilter === catName 
                  ? 'bg-brand-primary border-brand-primary text-white' 
                  : 'bg-white border-slate-200 hover:border-slate-300 text-brand-slate'
              }`}
            >
              {catName}
            </button>
          ))}
        </div>
      </div>

      {/* FAQs Table */}
      {loading ? (
        <div className="py-12 text-center text-xs text-brand-slate">Loading FAQs database...</div>
      ) : filteredFaqs.length === 0 ? (
        <div className="bg-white border border-slate-200/80 p-12 rounded-xl text-center shadow-premium">
          <p className="text-brand-slate text-xs">No FAQ records found in database.</p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-premium overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-400 font-bold border-b border-slate-200">
                  <th className="p-4 font-bold">Question</th>
                  <th className="p-4 font-bold">Category</th>
                  <th className="p-4 font-bold text-center">Order No.</th>
                  <th className="p-4 font-bold text-center">Status</th>
                  <th className="p-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredFaqs.map((fq) => (
                  <tr key={fq._id} className="hover:bg-slate-50/50 transition">
                    <td className="p-4">
                      <div className="font-extrabold text-brand-dark flex items-center space-x-1">
                        <HelpCircle size={14} className="text-slate-400 shrink-0" />
                        <span>{fq.question}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-medium truncate max-w-lg mt-0.5">
                        {fq.answer}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="text-[10px] font-bold text-brand-primary bg-blue-50 px-2.5 py-1 rounded border border-blue-100 uppercase whitespace-nowrap">
                        {fq.category}
                      </span>
                    </td>
                    <td className="p-4 text-center font-bold text-brand-dark">
                      {fq.displayOrder}
                    </td>
                    <td className="p-4 text-center">
                      <button
                        onClick={() => handleToggleActive(fq)}
                        className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full border text-[9px] font-bold transition focus:outline-none ${
                          fq.isActive 
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700' 
                            : 'bg-rose-50 border-rose-200 text-rose-700'
                        }`}
                      >
                        {fq.isActive ? <Eye size={10} /> : <EyeOff size={10} />}
                        <span>{fq.isActive ? 'Active' : 'Inactive'}</span>
                      </button>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleEditOpen(fq)}
                        className="p-2 border border-slate-200 hover:bg-slate-100 rounded text-brand-slate hover:text-brand-dark transition inline-block focus:outline-none"
                      >
                        <Edit2 size={12} />
                      </button>
                      <button
                        onClick={() => handleDelete(fq._id)}
                        className="p-2 border border-slate-200 hover:bg-red-50 rounded text-red-500 hover:text-red-700 transition inline-block focus:outline-none"
                      >
                        <Trash2 size={12} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Form Overlay Dialog Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-100 rounded-2xl shadow-xl w-full max-w-xl p-6 md:p-8 space-y-6 text-left relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-600 focus:outline-none"
            >
              <X size={20} />
            </button>

            <h3 className="font-extrabold text-xl text-brand-dark">
              {editingId ? 'Edit FAQ Details' : 'Add FAQ Record'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Category *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50 text-brand-dark"
                  >
                    {FAQ_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Display Order Order *</label>
                  <input
                    type="number"
                    required
                    value={displayOrder}
                    onChange={(e) => setDisplayOrder(e.target.value)}
                    placeholder="e.g. 1"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Question *</label>
                <input
                  type="text"
                  required
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="e.g. What documents are needed for registration?"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Answer *</label>
                <textarea
                  rows="4"
                  required
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Provide details answers clarifying municipal or biometric steps..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50"
                ></textarea>
              </div>

              <div className="flex items-center">
                <label className="flex items-center space-x-2 cursor-pointer font-semibold text-xs text-brand-dark select-none">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="rounded border-slate-300 focus:ring-brand-primary text-brand-primary h-4 w-4"
                  />
                  <span>Publish FAQ immediately</span>
                </label>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="border border-slate-200 hover:bg-slate-50 text-brand-dark text-xs font-semibold px-4 py-2.5 rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-brand-primary hover:bg-opacity-95 text-white text-xs font-semibold px-6 py-2.5 rounded-lg shadow transition disabled:opacity-50"
                >
                  {submitting ? 'Saving changes...' : 'Save FAQ'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

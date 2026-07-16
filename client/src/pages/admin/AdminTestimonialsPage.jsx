import React, { useState, useEffect } from 'react';
import { 
  Plus, Edit2, Trash2, Check, X, Star, 
  Search, User, Quote, Eye, EyeOff
} from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Form Modal States
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form Fields
  const [name, setName] = useState('');
  const [designation, setDesignation] = useState('');
  const [content, setContent] = useState('');
  const [rating, setRating] = useState(5);
  const [isActive, setIsActive] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Fetch testimonials from Backend REST API
  const fetchTestimonials = async () => {
    setLoading(true);
    try {
      const response = await api.get('/admin/testimonials');
      if (response.data.success) {
        setTestimonials(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching testimonials:', error);
      toast.error('Failed to load testimonials database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  // Open Form for Creation
  const handleCreateOpen = () => {
    setEditingId(null);
    setName('');
    setDesignation('');
    setContent('');
    setRating(5);
    setIsActive(true);
    setShowModal(true);
  };

  // Open Form for Editing
  const handleEditOpen = (ts) => {
    setEditingId(ts._id);
    setName(ts.name);
    setDesignation(ts.designation);
    setContent(ts.content);
    setRating(ts.rating);
    setIsActive(ts.isActive);
    setShowModal(true);
  };

  // Handle Form Submit (Create / Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !designation || !content || rating === undefined) {
      toast.error('Please enter all required review fields.');
      return;
    }

    setSubmitting(true);
    const payload = {
      name,
      designation,
      content,
      rating: Number(rating),
      isActive
    };

    try {
      if (editingId) {
        // Update Action
        const response = await api.patch(`/admin/testimonials/${editingId}`, payload);
        if (response.data.success) {
          toast.success('Testimonial updated successfully.');
          setShowModal(false);
          fetchTestimonials();
        }
      } else {
        // Create Action
        const response = await api.post('/admin/testimonials', payload);
        if (response.data.success) {
          toast.success('New testimonial added successfully.');
          setShowModal(false);
          fetchTestimonials();
        }
      }
    } catch (error) {
      console.error('Error saving testimonial:', error);
      toast.error(error.response?.data?.message || 'Error occurred. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Fast grid status switches (Active status toggle)
  const handleToggleActive = async (ts) => {
    try {
      const response = await api.patch(`/admin/testimonials/${ts._id}`, {
        isActive: !ts.isActive
      });
      if (response.data.success) {
        toast.success(`Testimonial ${!ts.isActive ? 'activated' : 'de-activated'} successfully.`);
        // Optimistic local state update
        setTestimonials(prev => prev.map(t => t._id === ts._id ? { ...t, isActive: !ts.isActive } : t));
      }
    } catch (error) {
      toast.error('Failed to toggle active status.');
    }
  };

  // Delete Action
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this testimonial? This action cannot be undone.')) {
      return;
    }

    try {
      const response = await api.delete(`/admin/testimonials/${id}`);
      if (response.data.success) {
        toast.success('Testimonial deleted from database.');
        setTestimonials(prev => prev.filter(t => t._id !== id));
      }
    } catch (error) {
      console.error('Error deleting testimonial:', error);
      toast.error('Failed to delete testimonial.');
    }
  };

  // Local grid search filter
  const filteredTestimonials = testimonials.filter((ts) => {
    return ts.name.toLowerCase().includes(search.toLowerCase()) || 
           ts.designation.toLowerCase().includes(search.toLowerCase()) ||
           ts.content.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="space-y-8 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-brand-dark">Testimonials</h1>
          <p className="text-brand-slate text-sm">Add, edit, or delete customer quotes displayed on the public website.</p>
        </div>
        <button
          onClick={handleCreateOpen}
          className="bg-brand-primary text-white text-xs font-semibold px-4 py-2.5 rounded-lg hover:bg-opacity-95 shadow transition flex items-center space-x-1 w-fit"
        >
          <Plus size={16} />
          <span>Add Testimonial</span>
        </button>
      </div>

      {/* Search Filter Bar */}
      <div className="bg-white border border-slate-200/80 p-4 rounded-xl shadow-premium flex gap-4 justify-between items-center text-xs font-semibold text-brand-slate">
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            placeholder="Search clients or contents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: '2.25rem' }}
            className="w-full pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-primary bg-slate-50 text-brand-dark"
          />
        </div>
      </div>

      {/* Testimonials Table */}
      {loading ? (
        <div className="py-12 text-center text-xs text-brand-slate">Loading testimonials catalog...</div>
      ) : filteredTestimonials.length === 0 ? (
        <div className="bg-white border border-slate-200/80 p-12 rounded-xl text-center shadow-premium">
          <p className="text-brand-slate text-xs">No client testimonials found in database.</p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-premium overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-400 font-bold border-b border-slate-200">
                  <th className="p-4 font-bold">Client</th>
                  <th className="p-4 font-bold">Feedback Details</th>
                  <th className="p-4 font-bold text-center">Rating</th>
                  <th className="p-4 font-bold text-center">Status</th>
                  <th className="p-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTestimonials.map((ts) => (
                  <tr key={ts._id} className="hover:bg-slate-50/50 transition">
                    <td className="p-4">
                      <div className="font-extrabold text-brand-dark flex items-center space-x-1">
                        <User size={14} className="text-slate-400" />
                        <span>{ts.name}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-0.5">
                        {ts.designation}
                      </div>
                    </td>
                    <td className="p-4">
                      <p className="text-brand-slate text-xs leading-relaxed max-w-md line-clamp-2">
                        "{ts.content}"
                      </p>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex justify-center text-brand-secondary">
                        {[...Array(ts.rating)].map((_, i) => (
                          <Star key={i} size={12} fill="currentColor" />
                        ))}
                      </div>
                    </td>
                    {/* Active toggle */}
                    <td className="p-4 text-center">
                      <button
                        onClick={() => handleToggleActive(ts)}
                        className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full border text-[9px] font-bold transition focus:outline-none ${
                          ts.isActive 
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700' 
                            : 'bg-rose-50 border-rose-200 text-rose-700'
                        }`}
                      >
                        {ts.isActive ? <Eye size={10} /> : <EyeOff size={10} />}
                        <span>{ts.isActive ? 'Active' : 'Inactive'}</span>
                      </button>
                    </td>
                    {/* Actions */}
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleEditOpen(ts)}
                        className="p-2 border border-slate-200 hover:bg-slate-100 rounded text-brand-slate hover:text-brand-dark transition inline-block focus:outline-none"
                      >
                        <Edit2 size={12} />
                      </button>
                      <button
                        onClick={() => handleDelete(ts._id)}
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
              {editingId ? 'Edit Testimonial Details' : 'Add Client Testimonial'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Client Name */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Client Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ramesh Kumar"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50"
                  />
                </div>
                {/* Designation */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Designation / Role *</label>
                  <input
                    type="text"
                    required
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Landlord, Pune"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Rating */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Rating (Stars) *</label>
                  <select
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50 text-brand-dark"
                  >
                    {[5, 4, 3, 2, 1].map((val) => (
                      <option key={val} value={val}>{val} Stars</option>
                    ))}
                  </select>
                </div>
                {/* Publish Switch */}
                <div className="flex items-center pt-6">
                  <label className="flex items-center space-x-2 cursor-pointer font-semibold text-xs text-brand-dark select-none">
                    <input
                      type="checkbox"
                      checked={isActive}
                      onChange={(e) => setIsActive(e.target.checked)}
                      className="rounded border-slate-300 focus:ring-brand-primary text-brand-primary h-4 w-4"
                    />
                    <span>Publish Testimonial immediately</span>
                  </label>
                </div>
              </div>

              {/* content */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Quote / Review content *</label>
                <textarea
                  rows="4"
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Paste customer review quotes here..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50"
                ></textarea>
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
                  {submitting ? 'Saving changes...' : 'Save Testimonial'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { 
  Plus, Edit2, Trash2, ShieldAlert, Check, X, Star, 
  HelpCircle, Eye, EyeOff, Search, Clock, FileText, Sparkles
} from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';

const CATEGORIES = [
  'Property Documentation',
  'Registration Services',
  'Legal Services',
  'Tax Services',
  'Verification Services'
];

export default function AdminServicesPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');

  // Modal Dialog Form States
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  // Form Fields
  const [name, setName] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [fullDescription, setFullDescription] = useState('');
  const [originalPrice, setOriginalPrice] = useState('');
  const [discountedPrice, setDiscountedPrice] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [image, setImage] = useState('/images/services/default.jpg');
  const [featuresStr, setFeaturesStr] = useState('');
  const [requiredDocsStr, setRequiredDocsStr] = useState('');
  const [estimatedProcessingTime, setEstimatedProcessingTime] = useState('');
  const [isPopular, setIsPopular] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Fetch Services from Backend Admin REST API
  const fetchServices = async () => {
    setLoading(true);
    try {
      const response = await api.get('/admin/services');
      if (response.data.success) {
        setServices(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching admin services:', error);
      toast.error('Failed to load services database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // Open Form for Creation
  const handleCreateOpen = () => {
    setEditingId(null);
    setName('');
    setShortDescription('');
    setFullDescription('');
    setOriginalPrice('');
    setDiscountedPrice('');
    setCategory(CATEGORIES[0]);
    setImage('/images/services/default.jpg');
    setFeaturesStr('');
    setRequiredDocsStr('');
    setEstimatedProcessingTime('');
    setIsPopular(false);
    setIsActive(true);
    setShowModal(true);
  };

  // Open Form for Editing
  const handleEditOpen = (srv) => {
    setEditingId(srv._id);
    setName(srv.name);
    setShortDescription(srv.shortDescription);
    setFullDescription(srv.fullDescription);
    setOriginalPrice(srv.originalPrice);
    setDiscountedPrice(srv.discountedPrice);
    setCategory(srv.category);
    setImage(srv.image);
    setFeaturesStr(srv.features.join(', '));
    setRequiredDocsStr(srv.requiredDocuments.join(', '));
    setEstimatedProcessingTime(srv.estimatedProcessingTime);
    setIsPopular(srv.isPopular);
    setIsActive(srv.isActive);
    setShowModal(true);
  };

  // Handle Form Submit (Create / Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !shortDescription || !fullDescription || !originalPrice || !discountedPrice || !estimatedProcessingTime) {
      toast.error('Please enter all required catalog fields.');
      return;
    }

    setSubmitting(true);
    const features = featuresStr.split(',').map(s => s.trim()).filter(Boolean);
    const requiredDocuments = requiredDocsStr.split(',').map(s => s.trim()).filter(Boolean);

    const payload = {
      name,
      shortDescription,
      fullDescription,
      originalPrice: Number(originalPrice),
      discountedPrice: Number(discountedPrice),
      category,
      image,
      features,
      requiredDocuments,
      estimatedProcessingTime,
      isPopular,
      isActive
    };

    try {
      if (editingId) {
        // Update Action
        const response = await api.patch(`/admin/services/${editingId}`, payload);
        if (response.data.success) {
          toast.success('Service updated successfully.');
          setShowModal(false);
          fetchServices();
        }
      } else {
        // Create Action
        const response = await api.post('/admin/services', payload);
        if (response.data.success) {
          toast.success('New service created successfully.');
          setShowModal(false);
          fetchServices();
        }
      }
    } catch (error) {
      console.error('Error saving service catalog item:', error);
      toast.error(error.response?.data?.message || 'Error occurred. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Fast grid status switches (Active state toggle)
  const handleToggleActive = async (srv) => {
    try {
      const response = await api.patch(`/admin/services/${srv._id}`, {
        isActive: !srv.isActive
      });
      if (response.data.success) {
        toast.success(`Service ${!srv.isActive ? 'activated' : 'de-activated'} successfully.`);
        // Optimistic state update
        setServices(prev => prev.map(s => s._id === srv._id ? { ...s, isActive: !srv.isActive } : s));
      }
    } catch (error) {
      toast.error('Failed to toggle active status.');
    }
  };

  // Fast grid status switches (Popularity toggle)
  const handleTogglePopular = async (srv) => {
    try {
      const response = await api.patch(`/admin/services/${srv._id}`, {
        isPopular: !srv.isPopular
      });
      if (response.data.success) {
        toast.success(`Service marked as ${!srv.isPopular ? 'popular' : 'standard'} successfully.`);
        // Optimistic state update
        setServices(prev => prev.map(s => s._id === srv._id ? { ...s, isPopular: !srv.isPopular } : s));
      }
    } catch (error) {
      toast.error('Failed to toggle popularity status.');
    }
  };

  // Delete Action
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this service permanently? This action cannot be undone.')) {
      return;
    }

    try {
      const response = await api.delete(`/admin/services/${id}`);
      if (response.data.success) {
        toast.success('Service deleted from catalog.');
        setServices(prev => prev.filter(s => s._id !== id));
      }
    } catch (error) {
      console.error('Error deleting service:', error);
      toast.error('Failed to delete service.');
    }
  };

  // Local grid search & category filtering
  const filteredServices = services.filter((srv) => {
    const matchesSearch = srv.name.toLowerCase().includes(search.toLowerCase()) || 
                          srv.category.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'All Categories' || srv.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-brand-dark">Manage Services</h1>
          <p className="text-brand-slate text-sm">Add, edit, delete, or toggle real estate documentation listings.</p>
        </div>
        <button
          onClick={handleCreateOpen}
          className="bg-brand-primary text-white text-xs font-semibold px-4 py-2.5 rounded-lg hover:bg-opacity-95 shadow transition flex items-center space-x-1 w-fit"
        >
          <Plus size={16} />
          <span>Create Service</span>
        </button>
      </div>

      {/* Grid Filter Bar */}
      <div className="bg-white border border-slate-200/80 p-4 rounded-xl shadow-premium flex flex-col md:flex-row gap-4 justify-between items-center text-xs font-semibold text-brand-slate">
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            placeholder="Search service name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: '2.25rem' }}
            className="w-full pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-primary bg-slate-50 text-brand-dark"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          {['All Categories', ...CATEGORIES].map((catName) => (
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

      {/* Services Table */}
      {loading ? (
        <div className="py-12 text-center text-xs text-brand-slate">Loading catalog services...</div>
      ) : filteredServices.length === 0 ? (
        <div className="bg-white border border-slate-200/80 p-12 rounded-xl text-center shadow-premium">
          <p className="text-brand-slate text-xs">No services found in database catalog.</p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-premium overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-400 font-bold border-b border-slate-200">
                  <th className="p-4 font-bold">Service Title</th>
                  <th className="p-4 font-bold">Category</th>
                  <th className="p-4 font-bold">Price</th>
                  <th className="p-4 font-bold text-center">Status</th>
                  <th className="p-4 font-bold text-center">Popular</th>
                  <th className="p-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredServices.map((srv) => (
                  <tr key={srv._id} className="hover:bg-slate-50/50 transition">
                    <td className="p-4">
                      <div className="font-extrabold text-brand-dark">{srv.name}</div>
                      <div className="text-[10px] text-slate-400 font-medium truncate max-w-64 mt-0.5">
                        {srv.shortDescription}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="text-[10px] font-bold text-brand-primary bg-blue-50 px-2 py-0.5 rounded border border-blue-100 uppercase">
                        {srv.category}
                      </span>
                    </td>
                    <td className="p-4 font-bold text-brand-dark">
                      <div>₹{srv.discountedPrice.toLocaleString()}</div>
                      <div className="text-[10px] text-slate-400 line-through font-normal mt-0.5">
                        ₹{srv.originalPrice.toLocaleString()}
                      </div>
                    </td>
                    {/* Active toggle */}
                    <td className="p-4 text-center">
                      <button
                        onClick={() => handleToggleActive(srv)}
                        className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full border text-[9px] font-bold transition focus:outline-none ${
                          srv.isActive 
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700' 
                            : 'bg-rose-50 border-rose-200 text-rose-700'
                        }`}
                      >
                        {srv.isActive ? <Eye size={10} /> : <EyeOff size={10} />}
                        <span>{srv.isActive ? 'Active' : 'Inactive'}</span>
                      </button>
                    </td>
                    {/* Popular toggle */}
                    <td className="p-4 text-center">
                      <button
                        onClick={() => handleTogglePopular(srv)}
                        className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full border text-[9px] font-bold transition focus:outline-none ${
                          srv.isPopular 
                            ? 'bg-amber-50 border-amber-200 text-amber-700 font-extrabold' 
                            : 'bg-slate-50 border-slate-200 text-slate-500'
                        }`}
                      >
                        <Star size={10} fill={srv.isPopular ? 'currentColor' : 'none'} />
                        <span>{srv.isPopular ? 'Popular' : 'Standard'}</span>
                      </button>
                    </td>
                    {/* CRUD Actions */}
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleEditOpen(srv)}
                        className="p-2 border border-slate-200 hover:bg-slate-100 rounded text-brand-slate hover:text-brand-dark transition inline-block focus:outline-none"
                      >
                        <Edit2 size={12} />
                      </button>
                      <button
                        onClick={() => handleDelete(srv._id)}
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

      {/* CRUD Overlay Dialog Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-100 rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8 space-y-6 text-left relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-600 focus:outline-none"
            >
              <X size={20} />
            </button>

            <h3 className="font-extrabold text-xl text-brand-dark">
              {editingId ? 'Edit Service Details' : 'Create New Service Listing'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Service Name */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Service Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Encumbrance Certificate Search"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50"
                  />
                </div>
                {/* Category */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Category *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50 text-brand-dark"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Short description */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Short Description *</label>
                <input
                  type="text"
                  required
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="Summary text shown on listings catalog cards..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50"
                />
              </div>

              {/* Full description */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Full Description *</label>
                <textarea
                  rows="4"
                  required
                  value={fullDescription}
                  onChange={(e) => setFullDescription(e.target.value)}
                  placeholder="Comprehensive description outlining process logs, timings, or legal terms..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50"
                ></textarea>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Original Price */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Original Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={originalPrice}
                    onChange={(e) => setOriginalPrice(e.target.value)}
                    placeholder="e.g. 5000"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50"
                  />
                </div>
                {/* Discounted Price */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Discounted Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={discountedPrice}
                    onChange={(e) => setDiscountedPrice(e.target.value)}
                    placeholder="e.g. 3500"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50"
                  />
                </div>
                {/* Processing Time */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Processing Time *</label>
                  <input
                    type="text"
                    required
                    value={estimatedProcessingTime}
                    onChange={(e) => setEstimatedProcessingTime(e.target.value)}
                    placeholder="e.g. 3-5 Business Days"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Image Path */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Image Asset Path / URL *</label>
                  <input
                    type="text"
                    required
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="/images/services/name.jpg"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50"
                  />
                </div>
                {/* Checkbox states */}
                <div className="flex items-center space-x-6 pt-6">
                  <label className="flex items-center space-x-2 cursor-pointer font-semibold text-xs text-brand-dark select-none">
                    <input
                      type="checkbox"
                      checked={isPopular}
                      onChange={(e) => setIsPopular(e.target.checked)}
                      className="rounded border-slate-300 focus:ring-brand-primary text-brand-primary h-4 w-4"
                    />
                    <span>Popular Highlight</span>
                  </label>

                  <label className="flex items-center space-x-2 cursor-pointer font-semibold text-xs text-brand-dark select-none">
                    <input
                      type="checkbox"
                      checked={isActive}
                      onChange={(e) => setIsActive(e.target.checked)}
                      className="rounded border-slate-300 focus:ring-brand-primary text-brand-primary h-4 w-4"
                    />
                    <span>Publish Active</span>
                  </label>
                </div>
              </div>

              {/* Features Array input */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Features (comma-separated list)
                </label>
                <input
                  type="text"
                  value={featuresStr}
                  onChange={(e) => setFeaturesStr(e.target.value)}
                  placeholder="30-Year Chain Search, Adv. Verification Report, Digital Copies"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50"
                />
              </div>

              {/* Required Documents Array input */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Required Documents (comma-separated list)
                </label>
                <input
                  type="text"
                  value={requiredDocsStr}
                  onChange={(e) => setRequiredDocsStr(e.target.value)}
                  placeholder="Sale Deed, Previous Tax Receipt, Sellers Identity Card"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50"
                />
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
                  {submitting ? 'Saving changes...' : 'Save Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

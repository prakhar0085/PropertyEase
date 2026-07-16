import React, { useState, useEffect } from 'react';
import { 
  Plus, Edit2, Trash2, Check, X, Tag, FileText, 
  Eye, EyeOff, Search, Calendar, User, BookOpen
} from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';

const DEFAULT_IMAGE = '/images/blogs/default.jpg';

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Form Modal States
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form Fields
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('PropertyEase Advisory Desk');
  const [tagsStr, setTagsStr] = useState('');
  const [image, setImage] = useState(DEFAULT_IMAGE);
  const [isPublished, setIsPublished] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Fetch blogs from Backend REST API
  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const response = await api.get('/admin/blogs');
      if (response.data.success) {
        setBlogs(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching admin blogs:', error);
      toast.error('Failed to load blogs database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // Open Form for Creation
  const handleCreateOpen = () => {
    setEditingId(null);
    setTitle('');
    setContent('');
    setAuthor('PropertyEase Advisory Desk');
    setTagsStr('');
    setImage(DEFAULT_IMAGE);
    setIsPublished(false);
    setShowModal(true);
  };

  // Open Form for Editing
  const handleEditOpen = (bg) => {
    setEditingId(bg._id);
    setTitle(bg.title);
    setContent(bg.content);
    setAuthor(bg.author);
    setTagsStr(bg.tags.join(', '));
    setImage(bg.image || DEFAULT_IMAGE);
    setIsPublished(bg.isPublished);
    setShowModal(true);
  };

  // Handle Form Submit (Create / Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !content || !author) {
      toast.error('Please enter title, content, and author fields.');
      return;
    }

    setSubmitting(true);
    const tags = tagsStr.split(',').map(s => s.trim()).filter(Boolean);

    const payload = {
      title,
      content,
      author,
      tags,
      image,
      isPublished
    };

    try {
      if (editingId) {
        // Update Action
        const response = await api.patch(`/admin/blogs/${editingId}`, payload);
        if (response.data.success) {
          toast.success('Article updated successfully.');
          setShowModal(false);
          fetchBlogs();
        }
      } else {
        // Create Action
        const response = await api.post('/admin/blogs', payload);
        if (response.data.success) {
          toast.success('New article created successfully.');
          setShowModal(false);
          fetchBlogs();
        }
      }
    } catch (error) {
      console.error('Error saving blog article:', error);
      toast.error(error.response?.data?.message || 'Error saving article.');
    } finally {
      setSubmitting(false);
    }
  };

  // Toggle Publish Status on grid switch
  const handleTogglePublish = async (bg) => {
    try {
      const response = await api.patch(`/admin/blogs/${bg._id}`, {
        isPublished: !bg.isPublished
      });
      if (response.data.success) {
        toast.success(`Article ${!bg.isPublished ? 'published' : 'moved to drafts'} successfully.`);
        // Optimistic local state update
        setBlogs(prev => prev.map(b => b._id === bg._id ? { ...b, isPublished: !bg.isPublished } : b));
      }
    } catch (error) {
      toast.error('Failed to toggle publish status.');
    }
  };

  // Delete Action
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this article permanently? This action cannot be undone.')) {
      return;
    }

    try {
      const response = await api.delete(`/admin/blogs/${id}`);
      if (response.data.success) {
        toast.success('Article deleted from database.');
        setBlogs(prev => prev.filter(b => b._id !== id));
      }
    } catch (error) {
      console.error('Error deleting article:', error);
      toast.error('Failed to delete article.');
    }
  };

  // Local grid search filter
  const filteredBlogs = blogs.filter((bg) => {
    return bg.title.toLowerCase().includes(search.toLowerCase()) || 
           bg.author.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="space-y-8 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-brand-dark">Manage Insights</h1>
          <p className="text-brand-slate text-sm">Add, draft, publish, and delete real estate blog articles.</p>
        </div>
        <button
          onClick={handleCreateOpen}
          className="bg-brand-primary text-white text-xs font-semibold px-4 py-2.5 rounded-lg hover:bg-opacity-95 shadow transition flex items-center space-x-1 w-fit"
        >
          <Plus size={16} />
          <span>Write Article</span>
        </button>
      </div>

      {/* Search Filter Bar */}
      <div className="bg-white border border-slate-200/80 p-4 rounded-xl shadow-premium flex gap-4 justify-between items-center text-xs font-semibold text-brand-slate">
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            placeholder="Search article titles or authors..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: '2.25rem' }}
            className="w-full pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-primary bg-slate-50 text-brand-dark"
          />
        </div>
      </div>

      {/* Blogs Table */}
      {loading ? (
        <div className="py-12 text-center text-xs text-brand-slate">Loading articles catalog...</div>
      ) : filteredBlogs.length === 0 ? (
        <div className="bg-white border border-slate-200/80 p-12 rounded-xl text-center shadow-premium">
          <p className="text-brand-slate text-xs">No articles found in database.</p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-premium overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-400 font-bold border-b border-slate-200">
                  <th className="p-4 font-bold">Article Title</th>
                  <th className="p-4 font-bold">Author</th>
                  <th className="p-4 font-bold">Tags</th>
                  <th className="p-4 font-bold text-center">Status</th>
                  <th className="p-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredBlogs.map((bg) => (
                  <tr key={bg._id} className="hover:bg-slate-50/50 transition">
                    <td className="p-4">
                      <div className="font-extrabold text-brand-dark">{bg.title}</div>
                      <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider flex items-center space-x-1 mt-0.5">
                        <Calendar size={10} className="mr-0.5" />
                        <span>{new Date(bg.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                    </td>
                    <td className="p-4 font-semibold text-brand-slate">
                      <span className="flex items-center">
                        <User size={12} className="mr-1 text-slate-400" />
                        {bg.author}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1 max-w-44">
                        {bg.tags.slice(0, 2).map((tag) => (
                          <span key={tag} className="text-[8px] font-bold text-brand-primary bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100 uppercase">
                            {tag}
                          </span>
                        ))}
                        {bg.tags.length > 2 && (
                          <span className="text-[8px] font-bold text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded border border-slate-150">
                            +{bg.tags.length - 2}
                          </span>
                        )}
                      </div>
                    </td>
                    {/* Status switch */}
                    <td className="p-4 text-center">
                      <button
                        onClick={() => handleTogglePublish(bg)}
                        className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full border text-[9px] font-bold transition focus:outline-none ${
                          bg.isPublished 
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700' 
                            : 'bg-slate-50 border-slate-200 text-slate-500'
                        }`}
                      >
                        {bg.isPublished ? <Eye size={10} /> : <EyeOff size={10} />}
                        <span>{bg.isPublished ? 'Published' : 'Draft'}</span>
                      </button>
                    </td>
                    {/* CRUD Actions */}
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleEditOpen(bg)}
                        className="p-2 border border-slate-200 hover:bg-slate-100 rounded text-brand-slate hover:text-brand-dark transition inline-block focus:outline-none"
                      >
                        <Edit2 size={12} />
                      </button>
                      <button
                        onClick={() => handleDelete(bg._id)}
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
          <div className="bg-white border border-slate-100 rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8 space-y-6 text-left relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-600 focus:outline-none"
            >
              <X size={20} />
            </button>

            <h3 className="font-extrabold text-xl text-brand-dark">
              {editingId ? 'Edit Article Details' : 'Write New Insight Article'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Title */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Article Title *</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Vetting Plots: A Vetting Guide"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50"
                  />
                </div>
                {/* Author */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Author *</label>
                  <input
                    type="text"
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="PropertyEase Advisory Desk"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50"
                  />
                </div>
              </div>

              {/* Excerpt/Image */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Image Path */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Image Asset Path / URL</label>
                  <input
                    type="text"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="/images/blogs/default.jpg"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50"
                  />
                </div>
                {/* Publish Switch */}
                <div className="flex items-center pt-6">
                  <label className="flex items-center space-x-2 cursor-pointer font-semibold text-xs text-brand-dark select-none">
                    <input
                      type="checkbox"
                      checked={isPublished}
                      onChange={(e) => setIsPublished(e.target.checked)}
                      className="rounded border-slate-300 focus:ring-brand-primary text-brand-primary h-4 w-4"
                    />
                    <span>Publish Immediately (Visible to Visitors)</span>
                  </label>
                </div>
              </div>

              {/* Tags Comma Separated */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Tags (comma-separated list)
                </label>
                <input
                  type="text"
                  value={tagsStr}
                  onChange={(e) => setTagsStr(e.target.value)}
                  placeholder="e.g. Legal Vetting, Market Updates, NRI Guides"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50"
                />
              </div>

              {/* Rich Content (HTML text field) */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Article Body (Supports HTML tags) *</label>
                <textarea
                  rows="10"
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="<p>Write your article here. You can use standard HTML markup tags like <strong>, <p>, <h3> to format text.</p>"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-brand-primary focus:outline-none bg-slate-50 font-mono"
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
                  {submitting ? 'Saving changes...' : 'Save Article'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

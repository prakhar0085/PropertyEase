import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Calendar, User, ArrowLeft, Tag, Clock, Share2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function BlogDetailsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  // States
  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Blog Details
  useEffect(() => {
    const fetchBlogDetails = async () => {
      setLoading(true);
      try {
        const response = await api.get(`/blogs/${slug}`);
        if (response.data.success) {
          const blogData = response.data.data;
          setBlog(blogData);

          // Fetch recent articles excluding current
          const relatedRes = await api.get('/blogs?limit=4');
          if (relatedRes.data.success) {
            setRelatedBlogs(
              relatedRes.data.data.filter((b) => b._id !== blogData._id).slice(0, 3)
            );
          }
        }
      } catch (error) {
        console.error('Error loading blog details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogDetails();
  }, [slug]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Article link copied to clipboard!');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-light">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-brand-primary border-r-transparent"></div>
          <span className="text-sm font-semibold text-brand-slate">Loading article content...</span>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="max-w-md mx-auto text-center py-16 space-y-6">
        <h2 className="text-2xl font-bold text-brand-dark">Article Not Found</h2>
        <p className="text-brand-slate text-sm">
          We couldn't retrieve details for this insights article. It may have been archived.
        </p>
        <button 
          onClick={() => navigate('/blogs')}
          className="bg-brand-primary text-white font-semibold px-6 py-2 rounded-lg text-sm"
        >
          Back to Blogs
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-12 max-w-4xl mx-auto text-left">
      {/* Back button */}
      <button 
        onClick={() => navigate('/blogs')}
        className="flex items-center space-x-1 text-xs font-semibold text-brand-primary hover:text-brand-secondary transition uppercase tracking-wider"
      >
        <ArrowLeft size={16} />
        <span>Back to Insights list</span>
      </button>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Article Body */}
        <div className="lg:col-span-8 space-y-8">
          {/* Header Metadata */}
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {blog.tags.map((tag) => (
                <span 
                  key={tag}
                  className="text-[9px] font-bold uppercase tracking-wider text-brand-primary bg-blue-50 px-2.5 py-1 rounded border border-blue-100"
                >
                  {tag}
                </span>
              ))}
            </div>
            
            <h1 className="text-3xl md:text-4xl font-extrabold text-brand-dark leading-tight">
              {blog.title}
            </h1>

            <div className="flex items-center space-x-6 text-xs text-brand-slate font-medium pt-2 border-t border-slate-100">
              <div className="flex items-center">
                <User size={14} className="mr-1.5 text-slate-400" />
                <span>{blog.author}</span>
              </div>
              <div className="flex items-center">
                <Calendar size={14} className="mr-1.5 text-slate-400" />
                <span>{new Date(blog.createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>
              <button 
                onClick={handleShare}
                className="flex items-center text-brand-primary hover:text-brand-secondary focus:outline-none"
              >
                <Share2 size={14} className="mr-1.5" />
                <span>Share</span>
              </button>
            </div>
          </div>

          {/* Visual Banner Block */}
          <div className="w-full h-64 md:h-80 bg-gradient-to-tr from-brand-primary/25 to-brand-secondary/15 rounded-3xl border border-slate-200/60 p-8 flex flex-col justify-between shadow-premium relative overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-25"></div>
            <div className="relative z-10 flex justify-between items-start">
              <span className="text-[10px] bg-slate-900/90 text-white font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Expert Insight
              </span>
            </div>
            <div className="relative z-10 text-brand-dark font-extrabold text-lg max-w-md">
              "Understanding municipal records is the first line of defense for Indian property buyers."
            </div>
          </div>

          {/* Rich Content Area */}
          <div 
            className="prose prose-slate max-w-none text-brand-slate text-sm md:text-base leading-relaxed space-y-6"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />
        </div>

        {/* Sidebar - Related & CTAs */}
        <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
          {/* Related Articles Card */}
          {relatedBlogs.length > 0 && (
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-premium space-y-6">
              <h3 className="font-extrabold text-sm text-brand-dark pb-3 border-b border-slate-50">
                Recent Articles
              </h3>
              
              <div className="space-y-4">
                {relatedBlogs.map((rel) => (
                  <div key={rel._id} className="space-y-1 text-left">
                    <span className="text-[9px] font-bold text-slate-400 uppercase">
                      {new Date(rel.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </span>
                    <h4 className="font-bold text-xs text-brand-dark hover:text-brand-primary transition leading-snug line-clamp-2">
                      <Link to={`/blogs/${rel.slug}`}>{rel.title}</Link>
                    </h4>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CTA Banner */}
          <div className="bg-brand-dark text-white rounded-2xl p-6 shadow-premium space-y-4 text-center">
            <h4 className="font-bold text-sm text-white">Need Documentation Help?</h4>
            <p className="text-slate-400 text-xs leading-relaxed">
              Have our legal advocates audit municipal records or draft purchase deeds securely.
            </p>
            <button
              onClick={() => navigate('/services')}
              className="w-full bg-brand-primary hover:bg-opacity-95 text-white font-bold text-xs py-2.5 rounded-lg transition"
            >
              Browse Services
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

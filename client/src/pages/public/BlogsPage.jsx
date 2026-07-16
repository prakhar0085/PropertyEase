import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, Calendar, User, ChevronLeft, ChevronRight, Tag } from 'lucide-react';
import api from '../../services/api';

const BLOG_TAGS = ['All', 'Legal Vetting', 'Registration Tips', 'Tax Advisor', 'Property Guides', 'Market Updates'];

export default function BlogsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // Extract query filters from URL parameters
  const initialTag = searchParams.get('tag') || 'All';
  const initialSearch = searchParams.get('search') || '';
  const initialPage = parseInt(searchParams.get('page'), 10) || 1;

  // Local States
  const [blogs, setBlogs] = useState([]);
  const [tag, setTag] = useState(initialTag);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch);
  const [page, setPage] = useState(initialPage);
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1, totalItems: 0 });
  const [loading, setLoading] = useState(true);

  // Debouncing search updates (350ms delay)
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setPage(1); // Reset page on new search
    }, 350);

    return () => clearTimeout(delayDebounce);
  }, [searchTerm]);

  // Sync state filters into browser URL parameters
  useEffect(() => {
    const params = {};
    if (tag !== 'All') params.tag = tag;
    if (debouncedSearch) params.search = debouncedSearch;
    if (page > 1) params.page = page;

    setSearchParams(params);
  }, [tag, debouncedSearch, page, setSearchParams]);

  // Fetch blogs from Backend REST API
  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        let url = `/blogs?page=${page}&limit=6`;
        if (tag !== 'All') {
          url += `&tag=${encodeURIComponent(tag)}`;
        }
        if (debouncedSearch) {
          url += `&search=${encodeURIComponent(debouncedSearch)}`;
        }

        const response = await api.get(url);
        if (response.data.success) {
          setBlogs(response.data.data);
          setPagination(response.data.pagination);
        }
      } catch (error) {
        console.error('Error fetching blogs catalog:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, [tag, debouncedSearch, page]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Helper to extract a short snippet from content body
  const getContentExcerpt = (htmlContent, length = 120) => {
    // Strip HTML elements simple regex
    const plainText = htmlContent.replace(/<[^>]*>/g, '');
    return plainText.length > length ? `${plainText.substring(0, length)}...` : plainText;
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Title Header */}
      <div className="text-left space-y-2">
        <h1 className="text-3xl font-extrabold text-brand-dark">Blogs & Insights</h1>
        <p className="text-brand-slate text-sm">
          Stay informed with real estate guides, tax updates, and property documentation advice from legal experts.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-premium flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Pill-Shaped Search */}
        <div className="relative w-full md:max-w-md flex items-center bg-white border border-brand-primary/20 hover:border-brand-primary/40 focus-within:border-brand-primary focus-within:ring-4 focus-within:ring-brand-primary/5 rounded-full p-1 transition-all shadow-sm">
          <input
            type="text"
            placeholder="Search article titles or content..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ background: 'transparent', border: 'none', boxShadow: 'none', outline: 'none', paddingLeft: '1.25rem', paddingRight: '1rem' }}
            className="w-full bg-transparent border-none text-brand-dark placeholder-slate-400 focus:outline-none text-sm"
          />
          <button
            type="button"
            className="bg-brand-primary text-white w-9 h-9 rounded-full flex items-center justify-center hover:bg-opacity-95 transition active:scale-95 shrink-0"
          >
            <Search size={16} />
          </button>
        </div>

        <div className="flex overflow-x-auto gap-2 max-w-full pb-1 scrollbar-none">
          {BLOG_TAGS.map((tagLabel) => (
            <button
              key={tagLabel}
              onClick={() => {
                setTag(tagLabel);
                setPage(1);
              }}
              className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition whitespace-nowrap ${
                tag === tagLabel
                  ? 'bg-brand-primary border-brand-primary text-white shadow-sm'
                  : 'bg-white border-slate-200 hover:border-slate-300 text-brand-slate'
              }`}
            >
              {tagLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Blogs Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white border border-slate-100 rounded-xl p-6 h-96 space-y-4 animate-pulse">
              <div className="bg-slate-200 h-44 rounded-lg"></div>
              <div className="bg-slate-200 h-6 w-3/4 rounded"></div>
              <div className="bg-slate-200 h-4 w-1/2 rounded"></div>
            </div>
          ))}
        </div>
      ) : blogs.length === 0 ? (
        <div className="bg-white border border-slate-100 rounded-2xl p-16 text-center shadow-premium max-w-lg mx-auto space-y-2">
          <h3 className="text-lg font-bold text-brand-dark">No Articles Found</h3>
          <p className="text-brand-slate text-xs leading-relaxed">
            We couldn't find any articles matching your search criteria.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <div
              key={blog._id}
              className="bg-white border border-slate-100 hover:border-slate-200 rounded-2xl overflow-hidden shadow-premium hover:shadow-premium-hover transition flex flex-col justify-between text-left"
            >
              <div>
                {/* Visual Block (Default image placeholder) */}
                <div className="w-full h-44 bg-gradient-to-tr from-brand-primary/25 to-brand-secondary/15 relative overflow-hidden p-6 flex flex-col justify-between">
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-20"></div>
                  
                  <span className="text-[9px] font-bold text-slate-900 bg-white/95 px-2 py-0.5 rounded border border-slate-100 w-fit flex items-center space-x-1">
                    <Tag size={10} className="text-brand-primary" />
                    <span>{blog.tags[0] || 'Real Estate'}</span>
                  </span>
                  
                  <span className="text-[10px] font-bold text-white bg-slate-900/90 px-3 py-1 rounded w-fit uppercase tracking-wider">
                    Property Guide
                  </span>
                </div>

                {/* Content info */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center space-x-4 text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                    <span className="flex items-center">
                      <User size={12} className="mr-1 text-slate-300" />
                      {blog.author}
                    </span>
                    <span className="flex items-center">
                      <Calendar size={12} className="mr-1 text-slate-300" />
                      {new Date(blog.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                  
                  <h3 className="font-extrabold text-base text-brand-dark line-clamp-2 hover:text-brand-primary transition">
                    <button onClick={() => navigate(`/blogs/${blog.slug}`)} className="text-left focus:outline-none">
                      {blog.title}
                    </button>
                  </h3>
                  
                  <p className="text-brand-slate text-xs leading-relaxed line-clamp-3">
                    {getContentExcerpt(blog.content)}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="px-6 pb-6 pt-2 border-t border-slate-50 flex items-center justify-between">
                <button
                  onClick={() => navigate(`/blogs/${blog.slug}`)}
                  className="text-xs font-bold text-brand-primary hover:text-brand-secondary transition"
                >
                  Read Article →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      {!loading && pagination.totalPages > 1 && (
        <div className="flex items-center justify-center space-x-4 pt-8">
          <button
            onClick={() => handlePageChange(page - 1)}
            disabled={page === 1}
            className="flex items-center space-x-1 border border-slate-200 bg-white hover:bg-slate-50 text-brand-dark px-3 py-2 rounded-lg text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            <ChevronLeft size={16} />
            <span>Prev</span>
          </button>
          
          <div className="flex space-x-1.5 text-xs font-bold text-brand-slate">
            {[...Array(pagination.totalPages)].map((_, index) => {
              const pNum = index + 1;
              return (
                <button
                  key={pNum}
                  onClick={() => handlePageChange(pNum)}
                  className={`w-9 h-9 rounded-lg border transition ${
                    page === pNum
                      ? 'bg-brand-primary border-brand-primary text-white shadow-sm font-extrabold'
                      : 'bg-white border-slate-200 hover:bg-slate-50 text-brand-dark'
                  }`}
                >
                  {pNum}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => handlePageChange(page + 1)}
            disabled={page === pagination.totalPages}
            className="flex items-center space-x-1 border border-slate-200 bg-white hover:bg-slate-50 text-brand-dark px-3 py-2 rounded-lg text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            <span>Next</span>
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

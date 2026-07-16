import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, Clock, ChevronLeft, ChevronRight, SlidersHorizontal, Info, FileText, Fingerprint, Scale, DollarSign, Shield, FileCheck, ArrowRight } from 'lucide-react';
import api from '../../services/api';

const CATEGORIES = [
  'All Categories',
  'Property Documentation',
  'Registration Services',
  'Legal Services',
  'Tax Services',
  'Verification Services'
];

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' }
];

const getServiceIcon = (category, size = 24) => {
  switch (category) {
    case 'Property Documentation':
      return <FileText size={size} />;
    case 'Registration Services':
      return <Fingerprint size={size} />;
    case 'Legal Services':
      return <Scale size={size} />;
    case 'Tax Services':
      return <DollarSign size={size} />;
    case 'Verification Services':
      return <Shield size={size} />;
    default:
      return <FileCheck size={size} />;
  }
};

export default function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // Extract initial values from URL search parameters
  const initialCategory = searchParams.get('category') || 'All Categories';
  const initialSearch = searchParams.get('search') || '';
  const initialSort = searchParams.get('sort') || 'newest';
  const initialPage = parseInt(searchParams.get('page'), 10) || 1;

  // Local States
  const [services, setServices] = useState([]);
  const [category, setCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState(initialSearch); // For immediate input display
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch); // Trigger API fetch
  const [sort, setSort] = useState(initialSort);
  const [page, setPage] = useState(initialPage);
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1, totalItems: 0 });
  const [loading, setLoading] = useState(true);

  // Debouncing search query logic (350ms delay)
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setPage(1); // Reset to first page on new search
    }, 350);

    return () => clearTimeout(delayDebounce);
  }, [searchTerm]);

  // Sync state filters into browser URL parameters
  useEffect(() => {
    const params = {};
    if (category !== 'All Categories') params.category = category;
    if (debouncedSearch) params.search = debouncedSearch;
    if (sort !== 'newest') params.sort = sort;
    if (page > 1) params.page = page;

    setSearchParams(params);
  }, [category, debouncedSearch, sort, page, setSearchParams]);

  // Fetch services from Backend REST API
  useEffect(() => {
    const fetchServices = async () => {
      setLoading(true);
      try {
        let url = `/services?page=${page}&limit=9&sort=${sort}`;
        if (category !== 'All Categories') {
          url += `&category=${encodeURIComponent(category)}`;
        }
        if (debouncedSearch) {
          url += `&search=${encodeURIComponent(debouncedSearch)}`;
        }

        const response = await api.get(url);
        if (response.data.success) {
          setServices(response.data.data);
          setPagination(response.data.pagination);
        }
      } catch (error) {
        console.error('Error fetching services catalog:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, [category, debouncedSearch, sort, page]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Page Title Header */}
      <div className="text-center space-y-2 max-w-2xl mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-black text-brand-dark tracking-tight leading-tight">Property Services Catalog</h1>
        <p className="text-brand-slate text-xs font-semibold">
          Browse and request professional legal, tax, registration, and title verification services online.
        </p>
      </div>

      {/* Centered Search Bar */}
      <div className="w-full max-w-2xl mx-auto pt-2 flex justify-center">
        <div className="relative w-full flex items-center bg-white border border-brand-primary/20 hover:border-brand-primary/45 focus-within:border-brand-primary focus-within:ring-4 focus-within:ring-brand-primary/5 rounded-full p-1.5 transition-all shadow-premium">
          <input
            type="text"
            placeholder="Search services..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ background: 'transparent', border: 'none', boxShadow: 'none', outline: 'none', paddingLeft: '1.5rem', paddingRight: '1rem' }}
            className="w-full bg-transparent border-none text-brand-dark placeholder-slate-400 focus:outline-none text-xs md:text-sm"
          />
          <button 
            type="button"
            className="bg-brand-primary text-white w-9 h-9 rounded-full flex items-center justify-center hover:bg-opacity-95 transition active:scale-95 shrink-0"
          >
            <Search size={16} />
          </button>
        </div>
      </div>

      {/* Category Tab Navigator - Centered capsule style */}
      <div className="flex justify-center w-full my-6">
        <div className="inline-flex flex-wrap md:flex-nowrap items-center bg-slate-200/60 p-1 rounded-full border border-slate-300/45 shadow-sm max-w-full overflow-x-auto scrollbar-none">
          {CATEGORIES.map((catName) => {
            const isActive = category === catName;
            return (
              <button
                key={catName}
                type="button"
                onClick={() => {
                  setCategory(catName);
                  setPage(1);
                }}
                className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all duration-250 whitespace-nowrap ${
                  isActive
                    ? 'bg-white text-brand-dark shadow-sm'
                    : 'text-slate-600 hover:text-brand-dark hover:bg-white hover:shadow-sm'
                }`}
              >
                {catName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Services Grid Display */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white border border-slate-100 rounded-xl p-6 h-80 space-y-4 animate-pulse">
              <div className="bg-slate-200 h-36 rounded-lg"></div>
              <div className="bg-slate-200 h-6 w-3/4 rounded"></div>
              <div className="bg-slate-200 h-4 w-1/2 rounded"></div>
            </div>
          ))}
        </div>
      ) : services.length === 0 ? (
        /* Empty State */
        <div className="bg-white border border-slate-100 rounded-2xl p-16 text-center shadow-premium max-w-lg mx-auto space-y-4 flex flex-col items-center">
          <div className="bg-blue-50 text-brand-primary p-4 rounded-full w-fit">
            <Info size={32} />
          </div>
          <h3 className="text-lg font-bold text-brand-dark">No Services Found</h3>
          <p className="text-brand-slate text-xs leading-relaxed max-w-sm">
            We couldn't find any services matching your filters. Try clearing your search parameters or select a different category.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setCategory('All Categories');
            }}
            className="bg-brand-primary text-white text-xs font-semibold px-4 py-2 rounded-lg"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        /* Dynamic Catalog Grid */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div 
              key={service._id}
              className="group bg-white border border-brand-border rounded-2xl p-6 shadow-premium hover:shadow-xl hover:border-brand-primary/30 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 text-left"
            >
              <div>
                {/* Top row: Icon and pricing */}
                <div className="flex justify-between items-start w-full">
                  {/* Icon container */}
                  <div className="bg-[#f0f4ff] border border-brand-primary/10 text-brand-primary p-3.5 rounded-2xl shadow-sm w-14 h-14 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
                    {getServiceIcon(service.category, 26)}
                  </div>
                  
                  {/* Pricing stack */}
                  <div className="text-right">
                    <div className="flex items-baseline justify-end space-x-2">
                      {/* Custom slash strike-through exactly like the screenshot */}
                      <span className="relative text-xs text-zinc-400 font-bold select-none px-0.5">
                        ₹{service.originalPrice.toLocaleString()}
                        <span className="absolute left-0 right-0 top-1/2 h-[1.5px] bg-brand-primary rotate-[-15deg] pointer-events-none opacity-85" />
                      </span>
                      <span className="text-base font-black text-brand-dark">₹{service.discountedPrice.toLocaleString()}*</span>
                    </div>
                    <div className="inline-block bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-800 text-white text-[9px] font-black px-3 py-1 rounded-full text-center mt-1 select-none shadow-sm">
                      Get up to {Math.round((1 - service.discountedPrice / service.originalPrice) * 100)}% OFF
                    </div>
                  </div>
                </div>

                {/* Title and description */}
                <div className="mt-5 space-y-2">
                  <h3 className="font-black text-base text-brand-dark tracking-tight line-clamp-1 hover:text-brand-primary transition cursor-pointer" onClick={() => navigate(`/services/${service.slug}`)}>
                    {service.name}
                  </h3>
                  <p className="text-brand-slate text-[11px] leading-relaxed line-clamp-3 font-semibold">
                    {service.shortDescription}
                  </p>
                </div>
              </div>

              {/* Bottom row: CTA Action Link with micro-interactions */}
              <div className="pt-5 mt-4 border-t border-slate-100 flex justify-between items-center">
                <button
                  onClick={() => navigate(`/services/${service.slug}`)}
                  className="inline-flex items-center text-xs font-black text-indigo-700 hover:text-indigo-900 transition-colors"
                >
                  <span>Apply Now</span>
                  <ArrowRight size={14} className="ml-1 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <span className="text-[9px] font-bold text-slate-400 bg-slate-50 px-2.5 py-1 rounded border border-slate-100 uppercase tracking-wider flex items-center select-none shadow-sm">
                  <Clock size={10} className="mr-1 text-zinc-400" />
                  {service.estimatedProcessingTime}
                </span>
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

import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { 
  Clock, Shield, FileCheck, CheckCircle2, ChevronRight,
  Sparkles, FileText, HelpCircle, ArrowLeft, ArrowRight,
  User, Phone, Mail, MessageSquare, Send, Lock, BadgeCheck, Headphones
} from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function ServiceDetailsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const formRef = useRef(null);

  // States
  const [service, setService] = useState(null);
  const [relatedServices, setRelatedServices] = useState([]);
  const [loading, setLoading] = useState(true);

  // Request Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Fetch Service Details
  useEffect(() => {
    const fetchServiceDetails = async () => {
      setLoading(true);
      try {
        const response = await api.get(`/services/${slug}`);
        if (response.data.success) {
          const serviceData = response.data.data;
          setService(serviceData);
          
          // Fetch related services under the same category (excluding current)
          const relatedRes = await api.get(
            `/services?category=${encodeURIComponent(serviceData.category)}&limit=4`
          );
          if (relatedRes.data.success) {
            setRelatedServices(
              relatedRes.data.data.filter((s) => s._id !== serviceData._id).slice(0, 3)
            );
          }
        }
      } catch (error) {
        console.error('Error fetching service details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchServiceDetails();
  }, [slug]);

  // Scroll to form if URL contains hash
  useEffect(() => {
    if (location.hash === '#request-form' && formRef.current) {
      setTimeout(() => {
        formRef.current.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    }
  }, [location.hash, service]);

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      toast.error('Please fill in all required customer fields.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        service: service._id,
        name,
        email,
        phone,
        message
      };
      
      const response = await api.post('/service-requests', payload);
      if (response.data.success) {
        toast.success(response.data.message || 'Service request submitted successfully!');
        // Reset form
        setName('');
        setEmail('');
        setPhone('');
        setMessage('');
      }
    } catch (error) {
      console.error('Error submitting request:', error);
      toast.error(error.response?.data?.message || 'Submission failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-light">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-brand-primary border-r-transparent"></div>
          <span className="text-sm font-semibold text-brand-slate">Loading service configurations...</span>
        </div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="max-w-md mx-auto text-center py-16 space-y-6">
        <h2 className="text-2xl font-bold text-brand-dark">Service Not Found</h2>
        <p className="text-brand-slate text-sm">
          We couldn't retrieve details for this property service. It may have been de-activated.
        </p>
        <button 
          onClick={() => navigate('/services')}
          className="bg-brand-primary text-white font-semibold px-6 py-2 rounded-lg text-sm"
        >
          Back to Catalog
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-16 max-w-7xl mx-auto px-6 text-left pt-6 pb-16">
      {/* Back button */}
      <button 
        onClick={() => navigate('/services')}
        className="flex items-center space-x-1.5 text-xs font-bold text-brand-primary hover:text-brand-secondary transition uppercase tracking-wider select-none"
      >
        <ArrowLeft size={14} />
        <span>Back to Services Catalog</span>
      </button>

      {/* Main Details Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Columns - Info (6 columns wide) */}
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-brand-primary bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100 w-fit">
              {service.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-black text-brand-dark leading-tight tracking-tight">
              {service.name}
            </h1>
            <p className="text-brand-slate text-sm leading-relaxed font-semibold">
              {service.shortDescription}
            </p>
          </div>

          {/* Visual Banner Block */}
          <div className="w-full h-64 md:h-80 rounded-3xl border border-slate-200/60 overflow-hidden shadow-premium relative select-none">
            {service.image ? (
              <>
                <img 
                  src={service.image} 
                  alt={service.name} 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.classList.add('hidden');
                    const fallbackEl = document.getElementById('image-fallback-banner');
                    if (fallbackEl) fallbackEl.classList.remove('hidden');
                  }}
                />
                
                {/* Fallback Banner (Initially Hidden) */}
                <div id="image-fallback-banner" className="hidden absolute inset-0 bg-gradient-to-tr from-brand-primary/25 to-brand-secondary/15 p-8 flex flex-col justify-between">
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-25"></div>
                  <div className="relative z-10 flex justify-between items-start">
                    <div className="bg-white/85 p-3 rounded-2xl border border-slate-100 shadow-sm text-brand-primary">
                      <FileText size={28} />
                    </div>
                    <span className="text-[10px] bg-slate-900/90 text-white font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      {service.category}
                    </span>
                  </div>
                  <div className="relative z-10 space-y-2">
                    <span className="text-xs font-bold text-brand-secondary flex items-center space-x-1">
                      <Sparkles size={14} className="animate-spin-slow" />
                      <span>Verified Documentation Standards</span>
                    </span>
                    <p className="text-slate-500 text-xs">
                      Handled by state registered conveyance advocates and real estate specialists.
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/25 to-brand-secondary/15 p-8 flex flex-col justify-between">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-25"></div>
                <div className="relative z-10 flex justify-between items-start">
                  <div className="bg-white/85 p-3 rounded-2xl border border-slate-100 shadow-sm text-[#09128c]">
                    <FileText size={28} />
                  </div>
                  <span className="text-[10px] bg-slate-900/90 text-white font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {service.category}
                  </span>
                </div>
                <div className="relative z-10 space-y-2">
                  <span className="text-xs font-bold text-brand-secondary flex items-center space-x-1">
                    <Sparkles size={14} className="animate-spin-slow" />
                    <span>Verified Documentation Standards</span>
                  </span>
                  <p className="text-slate-500 text-xs">
                    Handled by state registered conveyance advocates and real estate specialists.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Full description */}
          <div className="space-y-4">
            <h3 className="font-extrabold text-lg text-brand-dark tracking-tight">About the Service</h3>
            <p className="text-brand-slate text-sm leading-relaxed whitespace-pre-line font-medium">
              {service.fullDescription}
            </p>
          </div>

          {/* Features and Required Documents */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            {/* Features */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4">
              <h4 className="font-bold text-sm text-brand-dark flex items-center space-x-2">
                <CheckCircle2 className="text-brand-primary shrink-0" size={18} />
                <span>Features & Inclusions</span>
              </h4>
              <ul className="space-y-3 text-xs text-brand-slate font-semibold">
                {service.features.map((feat, i) => (
                  <li key={i} className="flex items-start space-x-2.5">
                    <CheckCircle2 className="text-emerald-500 shrink-0 mt-0.5" size={13} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Required Documents */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4">
              <h4 className="font-bold text-sm text-brand-dark flex items-center space-x-2">
                <FileText className="text-brand-primary shrink-0" size={18} />
                <span>Required Documentation</span>
              </h4>
              <ul className="space-y-3 text-xs text-brand-slate font-semibold">
                {service.requiredDocuments.map((doc, i) => (
                  <li key={i} className="flex items-start space-x-2.5">
                    <FileCheck className="text-indigo-600 shrink-0 mt-0.5" size={13} />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right Columns - Sticky Request Form (6 columns wide) */}
        <div className="lg:col-span-6 space-y-8 lg:sticky lg:top-24">
          {/* Sticky Request Form Card */}
          <div
            ref={formRef}
            id="request-form"
            className="bg-white border border-slate-200/60 rounded-3xl p-8 md:p-10 shadow-premium space-y-6 text-left relative overflow-hidden"
          >
            <div className="space-y-1.5">
              <h3 className="font-extrabold text-xl text-brand-dark tracking-tight">Submit Service Request</h3>
              <p className="text-brand-slate text-xs font-semibold leading-relaxed">
                Enter your details and a registered conveyance advocate will reach out within 24 hours.
              </p>
            </div>

            <form onSubmit={handleRequestSubmit} className="space-y-5">
              {/* Name */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700">Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    borderBottom: '1px solid #cbd5e1',
                    borderRadius: '0px',
                    paddingLeft: '0px',
                    paddingRight: '0px',
                    paddingTop: '4px',
                    paddingBottom: '6px',
                    boxShadow: 'none'
                  }}
                  className="w-full text-sm text-slate-800 placeholder-slate-400 font-semibold focus:outline-none focus:border-[#09128c] focus:ring-0 transition-colors"
                />
              </div>

              {/* Email Address */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="customer@email.com"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    borderBottom: '1px solid #cbd5e1',
                    borderRadius: '0px',
                    paddingLeft: '0px',
                    paddingRight: '0px',
                    paddingTop: '4px',
                    paddingBottom: '6px',
                    boxShadow: 'none'
                  }}
                  className="w-full text-sm text-slate-800 placeholder-slate-400 font-semibold focus:outline-none focus:border-[#09128c] focus:ring-0 transition-colors"
                />
              </div>

              {/* Phone Number */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700">Phone no.</label>
                <div className="flex items-center space-x-2.5 border-b border-slate-300 hover:border-slate-400 focus-within:border-[#09128c] transition-colors pb-1.5 w-full">
                  <div className="flex items-center space-x-1 shrink-0 select-none">
                    {/* Indian flag drawn in CSS */}
                    <div className="w-5 h-3.5 flex flex-col justify-between overflow-hidden rounded-[1px] border border-slate-200">
                      <div className="h-[5px] bg-[#FF9933] w-full" />
                      <div className="h-[4px] bg-white w-full flex items-center justify-center">
                        <div className="w-0.5 h-0.5 rounded-full bg-[#000080]" />
                      </div>
                      <div className="h-[5px] bg-[#128807] w-full" />
                    </div>
                    <span className="text-[8px] text-slate-400 font-bold">▼</span>
                  </div>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your mobile number"
                    style={{
                      background: 'transparent',
                      border: 'none',
                      borderRadius: '0px',
                      paddingLeft: '0px',
                      paddingRight: '0px',
                      paddingTop: '0px',
                      paddingBottom: '0px',
                      boxShadow: 'none'
                    }}
                    className="w-full text-sm text-slate-800 placeholder-slate-400 font-semibold focus:outline-none focus:ring-0"
                  />
                </div>
              </div>

              {/* Message / Details */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700">Message or property coordinate details</label>
                <textarea
                  rows="2"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Detail your request terms, coordinates..."
                  style={{
                    background: 'transparent',
                    border: 'none',
                    borderBottom: '1px solid #cbd5e1',
                    borderRadius: '0px',
                    paddingLeft: '0px',
                    paddingRight: '0px',
                    paddingTop: '4px',
                    paddingBottom: '6px',
                    boxShadow: 'none'
                  }}
                  className="w-full text-sm text-slate-800 placeholder-slate-400 font-semibold focus:outline-none focus:border-[#09128c] focus:ring-0 transition-colors resize-none"
                />
              </div>

              {/* Consent Checkbox */}
              <div className="flex items-start space-x-2 pt-1 select-none">
                <input
                  type="checkbox"
                  id="sms-agree"
                  defaultChecked
                  className="mt-0.5 w-3.5 h-3.5 rounded border-slate-300 text-[#09128c] focus:ring-brand-primary"
                />
                <label htmlFor="sms-agree" className="text-[10px] text-slate-500 font-medium leading-normal cursor-pointer select-none">
                  I agree to receive messages from PropertyEase via SMS, RCS & WhatsApp
                </label>
              </div>

              {/* Submit Button */}
              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 bg-[#09128c] hover:bg-[#070e6e] text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-sm transition active:scale-[0.98] disabled:opacity-50"
                >
                  {submitting ? 'Processing...' : 'Submit Request'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* RELATED SERVICES */}
      {relatedServices.length > 0 && (
        <div className="space-y-8 pt-8 border-t border-slate-100">
          <div className="space-y-1">
            <h3 className="font-extrabold text-xl text-brand-dark tracking-tight">Related Services</h3>
            <p className="text-brand-slate text-xs font-semibold">Explore other solutions in the category '{service.category}'</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedServices.map((rel) => {
              const discountPercent = Math.round((1 - rel.discountedPrice / rel.originalPrice) * 100);
              return (
                <div 
                  key={rel._id}
                  className="group bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-brand-primary/30 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 text-left"
                >
                  <div>
                    {/* Top row: Icon and pricing */}
                    <div className="flex justify-between items-start w-full">
                      {/* Icon container */}
                      <div className="bg-[#f0f4ff] border border-brand-primary/10 text-brand-primary p-3.5 rounded-2xl shadow-sm w-14 h-14 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
                        <FileText size={26} />
                      </div>
                      
                      {/* Pricing stack */}
                      <div className="text-right">
                        <div className="flex items-baseline justify-end space-x-2">
                          <span className="relative text-xs text-zinc-400 font-bold select-none px-0.5">
                            ₹{rel.originalPrice.toLocaleString()}
                            <span className="absolute left-0 right-0 top-1/2 h-[1.5px] bg-[#09128c] rotate-[-15deg] pointer-events-none opacity-85" />
                          </span>
                          <span className="text-base font-black text-brand-dark">₹{rel.discountedPrice.toLocaleString()}*</span>
                        </div>
                        {discountPercent > 0 && (
                          <div className="inline-block bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-800 text-white text-[9px] font-black px-3 py-1 rounded-full text-center mt-1 select-none shadow-sm">
                            Get up to {discountPercent}% OFF
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Title and description */}
                    <div className="mt-5 space-y-2">
                      <h3 className="font-black text-base text-brand-dark tracking-tight line-clamp-1 hover:text-brand-primary transition cursor-pointer" onClick={() => navigate(`/services/${rel.slug}`)}>
                        {rel.name}
                      </h3>
                      <p className="text-brand-slate text-[11px] leading-relaxed line-clamp-3 font-semibold">
                        {rel.shortDescription}
                      </p>
                    </div>
                  </div>

                  {/* Bottom row: CTA Action Link with hover translation */}
                  <div className="pt-5 mt-4 border-t border-slate-100 flex justify-between items-center">
                    <button
                      onClick={() => navigate(`/services/${rel.slug}`)}
                      className="inline-flex items-center text-xs font-black text-indigo-700 hover:text-indigo-900 transition-colors"
                    >
                      <span>Apply Now</span>
                      <ArrowRight size={14} className="ml-1 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                    <span className="text-[9px] font-bold text-slate-400 bg-slate-50 px-2.5 py-1 rounded border border-slate-100 uppercase tracking-wider flex items-center select-none shadow-sm">
                      <Clock size={10} className="mr-1 text-zinc-400" />
                      {rel.estimatedProcessingTime}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Center Explore All Services button */}
          <div className="flex justify-center pt-4">
            <button
              onClick={() => navigate('/services')}
              className="inline-flex items-center space-x-1.5 border-2 border-indigo-700 text-indigo-700 hover:bg-indigo-50 font-black text-xs px-6 py-3 rounded-xl transition shadow-sm"
            >
              <span>Explore all</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Shield, DollarSign, Clock, FileCheck, PhoneCall, Award, 
  ArrowRight, FileText, BadgeCheck, Scale, Percent, CheckCircle,
  HelpCircle, ChevronDown, Star, ChevronLeft, ChevronRight,
  Fingerprint, Sparkles, Building, Landmark, Compass, Briefcase, X,
  ClipboardList, Edit2
} from 'lucide-react';
import api from '../../services/api';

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

const getTestimonialAvatar = (name) => {
  const avatars = {
    'Vikram Sethi': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120',
    'Sneha Patel': 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120',
    'Dr. Rohan Deshmukh': 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120',
    'Rajesh K. Iyer': 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120',
    'Ayesha Mehra': 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120',
    'George Abraham': 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120',
  };
  return avatars[name] || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=f0f6ff&color=4f46e5&bold=true`;
};

// Custom Hook to animate counting up values smoothly on mount
const useCountUp = (targetVal, duration = 1600) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = targetVal;
    if (start === end) return;

    const totalMiliseconds = duration;
    const frameRate = 1000 / 60; // 60 FPS
    const totalFrames = Math.round(totalMiliseconds / frameRate);
    let frame = 0;

    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const easeValue = progress * (2 - progress); // Ease-out quad curve
      const currentCount = Math.round(easeValue * end);

      setCount(currentCount);

      if (frame >= totalFrames) {
        setCount(end);
        clearInterval(timer);
      }
    }, frameRate);

    return () => clearInterval(timer);
  }, [targetVal, duration]);

};

// Step-by-step sequential animation of the Property Documentation hero illustration.
const AnimatedHeroIllustration = () => {
  return (
    <div className="lg:col-span-5 relative w-full h-[360px] md:h-[400px] flex items-center justify-center select-none">
      {/* Dot Grid Top-Right */}
      <div className="absolute top-2 right-2 w-20 h-20 bg-[radial-gradient(#cbd5e1_1.5px,transparent_1.5px)] [background-size:12px_12px] opacity-60 pointer-events-none" />
      {/* Dot Grid Bottom-Left */}
      <div className="absolute bottom-2 left-2 w-20 h-20 bg-[radial-gradient(#cbd5e1_1.5px,transparent_1.5px)] [background-size:12px_12px] opacity-60 pointer-events-none" />

      {/* Back Paper Sheet (rotated behind) */}
      <motion.div 
        initial={{ opacity: 0, y: 15, rotate: 2 }}
        animate={{ opacity: 1, y: -8, rotate: 4 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute bg-white/95 rounded-2xl border border-slate-200/60 w-[72%] h-[80%] shadow-md z-0 translate-x-6 -translate-y-2 p-5 text-left flex flex-col justify-start space-y-4"
      >
        <div className="flex flex-col items-center border-b border-slate-100 pb-3">
          <div className="w-6 h-8 bg-zinc-100 border border-zinc-200 rounded flex flex-col items-center justify-between p-0.5 opacity-60">
            <div className="w-1.5 h-1.5 bg-zinc-400 rounded-full" />
            <div className="w-3.5 h-3 bg-zinc-300 rounded-sm" />
          </div>
          <div className="h-1 bg-zinc-100 rounded-full w-20 mt-2" />
        </div>
        <div className="space-y-2">
          <div className="h-1.5 bg-slate-100 rounded-full w-full" />
          <div className="h-1.5 bg-slate-100 rounded-full w-5/6" />
          <div className="h-1.5 bg-slate-100 rounded-full w-4/5" />
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ 
          opacity: 1, 
          y: [20, 0, 0, 2, -2, 2, -2, 0],
          scale: [0.98, 1, 1, 0.98, 1.01, 0.99, 1.01, 1] 
        }}
        transition={{ 
          opacity: { duration: 0.6, ease: "easeOut" },
          y: {
            duration: 3.8, 
            times: [0, 0.15, 0.81, 0.82, 0.84, 0.86, 0.88, 1],
            ease: "easeOut" 
          },
          scale: {
            duration: 3.8, 
            times: [0, 0.15, 0.81, 0.82, 0.84, 0.86, 0.88, 1],
            ease: "easeOut" 
          }
        }}
        className="absolute bg-[#e8ecf5] rounded-[24px] border border-slate-200/80 w-[72%] h-[80%] shadow-lg z-10 p-5 pt-8 text-left flex flex-col justify-start relative"
      >
        {/* Metal Clip */}
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-20 h-7 bg-gradient-to-b from-[#5c60a4] to-[#454880] rounded-t-lg rounded-b-md shadow-md z-20 flex items-center justify-center border-b border-[#30335e]">
          <div className="w-10 h-3 border-2 border-[#454880] rounded-full bg-[#7075b9]" />
        </div>

        {/* White Document Sheet */}
        <div className="bg-white rounded-xl p-4 shadow-sm w-full h-full space-y-4 flex flex-col justify-start relative overflow-visible">
          <h4 className="font-extrabold text-slate-800 text-[10px] uppercase tracking-wider">Property Documentation</h4>
          <div className="space-y-3.5">
            {[
              { label: 'Legal Verification', delay: 0.7 },
              { label: 'Document Review', delay: 1.5 },
              { label: 'Secure Processing', delay: 2.3 },
            ].map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center space-x-2">
                  {/* Circular Check Icon scaling from 0 to 1 */}
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: item.delay + 0.2, type: "spring", stiffness: 200, damping: 15 }}
                    className="w-4 h-4 rounded-full bg-[#3d52d5] text-white flex items-center justify-center shrink-0 shadow-sm"
                  >
                    <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </motion.div>

                  {/* Text sliding and fading in */}
                  <motion.span 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: item.delay, duration: 0.3 }}
                    className="text-[10.5px] text-slate-800 font-extrabold"
                  >
                    {item.label}
                  </motion.span>
                </div>

                {/* Progress line filling from left to right */}
                <div className="h-1.5 bg-slate-100 rounded-full w-24 ml-6 overflow-hidden">
                  <motion.div 
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ delay: item.delay + 0.3, duration: 0.4, ease: "easeInOut" }}
                    className="h-full bg-[#3d52d5]/20 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SVG Stamp Seal Ink Mark */}
        <motion.div
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 0.9, scale: 1.0 }}
          transition={{ 
            delay: 3.12, 
            duration: 0.08,
            ease: "easeOut"
          }}
          className="absolute bottom-9 right-9 w-24 h-24 pointer-events-none select-none z-20 origin-center"
          style={{ rotate: -12 }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              {/* Grunge filter for realistic stamp ink texture */}
              <filter id="stamp-ink-grunge">
                <feTurbulence type="fractalNoise" baseFrequency="0.15" numOctaves="3" result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.5" xChannelSelector="R" yChannelSelector="G" result="displaced" />
                <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="highContrast" />
                <feComposite operator="in" in="displaced" in2="highContrast" />
              </filter>
            </defs>
            
            <g filter="url(#stamp-ink-grunge)" stroke="#3d52d5" fill="#3d52d5" opacity="0.85">
              {/* Outer thick circle */}
              <circle cx="50" cy="50" r="45" fill="none" strokeWidth="2.5" />
              {/* Inner thin circle */}
              <circle cx="50" cy="50" r="39" fill="none" strokeWidth="1" />
              
              {/* Paths for text */}
              <path id="ink-top-path" d="M 18,50 A 32,32 0 0,1 82,50" fill="none" stroke="none" />
              <path id="ink-bottom-path" d="M 18,50 A 32,32 0 0,0 82,50" fill="none" stroke="none" />
              
              {/* Top curved text */}
              <text fontSize="6.2" fontWeight="800" letterSpacing="0.6">
                <textPath href="#ink-top-path" startOffset="50%" textAnchor="middle">
                  PROPERTY DOCUMENT
                </textPath>
              </text>
              
              {/* Bottom curved text */}
              <text fontSize="7.5" fontWeight="900" letterSpacing="1.2">
                <textPath href="#ink-bottom-path" startOffset="50%" textAnchor="middle">
                  APPROVED
                </textPath>
              </text>
              
              {/* Parallel lines for VERIFIED */}
              <line x1="15" y1="42" x2="85" y2="42" strokeWidth="1.5" />
              <line x1="15" y1="58" x2="85" y2="58" strokeWidth="1.5" />
              
              {/* Text: VERIFIED */}
              <text x="50" y="52.5" fontSize="10.5" fontWeight="900" textAnchor="middle" letterSpacing="1.5" stroke="none">
                VERIFIED
              </text>
              
              {/* Stars */}
              <g>
                {/* Top middle star */}
                <polygon points="50,28 51.5,31 54.5,31 52,33 53,36 50,34.5 47,36 48,33 45.5,31 48.5,31" />
                {/* Top left star */}
                <polygon points="36,31 37.5,34 40.5,34 38,36 39,39 36,37.5 33,39 34,36 31.5,34 34.5,34" />
                {/* Top right star */}
                <polygon points="64,31 65.5,34 68.5,34 66,36 67,39 64,37.5 61,39 62,36 59.5,34 62.5,34" />
                
                {/* Bottom middle star */}
                <polygon points="50,72 51.5,69 54.5,69 52,67 53,64 50,65.5 47,64 48,67 45.5,69 48.5,69" />
                {/* Bottom left star */}
                <polygon points="36,69 37.5,66 40.5,66 38,64 39,61 36,62.5 33,61 34,64 31.5,66 34.5,66" />
                {/* Bottom right star */}
                <polygon points="64,69 65.5,66 68.5,66 66,64 67,61 64,62.5 61,61 62,64 59.5,66 62.5,66" />
              </g>
            </g>
          </svg>
        </motion.div>

        {/* Physical Stamp Device (Handle) descending and pressing down */}
        <motion.div
          initial={{ 
            opacity: 0, 
            x: 120, 
            y: -180, 
            scale: 1.5,
            rotate: 20
          }}
          animate={{ 
            opacity: [0, 1, 1, 1, 0],
            x: [120, 8, 8, 8, 140],
            y: [-180, -32, -32, -36, -220],
            scale: [1.5, 1, 0.94, 1.05, 1.4],
            rotate: [20, -12, -12, -10, 30]
          }}
          transition={{
            duration: 1.6,
            times: [0, 0.2, 0.35, 0.5, 1],
            delay: 2.8,
            ease: "easeInOut"
          }}
          className="absolute bottom-9 right-9 w-24 h-24 pointer-events-none select-none z-30"
        >
          <svg width="80" height="100" viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-lg">
            <defs>
              <linearGradient id="stamp-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#818cf8" />
                <stop offset="50%" stopColor="#4f46e5" />
                <stop offset="100%" stopColor="#312e81" />
              </linearGradient>
              <linearGradient id="stamp-grad-dark" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4f46e5" />
                <stop offset="100%" stopColor="#1e1b4b" />
              </linearGradient>
            </defs>
            <g>
              {/* Knob Handle */}
              <circle cx="40" cy="22" r="16" fill="url(#stamp-grad)" />
              {/* Reflection */}
              <circle cx="35" cy="17" r="5" fill="white" opacity="0.15" />
              
              {/* Neck */}
              <path d="M 32,36 C 32,36 30,50 30,55 L 50,55 C 50,50 48,36 48,36 Z" fill="url(#stamp-grad-dark)" />
              
              {/* Shaft Rings */}
              <rect x="28" y="55" width="24" height="5" rx="2" fill="url(#stamp-grad)" />
              <rect x="24" y="60" width="32" height="6" rx="2.5" fill="url(#stamp-grad-dark)" />
              
              {/* Plate base */}
              <path d="M 12,66 C 12,66 10,78 10,80 L 70,80 C 70,78 68,66 68,66 Z" fill="url(#stamp-grad)" />
              <ellipse cx="40" cy="80" rx="30" ry="8" fill="url(#stamp-grad-dark)" />
              
              {/* Rubber base bottom */}
              <rect x="10" y="82" width="60" height="4" rx="1" fill="#1e1b4b" />
            </g>
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
};


export default function HomePage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [services, setServices] = useState([]);

  // Dynamic Hero Adjective Rotation
  const adjectives = ['Smartest', 'Fastest', 'Simplest', 'Trusted', 'Secure', 'Modern', 'Reliable', 'Effortless', 'Seamless', 'Smoothest', 'Easiest'];
  const [currentAdj, setCurrentAdj] = useState(adjectives[0]);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimate(false);
      setTimeout(() => {
        setCurrentAdj((prev) => {
          const currentIndex = adjectives.indexOf(prev);
          return adjectives[(currentIndex + 1) % adjectives.length];
        });
        setAnimate(true);
      }, 300);
    }, 2800);
    return () => clearInterval(interval);
  }, []);
  const [testimonials, setTestimonials] = useState([]);
  const [selectedSociety, setSelectedSociety] = useState(null);
  const [faqs, setFaqs] = useState([]);
  const [activeFaq, setActiveFaq] = useState(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [loading, setLoading] = useState(true);

  // How it Works Interactive States
  const [howItWorksStep, setHowItWorksStep] = useState(0);

  // Generate random base offsets on initial load (so numbers change on every refresh)
  const [targets, setTargets] = useState({ docs: 17000, props: 15500, customers: 15000 });

  useEffect(() => {
    const randomDocs = 17000 + Math.floor(Math.random() * 450) + 50; // 17,050 to 17,500
    const randomProps = 15500 + Math.floor(Math.random() * 350) + 50; // 15,550 to 15,900
    const randomCust = 15000 + Math.floor(Math.random() * 250) + 50;  // 15,050 to 15,300
    setTargets({ docs: randomDocs, props: randomProps, customers: randomCust });
  }, []);

  const docsCount = useCountUp(targets.docs);
  const propsCount = useCountUp(targets.props);
  const custCount = useCountUp(targets.customers);

  // Infinite marquee items config
  const row1Items = [
    { brand: 'Prestige', project: 'Falcon City', icon: <Building size={14} /> },
    { brand: 'Sattva', project: 'Salarpuria Greenage', icon: <Compass size={14} /> },
    { brand: 'Sobha', project: 'Neopolis', icon: <Landmark size={14} /> },
    { brand: 'Prestige', project: 'Elysian', icon: <Building size={14} /> },
    { brand: 'Brigade', project: 'Cornerstone Utopia', icon: <Scale size={14} /> },
    { brand: 'Prestige', project: 'Lakeside Habitat', icon: <Building size={14} /> },
  ];

  const row2Items = [
    { brand: 'Brigade', project: 'Metropolis', icon: <Scale size={14} /> },
    { brand: 'Sobha', project: 'City', icon: <Landmark size={14} /> },
    { brand: 'Prestige', project: 'Shantiniketan', icon: <Building size={14} /> },
    { brand: 'Sattva', project: 'Celesta', icon: <Compass size={14} /> },
    { brand: 'Godrej', project: 'Woodsman', icon: <Briefcase size={14} /> },
    { brand: 'Godrej', project: 'Nurture', icon: <Briefcase size={14} /> },
  ];



  // Fetch Homepage data from Backend APIs
  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [servicesRes, testimonialsRes, faqsRes] = await Promise.all([
          api.get('/services?sort=popular&limit=3'),
          api.get('/testimonials'),
          api.get('/faqs')
        ]);

        if (servicesRes.data.success) setServices(servicesRes.data.data);
        if (testimonialsRes.data.success) setTestimonials(testimonialsRes.data.data);
        if (faqsRes.data.success) setFaqs(faqsRes.data.data);
      } catch (error) {
        console.error('Error loading homepage data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/services?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const navigateToCategory = (catName) => {
    if (!catName) { navigate('/services'); return; }
    navigate(`/services?category=${encodeURIComponent(catName)}`);
  };

  const handleNextTestimonial = () => {
    if (testimonials.length > 0) {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }
  };

  const handlePrevTestimonial = () => {
    if (testimonials.length > 0) {
      setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    }
  };

  return (
    <div className="space-y-24">
      {/* 1. HERO SECTION (Split illustration layout matching screenshot) */}
      <section className="relative overflow-hidden bg-white border border-brand-border rounded-3xl p-8 md:py-16 md:px-12 lg:px-16 shadow-premium">
        {/* Clerk Grid Accents & Gradient Blobs */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f4f4f5_1px,transparent_1px),linear-gradient(to_bottom,#f4f4f5_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-80"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-brand-secondary/5 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column - Hero Content (7 columns wide) */}
          <div className="lg:col-span-7 space-y-6 text-left flex flex-col items-start">

             <h1 className="hero-typography text-4xl md:text-5xl lg:text-5.5xl text-brand-dark select-none text-left">
              The <span className={`transition-opacity duration-300 inline-block text-[#09128c] ${animate ? 'opacity-100' : 'opacity-0'}`}>{currentAdj}</span> Way to Get <br />
              Property Documentation Done
            </h1>

            <p className="hero-subtitle-typography text-brand-slate text-sm md:text-base max-w-xl font-semibold text-left">
              Simplify and expedite legal and statutory processes for your property.
            </p>

            {/* Rounded Search Bar */}
            <div className="w-full max-w-xl pt-2">
              <form 
                onSubmit={handleSearchSubmit}
                className="w-full flex items-center bg-white border border-slate-200/80 hover:border-slate-350 focus-within:border-brand-primary focus-within:ring-4 focus-within:ring-brand-primary/5 rounded-full p-1.5 transition-all shadow-premium"
              >
                <div className="flex items-center space-x-2.5 pl-4 flex-1">
                  <Search size={16} className="text-slate-400 shrink-0" />
                  <input
                    type="text"
                    placeholder="Search services like E-Khata, Khata Transfer..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ background: 'transparent', border: 'none', boxShadow: 'none', outline: 'none', paddingLeft: '0px', paddingRight: '0px' }}
                    className="w-full bg-transparent border-none text-brand-dark placeholder-slate-400 focus:outline-none text-xs md:text-sm font-semibold"
                  />
                </div>
                <button 
                  type="submit"
                  className="bg-[#09128c] text-white w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#070e6e] transition active:scale-95 shrink-0 shadow-sm"
                >
                  <Search size={14} />
                </button>
              </form>
            </div>

            {/* Quick Search Tag Pills */}
            <div className="flex flex-wrap items-center justify-start gap-2 pt-2 max-w-xl">
              {[
                { label: 'E-Khata', query: 'E-Khata', active: true },
                { label: 'Khata Transfer', query: 'Khata Transfer' },
                { label: 'BESCOM Name Change', query: 'BESCOM' },
                { label: 'Deed Drafting', query: 'Deed' },
                { label: 'Popular Services', query: 'popular', icon: '⭐' }
              ].map((tag) => (
                <button
                  key={tag.label}
                  type="button"
                  onClick={() => {
                    if (tag.query === 'popular') {
                      navigate('/services?sort=popular');
                    } else {
                      setSearchQuery(tag.label);
                      navigate(`/services?search=${encodeURIComponent(tag.query)}`);
                    }
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-150 flex items-center space-x-1.5 shadow-sm border ${
                    tag.active 
                      ? 'bg-blue-50 border-brand-primary/20 text-[#09128c]' 
                      : 'bg-white border-slate-200/80 hover:border-slate-350 text-slate-650'
                  }`}
                >
                  {tag.icon && <span>{tag.icon}</span>}
                  <span>{tag.label}</span>
                </button>
              ))}
            </div>

            {/* Action CTA Button */}
            <div className="pt-4">
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="inline-flex items-center space-x-2 bg-[#09128c] hover:bg-[#070e6e] text-white text-xs md:text-sm font-bold px-6 py-3.5 rounded-lg transition shadow-sm"
              >
                <span>Request a Service</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
          {/* Right Column - Clipboard Illustration with sequential timeline animations */}
          <AnimatedHeroIllustration />
        </div>
      </section>

      {/* 2. STATS & TRUSTED PARTNERS COMBINED SECTION */}
      <section className="relative z-20 -mt-10 bg-[#f0f6ff] border-y border-brand-border pb-10 pt-6 md:pb-14 md:pt-8 text-center animate-fade-in">

        
        {/* Stats Card Overlapping the Boundary */}
        <div className="max-w-4xl mx-auto px-4 md:px-6 relative -mt-16 md:-mt-24 mb-8 z-20">
          <div className="bg-white border border-brand-border rounded-2xl p-5 md:p-7 shadow-premium">
            <div className="grid grid-cols-3 gap-6 md:gap-8 divide-x divide-zinc-150 text-center">
              <div className="space-y-0.5 hover:scale-105 transition duration-150 cursor-default group">
                <h3 className="text-xl md:text-3xl font-black text-brand-dark tracking-tight group-hover:text-brand-primary transition">
                  {docsCount > 0 ? `${docsCount.toLocaleString()}+` : '0'}
                </h3>
                <p className="text-[9px] md:text-[10px] font-bold text-brand-slate uppercase tracking-wider">Documents Delivered</p>
              </div>
              <div className="space-y-0.5 hover:scale-105 transition duration-150 cursor-default group">
                <h3 className="text-xl md:text-3xl font-black text-brand-dark tracking-tight group-hover:text-brand-primary transition">
                  {propsCount > 0 ? `${propsCount.toLocaleString()}+` : '0'}
                </h3>
                <p className="text-[9px] md:text-[10px] font-bold text-brand-slate uppercase tracking-wider">Properties Serviced</p>
              </div>
              <div className="space-y-0.5 hover:scale-105 transition duration-150 cursor-default group">
                <h3 className="text-xl md:text-3xl font-black text-brand-dark tracking-tight group-hover:text-brand-primary transition">
                  {custCount > 0 ? `${custCount.toLocaleString()}+` : '0'}
                </h3>
                <p className="text-[9px] md:text-[10px] font-bold text-brand-slate uppercase tracking-wider">Trusted Customers</p>
              </div>
            </div>
          </div>
        </div>

        {/* Section Heading */}
        <h2 className="text-xl md:text-3xl font-black text-brand-dark tracking-tight text-center mb-10 mt-6 px-4">
          1,000+ Societies Across Bengaluru Trust PropertyEase
        </h2>

        {/* Double Marquee Rows with Fading Gradient Edges */}
        <div className="space-y-6 w-full relative">
          
          {/* Left Fading Edge */}
          <div className="absolute left-0 top-0 bottom-0 w-16 md:w-36 bg-gradient-to-r from-[#f0f6ff] to-transparent z-10 pointer-events-none"></div>
          
          {/* Right Fading Edge */}
          <div className="absolute right-0 top-0 bottom-0 w-16 md:w-36 bg-gradient-to-l from-[#f0f6ff] to-transparent z-10 pointer-events-none"></div>

          {/* Row 1 (Right to Left - Fast) */}
          <div className="w-full overflow-hidden relative flex hover-pause">
            <div className="flex space-x-16 shrink-0 animate-marquee-fast hover:[animation-play-state:paused]">
              {row1Items.map((item, idx) => (
                <div 
                  key={idx} 
                  onClick={() => setSelectedSociety({ brand: item.brand, project: item.project, id: `PE-${1000 + idx}` })}
                  className="flex items-center space-x-3.5 shrink-0 cursor-pointer hover:scale-105 group transition duration-150 select-none"
                >
                  <div className="text-zinc-400 group-hover:text-brand-primary transition duration-155 shrink-0">
                    {item.icon}
                  </div>
                  <div className="text-left leading-tight">
                    <span className="font-extrabold text-sm text-brand-dark group-hover:text-brand-primary transition duration-155 block">{item.brand}</span>
                    <span className="text-[10px] text-brand-slate font-semibold block mt-0.5">{item.project}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex space-x-16 shrink-0 animate-marquee-fast hover:[animation-play-state:paused]" aria-hidden="true">
              {row1Items.map((item, idx) => (
                <div 
                  key={`dup-${idx}`} 
                  onClick={() => setSelectedSociety({ brand: item.brand, project: item.project, id: `PE-${1000 + idx}` })}
                  className="flex items-center space-x-3.5 shrink-0 cursor-pointer hover:scale-105 group transition duration-150 select-none"
                >
                  <div className="text-zinc-400 group-hover:text-brand-primary transition duration-155 shrink-0">
                    {item.icon}
                  </div>
                  <div className="text-left leading-tight">
                    <span className="font-extrabold text-sm text-brand-dark group-hover:text-brand-primary transition duration-155 block">{item.brand}</span>
                    <span className="text-[10px] text-brand-slate font-semibold block mt-0.5">{item.project}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 (Right to Left - Slow) */}
          <div className="w-full overflow-hidden relative flex hover-pause">
            <div className="flex space-x-16 shrink-0 animate-marquee-slow hover:[animation-play-state:paused]">
              {row2Items.map((item, idx) => (
                <div 
                  key={idx} 
                  onClick={() => setSelectedSociety({ brand: item.brand, project: item.project, id: `PE-${2000 + idx}` })}
                  className="flex items-center space-x-3.5 shrink-0 cursor-pointer hover:scale-105 group transition duration-150 select-none"
                >
                  <div className="text-zinc-400 group-hover:text-brand-primary transition duration-155 shrink-0">
                    {item.icon}
                  </div>
                  <div className="text-left leading-tight">
                    <span className="font-extrabold text-sm text-brand-dark group-hover:text-brand-primary transition duration-155 block">{item.brand}</span>
                    <span className="text-[10px] text-brand-slate font-semibold block mt-0.5">{item.project}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex space-x-16 shrink-0 animate-marquee-slow hover:[animation-play-state:paused]" aria-hidden="true">
              {row2Items.map((item, idx) => (
                <div 
                  key={`dup-${idx}`} 
                  onClick={() => setSelectedSociety({ brand: item.brand, project: item.project, id: `PE-${2000 + idx}` })}
                  className="flex items-center space-x-3.5 shrink-0 cursor-pointer hover:scale-105 group transition duration-150 select-none"
                >
                  <div className="text-zinc-400 group-hover:text-brand-primary transition duration-155 shrink-0">
                    {item.icon}
                  </div>
                  <div className="text-left leading-tight">
                    <span className="font-extrabold text-sm text-brand-dark group-hover:text-brand-primary transition duration-155 block">{item.brand}</span>
                    <span className="text-[10px] text-brand-slate font-semibold block mt-0.5">{item.project}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* 4. BROWSE BY CATEGORY SECTION */}
      <section className="space-y-6 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-black text-brand-dark tracking-tight leading-tight">
            All Property Services You Need, <span className="text-brand-primary">In One Place</span>
          </h2>
        </div>

        {/* Category Tab Switcher - Centered capsule styled precisely like the screenshot */}
        <div className="flex justify-center w-full my-6">
          <div className="inline-flex flex-wrap md:flex-nowrap items-center bg-slate-200/60 p-1 rounded-full border border-slate-300/45 shadow-sm max-w-full overflow-x-auto scrollbar-none">
            {[
              { name: 'Property Documentation' },
              { name: 'Registration Services' },
              { name: 'Legal Services' },
              { name: 'Tax Services' },
              { name: 'Verification Services' }
            ].map((cat) => {
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => navigateToCategory(cat.name)}
                  className="px-6 py-2.5 rounded-full text-xs font-bold transition-all duration-250 whitespace-nowrap text-slate-600 hover:text-brand-dark hover:bg-white hover:shadow-sm"
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>


      {/* 5. POPULAR SERVICES SECTION */}
      <section className="space-y-12">
        <div className="text-center flex flex-col items-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Our Catalog</span>
          <h2 className="text-3xl font-black text-brand-dark tracking-tight">Popular Services</h2>
          <p className="text-brand-slate text-xs font-semibold max-w-md">Explore our highly requested documentation and legal vetting services handled by certified advisors.</p>
          <button 
            onClick={() => navigate('/services')} 
            className="flex items-center space-x-1 text-xs font-bold text-brand-primary hover:text-brand-secondary transition uppercase tracking-wider pt-1"
          >
            <span>View All Services</span>
            <ArrowRight size={14} />
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white border border-brand-border rounded-xl p-6 h-80 space-y-4 animate-pulse">
                <div className="bg-zinc-100 h-36 rounded-lg"></div>
                <div className="bg-zinc-100 h-6 w-3/4 rounded"></div>
                <div className="bg-zinc-100 h-4 w-1/2 rounded"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.slice(0, 3).map((service) => (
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
      </section>

      {/* 6. WHY CHOOSE US */}
      <section className="space-y-12 bg-white border border-brand-border rounded-3xl p-8 md:p-16 shadow-premium">
        <div className="text-center space-y-2 max-w-md mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Our Commitment</span>
          <h2 className="text-3xl font-black text-brand-dark tracking-tight">Why Choose PropertyEase</h2>
          <p className="text-brand-slate text-xs font-semibold">We combine technology with expert real estate legal professionals to protect your assets.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Expert Assistance', desc: 'Direct representation from verified attorneys with 10+ years property law experience.', icon: <Award className="text-brand-secondary" /> },
            { title: 'Transparent Pricing', desc: 'Flat service fees listed upfront. No hidden commissions, no broker markup percentages.', icon: <DollarSign className="text-brand-secondary" /> },
            { title: 'Secure Process', desc: 'Secure database architecture keeping transaction logs and land blueprints guarded.', icon: <Shield className="text-brand-secondary" /> },
            { title: 'Fast Processing', desc: 'Integrated digital trackers ensuring deeds are drafted and delivered in 48-72 hours.', icon: <Clock className="text-brand-secondary" /> },
            { title: 'Customer Support', desc: 'Specialized desk checking coordinates, succession laws, and NRI lease properties.', icon: <PhoneCall className="text-brand-secondary" /> },
            { title: 'Simple Documentation', desc: 'No confusing clauses. We convert legal complexity into clean, actionable formats.', icon: <FileCheck className="text-brand-secondary" /> },
          ].map((feat, i) => (
            <div key={i} className="flex gap-4 items-start text-left">
              <div className="bg-purple-50 text-brand-secondary p-2.5 rounded-xl w-fit shrink-0">
                {feat.icon}
              </div>
              <div className="space-y-1">
                <h3 className="font-extrabold text-base text-brand-dark">{feat.title}</h3>
                <p className="text-xs text-brand-slate leading-relaxed font-semibold">{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. HOW IT WORKS */}
      <section className="bg-white rounded-3xl py-[120px] px-8 md:px-16 border border-slate-100/80 shadow-sm relative overflow-visible">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#4f46e5]">Workflow</span>
          <h2 className="text-3xl md:text-4xl font-black text-brand-dark tracking-tight leading-tight">
            Simple Steps, <span className="text-[#4f46e5]">Trusted Process</span>, Verified Results
          </h2>
          <p className="text-brand-slate text-xs font-semibold max-w-xl mx-auto">
            Our streamlined process ensures your property documentation is completed securely, efficiently, and with full RERA compliance.
          </p>
        </div>

        {/* 4-Column Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto relative z-10">
          {[
            { 
              step: '01', 
              title: 'Choose a Service', 
              desc: 'Select the property service you need, such as documentation, legal verification, tax filing, or registration assistance.',
              icon: <ClipboardList size={22} strokeWidth={1.5} />
            },
            { 
              step: '02', 
              title: 'Submit Your Request', 
              desc: 'Complete a simple request form and upload your required property documents securely online.',
              icon: (
                <div className="relative">
                  <FileText size={22} strokeWidth={1.5} />
                  <div className="absolute -bottom-0.5 -right-1 bg-[#4f46e5] text-white p-0.5 rounded-full border border-white/10">
                    <Edit2 size={8} strokeWidth={2.0} />
                  </div>
                </div>
              )
            },
            { 
              step: '03', 
              title: 'Expert Verification', 
              desc: 'Our legal and property experts review, verify, and process your documents while keeping you updated.',
              icon: <Scale size={22} strokeWidth={1.5} />
            },
            { 
              step: '04', 
              title: 'Receive Completed Documents', 
              desc: 'Download your verified documents securely or receive the completed service with full compliance.',
              icon: <FileCheck size={22} strokeWidth={1.5} />
            }
          ].map((flow, i) => (
            <div 
              key={i} 
              className="group flex flex-col items-center text-center relative"
            >
              {/* Blue rounded icon squircle with lift hover transition */}
              <div className="w-[64px] h-[64px] bg-gradient-to-br from-[#4f46e5] to-[#6366f1] text-white rounded-[20px] flex items-center justify-center shadow-md relative z-10 transition-all duration-300 ease-out group-hover:-translate-y-1.5 group-hover:shadow-[0_15px_20px_-5px_rgba(99,102,241,0.25)] cursor-default">
                {flow.icon}
              </div>

              {/* Step number badge with scale hover transition */}
              <div className="bg-[#eef2ff] text-[#4f46e5] text-[9px] font-black px-3 py-0.5 rounded-full border border-indigo-100/50 select-none tracking-wider font-mono mt-4 transition-transform duration-300 ease-out group-hover:scale-[1.08]">
                {flow.step}
              </div>

              {/* Title & Description with baseline and equal height constraints */}
              <div className="mt-6 flex flex-col items-center space-y-2">
                <h3 className="font-extrabold text-sm md:text-base text-brand-dark tracking-tight min-h-[48px] flex items-center justify-center">
                  {flow.title}
                </h3>
                <p className="text-[11px] text-brand-slate leading-relaxed font-semibold max-w-[240px] min-h-[64px] flex items-start justify-center">
                  {flow.desc}
                </p>
              </div>

              {/* Solid straight connector gradient arrow with glow hover transition */}
              {i < 3 && (
                <div className="absolute left-[calc(50%+44px)] top-[32px] w-[calc(100%-88px)] h-0 hidden md:block pointer-events-none select-none z-0 transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(99,102,241,0.85)]">
                  {/* Solid Gradient Line, stopping 6px before the end to meet the chevron base cleanly */}
                  <div className="w-[calc(100%-6px)] h-[2.5px] bg-gradient-to-r from-[#4f46e5] to-[#6366f1]" />
                  {/* Solid Arrowhead at the right end */}
                  <div className="absolute right-0 top-0 -translate-y-1/2 text-[#6366f1] flex items-center">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2.5 2 L5.5 5 L2.5 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section className="space-y-12 overflow-hidden">
          {/* Centered Section Header */}
          <div className="text-center space-y-2 max-w-2xl mx-auto px-4">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">Reviews</span>
            <h2 className="text-3xl font-black text-brand-dark tracking-tight">What Customers Say</h2>
            <p className="text-brand-slate text-xs font-semibold">
              Read direct reviews from developers, landlords, NRIs, and first-time buyers using PropertyEase.
            </p>
          </div>

          {/* Running Reviews Marquee Track */}
          <div className="w-full overflow-hidden relative flex hover-pause">
            {/* Left Fading Edge */}
            <div className="absolute left-0 top-0 bottom-0 w-16 md:w-36 bg-gradient-to-r from-brand-light to-transparent z-10 pointer-events-none"></div>
            
            {/* Right Fading Edge */}
            <div className="absolute right-0 top-0 bottom-0 w-16 md:w-36 bg-gradient-to-l from-brand-light to-transparent z-10 pointer-events-none"></div>

            {/* Marquee Row */}
            <div className="flex space-x-6 shrink-0 animate-marquee-reviews hover:[animation-play-state:paused] py-2">
              {[...testimonials, ...testimonials, ...testimonials].map((test, idx) => (
                <div
                  key={`${test._id || idx}-${idx}`}
                  className="w-[360px] md:w-[400px] shrink-0 bg-[#f8faff] border border-indigo-100/30 rounded-2xl p-6 md:p-8 flex flex-col justify-between shadow-premium hover:shadow-premium-hover transition-all duration-200 text-left"
                >
                  <div className="space-y-4">
                    {/* Big double quotes icon matching the screenshot */}
                    <span className="text-indigo-600 text-5xl font-serif leading-none select-none block text-left -mb-2">
                      “
                    </span>
                    
                    <p className="text-slate-700 text-xs md:text-sm leading-relaxed font-semibold">
                      {test.content}
                    </p>
                  </div>

                  {/* Profile section at the bottom */}
                  <div className="flex items-center space-x-3 pt-6 border-t border-indigo-100/20 mt-6">
                    <img
                      src={getTestimonialAvatar(test.name)}
                      alt={test.name}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(test.name)}&background=f0f6ff&color=4f46e5&bold=true`;
                      }}
                      className="w-10 h-10 rounded-full object-cover border border-slate-200/80"
                    />
                    <div>
                      <h4 className="font-extrabold text-xs text-brand-dark">{test.name}</h4>
                      <p className="text-brand-slate text-[9px] uppercase font-bold tracking-wider mt-0.5">
                        {test.designation}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. FAQ SECTION */}
      {faqs.length > 0 && (
        <section className="space-y-12">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-primary font-bold">FAQ Help Desk</span>
            <h2 className="text-3xl font-black text-brand-dark tracking-tight">Frequently Asked Questions</h2>
            <p className="text-brand-slate text-xs max-w-sm mx-auto font-medium">Get instant clarifications regarding legal stamps, biometrics, and file processing.</p>
          </div>

          <div className="max-w-2xl mx-auto space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div 
                  key={faq._id}
                  className="bg-white border border-brand-border rounded-xl overflow-hidden shadow-premium text-left"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full flex justify-between items-center p-5 text-brand-dark font-extrabold text-xs md:text-sm hover:text-brand-primary transition focus:outline-none"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown 
                      size={16} 
                      className={`text-zinc-400 transform transition-transform duration-200 ${isOpen ? 'rotate-180 text-brand-primary' : ''}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.15 }}
                        className="overflow-hidden"
                      >
                        <div className="p-5 pt-0 border-t border-brand-border text-xs text-brand-slate leading-relaxed font-semibold">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      )}



      {/* Interactive Society Registry Verification Modal Dialog */}
      {selectedSociety && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-100 rounded-2xl shadow-xl w-full max-w-sm p-6 text-left relative space-y-4 animate-fade-in">
            <button
              onClick={() => setSelectedSociety(null)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-650 focus:outline-none"
            >
              <X size={16} />
            </button>

            <div className="flex items-center space-x-2 text-brand-primary font-bold">
              <Shield size={18} />
              <span className="text-xs uppercase tracking-wider">Property Registry Vetted</span>
            </div>

            <div className="space-y-1">
              <h3 className="font-extrabold text-base text-brand-dark">{selectedSociety.project}</h3>
              <p className="text-[10px] font-bold text-brand-primary uppercase tracking-wide bg-blue-50 px-2 py-0.5 rounded w-fit border border-blue-100">
                Developer: {selectedSociety.brand}
              </p>
            </div>

            <div className="divide-y divide-slate-100 text-xs font-semibold text-brand-slate space-y-3 pt-2">
              <div className="flex justify-between py-2">
                <span>Vetting Code</span>
                <span className="font-bold text-brand-dark">{selectedSociety.id}</span>
              </div>
              <div className="flex justify-between py-2">
                <span>Biometrics Status</span>
                <span className="text-brand-accent font-bold">Registry Active</span>
              </div>
              <div className="flex justify-between py-2">
                <span>Vetted Agreements</span>
                <span className="font-bold text-brand-dark">140+ Deeds Certified</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  setSelectedSociety(null);
                  navigate('/services');
                }}
                className="w-full bg-brand-dark text-white font-bold text-xs py-2.5 rounded-lg hover:bg-zinc-800 transition text-center"
              >
                Request Vetting Service
              </button>
              <button
                onClick={() => setSelectedSociety(null)}
                className="w-full border border-zinc-200 text-brand-dark hover:bg-slate-50 font-bold text-xs py-2.5 rounded-lg transition text-center"
              >
                Close Drawer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

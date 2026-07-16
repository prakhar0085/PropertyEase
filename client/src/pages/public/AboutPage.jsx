import React from 'react';
import { Sparkles, Lightbulb, Target, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AboutPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-5xl mx-auto text-left px-4 py-8">
      {/* 1. HERO HEADER - Simple, Normal, Attractive */}
      <section className="text-center max-w-3xl mx-auto pt-6">
        <span className="inline-flex items-center space-x-1.5 bg-blue-50 text-[#09128c] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-blue-100/50">
          <Sparkles size={12} className="text-[#09128c]" />
          <span>About Us</span>
        </span>
        
        {/* Heading -> Description: 32px (mt-8) */}
        <h1 className="text-4xl md:text-5xl font-black text-brand-dark tracking-tight leading-tight mt-8">
          About <span className="text-[#09128c]">PropertyEase</span>
        </h1>
        
        {/* Subtitle */}
        <p className="text-brand-slate text-sm md:text-base leading-relaxed font-semibold max-w-2xl mx-auto mt-8">
          PropertyEase simplifies property ownership with expert legal guidance and hassle-free documentation. We make every transaction smooth, secure, and stress-free so you can focus on what matters most, your home and investment.
        </p>

        {/* Center CTA Button - Paragraph -> CTA: 48px (mt-12) */}
        <div className="flex justify-center mt-12">
          <button 
            onClick={() => navigate('/contact')}
            className="bg-[#09128c] hover:bg-[#070e6e] text-white font-extrabold text-xs md:text-sm px-6 py-3.5 rounded-lg active:scale-95 transition-all shadow-sm uppercase tracking-wider flex items-center space-x-2"
          >
            <span>Get in Touch</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </section>

      {/* Button -> Stats Card: Reduced margin (mt-16) - Separate visual block */}
      <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-lg max-w-4xl mx-auto mt-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-200">
          <div className="space-y-1 pt-4 md:pt-0 first:pt-0">
            <h3 className="text-3xl font-black text-brand-dark">17,000+</h3>
            <p className="text-xs text-brand-slate font-bold uppercase tracking-wider">Documents Delivered</p>
          </div>
          <div className="space-y-1 pt-4 md:pt-0 pl-0 md:pl-4">
            <h3 className="text-3xl font-black text-brand-dark">15,500+</h3>
            <p className="text-xs text-brand-slate font-bold uppercase tracking-wider">Properties Serviced</p>
          </div>
          <div className="space-y-1 pt-4 md:pt-0 pl-0 md:pl-4">
            <h3 className="text-3xl font-black text-brand-dark">15,000+</h3>
            <p className="text-xs text-brand-slate font-bold uppercase tracking-wider">Trusted Customers</p>
          </div>
        </div>
      </div>

      {/* 2. VISION & MISSION CARDS - Reduced margin (mt-14) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-slate-100 pt-10 mt-14">
        {/* Vision Card */}
        <div className="bg-[#f5f8ff] rounded-[24px] p-8 md:p-10 border border-[#eef2ff] shadow-sm flex flex-col justify-start text-left space-y-5">
          <div className="flex items-center space-x-4">
            <div className="text-[#09128c] shrink-0">
              <Lightbulb size={28} className="text-[#09128c]" />
            </div>
            <h3 className="text-xl md:text-2xl font-black text-[#09128c] tracking-tight">Vision</h3>
          </div>
          <p className="text-brand-slate text-xs md:text-sm leading-relaxed font-semibold">
            To be the most trusted, all-in-one partner for property management, offering reliable, transparent solutions and complete peace of mind to every property owner.
          </p>
        </div>

        {/* Mission Card */}
        <div className="bg-[#f5f8ff] rounded-[24px] p-8 md:p-10 border border-[#eef2ff] shadow-sm flex flex-col justify-start text-left space-y-5">
          <div className="flex items-center space-x-4">
            <div className="text-[#09128c] shrink-0">
              <Target size={28} className="text-[#09128c]" />
            </div>
            <h3 className="text-xl md:text-2xl font-black text-[#09128c] tracking-tight">Mission</h3>
          </div>
          <p className="text-brand-slate text-xs md:text-sm leading-relaxed font-semibold">
            Our mission is to deliver seamless, transparent, and accountable services at every stage of property ownership-making legal compliance, documentation, and management simple and stress-free.
          </p>
        </div>
      </section>

      {/* 3. VAULT ADVANTAGE SECTION - Reduced margin (mt-14) */}
      <section className="space-y-6 border-t border-slate-100 pt-10 mt-14">
        <h2 className="text-2xl md:text-3xl font-black text-brand-dark text-center tracking-tight">
          Unlock the PropertyEase Advantage
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1 - Fast & Reliable */}
          <div className="bg-[#f5f8ff] rounded-[24px] p-8 border border-[#eef2ff] shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 text-left hover:border-slate-200 transition-colors">
            <div className="space-y-3 flex-1">
              <h3 className="text-xl md:text-2xl font-black text-brand-dark">
                Fast & <span className="text-[#09128c]">Reliable</span>
              </h3>
              <p className="text-xs md:text-sm text-brand-slate leading-relaxed font-semibold">
                Start getting your property documents processed and/or delivered in as little as 24 hours.
              </p>
            </div>
            {/* Clock/Stopwatch Vector Graphic */}
            <div className="w-28 h-28 shrink-0 flex items-center justify-center">
              <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Outer Ring */}
                <circle cx="50" cy="55" r="30" stroke="#334155" strokeWidth="2.5" />
                <circle cx="50" cy="55" r="26" stroke="#f1f5f9" strokeWidth="3" />
                {/* Watch Button / Crown */}
                <rect x="45" y="20" width="10" height="5" rx="1" fill="#475569" stroke="#334155" strokeWidth="2" />
                <rect x="47.5" y="16" width="5" height="4" rx="0.5" fill="#64748b" />
                {/* Stopwatch hands */}
                <line x1="50" y1="55" x2="50" y2="40" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="50" y1="55" x2="63" y2="55" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
                {/* Motion Lines */}
                <line x1="12" y1="46" x2="22" y2="46" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
                <line x1="8" y1="52" x2="18" y2="52" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
                <line x1="14" y1="58" x2="20" y2="58" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
                {/* Document coming out at bottom */}
                <g transform="translate(37, 63)">
                  <rect x="0" y="0" width="26" height="18" rx="2" fill="#ffffff" stroke="#334155" strokeWidth="2" />
                  <path d="M0,2 L13,11 L26,2" stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
                  <rect x="4" y="-10" width="18" height="13" rx="1" fill="#ffffff" stroke="#334155" strokeWidth="2" />
                  <line x1="7" y1="-6" x2="19" y2="-6" stroke="#cbd5e1" strokeWidth="1.5" />
                  <line x1="7" y1="-2" x2="15" y2="-2" stroke="#cbd5e1" strokeWidth="1.5" />
                </g>
              </svg>
            </div>
          </div>

          {/* Card 2 - Trusted Legal Expertise */}
          <div className="bg-[#f5f8ff] rounded-[24px] p-8 border border-[#eef2ff] shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 text-left hover:border-slate-200 transition-colors">
            <div className="space-y-3 flex-1">
              <h3 className="text-xl md:text-2xl font-black text-brand-dark">
                Trusted <span className="text-[#09128c]">Legal</span> Expertise
              </h3>
              <p className="text-xs md:text-sm text-brand-slate leading-relaxed font-semibold">
                Every step is guided by trusted property law professionals and an experienced on-ground team.
              </p>
            </div>
            {/* Scales/Legal Vector Graphic */}
            <div className="w-28 h-28 shrink-0 flex items-center justify-center">
              <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Stand */}
                <path d="M 50,30 L 50,75" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M 38,75 L 62,75" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
                <path d="M 30,80 L 70,80" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
                {/* Crossbeam */}
                <path d="M 24,36 L 76,36" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="50" cy="36" r="3.5" fill="#475569" stroke="#334155" strokeWidth="1.5" />
                {/* Left Scale */}
                <line x1="24" y1="36" x2="16" y2="52" stroke="#475569" strokeWidth="1.5" />
                <line x1="24" y1="36" x2="32" y2="52" stroke="#475569" strokeWidth="1.5" />
                <path d="M 12,52 C 12,62 36,62 36,52 Z" fill="#ffffff" stroke="#334155" strokeWidth="2" />
                {/* Right Scale */}
                <line x1="76" y1="36" x2="68" y2="52" stroke="#475569" strokeWidth="1.5" />
                <line x1="76" y1="36" x2="84" y2="52" stroke="#475569" strokeWidth="1.5" />
                <path d="M 64,52 C 64,62 88,62 88,52 Z" fill="#ffffff" stroke="#334155" strokeWidth="2" />
                {/* Law books at base / hammer */}
                <g transform="translate(10, 83)">
                  <rect x="0" y="0" width="30" height="7" rx="1" fill="#f8fafc" stroke="#334155" strokeWidth="2" />
                  <line x1="5" y1="3.5" x2="25" y2="3.5" stroke="#e2e8f0" strokeWidth="1.5" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CALL TO ACTION - Clean and Light - Reduced margin (mt-14) */}
      <section className="bg-gradient-to-r from-slate-800 to-brand-dark text-white rounded-2xl p-8 md:p-12 text-center shadow-md relative overflow-hidden flex flex-col items-center bg-[#09128c] mt-14">
        <div className="space-y-4 max-w-xl">
          <h2 className="text-2xl md:text-4xl font-black leading-tight">
            Simplify Your Property Documentation Today
          </h2>
          <p className="text-slate-200 text-xs md:text-sm font-semibold leading-relaxed">
            Get advocate-vetted deeds, secure title verification report cards, or doorstep registry assistance starting now.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
            <button 
              onClick={() => navigate('/services')}
              className="bg-white text-brand-dark hover:bg-slate-100 font-extrabold text-xs px-6 py-3.5 rounded-lg active:scale-95 transition-all shadow-sm uppercase tracking-wider"
            >
              Browse Catalog
            </button>
            <button 
              onClick={() => navigate('/contact')}
              className="bg-transparent border border-white/50 hover:border-white text-white font-extrabold text-xs px-6 py-3.5 rounded-lg hover:bg-white/10 active:scale-95 transition-all uppercase tracking-wider"
            >
              Consult Advisors
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

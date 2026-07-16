import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, Home, ShieldCheck, Mail, Phone, Clock } from 'lucide-react';

export default function PublicLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Blogs & Insights', path: '/blogs' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="flex flex-col min-h-screen bg-brand-light text-brand-dark antialiased">
      {/* 1. STICKY HEADER */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-brand-border shadow-premium">
        <div className="container mx-auto px-4 md:px-6 py-3.5 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="text-base font-extrabold flex items-center space-x-2 text-brand-dark tracking-tight">
            <div className="bg-brand-primary p-2 rounded-lg text-white">
              <Home size={14} />
            </div>
            <span>
              <span className="text-brand-primary font-black">Property</span>Ease
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-6 text-xs font-semibold text-brand-slate">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path} 
                className={`${isActive(link.path) ? 'text-brand-primary font-bold' : 'hover:text-brand-dark transition duration-150'}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/services" className="bg-brand-dark text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-zinc-800 transition shadow-sm">
              Request Service
            </Link>
          </div>

          {/* Mobile Navigation Toggle Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-brand-slate hover:text-brand-dark focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Dropdown Navigation Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden bg-white border-b border-brand-border px-6 py-6 flex flex-col space-y-4 shadow-sm text-xs font-semibold text-brand-slate">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path} 
                onClick={() => setMobileMenuOpen(false)}
                className={`${isActive(link.path) ? 'text-brand-primary font-bold' : 'hover:text-brand-dark'} py-2 transition`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/services" 
              onClick={() => setMobileMenuOpen(false)}
              className="bg-brand-dark text-white text-center text-xs font-semibold py-2.5 rounded-lg hover:bg-zinc-800 transition mt-4"
            >
              Request Service
            </Link>
          </nav>
        )}
      </header>

      {/* 2. BODY CONTENT (outlet) */}
      <main className="flex-grow container mx-auto px-4 md:px-6 py-12">
        <Outlet />
      </main>

      {/* 3. MULTI-COLUMN PREMIUM FOOTER */}
      <footer className="bg-white text-brand-slate border-t border-brand-border mt-auto">
        <div className="container mx-auto px-4 md:px-6 py-16 grid grid-cols-1 md:grid-cols-12 gap-12 text-left">
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-4">
            <Link to="/" className="text-base font-extrabold flex items-center space-x-2 text-brand-dark tracking-tight">
              <div className="bg-brand-primary p-2 rounded-lg text-white">
                <Home size={14} />
              </div>
              <span>
                <span className="text-brand-primary font-black">Property</span>Ease
              </span>
            </Link>
            <p className="text-brand-slate text-xs leading-relaxed max-w-sm">
              PropertyEase simplifies real estate document processing, title checks, registrations, and legal audits by combining expert advocates with doorstep biometric systems.
            </p>
            <div className="flex space-x-2 text-brand-primary font-semibold items-center text-[10px]">
              <ShieldCheck size={14} />
              <span>RERA Compliance Verified Platform</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-4">
            <h5 className="text-xs font-bold uppercase tracking-wider text-brand-dark">Quick Links</h5>
            <ul className="space-y-2 text-xs text-brand-slate">
              <li><Link to="/" className="hover:text-brand-dark transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-brand-dark transition">About Us</Link></li>
              <li><Link to="/services" className="hover:text-brand-dark transition">Services Catalog</Link></li>
              <li><Link to="/blogs" className="hover:text-brand-dark transition">Blogs & Insights</Link></li>
              <li><Link to="/contact" className="hover:text-brand-dark transition">Contact Advisory</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-3 space-y-4">
            <h5 className="text-xs font-bold uppercase tracking-wider text-brand-dark">Services</h5>
            <ul className="space-y-2 text-xs text-brand-slate">
              <li><Link to="/services?category=Verification+Services" className="hover:text-brand-dark transition">Verification Checks</Link></li>
              <li><Link to="/services?category=Legal+Services" className="hover:text-brand-dark transition">Deed & Agreement Drafting</Link></li>
              <li><Link to="/services?category=Registration+Services" className="hover:text-brand-dark transition">Biometric Lease Registration</Link></li>
              <li><Link to="/services?category=Tax+Services" className="hover:text-brand-dark transition">Capital Gains & Property Taxes</Link></li>
              <li><Link to="/services?category=Property+Documentation" className="hover:text-brand-dark transition">Possession Certificate Vetting</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-3 space-y-4">
            <h5 className="text-xs font-bold uppercase tracking-wider text-brand-dark">Office Advisory</h5>
            <ul className="space-y-3 text-xs text-brand-slate">
              <li className="flex items-start space-x-2">
                <Mail size={14} className="text-brand-primary shrink-0 mt-0.5" />
                <span>support@propertyease.com</span>
              </li>
              <li className="flex items-start space-x-2">
                <Phone size={14} className="text-brand-primary shrink-0 mt-0.5" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-start space-x-2">
                <Clock size={14} className="text-brand-primary shrink-0 mt-0.5" />
                <span>Mon - Sat: 9:00 AM - 7:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="border-t border-brand-border bg-zinc-50 py-6 text-center text-xs text-brand-slate">
          <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <span>&copy; 2026 PropertyEase. All rights reserved. Property Documentation Made Simple.</span>
            <div className="flex space-x-4 font-semibold">
              <a href="#" className="hover:text-brand-dark">Terms</a>
              <a href="#" className="hover:text-brand-dark">Privacy</a>
              <Link to="/admin/login" className="text-brand-primary font-bold hover:underline">Admin Portal</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

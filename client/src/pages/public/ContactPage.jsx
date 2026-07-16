import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, ShieldCheck, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !phone || !subject || !message) {
      toast.error('Please enter all required fields.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = { name, email, phone, subject, message };
      const response = await api.post('/contact', payload);
      if (response.data.success) {
        toast.success(response.data.message || 'Inquiry submitted successfully!');
        setName('');
        setEmail('');
        setPhone('');
        setSubject('');
        setMessage('');
      }
    } catch (error) {
      console.error('Error submitting contact form:', error);
      toast.error(error.response?.data?.message || 'Failed to submit message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 text-left space-y-16">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Column - Contact Details (5 Columns wide to balance width) */}
        <div className="lg:col-span-5 space-y-10">
          
          {/* Header section with split-line title */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-[1.1] select-none">
              We're <span className="text-[#09128c]">Here to</span> <br />
              <span className="text-[#09128c]">Help</span>
            </h1>
            <p className="text-slate-800 text-base font-semibold leading-relaxed">
              Our team is just a message away.
            </p>
          </div>

          {/* Contact Details List */}
          <div className="space-y-8 pt-4">
            
            {/* Email item */}
            <div className="space-y-1.5">
              <div className="flex items-center space-x-2 text-slate-900 font-extrabold text-sm select-none">
                <Mail size={16} className="text-slate-900 shrink-0" />
                <span>Email</span>
              </div>
              <p className="text-slate-600 text-sm font-medium pl-6 select-all">
                info@vaultproptech.com
              </p>
            </div>

            {/* Phone item */}
            <div className="space-y-1.5">
              <div className="flex items-center space-x-2 text-slate-900 font-extrabold text-sm select-none">
                <Phone size={16} className="text-slate-900 shrink-0" />
                <span>Phone</span>
              </div>
              <p className="text-slate-600 text-sm font-medium pl-6 select-all">
                +91 88619 50376
              </p>
            </div>

            {/* Address item */}
            <div className="space-y-1.5">
              <div className="flex items-center space-x-2 text-slate-900 font-extrabold text-sm select-none">
                <MapPin size={16} className="text-slate-900 shrink-0" />
                <span>Address</span>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed font-medium pl-6">
                Hustlehub Tech Park, adjacent 27th Main Road, ITI Layout, Sector 2, HSR Layout, Bengaluru, Karnataka 560102
              </p>
            </div>

          </div>

        </div>

        {/* Right Column - Premium Minimalist Form (7 Columns wide to reduce width slightly) */}
        <div className="lg:col-span-7 w-full bg-white border border-slate-100 rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden">
          
          <div className="space-y-3 mb-8">
            <h3 className="font-extrabold text-2xl text-slate-900 tracking-tight">Submit Inquiry</h3>
            <p className="text-slate-500 text-xs font-semibold">
              Complete the inquiry form below and we will route your file to the correct conveyance advocate.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Row 1: Name and Email side-by-side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {/* Name */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700">Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ramesh Kumar"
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
                  placeholder="ramesh@gmail.com"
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
            </div>

            {/* Row 2: Phone and Subject side-by-side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {/* Phone Number */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700">Phone Number</label>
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
                    placeholder="9876543210"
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

              {/* Subject */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700">Subject</label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Inquiry about NRI Biometrics"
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
            </div>

            {/* Row 3: Message full-width */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">Message</label>
              <textarea
                rows="2"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Explain your requirements or details here..."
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

            {/* Submit Button */}
            <div className="pt-3 flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="px-8 py-2.5 bg-[#09128c] hover:bg-[#070e6e] text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-sm transition active:scale-[0.98] disabled:opacity-50"
              >
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}

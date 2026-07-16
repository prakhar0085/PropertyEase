import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Layers, ClipboardList, FileText, 
  MessageSquare, HelpCircle, Inbox, LogOut, Home, User
} from 'lucide-react';
import { useAdminAuth } from '../context/AdminAuthContext';

export default function AdminLayout() {
  const { admin, logout } = useAdminAuth();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={16} /> },
    { name: 'Services', path: '/admin/services', icon: <Layers size={16} /> },
    { name: 'Service Requests', path: '/admin/service-requests', icon: <ClipboardList size={16} /> },
    { name: 'Insights / Blogs', path: '/admin/blogs', icon: <FileText size={16} /> },
    { name: 'Testimonials', path: '/admin/testimonials', icon: <MessageSquare size={16} /> },
    { name: 'FAQs', path: '/admin/faqs', icon: <HelpCircle size={16} /> },
    { name: 'Contact Messages', path: '/admin/contact-messages', icon: <Inbox size={16} /> },
  ];

  const isActive = (path) => {
    if (path === '/admin') {
      return location.pathname === '/admin';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="flex min-h-screen bg-brand-light text-brand-dark antialiased">
      {/* Clerk-Style Sidebar Navigation */}
      <aside className="w-64 bg-white border-r border-brand-border flex flex-col justify-between p-6 shrink-0 text-left">
        <div className="space-y-6">
          {/* Logo Header */}
          <Link to="/" className="text-base font-extrabold flex items-center space-x-2 text-brand-dark tracking-tight">
            <div className="bg-brand-primary p-2 rounded-lg text-white">
              <Home size={14} />
            </div>
            <span>
              <span className="text-brand-primary font-black">Property</span>Ease
              <span className="text-[9px] bg-zinc-100 border border-zinc-200 text-zinc-500 font-bold px-1.5 py-0.5 rounded ml-2 uppercase tracking-wide">Console</span>
            </span>
          </Link>

          {/* Navigation Items */}
          <nav className="flex flex-col space-y-1 text-xs font-semibold text-brand-slate">
            {navItems.map((item) => {
              const active = isActive(item.path);
              return (
                <Link 
                  key={item.path} 
                  to={item.path} 
                  className={`flex items-center space-x-2.5 px-3 py-2 rounded-lg transition duration-150 ${
                    active 
                      ? 'bg-zinc-100 text-brand-dark font-extrabold shadow-sm' 
                      : 'hover:text-brand-dark hover:bg-zinc-50'
                  }`}
                >
                  <span className={active ? 'text-brand-primary' : 'text-slate-400'}>{item.icon}</span>
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Account Desk Footer */}
        {admin && (
          <div className="border-t border-brand-border pt-4 mt-6 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 bg-zinc-100 border border-zinc-200 text-brand-primary rounded-full flex items-center justify-center font-bold text-xs uppercase shrink-0">
                {admin.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="truncate text-left flex-grow">
                <span className="font-extrabold text-xs text-brand-dark block truncate leading-tight">{admin.name}</span>
                <span className="text-[9px] text-brand-slate block truncate leading-none mt-0.5">{admin.email}</span>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="w-full border border-zinc-200 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 text-brand-slate font-bold text-[10px] py-2 rounded-lg transition flex items-center justify-center space-x-1.5 uppercase tracking-wide focus:outline-none"
            >
              <LogOut size={12} />
              <span>Log out session</span>
            </button>
          </div>
        )}
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-8 md:p-12 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

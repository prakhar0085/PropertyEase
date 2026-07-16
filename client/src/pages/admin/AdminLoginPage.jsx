import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { Eye, EyeOff, ShieldCheck, Home } from 'lucide-react';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const { login, isAuthenticated, loading } = useAdminAuth();
  const navigate = useNavigate();

  // Redirect away from login if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }

    const res = await login(email, password);
    if (res && res.success) {
      navigate('/admin');
    } else {
      setErrorMsg(res.message || 'Invalid email or password.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-light px-4 py-12 text-left">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl border border-brand-border shadow-premium space-y-6">
        
        {/* Header Logo */}
        <div className="space-y-4 text-center">
          <div className="flex justify-center">
            <div className="bg-brand-primary p-2.5 rounded-xl text-white shadow-sm">
              <ShieldCheck size={24} />
            </div>
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold text-brand-dark tracking-tight">PropertyEase Console</h2>
            <p className="text-xs text-brand-slate">Sign in to access your administrative tools.</p>
          </div>
        </div>

        {errorMsg && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg text-xs text-center font-semibold">
            {errorMsg}
          </div>
        )}

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* Email field */}
            <div>
              <label htmlFor="email-address" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                Admin Email Address
              </label>
              <input
                id="email-address"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@propertyease.com"
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-lg text-xs bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-primary/15 focus:border-brand-primary"
              />
            </div>
            
            {/* Password field */}
            <div>
              <label htmlFor="password" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-lg text-xs bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-primary/15 focus:border-brand-primary pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-brand-dark"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center py-3 px-4 text-xs font-semibold rounded-lg text-white bg-brand-dark hover:bg-zinc-800 transition shadow disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider focus:outline-none"
            >
              {loading ? 'Authenticating...' : 'Sign In'}
            </button>
          </div>
        </form>

        {/* Back Link */}
        <div className="text-center pt-2">
          <a href="/" className="text-xs text-brand-primary hover:underline font-semibold flex items-center justify-center gap-1">
            <Home size={12} />
            <span>Return to Visitor Portal</span>
          </a>
        </div>

      </div>
    </div>
  );
}

import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';

export default function ProtectedAdminRoute() {
  const { isAuthenticated, loading } = useAdminAuth();

  // Display a professional loading spinner while verifying JWT cookie validity
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-light">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-brand-primary border-r-transparent"></div>
          <span className="text-sm font-medium text-brand-slate">Verifying administrative credentials...</span>
        </div>
      </div>
    );
  }

  // Redirect to login if user is unauthenticated
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  // Render children pages (via React Router Outlet)
  return <Outlet />;
}

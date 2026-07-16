import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Authentication contexts & routes
import { AdminAuthProvider } from './context/AdminAuthContext';
import ProtectedAdminRoute from './routes/ProtectedAdminRoute';

// Layouts
import PublicLayout from './layouts/PublicLayout';
import AdminLayout from './layouts/AdminLayout';

// Public Pages
import HomePage from './pages/public/HomePage';
import AboutPage from './pages/public/AboutPage';
import ServicesPage from './pages/public/ServicesPage';
import ServiceDetailsPage from './pages/public/ServiceDetailsPage';
import BlogsPage from './pages/public/BlogsPage';
import BlogDetailsPage from './pages/public/BlogDetailsPage';
import ContactPage from './pages/public/ContactPage';

// Admin Pages
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminServicesPage from './pages/admin/AdminServicesPage';
import AdminRequestsPage from './pages/admin/AdminRequestsPage';
import AdminBlogsPage from './pages/admin/AdminBlogsPage';
import AdminTestimonialsPage from './pages/admin/AdminTestimonialsPage';
import AdminFAQsPage from './pages/admin/AdminFAQsPage';
import AdminContactsPage from './pages/admin/AdminContactsPage';

export default function App() {
  return (
    <AdminAuthProvider>
      <Router>
        <Toaster 
          position="top-right"
          toastOptions={{
            className: 'text-sm font-medium text-brand-dark',
            duration: 4000,
          }} 
        />
        <Routes>
          {/* Public Visitor Routes */}
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="services/:slug" element={<ServiceDetailsPage />} />
            <Route path="blogs" element={<BlogsPage />} />
            <Route path="blogs/:slug" element={<BlogDetailsPage />} />
            <Route path="contact" element={<ContactPage />} />
          </Route>

          {/* Admin Access Portal */}
          <Route path="/admin/login" element={<AdminLoginPage />} />

          {/* Administrative Protected Routes */}
          <Route element={<ProtectedAdminRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboardPage />} />
              <Route path="services" element={<AdminServicesPage />} />
              <Route path="service-requests" element={<AdminRequestsPage />} />
              <Route path="blogs" element={<AdminBlogsPage />} />
              <Route path="testimonials" element={<AdminTestimonialsPage />} />
              <Route path="faqs" element={<AdminFAQsPage />} />
              <Route path="contact-messages" element={<AdminContactsPage />} />
            </Route>
          </Route>

          {/* Fallback 404 Route */}
          <Route path="*" element={
            <div className="flex flex-col items-center justify-center min-h-screen text-center bg-brand-light p-4">
              <h1 className="text-6xl font-extrabold text-brand-primary mb-2">404</h1>
              <h2 className="text-xl font-bold text-brand-dark mb-4">Page Not Found</h2>
              <p className="text-brand-slate max-w-sm mb-6 text-sm">
                We couldn't find the page you are looking for. It may have been moved or doesn't exist.
              </p>
              <a href="/" className="bg-brand-primary hover:bg-opacity-95 text-white text-xs font-semibold px-5 py-2.5 rounded shadow transition">
                Back to Safety
              </a>
            </div>
          } />
        </Routes>
      </Router>
    </AdminAuthProvider>
  );
}

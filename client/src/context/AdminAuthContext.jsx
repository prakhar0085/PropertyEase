import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mount effect to check if an HTTP-only session cookie is already active
  useEffect(() => {
    const checkActiveSession = async () => {
      try {
        const response = await api.get('/admin/auth/me');
        if (response.data && response.data.success) {
          setAdmin(response.data.data);
        }
      } catch (error) {
        // Log silently - signifies no active cookie on load
        console.log('No active administrative session found.');
      } finally {
        setLoading(false);
      }
    };
    checkActiveSession();
  }, []);

  // Login transaction
  const login = async (email, password) => {
    setLoading(true);
    try {
      const response = await api.post('/admin/auth/login', { email, password });
      if (response.data && response.data.success) {
        setAdmin(response.data.data);
        toast.success(response.data.message || 'Login successful!');
        return { success: true };
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Login failed. Please verify credentials.';
      toast.error(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  // Logout transaction
  const logout = async () => {
    setLoading(true);
    try {
      const response = await api.post('/admin/auth/logout');
      if (response.data && response.data.success) {
        setAdmin(null);
        toast.success(response.data.message || 'Logged out successfully.');
      }
    } catch (error) {
      toast.error('Logout request failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminAuthContext.Provider
      value={{
        admin,
        isAuthenticated: !!admin,
        loading,
        login,
        logout
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

// Custom hook to consume the Admin Authentication context safely
export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be consumed within an AdminAuthProvider wrapper.');
  }
  return context;
}
export default AdminAuthContext;

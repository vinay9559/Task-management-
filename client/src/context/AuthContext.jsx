import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as authApi from '../api/authApi';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

const USER_KEY = 'taskapp_user';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY));
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);

  const saveUser = (userData) => {
    setUser(userData);
    localStorage.setItem(USER_KEY, JSON.stringify(userData));
  };

  const clearUser = () => {
    setUser(null);
    localStorage.removeItem(USER_KEY);
  };

  const register = useCallback(async (formData) => {
    setLoading(true);
    try {
      const res = await authApi.register(formData);
      saveUser(res.data);
      toast.success(`Welcome, ${res.data.name}! 🎉`);
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed';
      toast.error(msg);
      return { success: false, error: msg };
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback(async (formData) => {
    setLoading(true);
    try {
      const res = await authApi.login(formData);
      saveUser(res.data);
      toast.success(`Welcome back, ${res.data.name}!`);
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed';
      toast.error(msg);
      return { success: false, error: msg };
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    clearUser();
    toast.success('Logged out successfully');
  }, []);

  const updateProfile = useCallback(async (formData) => {
    setLoading(true);
    try {
      const res = await authApi.updateProfile(formData);
      saveUser(res.data);
      toast.success('Profile updated successfully!');
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Update failed';
      toast.error(msg);
      return { success: false, error: msg };
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user?.token,
        register,
        login,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};

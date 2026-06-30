import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { TaskProvider } from './context/TaskContext';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import Navbar from './components/Layout/Navbar';
import NotificationService from './components/Notifications/NotificationService';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';

const AppLayout = ({ children, theme, onToggleTheme }) => {
  const { isAuthenticated } = useAuth();
  return (
    <div className="app-layout">
      <div className="ambient-bg" />
      <div className="main-content">
        {isAuthenticated && (
          <TaskProvider>
            <Navbar theme={theme} onToggleTheme={onToggleTheme} />
            <NotificationService />
            {children}
          </TaskProvider>
        )}
        {!isAuthenticated && children}
      </div>
    </div>
  );
};

const AppRoutes = ({ theme, onToggleTheme }) => {
  const { isAuthenticated } = useAuth();
  return (
    <AppLayout theme={theme} onToggleTheme={onToggleTheme}>
      <Routes>
        <Route path="/" element={<Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />} />
        <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />} />
        <Route path="/register" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Register />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppLayout>
  );
};

const App = () => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('taskapp_theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('taskapp_theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));

  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes theme={theme} onToggleTheme={toggleTheme} />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: {
              background: theme === 'dark' ? '#1a1d2e' : '#ffffff',
              color: theme === 'dark' ? '#f1f5f9' : '#0f172a',
              border: `1px solid ${theme === 'dark' ? '#1e2133' : '#e2e8f0'}`,
              borderRadius: '12px',
              boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
            },
            success: { iconTheme: { primary: '#10b981', secondary: '#ffffff' } },
            error: { iconTheme: { primary: '#ef4444', secondary: '#ffffff' } },
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;

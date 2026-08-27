import React, { createContext, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Login from './pages/Login';
import Register from './pages/Register';
import DashboardLayout from './components/DashboardLayout';
import Dashboard from './pages/Dashboard';
import SearchFlights from './pages/SearchFlights';
import BookingFlow from './pages/BookingFlow';
import MyBookings from './pages/MyBookings';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import LandingPage from './pages/LandingPage';
import AdminDashboard from './pages/AdminDashboard';
import AiAssistant from './components/AiAssistant';
import { useSelector } from 'react-redux';
import type { RootState } from './redux/store';

export const ThemeContext = createContext({
  isDarkMode: false,
  toggleDarkMode: () => {},
});

class ErrorBoundary extends React.Component<{children: React.ReactNode}, {hasError: boolean, error: any}> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 bg-red-50 text-red-900 min-h-screen">
          <h1 className="text-2xl font-bold mb-4">React App Crashed</h1>
          <pre className="bg-white p-4 rounded shadow overflow-auto">
            {this.state.error?.toString()}
            <br />
            {this.state.error?.stack}
          </pre>
        </div>
      );
    }
    return this.props.children; 
  }
}

function ProtectedRoutes({ isAuthenticated, role }: { isAuthenticated: boolean; role?: string }) {
  console.log("ProtectedRoutes rendering! isAuthenticated:", isAuthenticated, "role:", role);
  if (!isAuthenticated) return <Navigate to="/login" />;
  if (role === 'ADMIN' && localStorage.getItem('role') !== 'ADMIN') return <Navigate to="/dashboard" />;
  
  console.log("ProtectedRoutes returning DashboardLayout");
  return (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  );
}

function App() {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  console.log("App rendering! isAuthenticated:", isAuthenticated);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') setIsDarkMode(true);
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(prev => {
      const newMode = !prev;
      localStorage.setItem('theme', newMode ? 'dark' : 'light');
      return newMode;
    });
  };

  const bgImage = isDarkMode 
    ? "bg-[url('https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2094&auto=format&fit=crop')]" 
    : "bg-[url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop')]";

  const overlayClass = isDarkMode
    ? "bg-slate-900/80 backdrop-blur-sm"
    : "bg-white/50 backdrop-blur-sm";

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode }}>
      <Router>
        <div className={`min-h-screen font-sans selection:bg-blue-500/30 relative transition-colors duration-1000 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
          <div className={`fixed inset-0 ${bgImage} bg-cover bg-center bg-no-repeat pointer-events-none transition-all duration-1000`}></div>
          <div className={`fixed inset-0 ${overlayClass} pointer-events-none transition-all duration-1000`}></div>

          <div className="relative z-10 min-h-screen">
            <ErrorBoundary>
              <Routes>
                <Route path="/" element={!isAuthenticated ? <LandingPage /> : <Navigate to="/dashboard" />} />
                <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />} />
                <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/dashboard" />} />
                
                <Route element={<ProtectedRoutes isAuthenticated={isAuthenticated} />}>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/dashboard/search" element={<SearchFlights />} />
                  <Route path="/dashboard/book/:id" element={<BookingFlow />} />
                  <Route path="/dashboard/bookings" element={<MyBookings />} />
                  <Route path="/dashboard/profile" element={<Profile />} />
                  <Route path="/dashboard/settings" element={<Settings />} />
                </Route>

                <Route element={<ProtectedRoutes isAuthenticated={isAuthenticated} role="ADMIN" />}>
                  <Route path="/admin/dashboard" element={<AdminDashboard />} />
                </Route>

                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </ErrorBoundary>
          </div>
          
          <AiAssistant />
          <ToastContainer theme={isDarkMode ? "dark" : "light"} position="bottom-right" />
        </div>
      </Router>
    </ThemeContext.Provider>
  );
}

export default App;

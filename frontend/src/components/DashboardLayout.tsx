import { useState, useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PlaneTakeoff, Search, LogOut, Ticket, Settings, Bell, Menu, X, User as UserIcon, Moon, Sun, ShieldCheck } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../redux/store';
import { logout } from '../redux/slices/authSlice';
import { ThemeContext } from '../App';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { email, role } = useSelector((state: RootState) => state.auth);
  const { isDarkMode, toggleDarkMode } = useContext(ThemeContext);
  
  // Read role directly from localStorage as fallback since Redux state might lose it on reload
  const userRole = role || localStorage.getItem('role') || 'USER';
  const isAdmin = userRole === 'ADMIN';

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: PlaneTakeoff },
    { name: 'Search Flights', path: '/dashboard/search', icon: Search },
    { name: 'My Bookings', path: '/dashboard/bookings', icon: Ticket },
    { name: 'Profile', path: '/dashboard/profile', icon: UserIcon },
    { name: 'Settings', path: '/dashboard/settings', icon: Settings },
  ];

  if (isAdmin) {
    navItems.push({ name: 'Admin Portal', path: '/admin/dashboard', icon: ShieldCheck });
  }

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="relative min-h-screen bg-transparent overflow-hidden">
      <div className="min-h-screen bg-transparent flex relative z-10 shadow-2xl">
        {/* Sidebar */}
        <motion.aside
          initial={{ x: -300 }}
          animate={{ x: isSidebarOpen ? 0 : window.innerWidth >= 1024 ? 0 : -300 }}
          className="fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md border-r border-slate-200/50 dark:border-slate-700/50 flex flex-col transition-transform lg:translate-x-0 shadow-sm"
        >
          <div className="h-16 flex items-center justify-between px-6 border-b border-slate-100 dark:border-slate-800">
            <Link to="/dashboard" className="flex items-center space-x-2">
              <div className="bg-blue-600 p-2 rounded-lg shadow-md shadow-blue-600/20">
                <PlaneTakeoff className="h-5 w-5 text-white rotate-12" />
              </div>
              <span className="text-xl font-bold text-slate-800 dark:text-white">
                AeroVerse
              </span>
            </Link>
            <button className="lg:hidden text-slate-500 dark:text-slate-400" onClick={() => setIsSidebarOpen(false)}>
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
            <div className="mb-6 px-2">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Main Menu</p>
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`flex items-center space-x-3 px-3 py-2.5 rounded-xl transition-all font-medium ${
                      isActive 
                        ? 'bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400' 
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Icon className={`h-5 w-5 ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-slate-500'}`} />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="p-4 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center space-x-3 mb-4 px-2">
              <div className="h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 font-bold border border-slate-200 dark:border-slate-700">
                {email?.[0]?.toUpperCase() || 'U'}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-semibold text-slate-800 dark:text-white truncate">{email}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{isAdmin ? 'Administrator' : 'Passenger'}</p>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="w-full flex items-center justify-center space-x-2 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-red-600 dark:hover:text-red-400 rounded-xl transition-colors"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </motion.aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-transparent">
          {/* Top Navbar */}
          <header className="h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 border-b border-slate-200/50 dark:border-slate-700/50 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md sticky top-0 z-40">
            <button className="lg:hidden text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200" onClick={() => setIsSidebarOpen(true)}>
              <Menu className="h-6 w-6" />
            </button>
            
            <div className="flex-1 flex justify-end items-center space-x-4">
              <button 
                onClick={toggleDarkMode}
                className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors flex items-center gap-2"
                title={isDarkMode ? "Switch to Day Flight" : "Switch to Night Flight"}
              >
                {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
              
              <button className="relative p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                <Bell className="h-5 w-5" />
                <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 border-2 border-white dark:border-slate-900"></span>
              </button>
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto relative">
            <div className="relative z-10">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Plane, Search, Bell, User, Calendar as CalendarIcon } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function LandingPage() {
  const [origin, setOrigin] = useState('Pune');
  const [destination, setDestination] = useState('Mumbai');
  const [date, setDate] = useState('08/18/2026');
  const navigate = useNavigate();
  
  // Animation state removed for stability

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/login');
  };

  return (
    <div className="relative min-h-screen bg-slate-900 overflow-hidden font-sans selection:bg-blue-500/30">


      <div className="min-h-screen bg-white relative z-10">
        {/* Top Navbar */}
        <header className="h-[72px] px-8 flex items-center justify-between bg-white relative z-50 shadow-sm">
          <div className="flex-1 flex justify-start">
            <Link to="/" className="flex items-center space-x-2">
              <Plane className="w-6 h-6 text-[#2b6cb0] rotate-[-45deg]" />
              <span className="text-xl font-bold text-[#2b6cb0]">AeroVerse</span>
            </Link>
          </div>
          
          <nav className="hidden md:flex flex-1 items-center justify-center space-x-8 font-semibold text-[13px] text-slate-600">
            <a href="#" className="hover:text-blue-600 transition-colors">Book Flight</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Flight Status</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Destinations</a>
          </nav>

          <div className="flex-1 flex justify-end items-center space-x-6 text-[14px]">
            <button className="text-slate-500 hover:text-slate-800 transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <div className="flex items-center space-x-5">
              <Link to="/login" className="flex items-center text-slate-600 hover:text-slate-900 font-semibold transition-colors">
                <User className="w-4 h-4 mr-1.5" /> Sign In
              </Link>
              <Link to="/register" className="px-5 py-2 bg-[#1d4ed8] hover:bg-blue-700 text-white rounded-full font-semibold transition-colors">
                Sign Up
              </Link>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <main className="relative w-full h-[650px] flex items-center justify-center">
          {/* Background Image with Blue Tint Overlay */}
          <div className="absolute inset-0 z-0 bg-[#2e59a8]">
            <img 
              src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop" 
              alt="Airplane wing in clouds" 
              className="w-full h-full object-cover mix-blend-overlay opacity-80"
            />
            {/* Heavy blue gradient to perfectly match screenshot tint */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#1e40af]/80 to-[#1e3a8a]/90 mix-blend-multiply"></div>
          </div>

          {/* Hero Content */}
          <div className="relative z-10 text-center px-4 w-full max-w-5xl -mt-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0 }}
            >
              <h1 className="text-5xl md:text-[64px] font-extrabold text-white mb-6 tracking-tight drop-shadow-sm">
                Fly Smarter. <span className="text-[#82b4ff]">Manage Better.</span>
              </h1>
              <p className="text-base md:text-lg text-blue-50/90 max-w-[600px] mx-auto mb-14 leading-relaxed font-medium">
                Experience the next generation of airline travel. Premium service, seamless booking, and unmatched comfort.
              </p>
            </motion.div>

            {/* Floating Search Bar */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-[24px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] mx-auto"
            >
              <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-3">
                <div className="flex-1 relative">
                  <Plane className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#3b82f6] rotate-45" />
                  <input 
                    type="text" 
                    value={origin}
                    onChange={e => setOrigin(e.target.value)}
                    className="w-full h-12 pl-12 pr-4 bg-[#f8fafc] border-none rounded-xl text-slate-800 text-[15px] font-semibold outline-none focus:ring-2 focus:ring-[#3b82f6] transition-all"
                  />
                </div>
                <div className="flex-1 relative">
                  <Plane className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#3b82f6] rotate-[135deg]" />
                  <input 
                    type="text" 
                    value={destination}
                    onChange={e => setDestination(e.target.value)}
                    className="w-full h-12 pl-12 pr-4 bg-[#f8fafc] border-none rounded-xl text-slate-800 text-[15px] font-semibold outline-none focus:ring-2 focus:ring-[#3b82f6] transition-all"
                  />
                </div>
                <div className="flex-1 relative">
                  <input 
                    type="text" 
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    className="w-full h-12 pl-4 pr-12 bg-[#f8fafc] border-none rounded-xl text-slate-800 text-[15px] font-semibold outline-none focus:ring-2 focus:ring-[#3b82f6] transition-all"
                  />
                  <CalendarIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                </div>
                <button type="submit" className="md:w-[200px] h-12 bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-[15px] font-bold rounded-xl transition-colors shadow-lg flex items-center justify-center">
                  <Search className="w-4 h-4 mr-2" /> Search Flights
                </button>
              </form>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}

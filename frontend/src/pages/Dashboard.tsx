import { useState, useEffect } from 'react';
import { Plane, Calendar, CreditCard, Award, ArrowUpRight, PlaneTakeoff, CloudRain, Sun, Cloud, ThermometerSun, Shield } from 'lucide-react';
import api from '../services/api';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalFlights: 0,
    upcomingFlights: 0,
    milesFlown: 0,
    totalSpent: 0,
    frequentFlyerTier: 'BRONZE',
    milesToNextTier: 5000
  });
  const [recentBookings, setRecentBookings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, bookingsRes] = await Promise.all([
          api.get('/dashboard/stats'),
          api.get('/bookings/my-bookings')
        ]);
        setStats(statsRes.data);
        setRecentBookings(bookingsRes.data.slice(0, 3)); // Show top 3 recent
      } catch (error) {
        console.error('Error fetching dashboard data', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const statCards = [
    { label: 'Total Flights', value: stats.totalFlights.toString(), icon: Plane, change: '+12%', bgClass: 'bg-blue-50', textClass: 'text-blue-600' },
    { label: 'Upcoming', value: stats.upcomingFlights.toString(), icon: Calendar, change: '+2', bgClass: 'bg-indigo-50', textClass: 'text-indigo-600' },
    { label: 'Miles Flown', value: stats.milesFlown.toLocaleString(), icon: Award, change: '+2,400', bgClass: 'bg-emerald-50', textClass: 'text-emerald-600' },
    { label: 'Total Spent', value: `$${stats.totalSpent.toLocaleString()}`, icon: CreditCard, change: '+18%', bgClass: 'bg-violet-50', textClass: 'text-violet-600' },
  ];

  if (isLoading) {
    return <div className="p-8 text-center text-slate-500 font-medium dark:text-slate-400">Loading your dashboard...</div>;
  }

  // Calculate Progress
  const totalTierMiles = stats.milesFlown + stats.milesToNextTier;
  const progressPercent = totalTierMiles === 0 ? 0 : (stats.milesFlown / totalTierMiles) * 100;
  
  // Tier Colors
  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'PLATINUM': return 'bg-slate-900 text-slate-100 ring-slate-400';
      case 'GOLD': return 'bg-amber-100 text-amber-700 ring-amber-400';
      case 'SILVER': return 'bg-slate-200 text-slate-700 ring-slate-400';
      default: return 'bg-orange-50 text-orange-700 ring-orange-300';
    }
  };

  // Mock Weather for upcoming flight
  const upcomingFlight = recentBookings.find(b => new Date(b.flight.departureTime) > new Date());
  const destCity = upcomingFlight?.flight?.arrivalAirport?.city || "Unknown";
  // Random mock weather based on city length to keep it consistent
  const weathers = [
    { icon: Sun, text: 'Sunny', temp: '26°C', color: 'text-amber-500' },
    { icon: Cloud, text: 'Partly Cloudy', temp: '19°C', color: 'text-slate-500' },
    { icon: CloudRain, text: 'Light Rain', temp: '14°C', color: 'text-blue-500' }
  ];
  const weather = weathers[destCity.length % weathers.length];

  return (
    <div className="space-y-8 max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 pb-24">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Welcome Back!</h1>
          <p className="text-slate-500 dark:text-slate-400">Here's a summary of your travel activity.</p>
        </div>
        
        {/* Tier Badge */}
        <div className={`px-4 py-2 rounded-xl flex items-center space-x-2 ring-1 shadow-sm backdrop-blur-md ${getTierColor(stats.frequentFlyerTier)}`}>
          <Shield className="w-5 h-5" />
          <span className="font-bold tracking-wide">{stats.frequentFlyerTier} MEMBER</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
          <div key={i} className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/50">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.bgClass} ${stat.textClass}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg flex items-center border border-emerald-100 dark:bg-emerald-900/30 dark:border-emerald-800">
                {stat.change} <ArrowUpRight className="w-3 h-3 ml-0.5" />
              </span>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Flights */}
        <div className="lg:col-span-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/50 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">Recent Bookings</h2>
            <Link to="/dashboard/bookings" className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700">View All</Link>
          </div>
          
          {recentBookings.length === 0 ? (
            <div className="text-center py-12">
              <PlaneTakeoff className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
              <p className="text-slate-500 dark:text-slate-400 font-medium mb-4">You have no bookings yet.</p>
              <Link to="/dashboard/search" className="inline-block px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors shadow-sm">
                Book a Flight
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {recentBookings.map((booking, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-50/50 dark:bg-slate-800/50 rounded-xl transition-colors border border-slate-100 dark:border-slate-700 hover:border-blue-300 hover:shadow-sm cursor-pointer group gap-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-lg flex items-center justify-center p-2 border border-slate-200 dark:border-slate-600 shadow-sm">
                      <img src={booking.flight.airline?.logoUrl} alt={booking.flight.airline?.name} className="w-full h-full object-contain dark:invert" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{booking.flight.departureAirport?.iataCode} → {booking.flight.arrivalAirport?.iataCode}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{new Date(booking.flight.departureTime).toLocaleDateString()} • {booking.seatClass} Class</p>
                    </div>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className={`inline-block px-3 py-1 rounded-full text-[10px] uppercase font-bold border mb-1 ${
                      booking.status === 'CONFIRMED' ? 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:border-emerald-800' :
                      booking.status === 'CANCELLED' ? 'bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:border-red-800' :
                      'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-700 dark:text-slate-300'
                    }`}>
                      {booking.status}
                    </span>
                    <p className="text-sm font-bold text-slate-800 dark:text-white">${booking.totalPrice}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          {/* Loyalty Progress */}
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/50 p-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">AeroVerse Loyalty</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Earn miles and unlock exclusive perks.</p>
            
            <div className="mb-2 flex justify-between text-sm font-bold">
              <span className="text-slate-700 dark:text-slate-200">{stats.milesFlown.toLocaleString()} mi</span>
              <span className="text-blue-600 dark:text-blue-400">{totalTierMiles.toLocaleString()} mi</span>
            </div>
            <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-3">
              <div className="h-full bg-blue-600 rounded-full transition-all duration-1000" style={{ width: `${progressPercent}%` }}></div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium text-center">
              {stats.milesToNextTier === 0 ? "You've reached the highest tier!" : `${stats.milesToNextTier.toLocaleString()} miles to next tier`}
            </p>
          </div>

          {/* Live Weather Widget */}
          {upcomingFlight && destCity !== 'Unknown' && (
            <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl shadow-lg border border-blue-400 p-6 text-white relative overflow-hidden">
              <div className="absolute right-0 top-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
                <weather.icon className="w-48 h-48" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center space-x-2 mb-1 opacity-90">
                  <ThermometerSun className="w-4 h-4" />
                  <span className="text-sm font-semibold uppercase tracking-wider">Destination Weather</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">{destCity}</h3>
                
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-5xl font-light mb-1">{weather.temp}</p>
                    <p className="text-sm font-medium">{weather.text}</p>
                  </div>
                  <weather.icon className="w-12 h-12" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

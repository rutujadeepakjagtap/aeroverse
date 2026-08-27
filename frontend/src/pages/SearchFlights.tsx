import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRightLeft, ChevronDown, CheckSquare, Tag, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const DEALS = [
  {
    city: 'Dubai',
    country: 'United Arab Emirates',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&auto=format&fit=crop&q=80',
    flights: [
      { date: 'Tue, 12 Sep', route: 'JFK - DXB', airline: 'Emirates', type: 'Direct' },
      { date: 'Wed, 20 Sep', route: 'DXB - JFK', airline: 'Emirates', type: 'Direct' }
    ],
    price: '$850',
    originalPrice: '$1,200',
    badge: 'Flash Sale'
  },
  {
    city: 'Paris',
    country: 'France',
    image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&auto=format&fit=crop&q=80',
    flights: [
      { date: 'Fri, 15 Sep', route: 'JFK - CDG', airline: 'Air France', type: 'Direct' },
      { date: 'Sun, 24 Sep', route: 'CDG - JFK', airline: 'Air France', type: 'Direct' }
    ],
    price: '$420',
    originalPrice: null,
    badge: 'Popular'
  },
  {
    city: 'Tokyo',
    country: 'Japan',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&auto=format&fit=crop&q=80',
    flights: [
      { date: 'Mon, 02 Oct', route: 'LAX - NRT', airline: 'ANA', type: 'Direct' },
      { date: 'Fri, 13 Oct', route: 'NRT - LAX', airline: 'ANA', type: 'Direct' }
    ],
    price: '$940',
    originalPrice: '$1,100',
    badge: '-15% Off'
  },
  {
    city: 'Santorini',
    country: 'Greece',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&auto=format&fit=crop&q=80',
    flights: [
      { date: 'Wed, 06 Sep', route: 'LHR - JTR', airline: 'British Airways', type: '1 Stop' },
      { date: 'Wed, 13 Sep', route: 'JTR - LHR', airline: 'British Airways', type: '1 Stop' }
    ],
    price: '$290',
    originalPrice: null,
    badge: null
  },
  {
    city: 'Maldives',
    country: 'Maldives',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&auto=format&fit=crop&q=80',
    flights: [
      { date: 'Sat, 11 Nov', route: 'DXB - MLE', airline: 'Emirates', type: 'Direct' },
      { date: 'Sat, 18 Nov', route: 'MLE - DXB', airline: 'Emirates', type: 'Direct' }
    ],
    price: '$1,150',
    originalPrice: '$1,800',
    badge: 'Best Value'
  },
  {
    city: 'Rome',
    country: 'Italy',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&auto=format&fit=crop&q=80',
    flights: [
      { date: 'Thu, 14 Sep', route: 'JFK - FCO', airline: 'Delta', type: 'Direct' },
      { date: 'Thu, 21 Sep', route: 'FCO - JFK', airline: 'Delta', type: 'Direct' }
    ],
    price: '$580',
    originalPrice: null,
    badge: null
  }
];

export default function SearchFlights() {
  const [origin, setOrigin] = useState('DXB');
  const [destination, setDestination] = useState('JFK');
  const [departDate, setDepartDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [flights, setFlights] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searched, setSearched] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    setSearched(true);
    
    try {
      const response = await api.get(`/flights/search?origin=${origin}&destination=${destination}&date=${departDate}`);
      setFlights(response.data);
    } catch (error) {
      console.error('Error fetching flights:', error);
      try {
          const all = await api.get('/flights');
          setFlights(all.data);
      } catch(e) {}
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="w-full pb-24">
      {/* Skyscanner style Hero Section */}
      <div className="relative w-full bg-[#001730] overflow-hidden min-h-[400px] flex flex-col justify-center px-4 sm:px-8 lg:px-12 pt-12 pb-24">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
        <div className="relative z-10 w-full max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight max-w-3xl leading-tight drop-shadow-lg">
            The best flight offers from anywhere, to everywhere
          </h1>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#02122c] rounded-xl p-4 shadow-2xl border border-slate-700/50"
          >
            <form onSubmit={handleSearch}>
              {/* Top Filters */}
              <div className="flex items-center space-x-4 mb-4 text-sm text-white">
                <button type="button" className="flex items-center space-x-1 hover:text-blue-300 transition-colors">
                  <span className="font-medium">Return</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                <button type="button" className="flex items-center space-x-1 hover:text-blue-300 transition-colors">
                  <span className="font-medium">1 Adult, Economy</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>

              {/* Main Search Inputs */}
              <div className="flex flex-col md:flex-row gap-1">
                
                {/* From / To (With Swap) */}
                <div className="flex flex-col md:flex-row flex-1 relative bg-white rounded-t-lg md:rounded-l-lg md:rounded-tr-none overflow-hidden">
                  <div className="flex-1 relative border-b md:border-b-0 md:border-r border-slate-300 hover:bg-slate-50 transition-colors cursor-text">
                    <label className="absolute top-1.5 left-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">From</label>
                    <input
                      type="text"
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value.toUpperCase())}
                      className="w-full pt-6 pb-2 px-4 bg-transparent text-slate-900 font-bold outline-none uppercase placeholder:text-slate-400 placeholder:font-normal text-lg"
                      placeholder="Country, city or airport"
                      required
                    />
                  </div>
                  
                  {/* Swap Button */}
                  <div 
                    className="absolute left-[50%] top-[50%] -translate-x-1/2 -translate-y-1/2 z-10 hidden md:flex items-center justify-center w-8 h-8 bg-white border border-slate-300 rounded-full shadow-sm hover:bg-slate-100 hover:scale-110 transition-all cursor-pointer text-blue-600"
                    onClick={() => { const temp = origin; setOrigin(destination); setDestination(temp); }}
                  >
                    <ArrowRightLeft className="w-4 h-4" />
                  </div>

                  <div className="flex-1 relative hover:bg-slate-50 transition-colors cursor-text">
                    <label className="absolute top-1.5 left-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">To</label>
                    <input
                      type="text"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value.toUpperCase())}
                      className="w-full pt-6 pb-2 px-4 bg-transparent text-slate-900 font-bold outline-none uppercase placeholder:text-slate-400 placeholder:font-normal text-lg"
                      placeholder="Country, city or airport"
                      required
                    />
                  </div>
                </div>

                {/* Dates */}
                <div className="flex flex-1 bg-white md:rounded-none overflow-hidden">
                   <div className="flex-1 relative border-r border-slate-300 hover:bg-slate-50 transition-colors cursor-text">
                    <label className="absolute top-1.5 left-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Depart</label>
                    <input
                      type="date"
                      value={departDate}
                      onChange={(e) => setDepartDate(e.target.value)}
                      className="w-full pt-6 pb-2 px-4 bg-transparent text-slate-900 font-medium outline-none text-lg"
                      required
                    />
                  </div>
                  <div className="flex-1 relative hover:bg-slate-50 transition-colors cursor-text">
                    <label className="absolute top-1.5 left-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Return</label>
                    <input
                      type="date"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="w-full pt-6 pb-2 px-4 bg-transparent text-slate-900 font-medium outline-none text-lg text-slate-400"
                    />
                  </div>
                </div>

                {/* Search Button */}
                <button
                  type="submit"
                  disabled={isSearching}
                  className="w-full md:w-32 bg-[#0052cc] hover:bg-[#0047b3] active:scale-95 text-white font-bold text-lg rounded-b-lg md:rounded-r-lg md:rounded-bl-none transition-all py-4 md:py-0 shadow-lg"
                >
                  {isSearching ? '...' : 'Search'}
                </button>
              </div>

              {/* Bottom Checkboxes */}
              <div className="flex items-center space-x-6 mt-4 text-sm text-white">
                <label className="flex items-center space-x-2 cursor-pointer group">
                  <div className="w-4 h-4 bg-white rounded-sm flex items-center justify-center">
                    <CheckSquare className="w-5 h-5 text-blue-600 absolute" />
                  </div>
                  <span className="group-hover:text-blue-200 transition-colors">Add nearby airports</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer group">
                  <div className="w-4 h-4 bg-white/20 border border-white/40 rounded-sm group-hover:bg-white/30 transition-colors"></div>
                  <span className="group-hover:text-blue-200 transition-colors">Direct flights</span>
                </label>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {!searched ? (
          <div>
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2 flex items-center">
                  <Sparkles className="w-6 h-6 text-amber-500 mr-2" />
                  Trending flight deals from {origin}
                </h2>
                <p className="text-slate-600 text-lg max-w-2xl">
                  Looking for a cheap last-minute deal or the best return flight? Find the lowest prices on one-way and return tickets to these top destinations.
                </p>
              </div>
            </div>
            
            {/* Filter Chips */}
            <div className="flex flex-wrap gap-2 mb-8">
              <button className="px-5 py-2.5 bg-[#02122c] text-white text-sm font-bold rounded-xl shadow-sm hover:bg-[#001730] transition-colors">Show all</button>
              <button className="px-5 py-2.5 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400 text-sm font-medium rounded-xl transition-all">Return</button>
              <button className="px-5 py-2.5 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400 text-sm font-medium rounded-xl transition-all">One way</button>
              <button className="px-5 py-2.5 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400 text-sm font-medium rounded-xl transition-all">Direct</button>
              <button className="px-5 py-2.5 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400 text-sm font-medium rounded-xl transition-all">Latest deals</button>
            </div>

            {/* Deal Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {DEALS.map((deal, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={idx} 
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer flex flex-col group relative"
                >
                  {/* Badges */}
                  {deal.badge && (
                    <div className="absolute top-4 left-4 z-10 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center">
                      <Tag className="w-3 h-3 mr-1" />
                      {deal.badge}
                    </div>
                  )}

                  <div className="h-56 overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent z-[1]"></div>
                    <img src={deal.image} alt={deal.city} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" />
                    <div className="absolute bottom-4 left-4 z-10">
                      <h3 className="text-2xl font-bold text-white leading-tight drop-shadow-md">{deal.city}</h3>
                      <p className="text-sm text-slate-200 font-medium drop-shadow-md">{deal.country}</p>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1 bg-white relative">
                    <div className="space-y-5 flex-1">
                      {deal.flights.map((f, i) => (
                        <div key={i} className="flex justify-between items-start">
                          <div className="flex space-x-3">
                            <div className="w-8 h-8 mt-0.5 bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-center shadow-sm">
                              <span className="text-[10px] font-bold text-slate-600">{f.airline.substring(0, 2).toUpperCase()}</span>
                            </div>
                            <div>
                              <p className="text-sm font-bold text-slate-900">{f.date}</p>
                              <p className="text-xs font-medium text-slate-500">{f.route} • {f.airline}</p>
                            </div>
                          </div>
                          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-100">{f.type}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 pt-5 border-t border-slate-100 flex items-end justify-between">
                      <div>
                         {deal.originalPrice && (
                           <span className="text-sm text-slate-400 line-through mr-2 font-medium">{deal.originalPrice}</span>
                         )}
                         <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Return from</p>
                      </div>
                      <span className="text-2xl font-bold text-blue-600 group-hover:text-blue-700 transition-colors flex items-center">
                        {deal.price} <ChevronDown className="w-5 h-5 ml-1 -rotate-90 opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          /* Search Results */
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Search Results: {origin} to {destination}
            </h2>
            
            {flights.length === 0 && !isSearching ? (
               <div className="text-center py-12 bg-white rounded-xl border border-slate-200">
                 <p className="text-slate-600 text-lg font-medium">No flights found for this route and date.</p>
               </div>
            ) : (
              <div className="grid gap-4">
                {flights.map((flight, index) => (
                  <motion.div
                    key={flight.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className="flex items-center space-x-6 w-full md:w-auto mb-4 md:mb-0">
                      <div className="w-12 h-12">
                        <img 
                          src={flight.airline?.logoUrl} 
                          alt={flight.airline?.name} 
                          className="w-full h-full object-contain"
                          onError={(e: any) => { e.target.src = 'https://via.placeholder.com/48?text=AIR' }}
                        />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900">{flight.airline?.name}</h3>
                        <p className="text-sm text-slate-500">Flight {flight.flightNumber}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-8 flex-1 justify-center w-full md:w-auto mb-4 md:mb-0">
                      <div className="text-right">
                        <p className="text-2xl font-bold text-slate-900">{new Date(flight.departureTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                        <p className="text-sm text-slate-500">{flight.departureAirport?.iataCode}</p>
                      </div>
                      
                      <div className="flex flex-col items-center px-4 w-32">
                        <p className="text-xs text-slate-400 mb-1">Direct</p>
                        <div className="w-full h-[2px] bg-slate-300 relative"></div>
                      </div>

                      <div className="text-left">
                        <p className="text-2xl font-bold text-slate-900">{new Date(flight.arrivalTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                        <p className="text-sm text-slate-500">{flight.arrivalAirport?.iataCode}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-6 w-full md:w-auto justify-between md:justify-end">
                      <div className="text-right">
                        <p className="text-2xl font-bold text-slate-900">${flight.economyPrice}</p>
                        <p className="text-xs text-slate-500">Economy</p>
                      </div>
                      <button 
                        onClick={() => navigate(`/dashboard/book/${flight.id}`)}
                        className="h-12 px-8 bg-[#0052cc] hover:bg-[#0047b3] text-white rounded-lg transition-colors font-bold"
                      >
                        Select
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

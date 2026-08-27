import { useState, useEffect } from 'react';
import { Plane, Calendar, CheckCircle2 } from 'lucide-react';
import api from '../services/api';
import { motion } from 'framer-motion';

export default function MyBookings() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await api.get('/bookings/my-bookings');
        setBookings(response.data);
      } catch (error) {
        console.error('Failed to fetch bookings', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchBookings();
  }, []);

  if (isLoading) {
    return <div className="p-8 text-center text-slate-500">Loading your bookings...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8 pb-24">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">My Bookings</h1>
        <p className="text-slate-500">Manage all your upcoming and past flights.</p>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <Plane className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-800 mb-2">No bookings found</h3>
          <p className="text-slate-500 mb-6">You haven't booked any flights yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {bookings.map((booking, idx) => (
            <motion.div 
              key={booking.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col md:flex-row">
                {/* Left side: Flight Info */}
                <div className="flex-1 p-6 border-b md:border-b-0 md:border-r border-slate-200 border-dashed relative">
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8">
                        <img src={booking.flight.airline?.logoUrl} alt={booking.flight.airline?.name} className="w-full h-full object-contain" />
                      </div>
                      <span className="font-bold text-slate-800">{booking.flight.airline?.name}</span>
                    </div>
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-full border border-emerald-200 flex items-center">
                      <CheckCircle2 className="w-3 h-3 mr-1" /> {booking.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-3xl font-bold text-slate-900">{booking.flight.departureAirport?.iataCode}</p>
                      <p className="text-sm text-slate-500">{new Date(booking.flight.departureTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                    </div>
                    
                    <div className="flex-1 px-8 flex flex-col items-center">
                      <p className="text-xs font-medium text-slate-400 mb-2">Flight {booking.flight.flightNumber}</p>
                      <div className="w-full relative flex items-center justify-center">
                        <div className="absolute w-full h-[2px] bg-slate-200"></div>
                        <Plane className="w-5 h-5 text-blue-600 relative z-10 bg-white px-1" />
                      </div>
                      <p className="text-xs font-medium text-slate-400 mt-2">Direct</p>
                    </div>

                    <div className="text-right">
                      <p className="text-3xl font-bold text-slate-900">{booking.flight.arrivalAirport?.iataCode}</p>
                      <p className="text-sm text-slate-500">{new Date(booking.flight.arrivalTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                    </div>
                  </div>
                </div>

                {/* Right side: Ticket Info */}
                <div className="w-full md:w-64 bg-slate-50 p-6 flex flex-col justify-center relative">
                  <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-slate-50 rounded-full border-r border-slate-200 hidden md:block"></div>
                  
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">Date</p>
                      <p className="font-bold text-slate-800 flex items-center">
                        <Calendar className="w-4 h-4 mr-2 text-slate-400" />
                        {new Date(booking.flight.departureTime).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">Seats</p>
                      <p className="font-bold text-slate-800">{booking.seatNumbers}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">Booking Reference</p>
                      <p className="font-bold text-blue-600 tracking-wider">{booking.bookingReference}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

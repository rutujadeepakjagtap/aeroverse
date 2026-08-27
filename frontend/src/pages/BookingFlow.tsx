import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plane, Users, CreditCard, CheckCircle2, ChevronRight, User, Mail, ShieldCheck, Briefcase, Coffee } from 'lucide-react';
import api from '../services/api';
import { toast } from 'react-toastify';
import { QRCodeSVG } from 'qrcode.react';

const SEAT_ROWS = 20;
const SEATS_PER_ROW = 6; // ABC DEF

export default function BookingFlow() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [flight, setFlight] = useState<any>(null);
  const [step, setStep] = useState(1);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  
  // Add-ons
  const [baggageCount, setBaggageCount] = useState(0);
  const [mealPreference, setMealPreference] = useState('Standard');
  
  // Passenger
  const [passengerDetails, setPassengerDetails] = useState({ name: '', email: '', passport: '' });
  
  // State
  const [isProcessing, setIsProcessing] = useState(false);
  const [bookingReference, setBookingReference] = useState('');

  useEffect(() => {
    const fetchFlight = async () => {
      try {
        const response = await api.get(`/flights/${id}`);
        setFlight(response.data);
      } catch (error) {
        toast.error('Flight not found');
        navigate('/dashboard/search');
      }
    };
    fetchFlight();
  }, [id, navigate]);

  const getSeatClass = (seatId: string) => {
    const row = parseInt(seatId);
    if (row <= 2) return 'FIRST';
    if (row <= 5) return 'BUSINESS';
    return 'ECONOMY';
  };

  const getSeatColor = (seatId: string, isSelected: boolean, isTaken: boolean) => {
    if (isTaken) return 'bg-slate-200 text-slate-400 cursor-not-allowed';
    const sClass = getSeatClass(seatId);
    if (isSelected) {
      if (sClass === 'FIRST') return 'bg-amber-500 text-white ring-2 ring-amber-500 ring-offset-2';
      if (sClass === 'BUSINESS') return 'bg-purple-600 text-white ring-2 ring-purple-600 ring-offset-2';
      return 'bg-blue-600 text-white ring-2 ring-blue-600 ring-offset-2';
    }
    if (sClass === 'FIRST') return 'bg-amber-50 border border-amber-200 text-amber-700 hover:bg-amber-100';
    if (sClass === 'BUSINESS') return 'bg-purple-50 border border-purple-200 text-purple-700 hover:bg-purple-100';
    return 'bg-white border border-slate-300 text-slate-600 hover:border-blue-400 hover:bg-blue-50';
  };

  const toggleSeat = (seatId: string) => {
    const seatClass = getSeatClass(seatId);
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
    } else {
      if (selectedSeats.length > 0 && getSeatClass(selectedSeats[0]) !== seatClass) {
        toast.warning('All seats in a single booking must be in the same class.');
        return;
      }
      if (selectedSeats.length >= 4) {
        toast.warning('Maximum 4 seats allowed per booking');
        return;
      }
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const handleBooking = async () => {
    setIsProcessing(true);
    try {
      const payload = {
        flightId: id,
        selectedSeats,
        seatClass: selectedSeats.length > 0 ? getSeatClass(selectedSeats[0]) : 'ECONOMY',
        baggageCount,
        mealPreference,
        passengerName: passengerDetails.name,
        passengerEmail: passengerDetails.email,
        passengerPassport: passengerDetails.passport
      };
      const response = await api.post('/bookings', payload);
      setBookingReference(response.data.bookingReference);
      setStep(5); // Success
      toast.success('Booking confirmed!');
    } catch (error) {
      toast.error('Failed to process booking');
    } finally {
      setIsProcessing(false);
    }
  };

  if (!flight) return <div className="p-8 text-center">Loading flight details...</div>;

  const basePrice = flight.economyPrice || 250;
  const currentClass = selectedSeats.length > 0 ? getSeatClass(selectedSeats[0]) : 'ECONOMY';
  
  let seatPrice = basePrice;
  if (currentClass === 'FIRST') seatPrice = basePrice * 5;
  if (currentClass === 'BUSINESS') seatPrice = basePrice * 3;

  const seatsTotal = seatPrice * (selectedSeats.length || 0);
  const baggageTotal = baggageCount * 50;
  const totalPrice = seatsTotal + baggageTotal;

  return (
    <div className="max-w-6xl mx-auto pb-24 p-4 sm:p-6 lg:p-8">
      {/* Flight Summary Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-6">
          <div className="w-16 h-16 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center p-2">
            <img src={flight.airline?.logoUrl} alt={flight.airline?.name} className="w-full h-full object-contain" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">{flight.departureAirport?.iataCode} to {flight.arrivalAirport?.iataCode}</h2>
            <p className="text-slate-500 font-medium">{flight.airline?.name} • Flight {flight.flightNumber}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-slate-500">Departure</p>
          <p className="text-xl font-bold text-slate-800">
            {new Date(flight.departureTime).toLocaleDateString()} at {new Date(flight.departureTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
          </p>
        </div>
      </div>

      {/* Progress Stepper */}
      <div className="flex items-center justify-center mb-12 flex-wrap gap-2">
        {[
          { num: 1, label: 'Seats', icon: Plane },
          { num: 2, label: 'Add-ons', icon: Briefcase },
          { num: 3, label: 'Passenger', icon: Users },
          { num: 4, label: 'Payment', icon: CreditCard },
          { num: 5, label: 'Done', icon: CheckCircle2 }
        ].map((s, i) => (
          <div key={s.num} className="flex items-center">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${step >= s.num ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'} transition-colors`}>
              <s.icon className="w-5 h-5" />
            </div>
            {i < 4 && (
              <div className={`w-8 sm:w-12 md:w-16 h-1 mx-2 rounded-full ${step > s.num ? 'bg-blue-600' : 'bg-slate-100'}`} />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Seat Selection */}
      {step === 1 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm overflow-hidden flex justify-center">
            <div className="w-full max-w-sm bg-slate-50 rounded-[100px_100px_40px_40px] border border-slate-200 p-8 shadow-inner relative">
              <div className="text-center mb-8 font-bold text-slate-400 tracking-widest uppercase text-sm">Cockpit</div>
              <div className="space-y-4">
                {Array.from({ length: SEAT_ROWS }).map((_, rowIndex) => (
                  <div key={rowIndex} className="flex justify-center space-x-2 relative">
                    {/* Row Markers */}
                    {rowIndex === 0 && <div className="absolute -left-12 top-1 text-xs font-bold text-amber-500 uppercase rotate-[-90deg]">First</div>}
                    {rowIndex === 2 && <div className="absolute -left-14 top-1 text-xs font-bold text-purple-500 uppercase rotate-[-90deg]">Business</div>}
                    {rowIndex === 5 && <div className="absolute -left-14 top-1 text-xs font-bold text-blue-500 uppercase rotate-[-90deg]">Economy</div>}
                    
                    {Array.from({ length: SEATS_PER_ROW }).map((_, colIndex) => {
                      const isAisle = colIndex === 2;
                      const seatLetter = String.fromCharCode(65 + colIndex);
                      const seatId = `${rowIndex + 1}${seatLetter}`;
                      const isSelected = selectedSeats.includes(seatId);
                      const isTaken = (rowIndex * colIndex) % 7 === 0 && rowIndex !== 0;

                      return (
                        <div key={seatId} className="flex">
                          <button
                            disabled={isTaken}
                            onClick={() => toggleSeat(seatId)}
                            className={`w-10 h-10 rounded-t-xl rounded-b-md flex items-center justify-center text-xs font-bold transition-all shadow-sm ${getSeatColor(seatId, isSelected, isTaken)}`}
                          >
                            {seatId}
                          </button>
                          {isAisle && <div className="w-6" />} {/* Aisle space */}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="w-full lg:w-80">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm sticky top-24">
              <h3 className="text-xl font-bold text-slate-800 mb-4">Seat Selection</h3>
              
              <div className="flex flex-col gap-2 mb-6">
                <div className="flex items-center text-sm"><div className="w-3 h-3 rounded-full bg-amber-500 mr-2"></div> First Class (${basePrice * 5})</div>
                <div className="flex items-center text-sm"><div className="w-3 h-3 rounded-full bg-purple-500 mr-2"></div> Business (${basePrice * 3})</div>
                <div className="flex items-center text-sm"><div className="w-3 h-3 rounded-full bg-blue-500 mr-2"></div> Economy (${basePrice})</div>
              </div>

              <div className="space-y-3 mb-6">
                {selectedSeats.length === 0 ? (
                  <p className="text-slate-500 text-sm italic">Please select your seats.</p>
                ) : (
                  selectedSeats.map(seat => (
                    <div key={seat} className="flex justify-between items-center bg-slate-50 px-4 py-3 rounded-xl border border-slate-100">
                      <span className="font-bold text-slate-700">Seat {seat}</span>
                      <span className="font-semibold text-slate-700">${seatPrice}</span>
                    </div>
                  ))
                )}
              </div>
              <div className="border-t border-slate-100 pt-4 mb-6 flex justify-between items-end">
                <span className="text-slate-500 font-medium">Subtotal</span>
                <span className="text-3xl font-bold text-slate-900">${seatsTotal}</span>
              </div>
              <button 
                disabled={selectedSeats.length === 0}
                onClick={() => setStep(2)}
                className="w-full h-12 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl transition-colors disabled:opacity-50 flex items-center justify-center"
              >
                Continue <ChevronRight className="w-5 h-5 ml-1" />
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Step 2: Add-ons */}
      {step === 2 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Customize your journey</h3>
            
            {/* Baggage */}
            <div className="mb-10">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-blue-100 rounded-lg"><Briefcase className="w-6 h-6 text-blue-600"/></div>
                <h4 className="text-lg font-bold text-slate-800">Extra Baggage</h4>
              </div>
              <p className="text-slate-500 mb-4">1x Personal item and 1x Carry-on are included. Need more?</p>
              
              <div className="flex items-center space-x-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="flex-1">
                  <span className="font-semibold text-slate-800 block">Checked Bag (23kg)</span>
                  <span className="text-sm text-slate-500">$50 per bag</span>
                </div>
                <div className="flex items-center space-x-4 bg-white border border-slate-200 rounded-lg p-1">
                  <button onClick={() => setBaggageCount(Math.max(0, baggageCount - 1))} className="w-8 h-8 flex items-center justify-center rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold">-</button>
                  <span className="font-bold w-4 text-center">{baggageCount}</span>
                  <button onClick={() => setBaggageCount(baggageCount + 1)} className="w-8 h-8 flex items-center justify-center rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold">+</button>
                </div>
              </div>
            </div>

            {/* Meals */}
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-orange-100 rounded-lg"><Coffee className="w-6 h-6 text-orange-600"/></div>
                <h4 className="text-lg font-bold text-slate-800">In-Flight Meals</h4>
              </div>
              <p className="text-slate-500 mb-4">Select your dietary preference. Included in your ticket.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {['Standard', 'Vegetarian', 'Vegan', 'Halal', 'Kosher'].map(meal => (
                  <button 
                    key={meal}
                    onClick={() => setMealPreference(meal)}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${mealPreference === meal ? 'border-blue-600 bg-blue-50' : 'border-slate-200 bg-white hover:border-blue-300'}`}
                  >
                    <span className={`font-semibold block ${mealPreference === meal ? 'text-blue-700' : 'text-slate-700'}`}>{meal}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          {/* Order Summary */}
          <div className="w-full lg:w-80">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm sticky top-24">
              <h3 className="text-xl font-bold text-slate-800 mb-4">Order Summary</h3>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">{selectedSeats.length}x {currentClass} Seat</span>
                  <span className="font-semibold text-slate-800">${seatsTotal}</span>
                </div>
                {baggageCount > 0 && (
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">{baggageCount}x Checked Bag</span>
                    <span className="font-semibold text-slate-800">${baggageTotal}</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Meal</span>
                  <span className="font-semibold text-emerald-600">Included</span>
                </div>
              </div>
              <div className="border-t border-slate-100 pt-4 mb-6 flex justify-between items-end">
                <span className="text-slate-500 font-medium">Total</span>
                <span className="text-3xl font-bold text-slate-900">${totalPrice}</span>
              </div>
              
              <div className="flex space-x-3">
                <button onClick={() => setStep(1)} className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors">Back</button>
                <button onClick={() => setStep(3)} className="flex-[2] py-3 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl transition-colors">Continue</button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Step 3: Passenger Details */}
      {step === 3 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="max-w-2xl mx-auto">
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Passenger Information</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5 ml-1">Full Name</label>
                <div className="relative">
                  <User className="w-5 h-5 text-slate-400 absolute left-3 top-3.5" />
                  <input type="text" value={passengerDetails.name} onChange={e => setPassengerDetails({...passengerDetails, name: e.target.value})} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-600 font-medium" placeholder="John Doe" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5 ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-5 h-5 text-slate-400 absolute left-3 top-3.5" />
                  <input type="email" value={passengerDetails.email} onChange={e => setPassengerDetails({...passengerDetails, email: e.target.value})} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-600 font-medium" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5 ml-1">Passport Number</label>
                <div className="relative">
                  <ShieldCheck className="w-5 h-5 text-slate-400 absolute left-3 top-3.5" />
                  <input type="text" value={passengerDetails.passport} onChange={e => setPassengerDetails({...passengerDetails, passport: e.target.value.toUpperCase()})} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-600 font-medium uppercase" placeholder="A12345678" />
                </div>
              </div>
            </div>
            <div className="flex justify-between mt-8">
              <button onClick={() => setStep(2)} className="px-6 py-3 text-slate-600 font-medium hover:bg-slate-50 rounded-xl transition-colors">Back</button>
              <button onClick={() => setStep(4)} disabled={!passengerDetails.name || !passengerDetails.email || !passengerDetails.passport} className="px-8 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50">Proceed to Payment</button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Step 4: Payment */}
      {step === 4 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="max-w-2xl mx-auto">
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Secure Checkout</h3>
            <p className="text-slate-500 mb-8">Amount to pay: <strong className="text-slate-900">${totalPrice}</strong></p>
            
            <div className="bg-slate-900 rounded-2xl p-6 text-white mb-8 shadow-xl relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
              <CreditCard className="w-8 h-8 text-slate-300 mb-6" />
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1 uppercase tracking-wider">Card Number</label>
                  <input type="text" defaultValue="•••• •••• •••• 4242" className="w-full bg-transparent text-xl tracking-widest font-mono outline-none" readOnly />
                </div>
                <div className="flex gap-6">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1 uppercase tracking-wider">Expiry</label>
                    <input type="text" defaultValue="12/28" className="w-full bg-transparent font-mono outline-none" readOnly />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1 uppercase tracking-wider">CVC</label>
                    <input type="text" defaultValue="•••" className="w-full bg-transparent font-mono outline-none" readOnly />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-between mt-8">
              <button onClick={() => setStep(3)} className="px-6 py-3 text-slate-600 font-medium hover:bg-slate-50 rounded-xl transition-colors">Back</button>
              <button onClick={handleBooking} disabled={isProcessing} className="px-8 py-3 bg-slate-900 text-white font-medium rounded-xl hover:bg-slate-800 transition-colors shadow-md flex items-center">
                {isProcessing ? 'Processing...' : `Pay $${totalPrice}`}
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Step 5: Boarding Pass */}
      {step === 5 && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-emerald-600" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Booking Confirmed!</h2>
            <p className="text-slate-500">Your boarding pass is ready.</p>
          </div>

          <div className="bg-white rounded-[2rem] border border-slate-200 shadow-2xl overflow-hidden transform hover:scale-[1.02] transition-transform duration-300">
            <div className={`p-6 text-white flex justify-between items-center ${currentClass === 'FIRST' ? 'bg-amber-500' : currentClass === 'BUSINESS' ? 'bg-purple-600' : 'bg-blue-600'}`}>
              <img src={flight.airline?.logoUrl} className="h-8 brightness-0 invert" alt="logo" />
              <div className="text-right">
                <span className="font-mono bg-white/20 px-3 py-1 rounded-lg text-sm block mb-1">{flight.flightNumber}</span>
                <span className="text-xs uppercase font-bold tracking-widest">{currentClass}</span>
              </div>
            </div>
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <p className="text-4xl font-bold text-slate-900">{flight.departureAirport?.iataCode}</p>
                  <p className="text-sm text-slate-500">{flight.departureAirport?.city}</p>
                </div>
                <Plane className={`w-6 h-6 mx-4 ${currentClass === 'FIRST' ? 'text-amber-500' : currentClass === 'BUSINESS' ? 'text-purple-600' : 'text-blue-600'}`} />
                <div className="text-right">
                  <p className="text-4xl font-bold text-slate-900">{flight.arrivalAirport?.iataCode}</p>
                  <p className="text-sm text-slate-500">{flight.arrivalAirport?.city}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-8 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Passenger</p>
                  <p className="font-bold text-slate-800">{passengerDetails.name}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Seats</p>
                  <p className="font-bold text-slate-800">{selectedSeats.join(', ')}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Baggage / Meal</p>
                  <p className="font-bold text-slate-800">{baggageCount}x Bag • {mealPreference}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Booking Ref</p>
                  <p className={`font-bold ${currentClass === 'FIRST' ? 'text-amber-600' : currentClass === 'BUSINESS' ? 'text-purple-600' : 'text-blue-600'}`}>{bookingReference}</p>
                </div>
              </div>

              <div className="flex justify-center py-6 border-t border-slate-200 border-dashed relative">
                 <div className="absolute -left-10 top-[-10px] w-5 h-5 bg-slate-100 rounded-full border-r border-slate-200"></div>
                 <div className="absolute -right-10 top-[-10px] w-5 h-5 bg-slate-100 rounded-full border-l border-slate-200"></div>
                 {/* Real QR Code generated from booking reference */}
                 <QRCodeSVG value={`aeroverse://booking/${bookingReference}`} size={120} level="M" includeMargin={true} className="rounded-lg shadow-sm" />
              </div>
            </div>
          </div>
          
          <button onClick={() => navigate('/dashboard')} className="w-full mt-8 py-3 text-slate-600 font-medium hover:bg-slate-100 rounded-xl transition-colors">
            Return to Dashboard
          </button>
        </motion.div>
      )}
    </div>
  );
}

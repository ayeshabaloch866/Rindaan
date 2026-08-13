import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, Users, MapPin, CheckCircle2, Sparkles, Phone, User } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ReservationModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: new Date().toISOString().split('T')[0],
    time: '20:00',
    guests: '4 People',
    seating: 'Rooftop Bamboo Hut',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const ref = 'RND-' + Math.floor(100000 + Math.random() * 900000);
    setBookingRef(ref);
    setSubmitted(true);

    // Trigger confetti celebration
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ffc95c', '#ffb347', '#c8965a', '#ffffff']
      });
    } catch (err) {
      console.log('Confetti effect');
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-[#2e1c10] border border-[#c8965a]/40 rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl relative my-8"
        >
          {/* Top Bar Accent */}
          <div className="h-2 bg-gradient-to-r from-[#ffc95c] via-[#ffb347] to-[#c8965a]"></div>

          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-[#4a301c] text-[#bdae9e] hover:text-[#ffc95c] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="p-6 sm:p-8">
            
            {!submitted ? (
              <>
                <div className="text-center mb-6">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ffc95c]/10 text-[#ffc95c] text-xs font-semibold uppercase tracking-wider mb-2">
                    <Calendar className="w-3.5 h-3.5" /> Book Your Table
                  </div>
                  <h3 className="font-serif-header text-2xl sm:text-3xl font-bold text-[#f8f5ef]">
                    Rindaan Rooftop <span className="text-[#ffc95c]">Reservation</span>
                  </h3>
                  <p className="text-xs text-[#bdae9e] mt-1">
                    Guarantee your spot under the bamboo rafters with family & friends
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#bdae9e] uppercase mb-1">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#c8965a]" />
                        <input
                          type="text"
                          required
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-[#4a301c] border border-[#c8965a]/30 text-[#f8f5ef] placeholder-[#bdae9e]/50 focus:outline-none focus:border-[#ffc95c] text-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#bdae9e] uppercase mb-1">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#c8965a]" />
                        <input
                          type="tel"
                          required
                          placeholder="0300 1234567"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-[#4a301c] border border-[#c8965a]/30 text-[#f8f5ef] placeholder-[#bdae9e]/50 focus:outline-none focus:border-[#ffc95c] text-xs"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#bdae9e] uppercase mb-1">
                        Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#4a301c] border border-[#c8965a]/30 text-[#f8f5ef] focus:outline-none focus:border-[#ffc95c] text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#bdae9e] uppercase mb-1">
                        Time Slot (5PM - 2AM) *
                      </label>
                      <select
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#4a301c] border border-[#c8965a]/30 text-[#f8f5ef] focus:outline-none focus:border-[#ffc95c] text-xs"
                      >
                        <option value="17:30">5:30 PM (Early Evening)</option>
                        <option value="19:00">7:00 PM (Family Dinner)</option>
                        <option value="20:30">8:30 PM (Peak Hours)</option>
                        <option value="22:00">10:00 PM (Late Dinner)</option>
                        <option value="23:30">11:30 PM (Rooftop Hangout)</option>
                        <option value="01:00">1:00 AM (Midnight Tea & BBQ)</option>
                      </select>
                    </div>
                  </div>

                  {/* Guest Count & Seating */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#bdae9e] uppercase mb-1">
                        Party Size *
                      </label>
                      <select
                        value={formData.guests}
                        onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#4a301c] border border-[#c8965a]/30 text-[#f8f5ef] focus:outline-none focus:border-[#ffc95c] text-xs"
                      >
                        <option value="2 People">2 Guests (Couple / Pair)</option>
                        <option value="4 People">4 Guests (Small Family)</option>
                        <option value="6 People">6 Guests (Group)</option>
                        <option value="8+ People">8+ Guests (Large Party)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#bdae9e] uppercase mb-1">
                        Seating Preference
                      </label>
                      <select
                        value={formData.seating}
                        onChange={(e) => setFormData({ ...formData, seating: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#4a301c] border border-[#c8965a]/30 text-[#f8f5ef] focus:outline-none focus:border-[#ffc95c] text-xs"
                      >
                        <option value="Rooftop Bamboo Hut">Rooftop Bamboo Hut (Open Air)</option>
                        <option value="Family Enclosure">Family Enclosure (Cozy & Private)</option>
                        <option value="Main Ground Hall">Main Ground Hall</option>
                      </select>
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-xs font-semibold text-[#bdae9e] uppercase mb-1">
                      Special Requests (Optional)
                    </label>
                    <textarea
                      rows="2"
                      placeholder="e.g. Birthday setup, high chair needed, extra spicy BBQ preference..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-[#4a301c] border border-[#c8965a]/30 text-[#f8f5ef] placeholder-[#bdae9e]/50 focus:outline-none focus:border-[#ffc95c] text-xs resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#ffc95c] via-[#ffb347] to-[#c8965a] text-[#3b2414] font-bold text-xs uppercase tracking-wider shadow-xl hover:scale-[1.01] transition-transform flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    Confirm Table Booking
                  </button>
                </form>
              </>
            ) : (
              /* Success Confirmation Screen */
              <div className="text-center py-4 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-xl">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div>
                  <span className="text-[11px] uppercase font-bold text-[#ffc95c] tracking-widest">
                    Reservation Confirmed!
                  </span>
                  <h3 className="font-serif-header text-2xl font-bold text-[#f8f5ef] mt-1">
                    We Look Forward to Welcoming You
                  </h3>
                  <p className="text-xs text-[#bdae9e] mt-1">
                    Your table at Rindaan Cafe & Cuisine is held under reference ID:
                  </p>
                  <div className="inline-block px-4 py-1.5 rounded-full bg-[#ffc95c]/10 border border-[#ffc95c]/30 text-[#ffc95c] font-mono text-sm font-bold mt-2">
                    {bookingRef}
                  </div>
                </div>

                {/* Booking Summary Box */}
                <div className="glass-panel p-4 rounded-2xl border border-[#c8965a]/20 text-left text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[#bdae9e]">Guest Name:</span>
                    <span className="font-semibold text-[#f8f5ef]">{formData.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#bdae9e]">Date & Time:</span>
                    <span className="font-semibold text-[#ffc95c]">{formData.date} at {formData.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#bdae9e]">Party & Area:</span>
                    <span className="font-semibold text-[#f8f5ef]">{formData.guests} • {formData.seating}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#bdae9e]">Phone Contact:</span>
                    <span className="font-semibold text-[#f8f5ef]">{formData.phone}</span>
                  </div>
                </div>

                <p className="text-[11px] text-[#bdae9e] italic">
                  A SMS confirmation has been simulated for your mobile number. Tables are held for 15 minutes past reservation time.
                </p>

                <button
                  onClick={handleReset}
                  className="w-full py-3 rounded-full bg-[#4a301c] border border-[#c8965a]/40 text-[#ffc95c] font-semibold text-xs uppercase tracking-wider hover:bg-[#5c3d24] transition-colors"
                >
                  Done & Back to Website
                </button>
              </div>
            )}

          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

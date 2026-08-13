import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Navigation, MessageCircle, Calendar } from 'lucide-react';
import { CAFE_INFO } from '../data/restaurantData';

export default function LocationHours({ onOpenReservation }) {
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    CAFE_INFO.address
  )}`;

  return (
    <section id="location" className="relative py-24 bg-[#3b2414] overflow-hidden border-t border-[#c8965a]/15 bg-bamboo-poles">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ffc95c]/10 border border-[#ffc95c]/30 text-[#ffc95c] text-xs uppercase tracking-widest font-semibold mb-3"
          >
            <MapPin className="w-3.5 h-3.5 text-[#ffc95c]" />
            Find Us in Lyari
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif-header text-3xl sm:text-4xl md:text-5xl font-bold text-[#f8f5ef] tracking-tight mb-4"
          >
            Location & <span className="text-[#ffc95c] italic">Opening Hours</span>
          </motion.h2>

          <p className="text-sm sm:text-base text-[#bdae9e]">
            Join us on Ghareeb Shah Road near Ayub Store for an authentic bamboo rooftop dining experience.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Info Cards & Hours */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Address Box */}
            <div className="glass-panel p-6 rounded-3xl border border-[#c8965a]/30">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-[#ffc95c]/10 border border-[#ffc95c]/30 text-[#ffc95c] shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-[#f8f5ef] text-lg mb-1">Cafe Address</h3>
                  <p className="text-xs sm:text-sm text-[#bdae9e] leading-relaxed mb-4">
                    {CAFE_INFO.address}
                  </p>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ffc95c] text-[#3b2414] font-bold text-xs uppercase tracking-wider hover:bg-[#ffb347] transition-colors shadow-lg"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    Get Google Directions
                  </a>
                </div>
              </div>
            </div>

            {/* Operating Hours Box */}
            <div className="glass-panel p-6 rounded-3xl border border-[#c8965a]/30">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-[#ffc95c]/10 border border-[#ffc95c]/30 text-[#ffc95c] shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="w-full">
                  <h3 className="font-bold text-[#f8f5ef] text-lg mb-2">Operating Hours</h3>
                  <div className="space-y-2 text-xs sm:text-sm">
                    <div className="flex justify-between pb-2 border-b border-[#c8965a]/10">
                      <span className="text-[#bdae9e]">Monday – Sunday</span>
                      <span className="font-semibold text-[#ffc95c]">5:00 PM – 2:00 AM</span>
                    </div>
                    <div className="flex justify-between text-xs text-[#bdae9e]">
                      <span>Peak Hours</span>
                      <span className="text-[#c8965a]">8:30 PM – 11:30 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact & WhatsApp Box */}
            <div className="glass-panel p-6 rounded-3xl border border-[#c8965a]/30">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-[#ffc95c]/10 border border-[#ffc95c]/30 text-[#ffc95c] shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-[#f8f5ef] text-lg mb-1">Reservations & Inquiries</h3>
                  <p className="text-xs sm:text-sm text-[#bdae9e] mb-4">
                    Call or text us directly for group table bookings & special celebrations.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`tel:${CAFE_INFO.phone}`}
                      className="px-4 py-2 rounded-full bg-[#4a301c] border border-[#c8965a]/40 text-[#f8f5ef] text-xs font-semibold hover:border-[#ffc95c] transition-colors"
                    >
                      {CAFE_INFO.phone}
                    </a>
                    <a
                      href={`https://wa.me/${CAFE_INFO.whatsapp.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-full bg-emerald-900/60 border border-emerald-500/40 text-emerald-400 text-xs font-semibold flex items-center gap-1.5 hover:bg-emerald-900 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Reservation Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#c8965a]/20 via-[#4a301c] to-[#4a301c] border border-[#ffc95c]/30 text-center">
              <h4 className="font-bold text-lg text-[#f8f5ef] mb-2">Planning a Family Dinner?</h4>
              <p className="text-xs text-[#bdae9e] mb-4">Reserve a spot on our bamboo rooftop deck in under 60 seconds.</p>
              <button
                onClick={onOpenReservation}
                className="w-full py-3 rounded-full bg-gradient-to-r from-[#ffc95c] to-[#c8965a] text-[#3b2414] font-bold text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" /> Book a Table Online
              </button>
            </div>

          </div>

          {/* Right Column: Google Maps iFrame */}
          <div className="lg:col-span-7 h-full min-h-[420px] rounded-3xl overflow-hidden glass-panel border border-[#c8965a]/30 shadow-2xl relative">
            <iframe
              title="Rindaan Cafe Location Map"
              src={CAFE_INFO.googleMapsEmbed}
              className="w-full h-full min-h-[480px] border-0 filter contrast-125 saturate-90 opacity-90"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>

            {/* Map Overlay Pill */}
            <div className="absolute top-4 left-4 p-3 rounded-2xl glass-panel border border-[#ffc95c]/30 text-xs text-[#f8f5ef] max-w-xs shadow-xl hidden sm:block">
              <strong className="text-[#ffc95c] block mb-0.5">Rindaan Cafe & Cuisine</strong>
              <span>Near Ayub Store, Ghareeb Shah Shoes Market, Chakiwara</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

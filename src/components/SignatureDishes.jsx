import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Star, Users, ArrowRight, X, Calendar, CheckCircle2 } from 'lucide-react';
import { SIGNATURE_DISHES } from '../data/restaurantData';

export default function SignatureDishes({ onOpenReservation }) {
  const [selectedDish, setSelectedDish] = useState(null);

  return (
    <section id="signature" className="relative py-24 bg-[#3b2414] overflow-hidden border-t border-[#c8965a]/15 bg-bamboo-poles">
      {/* Glow Backdrops */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#ffc95c]/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ffc95c]/10 border border-[#ffc95c]/30 text-[#ffc95c] text-xs uppercase tracking-widest font-semibold mb-3"
            >
              <Flame className="w-3.5 h-3.5 text-[#ffb347]" />
              House Favorites
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif-header text-3xl sm:text-4xl md:text-5xl font-bold text-[#f8f5ef] tracking-tight"
            >
              Signature Dishes <span className="text-[#ffc95c] italic">& Special Platters</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-[#bdae9e] max-w-md"
          >
            Hand-crafted recipes using premium charcoal grills and fresh ingredients, loved by thousands across Lyari and Karachi.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SIGNATURE_DISHES.map((dish, idx) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => setSelectedDish(dish)}
              className="glass-panel rounded-3xl overflow-hidden glass-panel-hover group cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Image Container */}
                <div className="relative h-60 sm:h-64 overflow-hidden bg-[#4a301c]">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2e1c10] via-transparent to-black/30"></div>

                  {/* Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#3b2414]/80 backdrop-blur-md border border-[#ffc95c]/40 text-[#ffc95c] text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 shadow-lg">
                    <Star className="w-3 h-3 fill-[#ffc95c]" />
                    {dish.badge}
                  </div>

                  {/* Price Tag */}
                  <div className="absolute bottom-4 right-4 px-4 py-1.5 rounded-2xl bg-gradient-to-r from-[#ffc95c] to-[#c8965a] text-[#3b2414] font-extrabold text-lg shadow-xl flex flex-col items-end">
                    <span>Rs. {dish.price}</span>
                    {dish.priceNote && (
                      <span className="text-[9px] text-[#3b2414]/80 font-semibold">{dish.priceNote}</span>
                    )}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#c8965a]">
                      {dish.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-medium text-[#bdae9e]">
                      <Users className="w-3.5 h-3.5 text-[#ffc95c]" />
                      {dish.servings}
                    </span>
                  </div>

                  <h3 className="font-bold text-xl text-[#f8f5ef] group-hover:text-[#ffc95c] transition-colors mb-2">
                    {dish.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#bdae9e] line-clamp-3 leading-relaxed mb-4">
                    {dish.description}
                  </p>
                </div>
              </div>

              {/* Bottom Action Footer */}
              <div className="px-6 pb-6 pt-0 flex items-center justify-between border-t border-[#c8965a]/10 mt-auto">
                <span className="text-xs text-[#ffc95c] font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  View Dish Details <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <span className="px-3 py-1 rounded-full bg-[#c8965a]/15 text-[#f8f5ef] text-xs font-medium">
                  {dish.rating} ★
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Dish Detail Preview Modal */}
      <AnimatePresence>
        {selectedDish && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedDish(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#4a301c] border border-[#c8965a]/40 rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedDish(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-[#f8f5ef] hover:text-[#ffc95c] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-64 sm:h-72">
                <img
                  src={selectedDish.image}
                  alt={selectedDish.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4a301c] via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-6">
                  <span className="px-3 py-1 rounded-full bg-[#ffc95c] text-[#3b2414] font-bold text-xs uppercase tracking-wider">
                    {selectedDish.badge}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-2xl text-[#f8f5ef]">{selectedDish.name}</h3>
                  <span className="text-2xl font-extrabold text-[#ffc95c]">Rs. {selectedDish.price}</span>
                </div>

                <p className="text-xs text-[#c8965a] uppercase font-semibold tracking-wider mb-4">
                  {selectedDish.servings} • {selectedDish.category}
                </p>

                <p className="text-sm text-[#bdae9e] leading-relaxed mb-6">
                  {selectedDish.description}
                </p>

                <div className="flex items-center gap-3 pt-4 border-t border-[#c8965a]/20">
                  <button
                    onClick={() => {
                      setSelectedDish(null);
                      onOpenReservation();
                    }}
                    className="flex-1 py-3 rounded-full bg-gradient-to-r from-[#ffc95c] to-[#c8965a] text-[#3b2414] font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg hover:scale-[1.02] transition-transform"
                  >
                    <Calendar className="w-4 h-4" />
                    Reserve Table for Dish
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

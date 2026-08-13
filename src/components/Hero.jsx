import React from 'react';
import { motion } from 'framer-motion';
import { UtensilsCrossed, Calendar, ChevronDown, Star, Flame, Sparkles } from 'lucide-react';
import { CAFE_INFO } from '../data/restaurantData';

export default function Hero({ onOpenReservation }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1.0] },
    },
  };

  return (
    <section className="relative flex flex-col overflow-hidden bg-[#3b2414] pt-20">
      {/* Image Banner — fixed aspect ratio, NOT full viewport height, so it never leaves excess empty space and never overlaps the content below it */}
      <div className="relative w-full aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/9] max-h-[75vh] overflow-hidden">
        <img
          src="./images/rindan hero.png"
          alt="Rindaan Cafe & Cuisine — Real Bamboo Facade at Night, Lyari Karachi"
          className="w-full h-full object-cover object-top filter brightness-[0.75] contrast-[1.1]"
        />
        {/* Subtle top darken for badge/nav contrast + bottom fade that blends the image into the page background seamlessly */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1109]/30 via-transparent to-[#3b2414]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#ffc95c]/10 via-transparent to-transparent"></div>

        {/* Location Badge sits on the image, near the bottom, above the fade */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="absolute bottom-5 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4a301c]/85 border border-[#c8965a]/30 backdrop-blur-md whitespace-nowrap"
        >
          <Sparkles className="w-4 h-4 text-[#ffc95c] animate-spin shrink-0" style={{ animationDuration: '6s' }} />
          <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#ffc95c]">
            Ghareeb Shah Road, Lyari • Karachi
          </span>
        </motion.div>
      </div>

      {/* Floating Decorative Glow Orbs */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#ffc95c]/10 blur-[120px] rounded-full pointer-events-none"></div>

      {/* Content Block — normal document flow below the image, never overlaps it */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center pt-10 pb-16">
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Hero Tagline */}
          <h1 className="sr-only">Rindaan Cafe & Cuisine — Lyari, Karachi</h1>
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-xl md:text-2xl text-[#f8f5ef]/90 max-w-2xl font-light tracking-wide mb-8 leading-relaxed"
          >
            Savor authentic <span className="text-[#ffc95c] font-medium">Desi BBQ</span>, crispy smash burgers, and loaded fries under warm string-light bamboo rafters in the heart of Lyari.
          </motion.p>

          {/* Action CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-12"
          >
            <a
              href="#menu"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#4a301c] border border-[#c8965a]/50 text-[#f8f5ef] font-semibold text-sm uppercase tracking-wider hover:bg-[#5c3d24] hover:border-[#ffc95c] hover:text-[#ffc95c] transition-all duration-300 shadow-xl flex items-center justify-center gap-2 group"
            >
              <UtensilsCrossed className="w-4 h-4 group-hover:scale-110 transition-transform" />
              Explore Full Menu
            </a>

            <button
              onClick={onOpenReservation}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#ffc95c] via-[#ffb347] to-[#c8965a] text-[#3b2414] font-bold text-sm uppercase tracking-wider hover:shadow-2xl hover:shadow-[#ffc95c]/30 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
            >
              <Calendar className="w-4 h-4" />
              Reserve a Table
            </button>
          </motion.div>

          {/* Quick Stats Pill Strip */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-3xl pt-6 border-t border-[#c8965a]/20"
          >
            <div className="glass-panel p-3 rounded-2xl flex flex-col items-center">
              <div className="flex items-center gap-1 text-[#ffc95c] font-bold text-lg">
                <Star className="w-4 h-4 fill-[#ffc95c]" />
                <span>3.5 / 5.0</span>
              </div>
              <span className="text-[11px] text-[#bdae9e] font-medium uppercase tracking-wider">Google Rated</span>
            </div>

            <div className="glass-panel p-3 rounded-2xl flex flex-col items-center">
              <div className="flex items-center gap-1 text-[#ffc95c] font-bold text-lg">
                <Flame className="w-4 h-4 text-[#ffb347]" />
                <span>Desi BBQ</span>
              </div>
              <span className="text-[11px] text-[#bdae9e] font-medium uppercase tracking-wider">Charcoal Grilled</span>
            </div>

            <div className="glass-panel p-3 rounded-2xl flex flex-col items-center">
              <span className="text-[#ffc95c] font-bold text-lg">2 Floors</span>
              <span className="text-[11px] text-[#bdae9e] font-medium uppercase tracking-wider">Bamboo Rooftop</span>
            </div>

            <div className="glass-panel p-3 rounded-2xl flex flex-col items-center">
              <span className="text-[#ffc95c] font-bold text-lg">5PM – 2AM</span>
              <span className="text-[11px] text-[#bdae9e] font-medium uppercase tracking-wider">Late Night Vibe</span>
            </div>
          </motion.div>

        </motion.div>

        {/* Animated Scroll Down Arrow */}
        <motion.a
          href="#about"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="mt-8 text-[#c8965a] hover:text-[#ffc95c] transition-colors p-2 focus:outline-none"
          aria-label="Scroll to About"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.a>
      </div>
    </section>
  );
}

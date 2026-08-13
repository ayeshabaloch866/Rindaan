import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coffee, Menu as MenuIcon, X, Calendar, Phone, MapPin } from 'lucide-react';
import { CAFE_INFO } from '../data/restaurantData';

export default function Navbar({ onOpenReservation }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Signature Dishes', href: '#signature' },
    { name: 'Full Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Location', href: '#location' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#2e1c10]/90 backdrop-blur-md border-b border-[#c8965a]/20 py-3 shadow-2xl shadow-black/60'
            : 'bg-gradient-to-b from-[#3b2414]/90 via-[#3b2414]/50 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group focus:outline-none">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#ffc95c] to-[#c8965a] p-[1.5px] shadow-lg shadow-[#ffc95c]/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#4a301c] rounded-full flex items-center justify-center text-[#ffc95c]">
                <Coffee className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-script text-3xl sm:text-4xl font-bold tracking-wide text-[#f8f5ef] group-hover:text-[#ffc95c] transition-colors leading-none text-amber-glow">
                Rindaan
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-[#c8965a] font-semibold font-outfit mt-0.5">
                Cafe & Cuisine
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-1.5 rounded-lg text-sm font-medium text-[#f8f5ef]/80 hover:text-[#ffc95c] hover:bg-[#c8965a]/10 transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:${CAFE_INFO.phone}`}
              className="p-2 rounded-full text-[#c8965a] hover:text-[#ffc95c] hover:bg-[#c8965a]/10 transition-colors"
              title="Call Cafe"
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              onClick={onOpenReservation}
              className="relative group overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-[#ffc95c]/50"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#ffc95c] via-[#ffb347] to-[#c8965a] rounded-full animate-pulse group-hover:opacity-100 opacity-80 transition-opacity"></span>
              <span className="relative flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#4a301c] text-[#ffc95c] font-outfit font-semibold text-xs uppercase tracking-wider group-hover:bg-[#5c3d24] transition-colors">
                <Calendar className="w-3.5 h-3.5" />
                Reserve Table
              </span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenReservation}
              className="px-3 py-1.5 rounded-full bg-gradient-to-r from-[#ffc95c] to-[#c8965a] text-[#3b2414] font-bold text-xs uppercase tracking-wider"
            >
              Book
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#f8f5ef] hover:text-[#ffc95c] hover:bg-[#c8965a]/10 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[64px] left-0 right-0 z-40 bg-[#2e1c10] border-b border-[#c8965a]/30 shadow-2xl md:hidden overflow-hidden"
          >
            <div className="px-5 py-6 space-y-4">
              <div className="flex flex-col space-y-2">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-2.5 rounded-lg text-base font-medium text-[#f8f5ef] hover:text-[#ffc95c] hover:bg-[#c8965a]/15 transition-all"
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              <div className="pt-4 border-t border-[#c8965a]/20 flex flex-col gap-3">
                <div className="flex items-center justify-between text-xs text-[#bdae9e]">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#ffc95c]" /> Chakiwara, Lyari
                  </span>
                  <span className="text-[#ffc95c] font-semibold">5 PM – 2 AM</span>
                </div>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenReservation();
                  }}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#ffc95c] to-[#c8965a] text-[#3b2414] font-bold text-sm tracking-wide uppercase shadow-lg shadow-[#ffc95c]/20 flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  Reserve a Table Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

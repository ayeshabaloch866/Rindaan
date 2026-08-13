import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp } from 'lucide-react';

export default function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 10 }}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 z-50 p-3.5 rounded-full bg-[#4a301c]/90 backdrop-blur-md border border-[#ffc95c]/40 text-[#ffc95c] shadow-2xl shadow-black/80 hover:bg-[#5c3d24] hover:border-[#ffc95c] hover:text-[#f8f5ef] transition-colors focus:outline-none"
          title="Scroll back to top"
          aria-label="Back to Top"
        >
          <ChevronUp className="w-6 h-6 animate-bounce" style={{ animationDuration: '2s' }} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

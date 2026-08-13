import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ffb347] via-[#ffc95c] to-[#c8965a] z-[100] origin-left shadow-[0_0_10px_rgba(255,201,92,0.7)]"
      style={{ scaleX }}
    />
  );
}

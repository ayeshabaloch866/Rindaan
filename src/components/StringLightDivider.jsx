import React from 'react';
import { motion } from 'framer-motion';

// Zigzag "string light" divider — mimics the triangular bamboo-lattice
// light pattern seen on the real Rindaan Cafe facade & ceiling.
export default function StringLightDivider() {
  // Generate a zigzag path across the width
  const points = [];
  const width = 1000;
  const peakHeight = 18;
  const segments = 14;
  for (let i = 0; i <= segments; i++) {
    const x = (width / segments) * i;
    const y = i % 2 === 0 ? 4 : peakHeight;
    points.push(`${x},${y}`);
  }
  const pathD = `M${points.join(' L')}`;

  // Bulb positions (at every peak/valley)
  const bulbs = points.map((p) => {
    const [x, y] = p.split(',').map(Number);
    return { x, y };
  });

  return (
    <div className="relative w-full h-6 bg-[#3b2414] overflow-hidden">
      <svg
        viewBox={`0 0 ${width} 24`}
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <defs>
          <filter id="bulbGlow" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Wire */}
        <path
          d={pathD}
          fill="none"
          stroke="#8a5a35"
          strokeWidth="1.5"
          opacity="0.6"
        />

        {/* Glowing bulbs */}
        {bulbs.map((b, idx) => (
          <motion.circle
            key={idx}
            cx={b.x}
            cy={b.y}
            r="3.2"
            fill="#ffc95c"
            filter="url(#bulbGlow)"
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{
              duration: 2.2 + (idx % 3) * 0.4,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: idx * 0.15,
            }}
          />
        ))}
      </svg>
    </div>
  );
}

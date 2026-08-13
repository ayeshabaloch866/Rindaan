import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Compass, Users, HeartHandshake, Layers } from 'lucide-react';
import { CAFE_INFO } from '../data/restaurantData';

export default function About() {
  const features = [
    {
      icon: <Layers className="w-6 h-6 text-[#ffc95c]" />,
      title: "2-Story Bamboo Architecture",
      desc: "Designed with hand-crafted bamboo poles, lattice facade, and warm LED lights running along organic curves."
    },
    {
      icon: <Compass className="w-6 h-6 text-[#ffc95c]" />,
      title: "Rooftop Open-Air Deck",
      desc: "Enjoy the cool Karachi evening breeze under bamboo rafters with family and friends."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-[#ffc95c]" />,
      title: "Desi BBQ & Fusion Comfort",
      desc: "From sizzling Bihari Tikka & Gola Kababs to double smash beef burgers and loaded pizza fries."
    },
    {
      icon: <Users className="w-6 h-6 text-[#ffc95c]" />,
      title: "Family Friendly Lyari Icon",
      desc: "A warm, welcoming local neighborhood gathering place popular on Instagram & TikTok."
    }
  ];

  return (
    <section id="about" className="relative py-24 bg-[#3b2414] overflow-hidden border-t border-[#c8965a]/15 bg-bamboo-poles">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#c8965a]/5 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#c8965a]/10 border border-[#c8965a]/30 text-[#ffc95c] text-xs uppercase tracking-widest font-semibold mb-4"
          >
            <HeartHandshake className="w-3.5 h-3.5" />
            The Story of Rindaan
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif-header text-3xl sm:text-4xl md:text-5xl font-bold text-[#f8f5ef] tracking-tight mb-6"
          >
            Where Rustic Bamboo Architecture Meets <span className="text-[#ffc95c] italic">Lyari's Warm Hospitality</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-[#bdae9e] leading-relaxed"
          >
            Located on Ghareeb Shah Road in Chakiwara, <strong className="text-[#f8f5ef]">Rindaan Cafe & Cuisine</strong> was created as a vibrant sanctuary. Built with two floors of authentic bamboo structures and glowing string-light accents, it brings together families, foodies, and friends for unforgettable evenings.
          </motion.p>
        </div>

        {/* Content Grid: Photo Showcase & Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          
          {/* Left Side: Overlapping Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-[#c8965a]/30 shadow-2xl group">
              <img
                src="./images/rooftop_ambiance.png"
                alt="Rooftop Dining Ambiance at Rindaan Cafe"
                className="w-full h-[380px] sm:h-[450px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3b2414] via-transparent to-transparent"></div>
              
              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-panel border border-[#ffc95c]/30 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-[#f8f5ef] text-sm sm:text-base">Warm String-Light Atmosphere</h4>
                  <p className="text-xs text-[#bdae9e]">Cozy floor-to-ceiling bamboo poles & wood seating</p>
                </div>
                <div className="px-3 py-1.5 rounded-full bg-[#ffc95c] text-[#3b2414] font-bold text-xs">
                  Rooftop
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Feature Cards Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-panel p-6 rounded-2xl glass-panel-hover flex flex-col justify-between"
              >
                <div className="p-3 rounded-xl bg-[#c8965a]/10 border border-[#c8965a]/20 w-fit mb-4">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold text-lg text-[#f8f5ef] mb-2">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#bdae9e] leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8 rounded-3xl bg-gradient-to-r from-[#4a301c] via-[#5c3d24] to-[#4a301c] border border-[#c8965a]/30 shadow-2xl text-center"
        >
          {CAFE_INFO.stats.map((st) => (
            <div key={st.label} className="p-2">
              <div className="font-serif-header text-3xl sm:text-4xl md:text-5xl font-bold text-[#ffc95c] mb-1 text-amber-glow">
                {st.value}
              </div>
              <div className="text-xs sm:text-sm uppercase tracking-wider text-[#bdae9e] font-semibold">
                {st.label}
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

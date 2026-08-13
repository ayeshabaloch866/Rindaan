import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/restaurantData';

export default function Gallery() {
  const [activeTab, setActiveTab] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = ['All', 'Ambiance', 'Food'];

  const filteredImages = GALLERY_IMAGES.filter(
    (img) => activeTab === 'All' || img.category === activeTab
  );

  const handleNext = () => {
    setLightboxIndex((prev) => (prev + 1) % filteredImages.length);
  };

  const handlePrev = () => {
    setLightboxIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  };

  return (
    <section id="gallery" className="relative py-24 bg-[#3b2414] overflow-hidden border-t border-[#c8965a]/15 bg-bamboo-poles">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ffc95c]/10 border border-[#ffc95c]/30 text-[#ffc95c] text-xs uppercase tracking-widest font-semibold mb-3"
          >
            <Camera className="w-3.5 h-3.5 text-[#ffc95c]" />
            Visual Experience
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif-header text-3xl sm:text-4xl md:text-5xl font-bold text-[#f8f5ef] tracking-tight mb-4"
          >
            Atmosphere & <span className="text-[#ffc95c] italic">Culinary Gallery</span>
          </motion.h2>

          <p className="text-sm sm:text-base text-[#bdae9e]">
            Take a glance inside Rindaan's bamboo architecture, warm string lights, and appetizing food presentations.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeTab === cat
                  ? 'bg-[#ffc95c] text-[#3b2414] font-bold shadow-lg shadow-[#ffc95c]/20'
                  : 'glass-panel text-[#f8f5ef]/80 hover:text-[#ffc95c]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setLightboxIndex(idx)}
                className="group relative rounded-3xl overflow-hidden glass-panel h-64 sm:h-72 cursor-pointer border border-[#c8965a]/20 shadow-xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Hover Gradient & Icon */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#3b2414] via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#ffc95c] font-bold">
                        {item.category}
                      </span>
                      <h4 className="text-sm font-bold text-[#f8f5ef] leading-tight">
                        {item.title}
                      </h4>
                    </div>
                    <div className="p-2 rounded-full bg-[#ffc95c] text-[#3b2414]">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 z-10 p-3 rounded-full bg-white/10 text-white hover:bg-[#ffc95c] hover:text-[#3b2414] transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-4 p-3 rounded-full bg-white/10 text-white hover:bg-[#ffc95c] hover:text-[#3b2414] transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-4 p-3 rounded-full bg-white/10 text-white hover:bg-[#ffc95c] hover:text-[#3b2414] transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl max-h-[80vh] rounded-3xl overflow-hidden shadow-2xl relative flex flex-col items-center"
            >
              <img
                src={filteredImages[lightboxIndex].image}
                alt={filteredImages[lightboxIndex].title}
                className="max-h-[70vh] w-auto object-contain rounded-2xl"
              />
              <div className="mt-4 text-center">
                <h3 className="text-lg font-bold text-[#f8f5ef]">
                  {filteredImages[lightboxIndex].title}
                </h3>
                <span className="text-xs text-[#ffc95c] uppercase font-semibold">
                  {filteredImages[lightboxIndex].category}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

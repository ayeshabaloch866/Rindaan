import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Flame, Sparkles, Filter, Check } from 'lucide-react';
import { FULL_MENU, MENU_CATEGORIES } from '../data/restaurantData';

export default function FullMenu() {
  const [activeCategory, setActiveCategory] = useState('All Items');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = FULL_MENU.filter((item) => {
    const matchesCategory =
      activeCategory === 'All Items' || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="menu" className="relative py-24 bg-[#3b2414] overflow-hidden border-t border-[#c8965a]/15 bg-bamboo-poles">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-bamboo-pattern opacity-10 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#c8965a]/10 border border-[#c8965a]/30 text-[#ffc95c] text-xs uppercase tracking-widest font-semibold mb-3"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#ffc95c]" />
            Full Culinary Menu
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif-header text-3xl sm:text-4xl md:text-5xl font-bold text-[#f8f5ef] tracking-tight mb-4"
          >
            Explore <span className="text-[#ffc95c] italic">Our Delights</span>
          </motion.h2>

          <p className="text-sm sm:text-base text-[#bdae9e]">
            Freshly prepared food served straight from our charcoal grills and kitchen to your rooftop table.
          </p>
        </div>

        {/* Search Bar & Category Controls */}
        <div className="max-w-4xl mx-auto mb-12 space-y-6">
          
          {/* Search Box */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#c8965a]" />
            <input
              type="text"
              placeholder="Search dishes (e.g. Tikka, Burger, Fries, Chai)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full bg-[#4a301c] border border-[#c8965a]/30 text-[#f8f5ef] placeholder-[#bdae9e]/60 focus:outline-none focus:border-[#ffc95c] transition-colors text-sm shadow-xl"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-3">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 focus:outline-none ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-[#ffc95c] to-[#c8965a] text-[#3b2414] shadow-lg shadow-[#ffc95c]/20 scale-105'
                    : 'glass-panel text-[#f8f5ef]/80 hover:text-[#ffc95c] hover:border-[#c8965a]/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="glass-panel p-5 rounded-2xl glass-panel-hover flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-lg text-[#f8f5ef]">{item.name}</h3>
                      {item.spicy && (
                        <span className="px-2 py-0.5 rounded-full bg-red-950/80 border border-red-500/40 text-red-400 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                          <Flame className="w-3 h-3 text-red-400" /> Spicy
                        </span>
                      )}
                    </div>
                    <span className="font-serif-header text-xl font-bold text-[#ffc95c] whitespace-nowrap">
                      Rs. {item.price}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#bdae9e] leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#c8965a]/10">
                  <div className="flex items-center gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="text-[10px] uppercase font-semibold text-[#c8965a]">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-[#bdae9e]">
                    Category: {item.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredItems.length === 0 && (
            <div className="col-span-full text-center py-12 glass-panel rounded-3xl">
              <p className="text-[#bdae9e] text-base mb-2">No dishes match your search query "{searchQuery}".</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All Items');
                }}
                className="text-xs uppercase font-bold text-[#ffc95c] underline"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}

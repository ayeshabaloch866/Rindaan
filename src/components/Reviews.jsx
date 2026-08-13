import React from 'react';
import { motion } from 'framer-motion';
import { Star, MessageSquare, Quote, CheckCircle2 } from 'lucide-react';
import { REVIEWS, CAFE_INFO } from '../data/restaurantData';

export default function Reviews() {
  return (
    <section id="reviews" className="relative py-24 bg-[#3b2414] overflow-hidden border-t border-[#c8965a]/15 bg-bamboo-poles">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Rating Summary Header Banner */}
        <div className="glass-panel p-8 sm:p-10 rounded-3xl mb-16 border border-[#c8965a]/30 relative overflow-hidden bg-gradient-to-r from-[#4a301c] via-[#5c3d24] to-[#4a301c]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ffc95c]/10 text-[#ffc95c] text-xs uppercase tracking-widest font-semibold mb-3">
                <MessageSquare className="w-3.5 h-3.5" /> Customer Feedback
              </div>
              <h2 className="font-serif-header text-3xl sm:text-4xl font-bold text-[#f8f5ef]">
                Loved by Lyari & <span className="text-[#ffc95c]">Karachi Diners</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#bdae9e] mt-1">
                Real customer feedback from Google Maps & social media reviews
              </p>
            </div>

            {/* Google Stars Counter Box */}
            <div className="glass-panel p-5 rounded-2xl border border-[#ffc95c]/40 flex flex-col items-center min-w-[240px]">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-serif-header text-4xl font-extrabold text-[#ffc95c]">
                  {CAFE_INFO.rating}
                </span>
                <div className="flex text-[#ffc95c]">
                  {[1, 2, 3].map((s) => (
                    <Star key={s} className="w-5 h-5 fill-[#ffc95c]" />
                  ))}
                  <Star className="w-5 h-5 fill-[#ffc95c]/50 text-[#ffc95c]" />
                  <Star className="w-5 h-5 text-[#c8965a]/40" />
                </div>
              </div>
              <span className="text-xs font-semibold text-[#f8f5ef]">
                3.5 / 5.0 Rating on Google
              </span>
              <span className="text-[10px] text-[#bdae9e] mt-0.5">
                Based on {CAFE_INFO.totalReviews} verified dining reviews
              </span>
            </div>
          </div>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REVIEWS.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel p-6 sm:p-8 rounded-3xl glass-panel-hover flex flex-col justify-between relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-[#c8965a]/10 pointer-events-none" />

              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-[#ffc95c] mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < rev.rating ? 'fill-[#ffc95c]' : 'text-[#c8965a]/30'
                      }`}
                    />
                  ))}
                  <span className="text-xs text-[#bdae9e] ml-2">{rev.date}</span>
                </div>

                <p className="text-sm sm:text-base text-[#f8f5ef]/90 leading-relaxed italic mb-6">
                  "{rev.text}"
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#c8965a]/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#ffc95c] to-[#c8965a] text-[#3b2414] font-bold text-sm flex items-center justify-center">
                    {rev.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#f8f5ef] text-sm">{rev.name}</h4>
                    <span className="text-[11px] text-[#c8965a] font-medium flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-[#ffc95c]" />
                      {rev.tag}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

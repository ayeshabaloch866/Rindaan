import React, { useState } from 'react';
import { Coffee, Phone, MapPin, Send, Heart, Share2 } from 'lucide-react';
import { CAFE_INFO } from '../data/restaurantData';

export default function Footer({ onOpenReservation }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="relative bg-[#3b2414] text-[#f8f5ef] border-t border-[#c8965a]/20 overflow-hidden">
      {/* Checkered Tile Accent Ribbon */}
      <div className="h-3 checkered-footer-stripe opacity-40 border-b border-[#c8965a]/20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#ffc95c] to-[#c8965a] p-[1.5px]">
                <div className="w-full h-full bg-[#4a301c] rounded-full flex items-center justify-center text-[#ffc95c]">
                  <Coffee className="w-5 h-5" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-script text-3xl font-bold text-[#f8f5ef] text-amber-glow">
                  Rindaan
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#c8965a] font-semibold">
                  Cafe & Cuisine
                </span>
              </div>
            </a>

            <p className="text-xs sm:text-sm text-[#bdae9e] leading-relaxed max-w-sm">
              Lyari's premier 2-story bamboo rooftop cafe blending authentic Pakistani BBQ, handcrafted smash beef burgers, and lively social dining.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-[#4a301c] border border-[#c8965a]/30 text-[#ffc95c] hover:bg-[#ffc95c] hover:text-[#3b2414] transition-all"
                title="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>

              {/* TikTok Custom Icon */}
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-[#4a301c] border border-[#c8965a]/30 text-[#ffc95c] hover:bg-[#ffc95c] hover:text-[#3b2414] transition-all font-bold text-xs"
                title="TikTok"
              >
                <span className="w-4 h-4 flex items-center justify-center text-[10px]">🎵</span>
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-[#4a301c] border border-[#c8965a]/30 text-[#ffc95c] hover:bg-[#ffc95c] hover:text-[#3b2414] transition-all"
                title="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z"/>
                </svg>
              </a>

              <a
                href={`tel:${CAFE_INFO.phone}`}
                className="p-2.5 rounded-full bg-[#4a301c] border border-[#c8965a]/30 text-[#ffc95c] hover:bg-[#ffc95c] hover:text-[#3b2414] transition-all"
                title="Call Us"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-sm text-[#ffc95c] uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#bdae9e]">
              <li><a href="#about" className="hover:text-[#ffc95c] transition-colors">About Rindaan</a></li>
              <li><a href="#signature" className="hover:text-[#ffc95c] transition-colors">Signature Platters</a></li>
              <li><a href="#menu" className="hover:text-[#ffc95c] transition-colors">Full Food Menu</a></li>
              <li><a href="#gallery" className="hover:text-[#ffc95c] transition-colors">Rooftop Gallery</a></li>
              <li><a href="#reviews" className="hover:text-[#ffc95c] transition-colors">Customer Reviews</a></li>
              <li><a href="#location" className="hover:text-[#ffc95c] transition-colors">Location & Hours</a></li>
            </ul>
          </div>

          {/* Col 3: Popular Items */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-sm text-[#ffc95c] uppercase tracking-wider">Top Favorites</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#bdae9e]">
              <li>BBQ Platter (Rs. 999)</li>
              <li>Smash Beef Burger</li>
              <li>Ready Grilled Burger</li>
              <li>Loaded Pizza Fries</li>
              <li>Matka Doodh Patti Chai</li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-bold text-sm text-[#ffc95c] uppercase tracking-wider">Join Rindaan VIP Club</h4>
            <p className="text-xs text-[#bdae9e]">
              Subscribe to get exclusive discount offers, weekend event updates, and new platter launch alerts.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-4 pr-10 py-2.5 rounded-full bg-[#4a301c] border border-[#c8965a]/30 text-[#f8f5ef] text-xs placeholder-[#bdae9e]/50 focus:outline-none focus:border-[#ffc95c]"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-[#ffc95c] text-[#3b2414] hover:bg-[#ffb347] transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              {subscribed && (
                <p className="text-[11px] text-emerald-400 font-semibold">
                  ✓ Thank you! You're now on the Rindaan VIP list.
                </p>
              )}
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#c8965a]/15 flex flex-col sm:flex-row items-center justify-between text-xs text-[#bdae9e] gap-4">
          <p>© {new Date().getFullYear()} Rindaan Cafe & Cuisine. All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            Crafted with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" /> for Lyari, Karachi
          </p>
        </div>

      </div>
    </footer>
  );
}

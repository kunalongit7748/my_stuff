import React, { useState, useEffect } from 'react';
import { useBooking } from '../../context/BookingContext';
import { businessConfig } from '../../data/business';
import { Calendar, Instagram, Facebook, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';

export const TopNavigationHeader: React.FC = () => {
  const { activePage, setActivePage, selectedServices, setIsCartDrawerOpen } = useBooking();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBookNowClick = () => {
    setActivePage('services');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { id: 'home' as const, label: 'Home' },
    { id: 'services' as const, label: 'Services' },
    { id: 'about' as const, label: 'About' },
    { id: 'gallery' as const, label: 'Gallery' },
    { id: 'contact' as const, label: 'Contact' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-400 select-none ${
        isScrolled
          ? 'bg-[#15110F]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)] text-white'
          : 'bg-gradient-to-b from-[#15110F]/80 via-[#15110F]/40 to-transparent text-white border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-2 min-h-[68px] sm:min-h-[76px] flex items-center justify-between gap-3 sm:gap-6">
        {/* Brand Logo & Wordmark */}
        <button
          type="button"
          onClick={() => {
            setActivePage('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 sm:gap-3.5 text-left group cursor-pointer focus:outline-none shrink-0"
        >
          <img
            src="https://i.postimg.cc/0jSmd76C/34567890.png"
            alt="PERFECT SHINE UNISEX SALON"
            className="h-11 sm:h-14 w-auto max-w-[130px] sm:max-w-[170px] object-contain transition-transform group-hover:scale-105 duration-300 drop-shadow-md shrink-0 select-none"
            loading="eager"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col justify-center">
            <span className="font-serif text-sm sm:text-base md:text-lg font-black tracking-wider text-white transition-colors leading-tight group-hover:text-rose-200">
              PERFECT SHINE
            </span>
            <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-[#E91E63]">
              UNISEX SALON
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-8">
          {navLinks.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActivePage(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`text-xs uppercase tracking-widest font-semibold transition-all cursor-pointer relative py-1 ${
                  isActive
                    ? 'text-[#E91E63] font-bold'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="desktop-nav-underline"
                    className="absolute -bottom-1 inset-x-0 h-0.5 bg-[#E91E63] rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right CTA + Cart Trigger */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* Social Icons (Desktop only) */}
          <div className="hidden lg:flex items-center gap-1.5">
            <a
              href={businessConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer bg-white/10 text-stone-200 hover:text-white hover:bg-white/20 border border-white/10"
              title="Instagram"
              aria-label="Instagram"
            >
              <Instagram className="w-3.5 h-3.5" />
            </a>

            <a
              href={businessConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer bg-white/10 text-stone-200 hover:text-white hover:bg-white/20 border border-white/10"
              title="Facebook"
              aria-label="Facebook"
            >
              <Facebook className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Cart Icon Trigger for Selected Services */}
          {selectedServices.length > 0 && (
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsCartDrawerOpen(true)}
              className="relative p-2.5 rounded-full transition-colors cursor-pointer bg-white/15 text-white hover:bg-white/25 border border-white/20"
              title="View Cart"
              aria-label="View selected services cart"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#E91E63] text-white text-[10px] font-bold flex items-center justify-center shadow-xs">
                {selectedServices.length}
              </span>
            </motion.button>
          )}

          {/* Book Now Action (Directs to Services catalogue) */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            onClick={handleBookNowClick}
            className="flex items-center gap-1.5 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#E91E63] hover:bg-[#d81557] active:scale-95 text-white shadow-lg shadow-rose-900/30 transition-all cursor-pointer shrink-0 border border-rose-400/30"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book Now</span>
          </motion.button>
        </div>
      </div>
    </header>
  );
};

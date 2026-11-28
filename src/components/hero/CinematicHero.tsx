import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useBooking } from '../../context/BookingContext';
import { Star, ArrowRight } from 'lucide-react';
import stylistPortrait from '../../assets/images/indian_hair_stylist_woman_1790870482330.jpg';

export const CinematicHero: React.FC = () => {
  const { setActivePage } = useBooking();
  const shouldReduceMotion = useReducedMotion();

  const handleGoToServices = () => {
    setActivePage('services');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const springTransition = shouldReduceMotion
    ? { duration: 0.2 }
    : {
        type: 'spring' as const,
        stiffness: 350,
        damping: 26,
      };

  return (
    <section className="relative w-full min-h-[100svh] h-[100svh] flex items-center bg-[#15110F] text-white overflow-hidden select-none">
      {/* ============================================================ */}
      {/* 1. DESKTOP BACKGROUND                                        */}
      {/* ============================================================ */}
      <div className="hidden sm:block absolute inset-0 z-0">
        <img
          src="/home-screenphoto.png"
          alt="Perfect Shine Unisex Salon Ajmer"
          className="w-full h-full object-cover object-[center_35%] scale-102 transition-transform duration-1000 opacity-65"
          loading="eager"
          referrerPolicy="no-referrer"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://i.postimg.cc/6pG4xWj3/shop-image.jpg';
          }}
        />
        {/* Layered cinematic gradient scrim leaving left side clean for text */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#15110F] via-[#15110F]/75 to-transparent w-full md:w-3/4" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#15110F] via-transparent to-[#15110F]/30" />
      </div>

      {/* ============================================================ */}
      {/* 2. DEDICATED MOBILE PORTRAIT BACKGROUND                     */}
      {/* Brighter, face positioned high and unobscured by text        */}
      {/* ============================================================ */}
      <div className="sm:hidden absolute inset-0 z-0">
        <img
          src={stylistPortrait}
          alt="Perfect Shine Master Stylist"
          className="w-full h-full object-cover object-[center_10%] opacity-90 brightness-105 contrast-[1.02]"
          loading="eager"
          referrerPolicy="no-referrer"
        />
        {/* Subtle, soft bottom gradient so face remains bright & text is readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#15110F] via-[#15110F]/80 via-45% to-transparent" />
        <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-[#15110F]/70 to-transparent" />
      </div>

      {/* ============================================================ */}
      {/* 3. HERO CONTENT CONTAINER                                    */}
      {/* ============================================================ */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10 w-full flex flex-col justify-end sm:justify-center h-full pb-24 sm:pb-0 pt-20">
        <div className="max-w-xl md:max-w-2xl space-y-3.5 sm:space-y-6">
          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={springTransition}
            className="font-serif text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08] drop-shadow-md"
          >
            Your Beauty. <br />
            <span className="text-[#E91E63]">Your Style.</span> <br className="sm:hidden" />
            Your Confidence.
          </motion.h1>

          {/* Desktop Supporting Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springTransition, delay: 0.1 }}
            className="hidden sm:block text-stone-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl font-normal drop-shadow-xs"
          >
            Ajmer&apos;s trusted salon for master haircutting, permanent hair rebonding, keratin smoothing, and top bridal makeup on B K Kaul Road.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springTransition, delay: 0.18 }}
            className="pt-1 sm:pt-4"
          >
            {/* Desktop Actions */}
            <div className="hidden sm:flex items-center flex-wrap gap-4">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                onClick={handleGoToServices}
                className="px-8 py-3.5 rounded-full bg-[#E91E63] hover:bg-[#d81557] text-white text-xs font-bold uppercase tracking-widest shadow-xl shadow-rose-950/40 transition-colors cursor-pointer flex items-center gap-2 border border-rose-400/30"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                onClick={handleGoToServices}
                className="px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Book Appointment
              </motion.button>

              <div className="flex items-center gap-2 text-xs text-amber-400 pl-2">
                <Star className="w-4 h-4 fill-amber-400" />
                <span className="font-bold text-white text-sm">4.9</span>
                <span className="text-stone-300">(350+ Google Reviews)</span>
              </div>
            </div>

            {/* Mobile Actions: Compact, balanced, dedicated */}
            <div className="sm:hidden space-y-3 w-full">
              <div className="grid grid-cols-2 gap-3 w-full">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 25 }}
                  onClick={handleGoToServices}
                  className="py-3 px-4 rounded-full bg-[#E91E63] active:bg-[#d81557] text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-rose-950/50 text-center cursor-pointer border border-rose-400/30"
                >
                  SERVICES
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 25 }}
                  onClick={handleGoToServices}
                  className="py-3 px-4 rounded-full bg-stone-900/60 backdrop-blur-md border border-white/25 text-white text-xs font-semibold uppercase tracking-wider text-center cursor-pointer"
                >
                  BOOK
                </motion.button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-xs text-amber-400 pt-0.5">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span className="font-bold text-white">4.9</span>
                <span className="text-stone-300 text-[11px]">(350+ Reviews on Google)</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

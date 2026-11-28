import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Award } from 'lucide-react';
import stylistWoman from '../../assets/images/indian_hair_stylist_woman_1790870482330.jpg';
import stylistMakeup from '../../assets/images/indian_makeup_artist_woman_1790870501209.jpg';
import stylistBarber from '../../assets/images/indian_barber_man_1790870525649.jpg';
import stylistColorist from '../../assets/images/indian_colorist_artist_1790870541825.jpg';

interface Stylist {
  id: string;
  name: string;
  position: string;
  specialty: string;
  imageUrl: string;
}

const STYLISTS: Stylist[] = [
  {
    id: 'st-owner',
    name: 'Virendra Sharma',
    position: 'Master Director & Founder',
    specialty: 'Precision Tailored Haircut & Chemical Rebonding',
    imageUrl: 'https://i.postimg.cc/FzhxCdNw/owner-receiving-award-from-loreal.jpg',
  },
  {
    id: 'st-1',
    name: 'Sneha Rathore',
    position: 'Bridal & HD Makeup Director',
    specialty: 'Glass-Skin Complexion, Couture Draping & Lashes',
    imageUrl: stylistMakeup,
  },
  {
    id: 'st-2',
    name: 'Rajiv Mehta',
    position: 'Senior Hair Specialist',
    specialty: 'Permanent Rebonding & Keratin Smoothing',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'st-3',
    name: 'Pooja Sen',
    position: 'Creative Hair Stylist',
    specialty: 'Dimensional Balayage & Botanical Scalp Spa',
    imageUrl: stylistWoman,
  },
  {
    id: 'st-4',
    name: 'Rohit Verma',
    position: 'Executive Barber Specialist',
    specialty: 'Skin Fade, Scissor Architecture & Beard Sculpt',
    imageUrl: stylistBarber,
  },
  {
    id: 'st-5',
    name: 'Neha Sharma',
    position: 'Colourist & Texture Artist',
    specialty: 'Tonal Micro-Highlights & Frizz Neutralization',
    imageUrl: stylistColorist,
  },
];

export const MeetOurStylists: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const touchStartXRef = useRef<number | null>(null);
  const touchEndXRef = useRef<number | null>(null);

  const total = STYLISTS.length;

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Continuous smooth focus progression (Part 9)
  useEffect(() => {
    if (shouldReduceMotion) return;

    const interval = setInterval(() => {
      handleNext();
    }, 4000);

    return () => clearInterval(interval);
  }, [handleNext, shouldReduceMotion]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.targetTouches[0].clientX;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    touchEndXRef.current = e.targetTouches[0].clientX;
  };
  const onTouchEnd = () => {
    if (!touchStartXRef.current || !touchEndXRef.current) return;
    const diff = touchStartXRef.current - touchEndXRef.current;
    if (diff > 45) handleNext();
    else if (diff < -45) handlePrev();
    touchStartXRef.current = null;
    touchEndXRef.current = null;
  };

  return (
    <section className="py-12 sm:py-16 bg-[#15110F] text-white border-t border-white/10 select-none overflow-hidden relative">
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[300px] bg-[#C9A85D]/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[#E91E63] text-xs font-bold tracking-widest uppercase">
              <Award className="w-3.5 h-3.5" />
              <span>Certified Masters</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#FBF8F3] tracking-tight">
              Meet Our Experts
            </h2>
            <p className="text-xs sm:text-sm text-stone-400 max-w-xl">
              Dedicated salon professionals with extensive craft experience in haircutting, rebonding, and bridal makeup.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={handlePrev}
              className="w-10 h-10 rounded-full bg-white/10 border border-white/20 hover:border-white/40 text-white flex items-center justify-center transition-all cursor-pointer shadow-md"
              aria-label="Previous expert"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={handleNext}
              className="w-10 h-10 rounded-full bg-white/10 border border-white/20 hover:border-white/40 text-white flex items-center justify-center transition-all cursor-pointer shadow-md"
              aria-label="Next expert"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* 3D Focus-Centered Portrait Carousel */}
        <div
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          className="relative h-[360px] sm:h-[400px] w-full flex items-center justify-center overflow-hidden py-4"
          style={{ perspective: '1100px' }}
        >
          {STYLISTS.map((item, idx) => {
            let diff = idx - activeIndex;
            if (diff > total / 2) diff -= total;
            if (diff < -total / 2) diff += total;

            const isCenter = diff === 0;
            const isVisible = Math.abs(diff) <= 2;
            if (!isVisible) return null;

            const xOffset = diff * (typeof window !== 'undefined' && window.innerWidth < 640 ? 150 : 250);
            const rotateY = diff * -20;
            const scale = isCenter ? 1.08 : 0.8;
            const opacity = isCenter ? 1 : 0.45;
            const zIndex = 20 - Math.abs(diff);

            return (
              <motion.div
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                animate={{
                  x: xOffset,
                  scale,
                  rotateY,
                  opacity,
                  zIndex,
                }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0.2 }
                    : {
                        type: 'spring',
                        stiffness: 280,
                        damping: 26,
                        mass: 0.85,
                      }
                }
                style={{
                  transformStyle: 'preserve-3d',
                  willChange: 'transform, opacity',
                }}
                className={`absolute w-[240px] sm:w-[270px] p-6 rounded-3xl bg-stone-900/80 backdrop-blur-md border cursor-pointer transition-shadow duration-400 flex flex-col items-center text-center ${
                  isCenter
                    ? 'border-[#E91E63]/50 shadow-[0_16px_40px_rgba(0,0,0,0.8)] ring-2 ring-[#C9A85D]/40'
                    : 'border-white/10 shadow-lg'
                }`}
              >
                {/* Circular Portrait with luxury border */}
                <div
                  className={`w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden p-1 border-2 transition-all duration-300 shadow-md ${
                    isCenter
                      ? 'border-[#E91E63] ring-4 ring-[#E91E63]/25 scale-105'
                      : 'border-white/20'
                  }`}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    loading={isCenter ? 'eager' : 'lazy'}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = stylistBarber;
                    }}
                    className="w-full h-full object-cover object-[center_20%] rounded-full group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Caption / Information */}
                <div className="mt-4 space-y-1 w-full">
                  <h3 className="font-serif font-bold text-lg text-white leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#E91E63] leading-tight">
                    {item.position}
                  </p>
                  <p className="text-[11px] text-stone-400 pt-1 leading-relaxed line-clamp-2">
                    {item.specialty}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 pt-1">
          {STYLISTS.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                i === activeIndex ? 'w-8 bg-[#E91E63]' : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to stylist ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

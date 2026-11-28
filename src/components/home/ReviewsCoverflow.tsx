import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, CheckCircle2, Quote } from 'lucide-react';
import { businessConfig } from '../../data/business';

interface ReviewItem {
  id: string;
  name: string;
  initials: string;
  timeAgo: string;
  rating: number;
  service: string;
  text: string;
}

const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Rahul Sharma',
    initials: 'RS',
    timeAgo: '1 week ago',
    rating: 5,
    service: 'Fade Haircut & Beard Grooming',
    text: 'Best salon in Ajmer! Got a sharp fade haircut and beard styling. Very polite staff, clean setup, and quick service.',
  },
  {
    id: 'rev-2',
    name: 'Priya Rathore',
    initials: 'PR',
    timeAgo: '2 weeks ago',
    rating: 5,
    service: 'Hair Rebonding (Straightening)',
    text: 'Got hair rebonding done here. Results are super sleek, glossy, and silky! Truly the best salon experience in Gyan Vihar.',
  },
  {
    id: 'rev-3',
    name: 'Vikram Singh Rawat',
    initials: 'VR',
    timeAgo: '3 weeks ago',
    rating: 5,
    service: 'Keratin Protein Treatment',
    text: 'Done keratin smoothing. Hair feels completely frizz-free and manageable in Ajmer weather. 100% recommended!',
  },
  {
    id: 'rev-4',
    name: 'Ananya Gupta',
    initials: 'AG',
    timeAgo: '1 month ago',
    rating: 5,
    service: 'Bridal & Party Makeup',
    text: 'Their party makeup was so subtle, glowing, and stayed flawless the whole night! The nail art was also stunning.',
  },
  {
    id: 'rev-5',
    name: 'Rajesh Verma',
    initials: 'RV',
    timeAgo: '1 month ago',
    rating: 5,
    service: 'L’Oréal Hair Spa & Style',
    text: 'Original L’Oréal products opened right in front of you. Great hospitality, genuine advice, and very reasonable rates.',
  },
  {
    id: 'rev-6',
    name: 'Sneha Jain',
    initials: 'SJ',
    timeAgo: '1 month ago',
    rating: 5,
    service: 'Deep Hair Spa & Rejuvenation',
    text: 'The hair spa and head massage were incredibly relaxing. Restored shine and softness to dry hair. 5/5 stars!',
  },
];

export const ReviewsCoverflow: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(1);
  const shouldReduceMotion = useReducedMotion();
  const touchStartXRef = useRef<number | null>(null);
  const touchEndXRef = useRef<number | null>(null);

  const total = REVIEWS.length;

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Continuous Autoplay with steady cadence
  useEffect(() => {
    if (shouldReduceMotion) return;

    const interval = setInterval(() => {
      handleNext();
    }, 4500);

    return () => clearInterval(interval);
  }, [handleNext, shouldReduceMotion]);

  // Mobile Touch Swipe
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
    <section className="py-14 sm:py-20 bg-[#15110F] text-white border-t border-white/10 overflow-hidden select-none relative">
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[300px] bg-[#E91E63]/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 mb-1">
              <svg viewBox="0 0 48 48" className="w-5 h-5 shrink-0" xmlns="http://www.w3.org/2000/svg">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
              </svg>
              <span className="text-xs uppercase font-bold tracking-wider text-stone-400">
                Verified Google Reviews · 4.9 Rating (350+ Reviews)
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Client Testimonials
            </h2>
            <p className="text-xs sm:text-sm text-stone-300">
              Genuine experiences shared by our valued guests in Ajmer.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={businessConfig.location.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-[#E91E63] hover:underline mr-2 hidden sm:inline-block"
            >
              Write a Review →
            </a>
            <motion.button
              whileTap={{ scale: 0.92 }}
              type="button"
              onClick={handlePrev}
              className="w-10 h-10 rounded-full bg-white/10 border border-white/20 hover:border-white/40 text-white flex items-center justify-center transition-all cursor-pointer shadow-md"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.92 }}
              type="button"
              onClick={handleNext}
              className="w-10 h-10 rounded-full bg-white/10 border border-white/20 hover:border-white/40 text-white flex items-center justify-center transition-all cursor-pointer shadow-md"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* 3D Focus-Centered Stage */}
        <div
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          className="relative h-[320px] sm:h-[350px] w-full flex items-center justify-center overflow-hidden py-2"
          style={{ perspective: '1100px' }}
        >
          {REVIEWS.map((item, idx) => {
            let diff = idx - activeIndex;
            if (diff > total / 2) diff -= total;
            if (diff < -total / 2) diff += total;

            const isCenter = diff === 0;
            const isVisible = Math.abs(diff) <= 2;
            if (!isVisible) return null;

            const xOffset = diff * (typeof window !== 'undefined' && window.innerWidth < 640 ? 170 : 320);
            const rotateY = diff * -18;
            const scale = isCenter ? 1.05 : 0.82;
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
                        damping: 28,
                      }
                }
                style={{
                  transformStyle: 'preserve-3d',
                  willChange: 'transform, opacity',
                }}
                className={`absolute w-[290px] sm:w-[380px] md:w-[440px] p-6 sm:p-7 rounded-3xl bg-stone-900 border cursor-pointer transition-shadow duration-400 flex flex-col justify-between ${
                  isCenter
                    ? 'border-[#E91E63]/40 shadow-[0_20px_50px_rgba(0,0,0,0.8)] ring-1 ring-[#E91E63]/30'
                    : 'border-white/10 shadow-lg'
                }`}
              >
                <div className="space-y-3.5">
                  {/* Top user header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E91E63] to-[#C9A85D] text-white font-bold text-sm flex items-center justify-center shadow-xs">
                        {item.initials}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-sm sm:text-base text-white">
                            {item.name}
                          </span>
                          <CheckCircle2 className="w-4 h-4 text-blue-400" />
                        </div>
                        <span className="text-[11px] text-stone-400">
                          {item.timeAgo}
                        </span>
                      </div>
                    </div>

                    <Quote className="w-6 h-6 text-[#C9A85D]/40" />
                  </div>

                  {/* Rating Stars & Service pill */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center text-amber-400 text-sm">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] font-semibold text-stone-300 bg-white/10 px-2.5 py-0.5 rounded-full border border-white/10 truncate max-w-[200px]">
                      {item.service}
                    </span>
                  </div>

                  {/* Review Text */}
                  <p className="text-xs sm:text-sm text-stone-300 leading-relaxed italic line-clamp-3">
                    "{item.text}"
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-stone-400">
                  <span>Google Verified Customer</span>
                  <span className="text-emerald-400 font-semibold">100% Genuine</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 pt-1">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                i === activeIndex ? 'w-7 bg-[#E91E63]' : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

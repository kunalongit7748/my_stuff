import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useBooking } from '../../context/BookingContext';
import { servicesData } from '../../data/services';
import { ASSET_MAP } from '../../data/assets';
import { ServiceItem } from '../../types/service';
import { getServicePrice, formatPriceINR } from '../../utils/pricing';
import { ChevronLeft, ChevronRight, Plus, Check, ArrowRight, Sparkles } from 'lucide-react';

interface ShowcaseService {
  id: string;
  serviceId: string;
  title: string;
  category: string;
  categoryId: string;
  gender: 'women' | 'men';
  image: string;
  tagline: string;
}

const FEATURED_SERVICES: ShowcaseService[] = [
  {
    id: 'feat-rebonding',
    serviceId: 'srv-hair-rebonding-women',
    title: 'Permanent Hair Rebonding',
    category: 'Straightening & Smoothing',
    categoryId: 'rebonding',
    gender: 'women',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=85',
    tagline: 'Permanent glass-smooth straightening with deep nourishing neutralization.',
  },
  {
    id: 'feat-keratin',
    serviceId: 'srv-keratin-women',
    title: 'Keratin Protein Smoothing',
    category: 'Restorative Care',
    categoryId: 'keratin',
    gender: 'women',
    image: ASSET_MAP['hair-03'].url,
    tagline: 'Defies Ajmer humidity with zero frizz, high elasticity, and intense mirror shine.',
  },
  {
    id: 'feat-haircut-women',
    serviceId: 'srv-haircut-women',
    title: 'Master Precision Haircut',
    category: 'Couture Styling',
    categoryId: 'haircut',
    gender: 'women',
    image: ASSET_MAP['hair-01'].url,
    tagline: 'Custom face-framing layers, perimeter texturizing, and luxury blowdry finish.',
  },
  {
    id: 'feat-bridal',
    serviceId: 'srv-bridal-makeup',
    title: 'Royal Bridal & Party Artistry',
    category: 'Bridal Atelier',
    categoryId: 'makeup',
    gender: 'women',
    image: ASSET_MAP['makeup-01'].url,
    tagline: 'Long-wear waterproof HD bridal complexion, couture draping, and customized lashes.',
  },
  {
    id: 'feat-colour',
    serviceId: 'srv-global-colour',
    title: 'Global Dimensional Hair Colour',
    category: 'Tone & Balayage',
    categoryId: 'colour',
    gender: 'women',
    image: ASSET_MAP['hair-02'].url,
    tagline: 'Rich multitone pigments with ammonia-free formulation for rich, radiant hair fiber.',
  },
  {
    id: 'feat-mens-cut',
    serviceId: 'srv-mens-cut-fade',
    title: 'Men’s Scissor & Fade Sculpt',
    category: 'Men’s Care',
    categoryId: 'haircut',
    gender: 'men',
    image: ASSET_MAP['mens-01'].url,
    tagline: 'Custom scissor work, zero skin fade, razor edging, and scalp massage.',
  },
  {
    id: 'feat-hair-spa',
    serviceId: 'srv-hair-spa-deep',
    title: 'L’Oréal Deep Sensory Hair Spa',
    category: 'Scalp & Fiber Therapy',
    categoryId: 'treatments',
    gender: 'women',
    image: ASSET_MAP['interior-02'].url,
    tagline: 'Aromatherapy scalp massage and deep restorative hair fiber steam infusion.',
  },
  {
    id: 'feat-nails',
    serviceId: 'srv-nail-art-gel',
    title: 'Haute Couture Gel Nail Art',
    category: 'Nail Architecture',
    categoryId: 'nail-art',
    gender: 'women',
    image: ASSET_MAP['nails-01'].url,
    tagline: 'Designer gel enhancements, cuticle hydration, and precision hand-painted artistry.',
  },
];

export const ServicesShowcaseSection: React.FC = () => {
  const { toggleService, isServiceSelected, setActivePage, setActiveGender, setActiveCategory } = useBooking();
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const total = FEATURED_SERVICES.length;

  const touchStartXRef = useRef<number | null>(null);
  const touchEndXRef = useRef<number | null>(null);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Continuous smooth focus transfer: non-stop gentle pacing (Part 7.4)
  useEffect(() => {
    if (shouldReduceMotion) return;

    const interval = setInterval(() => {
      handleNext();
    }, 4000);

    return () => clearInterval(interval);
  }, [handleNext, shouldReduceMotion]);

  // Touch Swipe Handlers for mobile gestures
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.targetTouches[0].clientX;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    touchEndXRef.current = e.targetTouches[0].clientX;
  };

  const onTouchEnd = () => {
    if (!touchStartXRef.current || !touchEndXRef.current) return;
    const distance = touchStartXRef.current - touchEndXRef.current;
    if (distance > 45) {
      handleNext();
    } else if (distance < -45) {
      handlePrev();
    }
    touchStartXRef.current = null;
    touchEndXRef.current = null;
  };

  const getServiceItem = (item: ShowcaseService): ServiceItem => {
    const existing = servicesData.find((s) => s.id === item.serviceId);
    if (existing) return existing;
    return {
      id: item.serviceId,
      name: item.title,
      categoryId: item.categoryId,
      gender: item.gender,
      description: item.tagline,
      enabled: true,
      startingPrice: 500,
    };
  };

  const handleCardClick = (item: ShowcaseService) => {
    setActiveGender(item.gender);
    setActiveCategory(item.categoryId);
    setActivePage('services');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-12 sm:py-16 bg-[#15110F] text-white overflow-hidden relative select-none">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[550px] h-[320px] bg-[#E91E63]/12 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[420px] h-[260px] bg-[#C9A85D]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[#E91E63] text-xs font-bold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Tailored Salon Craft</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#FBF8F3]">
              Our Services
            </h2>
            {/* Desktop description only; removed redundant subtext on mobile */}
            <p className="hidden sm:block text-xs sm:text-sm text-stone-400 max-w-xl">
              Explore our full spectrum of master haircuts, permanent rebonding, keratin protein treatments, luxury hair spas, and royal bridal aesthetics.
            </p>
          </div>

          {/* Action CTAs & Arrows */}
          <div className="flex items-center gap-2.5">
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                setActivePage('services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-full bg-white/10 hover:bg-white/20 active:bg-[#E91E63] text-white border border-white/20 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-sm"
            >
              <span>View All Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={handlePrev}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer shadow-md"
              aria-label="Previous service"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={handleNext}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer shadow-md"
              aria-label="Next service"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* 3D Focus-Centered Carousel matching Signature Transformations */}
        <div
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          className="relative h-[410px] sm:h-[470px] md:h-[500px] w-full flex items-center justify-center overflow-hidden py-3"
          style={{ perspective: '1100px' }}
        >
          {FEATURED_SERVICES.map((item, idx) => {
            let diff = idx - activeIndex;
            if (diff > total / 2) diff -= total;
            if (diff < -total / 2) diff += total;

            const isCenter = diff === 0;
            const isVisible = Math.abs(diff) <= 2;
            if (!isVisible) return null;

            const xOffset = diff * (typeof window !== 'undefined' && window.innerWidth < 640 ? 150 : 260);
            const rotateY = diff * -25;
            const scale = isCenter ? 1.05 : Math.max(0.72, 1 - Math.abs(diff) * 0.18);
            const opacity = isCenter ? 1 : Math.max(0.45, 1 - Math.abs(diff) * 0.35);
            const zIndex = 20 - Math.abs(diff);

            const srv = getServiceItem(item);
            const price = getServicePrice(srv);
            const isAdded = isServiceSelected(srv.id);

            return (
              <motion.div
                key={item.id}
                onClick={() => {
                  if (isCenter) {
                    handleCardClick(item);
                  } else {
                    setActiveIndex(idx);
                  }
                }}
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
                className={`absolute w-[260px] sm:w-[320px] md:w-[360px] h-[360px] sm:h-[420px] md:h-[450px] rounded-3xl overflow-hidden cursor-pointer group transition-shadow duration-500 ${
                  isCenter
                    ? 'ring-2 ring-[#E91E63]/60 shadow-[0_20px_60px_rgba(0,0,0,0.85)]'
                    : 'shadow-2xl'
                }`}
              >
                {/* Photo */}
                <img
                  src={item.image}
                  alt={item.title}
                  loading={isCenter ? 'eager' : 'lazy'}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-700 ease-out"
                />

                {/* Layered Gradient Scrim */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-[#15110F] via-[#15110F]/45 to-transparent transition-opacity duration-300 ${
                    isCenter ? 'opacity-95' : 'opacity-75 group-hover:opacity-85'
                  }`}
                />

                {/* Top Category Badge */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                  <span className="text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/20 text-[#E91E63]">
                    {item.category}
                  </span>
                </div>

                {/* Real Price Pill Badge */}
                <div className="absolute top-4 right-4 z-10">
                  <span className="text-xs font-black text-white bg-[#E91E63] px-3 py-1 rounded-full shadow-lg border border-rose-300/30">
                    {formatPriceINR(price)}
                  </span>
                </div>

                {/* Bottom Integrated Overlay Content (No separate white box) */}
                <div className="absolute bottom-0 inset-x-0 p-5 space-y-2 z-10">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-white leading-tight drop-shadow-md">
                    {item.title}
                  </h3>
                  <p
                    className={`text-xs text-stone-300 leading-snug line-clamp-2 transition-all ${
                      isCenter ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {item.tagline}
                  </p>

                  {/* Action Controls */}
                  {isCenter && (
                    <div className="flex items-center gap-2 pt-2">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.92 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleService(srv);
                        }}
                        className={`flex-1 py-2 px-3 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-md ${
                          isAdded
                            ? 'bg-emerald-600 text-white'
                            : 'bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 text-white'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add Treatment</span>
                          </>
                        )}
                      </motion.button>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.92 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCardClick(item);
                        }}
                        className="py-2 px-3.5 rounded-full bg-[#E91E63] hover:bg-[#d81557] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-md flex items-center gap-1 shrink-0"
                      >
                        <span>Details</span>
                        <ArrowRight className="w-3 h-3" />
                      </motion.button>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Indicator dots */}
        <div className="flex items-center justify-center gap-2 pt-2">
          {FEATURED_SERVICES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                i === activeIndex ? 'w-8 bg-[#E91E63]' : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to service ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

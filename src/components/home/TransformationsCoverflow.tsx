import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, Maximize2 } from 'lucide-react';
import { GalleryLightbox, LightboxImage } from '../gallery/GalleryLightbox';
import { ASSET_MAP } from '../../data/assets';

export interface TransformationItem {
  id: string;
  title: string;
  category: string;
  beforeLabel?: string;
  afterLabel?: string;
  image: string;
  description: string;
}

const TRANSFORMATIONS: TransformationItem[] = [
  {
    id: 'tr-rebonding',
    title: 'Permanent Hair Rebonding & Smoothing',
    category: 'Texture Transformation',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=85',
    description: 'Silky, mirror-like straight texture with restorative fiber shine and long-lasting smoothness.',
  },
  {
    id: 'tr-balayage',
    title: 'Champagne Blonde Balayage & Tonal Gloss',
    category: 'Dimensional Colour',
    image: ASSET_MAP['hair-02'].url,
    description: 'Sun-drenched dimensional micro-blending with seamless root shadow and glossy high fiber shine.',
  },
  {
    id: 'tr-keratin',
    title: 'Keratin Protein Anti-Frizz Ritual',
    category: 'Protein Smoothing',
    image: ASSET_MAP['hair-03'].url,
    description: 'Infused hydrolysed protein and restorative botanicals for resilient, frizz-defying hair.',
  },
  {
    id: 'tr-bridal',
    title: 'Royal Bridal HD Artistry & Styling',
    category: 'Bridal Glamour',
    image: ASSET_MAP['makeup-01'].url,
    description: 'Flawless glass-skin complexion, sculpted bridal aesthetics, and couture hair chignon.',
  },
  {
    id: 'tr-grooming',
    title: 'Executive Razor Fade & Beard Sculpt',
    category: 'Men’s Luxury Grooming',
    image: ASSET_MAP['mens-01'].url,
    description: 'Precision shear layering, hand-finished skin fade, and hot towel botanical beard conditioning.',
  },
  {
    id: 'tr-cut',
    title: 'Precision Architectural Layered Cut',
    category: 'Master Haircut',
    image: ASSET_MAP['hair-01'].url,
    description: 'Custom perimeter sculpting and weightless interior layering tailored to individual bone structure.',
  },
  {
    id: 'tr-nail',
    title: 'Haute Couture Gel Extensions & Art',
    category: 'Nail Architecture',
    image: ASSET_MAP['nails-01'].url,
    description: 'Hand-sculpted gel nail enhancements with subtle gold leaf and high-gloss diamond finish.',
  },
];

export const TransformationsCoverflow: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(2);
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const touchStartXRef = useRef<number | null>(null);
  const touchEndXRef = useRef<number | null>(null);

  const total = TRANSFORMATIONS.length;

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Continuous Autoplay (Part 8.3: does NOT pause on mouse hover)
  useEffect(() => {
    if (lightboxImage || shouldReduceMotion) return;

    const interval = setInterval(() => {
      handleNext();
    }, 4200);

    return () => clearInterval(interval);
  }, [handleNext, lightboxImage, shouldReduceMotion]);

  // Touch Swipe Handlers for mobile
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

  const openLightbox = (item: TransformationItem) => {
    setLightboxImage({
      url: item.image,
      title: item.title,
      caption: item.description,
      category: item.category,
    });
  };

  return (
    <section className="py-12 sm:py-16 bg-[#15110F] text-white overflow-hidden relative select-none">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#E91E63]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[250px] bg-[#C9A85D]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6 relative z-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[#E91E63] text-xs font-bold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Couture Results</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#FBF8F3]">
              Signature Transformations
            </h2>
            <p className="text-xs sm:text-sm text-stone-400 max-w-xl">
              Experience master rebonding, lived-in balayage, and restorative hair alchemy tailored to your unique beauty.
            </p>
          </div>

          {/* Previous / Next Controls */}
          <div className="flex items-center gap-2.5">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={handlePrev}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer shadow-md"
              aria-label="Previous transformation"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={handleNext}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer shadow-md"
              aria-label="Next transformation"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* 3D Coverflow Carousel Stage */}
        <div
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          className="relative h-[420px] sm:h-[480px] md:h-[520px] w-full flex items-center justify-center overflow-hidden py-4"
          style={{ perspective: '1100px' }}
        >
          {TRANSFORMATIONS.map((item, idx) => {
            // Compute relative offset in loop: -2, -1, 0, 1, 2
            let diff = idx - activeIndex;
            if (diff > total / 2) diff -= total;
            if (diff < -total / 2) diff += total;

            const isCenter = diff === 0;
            const isVisible = Math.abs(diff) <= 2;

            if (!isVisible) return null;

            // 3D parameters
            const xOffset = diff * (window.innerWidth < 640 ? 150 : 260);
            const rotateY = diff * -25;
            const scale = isCenter ? 1.05 : Math.max(0.72, 1 - Math.abs(diff) * 0.18);
            const opacity = isCenter ? 1 : Math.max(0.45, 1 - Math.abs(diff) * 0.35);
            const zIndex = 20 - Math.abs(diff);

            return (
              <motion.div
                key={item.id}
                onClick={() => {
                  if (isCenter) {
                    openLightbox(item);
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
                        stiffness: 260,
                        damping: 26,
                        mass: 0.9,
                      }
                }
                style={{
                  transformStyle: 'preserve-3d',
                  willChange: 'transform, opacity',
                }}
                className={`absolute w-[260px] sm:w-[320px] md:w-[360px] h-[360px] sm:h-[420px] md:h-[460px] rounded-3xl overflow-hidden cursor-pointer group transition-shadow duration-500 ${
                  isCenter
                    ? 'ring-2 ring-[#C9A85D]/60 shadow-[0_20px_60px_rgba(0,0,0,0.8)]'
                    : 'shadow-2xl'
                }`}
              >
                {/* Photo */}
                <img
                  src={item.image}
                  alt={item.title}
                  loading={isCenter ? 'eager' : 'lazy'}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Layered Gradient Scrim */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-[#15110F] via-[#15110F]/35 to-transparent transition-opacity duration-300 ${
                    isCenter ? 'opacity-90' : 'opacity-70 group-hover:opacity-85'
                  }`}
                />

                {/* Top Category Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-[#E91E63]">
                    {item.category}
                  </span>
                </div>

                {/* Center Click-to-Enlarge Indicator */}
                {isCenter && (
                  <div className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                )}

                {/* Bottom Caption Information */}
                <div className="absolute bottom-0 inset-x-0 p-5 space-y-1.5 z-10">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-white leading-tight drop-shadow-md">
                    {item.title}
                  </h3>
                  <p
                    className={`text-xs text-stone-300 leading-snug line-clamp-2 transition-all ${
                      isCenter ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {item.description}
                  </p>
                  {isCenter && (
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#C9A85D] pt-1">
                      Tap to view details & full resolution →
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Indicator dots */}
        <div className="flex items-center justify-center gap-2 pt-2">
          {TRANSFORMATIONS.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                i === activeIndex ? 'w-8 bg-[#E91E63]' : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <GalleryLightbox
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
        onPrev={() => {
          if (!lightboxImage) return;
          const currIdx = TRANSFORMATIONS.findIndex((t) => t.image === lightboxImage.url);
          const prevIdx = (currIdx - 1 + total) % total;
          openLightbox(TRANSFORMATIONS[prevIdx]);
        }}
        onNext={() => {
          if (!lightboxImage) return;
          const currIdx = TRANSFORMATIONS.findIndex((t) => t.image === lightboxImage.url);
          const nextIdx = (currIdx + 1) % total;
          openLightbox(TRANSFORMATIONS[nextIdx]);
        }}
      />
    </section>
  );
};

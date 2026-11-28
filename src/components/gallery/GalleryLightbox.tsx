import React, { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export interface LightboxImage {
  url: string;
  title: string;
  caption?: string;
  category?: string;
}

interface GalleryLightboxProps {
  image: LightboxImage | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  image,
  onClose,
  onPrev,
  onNext,
}) => {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && onPrev) {
        onPrev();
      } else if (e.key === 'ArrowRight' && onNext) {
        onNext();
      }
    };

    if (image) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [image, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {image && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 md:p-8 select-none"
        >
          {/* 1. Backdrop Overlay (z-0): Soft blur behind the content */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md cursor-pointer z-0"
          />

          {/* 2. Top-Right Close Button (z-20) */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileTap={{ scale: 0.92 }}
            type="button"
            onClick={onClose}
            className="fixed top-4 right-4 sm:top-6 sm:right-6 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 active:bg-[#E91E63] backdrop-blur-xl border border-white/25 text-white flex items-center justify-center transition-all cursor-pointer shadow-xl"
            aria-label="Close image lightbox"
          >
            <X className="w-5 h-5" />
          </motion.button>

          {/* 3. Previous / Next Nav Arrows (z-20) */}
          {onPrev && (
            <motion.button
              whileTap={{ scale: 0.92 }}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              className="fixed left-3 sm:left-6 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-xl border border-white/25 text-white flex items-center justify-center transition-all cursor-pointer shadow-xl"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>
          )}

          {onNext && (
            <motion.button
              whileTap={{ scale: 0.92 }}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              className="fixed right-3 sm:right-6 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-xl border border-white/25 text-white flex items-center justify-center transition-all cursor-pointer shadow-xl"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          )}

          {/* 4. Sharp, Centered Foreground Image Container (z-10) */}
          <motion.div
            initial={{
              opacity: 0,
              scale: shouldReduceMotion ? 1 : 0.94,
              y: shouldReduceMotion ? 0 : 15,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: shouldReduceMotion ? 1 : 0.94,
              y: shouldReduceMotion ? 0 : 15,
            }}
            transition={{
              type: 'spring',
              stiffness: 350,
              damping: 26,
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 max-w-4xl max-h-[88vh] w-full bg-[#15110F] border border-white/20 rounded-3xl overflow-hidden shadow-2xl flex flex-col pointer-events-auto"
          >
            {/* The Image Itself: Sharp, Centered, Fully Visible */}
            <div className="relative w-full flex-1 min-h-[260px] max-h-[66vh] bg-black/80 flex items-center justify-center overflow-hidden p-2">
              <img
                src={image.url}
                alt={image.title}
                referrerPolicy="no-referrer"
                className="max-h-[64vh] w-auto max-w-full object-contain rounded-xl select-none shadow-2xl"
              />
            </div>

            {/* Caption & Metadata Footer */}
            <div className="p-4 sm:p-5 bg-stone-900 text-white border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                {image.category && (
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#E91E63]">
                    <Sparkles className="w-3 h-3" />
                    <span>{image.category}</span>
                  </div>
                )}
                <h3 className="font-serif text-base sm:text-xl font-bold tracking-tight text-white leading-tight">
                  {image.title}
                </h3>
                {image.caption && (
                  <p className="text-xs text-stone-300 leading-relaxed max-w-xl">
                    {image.caption}
                  </p>
                )}
              </div>

              <div className="text-stone-400 text-xs shrink-0 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-stone-300 text-[11px] font-medium">
                  Press Esc to close
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

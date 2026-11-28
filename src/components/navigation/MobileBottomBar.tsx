import React, { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useBooking } from '../../context/BookingContext';
import { Home, Sparkles, Image, Phone } from 'lucide-react';

interface TabItem {
  id: 'home' | 'services' | 'gallery' | 'contact';
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const TABS: TabItem[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'services', label: 'Services', icon: Sparkles },
  { id: 'gallery', label: 'Gallery', icon: Image },
  { id: 'contact', label: 'Contact', icon: Phone },
];

export const MobileBottomBar: React.FC = () => {
  const { activePage, setActivePage } = useBooking();
  const shouldReduceMotion = useReducedMotion();
  const navRef = useRef<HTMLElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragProgress, setDragProgress] = useState<number | null>(null);

  // Cached geometry for drag tracking
  const navBoundsRef = useRef<{ left: number; width: number } | null>(null);

  // Compute active tab index (default to 0 if on about or unspecified)
  const activeIndex = TABS.findIndex((t) => t.id === activePage);
  const baseIndex = activeIndex === -1 ? 0 : activeIndex;

  // The displayed indicator position (0, 1, 2, 3 or fractional while dragging)
  const displayedIndex = isDragging && dragProgress !== null ? dragProgress : baseIndex;

  // Clamped pointer-to-tab-index calculator
  const calculateIndexFromPointer = useCallback((clientX: number): number => {
    if (!navBoundsRef.current) return baseIndex;
    const { left, width } = navBoundsRef.current;
    const relativeX = clientX - left;
    // Map relative X across 4 equal columns (center of col 0 is 0, col 3 is 3)
    const segmentWidth = width / TABS.length;
    const target = (relativeX - segmentWidth / 2) / segmentWidth;
    return Math.max(0, Math.min(TABS.length - 1, target));
  }, [baseIndex]);

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    if (navRef.current) {
      const rect = navRef.current.getBoundingClientRect();
      navBoundsRef.current = { left: rect.left, width: rect.width };
    }
    setIsDragging(true);
    const continuousIndex = calculateIndexFromPointer(e.clientX);
    setDragProgress(continuousIndex);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!isDragging || !navBoundsRef.current) return;
    const continuousIndex = calculateIndexFromPointer(e.clientX);
    setDragProgress(continuousIndex);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    if (!isDragging) return;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
    const finalContinuous = calculateIndexFromPointer(e.clientX);
    const roundedIndex = Math.round(finalContinuous);
    const clampedIndex = Math.max(0, Math.min(TABS.length - 1, roundedIndex));

    setIsDragging(false);
    setDragProgress(null);
    navBoundsRef.current = null;

    const targetTab = TABS[clampedIndex];
    if (targetTab && targetTab.id !== activePage) {
      setActivePage(targetTab.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePointerCancel = () => {
    setIsDragging(false);
    setDragProgress(null);
    navBoundsRef.current = null;
  };

  const handleTabClick = (tabId: 'home' | 'services' | 'gallery' | 'contact') => {
    if (activePage !== tabId) {
      setActivePage(tabId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // ColorOS Rubbery Spring: slight tactile flex and clean settling without glow
  const springTransition = shouldReduceMotion
    ? { duration: 0.15 }
    : {
        type: 'spring' as const,
        stiffness: 380,
        damping: 26,
        mass: 0.8,
      };

  return (
    <div className="md:hidden fixed bottom-4 inset-x-0 z-40 flex justify-center pointer-events-none select-none px-4">
      <nav
        ref={navRef}
        aria-label="Mobile Navigation Dock"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        style={{ touchAction: 'pan-y' }}
        className="pointer-events-auto relative w-full max-w-[360px] h-[58px] rounded-full bg-[#15110F]/80 backdrop-blur-2xl border border-white/15 shadow-[0_12px_36px_rgba(0,0,0,0.5)] flex items-center cursor-grab active:cursor-grabbing overflow-hidden"
      >
        {/* Equal 4-Column Track for 100% Mathematical Symmetry */}
        <div className="relative w-full h-full grid grid-cols-4 items-center">
          {/* Symmetrical Indicator: Exactly 25% width, zero glow, clean frosted glass */}
          <motion.div
            className="absolute top-0 bottom-0 pointer-events-none p-1.5"
            style={{ width: '25%' }}
            animate={{
              x: `${displayedIndex * 100}%`,
              scale: isDragging ? 1.03 : 1,
            }}
            transition={isDragging ? { duration: 0 } : springTransition}
          >
            <div className="w-full h-full rounded-full bg-white/10 border border-white/20 backdrop-blur-md" />
          </motion.div>

          {/* Tab Destinations */}
          {TABS.map((tab, idx) => {
            const Icon = tab.icon;
            const isSelected = baseIndex === idx;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabClick(tab.id)}
                className="relative z-10 w-full h-full flex flex-col items-center justify-center cursor-pointer focus:outline-none transition-transform active:scale-95"
              >
                <motion.div
                  animate={{
                    scale: isSelected ? 1.04 : 1,
                    y: isSelected ? -1 : 0,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 400,
                    damping: 26,
                  }}
                  className={`flex flex-col items-center justify-center transition-colors duration-200 ${
                    isSelected ? 'text-[#E91E63]' : 'text-stone-300 hover:text-white'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 sm:w-4.5 sm:h-4.5 transition-colors duration-200 ${
                      isSelected
                        ? 'text-[#E91E63] stroke-[2.2]'
                        : 'text-stone-300 stroke-[1.8]'
                    }`}
                  />
                  <span
                    className={`text-[10px] tracking-tight leading-none mt-1 transition-all ${
                      isSelected ? 'font-bold text-[#E91E63]' : 'font-medium text-stone-300'
                    }`}
                  >
                    {tab.label}
                  </span>
                </motion.div>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

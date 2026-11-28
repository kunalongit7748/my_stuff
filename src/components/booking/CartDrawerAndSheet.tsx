import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion, Variants } from 'framer-motion';
import { useBooking } from '../../context/BookingContext';
import { getServicePrice, formatPriceINR } from '../../utils/pricing';
import {
  X,
  Trash2,
  Calendar,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  ShoppingBag,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export const CartDrawerAndSheet: React.FC = () => {
  const {
    selectedServices,
    removeService,
    clearServices,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    setIsTimeModalOpen,
    totalPriceFormatted,
  } = useBooking();

  const shouldReduceMotion = useReducedMotion();
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);

  const hasItems = selectedServices.length > 0;

  const handleProceedToBook = () => {
    setIsCartDrawerOpen(false);
    setIsMobileExpanded(false);
    setIsTimeModalOpen(true);
  };

  // Coordinated wave animation container with elegant cadence (Part 13.4)
  const waveContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  const waveItemVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 14, scale: 0.97 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 280,
        damping: 26,
      },
    },
  };

  return (
    <>
      {/* ============================================================ */}
      {/* 1. DESKTOP: REFINED RIGHT-SIDE DRAWER WITH SMOOTH CADENCE     */}
      {/* ============================================================ */}
      <AnimatePresence>
        {isCartDrawerOpen && hasItems && (
          <div className="hidden lg:block">
            {/* Backdrop with frosted blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.32 }}
              onClick={() => setIsCartDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-[#15110F]/70 backdrop-blur-xs select-none"
              style={{ willChange: 'opacity' }}
            />

            {/* Side-Drawer sliding from right (slightly slower, more luxurious) */}
            <motion.aside
              aria-label="Desktop Cart Drawer"
              initial={{ x: shouldReduceMotion ? 0 : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: shouldReduceMotion ? 0 : '100%' }}
              transition={{
                type: 'spring',
                damping: 28,
                stiffness: 240,
                mass: 0.95,
              }}
              style={{ willChange: 'transform' }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[420px] bg-[#15110F] text-white border-l border-white/15 shadow-2xl flex flex-col select-none overflow-hidden"
            >
              {/* Drawer Header */}
              <div className="p-6 pb-4 border-b border-white/10 flex items-center justify-between bg-stone-900/90 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#E91E63]/20 border border-[#E91E63]/40 flex items-center justify-center text-[#E91E63]">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg text-white leading-tight">
                      Selected Treatments
                    </h3>
                    <span className="text-xs text-[#E91E63] font-bold">
                      {selectedServices.length}{' '}
                      {selectedServices.length === 1 ? 'service' : 'services'} · Total: {totalPriceFormatted}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={clearServices}
                    className="p-2 text-stone-400 hover:text-[#E91E63] transition-colors text-xs font-semibold cursor-pointer"
                    title="Clear all"
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsCartDrawerOpen(false)}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-stone-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Close cart"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Drawer Items: Coordinated Waves */}
              <motion.div
                variants={waveContainerVariants}
                initial="hidden"
                animate="visible"
                className="flex-1 overflow-y-auto p-6 space-y-3"
              >
                <AnimatePresence mode="popLayout">
                  {selectedServices.map((service, index) => {
                    const price = getServicePrice(service);
                    return (
                      <motion.div
                        layout
                        key={service.id}
                        variants={waveItemVariants}
                        exit={{
                          opacity: 0,
                          scale: 0.9,
                          transition: { duration: 0.2 },
                        }}
                        className="p-4 rounded-2xl bg-stone-900 border border-white/10 flex items-center justify-between gap-3 group hover:border-white/25 transition-colors shadow-sm"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-6 h-6 rounded-full bg-white/10 border border-white/15 text-stone-300 font-bold text-[11px] flex items-center justify-center shrink-0">
                            {index + 1}
                          </span>
                          <div className="truncate">
                            <h4 className="font-semibold text-sm text-white truncate">
                              {service.name}
                            </h4>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-xs font-bold text-[#E91E63]">
                                {formatPriceINR(price)}
                              </span>
                              <span className="text-[10px] text-stone-400 capitalize">
                                {service.gender === 'unisex' ? 'All Genders' : `${service.gender}'s Care`}
                              </span>
                            </div>
                          </div>
                        </div>

                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          type="button"
                          onClick={() => removeService(service.id)}
                          className="p-2 text-stone-400 hover:text-[#E91E63] transition-colors cursor-pointer shrink-0"
                          title="Remove service"
                        >
                          <Trash2 className="w-4 h-4" />
                        </motion.button>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </motion.div>

              {/* Drawer Footer */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.15 }}
                className="p-6 border-t border-white/10 bg-stone-900/90 space-y-3.5"
              >
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between text-white">
                  <div>
                    <span className="text-[11px] text-stone-400 uppercase tracking-wider font-semibold block">
                      Total Estimated Amount
                    </span>
                    <span className="text-2xl font-bold font-serif text-white">
                      {totalPriceFormatted}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[#E91E63] font-semibold">
                    <Sparkles className="w-4 h-4" />
                    <span>Pay at Salon</span>
                  </div>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleProceedToBook}
                  className="w-full py-3.5 px-6 rounded-full bg-[#E91E63] hover:bg-[#d81557] text-white font-bold text-xs tracking-wider uppercase transition-colors cursor-pointer shadow-xl shadow-rose-950/40 flex items-center justify-center gap-2 border border-rose-400/30"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Pick Date & Time</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </motion.div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* ============================================================ */}
      {/* 2. MOBILE: BOTTOM SHEET CART                                  */}
      {/* Total price is protected from truncation (shrink-0)           */}
      {/* ============================================================ */}
      <AnimatePresence>
        {hasItems && (
          <aside
            aria-label="Mobile Bottom Sheet Cart"
            className="lg:hidden fixed bottom-[76px] inset-x-0 z-40 select-none pointer-events-auto px-3.5"
          >
            <motion.div
              initial={{ y: shouldReduceMotion ? 0 : 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: shouldReduceMotion ? 0 : 80, opacity: 0 }}
              transition={{
                type: 'spring',
                damping: 26,
                stiffness: 300,
              }}
              className="rounded-3xl bg-[#15110F]/95 backdrop-blur-xl text-white shadow-2xl border border-white/15 overflow-hidden"
            >
              {/* Expandable item list */}
              <AnimatePresence>
                {isMobileExpanded && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="border-b border-white/10 max-h-52 overflow-y-auto px-4 py-3 space-y-2 bg-stone-900/90"
                  >
                    <div className="flex items-center justify-between text-xs text-stone-400 pb-1">
                      <span className="font-semibold">
                        Selected Treatments ({selectedServices.length})
                      </span>
                      <button
                        type="button"
                        onClick={clearServices}
                        className="text-[#E91E63] hover:underline cursor-pointer font-medium"
                      >
                        Clear All
                      </button>
                    </div>

                    <AnimatePresence mode="popLayout">
                      {selectedServices.map((service) => {
                        const price = getServicePrice(service);
                        return (
                          <motion.div
                            layout
                            key={service.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="py-1.5 flex items-center justify-between gap-2 text-xs"
                          >
                            <div className="truncate flex-1">
                              <span className="text-stone-200">{service.name}</span>
                            </div>
                            <span className="text-[#E91E63] font-bold shrink-0 ml-1">
                              {formatPriceINR(price)}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeService(service.id)}
                              className="p-1 text-stone-400 hover:text-rose-400 cursor-pointer shrink-0"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Main Compact Row: Protected non-truncating total price */}
              <div className="p-3 flex items-center justify-between gap-2.5">
                {/* Left: Count Badge + Toggle */}
                <button
                  type="button"
                  onClick={() => setIsMobileExpanded(!isMobileExpanded)}
                  className="flex items-center gap-2 text-left cursor-pointer shrink-0"
                >
                  <div className="w-8 h-8 rounded-full bg-[#E91E63] text-white font-black text-xs flex items-center justify-center shrink-0 shadow-md">
                    {selectedServices.length}
                  </div>
                  <div className="flex items-center gap-1 text-xs font-bold text-white">
                    <span>{selectedServices.length} Selected</span>
                    {isMobileExpanded ? (
                      <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
                    ) : (
                      <ChevronUp className="w-3.5 h-3.5 text-stone-400" />
                    )}
                  </div>
                </button>

                {/* Center: Total Price (Guaranteed NO Truncation) */}
                <div className="flex-1 text-right sm:text-center px-1">
                  <span className="text-[10px] text-stone-400 uppercase font-semibold block leading-none">
                    Total
                  </span>
                  <span className="font-serif font-bold text-sm sm:text-base text-rose-300 whitespace-nowrap">
                    {totalPriceFormatted}
                  </span>
                </div>

                {/* Right: Book Action */}
                <motion.button
                  whileTap={{ scale: 0.93 }}
                  type="button"
                  onClick={handleProceedToBook}
                  className="py-2.5 px-4 rounded-full bg-[#E91E63] active:bg-[#d81557] text-white font-bold text-xs tracking-wider uppercase transition-colors cursor-pointer shadow-md flex items-center gap-1 shrink-0 border border-rose-400/30"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>BOOK</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </motion.button>
              </div>
            </motion.div>
          </aside>
        )}
      </AnimatePresence>
    </>
  );
};

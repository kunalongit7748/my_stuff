import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useBooking } from '../../context/BookingContext';
import { businessConfig } from '../../data/business';
import { ASSET_MAP } from '../../data/assets';
import { Sparkles, ShieldCheck, HeartHandshake, Award, ArrowRight } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const { setActivePage } = useBooking();
  const shouldReduceMotion = useReducedMotion();

  const values = [
    {
      icon: Award,
      title: 'Master Artistry',
      description: 'L’Oréal-certified stylists specializing in precision haircutting and texture transformations.',
    },
    {
      icon: ShieldCheck,
      title: 'Purity & Hygiene',
      description: 'Medical-grade sanitation, single-use client kits, and 100% authentic international hair formulas.',
    },
    {
      icon: HeartHandshake,
      title: 'Bespoke Consultation',
      description: 'Every session begins with an attentive one-on-one dialogue tailored to your personal aesthetic.',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#15110F] text-white relative overflow-hidden select-none">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#C9A85D]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-[#E91E63]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Visual Composition (Left Column) */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-stone-900 aspect-[4/3] sm:aspect-[16/11]">
              <img
                src={ASSET_MAP['interior-01'].url}
                alt="Perfect Shine Unisex Salon Interior Ambience"
                className="w-full h-full object-cover object-center"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#15110F] via-transparent to-transparent opacity-80" />

              {/* Floating detail tag */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/20 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#C9A85D] font-bold block">
                    Our Studio Space
                  </span>
                  <span className="text-sm font-semibold text-white">
                    B K Kaul Road, Gyan Vihar, Ajmer
                  </span>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#E91E63]/20 border border-[#E91E63]/40 flex items-center justify-center text-[#E91E63]">
                  <Sparkles className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Overlapping secondary decorative photo */}
            <div className="hidden sm:block absolute -bottom-8 -right-6 w-48 h-48 rounded-2xl overflow-hidden border-2 border-[#15110F] shadow-2xl">
              <img
                src={ASSET_MAP['hair-01'].url}
                alt="Precision Stylist at work"
                className="w-full h-full object-cover object-center"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          {/* Content Story (Right Column) */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[#C9A85D] text-xs font-bold tracking-widest uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Our Philosophy</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#FBF8F3] leading-tight">
                Where Personal Care Meets <span className="text-[#E91E63]">Contemporary Style</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
              At Perfect Shine Unisex Salon, we believe exceptional styling begins with attentive listening. Founded on B K Kaul Road in Ajmer, our atelier combines calm luxury, international hair science, and couture styling techniques to empower your personal confidence.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {values.map((v, i) => {
                const Icon = v.icon;
                return (
                  <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                    <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-[#C9A85D]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-serif font-bold text-sm text-white">
                      {v.title}
                    </h3>
                    <p className="text-[11px] text-stone-400 leading-relaxed">
                      {v.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setActivePage('services');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3.5 rounded-full bg-[#E91E63] hover:bg-[#d81557] active:scale-95 text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg flex items-center gap-2"
              >
                <span>Explore Full Menu</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setActivePage('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 border border-white/20 text-white font-semibold text-xs tracking-wider uppercase transition-all cursor-pointer"
              >
                Read Full Story
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useBooking } from '../../context/BookingContext';
import { businessConfig } from '../../data/business';
import { ASSET_MAP } from '../../data/assets';
import { Sparkles, Award, ShieldCheck, HeartHandshake, MapPin, Clock, Phone, ArrowRight, Scissors } from 'lucide-react';
import { Footer } from '../footer/Footer';

export const AboutPage: React.FC = () => {
  const { setActivePage } = useBooking();
  const shouldReduceMotion = useReducedMotion();

  const milestones = [
    {
      num: '01',
      title: 'Our Ajmer Atelier',
      desc: 'Established on B K Kaul Road in Gyan Vihar Colony, bringing world-class salon ergonomics, tranquil luxury, and master styling to Rajasthan.',
    },
    {
      num: '02',
      title: 'L’Oréal Certified Craft',
      desc: 'Our specialists are rigorously trained in micro-foil blonding, chemical rebonding, keratin fiber alignment, and couture bridal aesthetics.',
    },
    {
      num: '03',
      title: '4.9 Star Google Reputation',
      desc: 'Celebrated by over 350+ genuine client reviews for transparent pricing, medical-grade hygiene, and personalized beauty care.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#15110F] text-white font-sans selection:bg-[#E91E63]/20 selection:text-[#E91E63]">
      {/* Editorial Hero Header */}
      <section className="relative pt-32 sm:pt-40 pb-16 sm:pb-24 bg-[#15110F] text-white overflow-hidden select-none">
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src={ASSET_MAP['interior-01'].url}
            alt="Perfect Shine Salon Studio"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#15110F] via-[#15110F]/80 to-[#15110F]/60" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#C9A85D] text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Perfect Shine Story</span>
          </div>

          <h1 className="font-serif text-3xl xs:text-4xl sm:text-6xl font-bold tracking-tight text-[#FBF8F3] leading-tight">
            Craftsmanship. Comfort. <br />
            <span className="text-[#E91E63]">Uncompromising Care.</span>
          </h1>

          <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Welcome to Perfect Shine Unisex Salon — Ajmer’s dedicated sanctuary for precision haircuts, permanent hair rebonding, keratin therapies, and celebratory makeup.
          </p>
        </div>
      </section>

      {/* Main Editorial Split Body */}
      <section className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#E91E63] flex items-center gap-1.5">
                <Scissors className="w-3.5 h-3.5" />
                <span>Dedicated to Your Confidence</span>
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                Beauty Tailored to Every Individual
              </h2>
            </div>

            <p className="text-stone-300 leading-relaxed text-sm sm:text-base">
              At Perfect Shine, every haircut, hair wash, and color application is treated as an individual craft. We recognize that no two clients share the same hair texture, skin tone, or daily lifestyle. Our stylists focus on tailoring results that flatter your natural features while remaining effortlessly manageable at home.
            </p>

            <p className="text-stone-300 leading-relaxed text-sm sm:text-base">
              From our ergonomic styling chairs and lighted vanity stations to our private bridal suite and dedicated hair spa rooms, every square foot of our salon is designed to offer a tranquil escape from daily bustle.
            </p>

            <div className="pt-2">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setActivePage('services');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-7 py-3.5 rounded-full bg-[#E91E63] hover:bg-[#d81557] text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-lg shadow-rose-950/40 inline-flex items-center gap-2 border border-rose-400/30"
              >
                <span>Browse Salon Services</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>

          {/* High-quality Coherent Studio & Styling Photography */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-3xl overflow-hidden border border-white/15 shadow-2xl aspect-[4/5] bg-stone-900 group">
              <img
                src={ASSET_MAP['hair-01'].url}
                alt="Precision Stylist Tailoring"
                className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="rounded-3xl overflow-hidden border border-white/15 shadow-2xl aspect-[4/5] bg-stone-900 mt-6 sm:mt-10 group">
              <img
                src={ASSET_MAP['interior-02'].url}
                alt="Hair Spa Suite Ambience"
                className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        {/* Milestones / Credibility Pillars (Dark Luxury Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {milestones.map((item, idx) => (
            <div
              key={idx}
              className="p-7 sm:p-8 rounded-3xl bg-white/5 border border-white/10 shadow-lg space-y-3 hover:border-white/25 transition-all"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#E91E63]/20 border border-[#E91E63]/40 text-[#E91E63] flex items-center justify-center font-serif font-black text-lg">
                {item.num}
              </div>
              <h3 className="font-serif text-xl font-bold text-white">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Studio Location & Practical Information */}
        <div className="rounded-3xl bg-stone-900/90 text-white p-7 sm:p-12 border border-white/15 shadow-2xl grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#C9A85D] block">
              Direct Contact
            </span>
            <h3 className="font-serif text-2xl font-bold text-[#FBF8F3]">
              Visit Our Salon
            </h3>
            <p className="text-xs text-stone-400">
              Conveniently located on B K Kaul Road with accessible parking and warm hospitality.
            </p>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-stone-300">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#E91E63] shrink-0 mt-0.5" />
              <span>{businessConfig.location.addressLine1}, {businessConfig.location.addressLine2}, {businessConfig.location.city}</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#C9A85D] shrink-0" />
              <span>Open 7 Days: 10:00 AM – 9:00 PM</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-[#E91E63] shrink-0" />
              <span>{businessConfig.contact.phoneDisplay}</span>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-3">
            <motion.a
              whileTap={{ scale: 0.96 }}
              href={businessConfig.location.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-6 rounded-full bg-white hover:bg-stone-100 text-[#15110F] text-xs font-bold uppercase tracking-wider text-center transition-colors shadow-sm"
            >
              Get Directions on Google Maps
            </motion.a>
            <motion.button
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={() => {
                setActivePage('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="py-3 px-6 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold text-center transition-colors cursor-pointer"
            >
              Contact Our Front Desk
            </motion.button>
          </div>
        </div>
      </section>

      {/* Footer on About page */}
      <Footer />
    </div>
  );
};

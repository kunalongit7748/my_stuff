import React, { useRef, useEffect, useMemo } from 'react';
import { useBooking, ConfirmedBookingInfo } from '../../context/BookingContext';
import { servicesData } from '../../data/services';
import { ASSET_MAP } from '../../data/assets';
import { businessConfig } from '../../data/business';
import {
  Check,
  Plus,
  Calendar,
  MessageCircle,
  Download,
  Sparkles,
  Scissors,
  UserCheck,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { ServiceItem } from '../../types/service';
import { getServicePrice, formatPriceINR } from '../../utils/pricing';

interface ServiceRowCardProps {
  service: ServiceItem;
  isAdded: boolean;
  onToggle: (service: ServiceItem) => void;
}

const ServiceRowCard = React.memo<ServiceRowCardProps>(
  ({ service, isAdded, onToggle }) => {
    const price = getServicePrice(service);

    return (
      <motion.div
        whileTap={{ scale: 0.98 }}
        onClick={() => onToggle(service)}
        style={{ willChange: 'transform' }}
        className={`p-3.5 sm:p-4 rounded-2xl border flex items-center justify-between gap-3 transition-all duration-200 cursor-pointer ${
          isAdded
            ? 'bg-[#E91E63]/10 border-[#E91E63] ring-1 ring-[#E91E63]/30 shadow-xs'
            : 'bg-stone-900/80 border-white/10 hover:border-white/25 hover:shadow-md'
        }`}
      >
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-xs sm:text-sm text-white leading-tight truncate">
            {service.name}
          </h4>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs sm:text-sm font-black text-[#E91E63]">
              {formatPriceINR(price)}
            </span>
            {service.durationFormatted && (
              <span className="text-[11px] text-stone-400">
                · {service.durationFormatted}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggle(service);
          }}
          className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shrink-0 transition-transform active:scale-90 cursor-pointer ${
            isAdded
              ? 'bg-[#E91E63] text-white shadow-xs'
              : 'border border-white/20 text-stone-300 hover:border-white/40 bg-white/5 hover:bg-white/10'
          }`}
          aria-label={isAdded ? `Remove ${service.name}` : `Add ${service.name}`}
        >
          {isAdded ? (
            <Check className="w-4 h-4 stroke-[2.5]" />
          ) : (
            <Plus className="w-4 h-4 stroke-[2.5]" />
          )}
        </button>
      </motion.div>
    );
  },
  (prev, next) => prev.isAdded === next.isAdded && prev.service.id === next.service.id
);

export const EnrichBookingSystem: React.FC = () => {
  const {
    toggleService,
    isServiceSelected,
    bookingSubView,
    activeCategory,
    setActiveCategory,
    activeGender,
    setActiveGender,
    confirmedBooking,
    resetBookingFlow,
  } = useBooking();

  const circularRailRef = useRef<HTMLDivElement>(null);
  const pillsBarRef = useRef<HTMLDivElement>(null);
  const isManualScrollRef = useRef<boolean>(false);
  const scrollTimeoutRef = useRef<number | null>(null);

  interface CategoryMeta {
    id: string;
    name: string;
    menName?: string;
    image: string;
  }

  const CATEGORY_REGISTRY: CategoryMeta[] = [
    { id: 'haircut', name: 'Hair Cut', image: ASSET_MAP['hair-01'].url },
    { id: 'beard', name: 'Beard & Shave', image: ASSET_MAP['mens-01'].url },
    { id: 'hair-wash', name: 'Hair Wash', image: ASSET_MAP['interior-02'].url },
    { id: 'rebonding', name: 'Hair Rebonding', image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80' },
    { id: 'keratin', name: 'Keratin', image: ASSET_MAP['hair-03'].url },
    { id: 'colour', name: 'Colour', image: ASSET_MAP['hair-02'].url },
    { id: 'treatments', name: 'Treatments', image: ASSET_MAP['beauty-02'].url },
    { id: 'makeup', name: 'Makeup', menName: 'Groom Makeup', image: ASSET_MAP['makeup-01'].url },
    { id: 'nail-art', name: 'Nail Art', image: ASSET_MAP['nails-01'].url },
    { id: 'styling', name: 'Styling', image: ASSET_MAP['hair-03'].url },
    { id: 'manicure', name: 'Manicure & Spa', menName: 'Grooming', image: ASSET_MAP['nails-01'].url },
    { id: 'threading', name: 'Threading & Wax', image: ASSET_MAP['waxing-01'].url },
  ];

  // Dynamically generate complete category list strictly from existing services data
  const displayedCategories = useMemo(() => {
    return CATEGORY_REGISTRY.map((cat) => {
      const hasServices = servicesData.some((s) => {
        const matchesCategory = s.categoryId === cat.id;
        const matchesGender = activeGender === 'all' || s.gender === activeGender || s.gender === 'unisex';
        return matchesCategory && matchesGender && s.enabled;
      });
      if (!hasServices) return null;
      return {
        id: cat.id,
        name: activeGender === 'men' && cat.menName ? cat.menName : cat.name,
        image: cat.image,
      };
    }).filter(Boolean) as { id: string; name: string; image: string }[];
  }, [activeGender]);

  // Viewport-relative bidirectional scroll spy with sticky header clearance
  useEffect(() => {
    if (activeGender === null || bookingSubView !== 'catalog') return;

    const handleScroll = () => {
      if (isManualScrollRef.current) return;
      const headerOffset = window.innerWidth >= 640 ? 150 : 135;

      if (window.scrollY < 100) {
        if (activeCategory !== 'all') {
          setActiveCategory('all');
        }
        return;
      }

      let detectedCategory: string | null = null;

      for (let i = 0; i < displayedCategories.length; i++) {
        const cat = displayedCategories[i];
        const el = document.getElementById(`section-${cat.id}`);
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        if (rect.top <= headerOffset + 45 && rect.bottom > headerOffset) {
          detectedCategory = cat.id;
          break;
        }
      }

      if (!detectedCategory && window.innerHeight + window.scrollY >= document.body.offsetHeight - 60) {
        if (displayedCategories.length > 0) {
          detectedCategory = displayedCategories[displayedCategories.length - 1].id;
        }
      }

      if (detectedCategory && detectedCategory !== activeCategory) {
        setActiveCategory(detectedCategory);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeGender, bookingSubView, displayedCategories, activeCategory, setActiveCategory]);

  // Keep active category pill visible horizontally
  useEffect(() => {
    if (!pillsBarRef.current) return;
    const activePill = pillsBarRef.current.querySelector<HTMLElement>(`[data-category-pill="${activeCategory}"]`);
    if (activePill && pillsBarRef.current) {
      const container = pillsBarRef.current;
      const pillLeft = activePill.offsetLeft;
      const pillWidth = activePill.offsetWidth;
      const containerWidth = container.offsetWidth;
      const targetScrollLeft = pillLeft - (containerWidth / 2) + (pillWidth / 2);
      container.scrollTo({ left: Math.max(0, targetScrollLeft), behavior: 'smooth' });
    }
  }, [activeCategory]);

  const scrollToCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
    isManualScrollRef.current = true;
    if (scrollTimeoutRef.current) {
      window.clearTimeout(scrollTimeoutRef.current);
    }

    if (categoryId === 'all') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(`section-${categoryId}`);
      if (el) {
        const headerOffset = window.innerWidth >= 640 ? 150 : 135;
        const elementPosition = el.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: Math.max(0, offsetPosition),
          behavior: 'smooth',
        });
      }
    }

    scrollTimeoutRef.current = window.setTimeout(() => {
      isManualScrollRef.current = false;
    }, 850);
  };

  const handleOpenWhatsApp = (info: ConfirmedBookingInfo) => {
    const servicesList = info.services
      .map((s, idx) => `  ${idx + 1}. ${s.name}`)
      .join('\n');

    const msg =
      `Hello ${businessConfig.brandMark}!\n\n` +
      `I would like to book an appointment:\n` +
      `Date: ${info.dateLabel}\n` +
      `Time: ${info.timeSlot}\n\n` +
      `Services:\n${servicesList}\n\n` +
      `Client Name: ${info.client.name}\n\n` +
      `Please confirm my appointment slot. Thank you!`;

    const encoded = encodeURIComponent(msg);
    const targetPhone = businessConfig.contact.whatsappNumber;
    window.open(`https://wa.me/${targetPhone}?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  const handleDownloadCalendar = (info: ConfirmedBookingInfo) => {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() + 1);
    const endDate = new Date(startDate.getTime() + (info.totalDurationMinutes || 60) * 60000);

    const formatIcs = (d: Date) => d.toISOString().replace(/-|:|\.\d+/g, '');
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Perfect Shine Salon//Booking//EN',
      'BEGIN:VEVENT',
      `UID:${info.bookingId}@perfectshinesalon.com`,
      `DTSTAMP:${formatIcs(new Date())}`,
      `DTSTART:${formatIcs(startDate)}`,
      `DTEND:${formatIcs(endDate)}`,
      `SUMMARY:Salon Booking - ${businessConfig.brandMark} (${info.bookingId})`,
      `DESCRIPTION:${info.services.map((s) => s.name).join(', ')}`,
      `LOCATION:${info.outlet.name}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `booking-${info.bookingId}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#15110F] text-white font-sans selection:bg-[#E91E63]/20 selection:text-[#E91E63]">
      {/* ============================================================ */}
      {/* 1. COMPACT BALANCED GENDER SELECTION                         */}
      {/* Fits viewport without forced scrolling on mobile             */}
      {/* ============================================================ */}
      {activeGender === null && (
        <div className="min-h-[82vh] flex flex-col items-center justify-center px-4 py-8 sm:py-12 space-y-6 sm:space-y-8 select-none">
          <div className="text-center space-y-2 max-w-lg">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#E91E63] text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Personalized Catalogue</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold font-serif text-white">
              Choose Your Category
            </h1>
            <p className="text-stone-300 text-xs sm:text-sm">
              Select your service preference to explore bespoke hair styling, rebonding, treatments, and grooming.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 w-full max-w-xl">
            {/* Women Category Card */}
            <motion.button
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              className="p-5 sm:p-7 rounded-3xl bg-stone-900 border border-white/15 hover:border-[#E91E63] hover:shadow-2xl transition-all duration-300 text-center space-y-3 cursor-pointer group shadow-lg flex flex-col items-center"
              onClick={() => setActiveGender('women')}
            >
              <div className="w-18 h-18 sm:w-22 sm:h-22 rounded-full overflow-hidden border-2 border-rose-300/40 p-1 group-hover:border-[#E91E63] transition-colors bg-rose-50/10">
                <img
                  src={ASSET_MAP['hair-01'].url}
                  alt="Women Salon Services"
                  className="w-full h-full object-cover object-center rounded-full group-hover:scale-106 transition-transform duration-500"
                />
              </div>
              <div className="space-y-0.5">
                <span className="block font-serif font-bold text-xl sm:text-2xl text-white group-hover:text-[#E91E63] transition-colors">
                  Women
                </span>
                <span className="text-[11px] sm:text-xs text-stone-400 font-medium block">
                  Haircuts, Rebonding, Keratin, Makeup & Nails
                </span>
              </div>
              <span className="px-4 py-1.5 rounded-full bg-white/10 group-hover:bg-[#E91E63] text-white text-xs font-bold uppercase tracking-wider transition-colors border border-white/15">
                View Women's Menu →
              </span>
            </motion.button>

            {/* Men Category Card */}
            <motion.button
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              className="p-5 sm:p-7 rounded-3xl bg-stone-900 border border-white/15 hover:border-[#C9A85D] hover:shadow-2xl transition-all duration-300 text-center space-y-3 cursor-pointer group shadow-lg flex flex-col items-center"
              onClick={() => setActiveGender('men')}
            >
              <div className="w-18 h-18 sm:w-22 sm:h-22 rounded-full overflow-hidden border-2 border-amber-300/40 p-1 group-hover:border-[#C9A85D] transition-colors bg-amber-50/10">
                <img
                  src={ASSET_MAP['mens-01'].url}
                  alt="Men Grooming Services"
                  className="w-full h-full object-cover object-center rounded-full group-hover:scale-106 transition-transform duration-500"
                />
              </div>
              <div className="space-y-0.5">
                <span className="block font-serif font-bold text-xl sm:text-2xl text-white group-hover:text-[#C9A85D] transition-colors">
                  Men
                </span>
                <span className="text-[11px] sm:text-xs text-stone-400 font-medium block">
                  Precision Fades, Beard Grooming, Cuts & Scalp Spa
                </span>
              </div>
              <span className="px-4 py-1.5 rounded-full bg-white/10 group-hover:bg-amber-600 text-white text-xs font-bold uppercase tracking-wider transition-colors border border-white/15">
                View Men's Menu →
              </span>
            </motion.button>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 2. CONFIRMED BOOKING VIEW                                    */}
      {/* ============================================================ */}
      {activeGender !== null && bookingSubView === 'confirmation' && confirmedBooking && (
        <div className="max-w-2xl mx-auto px-4 py-10 animate-in zoom-in-95 duration-200">
          <div className="p-7 sm:p-8 rounded-3xl bg-stone-900 border border-white/15 shadow-2xl space-y-5 text-center">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-sm">
              <Check className="w-7 h-7 stroke-[3]" />
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-widest font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                Booking Confirmed
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-2">
                Your Appointment is Scheduled
              </h2>
            </div>
            <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 text-left space-y-2.5 text-xs">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <div>
                  <span className="text-[10px] uppercase font-bold text-stone-400 block">Salon Atelier</span>
                  <strong className="text-white font-bold text-sm">{businessConfig.name}</strong>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-emerald-400 block">Status</span>
                  <strong className="text-emerald-400 font-bold text-xs uppercase tracking-wider">Reserved ✓</strong>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 border-b border-white/10 pb-2">
                <div>
                  <span className="text-[10px] uppercase font-bold text-stone-400 block">Date & Time</span>
                  <strong className="text-white">{confirmedBooking.dateLabel} at {confirmedBooking.timeSlot}</strong>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-stone-400 block">Client Name</span>
                  <strong className="text-white">{confirmedBooking.client.name}</strong>
                </div>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-stone-400 block mb-1">
                  Reserved Services ({confirmedBooking.services.length})
                </span>
                <ul className="space-y-1 text-stone-300">
                  {confirmedBooking.services.map((s, idx) => (
                    <li key={idx} className="flex items-center gap-1.5 font-medium">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span>{s.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={() => handleOpenWhatsApp(confirmedBooking)}
                className="w-full py-3.5 px-6 rounded-full bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-bold text-sm transition-all cursor-pointer shadow-md flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>Confirm on WhatsApp: 9682332705</span>
              </button>
              <button
                type="button"
                onClick={() => handleDownloadCalendar(confirmedBooking)}
                className="w-full py-2.5 px-6 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-stone-200 font-semibold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Download className="w-4 h-4 text-stone-400" />
                <span>Add to Calendar (.ics)</span>
              </button>
              <button
                type="button"
                onClick={resetBookingFlow}
                className="w-full py-2 text-stone-400 hover:text-white text-xs font-semibold cursor-pointer"
              >
                Book Another Service
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 3. CATALOGUE VIEW                                            */}
      {/* Compact service cards with name, price, duration, and Add    */}
      {/* ============================================================ */}
      {activeGender !== null && bookingSubView === 'catalog' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 sm:py-6 pb-28 space-y-5">
          {/* Header Row: Gender switch & Title */}
          <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#E91E63] block">
                {activeGender === 'women' ? 'Women’s Atelier' : 'Men’s Grooming'}
              </span>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-white">
                Salon Menu
              </h2>
            </div>

            <motion.button
              whileTap={{ scale: 0.94 }}
              type="button"
              onClick={() => setActiveGender(null)}
              className="px-3.5 py-1.5 rounded-full border border-white/15 hover:border-white/30 bg-white/10 text-xs font-semibold text-stone-200 transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
            >
              <UserCheck className="w-3.5 h-3.5 text-[#E91E63]" />
              <span>Switch to {activeGender === 'women' ? 'Men' : 'Women'}</span>
            </motion.button>
          </div>

          {/* Circular Category Photography Rail */}
          <div
            ref={circularRailRef}
            className="flex items-center gap-3.5 sm:gap-5 overflow-x-auto pb-1 no-scrollbar"
          >
            {displayedCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => scrollToCategory(cat.id)}
                  className="flex flex-col items-center text-center shrink-0 group cursor-pointer focus:outline-none transition-transform active:scale-95"
                >
                  <div
                    className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden p-0.5 border-2 transition-all duration-300 ${
                      isActive
                        ? 'border-[#E91E63] ring-3 ring-[#E91E63]/30 scale-105 shadow-md'
                        : 'border-white/15 bg-stone-900 group-hover:border-white/30'
                    }`}
                  >
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover object-[center_20%] rounded-full group-hover:scale-106 transition-transform duration-500 ease-out"
                      loading="lazy"
                    />
                  </div>
                  <span
                    className={`text-[11px] sm:text-xs font-semibold mt-1.5 transition-colors ${
                      isActive ? 'text-[#E91E63] font-bold' : 'text-stone-300 group-hover:text-white'
                    }`}
                  >
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sticky Horizontal Category Filter Bar */}
          <div
            ref={pillsBarRef}
            className="sticky top-[68px] sm:top-[76px] z-30 bg-[#15110F]/90 backdrop-blur-xl py-2.5 -mx-4 sm:-mx-8 px-4 sm:px-8 border-y border-white/10 shadow-md flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth"
          >
            {/* "All" Filter */}
            <motion.button
              whileTap={{ scale: 0.94 }}
              type="button"
              data-category-pill="all"
              onClick={() => scrollToCategory('all')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                activeCategory === 'all'
                  ? 'bg-[#E91E63] text-white shadow-md font-bold border border-rose-400/40'
                  : 'bg-white/10 text-stone-300 border border-white/15 hover:border-white/30'
              }`}
            >
              All
            </motion.button>

            {/* Dynamic categories from service data */}
            {displayedCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  whileTap={{ scale: 0.94 }}
                  type="button"
                  data-category-pill={cat.id}
                  onClick={() => scrollToCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-[#E91E63] text-white shadow-md font-bold border border-rose-400/40'
                      : 'bg-white/10 text-stone-300 border border-white/15 hover:border-white/30'
                  }`}
                >
                  <span>{cat.name}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Service Sections Grid */}
          <div className="space-y-8 pt-2">
            {displayedCategories.map((cat) => {
              const categoryServices = servicesData.filter((s) => {
                const matchesCategory = s.categoryId === cat.id;
                const matchesGender = activeGender === 'all' || s.gender === activeGender || s.gender === 'unisex';
                return matchesCategory && matchesGender && s.enabled;
              });

              if (categoryServices.length === 0) return null;

              return (
                <section
                  key={cat.id}
                  id={`section-${cat.id}`}
                  className="space-y-3 pt-1 scroll-mt-[135px] sm:scroll-mt-[155px]"
                >
                  <div className="flex items-center gap-2 border-b border-white/10 pb-1.5">
                    <Scissors className="w-4 h-4 text-[#E91E63]" />
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-white">
                      {cat.name}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
                    {categoryServices.map((service) => (
                      <ServiceRowCard
                        key={service.id}
                        service={service}
                        isAdded={isServiceSelected(service.id)}
                        onToggle={toggleService}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

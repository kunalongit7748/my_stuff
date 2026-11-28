import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBooking } from '../../context/BookingContext';
import { ASSET_MAP } from '../../data/assets';
import { GalleryLightbox, LightboxImage } from './GalleryLightbox';
import { Sparkles, Maximize2, ArrowRight } from 'lucide-react';
import { Footer } from '../footer/Footer';

interface GalleryCard {
  id: string;
  title: string;
  category: 'all' | 'hair' | 'makeup' | 'grooming' | 'nails' | 'ambience';
  categoryLabel: string;
  image: string;
  caption: string;
  featured?: boolean;
}

const GALLERY_COLLECTION: GalleryCard[] = [
  {
    id: 'gal-rebonding',
    title: 'Silky Permanent Rebonding Finish',
    category: 'hair',
    categoryLabel: 'Hair Transformations',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=85',
    caption: 'Mirror-like smooth texture with long-lasting silkiness and deep fiber shine.',
    featured: true,
  },
  {
    id: 'gal-balayage',
    title: 'Champagne Micro-Foil Balayage',
    category: 'hair',
    categoryLabel: 'Hair Transformations',
    image: ASSET_MAP['hair-02'].url,
    caption: 'Lived-in sunlit dimensional colour seamlessly blended on fine texture.',
    featured: true,
  },
  {
    id: 'gal-keratin',
    title: 'Keratin Protein Anti-Frizz Ritual',
    category: 'hair',
    categoryLabel: 'Hair Transformations',
    image: ASSET_MAP['hair-03'].url,
    caption: 'Zero-frizz restorative smoothing designed for all-season humidity protection.',
    featured: true,
  },
  {
    id: 'gal-bridal',
    title: 'Royal Bridal HD Complexion & Chignon',
    category: 'makeup',
    categoryLabel: 'Bridal & Makeup',
    image: ASSET_MAP['makeup-01'].url,
    caption: 'Sculpted waterproof glass skin with couture lash styling and festive drape.',
    featured: true,
  },
  {
    id: 'gal-haircut',
    title: 'Architectural Layered Shear Cut',
    category: 'hair',
    categoryLabel: 'Hair Transformations',
    image: ASSET_MAP['hair-01'].url,
    caption: 'Precision dry cutting tailored to natural density and bone structure.',
  },
  {
    id: 'gal-grooming-1',
    title: 'Men’s Low Razor Fade & Beard Sculpt',
    category: 'grooming',
    categoryLabel: 'Men’s Grooming',
    image: ASSET_MAP['mens-01'].url,
    caption: 'Hand-finished skin fade, crisp edging, and hot towel beard rejuvenation.',
    featured: true,
  },
  {
    id: 'gal-nails-1',
    title: 'Haute Couture Gel Nail Art',
    category: 'nails',
    categoryLabel: 'Nail Art',
    image: ASSET_MAP['nails-01'].url,
    caption: 'High-gloss diamond finish with hand-painted gold leaf accents.',
  },
  {
    id: 'gal-interior-1',
    title: 'Sunlit Travertine Styling Bay',
    category: 'ambience',
    categoryLabel: 'Salon Ambience',
    image: ASSET_MAP['interior-01'].url,
    caption: 'Arched backlit mirrors, travertine workstations, and serene acoustics.',
    featured: true,
  },
  {
    id: 'gal-interior-2',
    title: 'Hydro-Thermal Hair Spa Suite',
    category: 'ambience',
    categoryLabel: 'Salon Ambience',
    image: ASSET_MAP['interior-02'].url,
    caption: 'Quiet relaxation suite for scalp revitalisation and organic head massages.',
  },
  {
    id: 'gal-pedicure',
    title: 'Luxury Aromatherapy Pedicure & Spa',
    category: 'nails',
    categoryLabel: 'Nail Art',
    image: ASSET_MAP['nails-02'].url,
    caption: 'Warm mineral soak, botanical exfoliation, and soothing foot therapy.',
  },
  {
    id: 'gal-real-shop',
    title: 'Perfect Shine Unisex Salon Studio',
    category: 'ambience',
    categoryLabel: 'Salon Ambience',
    image: 'https://i.postimg.cc/6pG4xWj3/shop-image.jpg',
    caption: 'Our welcoming salon boutique located in Gyan Vihar, Ajmer.',
  },
  {
    id: 'gal-facial',
    title: 'Botanical Buccal Facial Therapy',
    category: 'makeup',
    categoryLabel: 'Bridal & Makeup',
    image: ASSET_MAP['beauty-01'].url,
    caption: 'Lymphatic drainage and restorative sculpt therapy for natural radiance.',
  },
];

const CATEGORY_TABS = [
  { id: 'all', label: 'All Works' },
  { id: 'hair', label: 'Hair Transformations' },
  { id: 'makeup', label: 'Bridal & Makeup' },
  { id: 'grooming', label: 'Men’s Grooming' },
  { id: 'nails', label: 'Nail Art' },
  { id: 'ambience', label: 'Salon Ambience' },
];

export const GalleryPage: React.FC = () => {
  const { setActivePage } = useBooking();
  const [activeTab, setActiveTab] = useState<string>('all');
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);

  const filteredItems =
    activeTab === 'all'
      ? GALLERY_COLLECTION
      : GALLERY_COLLECTION.filter((item) => item.category === activeTab);

  const openLightbox = (item: GalleryCard) => {
    setLightboxImage({
      url: item.image,
      title: item.title,
      caption: item.caption,
      category: item.categoryLabel,
    });
  };

  return (
    <div className="min-h-screen bg-[#15110F] text-white font-sans selection:bg-[#E91E63]/20 selection:text-[#E91E63]">
      {/* Editorial Page Header */}
      <section className="relative pt-32 sm:pt-40 pb-12 sm:pb-16 bg-[#15110F] text-white overflow-hidden select-none">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 relative z-10 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#C9A85D] text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Visual Portfolio</span>
          </div>

          <h1 className="font-serif text-3xl xs:text-4xl sm:text-6xl font-bold tracking-tight text-[#FBF8F3]">
            Our <span className="text-[#E91E63]">Gallery</span>
          </h1>

          <p className="text-stone-300 text-xs sm:text-base max-w-xl mx-auto leading-relaxed">
            Moments of beauty, craftsmanship, and transformation. Step inside our salon ambience and explore our award-winning work.
          </p>
        </div>
      </section>

      {/* Filter Tabs Bar (Sticky Dark Glass) */}
      <section className="sticky top-[68px] sm:top-[76px] z-30 bg-[#15110F]/90 backdrop-blur-xl py-3 border-y border-white/10 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                type="button"
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 450, damping: 25 }}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-[#E91E63] text-white shadow-md shadow-rose-950/40 font-bold border border-rose-400/40'
                    : 'bg-white/10 text-stone-300 border border-white/15 hover:border-white/30 hover:text-white'
                }`}
              >
                {tab.label}
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Main Gallery Collection Grid */}
      <section className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => openLightbox(item)}
                className="group relative rounded-3xl overflow-hidden bg-stone-900 border border-white/15 shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-950">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                  {/* Category Pill Tag */}
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-white bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                      {item.categoryLabel}
                    </span>
                  </div>

                  {/* Zoom indicator */}
                  <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </div>

                  {/* In-Image Caption */}
                  <div className="absolute bottom-4 inset-x-4 text-white">
                    <h3 className="font-serif text-base sm:text-lg font-bold leading-tight drop-shadow-md">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <div className="p-3.5 bg-stone-900/90 flex items-center justify-between border-t border-white/10">
                  <p className="text-xs text-stone-400 line-clamp-1">
                    {item.caption}
                  </p>
                  <span className="text-[11px] font-bold text-[#E91E63] shrink-0 ml-2 group-hover:translate-x-1 transition-transform">
                    View →
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom CTA to Book */}
        <div className="mt-14 p-7 sm:p-12 rounded-3xl bg-stone-900 border border-white/15 text-white text-center space-y-4 shadow-2xl">
          <h2 className="font-serif text-2xl sm:text-4xl font-bold">
            Inspired by Our Transformations?
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 max-w-lg mx-auto">
            Book your personalized consultation and let our master stylists create your bespoke look.
          </p>
          <div className="pt-2">
            <motion.button
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => {
                setActivePage('services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-8 py-3.5 rounded-full bg-[#E91E63] hover:bg-[#d81557] text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg shadow-rose-950/40 inline-flex items-center gap-2 border border-rose-400/30"
            >
              <span>Explore Services & Book</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </section>

      {/* Interactive Lightbox */}
      <GalleryLightbox
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />

      <Footer />
    </div>
  );
};

import React from 'react';
import { businessConfig } from '../../data/business';
import { useBooking } from '../../context/BookingContext';
import { Phone, MessageCircle, ArrowUp, Instagram, Facebook, MapPin, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  const { contact, location } = businessConfig;
  const { setActivePage } = useBooking();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { id: 'home' as const, label: 'Home Page' },
    { id: 'services' as const, label: 'Services Catalogue' },
    { id: 'about' as const, label: 'About Atelier' },
    { id: 'gallery' as const, label: 'Salon Gallery' },
    { id: 'contact' as const, label: 'Contact Us' },
  ];

  return (
    <footer className="bg-[#15110F] text-stone-300 border-t border-white/10 pt-16 pb-28 sm:pb-14 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="https://i.postimg.cc/0jSmd76C/34567890.png"
                alt="PERFECT SHINE UNISEX SALON"
                className="h-14 sm:h-16 w-auto object-contain drop-shadow-xs"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div>
                <span className="font-serif text-lg font-black tracking-wider text-white block leading-tight">
                  PERFECT SHINE
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#E91E63]">
                  UNISEX SALON
                </span>
              </div>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
              Your Beauty. Your Style. Your Confidence. Ajmer’s premier unisex destination for master haircutting, permanent hair rebonding, keratin smoothing, and top bridal makeup on B K Kaul Road.
            </p>

            <div className="pt-1 flex items-center gap-2.5">
              <a
                href={businessConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-stone-300 hover:text-white transition-all shadow-xs"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={businessConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-stone-300 hover:text-white transition-all shadow-xs"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-3.5 text-xs">
            <h4 className="font-serif font-bold text-sm uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-stone-400">
              {navLinks.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setActivePage(item.id);
                      scrollToTop();
                    }}
                    className="hover:text-[#E91E63] transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Location Details */}
          <div className="space-y-3.5 text-xs">
            <h4 className="font-serif font-bold text-sm uppercase tracking-wider text-white">
              Salon Location
            </h4>
            <div className="space-y-2.5 text-stone-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E91E63] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {location.addressLine1}, {location.addressLine2}, {location.city} - {location.postalCode}
                </span>
              </div>
              <div className="pt-1">
                <a
                  href={location.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#E91E63] hover:underline"
                >
                  Get Directions on Google Maps →
                </a>
              </div>
            </div>
          </div>

          {/* Direct Contact & Hours */}
          <div className="space-y-3.5 text-xs">
            <h4 className="font-serif font-bold text-sm uppercase tracking-wider text-white">
              Direct Contact & Hours
            </h4>
            <div className="space-y-2.5 text-stone-400">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E91E63] shrink-0" />
                <a href={`tel:${contact.phoneE164}`} className="hover:text-white font-medium">
                  {contact.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                <a
                  href={`https://wa.me/${contact.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#25D366] font-medium"
                >
                  WhatsApp Booking: {contact.whatsappNumber}
                </a>
              </div>
              <div className="flex items-start gap-2.5 pt-1">
                <Clock className="w-4 h-4 text-[#C9A85D] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Open 7 Days a Week</span>
                  <span>10:00 AM – 9:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div>
            © {new Date().getFullYear()} Perfect Shine Unisex Salon. All rights reserved.
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 hover:text-[#E91E63] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ExternalLink, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SALON_DATA } from '../data/salonData';

export default function Footer() {
  return (
    <footer className="bg-[#0D261C] text-[#FAF7F0] pt-16 pb-24 md:pb-12 border-t border-[#DFC27D]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#FAF7F0]/12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={SALON_DATA.branding.logoPath}
                alt={SALON_DATA.branding.logoAlt}
                className="w-12 h-12 rounded-xl object-cover border border-[#DFC27D]/50"
                loading="lazy"
              />
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#DFC27D] leading-none">
                  Rich Look
                </h3>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#A3CBB7] mt-1">
                  Beauty Parlour · Ladies Only
                </p>
              </div>
            </div>
            <p className="text-sm text-[#FAF7F0]/75 leading-relaxed">
              {SALON_DATA.tagline}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#143628] border border-[#DFC27D]/30 text-xs text-[#DFC27D]">
              <span>★ {SALON_DATA.rating.score}</span>
              <span className="text-[#FAF7F0]/50">•</span>
              <span className="text-[#FAF7F0]/90">
                {SALON_DATA.rating.totalReviews} Google Reviews
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFC27D] mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[#FAF7F0]/80">
              <li>
                <Link to="/" className="hover:text-[#DFC27D] transition-colors">
                  Home Sanctuary
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#DFC27D] transition-colors">
                  Services & Rate Ledger
                </Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-[#DFC27D] transition-colors">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link to="/location" className="hover:text-[#DFC27D] transition-colors">
                  Location & Directions
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#DFC27D] transition-colors">
                  Contact & FAQ
                </Link>
              </li>
              <li>
                <Link to="/owner-login" className="hover:text-[#DFC27D] transition-colors">
                  Owner Portal (Demo)
                </Link>
              </li>
            </ul>
          </div>

          {/* Location & Hours */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFC27D] mb-4">
              Visit Us
            </h4>
            <div className="space-y-3 text-sm text-[#FAF7F0]/80">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#DFC27D] shrink-0 mt-1" />
                <span>{SALON_DATA.contact.address}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#DFC27D] shrink-0 mt-0.5" />
                <span>
                  {SALON_DATA.hours.displayShort}
                  <span className="block text-xs text-[#A3CBB7]/80 mt-0.5">
                    {SALON_DATA.hours.logoNote}
                  </span>
                </span>
              </p>
              <a
                href={SALON_DATA.contact.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFC27D] hover:underline pt-1"
              >
                Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFC27D] mb-4">
              Connect
            </h4>
            <div className="space-y-3 text-sm">
              <a
                href={SALON_DATA.contact.phoneHref}
                className="flex items-center gap-2.5 text-[#FAF7F0]/85 hover:text-[#DFC27D]"
              >
                <Phone className="w-4 h-4 text-[#DFC27D]" />
                {SALON_DATA.contact.phoneDisplay}
              </a>
              <a
                href={SALON_DATA.contact.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-[#FAF7F0]/85 hover:text-[#DFC27D]"
              >
                <MessageCircle className="w-4 h-4 text-[#DFC27D]" />
                WhatsApp Booking ({SALON_DATA.contact.whatsappLabel})
              </a>
              <div className="pt-2 space-y-1.5 text-xs text-[#A3CBB7]">
                <div className="flex items-center gap-2">
                  <Instagram className="w-3.5 h-3.5 text-[#DFC27D]" />
                  <span>Instagram: {SALON_DATA.social.instagramHandle}</span>
                </div>
                <p className="text-[#FAF7F0]/60">
                  Facebook: {SALON_DATA.social.facebookLabel}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF7F0]/60">
          <p>
            © {new Date().getFullYear()} {SALON_DATA.name}. Ladies-Only Salon in Jeedimetla, Hyderabad.
          </p>
          <p>
            Demo Website · Online payment & owner portal operate locally in your browser.
          </p>
        </div>
      </div>
    </footer>
  );
}

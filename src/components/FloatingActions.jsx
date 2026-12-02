import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CalendarHeart, MessageCircle, Phone } from 'lucide-react';
import { SALON_DATA } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

export default function FloatingActions() {
  const { selectedServices, toastMessage } = useSalon();
  const location = useLocation();
  const isOwnerRoute = location.pathname.startsWith('/owner');

  return (
    <>
      {/* Live Toast Feedback */}
      {toastMessage && (
        <div className="fixed top-24 right-4 z-50 bg-[#0D261C] text-[#FAF7F0] border border-[#DFC27D]/50 px-4 py-3 rounded-2xl shadow-xl text-sm font-medium animate-fade-up max-w-xs">
          <span className="text-[#DFC27D] mr-1.5">✦</span>
          {toastMessage}
        </div>
      )}

      {/* Desktop Floating WhatsApp + Call */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col gap-3">
        <a
          href={SALON_DATA.contact.phoneHref}
          aria-label="Call Rich Look Beauty Parlour"
          title={`Call ${SALON_DATA.contact.phoneDisplay}`}
          className="w-12 h-12 rounded-full bg-[#FAF7F0] text-[#0D261C] border border-[#235D47]/25 shadow-lg flex items-center justify-center hover:scale-105 hover:border-[#235D47] transition-all"
        >
          <Phone className="w-5 h-5" />
        </a>
        <a
          href={SALON_DATA.contact.whatsappHref}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          title="WhatsApp Rich Look Beauty Parlour"
          className="w-14 h-14 rounded-full bg-[#235D47] text-[#FAF7F0] border border-[#DFC27D]/60 shadow-xl flex items-center justify-center hover:scale-105 hover:bg-[#0D261C] transition-all"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
      </div>

      {/* Sticky Mobile Book Now Bar */}
      {!isOwnerRoute && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF7F0]/95 backdrop-blur-md border-t border-[#235D47]/15 px-3 py-2.5 flex items-center gap-2 shadow-[0_-8px_24px_rgba(13,38,28,0.1)]">
          <a
            href={SALON_DATA.contact.phoneHref}
            className="p-3 rounded-xl border border-[#235D47]/25 text-[#0D261C] bg-white"
            aria-label="Call salon"
          >
            <Phone className="w-4 h-4" />
          </a>
          <a
            href={SALON_DATA.contact.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-xl border border-[#235D47]/25 text-[#235D47] bg-white"
            aria-label="WhatsApp salon"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
          <Link
            to="/book"
            className="flex-1 flex items-center justify-center gap-2 bg-[#0D261C] text-[#DFC27D] font-semibold text-sm py-3 px-4 rounded-xl shadow-sm"
          >
            <CalendarHeart className="w-4 h-4" />
            <span>
              Book Now {selectedServices.length > 0 ? `(${selectedServices.length})` : ''}
            </span>
          </Link>
        </div>
      )}
    </>
  );
}

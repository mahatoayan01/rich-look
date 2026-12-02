import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CalendarHeart, Menu, Phone, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import { SALON_DATA } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/location', label: 'Location' },
  { to: '/contact', label: 'Contact' },
  { to: '/owner-login', label: 'Owner' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { selectedServices, isOwnerAuthenticated } = useSalon();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#235D47]/15 shadow-sm'
          : 'bg-[#F6F2EA]/90 backdrop-blur-sm border-b border-[#235D47]/10'
      }`}
    >
      {/* Top micro-announcement strip */}
      <div className="bg-[#0D261C] text-[#FAF7F0] text-[11px] tracking-[0.14em] uppercase py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-[#DFC27D]">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#DFC27D]" />
            {SALON_DATA.audienceBadge} · {SALON_DATA.neighborhoodShort}
          </span>
          <span className="hidden sm:inline text-[#FAF7F0]/85">
            Open Daily: {SALON_DATA.hours.displayShort} · Call {SALON_DATA.contact.phoneDisplay}
          </span>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-2.5">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl overflow-hidden border border-[#DFC27D]/60 bg-[#0D261C] shrink-0 shadow-sm group-hover:scale-105 transition-transform">
              <img
                src={SALON_DATA.branding.logoPath}
                alt={SALON_DATA.branding.logoAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="font-display text-2xl font-semibold tracking-wide text-[#0D261C] leading-none">
                Rich Look
              </div>
              <div className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#235D47] mt-0.5">
                Beauty Parlour · Ladies Only
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_LINKS.map((item) => {
              const target =
                item.to === '/owner-login' && isOwnerAuthenticated
                  ? '/owner-dashboard'
                  : item.to;
              const label =
                item.to === '/owner-login' && isOwnerAuthenticated
                  ? 'Dashboard'
                  : item.label;
              return (
                <NavLink
                  key={item.to}
                  to={target}
                  className={({ isActive }) =>
                    `px-3.5 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#235D47] text-[#FAF7F0]'
                        : 'text-[#14261E]/80 hover:text-[#0D261C] hover:bg-[#235D47]/8'
                    }`
                  }
                >
                  {item.to === '/owner-login' && <ShieldCheck className="w-3.5 h-3.5" />}
                  {label}
                </NavLink>
              );
            })}
          </nav>

          {/* Right CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={SALON_DATA.contact.phoneHref}
              className="hidden lg:inline-flex items-center gap-1.5 text-xs font-semibold text-[#235D47] hover:text-[#0D261C] px-2.5 py-1.5"
            >
              <Phone className="w-3.5 h-3.5" />
              {SALON_DATA.contact.phoneDisplay}
            </a>

            <Link
              to="/book"
              className="relative inline-flex items-center gap-2 bg-[#0D261C] hover:bg-[#235D47] text-[#DFC27D] hover:text-[#FAF7F0] text-sm font-semibold px-5 py-2.5 rounded-full transition-all shadow-sm"
            >
              <CalendarHeart className="w-4 h-4" />
              <span>Book Appointment</span>
              {selectedServices.length > 0 && (
                <span className="ml-0.5 inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-[11px] font-bold rounded-full bg-[#DFC27D] text-[#0D261C]">
                  {selectedServices.length}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Buttons */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              to="/book"
              className="relative p-2.5 rounded-full bg-[#0D261C] text-[#DFC27D]"
              aria-label="Book Appointment"
            >
              <ShoppingBag className="w-4 h-4" />
              {selectedServices.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#C07A3E] text-white text-[10px] font-bold flex items-center justify-center">
                  {selectedServices.length}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="p-2.5 rounded-full border border-[#235D47]/20 text-[#0D261C] bg-[#FAF7F0]"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#235D47]/15 bg-[#FAF7F0] px-4 py-4 space-y-2 animate-fade-up">
          {NAV_LINKS.map((item) => {
            const target =
              item.to === '/owner-login' && isOwnerAuthenticated
                ? '/owner-dashboard'
                : item.to;
            const label =
              item.to === '/owner-login' && isOwnerAuthenticated
                ? 'Owner Dashboard'
                : item.label;
            return (
              <NavLink
                key={item.to}
                to={target}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-xl text-sm font-medium ${
                    isActive
                      ? 'bg-[#235D47] text-[#FAF7F0]'
                      : 'text-[#14261E] hover:bg-[#235D47]/10'
                  }`
                }
              >
                {label}
              </NavLink>
            );
          })}
          <div className="pt-2 flex flex-col gap-2">
            <Link
              to="/book"
              className="w-full text-center bg-[#0D261C] text-[#DFC27D] font-semibold py-3 rounded-xl text-sm"
            >
              Book Appointment ({selectedServices.length} selected)
            </Link>
            <a
              href={SALON_DATA.contact.phoneHref}
              className="w-full text-center border border-[#235D47]/25 text-[#0D261C] font-medium py-2.5 rounded-xl text-sm"
            >
              Call {SALON_DATA.contact.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

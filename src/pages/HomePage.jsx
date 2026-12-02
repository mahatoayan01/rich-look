import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarHeart,
  Check,
  ChevronDown,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { SALON_DATA } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

export default function HomePage() {
  const { selectedServices, addServiceToBooking, removeServiceFromBooking } = useSalon();
  const [activeCategory, setActiveCategory] = useState('All');
  const [galleryFilter, setGalleryFilter] = useState('All');
  const [openFaq, setOpenFaq] = useState(0);

  const visibleServices = useMemo(() => {
    const list =
      activeCategory === 'All'
        ? SALON_DATA.services
        : SALON_DATA.services.filter((s) => s.category === activeCategory);
    return list.slice(0, 6);
  }, [activeCategory]);

  const visibleGallery = useMemo(() => {
    if (galleryFilter === 'All') return SALON_DATA.gallery;
    return SALON_DATA.gallery.filter((g) => g.category === galleryFilter);
  }, [galleryFilter]);

  const isSelected = (id) => selectedServices.some((s) => s.id === id);

  return (
    <div className="bg-[#F6F2EA] text-[#14261E]">
      {/* =================================================================== */}
      {/* 1. EDITORIAL ARCH-FRAMED HERO                                       */}
      {/* =================================================================== */}
      <section className="relative overflow-hidden pt-10 pb-16 md:pt-14 md:pb-24 botanical-dots">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#235D47]/10 border border-[#235D47]/20 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#235D47]">
                <Sparkles className="w-3.5 h-3.5 text-[#C07A3E]" />
                <span>{SALON_DATA.audienceBadge}</span>
              </div>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] font-semibold text-[#0D261C] leading-[1.03] tracking-tight">
                Serene Botanical Care.{' '}
                <span className="italic font-normal text-[#235D47] block sm:inline">
                  Timeless Everyday Grace.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#4A5D54] leading-relaxed max-w-xl">
                Welcome to <strong className="text-[#0D261C] font-semibold">Rich Look Beauty Parlour</strong> in Jeedimetla, Hyderabad—a calm, spotless ladies-only studio celebrated for gentle eyebrow threading, haircuts, relaxing facials, spa pedicures, and bridal readiness.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0D261C] hover:bg-[#235D47] text-[#DFC27D] hover:text-[#FAF7F0] text-sm font-semibold transition-all shadow-md"
                >
                  <CalendarHeart className="w-4 h-4" />
                  Book Appointment
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FAF7F0] border border-[#235D47]/25 hover:border-[#235D47] text-[#0D261C] text-sm font-semibold transition-all"
                >
                  Explore Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Verified Maps Rating + Quick Phone */}
              <div className="pt-4 flex flex-wrap items-center gap-5 border-t border-[#235D47]/15">
                <a
                  href={SALON_DATA.contact.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <div className="flex items-center gap-1 bg-[#0D261C] text-[#DFC27D] px-3 py-1.5 rounded-full text-sm font-bold">
                    <Star className="w-4 h-4 fill-[#DFC27D] text-[#DFC27D]" />
                    <span>{SALON_DATA.rating.score}</span>
                  </div>
                  <div className="text-xs">
                    <p className="font-semibold text-[#0D261C] group-hover:underline">
                      {SALON_DATA.rating.totalReviews} Google Reviews
                    </p>
                    <p className="text-[#4A5D54]">151 five-star ratings · Spring Fields Colony</p>
                  </div>
                </a>

                <div className="h-8 w-px bg-[#235D47]/20 hidden sm:block" />

                <a
                  href={SALON_DATA.contact.phoneHref}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#235D47] hover:text-[#0D261C]"
                >
                  <Phone className="w-4 h-4" />
                  <span>{SALON_DATA.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Right Arch-Framed Studio Composition */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Arch Frame */}
                <div className="arch-frame overflow-hidden border-[3px] border-[#DFC27D]/70 bg-[#235D47] soft-shadow aspect-[4/5] sm:aspect-[5/6]">
                  <img
                    src="/images/rich-look-styling-stations-01.jpg"
                    alt="Rich Look Beauty Parlour emerald green wall with three arched mirrors and styling chairs"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Inset Botanical Lounge Card */}
                <div className="hidden sm:block absolute -bottom-5 -left-6 w-48 rounded-2xl overflow-hidden border-2 border-[#FAF7F0] shadow-xl bg-[#FAF7F0]">
                  <img
                    src="/images/rich-look-botanical-lounge-01.jpg"
                    alt="Rich Look botanical floral mural and teal waiting sofa"
                    className="w-full h-32 object-cover"
                  />
                  <div className="p-2.5 text-[11px]">
                    <p className="font-semibold text-[#0D261C]">2025 Renovated Studio</p>
                    <p className="text-[#4A5D54]">Emerald &amp; Botanical Lounge</p>
                  </div>
                </div>

                {/* Floating Open Hours Badge */}
                <div className="absolute top-6 -right-2 sm:right-4 bg-[#0D261C]/95 backdrop-blur-md text-[#FAF7F0] px-4 py-3 rounded-2xl border border-[#DFC27D]/50 shadow-xl max-w-[215px]">
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#DFC27D] font-semibold">
                    <Clock className="w-3.5 h-3.5" />
                    Open 7 Days
                  </div>
                  <p className="text-xs font-medium mt-1">10:00 AM – 7:00 PM Daily</p>
                  <p className="text-[10px] text-[#A3CBB7] mt-0.5">
                    Opp. Narayana College, Jeedimetla
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. DEEP BOTANICAL TRUST BAR                                         */}
      {/* =================================================================== */}
      <section className="bg-[#0D261C] text-[#FAF7F0] py-8 border-y border-[#DFC27D]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center sm:text-left">
            {[
              {
                title: 'Spotless Hygiene',
                sub: 'Most-mentioned strength across guest reviews',
              },
              {
                title: 'Ladies-Only Comfort',
                sub: 'Private, calm environment for every treatment',
              },
              {
                title: 'Genuine Products',
                sub: 'Quality salon formulations with UV sterilization',
              },
              {
                title: 'Budget-Friendly Care',
                sub: 'Thoughtful, transparent rates appreciated by regulars',
              },
            ].map((item) => (
              <div key={item.title} className="space-y-1">
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#DFC27D]">
                  {item.title}
                </p>
                <p className="text-xs text-[#FAF7F0]/75 leading-relaxed">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. ABOUT SUSHEELA & THE SANCTUARY                                   */}
      {/* =================================================================== */}
      <section className="py-16 md:py-24 bg-[#FAF7F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Real Studio Collage */}
            <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-end">
              <div className="col-span-7 rounded-3xl overflow-hidden border border-[#235D47]/15 soft-shadow">
                <img
                  src="/images/rich-look-pedicure-wash-zone-01.jpg"
                  alt="Rich Look Beauty Parlour parquet pedicure and hair-wash deck"
                  loading="lazy"
                  className="w-full h-80 sm:h-96 object-cover"
                />
              </div>
              <div className="col-span-5 space-y-4">
                <div className="rounded-3xl overflow-hidden border border-[#235D47]/15 soft-shadow">
                  <img
                    src="/images/rich-look-eyebrow-threading-real-01.jpg"
                    alt="Real eyebrow threading session at Rich Look Beauty Parlour"
                    loading="lazy"
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="bg-[#235D47] text-[#FAF7F0] rounded-2xl p-4">
                  <p className="font-display text-3xl font-semibold text-[#DFC27D]">4.8 ★</p>
                  <p className="text-xs text-[#FAF7F0]/85 mt-0.5">
                    Trusted by 163+ local guests for years
                  </p>
                </div>
              </div>
            </div>

            {/* Right Story */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#235D47]">
                About Rich Look Beauty Parlour
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#0D261C] leading-tight">
                Warm Hospitality Led by{' '}
                <span className="italic font-normal text-[#235D47]">
                  {SALON_DATA.owner.name}
                </span>
              </h2>
              <p className="text-base text-[#4A5D54] leading-relaxed">
                For years, regular guests across Jeedimetla and Spring Fields Colony have returned to Rich Look for consistent results, gentle care, and a welcoming atmosphere where you never feel rushed.
              </p>
              <p className="text-base text-[#4A5D54] leading-relaxed">
                Inside our newly refreshed botanical studio, you&apos;ll find emerald-green arched styling stations, a dedicated parquet pedicure &amp; hair-wash deck, UV tool sterilization, and an unhurried ladies-only space designed for relaxation.
              </p>

              {/* Verified Google Review Topics */}
              <div className="pt-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0D261C] mb-3">
                  Most Praised in Google Reviews
                </p>
                <div className="flex flex-wrap gap-2">
                  {SALON_DATA.rating.topTopics.map((topic) => (
                    <span
                      key={topic.label}
                      className="px-3.5 py-1.5 rounded-full bg-[#F6F2EA] border border-[#235D47]/20 text-xs font-medium text-[#0D261C]"
                    >
                      {topic.label} ({topic.count})
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/location"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#235D47] hover:text-[#0D261C]"
                >
                  <MapPin className="w-4 h-4" />
                  See Address, Landmarks &amp; Map Directions
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 4. SIGNATURE SERVICES + 2-COLUMN BOTANICAL RATE LEDGER              */}
      {/* =================================================================== */}
      <section className="py-16 md:py-24 bg-[#F6F2EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#235D47] mb-2">
                Curated Treatments
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#0D261C]">
                Signature Salon Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#235D47]/30 text-sm font-semibold text-[#0D261C] hover:bg-[#0D261C] hover:text-[#DFC27D] transition-colors self-start md:self-auto"
            >
              View All {SALON_DATA.services.length} Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {SALON_DATA.serviceCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
                  activeCategory === cat
                    ? 'bg-[#0D261C] text-[#DFC27D] border-[#0D261C]'
                    : 'bg-[#FAF7F0] text-[#14261E] border-[#235D47]/20 hover:border-[#235D47]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Featured Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleServices.map((srv) => {
              const added = isSelected(srv.id);
              return (
                <article
                  key={srv.id}
                  className="bg-[#FAF7F0] rounded-3xl overflow-hidden border border-[#235D47]/15 soft-shadow flex flex-col group"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#ECE5D8]">
                    <img
                      src={srv.image}
                      alt={srv.alt}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#0D261C]/85 text-[#DFC27D]">
                      {srv.category}
                    </span>
                    <span
                      className={`absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-medium ${
                        srv.sampleImage
                          ? 'bg-black/65 text-white'
                          : 'bg-[#235D47]/90 text-[#FAF7F0]'
                      }`}
                    >
                      {srv.sampleImage ? 'Sample Image' : 'Real Salon Photo'}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#0D261C]">
                        {srv.name}
                      </h3>
                      <p className="mt-2 text-sm text-[#4A5D54] leading-relaxed">
                        {srv.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#235D47]/12 space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#4A5D54]">{srv.duration}</span>
                        <span className="font-semibold text-sm text-[#0D261C]">
                          {srv.priceLabel}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          added
                            ? removeServiceFromBooking(srv.id)
                            : addServiceToBooking(srv)
                        }
                        className={`w-full py-2.5 px-4 rounded-full text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                          added
                            ? 'bg-[#235D47] text-[#FAF7F0]'
                            : 'bg-[#0D261C] text-[#DFC27D] hover:bg-[#235D47] hover:text-[#FAF7F0]'
                        }`}
                      >
                        {added ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> Added to Booking
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" /> Add to Booking
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 2-Column Editorial Hairline Rate Ledger */}
          <div className="bg-[#FAF7F0] rounded-3xl p-7 sm:p-10 border border-[#235D47]/15 soft-shadow">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#235D47]/15">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#235D47] font-semibold">
                  At-a-Glance Menu
                </p>
                <h3 className="font-display text-3xl font-semibold text-[#0D261C] mt-1">
                  Rich Look Service &amp; Rate Ledger
                </h3>
              </div>
              <p className="text-xs text-[#4A5D54] max-w-sm">
                Exact rupee prices are editable placeholders in{' '}
                <code className="bg-[#ECE5D8] px-1.5 py-0.5 rounded text-[#0D261C]">
                  src/data/salonData.js
                </code>
                .
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y md:divide-y-0 divide-[#235D47]/10 pt-4">
              {SALON_DATA.services.map((srv) => (
                <div
                  key={srv.id}
                  className="py-3.5 border-b border-[#235D47]/10 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-medium text-sm text-[#0D261C]">{srv.name}</p>
                    <p className="text-xs text-[#4A5D54]">
                      {srv.category} · {srv.priceHint}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-sm font-semibold text-[#235D47]">
                      {srv.priceLabel}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 5. BRIDAL & OCCASION PACKAGES (EMERALD SAGE BAND)                   */}
      {/* =================================================================== */}
      <section className="py-16 md:py-24 bg-[#235D47] text-[#FAF7F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DFC27D] mb-2">
                Bridal &amp; Celebration Care
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold">
                Ladies-Only Packages
              </h2>
              <p className="text-sm text-[#FAF7F0]/80 mt-3 leading-relaxed">
                Customizable bridal, party, and monthly refresh templates—ready for you to set exact package pricing in one file.
              </p>
            </div>
            <Link
              to="/book"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#DFC27D] text-[#0D261C] text-sm font-bold hover:bg-[#FAF7F0] transition-colors self-start"
            >
              Enquire or Reserve
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {SALON_DATA.packages.map((pkg) => {
              const added = isSelected(pkg.id);
              return (
                <div
                  key={pkg.id}
                  className="bg-[#0D261C] rounded-3xl overflow-hidden border border-[#DFC27D]/30 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={pkg.image}
                        alt={pkg.alt}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#0D261C]/90 text-[#DFC27D]">
                        {pkg.badge}
                      </span>
                      {pkg.sampleImage && (
                        <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[10px] bg-black/65 text-white">
                          Sample Image
                        </span>
                      )}
                    </div>
                    <div className="p-6 space-y-3">
                      <h3 className="font-display text-2xl font-semibold text-[#FAF7F0]">
                        {pkg.name}
                      </h3>
                      <p className="text-sm font-semibold text-[#DFC27D]">{pkg.priceLabel}</p>
                      <p className="text-xs text-[#FAF7F0]/75 leading-relaxed">
                        {pkg.description}
                      </p>
                      <ul className="space-y-1.5 pt-2 text-xs text-[#A3CBB7]">
                        {pkg.inclusions.map((inc) => (
                          <li key={inc} className="flex items-start gap-2">
                            <span className="text-[#DFC27D]">✦</span>
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="p-6 pt-0">
                    <button
                      type="button"
                      onClick={() =>
                        added
                          ? removeServiceFromBooking(pkg.id)
                          : addServiceToBooking({
                              id: pkg.id,
                              name: pkg.name,
                              category: 'Package',
                              priceLabel: pkg.priceLabel,
                              duration: '[Custom Consultation]',
                            })
                      }
                      className={`w-full py-3 rounded-full text-xs font-semibold transition-colors ${
                        added
                          ? 'bg-[#235D47] text-[#FAF7F0]'
                          : 'bg-[#DFC27D] text-[#0D261C] hover:bg-[#FAF7F0]'
                      }`}
                    >
                      {added ? 'Added Package ✓' : 'Add Package to Booking'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 6. STUDIO & WORK GALLERY                                            */}
      {/* =================================================================== */}
      <section className="py-16 md:py-24 bg-[#FAF7F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#235D47] mb-2">
                Inside Our Parlour &amp; Lookbook
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#0D261C]">
                Studio Spaces &amp; Craft
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {['All', 'Inside Our Parlour', 'Service Lookbook (Sample)'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setGalleryFilter(tab)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                    galleryFilter === tab
                      ? 'bg-[#0D261C] text-[#DFC27D] border-[#0D261C]'
                      : 'bg-[#F6F2EA] text-[#14261E] border-[#235D47]/20 hover:border-[#235D47]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleGallery.map((item) => (
              <figure
                key={item.id}
                className="bg-[#F6F2EA] rounded-2xl overflow-hidden border border-[#235D47]/15 soft-shadow group"
              >
                <div className="relative aspect-[4/4] overflow-hidden bg-[#ECE5D8]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                      item.sampleImage
                        ? 'bg-black/70 text-white'
                        : 'bg-[#0D261C]/90 text-[#DFC27D]'
                    }`}
                  >
                    {item.sampleImage ? 'Sample Image' : 'Real Maps Photo'}
                  </span>
                </div>
                <figcaption className="p-4">
                  <h3 className="font-display text-xl font-semibold text-[#0D261C]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#4A5D54] mt-1 leading-relaxed">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 7. MEET THE OWNER & CARE TEAM (NO STOCK PEOPLE PORTRAITS)           */}
      {/* =================================================================== */}
      <section className="py-16 md:py-20 bg-[#F6F2EA] border-y border-[#235D47]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#235D47] mb-2">
              Personal Attention
            </p>
            <h2 className="font-display text-4xl font-semibold text-[#0D261C]">
              Meet Our Parlour Leadership
            </h2>
            <p className="text-sm text-[#4A5D54] mt-2">
              We use neutral monogram emblems here so only real team portraits are ever shown when you choose to upload them.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SALON_DATA.team.map((member) => (
              <div
                key={member.id}
                className="bg-[#FAF7F0] rounded-3xl p-7 border border-[#235D47]/15 soft-shadow space-y-4"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center font-display text-2xl font-semibold shrink-0 ${
                      member.isPlaceholder
                        ? 'bg-[#ECE5D8] text-[#4A5D54] border border-dashed border-[#235D47]/35'
                        : 'bg-[#0D261C] text-[#DFC27D] border border-[#DFC27D]/50'
                    }`}
                  >
                    {member.monogram}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#0D261C] leading-snug">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#235D47]">{member.role}</p>
                  </div>
                </div>
                <p className="text-sm text-[#4A5D54] leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 8. VERIFIED GOOGLE MAPS REVIEWS                                     */}
      {/* =================================================================== */}
      <section className="py-16 md:py-24 bg-[#FAF7F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#235D47]">
                Real Voices From Google Maps
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#0D261C]">
                Loved by {SALON_DATA.rating.totalReviews} Local Guests
              </h2>
              <p className="text-sm text-[#4A5D54] leading-relaxed">
                Every testimonial below is a real review from Rich Look Beauty Parlour&apos;s Google Maps listing—never fabricated or edited.
              </p>
              <a
                href={SALON_DATA.contact.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#235D47] hover:underline"
              >
                Read All Reviews on Google Maps
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="lg:col-span-7 bg-[#F6F2EA] rounded-3xl p-6 sm:p-7 border border-[#235D47]/15">
              <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                <div className="text-center sm:text-left shrink-0">
                  <p className="font-display text-6xl font-semibold text-[#0D261C] leading-none">
                    {SALON_DATA.rating.score}
                  </p>
                  <div className="flex items-center justify-center sm:justify-start gap-1 mt-2">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className="w-4 h-4 fill-[#C07A3E] text-[#C07A3E]"
                      />
                    ))}
                  </div>
                  <p className="text-xs text-[#4A5D54] mt-1">
                    {SALON_DATA.rating.totalReviews} verified ratings
                  </p>
                </div>

                <div className="flex-1 space-y-2">
                  {SALON_DATA.rating.breakdown.map((row) => {
                    const pct = Math.round(
                      (row.count / SALON_DATA.rating.totalReviews) * 100
                    );
                    return (
                      <div key={row.stars} className="flex items-center gap-3 text-xs">
                        <span className="w-8 font-semibold text-[#0D261C]">
                          {row.stars} ★
                        </span>
                        <div className="flex-1 h-2 rounded-full bg-[#ECE5D8] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#235D47]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="w-9 text-right text-[#4A5D54]">{row.count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SALON_DATA.reviews.map((rev) => (
              <article
                key={rev.id}
                className="bg-[#F6F2EA] rounded-3xl p-6 border border-[#235D47]/15 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-[#C07A3E] text-[#C07A3E]"
                        />
                      ))}
                    </div>
                    <span className="text-[11px] text-[#4A5D54]">{rev.timeAgo}</span>
                  </div>
                  <p className="text-sm text-[#14261E] leading-relaxed">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t border-[#235D47]/10">
                  <p className="font-semibold text-sm text-[#0D261C] capitalize">
                    {rev.author}
                  </p>
                  <p className="text-xs text-[#235D47] mt-0.5">{rev.serviceTag}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 9. INSTAGRAM PREVIEW & FAQ                                          */}
      {/* =================================================================== */}
      <section className="py-16 md:py-20 bg-[#F6F2EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Instagram Placeholder Grid */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#235D47]">
                  <Instagram className="w-4 h-4" />
                  <span>Instagram Feed Placeholder</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0D261C] mt-1">
                  Follow {SALON_DATA.social.instagramHandle}
                </h2>
              </div>
              <span className="text-xs text-[#4A5D54] bg-[#FAF7F0] px-4 py-2 rounded-full border border-[#235D47]/15">
                Link your real Instagram URL in src/data/salonData.js
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {SALON_DATA.instagramPreview.map((post) => (
                <div
                  key={post.id}
                  className="relative aspect-square rounded-2xl overflow-hidden border border-[#235D47]/15 group"
                >
                  <img
                    src={post.src}
                    alt={post.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D261C]/90 via-[#0D261C]/40 to-transparent p-3.5">
                    <p className="text-xs font-medium text-[#FAF7F0]">{post.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ + Final CTA */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-[#FAF7F0] rounded-3xl p-7 border border-[#235D47]/15 soft-shadow">
              <h2 className="font-display text-3xl font-semibold text-[#0D261C] mb-5">
                Quick Answers
              </h2>
              <div className="divide-y divide-[#235D47]/12">
                {SALON_DATA.faqs.map((faq, idx) => {
                  const open = openFaq === idx;
                  return (
                    <div key={faq.question} className="py-3.5">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(open ? -1 : idx)}
                        className="w-full flex items-center justify-between gap-4 text-left"
                      >
                        <span className="font-medium text-sm sm:text-base text-[#0D261C]">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#235D47] shrink-0 transition-transform ${
                            open ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {open && (
                        <p className="mt-2 text-xs sm:text-sm text-[#4A5D54] leading-relaxed">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#0D261C] text-[#FAF7F0] rounded-3xl p-8 border border-[#DFC27D]/35 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#DFC27D]">
                <ShieldCheck className="w-4 h-4" />
                Ready to Visit?
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">
                Reserve Your Time at Rich Look
              </h2>
              <p className="text-sm text-[#FAF7F0]/80 leading-relaxed">
                Opposite Narayana College, LA Village, Spring Fields Colony, Jeedimetla. Open every day from 10:00 AM to 7:00 PM.
              </p>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 pt-1">
                <Link
                  to="/book"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#DFC27D] text-[#0D261C] text-sm font-bold hover:bg-[#FAF7F0] transition-colors"
                >
                  <CalendarHeart className="w-4 h-4" />
                  Book Appointment Online (Demo)
                </Link>
                <a
                  href={SALON_DATA.contact.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#DFC27D]/45 text-[#FAF7F0] text-sm font-semibold hover:bg-[#143628] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#DFC27D]" />
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

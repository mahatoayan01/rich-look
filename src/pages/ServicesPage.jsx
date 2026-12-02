import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Clock,
  Info,
  Plus,
  Search,
  Sparkles,
} from 'lucide-react';
import { SALON_DATA } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { selectedServices, addServiceToBooking, removeServiceFromBooking } = useSalon();

  const filteredServices = useMemo(() => {
    return SALON_DATA.services.filter((srv) => {
      const matchesCat =
        selectedCategory === 'All' || srv.category === selectedCategory;
      const matchesQuery =
        !searchQuery.trim() ||
        srv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        srv.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        srv.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const isSelected = (id) => selectedServices.some((item) => item.id === id);

  return (
    <div className="py-14 md:py-20 bg-[#F6F2EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#235D47]/15">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#235D47] mb-3">
              Ladies-Only Service Menu
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0D261C] leading-tight">
              Thoughtful Beauty Care,{' '}
              <span className="italic font-normal text-[#235D47]">Tailored for You</span>
            </h1>
            <p className="mt-4 text-base text-[#4A5D54] leading-relaxed">
              Every service category below reflects what Rich Look Beauty Parlour offers—from precision eyebrow threading and haircuts to relaxing facials, waxing, spa pedicures, and bridal readiness.
            </p>
          </div>

          {selectedServices.length > 0 && (
            <Link
              to="/book"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0D261C] text-[#DFC27D] text-sm font-semibold hover:bg-[#235D47] hover:text-[#FAF7F0] transition-colors shrink-0 self-start lg:self-auto shadow-md"
            >
              <span>Proceed to Booking ({selectedServices.length})</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* Editable Pricing Notice */}
        <div className="rounded-2xl bg-[#FAF7F0] border border-[#DFC27D]/50 px-5 py-4 flex items-start gap-3 text-xs sm:text-sm text-[#4A5D54]">
          <Info className="w-4 h-4 text-[#A67F2E] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#0D261C]">Transparent Price Placeholders:</strong>{' '}
            Google Maps reviews highlight reasonable rates (e.g., ₹1–500 for haircuts and ₹500–1,000 for facials/tanning), while exact itemized prices are not published online. Update exact rupee rates and durations anytime in{' '}
            <code className="px-1.5 py-0.5 rounded bg-[#ECE5D8] text-[#0D261C] text-xs">
              src/data/salonData.js
            </code>
            .
          </p>
        </div>

        {/* Category Filter Pills & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {SALON_DATA.serviceCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all border ${
                  selectedCategory === cat
                    ? 'bg-[#0D261C] text-[#DFC27D] border-[#0D261C] shadow-sm'
                    : 'bg-[#FAF7F0] text-[#14261E] border-[#235D47]/20 hover:border-[#235D47]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#4A5D54] absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search threading, facial, spa..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#FAF7F0] border border-[#235D47]/20 text-sm focus:outline-none focus:border-[#235D47]"
            />
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredServices.map((srv) => {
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
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#0D261C]/85 text-[#DFC27D] backdrop-blur-sm">
                      {srv.category}
                    </span>
                    {srv.popular && (
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#DFC27D] text-[#0D261C]">
                        Guest Favourite
                      </span>
                    )}
                  </div>
                  <span
                    className={`absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-medium backdrop-blur-sm ${
                      srv.sampleImage
                        ? 'bg-black/65 text-white'
                        : 'bg-[#235D47]/90 text-[#FAF7F0]'
                    }`}
                  >
                    {srv.sampleImage ? 'Sample Visual' : 'Real Salon Photo'}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-[#0D261C] leading-snug">
                      {srv.name}
                    </h2>
                    <p className="mt-2 text-sm text-[#4A5D54] leading-relaxed">
                      {srv.description}
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-[#235D47]/12">
                    <div className="flex items-center justify-between text-xs text-[#4A5D54]">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#235D47]" />
                        {srv.duration}
                      </span>
                      <span className="font-semibold text-sm text-[#0D261C]">
                        {srv.priceLabel}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#235D47] font-medium">
                      {srv.priceHint}
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        added
                          ? removeServiceFromBooking(srv.id)
                          : addServiceToBooking(srv)
                      }
                      className={`w-full py-3 px-4 rounded-full text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
                        added
                          ? 'bg-[#235D47] text-[#FAF7F0]'
                          : 'bg-[#0D261C] text-[#DFC27D] hover:bg-[#235D47] hover:text-[#FAF7F0]'
                      }`}
                    >
                      {added ? (
                        <>
                          <Check className="w-4 h-4" />
                          Added to Booking (Click to Remove)
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" />
                          Add to Booking
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bridal & Occasion Packages Section */}
        <section className="bg-[#0D261C] text-[#FAF7F0] rounded-[2rem] p-7 sm:p-11 border border-[#DFC27D]/30">
          <div className="max-w-2xl mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#DFC27D]">
              <Sparkles className="w-4 h-4" />
              Ladies-Only Packages
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-2">
              Bridal, Party & Self-Care Packages
            </h2>
            <p className="text-sm text-[#A3CBB7] mt-2 leading-relaxed">
              Customizable package templates ready for you to fill in your exact rupee pricing and treatment combinations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SALON_DATA.packages.map((pkg) => {
              const added = isSelected(pkg.id);
              return (
                <div
                  key={pkg.id}
                  className="bg-[#143628] rounded-3xl overflow-hidden border border-[#DFC27D]/25 flex flex-col justify-between"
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
                        <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-full text-[10px] bg-black/65 text-white">
                          Sample Image
                        </span>
                      )}
                    </div>

                    <div className="p-6 space-y-3">
                      <h3 className="font-display text-2xl font-semibold text-[#FAF7F0]">
                        {pkg.name}
                      </h3>
                      <p className="text-sm font-semibold text-[#DFC27D]">
                        {pkg.priceLabel}
                      </p>
                      <p className="text-xs text-[#FAF7F0]/75 leading-relaxed">
                        {pkg.description}
                      </p>
                      <ul className="space-y-1.5 pt-2 text-xs text-[#A3CBB7]">
                        {pkg.inclusions.map((inc) => (
                          <li key={inc} className="flex items-start gap-2">
                            <span className="text-[#DFC27D] mt-0.5">✦</span>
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
                      className={`w-full py-3 rounded-full text-sm font-semibold transition-colors ${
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
        </section>
      </div>
    </div>
  );
}

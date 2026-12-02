import React from 'react';
import { Link } from 'react-router-dom';
import {
  Accessibility,
  Clock,
  Compass,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  Sparkles,
} from 'lucide-react';
import { SALON_DATA } from '../data/salonData';

export default function LocationPage() {
  const { contact, hours, accessibility, gallery } = SALON_DATA;
  const exteriorImage = gallery.find((g) => g.id === 'exterior-street');
  const receptionImage = gallery.find((g) => g.id === 'reception-desk');

  return (
    <div className="py-14 md:py-20 bg-[#F6F2EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#235D47] mb-3">
            Visit Our Jeedimetla Sanctuary
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0D261C] leading-tight">
            Find <span className="italic font-normal text-[#235D47]">Rich Look Beauty Parlour</span>
          </h1>
          <p className="mt-4 text-base text-[#4A5D54] leading-relaxed">
            Conveniently located in Spring Fields Colony, LA Village — right opposite Narayana College in Jeedimetla, Hyderabad.
          </p>
        </div>

        {/* Map + Address Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          {/* Interactive Google Maps Embed */}
          <div className="lg:col-span-7 bg-[#FAF7F0] rounded-3xl overflow-hidden border border-[#235D47]/15 soft-shadow flex flex-col">
            <div className="relative flex-1 min-h-[360px] bg-[#ECE5D8]">
              <iframe
                title="Rich Look Beauty Parlour Google Map"
                src={contact.mapsEmbedUrl}
                className="w-full h-full min-h-[380px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="p-5 bg-[#FAF7F0] border-t border-[#235D47]/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#235D47] font-semibold">
                  Plus Code · Coordinates
                </p>
                <p className="text-sm font-medium text-[#0D261C] mt-0.5">
                  {contact.plusCode} ({contact.coordinates.lat}, {contact.coordinates.lng})
                </p>
              </div>
              <a
                href={contact.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0D261C] text-[#DFC27D] text-sm font-semibold hover:bg-[#235D47] hover:text-[#FAF7F0] transition-colors"
              >
                <Navigation className="w-4 h-4" />
                Get Directions
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Address, Landmarks & Hours */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FAF7F0] rounded-3xl p-7 border border-[#235D47]/15 soft-shadow space-y-6">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-[#235D47]/10 text-[#235D47] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#0D261C]">
                    Salon Address
                  </h2>
                  <p className="text-sm text-[#4A5D54] leading-relaxed mt-1.5">
                    {contact.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-[#235D47]/10">
                <div className="w-10 h-10 rounded-2xl bg-[#235D47]/10 text-[#235D47] flex items-center justify-center shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#0D261C]">Nearby Landmarks</h3>
                  <ul className="mt-1.5 space-y-1 text-sm text-[#4A5D54]">
                    {contact.landmarks.map((lm) => (
                      <li key={lm} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C07A3E]" />
                        {lm}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-[#235D47]/10">
                <div className="w-10 h-10 rounded-2xl bg-[#235D47]/10 text-[#235D47] flex items-center justify-center shrink-0">
                  <Accessibility className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#0D261C]">Access & Entry Note</h3>
                  <p className="text-xs text-[#4A5D54] mt-1 leading-relaxed">
                    {accessibility.entranceNote}
                  </p>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-3">
                <a
                  href={contact.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#235D47] text-[#FAF7F0] text-sm font-semibold hover:bg-[#0D261C] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call {contact.phoneDisplay}
                </a>
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#235D47]/30 text-[#0D261C] text-sm font-semibold hover:bg-[#235D47]/8 transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-[#C07A3E]" />
                  Reserve Visit
                </Link>
              </div>
            </div>

            {/* Opening Hours Card */}
            <div className="bg-[#0D261C] text-[#FAF7F0] rounded-3xl p-7 border border-[#DFC27D]/30">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-5 h-5 text-[#DFC27D]" />
                  <h2 className="font-display text-2xl font-semibold text-[#DFC27D]">
                    Opening Hours
                  </h2>
                </div>
                <span className="text-[11px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full bg-[#143628] text-[#A3CBB7]">
                  Open 7 Days
                </span>
              </div>
              <div className="divide-y divide-[#FAF7F0]/10 text-sm">
                {hours.schedule.map((row) => (
                  <div key={row.day} className="py-2 flex items-center justify-between">
                    <span className="text-[#FAF7F0]/80">{row.day}</span>
                    <span className="font-medium text-[#DFC27D]">{row.time}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-[#A3CBB7] bg-[#143628] rounded-xl p-3 border border-[#A3CBB7]/20">
                Note: {hours.logoNote}
              </p>
            </div>
          </div>
        </div>

        {/* Building Exterior & Reception Visual Guide */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {exteriorImage && (
            <div className="bg-[#FAF7F0] rounded-3xl overflow-hidden border border-[#235D47]/15 soft-shadow">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={exteriorImage.src}
                  alt={exteriorImage.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#235D47] font-semibold">
                  Google Maps Street Photo
                </span>
                <h3 className="font-display text-2xl font-semibold text-[#0D261C] mt-1">
                  Building Approach (LA Village)
                </h3>
                <p className="text-sm text-[#4A5D54] mt-2 leading-relaxed">
                  {exteriorImage.caption}
                </p>
              </div>
            </div>
          )}

          {receptionImage && (
            <div className="bg-[#FAF7F0] rounded-3xl overflow-hidden border border-[#235D47]/15 soft-shadow">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={receptionImage.src}
                  alt={receptionImage.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#235D47] font-semibold">
                  Inside Reception
                </span>
                <h3 className="font-display text-2xl font-semibold text-[#0D261C] mt-1">
                  Welcome Desk & UPI Check-In
                </h3>
                <p className="text-sm text-[#4A5D54] mt-2 leading-relaxed">
                  {receptionImage.caption}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

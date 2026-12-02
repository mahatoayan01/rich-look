import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { SALON_DATA } from '../data/salonData';

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    topic: 'Service & Price Inquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="py-14 md:py-20 bg-[#F6F2EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#235D47] mb-3">
            Reach Out Directly
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0D261C] leading-tight">
            Connect With <span className="italic font-normal text-[#235D47]">Our Parlour Team</span>
          </h1>
          <p className="mt-4 text-base text-[#4A5D54] leading-relaxed">
            Have questions about bridal trials, facial packages, eyebrow walk-ins, or exact pricing? Call us directly, message on WhatsApp, or leave an inquiry note below.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[#0D261C] text-[#FAF7F0] rounded-3xl p-7 border border-[#DFC27D]/30 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#DFC27D] font-semibold">
                  Direct Desk
                </p>
                <h2 className="font-display text-3xl font-semibold mt-1">
                  Rich Look Beauty Parlour
                </h2>
                <p className="text-xs text-[#A3CBB7] mt-1">
                  Owner: {SALON_DATA.owner.name} · {SALON_DATA.audienceBadge}
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <a
                  href={SALON_DATA.contact.phoneHref}
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#143628] hover:bg-[#235D47] transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#DFC27D]" />
                  <div>
                    <p className="text-xs text-[#A3CBB7]">Primary Salon Phone</p>
                    <p className="font-semibold text-[#FAF7F0]">{SALON_DATA.contact.phoneDisplay}</p>
                  </div>
                </a>

                <a
                  href={SALON_DATA.contact.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#143628] hover:bg-[#235D47] transition-colors"
                >
                  <MessageCircle className="w-5 h-5 text-[#DFC27D]" />
                  <div>
                    <p className="text-xs text-[#A3CBB7]">WhatsApp Quick Chat</p>
                    <p className="font-semibold text-[#FAF7F0]">
                      Message on WhatsApp ({SALON_DATA.contact.whatsappLabel})
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#143628]/70">
                  <Clock className="w-5 h-5 text-[#DFC27D] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-[#A3CBB7]">Hours</p>
                    <p className="font-medium text-[#FAF7F0]">{SALON_DATA.hours.displayShort}</p>
                    <p className="text-xs text-[#FAF7F0]/65 mt-0.5">{SALON_DATA.hours.logoNote}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#143628]/70">
                  <MapPin className="w-5 h-5 text-[#DFC27D] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-[#A3CBB7]">Address</p>
                    <p className="text-[#FAF7F0]/90 leading-relaxed">{SALON_DATA.contact.address}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#FAF7F0]/12 space-y-2">
                <p className="text-xs uppercase tracking-[0.16em] text-[#DFC27D]">
                  Social Channels (Update in salonData.js)
                </p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#143628] text-[#FAF7F0]/85 border border-[#FAF7F0]/10">
                    <Instagram className="w-3.5 h-3.5 text-[#DFC27D]" />
                    {SALON_DATA.social.instagramHandle}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#143628] text-[#FAF7F0]/85 border border-[#FAF7F0]/10">
                    Facebook: {SALON_DATA.social.facebookLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7 bg-[#FAF7F0] rounded-3xl p-7 sm:p-9 border border-[#235D47]/15 soft-shadow">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#235D47]/12 text-[#235D47] flex items-center justify-center">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h2 className="font-display text-3xl font-semibold text-[#0D261C]">
                  Inquiry Draft Prepared
                </h2>
                <p className="text-sm text-[#4A5D54] max-w-md leading-relaxed">
                  Thank you, <span className="font-semibold text-[#0D261C]">{formState.name}</span>. Since this is a static demo website without a backend server, you can send this inquiry straight to our WhatsApp or call{' '}
                  <a href={SALON_DATA.contact.phoneHref} className="underline text-[#235D47] font-medium">
                    {SALON_DATA.contact.phoneDisplay}
                  </a>
                  .
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={`${SALON_DATA.contact.whatsappHref}?text=${encodeURIComponent(
                      `Hello Rich Look Beauty Parlour! My name is ${formState.name} (${formState.phone}). Topic: ${formState.topic}. ${formState.message}`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#235D47] text-[#FAF7F0] text-sm font-semibold hover:bg-[#0D261C]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({
                        name: '',
                        phone: '',
                        topic: 'Service & Price Inquiry',
                        message: '',
                      });
                    }}
                    className="px-5 py-3 rounded-full border border-[#235D47]/25 text-sm font-medium text-[#0D261C]"
                  >
                    Send Another Note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#235D47] font-semibold">
                    Quick Inquiry
                  </span>
                  <h2 className="font-display text-3xl font-semibold text-[#0D261C] mt-1">
                    Ask About a Service or Bridal Date
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5D54] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="e.g. Swapna Reddy"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#235D47]/20 focus:outline-none focus:border-[#235D47] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5D54] mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="e.g. 98480 XXXXX"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#235D47]/20 focus:outline-none focus:border-[#235D47] text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5D54] mb-1.5">
                    Inquiry Topic
                  </label>
                  <select
                    value={formState.topic}
                    onChange={(e) => setFormState({ ...formState, topic: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#235D47]/20 focus:outline-none focus:border-[#235D47] text-sm"
                  >
                    <option>Service & Price Inquiry</option>
                    <option>Bridal / Wedding Preparation</option>
                    <option>Party Makeup & Hair Styling</option>
                    <option>Facial, Skin & Hair Spa Consultation</option>
                    <option>Feedback / General Question</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5D54] mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Share your preferred date, service, or any skin/hair questions..."
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#235D47]/20 focus:outline-none focus:border-[#235D47] text-sm"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0D261C] text-[#DFC27D] text-sm font-semibold hover:bg-[#235D47] hover:text-[#FAF7F0] transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    Prepare Inquiry
                  </button>
                  <Link
                    to="/book"
                    className="text-sm font-semibold text-[#235D47] hover:underline"
                  >
                    Want to reserve a time slot instead? →
                  </Link>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="bg-[#FAF7F0] rounded-3xl p-7 sm:p-10 border border-[#235D47]/15 soft-shadow">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#235D47]">
              Frequently Asked Questions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0D261C] mt-1">
              Good to Know Before Your Visit
            </h2>
          </div>

          <div className="divide-y divide-[#235D47]/12">
            {SALON_DATA.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-medium text-base text-[#0D261C]">{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#235D47] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-sm text-[#4A5D54] leading-relaxed pr-8">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

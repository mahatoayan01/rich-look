import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Info,
  MessageCircle,
  Plus,
  ShieldAlert,
  Trash2,
  User,
} from 'lucide-react';
import { SALON_DATA } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

export default function BookingPage() {
  const {
    selectedServices,
    addServiceToBooking,
    removeServiceFromBooking,
    createBooking,
  } = useSalon();

  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(tomorrow);
  const [timeSlot, setTimeSlot] = useState(SALON_DATA.bookingTimeSlots[1]);
  const [stylist, setStylist] = useState(SALON_DATA.bookingStylists[0]);
  const [paymentMode, setPaymentMode] = useState('salon'); // 'salon' | 'demo-upi'
  const [demoTokenAmount, setDemoTokenAmount] = useState(200);
  const [notes, setNotes] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const quickAddOptions = SALON_DATA.services.filter(
    (s) => !selectedServices.some((sel) => sel.id === s.id)
  );

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || selectedServices.length === 0) {
      return;
    }

    const booking = createBooking({
      customerName: customerName.trim(),
      phone: phone.trim(),
      services: selectedServices.map((s) => s.name),
      date,
      timeSlot,
      stylist,
      paymentMethod:
        paymentMode === 'demo-upi'
          ? 'Demo Online UPI / Card Simulation'
          : 'Pay at Salon Desk (Cash / Paytm UPI)',
      demoAdvanceAmount: paymentMode === 'demo-upi' ? Number(demoTokenAmount) : 0,
      paymentState:
        paymentMode === 'demo-upi'
          ? 'Simulated Demo Payment Only'
          : 'Pay at Salon Reception',
      notes: notes.trim(),
      isTodayDemo: date === new Date().toISOString().slice(0, 10),
    });

    setConfirmedBooking(booking);
  };

  if (confirmedBooking) {
    const waSummary = encodeURIComponent(
      `Hello Rich Look Beauty Parlour! Booking Request ${confirmedBooking.id}\nName: ${confirmedBooking.customerName}\nPhone: ${confirmedBooking.phone}\nDate: ${confirmedBooking.date} at ${confirmedBooking.timeSlot}\nServices: ${confirmedBooking.services.join(', ')}\nStylist: ${confirmedBooking.stylist}`
    );

    return (
      <div className="py-16 px-4 bg-[#F6F2EA] min-h-[78vh]">
        <div className="max-w-2xl mx-auto bg-[#FAF7F0] rounded-3xl p-8 sm:p-10 border border-[#235D47]/20 soft-shadow text-center space-y-6">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#235D47]/12 text-[#235D47] flex items-center justify-center">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#235D47] font-semibold">
              Demo Booking Recorded · Ref {confirmedBooking.id}
            </p>
            <h1 className="font-display text-4xl font-semibold text-[#0D261C] mt-1">
              Appointment Request Saved
            </h1>
            <p className="text-sm text-[#4A5D54] mt-2">
              Your appointment has been added to the browser&apos;s Owner Dashboard demo queue. To notify the salon in real life, send this summary via WhatsApp or call {SALON_DATA.contact.phoneDisplay}.
            </p>
          </div>

          <div className="text-left bg-white rounded-2xl p-5 border border-[#235D47]/15 space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-[#4A5D54]">Guest</span>
              <span className="font-semibold text-[#0D261C]">{confirmedBooking.customerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#4A5D44]">Date & Time</span>
              <span className="font-semibold text-[#0D261C]">
                {confirmedBooking.date} · {confirmedBooking.timeSlot}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#4A5D54]">Services</span>
              <span className="font-medium text-right text-[#0D261C]">
                {confirmedBooking.services.join(', ')}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#4A5D54]">Stylist Preference</span>
              <span className="font-medium text-[#0D261C]">{confirmedBooking.stylist}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#235D47]/10">
              <span className="text-[#4A5D54]">Payment Mode</span>
              <span className="font-semibold text-[#235D47]">{confirmedBooking.paymentState}</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href={`${SALON_DATA.contact.whatsappHref}?text=${waSummary}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#235D47] text-[#FAF7F0] text-sm font-semibold hover:bg-[#0D261C]"
            >
              <MessageCircle className="w-4 h-4" />
              Confirm via WhatsApp
            </a>
            <Link
              to="/owner-login"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#235D47]/25 text-sm font-semibold text-[#0D261C] hover:bg-[#ECE5D8]"
            >
              View in Owner Dashboard Demo
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-14 md:py-20 bg-[#F6F2EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#235D47] mb-2">
            Ladies-Only Studio Reservation
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0D261C] leading-tight">
            Book Your <span className="italic font-normal text-[#235D47]">Appointment</span>
          </h1>
          <p className="mt-3 text-base text-[#4A5D54]">
            Choose your services, preferred date, time slot, and stylist. Hours: {SALON_DATA.hours.displayShort}.
          </p>
        </div>

        <form onSubmit={handleConfirm} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Service Selection & Schedule */}
          <div className="lg:col-span-7 space-y-6">
            {/* Selected Services Card */}
            <div className="bg-[#FAF7F0] rounded-3xl p-6 sm:p-7 border border-[#235D47]/15 soft-shadow space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-semibold text-[#0D261C]">
                  1. Selected Services ({selectedServices.length})
                </h2>
                <Link
                  to="/services"
                  className="text-xs font-semibold text-[#235D47] hover:underline"
                >
                  Browse Full Menu →
                </Link>
              </div>

              {selectedServices.length === 0 ? (
                <div className="rounded-2xl bg-[#ECE5D8]/60 border border-dashed border-[#235D47]/30 p-5 text-sm text-[#4A5D54]">
                  No services added yet. Pick from the quick-add list below or visit the{' '}
                  <Link to="/services" className="font-semibold text-[#235D47] underline">
                    Services page
                  </Link>
                  .
                </div>
              ) : (
                <div className="divide-y divide-[#235D47]/10">
                  {selectedServices.map((srv) => (
                    <div key={srv.id} className="py-3 flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-sm text-[#0D261C]">{srv.name}</p>
                        <p className="text-xs text-[#4A5D54]">
                          {srv.category} · {srv.priceLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeServiceFromBooking(srv.id)}
                        className="p-2 rounded-full text-[#9E4B2B] hover:bg-[#9E4B2B]/10"
                        aria-label={`Remove ${srv.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {quickAddOptions.length > 0 && (
                <div className="pt-3 border-t border-[#235D47]/10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5D54] mb-2.5">
                    Quick-Add Services
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {quickAddOptions.slice(0, 6).map((srv) => (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => addServiceToBooking(srv)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#235D47]/20 text-xs font-medium text-[#0D261C] hover:border-[#235D47] hover:bg-[#235D47]/5"
                      >
                        <Plus className="w-3.5 h-3.5 text-[#235D47]" />
                        {srv.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Date, Time Slot & Stylist */}
            <div className="bg-[#FAF7F0] rounded-3xl p-6 sm:p-7 border border-[#235D47]/15 soft-shadow space-y-6">
              <h2 className="font-display text-2xl font-semibold text-[#0D261C]">
                2. Date, Time Slot & Stylist
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#4A5D54] mb-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#235D47]" />
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().slice(0, 10)}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#235D47]/20 text-sm focus:outline-none focus:border-[#235D47]"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#4A5D54] mb-1.5">
                    <User className="w-3.5 h-3.5 text-[#235D47]" />
                    Stylist Preference
                  </label>
                  <select
                    value={stylist}
                    onChange={(e) => setStylist(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#235D47]/20 text-sm focus:outline-none focus:border-[#235D47]"
                  >
                    {SALON_DATA.bookingStylists.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#4A5D54] mb-2">
                  <Clock className="w-3.5 h-3.5 text-[#235D47]" />
                  Select Time Slot
                </label>
                <div className="flex flex-wrap gap-2">
                  {SALON_DATA.bookingTimeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                        timeSlot === slot
                          ? 'bg-[#0D261C] text-[#DFC27D] border-[#0D261C]'
                          : 'bg-white text-[#14261E] border-[#235D47]/20 hover:border-[#235D47]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Guest Details */}
            <div className="bg-[#FAF7F0] rounded-3xl p-6 sm:p-7 border border-[#235D47]/15 soft-shadow space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#0D261C]">
                3. Your Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5D54] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Priyanka Reddy"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#235D47]/20 text-sm focus:outline-none focus:border-[#235D47]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5D54] mb-1.5">
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 98480 XXXXX"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#235D47]/20 text-sm focus:outline-none focus:border-[#235D47]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5D54] mb-1.5">
                  Special Notes (Optional)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any skin sensitivity, hair length note, or bridal query..."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#235D47]/20 text-sm focus:outline-none focus:border-[#235D47]"
                />
              </div>
            </div>
          </div>

          {/* Right: Summary & Clearly Labeled Demo Checkout */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="bg-[#0D261C] text-[#FAF7F0] rounded-3xl p-7 border border-[#DFC27D]/30 space-y-6">
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#DFC27D] font-semibold">
                  Checkout Summary
                </span>
                <h2 className="font-display text-3xl font-semibold mt-1">
                  Review & Confirm
                </h2>
              </div>

              <div className="space-y-2.5 text-sm border-y border-[#FAF7F0]/12 py-4">
                <div className="flex justify-between">
                  <span className="text-[#A3CBB7]">Services Selected</span>
                  <span className="font-semibold">{selectedServices.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#A3CBB7]">Schedule</span>
                  <span className="font-semibold">
                    {date} · {timeSlot}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#A3CBB7]">Estimated Total</span>
                  <span className="font-semibold text-[#DFC27D]">
                    Confirmed at Salon Desk
                  </span>
                </div>
              </div>

              {/* Payment Mode Selector */}
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#DFC27D]">
                  Payment Preference
                </p>

                <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#143628] border border-[#DFC27D]/25 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMode"
                    checked={paymentMode === 'salon'}
                    onChange={() => setPaymentMode('salon')}
                    className="mt-1 accent-[#DFC27D]"
                  />
                  <div className="text-xs">
                    <p className="font-semibold text-[#FAF7F0]">
                      Pay at Salon Reception (Recommended)
                    </p>
                    <p className="text-[#A3CBB7] mt-0.5">
                      Settle after your service via Paytm UPI QR or cash at our reception desk.
                    </p>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#143628] border border-[#DFC27D]/25 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMode"
                    checked={paymentMode === 'demo-upi'}
                    onChange={() => setPaymentMode('demo-upi')}
                    className="mt-1 accent-[#DFC27D]"
                  />
                  <div className="text-xs space-y-2 flex-1">
                    <div className="flex items-center gap-1.5 font-semibold text-[#DFC27D]">
                      <CreditCard className="w-3.5 h-3.5" />
                      <span>Online Booking Token (DEMO ONLY)</span>
                    </div>
                    <p className="text-[#FAF7F0]/75">
                      Simulates an online UPI/card advance purely for demo testing—no real money is charged.
                    </p>
                    {paymentMode === 'demo-upi' && (
                      <div className="pt-1">
                        <label className="block text-[11px] text-[#A3CBB7] mb-1">
                          Demo Token Amount (Simulated ₹)
                        </label>
                        <select
                          value={demoTokenAmount}
                          onChange={(e) => setDemoTokenAmount(Number(e.target.value))}
                          className="w-full px-3 py-2 rounded-xl bg-[#0D261C] border border-[#DFC27D]/40 text-xs text-[#FAF7F0]"
                        >
                          <option value={200}>₹200 — Demo Slot Hold</option>
                          <option value={500}>₹500 — Demo Treatment Token</option>
                          <option value={1000}>₹1,000 — Demo Bridal Trial Token</option>
                        </select>
                      </div>
                    )}
                  </div>
                </label>
              </div>

              {/* Mandatory Demo Payment Warning */}
              <div className="rounded-2xl bg-[#DFC27D]/15 border border-[#DFC27D]/40 p-3.5 flex items-start gap-2.5 text-xs text-[#FAF7F0]/90">
                <ShieldAlert className="w-4 h-4 text-[#DFC27D] shrink-0 mt-0.5" />
                <p>
                  <strong>Demo Notice:</strong> Online payment & booking confirmation on this website are a <strong>demo simulation only</strong>. No real payment gateway is connected.
                </p>
              </div>

              <button
                type="submit"
                disabled={selectedServices.length === 0}
                className="w-full py-4 rounded-full bg-[#DFC27D] hover:bg-[#FAF7F0] disabled:opacity-45 disabled:cursor-not-allowed text-[#0D261C] font-bold text-sm transition-colors shadow-lg"
              >
                {selectedServices.length === 0
                  ? 'Select at least 1 service first'
                  : paymentMode === 'demo-upi'
                  ? `Confirm Demo Booking (Simulated ₹${demoTokenAmount})`
                  : 'Confirm Appointment Request'}
              </button>

              <p className="text-[11px] text-[#A3CBB7] flex items-center justify-center gap-1.5">
                <Info className="w-3.5 h-3.5" />
                Ladies-Only Salon · {SALON_DATA.contact.phoneDisplay}
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

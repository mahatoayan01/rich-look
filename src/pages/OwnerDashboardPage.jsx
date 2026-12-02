import React, { useMemo, useState } from 'react';
import { Navigate } from 'react-router-dom';
import {
  CalendarCheck2,
  CreditCard,
  IndianRupee,
  LogOut,
  RotateCcw,
  Sparkles,
  Users,
} from 'lucide-react';
import { SALON_DATA } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

const STATUS_OPTIONS = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];

const STATUS_BADGE = {
  Pending: 'bg-[#DFC27D]/25 text-[#8A6216] border-[#DFC27D]/50',
  Confirmed: 'bg-[#235D47]/15 text-[#235D47] border-[#235D47]/30',
  Completed: 'bg-[#0D261C] text-[#DFC27D] border-[#0D261C]',
  Cancelled: 'bg-[#9E4B2B]/15 text-[#9E4B2B] border-[#9E4B2B]/30',
};

export default function OwnerDashboardPage() {
  const {
    isOwnerAuthenticated,
    logoutOwner,
    bookings,
    updateBookingStatus,
    resetDemoBookings,
  } = useSalon();

  const [statusFilter, setStatusFilter] = useState('All');
  const [activeTab, setActiveTab] = useState('bookings');

  const todayIso = new Date().toISOString().slice(0, 10);

  const metrics = useMemo(() => {
    const todayCount = bookings.filter(
      (b) => b.date === todayIso || b.isTodayDemo
    ).length;
    const confirmedOrCompleted = bookings.filter(
      (b) => b.status === 'Confirmed' || b.status === 'Completed'
    );
    const demoRevenue = confirmedOrCompleted.reduce(
      (sum, b) => sum + (Number(b.demoAdvanceAmount) || 0),
      0
    );
    const pendingCount = bookings.filter((b) => b.status === 'Pending').length;
    return { todayCount, demoRevenue, pendingCount, totalCount: bookings.length };
  }, [bookings, todayIso]);

  if (!isOwnerAuthenticated) {
    return <Navigate to="/owner-login" replace />;
  }

  const filteredBookings =
    statusFilter === 'All'
      ? bookings
      : bookings.filter((b) => b.status === statusFilter);

  return (
    <div className="py-10 md:py-14 bg-[#F6F2EA] min-h-[85vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Bar */}
        <div className="bg-[#0D261C] text-[#FAF7F0] rounded-3xl p-6 sm:p-8 border border-[#DFC27D]/30 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#DFC27D] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Owner Dashboard · Sample Demo Data
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold mt-1">
              Welcome, {SALON_DATA.owner.name}
            </h1>
            <p className="text-xs sm:text-sm text-[#A3CBB7] mt-1">
              Review online booking requests, update appointment statuses, and inspect demo UPI/card advance logs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={resetDemoBookings}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#143628] text-[#FAF7F0] text-xs font-semibold hover:bg-[#235D47] border border-[#FAF7F0]/15"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Sample Data
            </button>
            <button
              type="button"
              onClick={logoutOwner}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#DFC27D] text-[#0D261C] text-xs font-bold hover:bg-[#FAF7F0]"
            >
              <LogOut className="w-3.5 h-3.5" />
              Log Out
            </button>
          </div>
        </div>

        {/* Summary KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-[#FAF7F0] rounded-2xl p-6 border border-[#235D47]/15 soft-shadow">
            <div className="flex items-center justify-between text-[#235D47] mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Today&apos;s Appointments
              </span>
              <CalendarCheck2 className="w-5 h-5" />
            </div>
            <p className="font-display text-4xl font-semibold text-[#0D261C]">
              {metrics.todayCount}
            </p>
            <p className="text-xs text-[#4A5D54] mt-1">Scheduled for today (demo)</p>
          </div>

          <div className="bg-[#FAF7F0] rounded-2xl p-6 border border-[#235D47]/15 soft-shadow">
            <div className="flex items-center justify-between text-[#235D47] mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Demo Booking Advances
              </span>
              <IndianRupee className="w-5 h-5" />
            </div>
            <p className="font-display text-4xl font-semibold text-[#0D261C]">
              ₹{metrics.demoRevenue.toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-[#4A5D54] mt-1">
              Confirmed + Completed demo totals
            </p>
          </div>

          <div className="bg-[#FAF7F0] rounded-2xl p-6 border border-[#235D47]/15 soft-shadow">
            <div className="flex items-center justify-between text-[#C07A3E] mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Pending Requests
              </span>
              <Users className="w-5 h-5" />
            </div>
            <p className="font-display text-4xl font-semibold text-[#0D261C]">
              {metrics.pendingCount}
            </p>
            <p className="text-xs text-[#4A5D54] mt-1">Awaiting confirmation</p>
          </div>

          <div className="bg-[#FAF7F0] rounded-2xl p-6 border border-[#235D47]/15 soft-shadow">
            <div className="flex items-center justify-between text-[#235D47] mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Total Demo Bookings
              </span>
              <CreditCard className="w-5 h-5" />
            </div>
            <p className="font-display text-4xl font-semibold text-[#0D261C]">
              {metrics.totalCount}
            </p>
            <p className="text-xs text-[#4A5D54] mt-1">Stored locally in browser</p>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-full bg-[#ECE5D8] p-1 border border-[#235D47]/15">
            <button
              type="button"
              onClick={() => setActiveTab('bookings')}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                activeTab === 'bookings'
                  ? 'bg-[#0D261C] text-[#DFC27D]'
                  : 'text-[#14261E] hover:text-[#235D47]'
              }`}
            >
              Online Bookings ({bookings.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('payments')}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                activeTab === 'payments'
                  ? 'bg-[#0D261C] text-[#DFC27D]'
                  : 'text-[#14261E] hover:text-[#235D47]'
              }`}
            >
              Demo Payment History
            </button>
          </div>

          {activeTab === 'bookings' && (
            <div className="flex flex-wrap gap-2">
              {['All', ...STATUS_OPTIONS].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    statusFilter === status
                      ? 'bg-[#235D47] text-[#FAF7F0] border-[#235D47]'
                      : 'bg-[#FAF7F0] text-[#14261E] border-[#235D47]/20 hover:border-[#235D47]'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Bookings Table / Cards */}
        {activeTab === 'bookings' ? (
          <div className="bg-[#FAF7F0] rounded-3xl border border-[#235D47]/15 soft-shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#ECE5D8]/70 text-[11px] uppercase tracking-[0.16em] text-[#4A5D54] border-b border-[#235D47]/15">
                    <th className="py-3.5 px-5">Booking ID</th>
                    <th className="py-3.5 px-5">Guest</th>
                    <th className="py-3.5 px-5">Services</th>
                    <th className="py-3.5 px-5">Date & Slot</th>
                    <th className="py-3.5 px-5">Stylist</th>
                    <th className="py-3.5 px-5">Status</th>
                    <th className="py-3.5 px-5">Update Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#235D47]/10 text-sm">
                  {filteredBookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-[#F6F2EA]/70">
                      <td className="py-4 px-5 font-mono text-xs font-semibold text-[#0D261C]">
                        {booking.id}
                        {booking.isTodayDemo && (
                          <span className="block mt-1 text-[10px] font-sans uppercase tracking-wider text-[#235D47]">
                            Today
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-5">
                        <p className="font-semibold text-[#0D261C]">{booking.customerName}</p>
                        <p className="text-xs text-[#4A5D54]">{booking.phone}</p>
                      </td>
                      <td className="py-4 px-5 max-w-xs">
                        <p className="text-[#14261E] font-medium">
                          {booking.services.join(', ')}
                        </p>
                        {booking.notes && (
                          <p className="text-xs text-[#4A5D54] mt-0.5 italic">
                            &ldquo;{booking.notes}&rdquo;
                          </p>
                        )}
                      </td>
                      <td className="py-4 px-5 whitespace-nowrap">
                        <p className="font-medium text-[#0D261C]">{booking.date}</p>
                        <p className="text-xs text-[#4A5D54]">{booking.timeSlot}</p>
                      </td>
                      <td className="py-4 px-5 text-xs text-[#4A5D54]">
                        {booking.stylist}
                      </td>
                      <td className="py-4 px-5">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${
                            STATUS_BADGE[booking.status] || STATUS_BADGE.Pending
                          }`}
                        >
                          {booking.status}
                        </span>
                      </td>
                      <td className="py-4 px-5">
                        <select
                          aria-label={`Change status for ${booking.id}`}
                          value={booking.status}
                          onChange={(e) => updateBookingStatus(booking.id, e.target.value)}
                          className="px-3 py-1.5 rounded-xl bg-white border border-[#235D47]/25 text-xs font-semibold text-[#0D261C] focus:outline-none focus:border-[#235D47]"
                        >
                          {STATUS_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                  {filteredBookings.length === 0 && (
                    <tr>
                      <td colSpan={7} className="py-10 text-center text-sm text-[#4A5D54]">
                        No bookings match the &ldquo;{statusFilter}&rdquo; filter.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-[#FAF7F0] rounded-3xl border border-[#235D47]/15 soft-shadow overflow-hidden">
            <div className="px-6 py-4 bg-[#DFC27D]/20 border-b border-[#DFC27D]/40 text-xs text-[#14261E] font-medium">
              Demo Payment Ledger: Amounts shown below are simulated demo booking tokens / in-salon pay-at-desk records for demonstration purposes only.
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#ECE5D8]/70 text-[11px] uppercase tracking-[0.16em] text-[#4A5D54] border-b border-[#235D47]/15">
                    <th className="py-3.5 px-5">Ref ID</th>
                    <th className="py-3.5 px-5">Guest</th>
                    <th className="py-3.5 px-5">Method</th>
                    <th className="py-3.5 px-5">Demo Amount</th>
                    <th className="py-3.5 px-5">Payment State</th>
                    <th className="py-3.5 px-5">Booking Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#235D47]/10 text-sm">
                  {bookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-[#F6F2EA]/70">
                      <td className="py-4 px-5 font-mono text-xs text-[#0D261C]">
                        PAY-{booking.id}
                      </td>
                      <td className="py-4 px-5 font-medium text-[#0D261C]">
                        {booking.customerName}
                      </td>
                      <td className="py-4 px-5 text-xs text-[#4A5D54]">
                        {booking.paymentMethod}
                      </td>
                      <td className="py-4 px-5 font-semibold text-[#0D261C]">
                        {booking.demoAdvanceAmount > 0
                          ? `₹${booking.demoAdvanceAmount} (Demo)`
                          : 'Pay at Salon'}
                      </td>
                      <td className="py-4 px-5 text-xs font-medium text-[#235D47]">
                        {booking.paymentState}
                      </td>
                      <td className="py-4 px-5">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${
                            STATUS_BADGE[booking.status] || STATUS_BADGE.Pending
                          }`}
                        >
                          {booking.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

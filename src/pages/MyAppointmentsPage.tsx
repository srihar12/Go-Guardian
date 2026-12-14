import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  Search,
  AlertCircle,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Sparkles,
  RefreshCw,
} from 'lucide-react';
import { formatINR } from '../utils/helpers';

const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'https://parlour-backend-a2c7.onrender.com';

export function MyAppointmentsPage() {
  const [lookupInput, setLookupInput] = useState(() => {
    return localStorage.getItem('aurora_last_client_lookup') || '';
  });
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');

  const fetchAppointments = async (queryValue: string, silent = false) => {
    const q = queryValue.trim();
    if (!q) {
      if (!silent) {
        setError('Please enter your phone number, email address, or booking ID.');
      }
      return;
    }

    if (!silent) {
      setError('');
      setLoading(true);
    }

    try {
      const res = await fetch(
        `${API_BASE_URL}/api/appointments/my?q=${encodeURIComponent(q)}&_t=${Date.now()}`,
        { cache: 'no-store' }
      );
      const data = await res.json();

      let list: any[] = Array.isArray(data) ? data : [];

      // Fallback filter against /api/appointments if formatting differed (e.g. +91 vs 10 digits)
      if (res.ok && list.length === 0) {
        const allRes = await fetch(`${API_BASE_URL}/api/appointments?_t=${Date.now()}`, {
          cache: 'no-store',
        });
        if (allRes.ok) {
          const allData = await allRes.json();
          if (Array.isArray(allData)) {
            const lowerQ = q.toLowerCase();
            const digitsQ = q.replace(/\D/g, '');
            list = allData.filter((item) => {
              const itemEmail = (item.customerEmail || item.email || '').toLowerCase();
              const itemPhone = String(item.customerPhone || item.phone || '');
              const itemPhoneDigits = itemPhone.replace(/\D/g, '');
              const itemId = String(item.bookingId || item._id || '').toLowerCase();

              return (
                itemEmail === lowerQ ||
                itemPhone.toLowerCase().includes(lowerQ) ||
                (digitsQ.length >= 6 && itemPhoneDigits.endsWith(digitsQ.slice(-10))) ||
                itemId.includes(lowerQ)
              );
            });
          }
        }
      }

      if (!res.ok) {
        if (!silent) {
          setError(data.message || 'Could not retrieve appointments.');
          setAppointments([]);
        }
      } else {
        setAppointments(list);
        localStorage.setItem('aurora_last_client_lookup', q);
      }
      setSearched(true);
    } catch {
      if (!silent) {
        setError('Unable to reach the studio server. Please ensure the backend is running.');
      }
    } finally {
      if (!silent) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    const saved = lookupInput.trim();
    if (!saved) return;

    fetchAppointments(saved);

    // Poll every 8 seconds so admin reschedules appear live
    const interval = setInterval(() => {
      if (lookupInput.trim()) {
        fetchAppointments(lookupInput.trim(), true);
      }
    }, 8000);

    // Refresh immediately when user switches back to this browser tab
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && lookupInput.trim()) {
        fetchAppointments(lookupInput.trim(), true);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lookupInput]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchAppointments(lookupInput);
  };

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#8C4A56]">
            Guest Booking Tracker
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#2A211C] text-balance">
            My Appointments
          </h1>
          <p className="mt-3 text-base text-[#5D4E44] leading-relaxed">
            Enter the phone number or email address used during booking to view your live
            appointment schedule, payment status, and any studio time updates.
          </p>
        </div>

        {/* Lookup Search Bar */}
        <form
          onSubmit={handleSearch}
          className="mt-8 bg-white p-4 sm:p-5 rounded-xl border border-[#E6DDD3] flex flex-col sm:flex-row gap-3"
        >
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#7A6A5E] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="text"
              value={lookupInput}
              onChange={(e) => setLookupInput(e.target.value)}
              placeholder="Enter your phone number or email address..."
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-[#D9CEC1] bg-[#FAF7F2] text-[#2A211C] focus:outline-none focus:ring-2 focus:ring-[#8C4A56] focus:bg-white"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-[#8C4A56] hover:bg-[#753B46] text-white text-sm font-semibold transition-colors disabled:opacity-60 whitespace-nowrap cursor-pointer"
          >
            <span>{loading ? 'Checking...' : 'Find My Bookings'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {error && (
          <div className="mt-4 p-4 rounded-xl bg-[#FCF0F1] border border-[#EBCBD0] text-sm text-[#9E3B42]">
            {error}
          </div>
        )}

        {/* Results */}
        {searched && !loading && appointments.length === 0 && !error && (
          <div className="mt-8 bg-white rounded-xl border border-[#E6DDD3] p-10 text-center">
            <p className="font-display text-2xl font-semibold text-[#2A211C]">
              No appointments found
            </p>
            <p className="mt-2 text-sm text-[#5D4E44]">
              We couldn’t find any bookings matching "{lookupInput}". Double-check your phone
              number or email, or book a new session.
            </p>
            <Link
              to="/book"
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#8C4A56] text-white text-xs font-semibold hover:bg-[#753B46] transition-colors"
            >
              <span>Book New Appointment</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {appointments.length > 0 && (
          <div className="mt-8 space-y-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-[#2A211C]">
                Found {appointments.length}{' '}
                {appointments.length === 1 ? 'Appointment' : 'Appointments'}
              </p>
              <button
                type="button"
                onClick={() => fetchAppointments(lookupInput)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C4A56] hover:text-[#753B46] cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Refresh Status</span>
              </button>
            </div>

            {appointments.map((apt) => {
              const status = apt.status || apt.bookingStatus || 'Confirmed';
              const isCancelled = status === 'Cancelled';
              const isCompleted = status === 'Completed';
              const total = Number(apt.totalAmount || apt.price || 0);
              const advance = Number(apt.advancePaid || 0);
              const balance = Math.max(0, total - advance);

              const hasPreviousDiff =
                (apt.previousDate && apt.previousDate !== apt.date) ||
                (apt.previousTimeSlot && apt.previousTimeSlot !== apt.timeSlot);

              const isRescheduled =
                Boolean(apt.rescheduledByAdmin) ||
                status === 'Rescheduled' ||
                Boolean(hasPreviousDiff);

              return (
                <div
                  key={apt._id}
                  className="bg-white rounded-xl border border-[#E6DDD3] p-6 space-y-4 shadow-2xs"
                >
                  {/* Studio Reschedule Alert Banner */}
                  {isRescheduled && !isCancelled && (
                    <div className="p-3.5 rounded-lg bg-[#FDF6EB] border border-[#EED9B8] flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-[#8C5A18] shrink-0 mt-0.5" />
                      <div className="text-xs text-[#6B4411] space-y-1">
                        <p className="font-semibold text-sm text-[#5A370A]">
                          Schedule Updated by Aurora Atelier
                        </p>
                        <p>
                          Your appointment was moved
                          {apt.previousDate || apt.previousTimeSlot ? (
                            <>
                              {' '}
                              from{' '}
                              <span className="line-through font-medium">
                                {apt.previousDate || apt.date} (
                                {apt.previousTimeSlot || apt.timeSlot})
                              </span>
                            </>
                          ) : null}{' '}
                          to{' '}
                          <span className="font-semibold text-[#216142]">
                            {apt.date} ({apt.timeSlot})
                          </span>
                          .
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#7A6A5E]">
                        <Sparkles className="w-3.5 h-3.5 text-[#8C4A56]" />
                        <span>
                          Booking Ref:{' '}
                          {apt.bookingId || String(apt._id).slice(-6).toUpperCase()}
                        </span>
                      </div>
                      <h2 className="mt-1 font-display text-2xl font-semibold text-[#2A211C]">
                        {apt.serviceName || apt.service || 'Signature Salon Ritual'}
                      </h2>
                      <p className="text-xs text-[#5D4E44] mt-0.5">
                        Guest: <span className="font-medium">{apt.customerName}</span> ·{' '}
                        {apt.customerPhone || apt.phone}
                      </p>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold w-fit ${
                        isCancelled
                          ? 'bg-[#FCF0F1] text-[#9E3B42] border border-[#EBCBD0]'
                          : isCompleted
                          ? 'bg-[#EFF7F2] text-[#216142] border border-[#CBE3D4]'
                          : isRescheduled
                          ? 'bg-[#FDF6EB] text-[#8C5A18] border border-[#EED9B8]'
                          : 'bg-[#FAF7F4] text-[#8C4A56] border border-[#E6DDD3]'
                      }`}
                    >
                      {isCancelled ? (
                        <XCircle className="w-3.5 h-3.5" />
                      ) : (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      )}
                      <span>{isRescheduled && status === 'Confirmed' ? 'Rescheduled' : status}</span>
                    </span>
                  </div>

                  {/* Date, Time & Payment Breakdown */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-[#F2ECE4] text-sm">
                    <div className="p-3 rounded-lg bg-[#FAF7F2]">
                      <p className="text-xs text-[#7A6A5E] flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#8C4A56]" />
                        <span>Appointment Date</span>
                      </p>
                      <p className="mt-1 font-semibold text-[#2A211C]">{apt.date}</p>
                    </div>

                    <div className="p-3 rounded-lg bg-[#FAF7F2]">
                      <p className="text-xs text-[#7A6A5E] flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#8C4A56]" />
                        <span>Time Slot</span>
                      </p>
                      <p className="mt-1 font-semibold text-[#2A211C]">{apt.timeSlot}</p>
                    </div>

                    <div className="p-3 rounded-lg bg-[#FAF7F2]">
                      <p className="text-xs text-[#7A6A5E]">Payment Summary</p>
                      <p className="mt-1 font-semibold text-[#2A211C]">
                        Advance Paid: {formatINR(advance)}
                      </p>
                      {total > 0 && (
                        <p className="text-xs text-[#5D4E44]">
                          Studio Balance: {formatINR(balance)}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
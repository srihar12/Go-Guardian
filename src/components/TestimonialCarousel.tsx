import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Star,
  PenSquare,
  CheckCircle2,
  X,
} from 'lucide-react';
import { IMAGES, TESTIMONIALS } from '../data/salonData';
import { useBooking } from '../context/BookingContext';
import { MediaImage } from './MediaImage';

const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'https://parlour-backend-a2c7.onrender.com';

interface TestimonialSlide {
  id: string;
  customerName: string;
  city: string;
  serviceReceived: string;
  rating: number;
  quote: string;
  avatar: string;
}

export function TestimonialCarousel() {
  const { liveServices } = useBooking();
  const [slides, setSlides] = useState<TestimonialSlide[]>(TESTIMONIALS);
  const [activeIndex, setActiveIndex] = useState(0);

  // Customer review submission form state
  const [showForm, setShowForm] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [city, setCity] = useState('Chennai');
  const [serviceName, setServiceName] = useState('');
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadApprovedReviews() {
      try {
        const res = await fetch(
          `${API_BASE_URL}/api/content/reviews?approvedOnly=true&_t=${Date.now()}`,
          { cache: 'no-store' }
        );
        if (!res.ok) return;
        const data = await res.json();
        if (!Array.isArray(data) || !isMounted) return;

        const liveApproved: TestimonialSlide[] = data
          .filter(
            (r) =>
              (r.status === 'Approved' && r.featuredOnSite !== false) ||
              (r.isApproved === true && !r.status)
          )
          .map((r, idx) => ({
            id: String(r._id || r.id || `live-rev-${idx}`),
            customerName: r.customerName || 'Verified Guest',
            city: r.city || 'Chennai',
            serviceReceived: r.serviceName || r.serviceReceived || 'Signature Salon Ritual',
            rating: Math.min(5, Math.max(1, Number(r.rating) || 5)),
            quote: r.description || r.comment || r.quote || '',
            avatar: r.avatar || IMAGES.stylistPortrait,
          }))
          .filter((item) => item.quote.trim().length > 0);

        if (liveApproved.length > 0) {
          const seenQuotes = new Set(
            liveApproved.map((item) => item.quote.trim().toLowerCase())
          );
          const remainingDefaults = TESTIMONIALS.filter(
            (def) => !seenQuotes.has(def.quote.trim().toLowerCase())
          );
          setSlides([...liveApproved, ...remainingDefaults]);
          setActiveIndex(0);
        } else {
          setSlides(TESTIMONIALS);
        }
      } catch (err) {
        console.warn('Could not load live reviews, keeping defaults:', err);
      }
    }

    loadApprovedReviews();

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        loadApprovedReviews();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      isMounted = false;
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const safeIndex = activeIndex >= slides.length ? 0 : activeIndex;
  const current = slides[safeIndex] || TESTIMONIALS[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !feedback.trim()) {
      setSubmitError('Please enter your name and your review.');
      return;
    }

    setSubmitError('');
    setSubmitting(true);
    try {
      const selectedService =
        serviceName.trim() ||
        (liveServices[0]?.name ? liveServices[0].name : 'Signature Salon Ritual');

      const res = await fetch(`${API_BASE_URL}/api/content/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: customerName.trim(),
          city: city.trim() || 'Chennai',
          serviceName: selectedService,
          rating,
          description: feedback.trim(),
          comment: feedback.trim(),
          date: new Date().toISOString().split('T')[0],
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(data.message || 'Could not submit your review.');
        return;
      }

      setSubmitSuccess(true);
      setCustomerName('');
      setFeedback('');
      setRating(5);
      setShowForm(false);
    } catch {
      setSubmitError('Unable to reach the studio server. Please try again shortly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-[#F2ECE4]/70 border-y border-[#E6DDD3]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#8C4A56]">
              Client Reflections
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#2A211C] text-balance">
              Words from Our Regular Guests
            </h2>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setShowForm((prev) => !prev);
                setSubmitSuccess(false);
                setSubmitError('');
              }}
              className="inline-flex items-center gap-2 px-4 h-11 rounded-lg bg-[#8C4A56] hover:bg-[#753B46] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              {showForm ? (
                <>
                  <X className="w-4 h-4" />
                  <span>Close Form</span>
                </>
              ) : (
                <>
                  <PenSquare className="w-4 h-4" />
                  <span>Write a Review</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-lg border border-[#D9CEC1] bg-white text-[#2A211C] hover:bg-[#FAF7F2] transition-colors inline-flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C4A56]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-lg border border-[#D9CEC1] bg-white text-[#2A211C] hover:bg-[#FAF7F2] transition-colors inline-flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C4A56]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Submission Confirmation Banner */}
        {submitSuccess && (
          <div className="mb-8 p-4 rounded-xl bg-[#EFF7F2] border border-[#CBE3D4] flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#216142] shrink-0 mt-0.5" />
            <div className="text-sm text-[#1E4F37]">
              <p className="font-semibold">Thank you for sharing your feedback!</p>
              <p className="text-xs mt-0.5">
                Your review has been sent to Aurora Atelier and will appear on our website once
                verified and approved by our studio team.
              </p>
            </div>
          </div>
        )}

        {/* Customer Review Submission Form */}
        {showForm && (
          <form
            onSubmit={handleReviewSubmit}
            className="mb-8 bg-white rounded-xl border border-[#E6DDD3] p-6 sm:p-8 space-y-5 shadow-2xs"
          >
            <div className="border-b border-[#F2ECE4] pb-3">
              <h3 className="font-display text-2xl font-semibold text-[#2A211C]">
                Share Your Studio Experience
              </h3>
              <p className="text-xs text-[#5D4E44] mt-1">
                All guest reviews are moderated by our studio team before being published.
              </p>
            </div>

            {submitError && (
              <div className="p-3 rounded-lg bg-[#FCF0F1] border border-[#EBCBD0] text-xs text-[#9E3B42]">
                {submitError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#2A211C] mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g., Ananya Rao"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D9CEC1] bg-[#FAF7F2] text-[#2A211C] focus:outline-none focus:ring-2 focus:ring-[#8C4A56] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2A211C] mb-1.5">
                  Ritual / Service Received
                </label>
                <select
                  value={serviceName}
                  onChange={(e) => setServiceName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D9CEC1] bg-[#FAF7F2] text-[#2A211C] focus:outline-none focus:ring-2 focus:ring-[#8C4A56] focus:bg-white"
                >
                  <option value="">Select a ritual...</option>
                  {liveServices.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                  <option value="Signature Salon Ritual">Signature Salon Ritual</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2A211C] mb-1.5">
                  City / Neighbourhood
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g., Chennai"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D9CEC1] bg-[#FAF7F2] text-[#2A211C] focus:outline-none focus:ring-2 focus:ring-[#8C4A56] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2A211C] mb-1.5">
                Your Rating *
              </label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((starValue) => (
                  <button
                    key={starValue}
                    type="button"
                    onClick={() => setRating(starValue)}
                    aria-label={`Rate ${starValue} out of 5 stars`}
                    className="p-1.5 rounded-lg hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        starValue <= rating
                          ? 'fill-[#B07A4F] text-[#B07A4F]'
                          : 'text-[#D3C6B8]'
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 text-xs font-medium text-[#5D4E44]">
                  {rating} / 5 Stars
                </span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2A211C] mb-1.5">
                Your Review & Feedback *
              </label>
              <textarea
                rows={3}
                required
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Tell us about your stylist, ambience, and treatment results..."
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D9CEC1] bg-[#FAF7F2] text-[#2A211C] focus:outline-none focus:ring-2 focus:ring-[#8C4A56] focus:bg-white"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2.5 text-xs font-semibold text-[#5D4E44] bg-white border border-[#D9CEC1] rounded-lg hover:bg-[#FAF7F2] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2.5 text-xs font-semibold text-white bg-[#8C4A56] hover:bg-[#753B46] rounded-lg transition-colors disabled:opacity-60 cursor-pointer"
              >
                {submitting ? 'Submitting...' : 'Submit Review'}
              </button>
            </div>
          </form>
        )}

        {/* Approved Testimonials Carousel */}
        <div className="bg-white rounded-xl border border-[#E6DDD3] p-6 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border border-[#E6DDD3] shrink-0 bg-[#F2ECE4]">
              <MediaImage
                src={current.avatar}
                alt={current.customerName}
                fallbackLabel={current.customerName}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div
                className="flex items-center gap-1 text-[#B07A4F]"
                aria-label={`${current.rating} out of 5 stars`}
              >
                {Array.from({ length: current.rating }).map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-current" aria-hidden="true" />
                ))}
              </div>

              <blockquote className="mt-3 font-display text-2xl sm:text-[26px] text-[#2A211C] leading-snug">
                “{current.quote}”
              </blockquote>

              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <span className="font-semibold text-[#2A211C]">{current.customerName}</span>
                <span className="text-[#B8AAA0]" aria-hidden="true">·</span>
                <span className="text-[#5D4E44]">{current.city}</span>
                <span className="text-[#B8AAA0]" aria-hidden="true">·</span>
                <span className="text-[#8C4A56] font-medium">{current.serviceReceived}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {slides.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View testimonial from ${item.customerName}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === safeIndex
                  ? 'w-8 bg-[#8C4A56]'
                  : 'w-2 bg-[#D3C6B8] hover:bg-[#B8A796]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  Calendar,
  Clock,
  User,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  ArrowLeft,
  ArrowRight,
  Lock,
} from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  TIME_SLOTS,
} from '../data/salonData';
import { CategorySlug } from '../types/salon';
import { MAX_SLOT_CAPACITY, useBooking } from '../context/BookingContext';
import { formatINR, getNextAvailableDates } from '../utils/helpers';
import { MediaImage } from '../components/MediaImage';

const BOOKING_STEPS = [
  { num: 1, label: 'Service' },
  { num: 2, label: 'Date' },
  { num: 3, label: 'Time Slot' },
  { num: 4, label: 'Details' },
  { num: 5, label: 'Review' },
  { num: 6, label: 'Advance Pay' },
  { num: 7, label: 'Confirmed' },
];

export function BookingPage() {
  const {
    selectedService,
    selectedOffer,
    selectedDateISO,
    selectedDateLabel,
    selectedSlotId,
    selectedSlotLabel,
    customerDetails,
    latestConfirmation,
    liveServices,
    liveOffers,
    selectService,
    selectOffer,
    setDate,
    setSlot,
    setCustomerDetails,
    getSlotCount,
    completeBooking,
    resetBookingFlow,
    activeTotalPrice,
    activeAdvanceAmount,
    activeRemainingBalance,
  } = useBooking();

  const [currentStep, setCurrentStep] = useState<number>(() =>
    latestConfirmation ? 7 : selectedService ? 2 : 1
  );
  const [serviceTab, setServiceTab] = useState<CategorySlug>(
    selectedService?.categorySlug ?? 'hair-care'
  );
  const [formErrors, setFormErrors] = useState<{
    fullName?: string;
    mobile?: string;
    email?: string;
  }>({});
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const availableDates = useMemo(() => getNextAvailableDates(14), []);

  const filteredServices = useMemo(
    () => liveServices.filter((s) => s.categorySlug === serviceTab),
    [liveServices, serviceTab]
  );

  const validateCustomerDetails = (): boolean => {
    const errors: { fullName?: string; mobile?: string; email?: string } = {};
    if (!customerDetails.fullName.trim() || customerDetails.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = customerDetails.mobile.replace(/\D/g, '');
    if (cleanPhone.length < 10 || cleanPhone.length > 12) {
      errors.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(customerDetails.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNextFromStep = () => {
    if (currentStep === 1 && selectedService) {
      setCurrentStep(2);
    } else if (currentStep === 2 && selectedDateISO) {
      setCurrentStep(3);
    } else if (currentStep === 3 && selectedSlotId) {
      setCurrentStep(4);
    } else if (currentStep === 4) {
      if (validateCustomerDetails()) {
        setCurrentStep(5);
      }
    } else if (currentStep === 5) {
      setCurrentStep(6);
    }
  };

  const handleRazorpayCheckout = async () => {
    if (isProcessingPayment) return;
    setIsProcessingPayment(true);
    try {
      const confirmed = await completeBooking('Razorpay');
      if (confirmed) {
        setCurrentStep(7);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } finally {
      setIsProcessingPayment(false);
    }
  };

  const handleStartNewBooking = () => {
    resetBookingFlow();
    setCurrentStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-[#8C4A56]">
            Studio Reservations
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-5xl font-semibold text-[#2A211C] text-balance">
            Book Your Appointment
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#5D4E44]">
            Each half-hour arrival window accommodates a maximum of 3 guests to preserve studio
            calm.
          </p>
        </div>

        {/* 7-Step Progress Stepper */}
        <nav
          aria-label="Booking progress"
          className="mt-8 bg-white rounded-xl border border-[#E6DDD3] p-4 overflow-x-auto"
        >
          <ol className="flex items-center justify-between min-w-[640px] gap-2">
            {BOOKING_STEPS.map((step) => {
              const isCompleted = currentStep > step.num;
              const isActive = currentStep === step.num;
              const canJump = currentStep !== 7 && step.num < currentStep;

              return (
                <li key={step.num} className="flex items-center gap-2 flex-1 last:flex-initial">
                  <button
                    type="button"
                    disabled={!canJump}
                    onClick={() => canJump && setCurrentStep(step.num)}
                    className={`flex items-center gap-2 text-left transition-colors ${
                      canJump ? 'cursor-pointer' : 'cursor-default'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full text-xs font-semibold inline-flex items-center justify-center shrink-0 tabular-nums transition-colors ${
                        isCompleted
                          ? 'bg-[#245A41] text-white'
                          : isActive
                          ? 'bg-[#8C4A56] text-white'
                          : 'bg-[#F2ECE4] text-[#7A6A5E]'
                      }`}
                    >
                      {isCompleted ? <Check className="w-3.5 h-3.5" /> : step.num}
                    </span>
                    <span
                      className={`text-xs font-semibold whitespace-nowrap ${
                        isActive
                          ? 'text-[#2A211C]'
                          : isCompleted
                          ? 'text-[#245A41]'
                          : 'text-[#8E7E72]'
                      }`}
                    >
                      {step.label}
                    </span>
                  </button>
                  {step.num < 7 && (
                    <div className="flex-1 h-px bg-[#E6DDD3] mx-1" aria-hidden="true" />
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Main Split Layout */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Interactive Flow Area */}
          <div className={currentStep === 7 ? 'lg:col-span-12' : 'lg:col-span-8'}>
            {/* STEP 1: SELECT SERVICE */}
            {currentStep === 1 && (
              <div className="bg-white rounded-xl border border-[#E6DDD3] p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2A211C]">
                    Step 1: Choose Your Service or Package
                  </h2>
                  <p className="mt-1 text-sm text-[#5D4E44]">
                    Select a treatment from our departments or apply a seasonal package below.
                  </p>
                </div>

                {/* Seasonal Offers Quick Strip */}
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-[#8C4A56]">
                    Seasonal Offers (Special Pricing)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {liveOffers.map((offer) => {
                      const isSelected = selectedOffer?.id === offer.id;
                      return (
                        <button
                          key={offer.id}
                          type="button"
                          onClick={() => selectOffer(offer)}
                          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'border-[#8C4A56] bg-[#F7E8EA]/50 ring-1 ring-[#8C4A56]'
                              : 'border-[#E6DDD3] bg-[#FAF7F2] hover:border-[#CBBBAE]'
                          }`}
                        >
                          <span className="text-[11px] font-semibold text-[#8C4A56]">
                            {offer.offerType}
                          </span>
                          <p className="mt-1 font-display text-lg font-semibold text-[#2A211C]">
                            {offer.title}
                          </p>
                          <div className="mt-2 flex items-baseline gap-2 tabular-nums">
                            <span className="text-sm font-semibold text-[#2A211C]">
                              {formatINR(offer.discountedPrice)}
                            </span>
                            <span className="text-xs text-[#8E7E72] line-through">
                              {formatINR(offer.originalPrice)}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Category Tabs */}
                <div className="pt-2 border-t border-[#F2ECE4]">
                  <div className="flex flex-wrap gap-1.5 p-1 bg-[#F2ECE4] rounded-lg">
                    {SERVICE_CATEGORIES.map((cat) => (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => setServiceTab(cat.slug)}
                        className={`px-3 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          serviceTab === cat.slug
                            ? 'bg-white text-[#2A211C] shadow-sm'
                            : 'text-[#5D4E44] hover:text-[#2A211C]'
                        }`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {filteredServices.map((service) => {
                      const isSelected = selectedService?.id === service.id && !selectedOffer;
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => selectService(service, null)}
                          className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                            isSelected
                              ? 'border-[#8C4A56] bg-[#F7E8EA]/50 ring-1 ring-[#8C4A56]'
                              : 'border-[#E6DDD3] bg-white hover:border-[#CBBBAE]'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 text-xs text-[#7A6A5E] tabular-nums">
                              <span>{service.durationLabel}</span>
                              <span className="font-semibold text-[#2A211C]">
                                {formatINR(service.price)}
                              </span>
                            </div>
                            <p className="mt-1.5 font-display text-xl font-semibold text-[#2A211C]">
                              {service.name}
                            </p>
                            <p className="mt-1 text-xs text-[#5D4E44] line-clamp-2">
                              {service.shortDescription}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F2ECE4] flex justify-end">
                  <button
                    type="button"
                    disabled={!selectedService}
                    onClick={handleNextFromStep}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#8C4A56] hover:bg-[#753B46] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <span>Continue to Date</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: SELECT DATE */}
            {currentStep === 2 && (
              <div className="bg-white rounded-xl border border-[#E6DDD3] p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2A211C]">
                    Step 2: Select Appointment Date
                  </h2>
                  <p className="mt-1 text-sm text-[#5D4E44]">
                    We welcome guests Tuesday through Sunday. Mondays are closed for deep studio
                    reset.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5">
                  {availableDates.map((d) => {
                    const isSelected = selectedDateISO === d.iso;
                    return (
                      <button
                        key={d.iso}
                        type="button"
                        disabled={d.isMonday}
                        onClick={() => setDate(d.iso, d.fullLabel)}
                        className={`p-3 rounded-xl border text-center transition-all tabular-nums ${
                          d.isMonday
                            ? 'bg-[#F5F2EE] border-[#EAE3DA] text-[#B0A397] cursor-not-allowed'
                            : isSelected
                            ? 'bg-[#8C4A56] border-[#8C4A56] text-white cursor-pointer shadow-sm'
                            : 'bg-white border-[#E6DDD3] text-[#2A211C] hover:border-[#8C4A56] cursor-pointer'
                        }`}
                      >
                        <span className="block text-[11px] font-medium opacity-80">
                          {d.dayShort}
                        </span>
                        <span className="block text-xl font-semibold mt-0.5">{d.dateNum}</span>
                        <span className="block text-[11px] opacity-80">
                          {d.isMonday ? 'Closed' : d.monthShort}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-[#F2ECE4] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#D9CEC1] text-sm font-medium text-[#5D4E44] hover:bg-[#FAF7F2] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Change Service</span>
                  </button>
                  <button
                    type="button"
                    disabled={!selectedDateISO}
                    onClick={handleNextFromStep}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#8C4A56] hover:bg-[#753B46] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <span>Select Time Slot</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: SELECT TIME SLOT (CAPACITY 0/3 - 3/3) */}
            {currentStep === 3 && (
              <div className="bg-white rounded-xl border border-[#E6DDD3] p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2A211C]">
                      Step 3: Choose an Available Time Slot
                    </h2>
                    <p className="mt-1 text-sm text-[#5D4E44]">
                      Showing live capacity for{' '}
                      <strong className="text-[#2A211C]">{selectedDateLabel}</strong> (max 3
                      bookings per slot).
                    </p>
                  </div>
                </div>

                {(['Morning', 'Afternoon', 'Evening'] as const).map((period) => {
                  const slotsInPeriod = TIME_SLOTS.filter((s) => s.period === period);
                  return (
                    <div key={period} className="space-y-3">
                      <h3 className="text-xs font-semibold tracking-wider text-[#7A6A5E]">
                        {period} Sessions
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {slotsInPeriod.map((slot) => {
                          const bookedCount = getSlotCount(selectedDateISO, slot.id);
                          const isFull = bookedCount >= MAX_SLOT_CAPACITY;
                          const isSelected = selectedSlotId === slot.id && !isFull;

                          return (
                            <button
                              key={slot.id}
                              type="button"
                              disabled={isFull}
                              aria-disabled={isFull}
                              onClick={() => setSlot(slot.id, slot.label)}
                              className={`p-4 rounded-xl border text-left transition-all flex items-center justify-between gap-3 ${
                                isFull
                                  ? 'bg-[#F3EFEA] border-[#E5DDD2] text-[#9E9084] cursor-not-allowed opacity-75'
                                  : isSelected
                                  ? 'bg-[#8C4A56] border-[#8C4A56] text-white cursor-pointer shadow-sm'
                                  : 'bg-white border-[#E6DDD3] text-[#2A211C] hover:border-[#8C4A56] cursor-pointer'
                              }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <Clock
                                  className={`w-4 h-4 shrink-0 ${
                                    isFull
                                      ? 'text-[#A99B8E]'
                                      : isSelected
                                      ? 'text-white'
                                      : 'text-[#8C4A56]'
                                  }`}
                                  aria-hidden="true"
                                />
                                <span className="text-sm font-semibold tabular-nums">
                                  {slot.label}
                                </span>
                              </div>

                              <div className="text-right tabular-nums">
                                <span
                                  className={`text-xs font-semibold block ${
                                    isFull
                                      ? 'text-[#8E4A4A]'
                                      : isSelected
                                      ? 'text-white'
                                      : 'text-[#245A41]'
                                  }`}
                                >
                                  {bookedCount}/{MAX_SLOT_CAPACITY}{' '}
                                  {isFull ? 'Fully Booked' : 'Available'}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}

                {!selectedSlotId && (
                  <p className="text-xs text-[#7A6A5E]">
                    Select any available slot above to continue. Greyed-out 3/3 slots are at full
                    capacity.
                  </p>
                )}

                <div className="pt-4 border-t border-[#F2ECE4] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#D9CEC1] text-sm font-medium text-[#5D4E44] hover:bg-[#FAF7F2] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Change Date</span>
                  </button>
                  <button
                    type="button"
                    disabled={!selectedSlotId}
                    onClick={handleNextFromStep}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#8C4A56] hover:bg-[#753B46] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span>Enter Guest Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: CUSTOMER DETAILS */}
            {currentStep === 4 && (
              <div className="bg-white rounded-xl border border-[#E6DDD3] p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2A211C]">
                    Step 4: Your Contact Details
                  </h2>
                  <p className="mt-1 text-sm text-[#5D4E44]">
                    Used for your booking confirmation and arrival reminder.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="cust-name"
                      className="block text-xs font-semibold text-[#2A211C] mb-1.5"
                    >
                      Full Name <span className="text-[#8C4A56]">*</span>
                    </label>
                    <input
                      id="cust-name"
                      type="text"
                      value={customerDetails.fullName}
                      onChange={(e) => {
                        setCustomerDetails({ ...customerDetails, fullName: e.target.value });
                        if (formErrors.fullName)
                          setFormErrors({ ...formErrors, fullName: undefined });
                      }}
                      placeholder="e.g., Meera Krishnan"
                      className="w-full px-4 py-3 text-sm rounded-lg border border-[#D9CEC1] bg-white text-[#2A211C] focus:outline-none focus:ring-2 focus:ring-[#8C4A56]"
                    />
                    {formErrors.fullName && (
                      <p className="mt-1.5 text-xs text-[#A32D2D] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{formErrors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="cust-mobile"
                      className="block text-xs font-semibold text-[#2A211C] mb-1.5"
                    >
                      Mobile Number <span className="text-[#8C4A56]">*</span>
                    </label>
                    <input
                      id="cust-mobile"
                      type="tel"
                      value={customerDetails.mobile}
                      onChange={(e) => {
                        setCustomerDetails({ ...customerDetails, mobile: e.target.value });
                        if (formErrors.mobile) setFormErrors({ ...formErrors, mobile: undefined });
                      }}
                      placeholder="10-digit mobile number"
                      className="w-full px-4 py-3 text-sm rounded-lg border border-[#D9CEC1] bg-white text-[#2A211C] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#8C4A56]"
                    />
                    {formErrors.mobile && (
                      <p className="mt-1.5 text-xs text-[#A32D2D] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{formErrors.mobile}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="cust-email"
                      className="block text-xs font-semibold text-[#2A211C] mb-1.5"
                    >
                      Email Address <span className="text-[#8C4A56]">*</span>
                    </label>
                    <input
                      id="cust-email"
                      type="email"
                      value={customerDetails.email}
                      onChange={(e) => {
                        setCustomerDetails({ ...customerDetails, email: e.target.value });
                        if (formErrors.email) setFormErrors({ ...formErrors, email: undefined });
                      }}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 text-sm rounded-lg border border-[#D9CEC1] bg-white text-[#2A211C] focus:outline-none focus:ring-2 focus:ring-[#8C4A56]"
                    />
                    {formErrors.email && (
                      <p className="mt-1.5 text-xs text-[#A32D2D] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{formErrors.email}</span>
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="cust-notes"
                      className="block text-xs font-semibold text-[#2A211C] mb-1.5"
                    >
                      Preferences or Skin / Hair Notes (Optional)
                    </label>
                    <textarea
                      id="cust-notes"
                      rows={3}
                      value={customerDetails.notes}
                      onChange={(e) =>
                        setCustomerDetails({ ...customerDetails, notes: e.target.value })
                      }
                      placeholder="Allergies, preferred stylist, or bridal occasion notes..."
                      className="w-full px-4 py-3 text-sm rounded-lg border border-[#D9CEC1] bg-white text-[#2A211C] focus:outline-none focus:ring-2 focus:ring-[#8C4A56]"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F2ECE4] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(3)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#D9CEC1] text-sm font-medium text-[#5D4E44] hover:bg-[#FAF7F2] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Change Slot</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNextFromStep}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#8C4A56] hover:bg-[#753B46] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Review Booking</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 5: REVIEW BOOKING */}
            {currentStep === 5 && selectedService && (
              <div className="bg-white rounded-xl border border-[#E6DDD3] p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2A211C]">
                    Step 5: Review Your Reservation
                  </h2>
                  <p className="mt-1 text-sm text-[#5D4E44]">
                    Please verify your treatment, arrival window, and advance breakdown before
                    proceeding.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 bg-[#FAF7F2] rounded-xl border border-[#E6DDD3] p-5">
                  <div>
                    <p className="text-xs font-semibold text-[#7A6A5E]">Selected Treatment</p>
                    <p className="mt-1 font-display text-xl font-semibold text-[#2A211C]">
                      {selectedService.name}
                    </p>
                    {selectedOffer && (
                      <p className="text-xs font-medium text-[#8C4A56] mt-0.5">
                        Offer Applied: {selectedOffer.title}
                      </p>
                    )}
                    <p className="text-xs text-[#5D4E44] mt-1 tabular-nums">
                      Duration: {selectedService.durationLabel}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#7A6A5E]">Date & Time Slot</p>
                    <p className="mt-1 text-sm font-semibold text-[#2A211C]">{selectedDateLabel}</p>
                    <p className="text-sm font-semibold text-[#8C4A56] mt-0.5 tabular-nums">
                      {selectedSlotLabel}
                    </p>
                  </div>

                  <div className="sm:col-span-2 pt-4 border-t border-[#E6DDD3]">
                    <p className="text-xs font-semibold text-[#7A6A5E]">Guest Information</p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#2A211C]">
                      <span className="font-medium">{customerDetails.fullName}</span>
                      <span className="tabular-nums text-[#5D4E44]">{customerDetails.mobile}</span>
                      <span className="text-[#5D4E44]">{customerDetails.email}</span>
                    </div>
                    {customerDetails.notes && (
                      <p className="mt-1.5 text-xs text-[#5D4E44]">Notes: {customerDetails.notes}</p>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F2ECE4] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(4)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#D9CEC1] text-sm font-medium text-[#5D4E44] hover:bg-[#FAF7F2] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Edit Details</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNextFromStep}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#8C4A56] hover:bg-[#753B46] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Proceed to Advance Payment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 6: ADVANCE PAYMENT VIA RAZORPAY */}
            {currentStep === 6 && selectedService && (
              <div className="bg-white rounded-xl border border-[#E6DDD3] p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2A211C]">
                    Step 6: Pay Advance Deposit
                  </h2>
                  <p className="mt-1 text-sm text-[#5D4E44]">
                    A 25% advance deposit locks your arrival slot. The remaining balance is payable
                    at the studio after your session.
                  </p>
                </div>

                <div className="bg-[#FAF7F2] rounded-xl border border-[#E6DDD3] p-5 space-y-3 text-sm">
                  <div className="flex items-center justify-between text-[#5D4E44]">
                    <span>Total Treatment Value</span>
                    <span className="font-semibold text-[#2A211C] tabular-nums">
                      {formatINR(activeTotalPrice)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[#8C4A56] font-semibold">
                    <span>Advance Deposit Due Now (25%)</span>
                    <span className="text-lg tabular-nums">
                      {formatINR(activeAdvanceAmount)}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-[#E6DDD3] flex items-center justify-between text-xs text-[#5D4E44]">
                    <span>Remaining Balance at Studio</span>
                    <span className="font-semibold text-[#2A211C] tabular-nums">
                      {formatINR(activeRemainingBalance)}
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E6DDD3] flex items-center gap-3 text-xs text-[#5D4E44]">
                  <Lock className="w-4 h-4 text-[#245A41] shrink-0" />
                  <span>
                    Secured by <strong>Razorpay</strong>. Supports UPI, Debit/Credit Cards,
                    NetBanking, and Wallets with instant payment verification.
                  </span>
                </div>

                <div className="pt-4 border-t border-[#F2ECE4] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={isProcessingPayment}
                    onClick={() => setCurrentStep(5)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#D9CEC1] text-sm font-medium text-[#5D4E44] hover:bg-[#FAF7F2] cursor-pointer disabled:opacity-50"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Review</span>
                  </button>
                  <button
                    type="button"
                    disabled={isProcessingPayment}
                    onClick={handleRazorpayCheckout}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#8C4A56] hover:bg-[#753B46] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>
                      {isProcessingPayment
                        ? 'Opening Razorpay...'
                        : `Pay ${formatINR(activeAdvanceAmount)} & Confirm`}
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 7: BOOKING CONFIRMED */}
            {currentStep === 7 && latestConfirmation && (
              <div className="bg-white rounded-xl border border-[#E6DDD3] p-6 sm:p-10 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#EFF7F2] border border-[#CBE3D4] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-[#245A41]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#245A41]">
                      Reservation Confirmed · Ref {latestConfirmation.referenceId}
                    </p>
                    <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#2A211C]">
                      We Look Forward to Welcoming You, {latestConfirmation.customer.fullName}
                    </h2>
                    <p className="mt-2 text-sm text-[#5D4E44]">
                      Your advance payment of{' '}
                      <strong>{formatINR(latestConfirmation.advancePaid)}</strong> has been
                      verified (Payment ID:{' '}
                      <span className="font-mono text-xs">{latestConfirmation.transactionId}</span>
                      ).
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#FAF7F2] rounded-xl border border-[#E6DDD3] p-5 text-sm">
                  <div>
                    <p className="text-xs text-[#7A6A5E]">Service</p>
                    <p className="mt-1 font-semibold text-[#2A211C]">
                      {latestConfirmation.serviceName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#7A6A5E]">Date & Arrival Slot</p>
                    <p className="mt-1 font-semibold text-[#2A211C]">
                      {latestConfirmation.dateLabel} · {latestConfirmation.slotLabel}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#7A6A5E]">Balance Due at Studio</p>
                    <p className="mt-1 font-semibold text-[#2A211C] tabular-nums">
                      {formatINR(latestConfirmation.remainingBalance)}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F2ECE4] flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to="/my-appointments"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#8C4A56] hover:bg-[#753B46] text-white text-sm font-semibold transition-colors"
                  >
                    <span>Track in My Appointments</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={handleStartNewBooking}
                    className="px-5 py-2.5 rounded-lg border border-[#D9CEC1] bg-white hover:bg-[#FAF7F2] text-sm font-semibold text-[#2A211C] cursor-pointer"
                  >
                    Book Another Ritual
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Sticky Booking Summary Sidebar (Steps 1-6) */}
          {currentStep < 7 && selectedService && (
            <aside className="lg:col-span-4 bg-white rounded-xl border border-[#E6DDD3] p-6 space-y-5 sticky top-24">
              <div className="aspect-[16/10] rounded-lg overflow-hidden bg-[#F2ECE4] border border-[#E6DDD3]">
                <MediaImage
                  src={selectedService.heroImage}
                  alt={selectedService.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <p className="text-xs font-semibold text-[#8C4A56]">Reservation Summary</p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#2A211C]">
                  {selectedService.name}
                </h3>
                {selectedOffer && (
                  <p className="text-xs font-medium text-[#245A41] mt-0.5">
                    Package: {selectedOffer.title}
                  </p>
                )}
              </div>

              <div className="space-y-2.5 pt-3 border-t border-[#F2ECE4] text-xs text-[#5D4E44]">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#8C4A56] shrink-0" />
                  <span>{selectedDateLabel || 'Select a date'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#8C4A56] shrink-0" />
                  <span>{selectedSlotLabel || 'Select a time slot'}</span>
                </div>
                {customerDetails.fullName && (
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-[#8C4A56] shrink-0" />
                    <span>{customerDetails.fullName}</span>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-[#F2ECE4] space-y-2 text-sm">
                <div className="flex justify-between text-[#5D4E44]">
                  <span>Total Fee</span>
                  <span className="font-semibold text-[#2A211C] tabular-nums">
                    {formatINR(activeTotalPrice)}
                  </span>
                </div>
                <div className="flex justify-between text-[#8C4A56] font-semibold">
                  <span>25% Advance Deposit</span>
                  <span className="tabular-nums">{formatINR(activeAdvanceAmount)}</span>
                </div>
                <div className="flex justify-between text-xs text-[#7A6A5E]">
                  <span>Payable at Studio</span>
                  <span className="tabular-nums">{formatINR(activeRemainingBalance)}</span>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#FAF7F2] border border-[#E6DDD3] flex items-start gap-2 text-xs text-[#5D4E44]">
                <MessageCircle className="w-4 h-4 text-[#8C4A56] shrink-0 mt-0.5" />
                <span>Need assistance? Call or WhatsApp our front desk at +91 44 2833 4910.</span>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { userApi } from '../api';
import { SALON_OFFERS, SALON_SERVICES, TIME_SLOTS } from '../data/salonData';
import {
  BookingCustomerDetails,
  CategorySlug,
  ConfirmedBooking,
  SalonOffer,
  SalonService,
} from '../types/salon';
import { getNextAvailableDates } from '../utils/helpers';
import { initiateRazorpayPayment } from '../utils/razorpay';

export const MAX_SLOT_CAPACITY = 3;

interface BookingContextValue {
  selectedService: SalonService | null;
  selectedOffer: SalonOffer | null;
  selectedDateISO: string;
  selectedDateLabel: string;
  selectedSlotId: string;
  selectedSlotLabel: string;
  customerDetails: BookingCustomerDetails;
  confirmedBookings: ConfirmedBooking[];
  latestConfirmation: ConfirmedBooking | null;
  liveServices: SalonService[];
  liveOffers: SalonOffer[];
  selectService: (service: SalonService, offer?: SalonOffer | null) => void;
  selectOffer: (offer: SalonOffer) => void;
  setDate: (iso: string, label: string) => void;
  setSlot: (slotId: string, slotLabel: string) => void;
  setCustomerDetails: (details: BookingCustomerDetails) => void;
  getSlotCount: (dateISO: string, slotId: string) => number;
  completeBooking: (
    paymentMethod: string,
    transactionId?: string
  ) => Promise<ConfirmedBooking | null>;
  resetBookingFlow: () => void;
  activeTotalPrice: number;
  activeAdvanceAmount: number;
  activeRemainingBalance: number;
}

const BookingContext = createContext<BookingContextValue | undefined>(undefined);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const defaultDates = useMemo(() => getNextAvailableDates(14), []);
  const firstOpenDate = defaultDates.find((d) => !d.isMonday) || defaultDates[0];

  const [liveServices, setLiveServices] = useState<SalonService[]>(SALON_SERVICES);
  const [liveOffers, setLiveOffers] = useState<SalonOffer[]>(SALON_OFFERS);

  const [selectedService, setSelectedService] = useState<SalonService | null>(
    SALON_SERVICES.find((s) => s.slug === 'keratin-silk-infusion') ?? SALON_SERVICES[0]
  );
  const [selectedOffer, setSelectedOffer] = useState<SalonOffer | null>(null);
  const [selectedDateISO, setSelectedDateISO] = useState<string>(firstOpenDate.iso);
  const [selectedDateLabel, setSelectedDateLabel] = useState<string>(firstOpenDate.fullLabel);
  const [selectedSlotId, setSelectedSlotId] = useState<string>('');
  const [selectedSlotLabel, setSelectedSlotLabel] = useState<string>('');
  const [customerDetails, setCustomerDetails] = useState<BookingCustomerDetails>({
    fullName: '',
    mobile: '',
    email: '',
    notes: '',
  });
  const [slotCounts, setSlotCounts] = useState<Record<string, number>>({});
  const [confirmedBookings, setConfirmedBookings] = useState<ConfirmedBooking[]>([]);
  const [latestConfirmation, setLatestConfirmation] = useState<ConfirmedBooking | null>(null);

  // 1. Load live Services & Offers added by Admin from MongoDB
  useEffect(() => {
    const loadCatalog = async () => {
      try {
        const [srvData, offData] = await Promise.all([
          userApi.getServices(),
          userApi.getOffers(),
        ]);

        if (Array.isArray(srvData) && srvData.length > 0) {
          const fallback = SALON_SERVICES[0];
          const mappedServices: SalonService[] = srvData.map((s: any) => {
            const rawCat = (s.categorySlug || s.category || 'hair-care')
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-') as CategorySlug;
            const validCategories: CategorySlug[] = [
              'hair-care',
              'skin-care',
              'body-care',
              'bridal-makeup',
              'special-treatments',
            ];
            const categorySlug: CategorySlug = validCategories.includes(rawCat)
              ? rawCat
              : 'hair-care';
            const img = s.heroImage || s.image || s.imageUrl || fallback.heroImage;

            return {
              ...fallback,
              id: s._id || s.id,
              slug: s.slug || s.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
              categorySlug,
              name: s.name,
              shortDescription: s.shortDescription || s.description || fallback.shortDescription,
              fullDescription: s.fullDescription || s.description || fallback.fullDescription,
              price: Number(s.price) || fallback.price,
              advanceAmount:
                Number(s.advanceAmount) || Math.round((Number(s.price) || fallback.price) * 0.25),
              durationMinutes: Number(s.durationMinutes) || fallback.durationMinutes,
              durationLabel: s.duration || s.durationLabel || '45 mins',
              heroImage: img,
              galleryImages:
                Array.isArray(s.galleryImages) && s.galleryImages.length > 0
                  ? s.galleryImages
                  : [img],
              benefits:
                Array.isArray(s.benefits) && s.benefits.length > 0 ? s.benefits : fallback.benefits,
            };
          });
          setLiveServices(mappedServices);
          setSelectedService(mappedServices[0]);
        }

        if (Array.isArray(offData) && offData.length > 0) {
          const fallbackOffer = SALON_OFFERS[0];
          const mappedOffers: SalonOffer[] = offData.map((o: any) => ({
            ...fallbackOffer,
            id: o._id || o.id,
            title: o.title || fallbackOffer.title,
            offerType: o.type || o.offerType || 'Combo Package',
            description: o.description || fallbackOffer.description,
            discountedPrice: Number(o.discountedPrice || o.price) || fallbackOffer.discountedPrice,
            originalPrice: Number(o.originalPrice) || fallbackOffer.originalPrice,
            discountLabel: o.discountText || o.discountLabel || fallbackOffer.discountLabel,
            image: o.image || o.imageUrl || fallbackOffer.image,
          }));
          setLiveOffers(mappedOffers);
        }
      } catch (err) {
        console.error('Using fallback catalog (backend offline):', err);
      }
    };

    loadCatalog();
  }, []);

  // 2. Fetch live 0/3 - 3/3 slot counts from MongoDB whenever date changes
  useEffect(() => {
    if (!selectedDateISO) return;

    const fetchAvailability = async () => {
      try {
        const countsBySlot: Record<string, number> = await userApi.getSlotAvailability(selectedDateISO);
        setSlotCounts((prev) => {
          const updated = { ...prev };
          TIME_SLOTS.forEach((slot) => {
            const count = countsBySlot[slot.label] ?? countsBySlot[slot.id] ?? 0;
            updated[`${selectedDateISO}__${slot.id}`] = count;
          });
          return updated;
        });
      } catch (err) {
        console.error('Could not fetch live slot availability:', err);
      }
    };

    fetchAvailability();
  }, [selectedDateISO]);

  const activeTotalPrice = selectedOffer
    ? selectedOffer.discountedPrice
    : selectedService?.price ?? 0;

  const activeAdvanceAmount = selectedOffer
    ? Math.round(selectedOffer.discountedPrice * 0.25)
    : selectedService?.advanceAmount ?? 0;

  const activeRemainingBalance = Math.max(0, activeTotalPrice - activeAdvanceAmount);

  const getSlotCount = (dateISO: string, slotId: string): number => {
    const key = `${dateISO}__${slotId}`;
    return slotCounts[key] ?? 0;
  };

  const selectService = (service: SalonService, offer: SalonOffer | null = null) => {
    setSelectedService(service);
    setSelectedOffer(offer);
    setLatestConfirmation(null);
  };

  const selectOffer = (offer: SalonOffer) => {
    const matchingService =
      liveServices.find((s) => s.slug === offer.includedServiceSlug) ?? liveServices[0];
    setSelectedService(matchingService);
    setSelectedOffer(offer);
    setLatestConfirmation(null);
  };

  const setDate = (iso: string, label: string) => {
    setSelectedDateISO(iso);
    setSelectedDateLabel(label);
    if (selectedSlotId) {
      const count = slotCounts[`${iso}__${selectedSlotId}`] ?? 0;
      if (count >= MAX_SLOT_CAPACITY) {
        setSelectedSlotId('');
        setSelectedSlotLabel('');
      }
    }
  };

  const setSlot = (slotId: string, slotLabel: string) => {
    const currentCount = getSlotCount(selectedDateISO, slotId);
    if (currentCount >= MAX_SLOT_CAPACITY) {
      return;
    }
    setSelectedSlotId(slotId);
    setSelectedSlotLabel(slotLabel);
  };

  // 3. Process Razorpay Checkout & Save confirmed booking to MongoDB Atlas
  const completeBooking = async (
    paymentMethod: string,
    transactionId?: string
  ): Promise<ConfirmedBooking | null> => {
    if (!selectedService || !selectedDateISO || !selectedSlotId) return null;

    const key = `${selectedDateISO}__${selectedSlotId}`;
    const currentCount = slotCounts[key] ?? 0;
    if (currentCount >= MAX_SLOT_CAPACITY) {
      return null;
    }

    const displayServiceName = selectedOffer
      ? `${selectedOffer.title} (${selectedService.name})`
      : selectedService.name;

    let verifiedPaymentId = (transactionId || '').trim();

    // Launch real Razorpay Checkout if no verified Razorpay payment ID was passed yet
    if (!verifiedPaymentId.startsWith('pay_') && activeAdvanceAmount > 0) {
      try {
        const rzpResult = await initiateRazorpayPayment({
          amountInRupees: activeAdvanceAmount,
          customerName: customerDetails.fullName,
          customerEmail: customerDetails.email,
          customerPhone: customerDetails.mobile,
          serviceName: displayServiceName,
        });
        verifiedPaymentId = rzpResult.paymentId;
      } catch (payErr: any) {
        if (payErr?.message !== 'Payment cancelled by user.') {
          alert(payErr?.message || 'Razorpay payment failed. Please try again.');
        }
        return null;
      }
    }

    try {
      const isValidObjectId = /^[a-f\d]{24}$/i.test(selectedService.id);

      const savedBooking = await userApi.bookAppointment({
        customerName: customerDetails.fullName,
        phone: customerDetails.mobile,
        email: customerDetails.email,
        ...(isValidObjectId ? { serviceId: selectedService.id } : {}),
        serviceName: displayServiceName,
        date: selectedDateISO,
        timeSlot: selectedSlotLabel,
        totalAmount: activeTotalPrice,
        advancePaid: activeAdvanceAmount,
        paymentId: verifiedPaymentId,
        paymentStatus: 'Advance Paid',
        notes: customerDetails.notes,
      });

      if (customerDetails.mobile || customerDetails.email) {
        localStorage.setItem(
          'aurora_last_client_lookup',
          (customerDetails.mobile || customerDetails.email).trim()
        );
      }

      setSlotCounts((prev) => ({
        ...prev,
        [key]: Math.min(MAX_SLOT_CAPACITY, (prev[key] ?? 0) + 1),
      }));

      const rawId = savedBooking?._id || savedBooking?.appointment?._id;
      const referenceId = rawId
        ? `AUR-${String(rawId).slice(-6).toUpperCase()}`
        : `AUR-${Math.floor(100000 + Math.random() * 900000)}`;

      const confirmation: ConfirmedBooking = {
        referenceId,
        serviceId: selectedService.id,
        serviceName: selectedService.name,
        offerTitle: selectedOffer?.title,
        dateISO: selectedDateISO,
        dateLabel: selectedDateLabel,
        slotId: selectedSlotId,
        slotLabel: selectedSlotLabel,
        totalPrice: activeTotalPrice,
        advancePaid: activeAdvanceAmount,
        remainingBalance: activeRemainingBalance,
        paymentMethod: paymentMethod || 'Razorpay',
        transactionId: verifiedPaymentId,
        customer: { ...customerDetails },
        createdAt: new Date().toLocaleString('en-IN', {
          dateStyle: 'medium',
          timeStyle: 'short',
        }),
      };

      setConfirmedBookings((prev) => [confirmation, ...prev]);
      setLatestConfirmation(confirmation);
      setSelectedSlotId('');
      setSelectedSlotLabel('');
      return confirmation;
    } catch (err: any) {
      alert(
        err.message || 'This slot just filled up or could not be booked. Please pick another slot.'
      );
      return null;
    }
  };

  const resetBookingFlow = () => {
    setSelectedOffer(null);
    setSelectedSlotId('');
    setSelectedSlotLabel('');
    setLatestConfirmation(null);
  };

  return (
    <BookingContext.Provider
      value={{
        selectedService,
        selectedOffer,
        selectedDateISO,
        selectedDateLabel,
        selectedSlotId,
        selectedSlotLabel,
        customerDetails,
        confirmedBookings,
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
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return ctx;
}

export { SALON_OFFERS };
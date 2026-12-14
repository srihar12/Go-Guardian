import { MessageCircle } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { buildWhatsAppUrl } from '../utils/helpers';

const TARGET_WHATSAPP_NUMBER = '919342415588';

function withUpdatedPhone(url: string): string {
  return url.replace(/https:\/\/wa\.me\/\d+/, `https://wa.me/${TARGET_WHATSAPP_NUMBER}`);
}

export function WhatsAppFloat() {
  const {
    selectedService,
    selectedDateLabel,
    selectedSlotLabel,
    customerDetails,
    latestConfirmation,
  } = useBooking();

  const rawHref = latestConfirmation
    ? buildWhatsAppUrl({
        serviceName: latestConfirmation.serviceName,
        dateLabel: latestConfirmation.dateLabel,
        slotLabel: latestConfirmation.slotLabel,
        customerName: latestConfirmation.customer.fullName,
        customNote: `Booking Reference: ${latestConfirmation.referenceId}`,
      })
    : buildWhatsAppUrl({
        serviceName: selectedService?.name,
        dateLabel: selectedDateLabel,
        slotLabel: selectedSlotLabel || undefined,
        customerName: customerDetails.fullName || undefined,
      });

  const waHref = withUpdatedPhone(rawHref);

  return (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Aurora Atelier"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#245A41] hover:bg-[#1C4833] text-white shadow-lg transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#245A41]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">
        WhatsApp Concierge
      </span>
    </a>
  );
}
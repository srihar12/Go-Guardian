import { SALON_INFO } from '../data/salonData';

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function buildWhatsAppUrl(params?: {
  serviceName?: string;
  dateLabel?: string;
  slotLabel?: string;
  customerName?: string;
  customNote?: string;
}): string {
  const lines: string[] = [
    `Hello ${SALON_INFO.name}, I would like to connect regarding an appointment.`,
  ];

  if (params?.serviceName) {
    lines.push(`Service: ${params.serviceName}`);
  }
  if (params?.dateLabel) {
    lines.push(`Preferred Date: ${params.dateLabel}`);
  }
  if (params?.slotLabel) {
    lines.push(`Time Slot: ${params.slotLabel}`);
  }
  if (params?.customerName) {
    lines.push(`Name: ${params.customerName}`);
  }
  if (params?.customNote) {
    lines.push(params.customNote);
  }

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/919342415588?text=${encoded}`;
}

export function getNextAvailableDates(count = 14): {
  iso: string;
  dayShort: string;
  dateNum: string;
  monthShort: string;
  fullLabel: string;
  isMonday: boolean;
}[] {
  const results = [];
  const today = new Date();
  // Start from today (or tomorrow if evening)
  for (let i = 0; i < count; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const iso = `${yyyy}-${mm}-${dd}`;
    const dayShort = d.toLocaleDateString('en-US', { weekday: 'short' });
    const monthShort = d.toLocaleDateString('en-US', { month: 'short' });
    const fullLabel = d.toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    results.push({
      iso,
      dayShort,
      dateNum: String(d.getDate()),
      monthShort,
      fullLabel,
      isMonday: d.getDay() === 1,
    });
  }
  return results;
}
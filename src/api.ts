const API_BASE_URL = 'https://parlour-backend-a2c7.onrender.com/api';

export const userApi = {
  getSettings: () => fetch(`${API_BASE_URL}/content/settings`).then((res) => res.json()),
  getServices: () => fetch(`${API_BASE_URL}/content/services`).then((res) => res.json()),
  getOffers: () => fetch(`${API_BASE_URL}/content/offers`).then((res) => res.json()),
  getGallery: () => fetch(`${API_BASE_URL}/content/gallery`).then((res) => res.json()),
  getApprovedReviews: () =>
    fetch(`${API_BASE_URL}/content/reviews?approvedOnly=true`).then((res) => res.json()),

  // Returns { "10:00 AM - 10:30 AM": count, ... } from MongoDB
  getSlotAvailability: (dateISO: string) =>
    fetch(`${API_BASE_URL}/appointments/availability?date=${encodeURIComponent(dateISO)}`).then(
      (res) => res.json()
    ),

  // Saves confirmed booking + advance payment to MongoDB
  bookAppointment: (bookingData: {
    customerName: string;
    phone: string;
    email?: string;
    serviceId?: string;
    serviceName: string;
    date: string;
    timeSlot: string;
    totalAmount: number;
    advancePaid: number;
    paymentId?: string;
    paymentStatus?: string;
    notes?: string;
  }) =>
    fetch(`${API_BASE_URL}/appointments/book`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingData),
    }).then(async (res) => {
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Booking failed');
      return data;
    }),
};
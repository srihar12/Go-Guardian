export type CategorySlug =
  | 'hair-care'
  | 'skin-care'
  | 'body-care'
  | 'bridal-makeup'
  | 'special-treatments';

export interface SalonInfo {
  name: string;
  tagline: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  city: string;
  hours: {
    days: string;
    time: string;
  }[];
  mapEmbedUrl?: string;
}

export interface ServiceCategory {
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  bannerImage: string;
  cardImage: string;
  startingPrice: number;
  highlightNote: string;
}

export interface ServiceReview {
  id: string;
  _id?: string;
  customerName: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  verifiedTreatment: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface BeforeAfterItem {
  title: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImage: string;
  afterImage: string;
  outcomeSummary: string;
}

export interface SalonService {
  id: string;
  _id?: string;
  slug: string;
  categorySlug: CategorySlug;
  name: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  advanceAmount: number;
  durationMinutes: number;
  durationLabel: string;
  heroImage: string;
  galleryImages: string[];
  benefits: string[];
  suitableFor: string[];
  procedureSteps: { step: string; title: string; detail: string }[];
  beforeAfter: BeforeAfterItem;
  reviews: ServiceReview[];
  faqs: ServiceFAQ[];
  featured?: boolean;
}

export interface SalonOffer {
  id: string;
  _id?: string;
  title: string;
  offerType: 'Seasonal Offer' | 'Combo Package' | 'Special Discount';
  description: string;
  includedServiceSlug: string;
  includedServiceName: string;
  originalPrice: number;
  discountedPrice: number;
  discountLabel: string;
  expiryDate: string;
  image: string;
}

export interface TestimonialItem {
  id: string;
  _id?: string;
  customerName: string;
  city: string;
  avatar: string;
  rating: number;
  serviceReceived: string;
  quote: string;
  visitDate: string;
}

export interface GalleryItem {
  id: string;
  _id?: string;
  title: string;
  category:
    | 'Hair Transformations'
    | 'Facial Treatments'
    | 'Bridal Makeup'
    | 'Salon Interior'
    | 'Beauty Treatments';
  image: string;
  caption: string;
  serviceSlug?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  bio: string;
  image: string;
}

export interface TimeSlotDefinition {
  id: string;
  label: string;
  period: 'Morning' | 'Afternoon' | 'Evening';
}

export interface BookingCustomerDetails {
  fullName: string;
  mobile: string;
  email: string;
  notes: string;
}

export interface ConfirmedBooking {
  referenceId: string;
  serviceId: string;
  serviceName: string;
  offerTitle?: string;
  dateISO: string;
  dateLabel: string;
  slotId: string;
  slotLabel: string;
  totalPrice: number;
  advancePaid: number;
  remainingBalance: number;
  paymentMethod: string;
  transactionId: string;
  customer: BookingCustomerDetails;
  createdAt: string;
}
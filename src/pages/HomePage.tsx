import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Clock, ShieldCheck, Star } from 'lucide-react';
import {
  IMAGES,
  SERVICE_CATEGORIES,
} from '../data/salonData';
import { formatINR } from '../utils/helpers';
import { useBooking } from '../context/BookingContext';
import { MediaImage } from '../components/MediaImage';
import { OfferCard } from '../components/OfferCard';
import { TestimonialCarousel } from '../components/TestimonialCarousel';

const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'https://parlour-backend-a2c7.onrender.com';

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

interface HomeCategoryCard {
  id?: string;
  slug: string;
  name: string;
  tagline: string;
  highlightNote: string;
  startingPrice: number;
  cardImage: string;
  visible: boolean;
}

export function HomePage() {
  const { liveServices, liveOffers } = useBooking();
  const [dbCategories, setDbCategories] = useState<any[]>([]);

  useEffect(() => {
    let isMounted = true;
    async function fetchCategories() {
      try {
        const res = await fetch(`${API_BASE_URL}/api/content/categories`);
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data) && isMounted) {
          setDbCategories(data);
        }
      } catch (err) {
        console.warn('Could not load live categories on HomePage, using defaults:', err);
      }
    }
    fetchCategories();
    return () => {
      isMounted = false;
    };
  }, []);

  const allCategories = useMemo<HomeCategoryCard[]>(() => {
    const map = new Map<string, HomeCategoryCard>();

    // Seed with default static categories
    SERVICE_CATEGORIES.forEach((cat) => {
      map.set(cat.slug, {
        slug: cat.slug,
        name: cat.name,
        tagline: cat.tagline,
        highlightNote: cat.highlightNote,
        startingPrice: cat.startingPrice,
        cardImage: cat.cardImage,
        visible: true,
      });
    });

    // Merge live database categories (updates existing & adds newly created ones)
    dbCategories.forEach((doc) => {
      const name = (doc.name || '').trim();
      if (!name) return;
      const slug = (doc.slug || toSlug(name)).trim();
      const existing = map.get(slug);

      const matchingServices = liveServices.filter((s) => {
        const raw = s as any;
        const sSlug = (s.categorySlug || toSlug(raw.category || '')).trim();
        const sCatName = (raw.category || '').trim().toLowerCase();
        return sSlug === slug || sCatName === name.toLowerCase();
      });

      const lowestPrice =
        matchingServices.length > 0
          ? Math.min(...matchingServices.map((s) => Number(s.price) || 0))
          : Number(doc.startingPrice) || existing?.startingPrice || 999;

      const highlight =
        matchingServices.length > 0
          ? `${matchingServices.length} ${matchingServices.length === 1 ? 'Ritual' : 'Rituals'}`
          : existing?.highlightNote || 'Studio Specialty';

      map.set(slug, {
        id: String(doc._id || doc.id || slug),
        slug,
        name,
        tagline:
          doc.description ||
          existing?.tagline ||
          `Curated ${name.toLowerCase()} treatments performed with botanical formulations.`,
        highlightNote: highlight,
        startingPrice: lowestPrice,
        cardImage:
          doc.cardImage || doc.bannerImage || existing?.cardImage || IMAGES.bridalMakeup,
        visible: doc.visible !== false,
      });
    });

    return Array.from(map.values()).filter((c) => c.visible);
  }, [dbCategories, liveServices]);

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative bg-[#2A211C] overflow-hidden">
        <div className="relative min-h-[540px] lg:min-h-[620px] flex items-center">
          <MediaImage
            src={IMAGES.heroSalon}
            alt="Aurora Atelier luxury travertine beauty parlour interior"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          {/* Measured scrim for crisp WCAG AA contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#1F1713]/85 via-[#1F1713]/60 to-[#1F1713]/20"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium tracking-wider text-[#F0D5DA]">
                Botanical Beauty Parlour & Spa · Nungambakkam
              </p>
              <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.08] text-balance">
                Unhurried Beauty Rituals in Calm Ivory Luxury
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#EDE4DA] leading-relaxed max-w-xl">
                Experience precision hair care, clinical-botanical facials, warm linen body
                therapies, and luminous bridal artistry—limited to just three guests per time slot
                for attentive, unhurried care.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/book"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#8C4A56] hover:bg-[#753B46] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#8C4A56]"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-white/95 hover:bg-white text-[#2A211C] text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Explore Services</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Studio Proof Strip below Hero */}
        <div className="bg-[#FAF7F2] border-b border-[#E6DDD3]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-[#8C4A56] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#2A211C] tabular-nums">
                  {liveServices.length} Curated Rituals
                </p>
                <p className="text-xs text-[#6B5A4E]">Clean, formaldehyde-free formulas</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#8C4A56] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#2A211C] tabular-nums">3 Guests Max / Slot</p>
                <p className="text-xs text-[#6B5A4E]">Zero crowding or rushed chairs</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Star className="w-5 h-5 text-[#8C4A56] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#2A211C] tabular-nums">4.9 / 5 Client Rating</p>
                <p className="text-xs text-[#6B5A4E]">Across 1,400+ verified visits</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#8C4A56] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#2A211C]">Single-Use Hygiene</p>
                <p className="text-xs text-[#6B5A4E]">Autoclaved tools & fresh linens</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Service Categories */}
      <section className="py-16 sm:py-20 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#8C4A56]">
                Curated Departments
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#2A211C] text-balance">
                Explore Services by Category
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8C4A56] hover:text-[#753B46] transition-colors whitespace-nowrap"
            >
              <span>View Full Menu ({liveServices.length})</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {allCategories.map((category) => (
              <Link
                key={category.slug}
                to={`/services/category/${category.slug}`}
                className="group flex flex-col bg-white rounded-xl border border-[#E6DDD3] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C4A56]"
              >
                <div className="aspect-[4/3] bg-[#F2ECE4] overflow-hidden">
                  <MediaImage
                    src={category.cardImage}
                    alt={category.name}
                    fallbackLabel={category.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-[#7A6A5E] tabular-nums">
                    <span>{category.highlightNote}</span>
                    <span aria-hidden="true">·</span>
                    <span>From {formatINR(category.startingPrice)}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#2A211C] group-hover:text-[#8C4A56] transition-colors">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#5D4E44] leading-relaxed flex-1">
                    {category.tagline}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#F2ECE4] inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C4A56]">
                    <span>Explore {category.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            ))}

            {/* Direct Consultation / Bespoke Booking Card */}
            <Link
              to="/book"
              className="group flex flex-col justify-between bg-[#F2ECE4] rounded-xl border border-[#E0D5C8] p-6 sm:p-8 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C4A56]"
            >
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#8C4A56]">
                  Live Slot Availability
                </p>
                <h3 className="mt-3 font-display text-3xl font-semibold text-[#2A211C] leading-tight">
                  Reserve Your Preferred Time Slot Online
                </h3>
                <p className="mt-3 text-sm text-[#5D4E44] leading-relaxed">
                  View real-time capacity across morning, afternoon, and evening sessions and lock
                  your appointment with a simple 25% advance deposit.
                </p>
              </div>
              <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#8C4A56]">
                <span>Check Available Times</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Offers & Seasonal Packages */}
      <section className="py-16 sm:py-20 bg-white border-t border-[#E6DDD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#8C4A56]">
                Seasonal Privileges
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#2A211C] text-balance">
                Curated Offers & Combo Packages
              </h2>
            </div>
            <Link
              to="/offers"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8C4A56] hover:text-[#753B46] transition-colors whitespace-nowrap"
            >
              <span>All Seasonal Offers</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {liveOffers.map((offer) => (
              <OfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Customer Reviews & Testimonials */}
      <TestimonialCarousel />

      {/* 5. Atelier Craft & Gallery Teaser */}
      <section className="py-16 sm:py-20 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto rounded-xl overflow-hidden border border-[#E6DDD3] bg-[#F2ECE4]">
              <MediaImage
                src={IMAGES.stylistPortrait}
                alt="Elena D'Souza, Founder of Aurora Atelier"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wider text-[#8C4A56]">
                The Aurora Standard
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#2A211C] text-balance">
                Thoughtful Formulations & Quiet Hospitality
              </h2>
              <p className="mt-4 text-base text-[#5D4E44] leading-relaxed">
                Founded by master stylist Elena D’Souza, Aurora Atelier brings together
                dermatologist-vetted botanical actives, formaldehyde-free smoothing therapies, and
                calm architectural spaces bathed in natural daylight.
              </p>
              <p className="mt-3 text-base text-[#5D4E44] leading-relaxed">
                Every appointment starts with an unhurried diagnostic conversation—so you know the
                exact ingredients, steps, duration, and transparent pricing before we begin.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="px-6 py-3 rounded-lg bg-[#2A211C] hover:bg-[#3F322B] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Meet Our Team
                </Link>
                <Link
                  to="/gallery"
                  className="px-6 py-3 rounded-lg border border-[#D9CEC1] bg-white hover:bg-[#F2ECE4] text-[#2A211C] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  View Transformation Gallery
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
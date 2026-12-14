import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { IMAGES, SALON_OFFERS } from '../data/salonData';
import { SalonOffer } from '../types/salon';
import { OfferCard } from '../components/OfferCard';

type OfferFilter = 'All' | 'Seasonal Offer' | 'Combo Package' | 'Special Discount';

const API_BASE_URL = 'https://parlour-backend-a2c7.onrender.com/api/content';

function normalizeOfferType(rawType?: string): SalonOffer['offerType'] {
  const val = (rawType || '').trim().toLowerCase();
  if (val.includes('combo')) return 'Combo Package';
  if (val.includes('discount') || val.includes('special')) return 'Special Discount';
  return 'Seasonal Offer';
}

function resolveImageSrc(rawSrc?: string): string {
  if (!rawSrc) return IMAGES.bridalMakeup;
  const trimmed = rawSrc.trim();
  if (
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('/')
  ) {
    return trimmed;
  }
  return `https://parlour-backend-a2c7.onrender.com/${trimmed.replace(/^\/+/, '')}`;
}

function formatValidUntil(rawDate?: string): string {
  if (!rawDate) return 'Limited Time';
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) return rawDate;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function OffersPage() {
  const [filter, setFilter] = useState<OfferFilter>('All');
  const [liveOffers, setLiveOffers] = useState<SalonOffer[]>([]);

  useEffect(() => {
    let isMounted = true;

    async function fetchOffers() {
      try {
        const response = await fetch(`${API_BASE_URL}/offers`);
        if (!response.ok) return;
        const data = await response.json();

        if (!Array.isArray(data) || !isMounted) return;

        const baseOffer = SALON_OFFERS[0] || ({} as SalonOffer);
        const seenTitles = new Set<string>();
        const mapped: SalonOffer[] = [];

        for (let i = 0; i < data.length; i++) {
          const doc = data[i];
          if (!doc || doc.isActive === false || doc.status === 'Expired') continue;

          const title = (doc.title || 'Studio Special Offer').trim();
          const key = title.toLowerCase();
          if (seenTitles.has(key)) continue;
          seenTitles.add(key);

          const originalPrice = Number(doc.originalPrice) || 0;
          const discountedPrice = Number(doc.discountedPrice) || originalPrice;
          const discountLabel =
            doc.discountLabel ||
            doc.discountText ||
            (doc.discountType === 'fixed'
              ? `₹${doc.discountValue || 0} OFF`
              : `${doc.discountValue || 15}% OFF`);

          const mappedOffer = {
            ...baseOffer,
            id: String(doc._id || doc.id || `db-offer-${i}`),
            title,
            description: doc.description || 'Curated seasonal studio privilege.',
            offerType: normalizeOfferType(doc.offerType || doc.type),
            discountLabel,
            originalPrice,
            discountedPrice,
            validUntil: formatValidUntil(doc.expiryDate || doc.validUntil),
            image: resolveImageSrc(doc.bannerImage || doc.image || doc.imageUrl),
            includedServiceName:
              doc.includedServiceName || doc.serviceName || 'Signature Studio Ritual',
            includedServiceSlug:
              doc.includedServiceSlug ||
              doc.serviceSlug ||
              'precision-haircut-styling',
          } as unknown as SalonOffer;

          mapped.push(mappedOffer);
        }

        setLiveOffers(mapped);
      } catch (err) {
        console.warn('Could not load live offers, using defaults:', err);
      }
    }

    fetchOffers();
    return () => {
      isMounted = false;
    };
  }, []);

  const allOffers = useMemo(() => {
    const liveTitles = new Set(liveOffers.map((o) => o.title.trim().toLowerCase()));
    const defaults = SALON_OFFERS.filter(
      (o) => !liveTitles.has(o.title.trim().toLowerCase())
    );
    return [...liveOffers, ...defaults];
  }, [liveOffers]);

  const visibleOffers = useMemo(
    () =>
      filter === 'All'
        ? allOffers
        : allOffers.filter((o) => o.offerType === filter),
    [filter, allOffers]
  );

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#8C4A56]">
            Studio Privileges
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#2A211C] text-balance">
            Seasonal Offers & Curated Packages
          </h1>
          <p className="mt-3 text-base text-[#5D4E44] leading-relaxed">
            Limited-time treatment pairings and seasonal savings. Selecting any offer pre-applies
            the promotional rate directly into your appointment booking.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-1.5 p-1 bg-[#EFE7DC] rounded-lg w-fit">
          {(['All', 'Seasonal Offer', 'Combo Package', 'Special Discount'] as OfferFilter[]).map(
            (tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  filter === tab
                    ? 'bg-white text-[#2A211C] shadow-sm'
                    : 'text-[#5D4E44] hover:text-[#2A211C]'
                }`}
              >
                {tab}
              </button>
            )
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {visibleOffers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>

        <div className="mt-14 bg-white rounded-xl border border-[#E6DDD3] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#2A211C]">
              Planning a Bridal Party or Group Spa Morning?
            </h2>
            <p className="mt-1 text-sm text-[#5D4E44]">
              Reach out to our studio concierge for bespoke multi-guest itineraries.
            </p>
          </div>
          <Link
            to="/contact"
            className="px-6 py-3 rounded-lg bg-[#2A211C] hover:bg-[#3F322B] text-white text-sm font-semibold whitespace-nowrap text-center transition-colors"
          >
            Inquire With Concierge
          </Link>
        </div>
      </div>
    </div>
  );
}
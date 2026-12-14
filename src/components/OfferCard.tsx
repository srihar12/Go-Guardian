import { useNavigate } from 'react-router-dom';
import { CalendarClock, ArrowRight } from 'lucide-react';
import { SalonOffer } from '../types/salon';
import { IMAGES } from '../data/salonData';
import { formatINR } from '../utils/helpers';
import { useBooking } from '../context/BookingContext';

interface OfferCardProps {
  offer: SalonOffer;
}

export function OfferCard({ offer }: OfferCardProps) {
  const navigate = useNavigate();
  const { selectOffer } = useBooking();

  const handleBookOffer = () => {
    selectOffer(offer);
    navigate('/book');
  };

  const displayExpiry =
    offer.expiryDate || (offer as any).validUntil || 'Limited Time';
  const imageSrc =
    offer.image || (offer as any).bannerImage || IMAGES.bridalMakeup;

  return (
    <article className="flex flex-col bg-white rounded-xl border border-[#E6DDD3] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[4/3] bg-[#F2ECE4] overflow-hidden">
        <img
          src={imageSrc}
          alt={offer.title}
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = IMAGES.bridalMakeup;
          }}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute top-3 left-3 bg-[#FAF7F2]/95 backdrop-blur-sm px-3 py-1.5 rounded-md border border-[#E6DDD3]">
          <span className="text-xs font-semibold text-[#8C4A56] tabular-nums">
            {offer.discountLabel}
          </span>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 text-xs text-[#7A6A5E]">
          <span>{offer.offerType}</span>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <CalendarClock className="w-3.5 h-3.5 text-[#8C4A56]" aria-hidden="true" />
            Valid till {displayExpiry}
          </span>
        </div>

        <h3 className="mt-2 font-display text-2xl font-semibold text-[#2A211C] leading-snug">
          {offer.title}
        </h3>

        <p className="mt-2 text-sm text-[#5D4E44] leading-relaxed flex-1">
          {offer.description}
        </p>

        <div className="mt-5 pt-4 border-t border-[#F2ECE4] flex items-center justify-between gap-4">
          <div className="flex items-baseline gap-2.5 tabular-nums">
            <span className="text-lg font-semibold text-[#2A211C]">
              {formatINR(offer.discountedPrice)}
            </span>
            <span className="text-sm text-[#8E7E72] line-through">
              {formatINR(offer.originalPrice)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleBookOffer}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#8C4A56] hover:bg-[#753B46] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C4A56]"
          >
            <span>Book Now</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
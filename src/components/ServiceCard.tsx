import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SalonService } from '../types/salon';
import { formatINR } from '../utils/helpers';
import { useBooking } from '../context/BookingContext';
import { MediaImage } from './MediaImage';

interface ServiceCardProps {
  service: SalonService;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const navigate = useNavigate();
  const { selectService } = useBooking();

  const handleQuickBook = () => {
    selectService(service, null);
    navigate('/book');
  };

  return (
    <article className="group flex flex-col bg-white rounded-xl border border-[#E6DDD3] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <Link
        to={`/service/${service.slug}`}
        className="block aspect-[4/3] overflow-hidden bg-[#F2ECE4]"
      >
        <MediaImage
          src={service.heroImage}
          alt={service.name}
          fallbackLabel={service.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-col flex-1 p-5 sm:p-6">
        {/* Unboxed clean metadata row */}
        <div className="flex items-center gap-2 text-xs text-[#7A6A5E] tabular-nums">
          <span>{service.durationLabel}</span>
          <span aria-hidden="true">·</span>
          <span>From {formatINR(service.price)}</span>
        </div>

        <h3 className="mt-2 font-display text-2xl font-semibold text-[#2A211C] leading-snug">
          <Link
            to={`/service/${service.slug}`}
            className="hover:text-[#8C4A56] transition-colors"
          >
            {service.name}
          </Link>
        </h3>

        <p className="mt-2 text-sm text-[#5D4E44] leading-relaxed line-clamp-2 flex-1">
          {service.shortDescription}
        </p>

        <div className="mt-5 pt-4 border-t border-[#F2ECE4] flex items-center justify-between gap-3">
          <Link
            to={`/service/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C4A56] hover:text-[#753B46] transition-colors whitespace-nowrap"
          >
            <span>Learn More</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={handleQuickBook}
            className="px-4 py-2 text-xs font-semibold text-[#2A211C] bg-[#F2ECE4] hover:bg-[#8C4A56] hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C4A56]"
          >
            Book Slot
          </button>
        </div>
      </div>
    </article>
  );
}

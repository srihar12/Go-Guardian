import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ChevronRight,
  Clock,
  Check,
  Star,
  ChevronDown,
  MessageCircle,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/salonData';
import { buildWhatsAppUrl, formatINR } from '../utils/helpers';
import { useBooking } from '../context/BookingContext';
import { MediaImage } from '../components/MediaImage';
import { ServiceCard } from '../components/ServiceCard';

export function ServiceDetailPage() {
  const { serviceSlug } = useParams<{ serviceSlug: string }>();
  const navigate = useNavigate();
  const { liveServices, selectService } = useBooking();

  const service = liveServices.find((s) => s.slug === serviceSlug);
  const [selectedImage, setSelectedImage] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    setSelectedImage(0);
    setOpenFaqIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [serviceSlug]);

  if (!service) {
    return (
      <div className="bg-[#FAF7F2] min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md bg-white rounded-xl border border-[#E6DDD3] p-8 text-center">
          <h1 className="font-display text-3xl font-semibold text-[#2A211C]">
            Treatment Not Found
          </h1>
          <p className="mt-2 text-sm text-[#5D4E44]">
            We couldn’t find that specific beauty treatment. Explore our menu below.
          </p>
          <Link
            to="/services"
            className="mt-6 inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#8C4A56] text-white text-sm font-semibold"
          >
            View All Services
          </Link>
        </div>
      </div>
    );
  }

  const category = SERVICE_CATEGORIES.find((c) => c.slug === service.categorySlug);
  const relatedServices = liveServices.filter(
    (s) => s.categorySlug === service.categorySlug && s.id !== service.id
  ).slice(0, 3);

  const handleBookService = () => {
    selectService(service, null);
    navigate('/book');
  };

  const whatsappUrl = buildWhatsAppUrl({
    serviceName: service.name,
    customNote: `I would like to know more or schedule the ${service.name} (${formatINR(service.price)}).`,
  });

  return (
    <div className="bg-[#FAF7F2] min-h-screen pb-20">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-[#E6DDD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B5A4E]">
            <Link to="/" className="hover:text-[#2A211C]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <Link to="/services" className="hover:text-[#2A211C]">
              Services
            </Link>
            {category && (
              <>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                <Link to={`/services/category/${category.slug}`} className="hover:text-[#2A211C]">
                  {category.name}
                </Link>
              </>
            )}
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-[#2A211C] font-medium">{service.name}</span>
          </nav>
        </div>
      </div>

      {/* Main Contiguous PDP Module */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Gallery Showcase */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#E6DDD3] bg-[#F2ECE4]">
              <MediaImage
                src={service.galleryImages[selectedImage] || service.heroImage}
                alt={`${service.name} studio showcase`}
                fallbackLabel={service.name}
                className="w-full h-full object-cover"
              />
            </div>

            {service.galleryImages.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {service.galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      selectedImage === idx
                        ? 'border-[#8C4A56]'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <MediaImage
                      src={img}
                      alt={`${service.name} view ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Contiguous Purchase & Booking Card */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-[#E6DDD3] p-6 sm:p-8 lg:sticky lg:top-24">
            {category && (
              <Link
                to={`/services/category/${category.slug}`}
                className="text-xs font-semibold tracking-wider text-[#8C4A56] hover:underline"
              >
                {category.name}
              </Link>
            )}

            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#2A211C] leading-tight text-balance">
              {service.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[#F2ECE4] tabular-nums">
              <div>
                <span className="text-2xl sm:text-3xl font-semibold text-[#2A211C]">
                  {formatINR(service.price)}
                </span>
                <span className="block text-xs text-[#6B5A4E] mt-0.5">
                  Advance deposit to book: {formatINR(service.advanceAmount)} (25%)
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5D4E44]">
                <Clock className="w-4 h-4 text-[#8C4A56]" aria-hidden="true" />
                <span>{service.durationLabel}</span>
              </div>
            </div>

            <p className="mt-5 text-sm sm:text-base text-[#5D4E44] leading-relaxed">
              {service.fullDescription}
            </p>

            {/* Primary Actions */}
            <div className="mt-7 space-y-3">
              <button
                type="button"
                onClick={handleBookService}
                className="w-full py-3.5 px-6 rounded-lg bg-[#8C4A56] hover:bg-[#753B46] text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#8C4A56]"
              >
                <span>Book This Service</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-6 rounded-lg border border-[#D9CEC1] bg-[#FAF7F2] hover:bg-[#F2ECE4] text-[#2A211C] text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#245A41]" aria-hidden="true" />
                <span>Ask Specialist on WhatsApp</span>
              </a>
            </div>

            {/* Key Suitability Quick Note */}
            <div className="mt-6 pt-5 border-t border-[#F2ECE4]">
              <p className="text-xs font-semibold text-[#2A211C] mb-2.5">
                Who Is This Treatment Suitable For?
              </p>
              <ul className="space-y-2">
                {service.suitableFor.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#5D4E44]">
                    <Check className="w-4 h-4 text-[#8C4A56] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Benefits + Procedure Steps */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Benefits */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-[#E6DDD3] p-6 sm:p-8">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2A211C]">
              Benefits & Advantages
            </h2>
            <ul className="mt-5 space-y-3.5">
              {service.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#5D4E44]">
                  <Sparkles className="w-4 h-4 text-[#8C4A56] shrink-0 mt-1" aria-hidden="true" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Step-by-step Procedure */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-[#E6DDD3] p-6 sm:p-8">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2A211C]">
              Treatment Procedure & Steps
            </h2>
            <div className="mt-6 space-y-5">
              {service.procedureSteps.map((stepObj) => (
                <div
                  key={stepObj.step}
                  className="flex items-start gap-4 pb-5 border-b border-[#F2ECE4] last:border-b-0 last:pb-0"
                >
                  <span className="font-display text-2xl font-semibold text-[#8C4A56] tabular-nums shrink-0 w-8">
                    {stepObj.step}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[#2A211C]">{stepObj.title}</h3>
                    <p className="mt-1 text-sm text-[#5D4E44] leading-relaxed">
                      {stepObj.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Before & After Gallery */}
        <section className="mt-14 bg-white rounded-xl border border-[#E6DDD3] p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#8C4A56]">
                Observed Results
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#2A211C]">
                Before & After: {service.beforeAfter.title}
              </h2>
            </div>
            <p className="text-sm text-[#5D4E44]">{service.beforeAfter.outcomeSummary}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2.5">
              <div className="aspect-[4/3] rounded-lg overflow-hidden border border-[#E6DDD3] bg-[#F2ECE4] relative">
                <MediaImage
                  src={service.beforeAfter.beforeImage}
                  alt={service.beforeAfter.beforeLabel}
                  className="w-full h-full object-cover saturate-[0.75] contrast-[0.95]"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#2A211C]/85 text-white text-xs font-semibold">
                  Before
                </span>
              </div>
              <p className="text-sm text-[#5D4E44]">{service.beforeAfter.beforeLabel}</p>
            </div>

            <div className="space-y-2.5">
              <div className="aspect-[4/3] rounded-lg overflow-hidden border border-[#E6DDD3] bg-[#F2ECE4] relative">
                <MediaImage
                  src={service.beforeAfter.afterImage}
                  alt={service.beforeAfter.afterLabel}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#8C4A56] text-white text-xs font-semibold">
                  After Transformation
                </span>
              </div>
              <p className="text-sm font-medium text-[#2A211C]">{service.beforeAfter.afterLabel}</p>
            </div>
          </div>
        </section>

        {/* Customer Reviews + FAQs */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Reviews for this treatment */}
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2A211C]">
              Client Reviews for This Treatment
            </h2>
            <div className="space-y-4">
              {service.reviews.map((review) => (
                <article
                  key={review.id}
                  className="bg-white rounded-xl border border-[#E6DDD3] p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full overflow-hidden border border-[#E6DDD3] bg-[#F2ECE4] shrink-0">
                        <MediaImage
                          src={review.avatar}
                          alt={review.customerName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#2A211C]">
                          {review.customerName}
                        </p>
                        <p className="text-xs text-[#7A6A5E]">{review.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5 text-[#B07A4F]">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-[#5D4E44] leading-relaxed">
                    “{review.comment}”
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* FAQs Accordion */}
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2A211C]">
              Frequently Asked Questions
            </h2>
            <div className="bg-white rounded-xl border border-[#E6DDD3] divide-y divide-[#F2ECE4]">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#FAF7F2]/60 transition-colors cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold text-[#2A211C]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#8C4A56] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm text-[#5D4E44] leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#E6DDD3]">
            <h2 className="font-display text-3xl font-semibold text-[#2A211C] mb-8">
              More in {category?.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {relatedServices.map((rel) => (
                <ServiceCard key={rel.id} service={rel} />
              ))}
            </div>
          </section>
        )}
      </section>
    </div>
  );
}
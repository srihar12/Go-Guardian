import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { GALLERY_ITEMS, IMAGES } from '../data/salonData';
import { GalleryItem } from '../types/salon';

type GalleryCategory = 'All' | GalleryItem['category'];

const GALLERY_FILTERS: GalleryCategory[] = [
  'All',
  'Hair Transformations',
  'Facial Treatments',
  'Bridal Makeup',
  'Salon Interior',
  'Beauty Treatments',
];

const API_BASE_URL = 'https://parlour-backend-a2c7.onrender.com/api/content';

function normalizeCategory(rawCategory?: string): GalleryItem['category'] {
  const val = (rawCategory || '').trim().toLowerCase();
  if (val === 'hair' || val.includes('hair')) return 'Hair Transformations';
  if (val === 'skin' || val.includes('facial') || val.includes('skin')) return 'Facial Treatments';
  if (val === 'bridal' || val.includes('bridal') || val.includes('makeup')) return 'Bridal Makeup';
  if (val.includes('interior')) return 'Salon Interior';
  return 'Beauty Treatments';
}

function resolveImageSrc(rawSrc?: string): string {
  if (!rawSrc) return IMAGES.heroSalon;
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

export function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [liveItems, setLiveItems] = useState<GalleryItem[]>([]);

  useEffect(() => {
    let isMounted = true;

    async function fetchGallery() {
      try {
        const response = await fetch(`${API_BASE_URL}/gallery`);
        if (!response.ok) return;
        const data = await response.json();

        if (!Array.isArray(data) || !isMounted) return;

        const seenKeys = new Set<string>();
        const mapped: GalleryItem[] = [];

        for (let i = 0; i < data.length; i++) {
          const doc = data[i];
          if (!doc || doc.visible === false) continue;

          const resolvedImage = resolveImageSrc(doc.imageUrl || doc.image);
          const title = (doc.title || 'Studio Showcase').trim();
          const dedupeKey = `${title.toLowerCase()}::${resolvedImage.slice(0, 120)}`;

          if (seenKeys.has(dedupeKey)) continue;
          seenKeys.add(dedupeKey);

          mapped.push({
            id: String(doc._id || doc.id || `db-gal-${i}`),
            title,
            category: normalizeCategory(doc.category),
            image: resolvedImage,
            caption: doc.description || doc.caption || 'Curated studio transformation.',
            serviceSlug: doc.serviceSlug,
          });
        }

        setLiveItems(mapped);
      } catch (err) {
        console.warn('Could not load live gallery items, using defaults:', err);
      }
    }

    fetchGallery();
    return () => {
      isMounted = false;
    };
  }, []);

  const allItems = useMemo(() => {
    const seenKeys = new Set(
      liveItems.map((item) => `${item.title.trim().toLowerCase()}::${item.image.slice(0, 120)}`)
    );
    const defaults = GALLERY_ITEMS.filter(
      (item) => !seenKeys.has(`${item.title.trim().toLowerCase()}::${item.image.slice(0, 120)}`)
    );
    return [...liveItems, ...defaults];
  }, [liveItems]);

  const filteredItems = useMemo(
    () =>
      activeFilter === 'All'
        ? allItems
        : allItems.filter((item) => item.category === activeFilter),
    [activeFilter, allItems]
  );

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === 0 ? filteredItems.length - 1 : lightboxIndex - 1);
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === filteredItems.length - 1 ? 0 : lightboxIndex + 1);
  };

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#8C4A56]">
            Visual Portfolio
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#2A211C] text-balance">
            Transformations & Studio Sanctuary
          </h1>
          <p className="mt-3 text-base text-[#5D4E44] leading-relaxed">
            Explore real-world hair glosses, calm facial suites, bridal artistry, and our sunlit
            travertine interiors. Click any photograph to inspect full detail.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mt-8 flex flex-wrap items-center gap-1.5 p-1 bg-[#EFE7DC] rounded-lg w-fit">
          {GALLERY_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveFilter(cat);
                setLightboxIndex(null);
              }}
              className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeFilter === cat
                  ? 'bg-white text-[#2A211C] shadow-sm'
                  : 'text-[#5D4E44] hover:text-[#2A211C]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group text-left bg-white rounded-xl border border-[#E6DDD3] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C4A56]"
            >
              <div className="aspect-[4/3] bg-[#F2ECE4] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = IMAGES.heroSalon;
                  }}
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5">
                <span className="text-xs text-[#8C4A56] font-medium">{item.category}</span>
                <h2 className="mt-1 font-display text-xl font-semibold text-[#2A211C]">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs text-[#5D4E44] line-clamp-2">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-[#1F1713]/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
        >
          <div className="relative w-full max-w-4xl bg-white rounded-xl overflow-hidden shadow-2xl border border-[#E6DDD3]">
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#2A211C]/80 hover:bg-[#2A211C] text-white flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/10] bg-[#2A211C]">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = IMAGES.heroSalon;
                }}
                className="w-full h-full object-contain bg-[#1F1713]"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#2A211C] flex items-center justify-center shadow cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#2A211C] flex items-center justify-center shadow cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#8C4A56]">
                  {activeLightboxItem.category}
                </p>
                <h3 className="mt-0.5 font-display text-2xl font-semibold text-[#2A211C]">
                  {activeLightboxItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#5D4E44]">{activeLightboxItem.caption}</p>
              </div>

              {activeLightboxItem.serviceSlug && (
                <Link
                  to={`/service/${activeLightboxItem.serviceSlug}`}
                  onClick={() => setLightboxIndex(null)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#8C4A56] hover:bg-[#753B46] text-white text-xs font-semibold whitespace-nowrap shrink-0"
                >
                  <span>View Treatment</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
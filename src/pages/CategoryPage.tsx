import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { IMAGES, SERVICE_CATEGORIES } from '../data/salonData';
import { formatINR } from '../utils/helpers';
import { useBooking } from '../context/BookingContext';
import { MediaImage } from '../components/MediaImage';
import { ServiceCard } from '../components/ServiceCard';

const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'https://parlour-backend-a2c7.onrender.com';

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

interface MergedCategory {
  id?: string;
  slug: string;
  name: string;
  description: string;
  bannerImage: string;
  startingPrice: number;
  visible: boolean;
}

export function CategoryPage() {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const { liveServices } = useBooking();
  const [dbCategories, setDbCategories] = useState<any[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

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
        console.warn('Could not load live categories, using defaults:', err);
      } finally {
        if (isMounted) setLoadingCategories(false);
      }
    }
    fetchCategories();
    return () => {
      isMounted = false;
    };
  }, []);

  const allCategories = useMemo<MergedCategory[]>(() => {
    const map = new Map<string, MergedCategory>();

    // Seed with default static categories
    SERVICE_CATEGORIES.forEach((cat) => {
      map.set(cat.slug, {
        slug: cat.slug,
        name: cat.name,
        description: cat.description,
        bannerImage: cat.bannerImage,
        startingPrice: cat.startingPrice,
        visible: true,
      });
    });

    // Apply live database categories (updates existing ones & adds newly created ones)
    dbCategories.forEach((doc) => {
      const name = (doc.name || '').trim();
      if (!name) return;
      const slug = (doc.slug || toSlug(name)).trim();
      const existing = map.get(slug);

      map.set(slug, {
        id: String(doc._id || doc.id || slug),
        slug,
        name,
        description:
          doc.description ||
          existing?.description ||
          `Signature ${name.toLowerCase()} rituals tailored by our studio specialists.`,
        bannerImage:
          doc.bannerImage || existing?.bannerImage || IMAGES.bridalMakeup,
        startingPrice: Number(doc.startingPrice) || existing?.startingPrice || 999,
        visible: doc.visible !== false,
      });
    });

    return Array.from(map.values()).filter((c) => c.visible);
  }, [dbCategories]);

  const category = allCategories.find((c) => c.slug === categorySlug);

  if (!category && loadingCategories) {
    return (
      <div className="bg-[#FAF7F2] min-h-[70vh] flex items-center justify-center px-4">
        <p className="text-sm text-[#5D4E44]">Loading category...</p>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="bg-[#FAF7F2] min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md bg-white rounded-xl border border-[#E6DDD3] p-8 text-center">
          <h1 className="font-display text-3xl font-semibold text-[#2A211C]">
            Category Not Found
          </h1>
          <p className="mt-2 text-sm text-[#5D4E44]">
            The treatment category you requested could not be found.
          </p>
          <Link
            to="/services"
            className="mt-6 inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#8C4A56] text-white text-sm font-semibold"
          >
            Browse All Services
          </Link>
        </div>
      </div>
    );
  }

  const services = liveServices.filter((s) => {
    const raw = s as any;
    const sSlug = (s.categorySlug || toSlug(raw.category || '')).trim();
    const sCatName = (raw.category || '').trim().toLowerCase();
    return (
      sSlug === category.slug ||
      (category.id && raw.categoryId === category.id) ||
      sCatName === category.name.toLowerCase()
    );
  });

  return (
    <div className="bg-[#FAF7F2] min-h-screen">
      {/* Category Banner */}
      <section className="relative bg-[#2A211C] overflow-hidden">
        <div className="relative min-h-[300px] sm:min-h-[340px] flex items-end">
          <MediaImage
            src={category.bannerImage}
            alt={category.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1F1713]/90 via-[#1F1713]/60 to-[#1F1713]/30"
          />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#E6DDD3] mb-3">
              <Link to="/" className="hover:text-white">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              <Link to="/services" className="hover:text-white">
                Services
              </Link>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="text-white font-medium">{category.name}</span>
            </nav>

            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white">
              {category.name}
            </h1>
            <p className="mt-3 text-base text-[#EDE4DA] max-w-2xl leading-relaxed">
              {category.description}
            </p>
            <div className="mt-4 flex items-center gap-3 text-xs text-[#F0D5DA] tabular-nums">
              <span>{services.length} curated treatments</span>
              <span aria-hidden="true">·</span>
              <span>
                Starting from{' '}
                {formatINR(
                  services.length > 0
                    ? Math.min(...services.map((s) => s.price))
                    : category.startingPrice
                )}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Category Switcher Strip */}
      <div className="bg-white border-b border-[#E6DDD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto">
          {allCategories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/services/category/${cat.slug}`}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                cat.slug === category.slug
                  ? 'bg-[#8C4A56] text-white'
                  : 'bg-[#FAF7F2] text-[#5D4E44] hover:bg-[#F2ECE4] hover:text-[#2A211C]'
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Service Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {services.length === 0 ? (
          <div className="bg-white rounded-xl border border-[#E6DDD3] p-10 text-center">
            <p className="font-display text-2xl font-semibold text-[#2A211C]">
              No treatments listed in {category.name} yet
            </p>
            <Link
              to="/services"
              className="mt-5 inline-flex px-5 py-2.5 rounded-lg bg-[#8C4A56] text-white text-xs font-semibold"
            >
              View All Services
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
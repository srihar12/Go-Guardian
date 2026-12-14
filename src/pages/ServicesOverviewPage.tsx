import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/salonData';
import { useBooking } from '../context/BookingContext';
import { ServiceCard } from '../components/ServiceCard';

const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'https://parlour-backend-a2c7.onrender.com';

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

interface MergedCategoryItem {
  id?: string;
  slug: string;
  name: string;
  description: string;
  visible: boolean;
}

export function ServicesOverviewPage() {
  const { liveServices } = useBooking();
  const [dbCategories, setDbCategories] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [query, setQuery] = useState('');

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
      }
    }
    fetchCategories();
    return () => {
      isMounted = false;
    };
  }, []);

  const allCategories = useMemo<MergedCategoryItem[]>(() => {
    const map = new Map<string, MergedCategoryItem>();

    // Seed with default categories
    SERVICE_CATEGORIES.forEach((cat) => {
      map.set(cat.slug, {
        slug: cat.slug,
        name: cat.name,
        description: cat.description,
        visible: true,
      });
    });

    // Merge live database categories (updates existing & adds newly created ones)
    dbCategories.forEach((doc) => {
      const name = (doc.name || '').trim();
      if (!name) return;
      const slug = (doc.slug || toSlug(name)).trim();
      const existing = map.get(slug);

      map.set(slug, {
        id: String(doc._id || doc.id || slug),
        slug,
        name,
        description: doc.description || existing?.description || '',
        visible: doc.visible !== false,
      });
    });

    return Array.from(map.values()).filter((c) => c.visible);
  }, [dbCategories]);

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    const selectedCat = allCategories.find((c) => c.slug === activeCategory);

    return liveServices.filter((service) => {
      const raw = service as any;
      const sSlug = (service.categorySlug || toSlug(raw.category || '')).trim();
      const sCatName = (raw.category || '').trim().toLowerCase();

      const matchesCat =
        activeCategory === 'all' ||
        sSlug === activeCategory ||
        (selectedCat?.id && raw.categoryId === selectedCat.id) ||
        (selectedCat && sCatName === selectedCat.name.toLowerCase());

      const matchesQuery =
        !q ||
        service.name.toLowerCase().includes(q) ||
        (service.shortDescription || '').toLowerCase().includes(q);

      return matchesCat && matchesQuery;
    });
  }, [liveServices, activeCategory, query, allCategories]);

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#8C4A56]">
            Complete Treatment Menu
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#2A211C] text-balance">
            Signature Beauty & Wellness Services
          </h1>
          <p className="mt-3 text-base text-[#5D4E44] leading-relaxed">
            Browse all {liveServices.length} bespoke treatments across our {allCategories.length}{' '}
            studio departments, or select a category below to explore curated options.
          </p>
        </div>

        {/* Category Quick Links */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {allCategories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/services/category/${cat.slug}`}
              className="p-4 rounded-xl bg-white border border-[#E6DDD3] hover:border-[#8C4A56] transition-colors flex flex-col justify-between gap-2"
            >
              <span className="font-display text-lg font-semibold text-[#2A211C]">
                {cat.name}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#8C4A56]">
                <span>Open Category</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        {/* Interactive Filter Tabs + Search */}
        <div className="mt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E6DDD3]">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EFE7DC] rounded-lg">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-white text-[#2A211C] shadow-sm'
                  : 'text-[#5D4E44] hover:text-[#2A211C]'
              }`}
            >
              All ({liveServices.length})
            </button>
            {allCategories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setActiveCategory(cat.slug)}
                className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  activeCategory === cat.slug
                    ? 'bg-white text-[#2A211C] shadow-sm'
                    : 'text-[#5D4E44] hover:text-[#2A211C]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-[#7A6A5E] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search keratin, hydra facial..."
              aria-label="Search treatments"
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-[#D9CEC1] bg-white text-[#2A211C] placeholder:text-[#8E7E72] focus:outline-none focus:ring-2 focus:ring-[#8C4A56]"
            />
          </div>
        </div>

        {/* Grid */}
        {filteredServices.length === 0 ? (
          <div className="mt-12 bg-white rounded-xl border border-[#E6DDD3] p-10 text-center">
            <p className="font-display text-2xl font-semibold text-[#2A211C]">
              No matching treatments found
            </p>
            <p className="mt-2 text-sm text-[#5D4E44]">
              Try clearing your search or switching back to all service categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setQuery('');
              }}
              className="mt-5 px-5 py-2.5 rounded-lg bg-[#8C4A56] text-white text-xs font-semibold cursor-pointer hover:bg-[#753B46] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
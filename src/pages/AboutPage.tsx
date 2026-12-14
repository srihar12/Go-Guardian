import { Link } from 'react-router-dom';
import { ShieldCheck, Sparkles, Clock, HeartHandshake, ArrowRight } from 'lucide-react';
import { IMAGES, TEAM_MEMBERS } from '../data/salonData';
import { MediaImage } from '../components/MediaImage';

export function AboutPage() {
  return (
    <div className="bg-[#FAF7F2] min-h-screen">
      {/* Story Split Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wider text-[#8C4A56]">
              Our Story · Est. 2014
            </p>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#2A211C] leading-tight text-balance">
              A Beauty Parlour Built on Calm, Craft & Ingredient Honesty
            </h1>
            <p className="mt-5 text-base text-[#5D4E44] leading-relaxed">
              Aurora Atelier began twelve years ago with a simple observation: too many salons felt
              loud, hurried, and opaque about what went onto your hair and skin. We envisioned a
              travertine-and-linen sanctuary where every appointment begins with attentive listening.
            </p>
            <p className="mt-3 text-base text-[#5D4E44] leading-relaxed">
              Today, our team of master hair directors, dermal aestheticians, and bridal artists
              serves over 1,400 regular guests—always capping bookings at three arrivals per
              half-hour slot so the studio remains serene.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-6 pt-6 border-t border-[#E6DDD3] tabular-nums">
              <div>
                <p className="font-display text-3xl font-semibold text-[#2A211C]">12+</p>
                <p className="text-xs text-[#6B5A4E] mt-0.5">Years of Studio Craft</p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-[#2A211C]">25</p>
                <p className="text-xs text-[#6B5A4E] mt-0.5">Tailored Treatments</p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-[#2A211C]">4.9/5</p>
                <p className="text-xs text-[#6B5A4E] mt-0.5">Guest Satisfaction</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto rounded-xl overflow-hidden border border-[#E6DDD3] bg-[#F2ECE4]">
            <MediaImage
              src={IMAGES.heroSalon}
              alt="Aurora Atelier studio sanctuary interior"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Our Mission & Why Choose Us */}
      <section className="bg-white border-y border-[#E6DDD3] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-wider text-[#8C4A56]">
              Why Guests Choose Aurora Atelier
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#2A211C] text-balance">
              Our Mission & Studio Commitments
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl bg-[#FAF7F2] border border-[#E6DDD3]">
              <Sparkles className="w-5 h-5 text-[#8C4A56]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-semibold text-[#2A211C]">
                Clean Formulations
              </h3>
              <p className="mt-2 text-sm text-[#5D4E44] leading-relaxed">
                Strictly formaldehyde-free keratin, ammonia-free hair color, and dermatologist-vetted
                botanical skincare actives.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#FAF7F2] border border-[#E6DDD3]">
              <Clock className="w-5 h-5 text-[#8C4A56]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-semibold text-[#2A211C]">
                Zero Crowding
              </h3>
              <p className="mt-2 text-sm text-[#5D4E44] leading-relaxed">
                We cap every 30-minute arrival window at 3 guests maximum so your specialist never
                rushes a step.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#FAF7F2] border border-[#E6DDD3]">
              <ShieldCheck className="w-5 h-5 text-[#8C4A56]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-semibold text-[#2A211C]">
                Hospital-Grade Hygiene
              </h3>
              <p className="mt-2 text-sm text-[#5D4E44] leading-relaxed">
                Single-use waxing spatulas, UV-autoclaved tools, and freshly laundered organic
                linens for every single visit.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#FAF7F2] border border-[#E6DDD3]">
              <HeartHandshake className="w-5 h-5 text-[#8C4A56]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-semibold text-[#2A211C]">
                Transparent Pricing
              </h3>
              <p className="mt-2 text-sm text-[#5D4E44] leading-relaxed">
                Every treatment lists clear duration, procedure steps, and exact pricing upfront—no
                surprise add-ons at checkout.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Beauty Professionals / Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#8C4A56]">
              Senior Specialists
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#2A211C]">
              Meet Our Beauty Directors
            </h2>
          </div>
          <Link
            to="/book"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8C4A56] hover:text-[#753B46]"
          >
            <span>Book With Our Team</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="bg-white rounded-xl border border-[#E6DDD3] overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] bg-[#F2ECE4] overflow-hidden">
                <MediaImage
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-xs text-[#8C4A56] font-semibold">{member.experience}</p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#2A211C]">
                  {member.name}
                </h3>
                <p className="text-xs font-medium text-[#6B5A4E] mt-0.5">{member.role}</p>
                <p className="mt-3 text-sm text-[#5D4E44] leading-relaxed flex-1">
                  {member.bio}
                </p>
                <p className="mt-4 pt-3 border-t border-[#F2ECE4] text-xs text-[#7A6A5E]">
                  Focus: {member.specialty}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

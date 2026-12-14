import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import { SALON_INFO, SERVICE_CATEGORIES } from '../data/salonData';

export function Footer() {
  return (
    <footer className="bg-[#2A211C] text-[#F2ECE4] border-t border-[#3E322B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <Link to="/" className="font-display text-2xl font-semibold text-white">
              {SALON_INFO.name}
            </Link>
            <p className="mt-3 text-sm text-[#CFC4B8] leading-relaxed">
              An ivory-and-travertine sanctuary for botanical hair rituals, calm clinical skincare,
              and timeless bridal artistry.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-lg border border-[#493B33] flex items-center justify-center text-[#E6DDD3] hover:bg-[#8C4A56] hover:border-[#8C4A56] hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-lg border border-[#493B33] flex items-center justify-center text-[#E6DDD3] hover:bg-[#8C4A56] hover:border-[#8C4A56] hover:text-white transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-lg border border-[#493B33] flex items-center justify-center text-[#E6DDD3] hover:bg-[#8C4A56] hover:border-[#8C4A56] hover:text-white transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-[#CFC4B8]">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/offers" className="hover:text-white transition-colors">
                  Offers & Packages
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-white transition-colors">
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2.5 text-sm text-[#CFC4B8]">
              {SERVICE_CATEGORIES.slice(0, 4).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/services/category/${cat.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services/category/special-treatments"
                  className="hover:text-white transition-colors"
                >
                  Special Treatments
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-4">Visit Us</h3>
            <ul className="space-y-3 text-sm text-[#CFC4B8]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D8A3AD] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SALON_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D8A3AD] shrink-0" aria-hidden="true" />
                <a href={`tel:${SALON_INFO.phoneDisplay.replace(/\s+/g, '')}`} className="hover:text-white tabular-nums">
                  {SALON_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D8A3AD] shrink-0" aria-hidden="true" />
                <a href={`mailto:${SALON_INFO.email}`} className="hover:text-white">
                  {SALON_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#3E322B] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A99B8E]">
          <p>© {new Date().getFullYear()} {SALON_INFO.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms & Cancellation
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

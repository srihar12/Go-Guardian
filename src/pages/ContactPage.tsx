import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Loader2,
} from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { buildWhatsAppUrl } from '../utils/helpers';

const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'https://parlour-backend-a2c7.onrender.com';

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    const nextErrors: Record<string, string> = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus('submitting');
    try {
      const response = await fetch(`${API_BASE_URL}/api/content/send-inquiry`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: name.trim(),
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          topic: subject,
          message: message.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Could not send your inquiry. Please try again.');
      }

      setStatus('submitted');
    } catch (err: any) {
      console.error('Inquiry submission failed:', err);
      setStatus('idle');
      setSubmitError(
        err?.message || 'Unable to send your message right now. Please try again or reach us on WhatsApp.'
      );
    }
  };

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#8C4A56]">
            Studio Concierge
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#2A211C] text-balance">
            Visit or Reach Out to Us
          </h1>
          <p className="mt-3 text-base text-[#5D4E44] leading-relaxed">
            Questions about bridal trials, hair diagnostics, or bespoke spa mornings? Message our
            concierge below or connect directly on WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Studio Info + Google Maps Placeholder */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-xl border border-[#E6DDD3] p-6 sm:p-7 space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#8C4A56] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-[#2A211C]">Studio Address</h2>
                  <p className="mt-1 text-sm text-[#5D4E44] leading-relaxed">
                    {SALON_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#8C4A56] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-[#2A211C]">Phone & Reception</h2>
                  <a
                    href={`tel:${SALON_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                    className="mt-1 block text-sm text-[#5D4E44] hover:text-[#8C4A56] tabular-nums"
                  >
                    {SALON_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#8C4A56] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-[#2A211C]">Email</h2>
                  <a
                    href={`mailto:${SALON_INFO.email}`}
                    className="mt-1 block text-sm text-[#5D4E44] hover:text-[#8C4A56]"
                  >
                    {SALON_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-[#F2ECE4]">
                <Clock className="w-5 h-5 text-[#8C4A56] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex-1">
                  <h2 className="text-sm font-semibold text-[#2A211C]">Opening Hours</h2>
                  <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-[#5D4E44]">
                    {SALON_INFO.hours.map((h) => (
                      <li key={h.days} className="flex items-center justify-between gap-2">
                        <span>{h.days}</span>
                        <span className="font-medium text-[#2A211C] tabular-nums">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={buildWhatsAppUrl({
                    customNote: 'I have a quick inquiry from the Contact Us page.',
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-5 rounded-lg bg-[#245A41] hover:bg-[#1C4833] text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Interactive Google Maps Placeholder */}
            <div className="bg-white rounded-xl border border-[#E6DDD3] overflow-hidden">
              <div className="relative h-56 bg-[#EFE7DC] p-6 flex flex-col justify-between overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-35"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #CBBBAE 1px, transparent 1px), linear-gradient(to bottom, #CBBBAE 1px, transparent 1px)',
                    backgroundSize: '36px 36px',
                  }}
                />
                <div className="relative z-10 inline-flex items-center gap-2 bg-white/95 px-3 py-1.5 rounded-md border border-[#E6DDD3] w-fit">
                  <MapPin className="w-3.5 h-3.5 text-[#8C4A56]" aria-hidden="true" />
                  <span className="text-xs font-semibold text-[#2A211C]">
                    Khader Nawaz Khan Rd · Nungambakkam
                  </span>
                </div>

                <div className="relative z-10 flex items-end justify-between gap-4">
                  <div className="bg-white/95 rounded-lg border border-[#E6DDD3] px-3.5 py-2.5">
                    <p className="text-xs font-semibold text-[#2A211C]">Aurora Atelier</p>
                    <p className="text-[11px] text-[#6B5A4E]">Valet parking at Courtyard Pavilion</p>
                  </div>

                  <a
                    href="https://maps.google.com/?q=Khader+Nawaz+Khan+Road+Nungambakkam+Chennai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2A211C] hover:bg-[#3F322B] text-white text-xs font-semibold whitespace-nowrap transition-colors"
                  >
                    <span>Open Map</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-[#E6DDD3] p-6 sm:p-8">
            {status === 'submitted' ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#E6F2EC] text-[#245A41] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <h2 className="font-display text-3xl font-semibold text-[#2A211C]">
                  Thank You, {name}
                </h2>
                <p className="text-sm text-[#5D4E44] max-w-md mx-auto leading-relaxed">
                  We have received your message regarding <strong>{subject}</strong>. Our studio
                  concierge will respond to <strong>{email}</strong> within 2 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus('idle');
                    setMessage('');
                  }}
                  className="mt-2 px-5 py-2.5 rounded-lg bg-[#8C4A56] text-white text-xs font-semibold cursor-pointer hover:bg-[#753B46] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2A211C]">
                    Send an Inquiry
                  </h2>
                  <p className="mt-1 text-sm text-[#5D4E44]">
                    Fill in your details and we will reply promptly.
                  </p>
                </div>

                {submitError && (
                  <div className="p-3.5 rounded-lg bg-[#FDF2F2] border border-[#F5C6CB] text-xs text-[#A32D2D] flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[#2A211C] mb-1.5">
                      Full Name <span className="text-[#8C4A56]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: '' });
                      }}
                      placeholder="Your name"
                      className="w-full px-4 py-3 text-sm rounded-lg border border-[#D9CEC1] bg-white text-[#2A211C] focus:outline-none focus:ring-2 focus:ring-[#8C4A56]"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#A32D2D] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#2A211C] mb-1.5">
                      Phone Number <span className="text-[#8C4A56]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors({ ...errors, phone: '' });
                      }}
                      placeholder="10-digit mobile number"
                      className="w-full px-4 py-3 text-sm rounded-lg border border-[#D9CEC1] bg-white text-[#2A211C] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#8C4A56]"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#A32D2D] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-[#2A211C] mb-1.5">
                      Email Address <span className="text-[#8C4A56]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors({ ...errors, email: '' });
                      }}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 text-sm rounded-lg border border-[#D9CEC1] bg-white text-[#2A211C] focus:outline-none focus:ring-2 focus:ring-[#8C4A56]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#A32D2D] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#2A211C] mb-1.5">
                      Topic
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-4 py-3 text-sm rounded-lg border border-[#D9CEC1] bg-white text-[#2A211C] focus:outline-none focus:ring-2 focus:ring-[#8C4A56]"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Bridal Consultation">Bridal Trial & Consultation</option>
                      <option value="Hair Treatment Advice">Hair Treatment Advice</option>
                      <option value="Skin & Facial Care">Skin & Facial Care</option>
                      <option value="Group Spa Booking">Group Spa Booking</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-[#2A211C] mb-1.5">
                    Message <span className="text-[#8C4A56]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors({ ...errors, message: '' });
                    }}
                    placeholder="Share your questions, preferred dates, or treatment goals..."
                    className="w-full px-4 py-3 text-sm rounded-lg border border-[#D9CEC1] bg-white text-[#2A211C] focus:outline-none focus:ring-2 focus:ring-[#8C4A56]"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[#A32D2D] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-[#8C4A56] hover:bg-[#753B46] text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <span>Send Message</span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
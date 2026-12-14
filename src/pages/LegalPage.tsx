import { Link } from 'react-router-dom';
import { SALON_INFO } from '../data/salonData';

export function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const isPrivacy = type === 'privacy';

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl border border-[#E6DDD3] p-6 sm:p-10 space-y-6">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#8C4A56]">
              Studio Policies
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#2A211C]">
              {isPrivacy ? 'Privacy Policy' : 'Terms & Cancellation Policy'}
            </h1>
          </div>

          {isPrivacy ? (
            <div className="space-y-4 text-sm text-[#5D4E44] leading-relaxed">
              <p>
                {SALON_INFO.name} respects your personal privacy. Contact information submitted
                during appointment booking or studio inquiries is used solely to coordinate your
                salon visit, share appointment reminders, and prepare personalized skin or hair
                consultations.
              </p>
              <p>
                This website is a frontend customer experience preview. Any advance payment flow
                demonstrated online is simulated locally in your browser without collecting real
                financial credentials.
              </p>
              <p>
                For any questions regarding studio records, please reach us at{' '}
                <a href={`mailto:${SALON_INFO.email}`} className="text-[#8C4A56] underline">
                  {SALON_INFO.email}
                </a>
                .
              </p>
            </div>
          ) : (
            <div className="space-y-4 text-sm text-[#5D4E44] leading-relaxed">
              <p>
                <strong>Slot Capacity & Arrival:</strong> We welcome a maximum of 3 guests per
                30-minute time slot. Please arrive 10 minutes prior to your appointment so we can
                begin unhurriedly with herbal tea and a brief consultation.
              </p>
              <p>
                <strong>Advance Deposit & Rescheduling:</strong> A 25% advance deposit secures your
                selected treatment window. Rescheduling requested at least 12 hours before your slot
                carries forward your full advance deposit to your next chosen date.
              </p>
              <p>
                <strong>Studio Hours:</strong> Open Tuesday through Sunday; closed Mondays for
                deep equipment sterilization and linen care.
              </p>
            </div>
          )}

          <div className="pt-4 border-t border-[#F2ECE4]">
            <Link
              to="/"
              className="text-sm font-semibold text-[#8C4A56] hover:text-[#753B46]"
            >
              Return to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

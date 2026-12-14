import { useState } from 'react';
import {
  X,
  ShieldCheck,
  Smartphone,
  CreditCard,
  Building2,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { formatINR } from '../utils/helpers';

interface RazorpayMockModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceName: string;
  advanceAmount: number;
  totalAmount: number;
  customerName: string;
  customerEmail: string;
  customerMobile: string;
  onPaymentSuccess: (method: string, transactionId: string) => void;
}

type PaymentTab = 'upi' | 'card' | 'netbanking';

export function RazorpayMockModal({
  isOpen,
  onClose,
  serviceName,
  advanceAmount,
  totalAmount,
  customerName,
  customerEmail,
  customerMobile,
  onPaymentSuccess,
}: RazorpayMockModalProps) {
  const [activeTab, setActiveTab] = useState<PaymentTab>('upi');
  const [upiId, setUpiId] = useState('guest@okicici');
  const [selectedUpiApp, setSelectedUpiApp] = useState('Google Pay');
  const [cardLast4, setCardLast4] = useState('4242');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [status, setStatus] = useState<'idle' | 'processing' | 'failed'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const getMethodLabel = () => {
    if (activeTab === 'upi') return `UPI (${selectedUpiApp})`;
    if (activeTab === 'card') return `Card ending in ${cardLast4 || '4242'}`;
    return `Netbanking (${selectedBank})`;
  };

  const handleSimulateSuccess = () => {
    setErrorMessage('');
    setStatus('processing');
    setTimeout(() => {
      const txnId = `pay_sim_${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
      setStatus('idle');
      onPaymentSuccess(getMethodLabel(), txnId);
    }, 1100);
  };

  const handleSimulateFailure = () => {
    setErrorMessage('');
    setStatus('processing');
    setTimeout(() => {
      setStatus('failed');
      setErrorMessage(
        'Simulated bank authorization declined. No amount was deducted. Please try again or switch payment mode.'
      );
    }, 900);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2A211C]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mock-checkout-title"
    >
      <div className="w-full max-w-md bg-white rounded-xl border border-[#E6DDD3] shadow-2xl overflow-hidden">
        {/* Merchant Header inspired by Razorpay */}
        <div className="bg-[#2A211C] text-white px-5 py-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-[#D8A3AD] font-medium">Simulated Advance Checkout</p>
            <h3 id="mock-checkout-title" className="font-display text-xl font-semibold truncate">
              Aurora Atelier
            </h3>
            <p className="text-xs text-[#CFC4B8] truncate">{serviceName}</p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right tabular-nums">
              <span className="block text-[11px] text-[#CFC4B8]">Pay Advance</span>
              <span className="text-lg font-semibold text-white">{formatINR(advanceAmount)}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              disabled={status === 'processing'}
              aria-label="Close payment checkout"
              className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer disabled:opacity-50"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Simulation Disclaimer */}
        <div className="bg-[#FAF7F2] px-5 py-2.5 border-b border-[#E6DDD3] flex items-center justify-between text-xs text-[#5D4E44]">
          <span>Frontend demo checkout · No real charge</span>
          <span className="tabular-nums font-medium">
            Total {formatINR(totalAmount)}
          </span>
        </div>

        <div className="p-5 space-y-5">
          {/* Customer summary strip */}
          <div className="text-xs text-[#5D4E44] bg-[#F8F4EE] rounded-lg px-3.5 py-2.5 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-medium text-[#2A211C]">{customerName}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{customerMobile}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{customerEmail}</span>
          </div>

          {/* Payment Method Tabs */}
          <div className="grid grid-cols-3 gap-2 p-1 bg-[#F2ECE4] rounded-lg">
            <button
              type="button"
              onClick={() => {
                setActiveTab('upi');
                setStatus('idle');
                setErrorMessage('');
              }}
              className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'upi'
                  ? 'bg-white text-[#2A211C] shadow-sm'
                  : 'text-[#5D4E44] hover:text-[#2A211C]'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>UPI</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('card');
                setStatus('idle');
                setErrorMessage('');
              }}
              className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'card'
                  ? 'bg-white text-[#2A211C] shadow-sm'
                  : 'text-[#5D4E44] hover:text-[#2A211C]'
              }`}
            >
              <CreditCard className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Cards</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('netbanking');
                setStatus('idle');
                setErrorMessage('');
              }}
              className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'netbanking'
                  ? 'bg-white text-[#2A211C] shadow-sm'
                  : 'text-[#5D4E44] hover:text-[#2A211C]'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Netbanking</span>
            </button>
          </div>

          {/* Payment Tab Content */}
          {activeTab === 'upi' && (
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                {['Google Pay', 'PhonePe', 'Paytm'].map((app) => (
                  <button
                    key={app}
                    type="button"
                    onClick={() => setSelectedUpiApp(app)}
                    className={`py-2.5 px-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                      selectedUpiApp === app
                        ? 'border-[#8C4A56] bg-[#F7E8EA] text-[#8C4A56]'
                        : 'border-[#E6DDD3] bg-white text-[#5D4E44] hover:border-[#CBBBAE]'
                    }`}
                  >
                    {app}
                  </button>
                ))}
              </div>
              <div>
                <label htmlFor="sim-upi-id" className="block text-xs font-medium text-[#5D4E44] mb-1">
                  Enter UPI ID (Simulation)
                </label>
                <input
                  id="sim-upi-id"
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="name@okbank"
                  className="w-full px-3 py-2.5 text-sm rounded-lg border border-[#D9CEC1] bg-white text-[#2A211C] focus:outline-none focus:ring-2 focus:ring-[#8C4A56]"
                />
              </div>
            </div>
          )}

          {activeTab === 'card' && (
            <div className="space-y-3">
              <div>
                <label htmlFor="sim-card-num" className="block text-xs font-medium text-[#5D4E44] mb-1">
                  Test Card Number (Demo Only)
                </label>
                <input
                  id="sim-card-num"
                  type="text"
                  defaultValue="4111 1111 1111 4242"
                  onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, '');
                    if (digits.length >= 4) setCardLast4(digits.slice(-4));
                  }}
                  className="w-full px-3 py-2.5 text-sm rounded-lg border border-[#D9CEC1] bg-white text-[#2A211C] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#8C4A56]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="sim-card-exp" className="block text-xs font-medium text-[#5D4E44] mb-1">
                    Expiry
                  </label>
                  <input
                    id="sim-card-exp"
                    type="text"
                    defaultValue="12/28"
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-[#D9CEC1] bg-white text-[#2A211C] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#8C4A56]"
                  />
                </div>
                <div>
                  <label htmlFor="sim-card-cvv" className="block text-xs font-medium text-[#5D4E44] mb-1">
                    CVV
                  </label>
                  <input
                    id="sim-card-cvv"
                    type="password"
                    defaultValue="123"
                    maxLength={4}
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-[#D9CEC1] bg-white text-[#2A211C] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#8C4A56]"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'netbanking' && (
            <div>
              <label htmlFor="sim-bank" className="block text-xs font-medium text-[#5D4E44] mb-1">
                Select Bank (Simulation)
              </label>
              <select
                id="sim-bank"
                value={selectedBank}
                onChange={(e) => setSelectedBank(e.target.value)}
                className="w-full px-3 py-2.5 text-sm rounded-lg border border-[#D9CEC1] bg-white text-[#2A211C] focus:outline-none focus:ring-2 focus:ring-[#8C4A56]"
              >
                <option value="HDFC Bank">HDFC Bank</option>
                <option value="ICICI Bank">ICICI Bank</option>
                <option value="State Bank of India">State Bank of India</option>
                <option value="Axis Bank">Axis Bank</option>
                <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
              </select>
            </div>
          )}

          {/* Error Banner if Failed Payment was simulated */}
          {status === 'failed' && errorMessage && (
            <div
              role="alert"
              className="p-3 rounded-lg bg-[#FDF2F2] border border-[#F2C6C6] flex items-start gap-2.5 text-xs text-[#8A2B2B]"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Simulation Action Buttons */}
          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={handleSimulateSuccess}
              disabled={status === 'processing'}
              className="w-full py-3 px-4 rounded-lg bg-[#8C4A56] hover:bg-[#753B46] text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {status === 'processing' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Processing Simulation...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Simulate Payment Success ({formatINR(advanceAmount)})</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleSimulateFailure}
              disabled={status === 'processing'}
              className="w-full py-2.5 px-4 rounded-lg border border-[#D9CEC1] bg-[#FAF7F2] hover:bg-[#F2ECE4] text-[#5D4E44] text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60"
            >
              Simulate Failed Payment (Test Error Flow)
            </button>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#7A6A5E]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#8C4A56]" aria-hidden="true" />
            <span>Interactive UI Preview · No real credentials stored</span>
          </div>
        </div>
      </div>
    </div>
  );
}

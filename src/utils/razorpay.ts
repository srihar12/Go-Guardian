const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'https://parlour-backend-a2c7.onrender.com';

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if ((window as any).Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export interface RazorpayBookingParams {
  amountInRupees: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  serviceName: string;
}

export async function initiateRazorpayPayment(
  params: RazorpayBookingParams
): Promise<{ paymentId: string; orderId: string }> {
  const loaded = await loadRazorpayScript();
  if (!loaded) {
    throw new Error('Razorpay SDK failed to load. Check your internet connection.');
  }

  // Step 1: Create order on backend
  const orderRes = await fetch(`${API_BASE_URL}/api/payments/create-order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount: params.amountInRupees }),
  });
  const orderData = await orderRes.json();
  if (!orderRes.ok) {
    throw new Error(orderData.message || 'Unable to initialize payment order.');
  }

  // Step 2: Open Razorpay Checkout Modal
  return new Promise((resolve, reject) => {
    const options = {
      key: orderData.keyId,
      amount: orderData.amount,
      currency: orderData.currency,
      name: 'Aurora Atelier',
      description: `Advance Deposit · ${params.serviceName}`,
      order_id: orderData.orderId,
      prefill: {
        name: params.customerName,
        email: params.customerEmail,
        contact: params.customerPhone,
      },
      theme: {
        color: '#8C4A56',
      },
      handler: async (response: {
        razorpay_payment_id: string;
        razorpay_order_id: string;
        razorpay_signature: string;
      }) => {
        try {
          // Step 3: Verify signature on backend
          const verifyRes = await fetch(`${API_BASE_URL}/api/payments/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(response),
          });
          const verifyData = await verifyRes.json();
          if (!verifyRes.ok || !verifyData.verified) {
            reject(new Error(verifyData.message || 'Payment verification failed.'));
            return;
          }
          resolve({
            paymentId: verifyData.paymentId,
            orderId: verifyData.orderId,
          });
        } catch (err) {
          reject(err);
        }
      },
      modal: {
        ondismiss: () => {
          reject(new Error('Payment cancelled by user.'));
        },
      },
    };

    const rzp = new (window as any).Razorpay(options);
    rzp.on('payment.failed', (resp: any) => {
      reject(new Error(resp?.error?.description || 'Payment failed.'));
    });
    rzp.open();
  });
}
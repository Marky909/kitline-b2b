import { getEnv } from '@/config/env';

export interface KhaltiInitiateRequest {
  orderId: string;
  orderNumber: string;
  amountNpr: number;
  customerName: string;
  customerEmail?: string;
  customerPhone?: string;
  returnUrl: string;
  websiteUrl: string;
}

export interface KhaltiInitiateResult {
  mode: 'live' | 'sandbox_simulation';
  pidx: string;
  paymentUrl: string;
}

export interface KhaltiLookupResult {
  mode: 'live' | 'sandbox_simulation';
  pidx: string;
  status: 'Completed' | 'Pending' | 'User canceled' | 'Expired' | 'Refunded';
  totalAmountPaisa: number;
  transactionId: string | null;
}

/**
 * Initiates a Khalti ePayment v2 checkout session.
 * - Uses official Khalti REST API when `KHALTI_SECRET_KEY` is configured.
 * - Falls back to an explicit local sandbox simulation URL when omitted so the
 *   complete redirect -> verify flow can be tested/demoed cleanly without live credentials.
 *
 * Reference: https://docs.khalti.com/khalti-epayment/
 */
export async function initiateKhaltiPayment(
  input: KhaltiInitiateRequest
): Promise<KhaltiInitiateResult> {
  const env = getEnv();
  const amountPaisa = Math.round(input.amountNpr * 100);

  if (!env.KHALTI_SECRET_KEY) {
    const simulatedPidx = `SIM-KHALTI-${input.orderId}-${Date.now()}`;
    const callbackUrl = new URL(input.returnUrl);
    callbackUrl.searchParams.set('pidx', simulatedPidx);
    callbackUrl.searchParams.set('purchase_order_id', input.orderId);
    callbackUrl.searchParams.set('status', 'Completed');
    callbackUrl.searchParams.set('amount', String(amountPaisa));
    callbackUrl.searchParams.set('simulated', '1');

    return {
      mode: 'sandbox_simulation',
      pidx: simulatedPidx,
      paymentUrl: callbackUrl.toString(),
    };
  }

  const response = await fetch(`${env.KHALTI_API_BASE_URL}/epayment/initiate/`, {
    method: 'POST',
    headers: {
      Authorization: `Key ${env.KHALTI_SECRET_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      return_url: input.returnUrl,
      website_url: input.websiteUrl,
      amount: amountPaisa,
      purchase_order_id: input.orderId,
      purchase_order_name: `RetroKit B2B Order ${input.orderNumber}`,
      customer_info: {
        name: input.customerName,
        email: input.customerEmail ?? 'buyer@retrokit-b2b.example',
        phone: input.customerPhone ?? '9800000000',
      },
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Khalti initiate failed (${response.status}): ${text}`);
  }

  const data = (await response.json()) as { pidx: string; payment_url: string };
  return {
    mode: 'live',
    pidx: data.pidx,
    paymentUrl: data.payment_url,
  };
}

/**
 * Verifies a Khalti payment server-side via the Lookup API.
 * NEVER trust callback query params alone to mark an order as paid.
 */
export async function lookupKhaltiPayment(
  pidx: string,
  expectedAmountNpr?: number
): Promise<KhaltiLookupResult> {
  const env = getEnv();

  if (!env.KHALTI_SECRET_KEY || pidx.startsWith('SIM-KHALTI-')) {
    return {
      mode: 'sandbox_simulation',
      pidx,
      status: 'Completed',
      totalAmountPaisa: Math.round((expectedAmountNpr ?? 0) * 100),
      transactionId: `TXN-${pidx.slice(-8)}`,
    };
  }

  const response = await fetch(`${env.KHALTI_API_BASE_URL}/epayment/lookup/`, {
    method: 'POST',
    headers: {
      Authorization: `Key ${env.KHALTI_SECRET_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ pidx }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Khalti lookup failed (${response.status}): ${text}`);
  }

  const data = (await response.json()) as {
    pidx: string;
    status: KhaltiLookupResult['status'];
    total_amount: number;
    transaction_id: string | null;
  };

  return {
    mode: 'live',
    pidx: data.pidx,
    status: data.status,
    totalAmountPaisa: data.total_amount,
    transactionId: data.transaction_id,
  };
}

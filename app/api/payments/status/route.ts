import { getStripe } from '@/lib/stripe';
import { authenticateMerchant, isMerchantMatch } from '@/lib/merchants';

// A merchant's own check on one of its payments. It never takes a webhook's word for the outcome;
// it asks here for the real, current state straight from Stripe. A merchant can only read its own.
export async function POST(req: Request) {
  const merchant = authenticateMerchant(req);
  if (!merchant) {
    return new Response('Unauthorized', { status: 401 });
  }

  let paymentIntentId: unknown;
  try {
    ({ paymentIntentId } = ((await req.json()) || {}) as { paymentIntentId?: unknown });
  } catch {
    return new Response('Invalid JSON body', { status: 400 });
  }
  if (!paymentIntentId || typeof paymentIntentId !== 'string') {
    return new Response('Missing paymentIntentId', { status: 400 });
  }

  try {
    const paymentIntent = await getStripe().paymentIntents.retrieve(paymentIntentId, {
      expand: ['latest_charge'],
    });

    if (!isMerchantMatch(merchant, paymentIntent.metadata?.merchantId)) {
      return new Response('Not found', { status: 404 });
    }

    // Refund state lives on the charge.
    const charge =
      paymentIntent.latest_charge && typeof paymentIntent.latest_charge === 'object'
        ? paymentIntent.latest_charge
        : null;

    return Response.json({
      status: paymentIntent.status,
      amount: paymentIntent.amount,
      currency: paymentIntent.currency,
      metadata: paymentIntent.metadata,
      amountRefunded: charge?.amount_refunded ?? 0,
    });
  } catch (error: unknown) {
    // An id that is simply wrong or stale (e.g. a merchant retrying with an old reference) is a
    // client error, not a server fault — worth telling apart from a real Stripe/network failure.
    if (error && typeof error === 'object' && 'code' in error && (error as { code?: string }).code === 'resource_missing') {
      return new Response('Not found', { status: 404 });
    }
    console.error('axiomonepay payments/status error:', error);
    return new Response(error instanceof Error ? error.message : 'Failed to retrieve payment status', {
      status: 500,
    });
  }
}

const PAYPAL_CLIENT_ID = process.env.PAYPAL_CLIENT_ID;
const PAYPAL_SECRET = process.env.PAYPAL_SECRET;
const PAYPAL_BASE =
  process.env.NEXT_PUBLIC_PAYPAL_MODE === 'live'
    ? 'https://api.paypal.com'
    : 'https://api-m.sandbox.paypal.com'; // Use sandbox for testing

// 1. Get Access Token
export async function getPayPalAccessToken() {
  const basicAuth = Buffer.from(`${PAYPAL_CLIENT_ID}:${PAYPAL_SECRET}`).toString('base64');

  const res = await fetch(`${PAYPAL_BASE}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${basicAuth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ grant_type: 'client_credentials' }),
  });

  if (!res.ok) {
    const err = await res.json();
    console.error('Access Token Error:', err);
    throw new Error('Failed to get PayPal access token');
  }

  const data = await res.json();
  return data.access_token;
}

// 2. Create Product
export async function createPayPalProduct() {
  const token = await getPayPalAccessToken();

  const res = await fetch(`${PAYPAL_BASE}/v1/catalogs/products`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: 'Monthly Partner Plan',
      type: 'SERVICE',
      // category: 'DONATIONS',
    }),
  });

  if (!res.ok) {
    const err = await res.json();
    console.error('Product Creation Error:', err);
    throw new Error('Failed to create PayPal product');
  }

  const data = await res.json();
  return data.id;
}

// 3. Create Plan
export async function createPayPalPlan(productId, amount){
  const token = await getPayPalAccessToken();

  const res = await fetch(`${PAYPAL_BASE}/v1/billing/plans`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      product_id: productId,
      name: `Monthly Partner Plan - $${amount}`,
      billing_cycles: [
        {
          frequency: {
            interval_unit: 'MONTH',
            interval_count: 1,
          },
          tenure_type: 'REGULAR',
          sequence: 1,
          total_cycles: 999,
          pricing_scheme: {
            fixed_price: {
              value: Number(amount)?.toFixed(2),
              currency_code: 'USD',
            },
          },
        },
      ],
      payment_preferences: {
        auto_bill_outstanding: true,
        setup_fee_failure_action: 'CONTINUE',
        payment_failure_threshold: 1,
      },
    }),
  });

  if (!res.ok) {
    const err = await res.json();
    console.error('Plan Creation Error:', err);
    throw new Error('Failed to create PayPal plan');
  }

  const data = await res.json();
  return data.id;
}

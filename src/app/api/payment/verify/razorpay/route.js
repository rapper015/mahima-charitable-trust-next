import { NextResponse } from 'next/server';
import HmacSHA256 from 'crypto-js/hmac-sha256';
import Hex from 'crypto-js/enc-hex';
import { connectDB } from '@/lib/db';
import DonationModel from '@/models/DonationModel';

export async function POST(req) {
  await connectDB();
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    razorpay_subscription_id,
  } = await req.json();

  // console.log(razorpay_order_id, razorpay_payment_id, razorpay_signature, razorpay_subscription_id);

  let expectedSignature = '';
  let isValid = false;

  if (razorpay_order_id) {
    // One-time payment
    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    expectedSignature = HmacSHA256(body, process.env.RAZORPAY_SECRET).toString(Hex);
    isValid = expectedSignature === razorpay_signature;

    // Update using order_id
    await DonationModel.findOneAndUpdate(
      { razorpay_order_id },
      {
        status: isValid ? 'success' : 'failed',
        razorpay_payment_id,
        razorpay_signature,
      }
    );
  } else if (razorpay_subscription_id) {
    // Recurring payment
    const body = `${razorpay_payment_id}|${razorpay_subscription_id}`;
    // console.log(body);
    expectedSignature = HmacSHA256(body, process.env.RAZORPAY_SECRET).toString(Hex);
    isValid = expectedSignature === razorpay_signature;

    // Update using subscription_id
    await DonationModel.findOneAndUpdate(
      { razorpay_subscription_id },
      {
        status: isValid ? 'success' : 'failed',
        razorpay_payment_id,
        razorpay_signature,
      }
    );
  }

  return NextResponse.json({ success: isValid });
}


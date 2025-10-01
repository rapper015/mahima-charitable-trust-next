import { verifyTokenOrThrow } from '@/lib/authMiddleware';
import { connectDB } from '@/lib/db';
import { donationSchema } from '@/lib/validation';
import DonationModel from '@/models/DonationModel';
import { generateTransactionId } from '@/utils/generateTransactionId';
import { createPayPalPlan, createPayPalProduct } from '@/utils/paypalUtility';
import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';


const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_SECRET,
});


export async function POST(req) {
  try {
    const body = await req.json();

    // ✅ Validate the data using Zod
    const parsed = donationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { message: 'Invalid input', errors: parsed.error.flatten() },
        { status: 400 }
      );
    }

    // ✅ Connect to MongoDB
    await connectDB();

    const { name, phoneNumber, email, amount, gateway, paymentType } = parsed.data;

    // ✅ Generate unique transaction ID
    const transactionId = generateTransactionId();

    // ✅ Save to DB
    const donation = new DonationModel({
      name,
      phoneNumber,
      email,
      amount,
      gateway,
      transactionId,
      paymentType,
      currency: gateway === 'paypal' ? 'USD' : 'INR',
      paymentStatus: 'pending', // you can update this after payment verification
    });

    if (gateway === 'razorpay') {
      const razorpayOrder = await razorpay.orders.create({
        amount: amount * 100,
        currency: 'INR',
        receipt: transactionId,
        payment_capture: 1,
      });


      if (paymentType == 'recurring') {
        const plan = await razorpay.plans.create({
          period: 'monthly',
          interval: 1,
          item: {
            name: `Partner Plan - ₹${amount}`,
            amount: amount * 100, // in paise
            currency: 'INR',
          },
        });

        const subscription = await razorpay.subscriptions.create({
          plan_id: plan.id,
          customer_notify: 1,
          total_count: 1200,
        });

        donation.razorpay_subscription_id = subscription.id;
        donation.razorpay_plan_id = plan.id;
      }
      donation.razorpay_order_id = razorpayOrder.id;
    }

    if (gateway === 'paypal') {
      const productId = await createPayPalProduct();
      const planId = await createPayPalPlan(productId, amount);

      donation.paypal_product_id = productId;
      donation.paypal_plan_id = planId;
    }


    await donation.save();

    return NextResponse.json({ message: 'Donation initiated', transactionId, razorpayOrderId: donation.razorpay_order_id || null, subscriptionId: donation.razorpay_subscription_id || null,paypalPlanId: donation.paypal_plan_id || null, }, { status: 201 });

  } catch (error) {
    console.error('Donation API Error:', error);
    return NextResponse.json(
      { message: 'Something went wrong' },
      { status: 500 }
    );
  }
}


export async function GET(req) {
  try {
    verifyTokenOrThrow();
    await connectDB();

    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    const search = searchParams.get('search')?.trim() || '';
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = 10;
    const skip = (page - 1) * limit;

    // Single donation fetch
    if (id) {
      const donation = await DonationModel.findById(id);
      if (!donation) {
        return NextResponse.json({ message: 'Donation not found' }, { status: 404 });
      }
      return NextResponse.json({ success: true, donation });
    }

    const searchQuery = search
      ? {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { phoneNumber: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } },
          { paymentType: { $regex: search, $options: 'i' } },
          { gateway: { $regex: search, $options: 'i' } },
          { status: { $regex: search, $options: 'i' } },
          { transactionId: { $regex: search, $options: 'i' } },
          { razorpay_order_id: { $regex: search, $options: 'i' } },
          { razorpay_payment_id: { $regex: search, $options: 'i' } },
          { razorpay_signature: { $regex: search, $options: 'i' } },
          { razorpay_subscription_id: { $regex: search, $options: 'i' } },
          { razorpay_plan_id: { $regex: search, $options: 'i' } },
          { paypal_order_id: { $regex: search, $options: 'i' } },
          { paypal_subscription_id: { $regex: search, $options: 'i' } },
          { paypal_plan_id: { $regex: search, $options: 'i' } },
          ...(isNaN(Number(search)) ? [] : [{ amount: Number(search) }]),
        ],
      }
      : {};

    const [donations, total] = await Promise.all([
      DonationModel.find(searchQuery).sort({ createdAt: -1 }).skip(skip).limit(limit),
      DonationModel.countDocuments(searchQuery),
    ]);

    return NextResponse.json({
      success: true,
      data: donations,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error('Donation Fetch Error:', error);
    return NextResponse.json({ message: 'Server Error' }, { status: 500 });
  }
}

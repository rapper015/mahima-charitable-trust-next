import mongoose from 'mongoose';

const donationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    phoneNumber: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    paymentType: {
      type: String,
      enum: ['one-time', 'recurring'],
      required: true,
    },
    gateway: {
      type: String,
      enum: ['razorpay', 'paypal'],
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'success', 'failed'],
      default: 'pending',
    },
    transactionId: {
      type: String,
      default: '',
    },
    currency: {
      type: String,
      default: 'INR',
    },
    razorpay_order_id: { type: String },
    razorpay_payment_id: { type: String },
    razorpay_signature: { type: String },
    razorpay_subscription_id: { type: String },
    razorpay_plan_id: { type: String },

    paypal_order_id: { type: String },
    paypal_subscription_id: { type: String },
    paypal_product_id:{type:String},
    paypal_plan_id: { type: String },
  },
  {
    timestamps: true,
  }
);

// Prevent model overwrite in dev
export default mongoose.models.Donation || mongoose.model('Donation', donationSchema);

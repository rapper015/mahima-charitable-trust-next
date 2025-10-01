"use client";
import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { donationSchema } from "@/lib/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import FormInput from "@/components/Form/FormInput";
import FormButton from "@/components/Button/FormButton";
import { IndianRupee, Mail, Phone, User } from "lucide-react";
import { loadRazorpay } from "@/utils/loadRazorpay";
import { loadPaypal } from "@/utils/loadPaypal";
import { useDispatch } from "react-redux";
import { showModal } from "@/store/Modal";
import H1 from "@/components/Typo/H1";

export default function DonateFormPage({ searchParams }) {
  const router = useRouter();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const paymentType = searchParams?.type || 'one-time';

  const heading =
    paymentType === "recurring"
      ? "Thank you for choosing to become a Partner"
      : "Thank you for choosing to Donate";

  const subText =
    paymentType === "recurring"
      ? "Your commitment to partner with us monthly helps sustain ministry, outreach, and consistent support to those in need. We’re honored to walk this journey with you."
      : "Your generous one-time gift empowers us to serve our community, reach hearts, and share the love of Christ. Every contribution counts — and we’re deeply grateful.";

  const buttonArray = [500, 1000, 2000, 5000];

  useEffect(() => {
    if (!paymentType) {
      toast.error("Invalid access");
      router.push("/give");
    }
  }, [paymentType]);


  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(donationSchema),
    defaultValues: {
      name: '',
      phoneNumber: '',
      email: '',
      amount: undefined,
      gateway: 'razorpay',
      paymentType: paymentType,
    },
  });


  useEffect(() => {
    loadRazorpay().catch(() => {
      console.error("Razorpay SDK failed to load");
    });
    loadPaypal().catch(() => {
      console.error("PayPal SDK failed to load");
    });
  }, []);


  const onSubmit = async (data) => {
    setLoading(true)
    data.paymentType = paymentType;

    try {
      toast.loading("Processing...", { duration: 10000 });

      // 1. Save initial donation in backend
      const res = await fetch("/api/donation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      // toast.dismiss();

      if (!res.ok) {
        toast.error(result.message || "Something went wrong");
        return;
      }

      const { transactionId, razorpayOrderId, subscriptionId, paypal_plan_id } = result;

      // 2. Razorpay Integration
      if (data.gateway === "razorpay") {
        // Load Razorpay script once
        if (!window.Razorpay) return;

        const options = {
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
          subscription_id: subscriptionId || null,
          amount: data.amount * 100, // in paise
          currency: "INR",
          order_id: razorpayOrderId || undefined, // optional if used
          handler: async (response) => {
            // console.log("Razorpay Response", response);
          toast.loading("Processing Payment...", { duration: 3000 });
            // Optionally: verify on backend
            await fetch("/api/payment/verify/razorpay", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                razorpay_subscription_id: response.razorpay_subscription_id,
              }),
            }).then((res) => {
              setLoading(false)
              toast.success("Payment successful!");
              router.replace(`/thank-you?tid=${transactionId}`);
            });

          },
          prefill: {
            name: data.name,
            email: data.email,
            contact: data.phoneNumber,
          },
          notes: {
            transactionId,
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
      }

      // 3. PayPal (redirect flow)
      else if (data.gateway === "paypal") {
        dispatch(showModal({ type: "paypalModal", data, transactionId, paypal_plan_id }));
        setLoading(false)
      }

    } catch (error) {
      setLoading(false)
      console.error("Payment Error:", error);
      toast.dismiss();
      toast.error("Something went wrong during payment.");
    }
  };


  return (
    <div className="pt-24 pb-32 px-4 text-gray-800 bg-white">
      <div className="max-w-5xl mx-auto space-y-16 text-center">
        {/* <div id="paypal-button-container" className="mt-4" /> */}
        <H1 title={heading} />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-base md:text-lg leading-relaxed max-w-2xl mx-auto text-gray-700"
        >
          {subText}
        </motion.p>


        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md mx-auto">
          <FormInput
            control={control}
            name="name"
            placeholder="Enter your full name"
            isRequired
            leftIcon={<User className="w-5 h-5 text-gray-500" />}
          />

          <FormInput
            control={control}
            name="phoneNumber"
            placeholder="Enter phone number"
            type="tel"
            isRequired
            leftIcon={<Phone className="w-5 h-5 text-gray-500" />}
          />

          <FormInput
            control={control}
            name="email"
            placeholder="Enter email (optional)"
            type="email"
            leftIcon={<Mail className="w-5 h-5 text-gray-500" />}
          />
          <FormInput
            control={control}
            name="amount"
            placeholder="Enter amount"
            type="number"
            isRequired
            leftIcon={<IndianRupee className="w-5 h-5 text-gray-500" />}
          />
                    <div className="w-full flex items-center justify-between gap-x-2">
            {buttonArray.map((item, index) => (
              <button
                onClick={()=>setValue('amount',item)}
                key={index}
                className="flex-1 bg-primary text-white px-4 py-1 rounded-sm shadow cursor-pointer text-center"
              >
                {item}
              </button>
            ))}
          </div>
          <button
            onClick={()=>setValue('amount','')}
            className="flex-1 bg-primary text-white px-4 py-1 rounded-sm shadow cursor-pointer text-center"
          >
            Enter Amount
          </button>
          <div className="w-full">
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Select Payment Gateway
            </label>

            <div className="flex flex-col gap-3 mt-2">
              <label className="flex flex-wrap items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  value="razorpay"
                  {...register("gateway")}
                  defaultChecked
                  className="form-radio text-primary focus:ring-fuchsia-500"
                />
                <span className="text-gray-700 text-sm leading-snug max-w-sm">
                  Razorpay (UPI / Cards / NetBanking / Intl Cards)
                </span>
              </label>

              <label className="flex flex-wrap items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  value="paypal"
                  {...register("gateway")}
                  className="form-radio text-primary focus:ring-fuchsia-500"
                />
                <span className="text-gray-700 text-sm leading-snug max-w-sm">
                  PayPal (Intl Only)
                </span>
              </label>
            </div>
          </div>
          <FormButton
            title={`Proceed to Pay (${paymentType === 'recurring' ? 'Monthly' : 'One Time'})`}
            type="submit"
            loading={loading}
          />
        </form>
      </div>
      {/* <p className="text-center pt-10">want to cancel a susbscription, Clikc here</p> */}
    </div>
  );
}

import { hideModal } from '@/store/Modal';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';

export default function PaypalModal({ donationData, trxId, paypalPlanId }) {
  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    const container = document.getElementById("paypal-button-container");
    if (!window.paypal || !container || container.hasChildNodes()) return;

    const isRecurring = donationData.type === 'recurring';

    const paypalButtonsInstance = window.paypal.Buttons({
      style: {
        layout: 'vertical',
        color: 'gold',
        shape: 'pill',
        label: 'paypal',
      },

      ...(isRecurring
        ? {
            // Recurring: Use subscription flow
            createSubscription: function (data, actions) {
              return actions.subscription.create({
                plan_id: paypalPlanId, // Make sure you pass this from backend
              });
            },
            onApprove: async function (data) {
              toast.loading("Processing Payment...", { duration: 3000 });
              await fetch("/api/payment/verify/paypal", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  subscriptionID: data.subscriptionID,
                  transactionId: trxId,
                  type: 'recurring',
                }),
              }).then(() => {
                dispatch(hideModal());
                toast.success("Payment successful!");
                router.replace(`/thank-you?tid=${trxId}`);
              });
            },
          }
        : {
            // One-time: Use order flow
            createOrder: function (data, actions) {
              return actions.order.create({
                purchase_units: [
                  {
                    amount: {
                      value: parseFloat(donationData.amount).toFixed(2),
                    },
                  },
                ],
                payer: {
                  name: {
                    given_name: donationData.name,
                  },
                  email_address: donationData.email,
                },
              });
            },
            onApprove: async function (data, actions) {
              const details = await actions.order.capture();
              await fetch("/api/payment/verify/paypal", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  orderID: data.orderID,
                  transactionId: trxId,
                  details,
                  type: 'onetime',
                }),
              }).then(() => {
                dispatch(hideModal());
                toast.success("One-time payment successful!");
                router.replace(`/thank-you?tid=${trxId}`);
              });
            },
          }),

      onError: function (err) {
        console.error(err);
        toast.error("Something went wrong with PayPal.");
      },
    });

    paypalButtonsInstance.render("#paypal-button-container");

    return () => {
      container.innerHTML = "";
    };
  }, [donationData.amount, donationData.email, donationData.name, donationData.type, paypalPlanId]);

  return <div id="paypal-button-container" className="mt-4" />;
}

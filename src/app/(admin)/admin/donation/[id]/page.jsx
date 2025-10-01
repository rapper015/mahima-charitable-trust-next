'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

export default function DonationDetailPage() {
  const { id } = useParams();
  const [donation, setDonation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;

    const fetchDonation = async () => {
      try {
        const res = await fetch(`/api/donation?id=${id}`);
        const data = await res.json();

        if (!res.ok) throw new Error(data.message || 'Failed to fetch');

        setDonation(data.donation);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDonation();
  }, [id]);

  if (loading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-red-500">Error: {error}</div>;
  if (!donation) return <div className="p-4">No donation found.</div>;

  return (
    <div className="w-full mx-auto mt-6 p-4 bg-white shadow rounded-lg">
      <h1 className="text-2xl font-bold mb-4">Donation Details</h1>
      <div className="space-y-2">
        <p><strong>Name:</strong> {donation.name}</p>
        <p><strong>Email:</strong> {donation.email}</p>
        <p><strong>Phone:</strong> {donation.phoneNumber}</p>
        <p><strong>Amount:</strong> ₹{donation.amount} {donation.currency}</p>
        <p><strong>Payment Type:</strong> {donation.paymentType}</p>
        <p><strong>Gateway:</strong> {donation.gateway}</p>
        <p><strong>Status:</strong> {donation.status}</p>
        <p><strong>Transaction ID:</strong> {donation.transactionId || 'N/A'}</p>

        {/* Razorpay IDs */}
        {donation.gateway === 'razorpay' && (
          <>
            <p><strong>Razorpay Order ID:</strong> {donation.razorpay_order_id || 'N/A'}</p>
            <p><strong>Razorpay Payment ID:</strong> {donation.razorpay_payment_id || 'N/A'}</p>
            <p><strong>Razorpay Signature:</strong> {donation.razorpay_signature || 'N/A'}</p>
            <p><strong>Razorpay Subscription ID:</strong> {donation.razorpay_subscription_id || 'N/A'}</p>
            <p><strong>Razorpay Plan ID:</strong> {donation.razorpay_plan_id || 'N/A'}</p>
          </>
        )}

        {/* PayPal IDs */}
        {donation.gateway === 'paypal' && (
          <>
            <p><strong>PayPal Order ID:</strong> {donation.paypal_order_id || 'N/A'}</p>
            <p><strong>PayPal Subscription ID:</strong> {donation.paypal_subscription_id || 'N/A'}</p>
            <p><strong>PayPal Plan ID:</strong> {donation.paypal_plan_id || 'N/A'}</p>
          </>
        )}

        <p className="text-sm text-gray-500 mt-4">
          Submitted on: {new Date(donation.createdAt).toLocaleString()}
        </p>
      </div>
    </div>
  );
}

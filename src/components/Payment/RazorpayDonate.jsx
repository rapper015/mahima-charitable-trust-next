'use client'

import { IndianRupee } from 'lucide-react'

export default function RazorpayDonate() {
  return (
    <div className="bg-fuchsia-50 p-8 rounded-2xl shadow-lg">
      <IndianRupee className="text-primary mb-4 mx-auto" size={32} />
      <h3 className="text-xl font-bold text-primary mb-2">Give via Razorpay</h3>
      <p className="text-gray-600 mb-6">
        Support us securely through Razorpay using UPI, cards, or net banking.
      </p>
      <a
        href="https://rzp.io/l/YOUR-RAZORPAY-LINK"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-primary-hover transition"
      >
        Donate with Razorpay
      </a>
    </div>
  )
}

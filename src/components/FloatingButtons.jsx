// components/FloatingButtons.tsx
'use client'

import { Phone, Heart, HeartHandshake } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function FloatingButtons() {
    const upiLink = `upi://pay?pa=9903361781@icici`
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      {/* Donate Button */}
      <Link
        href="/give"
        className="bg-primary hover:bg-primary-hover text-white p-4 rounded-full shadow-lg transition md:flex hidden  items-center justify-center"
        aria-label="Donate"
      >
        <HeartHandshake className="w-5 h-5" />
      </Link>

      {/* Donate Button UPI*/}
      <Link
        href={upiLink}
        className="bg-primary hover:bg-primary-hover text-white p-4 rounded-full shadow-lg transition md:hidden flex items-center justify-center"
        aria-label="Donate"
      >
        <HeartHandshake className="w-5 h-5" />
      </Link>

      {/* Call Button */}
      {/* <a
        href="tel:+919876543210" // Replace with your number
        className="bg-primary hover:bg-primary-hover text-white p-4 rounded-full shadow-lg transition flex items-center justify-center"
        aria-label="Call Us"
      >
        <Phone className="w-5 h-5" />
      </a> */}
    </div>
  )
}

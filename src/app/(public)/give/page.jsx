'use client'

import PaypalDonate from '@/components/Payment/PaypalDonate'
import RazorpayDonate from '@/components/Payment/RazorpayDonate'
import H1 from '@/components/Typo/H1'
import { motion } from 'framer-motion'
import { HeartHandshake, HandCoins } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function GivePage() {
  return (
    <div className="pt-24 pb-32 px-4 text-gray-800 bg-white">
      <div className="max-w-5xl mx-auto space-y-16 text-center">

        <H1 title={"Support Mahima Charitable Trust"}/>

        {/* Why Give Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-lg md:text-xl leading-relaxed max-w-3xl mx-auto text-gray-700"
        >
          Your support enables us to reach more lives, serve our community, and help those in need. Whether it's education support, healthcare assistance, or community development programs — your generosity makes it all possible.
        </motion.p>

        {/* Donation Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-10"
        >
          {/* Donate Now */}
          <div className="bg-gradient-to-br from-fuchsia-100 to-white p-8 rounded-2xl shadow-lg border border-fuchsia-200 text-left">
            <HandCoins className="text-primary mb-4" size={36} />
            <h3 className="text-2xl font-bold text-primary mb-2">Donate Now</h3>
            <p className="text-gray-600 mb-6">
              Make a <strong>one-time donation</strong> to support our charitable activities and community programs.
            </p>
            <Link
        href='/give/donate?type=one-time'
        className="inline-block bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-primary-hover transition"
      >
        Donate Now
      </Link>
          </div>

          {/* Become a Partner */}
          <div className="bg-gradient-to-br from-fuchsia-100 to-white p-8 rounded-2xl shadow-lg border border-fuchsia-200 text-left">
            <HeartHandshake className="text-primary mb-4" size={36} />
            <h3 className="text-2xl font-bold text-primary mb-2">Become a Partner</h3>
            <p className="text-gray-600 mb-6">
              Become a <strong>monthly supporter</strong> and help us consistently serve the community.
            </p>
            <Link
        href='/give/donate?type=recurring'
        className="inline-block bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-primary-hover transition"
      >
        Become Partner
      </Link>
          </div>
        </motion.div>
        {/* QR Code Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row items-center justify-center gap-10 pt-20 px-4"
        >
          {/* Text Info */}
          <div className="max-w-md text-center lg:text-left">
            <h4 className="text-2xl font-bold text-primary mb-2">
              Prefer Scanning?
            </h4>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              You can also make a donation by scanning this QR code with any UPI or payment app.
              It's fast, secure, and easy.
            </p>
          </div>

          {/* QR Image */}
          <div className="flex-shrink-0">
            <Image
              width={200}
              height={600}
              src="/phone_qr.png" // replace with your real image path
              alt="Scan to Donate"
              className="h-[50vh] md:h-[80vh] w-full"
            />
          </div>
        </motion.div>

        {/* Thank You */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-md text-gray-600 pt-10"
        >
          We deeply thank you for supporting our cause. Your generosity makes a real difference in the community.
        </motion.p>
      </div>
    </div>
  )
}

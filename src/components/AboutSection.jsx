'use client'

import { motion } from 'framer-motion'
import H1 from './Typo/H1'
import Link from 'next/link'
import Button from './Button/Button'
import Image from 'next/image'

export default function AboutSection() {
  return (
    <div className="max-w-5xl mx-auto mt-14 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="bg-gradient-to-b from-gray-100 to-white rounded-2xl overflow-hidden flex flex-col md:flex-row items-center md:p-10"
      >
        {/* Text Content */}
        <div className="w-full md:w-2/3 p-8 text-center md:text-left">
          <H1 title={'About Our Trust'} />
          <p className="text-base md:text-lg text-gray-700 mb-6 leading-relaxed">
            Mahima Charitable Trust was established with a vision to serve the community and help those in need. Our trust is dedicated to various charitable activities including education support, healthcare assistance, and social welfare programs.

            We believe in making a positive impact in the lives of people across Belur and surrounding areas through our various initiatives and community service programs.
          </p>
          <Link href={'/about'}><Button title={'Read More'} /></Link>
        </div>

        {/* Image */}
        <div className="w-full md:w-1/2">
          <div className="relative w-full h-[28rem] md:h-[30rem] rounded-2xl overflow-hidden">
            <Image
              src="/mahima.jpg"
              alt="Trust Activities"
              fill
              className="object-cover object-top rounded-2xl"
              priority
            />
          </div>
        </div>
      </motion.div>
    </div>
  )
}

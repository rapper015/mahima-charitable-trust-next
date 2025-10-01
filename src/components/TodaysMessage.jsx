'use client'

import { motion } from 'framer-motion'
import Button from './Button/Button'
import H1 from './Typo/H1'
import Link from 'next/link'

export default function TodaysMessage({ message }) {
  return (
      <div className="max-w-5xl flex items-center justify-between flex-col gap-4 mx-auto mt-14 px-4">
        <H1 title={"Today's Inspiration"} />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-gradient-to-b from-gray-100 to-white rounded-2xl p-8 relative"
        >
          <p className="text-base sm:text-lg md:text-xl font-heading text-gray-700 leading-relaxed italic text-center">
            “{message?.passageReference}”
          </p>
          <span className="block mt-4 text-right font-semibold text-primary text-sm sm:text-base">
            — {message?.scripture}
          </span>
        </motion.div>

        {/* ✅ Read More Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Link href="/message/weekly" className="inline-block"><Button title={'Read More'} /></Link>
        </motion.div>
      </div>
  )
}

"use client"
import { motion } from 'framer-motion'
import React from 'react'
import H1 from '../Typo/H1'

export default function Message({message,title}) {

  return (
    <section
          id="todays-message"
          className="py-20 px-4 text-center"
        >
          <div className="max-w-6xl flex items-center justify-between flex-col gap-4 mx-auto">
            <H1 title={title}/>
    
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-b from-gray-100 to-white rounded-2xl p-8 relative"
            >
              <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed italic">
                “{message?.passageReference}”
              </p>
              <span className="block mt-4 text-right font-semibold text-primary text-sm sm:text-base">
                — {message?.scripture}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="p-8 relative"
            >
              <p className="text-base sm:text-lg md:text-xl whitespace-pre-line text-left text-gray-700 leading-relaxed">
                {message?.sermonBody}
              </p>
              <p className="text-base sm:text-lg md:text-xl whitespace-pre-line text-left text-gray-700 leading-relaxed mt-4">
                <strong>Prayer</strong>
              </p>
              <p className="text-base sm:text-lg md:text-xl whitespace-pre-line text-left text-gray-700 leading-relaxed">
                {message?.prayerPoint}
              </p>
            </motion.div>
          </div>
        </section>
  )
}

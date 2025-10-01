'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function AboutBlock({
  title,
  text,
  image,
  reverse = false,
  link,
  buttonText,
}) {
  return (
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className={`bg-fuchsia-100 p-10 rounded-2xl overflow-hidden flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'
          } items-center`}
      >
        {/* Text */}
        <div className="w-full md:w-2/3 p-8 text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-primary mb-4 uppercase">
            {title}
          </h2>
          <p className="text-base md:text-lg text-gray-700 mb-6 leading-relaxed">
            {text}
          </p>
          {link && (
            <a
              href={link}
              className="inline-block bg-primary text-white px-6 py-3 rounded-full font-semibold shadow hover:bg-primary-hover transition uppercase text-sm tracking-wide"
            >
              {buttonText || 'Read More'}
            </a>
          )}
        </div>

        {/* Image */}
        <div className="w-full md:w-1/2">
          <div className="relative w-full h-64 md:h-full rounded-2xl overflow-hidden">
            <Image
              src={image || '/fallback.jpg'}
              alt={title || 'Image'}
              fill
              className="object-cover object-center rounded-2xl"
            />
          </div>
        </div>
      </motion.div>
    </div>
  )
}

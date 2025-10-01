'use client'

import { motion } from 'framer-motion'
import Button from './Button/Button'
import Link from 'next/link'
import H1 from './Typo/H1'

export default function HeroSection() {
  return (
    <section
      className="relative text-white min-h-[80vh] flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          'url(https://images.pexels.com/photos/6994870/pexels-photo-6994870.jpeg)',
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 text-center px-4 w-full max-w-6xl mx-auto">
        <H1 title={"Making a Difference in Our Community"} inverted={true} />

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-base sm:text-lg md:text-xl mb-8 max-w-2xl mx-auto"
        >
          Join us in serving the community and helping those in need.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          {/* <Link
            href="https://www.youtube.com/@kingsgloryministry"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button title={'Watch Videos'} inverse={true} />
          </Link> */}
        </motion.div>
      </div>
    </section>
  )
}

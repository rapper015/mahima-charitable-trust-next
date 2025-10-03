'use client';

import { motion } from 'framer-motion';
import H1 from './Typo/H1';
import Link from 'next/link';
import Button from './Button/Button';
import images from '../data/homeImage'
import Image from 'next/image';

export default function Gallery() {

  return (
    <section id="gallery" className="py-20 px-4 text-center relative bg-white">
      <div className="mx-auto w-full relative z-10">
        <H1 title="Community Development" />

        {/* Grid of images */}
        <div className="columns-1 md:columns-3 gap-2 space-y-2 mt-10 relative z-10">
          {images.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-xl shadow-md break-inside-avoid"
            >
              <div className="relative w-full overflow-hidden">
                <Image
                  src={item?.image || '/fallback.jpg'}
                  alt={`Gallery image ${index + 1}`}
                  width={0}
                  height={0}
                  sizes="100vw"
                  style={{ width: '100%', height: 'auto' }}
                  className="object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Fade Overlay */}
        <div className="absolute bottom-0 left-0 w-full h-[100vh] bg-gradient-to-t from-white to-transparent pointer-events-none z-20" />

        {/* Show More Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 relative z-30"
        >
          <Link href={'/gallery'}><Button title={'Show More Images'} /></Link>
        </motion.div>
      </div>
    </section>
  );
}

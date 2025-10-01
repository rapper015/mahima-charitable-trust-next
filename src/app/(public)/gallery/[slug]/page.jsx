"use client";
import React from 'react'
import galleryData from "../../../../data/gallery";
import { motion } from "framer-motion";
import H1 from '@/components/Typo/H1';
import Image from 'next/image';

export default function Page({ params }) {

    const { slug } = params;
    const data = galleryData.find((f) => f.route === slug);

    return (
        <div className="pt-24 pb-32 px-4 text-gray-800 bg-white">
            <div className="w-full mx-auto text-center space-y-16">
                <H1 title={data.title} />

                <div className="columns-1 md:columns-3 gap-2 space-y-2 mt-10 relative z-10">
                    {data?.images.map((item, index) => (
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
            </div>
        </div>
    )
}

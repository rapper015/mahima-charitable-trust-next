"use client";

import React, { useState } from "react";
import H1 from "@/components/Typo/H1";
import { motion } from "framer-motion";
import galleryData from "../../../data/gallery";
import Link from "next/link";
import Image from "next/image";

const MotionImage = motion(Image);


export default function Page() {
    return (
        <div className="pt-24 pb-32 px-4 text-gray-800 bg-white">
            <div className="max-w-7xl mx-auto text-center space-y-16">
                <H1 title="Gallery" />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-24 mt-24">
                    {galleryData.map((item, index) => (
                        <GalleryCard data={item} key={index} />
                    ))}
                </div>
            </div>
        </div>
    );
}

const GalleryCard = ({ data }) => {
    const [hovered, setHovered] = useState(false);

    return (
        <Link href={`gallery/${data.route}`}>
            <div
                className="relative w-full max-w-md mx-auto h-80 cursor-pointer"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
            >
                {/* Bottom Image (Static, just rotated) */}
                <div className="absolute top-0 left-0 w-full h-full rounded-2xl shadow-lg z-0 overflow-hidden rotate-[-6deg]">
                    <Image
                        src={data?.thumbnail[2] || '/fallback.jpg'}
                        alt="Layer 3"
                        fill
                        className="object-cover rounded-2xl"
                        loading="lazy"
                    />
                </div>

                {/* Middle Image (Slight motion) */}
                <div className="absolute top-0 left-0 w-full h-full rounded-2xl shadow-xl z-10 overflow-hidden">
                    <MotionImage
                        src={data?.thumbnail[1] || '/fallback.jpg'}
                        alt="Layer 2"
                        fill
                        className="object-cover rounded-2xl"
                        loading="lazy"
                        animate={{
                            x: hovered ? -10 : 0,
                            rotate: hovered ? 4 : 2,
                        }}
                        transition={{ type: "spring", stiffness: 150, damping: 20 }}
                        style={{ willChange: "transform" }}
                    />
                </div>

                {/* Top Image (Moves more on hover) */}
                <div className="absolute top-0 left-0 w-full h-full z-20 rounded-2xl shadow-2xl overflow-hidden">
                    <MotionImage
                        src={data?.thumbnail[0] || '/fallback.jpg'}
                        alt="Layer 1"
                        fill
                        className="object-cover object-top rounded-2xl"
                        loading="lazy"
                        animate={{
                            x: hovered ? 10 : 0,
                            rotate: hovered ? 0 : -2,
                        }}
                        transition={{ type: "spring", stiffness: 150, damping: 18 }}
                        style={{ willChange: 'transform' }}
                    />
                </div>
            </div>
            <p className="mt-12 font-semibold">{data?.title}</p>
        </Link>
    );
};

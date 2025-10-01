'use client';
import Image from 'next/image';
import React from 'react';

export default function Banner() {
  return (
    <div className="relative w-full flex items-center justify-center">
      <div className="relative w-full h-auto aspect-[16/9]">
        <Image
          src="https://plus.unsplash.com/premium_photo-1690576834450-f9c9c88802b9?q=80&w=2690&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Upcoming Program Banner"
          fill
          className="object-contain"
          priority
        />
      </div>
    </div>
  );
}

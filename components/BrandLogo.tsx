import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface BrandLogoProps {
  className?: string;
  imageClassName?: string;
  showTagline?: boolean;
}

export default function BrandLogo({ className = '', imageClassName = '', showTagline = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={`group inline-flex flex-col focus:outline-none focus:ring-2 focus:ring-[#6a3ba2]/50 rounded-xl transition-all duration-200 ${className}`}
      aria-label="iptvltd - Home"
    >
      <div className="relative inline-flex items-center">
        <Image
          src="/logo-iptvltd.png"
          alt="iptvltd — Fast Global Streaming"
          width={860}
          height={260}
          priority
          unoptimized
          className={`relative h-9 sm:h-10 md:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105 ${imageClassName}`}
        />
      </div>

      {showTagline && (
        <span className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase mt-1.5">
          Fast Global Streaming • USA &amp; Worldwide
        </span>
      )}
    </Link>
  );
}

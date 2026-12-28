'use client';

import React, { useState } from 'react';

interface ActorImageProps {
  src: string;
  name: string;
  className?: string;
}

export default function ActorImage({ src, name, className }: ActorImageProps) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <img
      src={imgSrc}
      alt={`${name} — Cast member on iptvltd`}
      loading="lazy"
      onError={() => {
        setImgSrc(
          `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=111925&color=6a3ba2&bold=true`
        );
      }}
      className={className}
    />
  );
}

import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function MediaImage({ src, alt, className = '', fallbackLabel }: MediaImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F2ECE4] via-[#FAF7F2] to-[#F3E3E5] text-[#6B5A4E] p-4 text-center ${className}`}
      >
        <Sparkles className="w-6 h-6 text-[#8C4A56] mb-2" aria-hidden="true" />
        <span className="font-display text-base font-medium text-[#2A211C]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

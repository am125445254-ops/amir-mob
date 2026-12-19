import { Smartphone } from 'lucide-react';
import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  darkFallback?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  darkFallback = false,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 rounded-md p-4 text-center ${
          darkFallback
            ? 'bg-navy/90 text-light-inverse-on-surface'
            : 'bg-light-surface-container text-light-outline'
        } ${className}`}
        role="img"
        aria-label={alt}
      >
        <Smartphone className="w-9 h-9 opacity-70" strokeWidth={1.6} />
        <span className="text-xs font-medium leading-tight max-w-[160px] truncate">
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
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

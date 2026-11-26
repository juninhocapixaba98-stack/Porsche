import { useState } from 'react';
import { Car } from 'lucide-react';

interface SafeMediaProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  fallbackTitle?: string;
}

export function SafeMedia({
  src,
  alt,
  className = 'w-full h-full object-cover',
  eager = false,
  fallbackTitle,
}: SafeMediaProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[200px] flex flex-col items-center justify-center bg-gradient-to-br from-[#14171D] via-[#0E1015] to-[#090A0C] border border-white/10 p-6 text-center"
      >
        <Car className="w-8 h-8 text-[#9BA1A8] mb-3" strokeWidth={1.5} />
        <span className="text-sm font-medium text-[#F4F5F7]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

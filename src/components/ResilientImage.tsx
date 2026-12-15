import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackIcon?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'RIDDHI DIGITAL SERVICES',
  fallbackIcon = 'campaign',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-navy-deep to-brand-navy text-on-navy-deep p-6 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-4xl text-brand-yellow mb-2" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="font-headline text-sm font-bold tracking-wide">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  draggable?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  draggable = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-2 bg-surface-muted text-muted-slate px-4 text-center"
      >
        <ImageOff className="w-6 h-6 text-primary/70" aria-hidden="true" />
        <span className="text-xs font-medium">{fallbackLabel ?? alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      draggable={draggable}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

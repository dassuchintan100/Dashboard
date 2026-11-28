import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
  accentHex?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackIcon = 'hub',
  fallbackLabel = 'Telemetry Feed',
  accentHex = '#60a5fa',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center gap-1.5 bg-gradient-to-br from-[#0d111c] via-[#131826] to-[#090a0f] text-zinc-400 select-none"
        role="img"
        aria-label={alt}
      >
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center border border-zinc-700/60 bg-zinc-900/80"
          style={{ color: accentHex }}
        >
          <span className="material-symbols-outlined text-[20px]">{fallbackIcon}</span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
          {fallbackLabel}
        </span>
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

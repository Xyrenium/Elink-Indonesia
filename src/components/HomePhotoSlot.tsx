import { useState } from 'react';
import { Compass } from 'lucide-react';

interface HomePhotoSlotProps {
  src: string;
  alt: string;
  recommendedSize: string;
  aspectLabel: string;
  className?: string;
  imgClassName?: string;
  overlayClassName?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function HomePhotoSlot({
  src,
  alt,
  recommendedSize,
  aspectLabel,
  className = '',
  imgClassName = 'h-full w-full object-cover',
  overlayClassName = '',
  loading = 'eager',
  decoding = 'async',
  fetchPriority = 'auto',
}: HomePhotoSlotProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#07172E] ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding={decoding}
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={imgClassName}
        />
      ) : (
        <div className="flex h-full w-full min-h-[220px] flex-col items-center justify-center architectural-grid-dark bg-[#0A1E3B] p-6 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded border border-[#C8962E]/50 bg-[#07172E] text-[#E5BE5E]">
            <Compass className="h-6 w-6" />
          </div>
          <p className="font-mono text-xs text-[#E5BE5E]">{src}</p>
          <p className="mt-1.5 text-xs text-slate-300">
            Slot Foto Industri · {aspectLabel} · Rekomendasi {recommendedSize}
          </p>
        </div>
      )}
      {overlayClassName ? <div className={overlayClassName} aria-hidden="true" /> : null}
    </div>
  );
}

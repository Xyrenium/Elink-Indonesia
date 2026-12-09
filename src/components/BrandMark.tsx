import { useState } from 'react';

interface BrandMarkProps {
  onClick?: () => void;
}

export function BrandMark({ onClick }: BrandMarkProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-3 whitespace-nowrap shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5BE5E] rounded-sm cursor-pointer group"
      aria-label="ELINK - PT. Energi Lintang Kalima Beranda"
    >
      {!imgError ? (
        <img
          src="/elinklogo.png"
          alt="Logo ELINK"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-11 w-11 sm:h-12 sm:w-12 object-contain shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
        />
      ) : (
        <span className="relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#C8962E]/70 bg-[#0D2546] shadow-[0_0_16px_rgba(200,150,46,0.18)] transition-colors group-hover:border-[#F0CE75]">
          <svg
            viewBox="0 0 36 36"
            className="h-6 w-6"
            fill="none"
            aria-hidden="true"
          >
            <polygon
              points="18,3 31,10.5 31,25.5 18,33 5,25.5 5,10.5"
              stroke="url(#elinkGold)"
              strokeWidth="1.75"
            />
            <path
              d="M12.5 12.5H23.5M12.5 18H21M12.5 23.5H23.5"
              stroke="url(#elinkGold)"
              strokeWidth="2.1"
              strokeLinecap="square"
            />
            <defs>
              <linearGradient id="elinkGold" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                <stop stopColor="#B8841E" />
                <stop offset="0.5" stopColor="#F0CE75" />
                <stop offset="1" stopColor="#C8962E" />
              </linearGradient>
            </defs>
          </svg>
        </span>
      )}
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg sm:text-xl font-extrabold tracking-[0.14em] text-white leading-none whitespace-nowrap shrink-0">
          ELINK
        </span>
        <span className="mt-1 text-[10px] sm:text-[11px] font-medium tracking-wide text-[#E5BE5E] leading-none whitespace-nowrap shrink-0">
          PT. Energi Lintang Kalima
        </span>
      </span>
    </button>
  );
}

import React from 'react';

interface BrandMarkProps {
  compact?: boolean;
  showPro?: boolean;
  onClick?: () => void;
}

export const SinanBrandMark: React.FC<BrandMarkProps> = ({
  compact = false,
  showPro = false,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex flex-col items-start text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB96E] rounded-md px-1 py-0.5 cursor-pointer shrink-0"
      aria-label="Sinan Pro Graphics and Printing Press"
    >
      <div className="flex items-start gap-1 leading-none">
        <span
          className={`font-display italic font-semibold tracking-[0.04em] gold-gradient-text transition-opacity group-hover:opacity-90 ${
            compact ? 'text-2xl sm:text-[1.7rem]' : 'text-3xl sm:text-[2.35rem]'
          }`}
          style={{ lineHeight: 0.95 }}
        >
          SINAN
        </span>
        {showPro && (
          <sup className="font-display italic font-bold text-[11px] sm:text-xs tracking-[0.06em] lowercase text-[#F5DFAC] -mt-0.5 select-none">
            pro
          </sup>
        )}
      </div>
      <span
        className={`font-display uppercase tracking-[0.14em] text-[#E6C88A] font-medium whitespace-nowrap ${
          compact ? 'text-[9px] mt-1' : 'text-[10px] sm:text-[11px] mt-1'
        }`}
      >
        GRAPHICS &amp; PRINTING PRESS
      </span>
      {!compact && (
        <div className="w-full mt-1 flex flex-col items-center">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#DFB96E]/80 to-transparent" />
          <span className="mt-1 text-[8px] sm:text-[8.5px] tracking-[0.2em] text-[#E8DCCF]/85 uppercase whitespace-nowrap">
            CREATIVITY • QUALITY • EXCELLENCE
          </span>
        </div>
      )}
    </button>
  );
};

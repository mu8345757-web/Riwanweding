import React from 'react';
import type { WeddingConfig } from '../data/weddingData';

interface GrandReceptionProps {
  config: WeddingConfig;
}

export const GrandReception: React.FC<GrandReceptionProps> = ({ config }) => {
  return (
    <section id="reception" className="py-12 sm:py-20 px-4 flex justify-center">
      <div
        className="relative w-full max-w-[440px] md:max-w-[540px] rounded-[24px] p-3.5 sm:p-4 shadow-[0_26px_55px_-16px_rgba(78,12,30,0.45)]"
        style={{
          background:
            'linear-gradient(155deg, #7B142E 0%, #5D0C20 55%, #460716 100%)',
        }}
      >
        {/* Outer gold frame */}
        <div className="border border-[#D4AF37]/65 rounded-[18px] p-1.5">
          {/* Inner hairline gold frame */}
          <div className="relative border border-[#D4AF37]/35 rounded-[14px] px-6 py-10 sm:px-10 sm:py-12 text-center text-[#F9EDF0]">
            {/* Corner ornaments */}
            <span className="absolute top-2 left-2 w-3 h-3 border-t border-l border-[#E5C76B]/80" />
            <span className="absolute top-2 right-2 w-3 h-3 border-t border-r border-[#E5C76B]/80" />
            <span className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-[#E5C76B]/80" />
            <span className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-[#E5C76B]/80" />

            <p className="font-body text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#E8CC7D]">
              You Are Invited To The
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-medium text-[#FFF8F2]">
              Grand Reception
            </h2>

            {/* Minimalist gold champagne flutes vector */}
            <div className="my-6 flex justify-center" aria-hidden="true">
              <svg viewBox="0 0 64 56" className="w-12 h-11" fill="none">
                <path
                  d="M22 10 L17 24 C16 28 20 32 24 31 C28 30 30 26 29 22 L25 10 Z"
                  stroke="#E8CC7D"
                  strokeWidth="1.6"
                  fill="#E8CC7D"
                  fillOpacity="0.18"
                />
                <path d="M23 31 L20 45 M15 46 L25 45" stroke="#E8CC7D" strokeWidth="1.6" strokeLinecap="round" />
                <path
                  d="M42 10 L38 22 C37 26 39 30 43 31 C47 32 51 28 50 24 L45 10 Z"
                  stroke="#E8CC7D"
                  strokeWidth="1.6"
                  fill="#E8CC7D"
                  fillOpacity="0.18"
                />
                <path d="M44 31 L47 45 M42 45 L52 46" stroke="#E8CC7D" strokeWidth="1.6" strokeLinecap="round" />
                <circle cx="33.5" cy="8" r="1.5" fill="#F7E5B7" />
                <circle cx="30" cy="5" r="1" fill="#F7E5B7" />
                <circle cx="37" cy="5.5" r="1" fill="#F7E5B7" />
              </svg>
            </div>

            <p className="font-display text-2xl sm:text-[26px] font-medium text-[#FFF8F2]">
              {config.receptionDate}
            </p>
            <p className="mt-2 font-body text-xs sm:text-sm text-[#F4D9DF]/90">
              {config.receptionTime}
            </p>
            <p className="mt-1 font-body text-xs sm:text-sm text-[#E8CC7D]/95 font-medium">
              {config.receptionVenue}
            </p>

            {/* Dress code box */}
            <div className="mt-7 inline-block border border-[#D4AF37]/60 px-5 py-2.5 rounded-md bg-black/15">
              <p className="font-body text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#F7E5B7] font-semibold">
                {config.receptionDressCode}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { ChevronDown } from 'lucide-react';
import type { WeddingConfig } from '../data/weddingData';
import { CoupleHeroBackdropSvg, GaneshaCrest } from './WeddingArtwork';

interface HeroArchProps {
  config: WeddingConfig;
  isRevealed: boolean;
  onScrollNext: () => void;
}

export const HeroArch: React.FC<HeroArchProps> = ({ config, isRevealed, onScrollNext }) => {
  return (
    <section
      id="invitation"
      className="relative min-h-[88vh] flex flex-col items-center justify-center px-4 pt-12 pb-10"
    >
      <div
        className={`relative w-full max-w-[430px] md:max-w-[520px] rounded-t-[260px] rounded-b-[28px] overflow-hidden shadow-[0_24px_60px_-18px_rgba(90,11,30,0.16)] border border-[#E5C76B]/45 bg-[#FBF2F4] transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isRevealed ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-[0.97]'
        }`}
      >
        {/* Atmospheric silhouette backdrop inside arch */}
        <div className="absolute inset-0 pointer-events-none">
          <CoupleHeroBackdropSvg />
        </div>

        {/* Inner gold hairline arch */}
        <div
          className="absolute inset-3 rounded-t-[248px] rounded-b-[20px] border border-[#D4AF37]/30 pointer-events-none"
          aria-hidden="true"
        />

        {/* Invitation copy */}
        <div className="relative z-10 flex flex-col items-center text-center px-6 sm:px-10 pt-12 pb-12 sm:pt-14 sm:pb-14">
          <GaneshaCrest className="w-12 h-12 sm:w-14 sm:h-14 mb-5" color="#B58942" />

          <p className="font-body text-[11px] tracking-[0.26em] uppercase text-[#5C313C] font-medium">
            Together with their families
          </p>

          <h1 className="mt-5 font-display text-5xl sm:text-6xl font-medium text-[#6B1026] tracking-tight leading-none">
            {config.groomName}
          </h1>
          <p className="mt-2 font-body text-[10px] tracking-[0.24em] uppercase text-[#6D4750]">
            Son of
          </p>
          <p className="mt-1 font-display text-base sm:text-lg text-[#381B22]">
            {config.groomParents}
          </p>

          <span
            className="my-4 font-display italic text-3xl text-[#B58942]"
            aria-label="and"
          >
            &amp;
          </span>

          <h2 className="font-display text-5xl sm:text-6xl font-medium text-[#6B1026] tracking-tight leading-none">
            {config.brideName}
          </h2>
          <p className="mt-2 font-body text-[10px] tracking-[0.24em] uppercase text-[#6D4750]">
            Daughter of
          </p>
          <p className="mt-1 font-display text-base sm:text-lg text-[#381B22]">
            {config.brideParents}
          </p>

          <div className="w-14 h-px bg-[#D4AF37]/55 my-6" />

          <p className="font-display italic text-lg sm:text-xl text-[#4A252E] max-w-xs leading-relaxed">
            request the pleasure of your company at their wedding
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={onScrollNext}
        className="mt-6 flex flex-col items-center gap-1.5 text-[#7A3546] hover:text-[#5A0B1E] transition-colors cursor-pointer min-h-[44px] px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#721128] rounded-lg"
      >
        <span className="font-body text-[10px] tracking-[0.28em] uppercase font-semibold">
          Scroll
        </span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </button>
    </section>
  );
};

import React from 'react';
import type { WeddingConfig } from '../data/weddingData';
import { GaneshaCrest } from './WeddingArtwork';

interface BookCoverProps {
  config: WeddingConfig;
  isOpening: boolean;
  onOpen: () => void;
}

export const BookCover: React.FC<BookCoverProps> = ({ config, isOpening, onOpen }) => {
  return (
    <div
      className={`fixed inset-0 z-40 flex flex-col items-center justify-center px-4 py-8 transition-opacity duration-700 ${
        isOpening ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      style={{
        background:
          'radial-gradient(circle at 50% 35%, #FCECF0 0%, #F8DCE3 55%, #F2CBD5 100%)',
      }}
    >
      <div className="perspective-1600 flex flex-col items-center">
        {/* Book container */}
        <button
          type="button"
          onClick={onOpen}
          aria-label="Tap the book to open the wedding invitation"
          className="group relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#721128] focus-visible:ring-offset-4 rounded-xl"
        >
          {/* Underlying parchment page preview (visible as cover swings open) */}
          <div className="relative w-[290px] sm:w-[340px] md:w-[360px] h-[410px] sm:h-[470px] rounded-r-xl rounded-l-[4px] bg-[#FAF1F3] shadow-[0_28px_60px_-15px_rgba(78,12,30,0.38)] border border-[#E5C76B]/40 flex flex-col items-center justify-center p-8">
            <GaneshaCrest className="w-12 h-12 opacity-60" color="#9E6F3A" />
            <p className="mt-4 font-display text-2xl italic text-[#721128]/75">
              {config.groomName} &amp; {config.brideName}
            </p>
          </div>

          {/* 3D Hinged Maroon Velvet Book Cover */}
          <div
            className="absolute inset-0 preserve-3d origin-left transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:[transform:rotateY(-8deg)]"
            style={isOpening ? { transform: 'rotateY(-145deg)' } : undefined}
          >
            {/* Front cover */}
            <div
              className="absolute inset-0 backface-hidden rounded-r-xl rounded-l-[4px] p-4 sm:p-5 flex flex-col items-center justify-center text-center shadow-[10px_24px_50px_-12px_rgba(58,8,21,0.55)]"
              style={{
                background:
                  'linear-gradient(145deg, #7A142D 0%, #5F0D21 52%, #470817 100%)',
              }}
            >
              {/* Subtle book spine crease on left */}
              <div
                className="absolute left-2.5 top-0 bottom-0 w-px bg-gradient-to-b from-black/20 via-white/15 to-black/30"
                aria-hidden="true"
              />

              {/* Outer gold border frame */}
              <div className="relative w-full h-full border border-[#D4AF37]/75 rounded-sm p-1.5 flex items-center justify-center">
                {/* Inner gold hairline frame */}
                <div className="relative w-full h-full border border-[#D4AF37]/45 flex flex-col items-center justify-center px-5 py-8">
                  {/* Corner L-brackets */}
                  <span className="absolute top-1.5 left-1.5 w-3 h-3 border-t border-l border-[#E5C76B]" />
                  <span className="absolute top-1.5 right-1.5 w-3 h-3 border-t border-r border-[#E5C76B]" />
                  <span className="absolute bottom-1.5 left-1.5 w-3 h-3 border-b border-l border-[#E5C76B]" />
                  <span className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b border-r border-[#E5C76B]" />

                  <GaneshaCrest className="w-16 h-16 sm:w-20 sm:h-20 mb-6" color="#E5C76B" />

                  <h1 className="font-crest text-xl sm:text-2xl tracking-[0.22em] text-[#F7E5B7] font-medium">
                    {config.bookTitle}
                  </h1>
                  <div className="w-10 h-px bg-[#D4AF37]/50 my-3.5" />
                  <p className="font-body text-[10px] sm:text-[11px] tracking-[0.28em] text-[#E9D19B]/90 uppercase">
                    {config.bookSubtitle}
                  </p>
                </div>
              </div>
            </div>

            {/* Inner left page back when flipping */}
            <div
              className="absolute inset-0 backface-hidden rounded-l-xl bg-[#F5E6EA] border border-[#D4AF37]/30 flex items-center justify-center"
              style={{ transform: 'rotateY(180deg)' }}
            >
              <span className="font-display italic text-lg text-[#721128]/50">
                With Blessings
              </span>
            </div>
          </div>
        </button>

        {/* Tap prompt below book */}
        <button
          type="button"
          onClick={onOpen}
          className="mt-8 flex flex-col items-center gap-3 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#721128] rounded-lg px-4 py-2"
        >
          <span className="relative flex items-center justify-center w-11 h-11 rounded-full bg-gradient-to-br from-[#A61B3B] to-[#6E0E24] shadow-md group-hover:scale-105 transition-transform">
            <span className="w-3.5 h-3.5 rounded-full border border-[#F7E5B7]/80" />
          </span>
          <span className="font-body text-[11px] tracking-[0.25em] text-[#7A3546] uppercase font-medium">
            Tap the book to open
          </span>
        </button>
      </div>
    </div>
  );
};

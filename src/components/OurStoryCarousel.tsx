import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { STORY_MOMENTS, type StoryMoment } from '../data/weddingData';
import { StorySceneIllustration } from './WeddingArtwork';

export const OurStoryCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollToSlide = (index: number) => {
    const clamped = Math.max(0, Math.min(STORY_MOMENTS.length - 1, index));
    setActiveIndex(clamped);
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let closestDist = Infinity;
    Array.from(track.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const elCenter = el.offsetLeft + el.offsetWidth / 2;
      const dist = Math.abs(elCenter - center);
      if (dist < closestDist) {
        closestDist = dist;
        closest = idx;
      }
    });
    setActiveIndex(closest);
  };

  return (
    <section id="our-story" className="py-16 sm:py-24 px-4 overflow-hidden">
      <div className="max-w-5xl mx-auto text-center">
        <p className="font-body text-[11px] tracking-[0.28em] uppercase text-[#8A4A5A] font-medium">
          Moments
        </p>
        <h2 className="mt-2 font-display text-4xl sm:text-5xl text-[#3E131E] font-medium">
          Our Story
        </h2>
      </div>

      <div className="relative max-w-5xl mx-auto mt-10">
        <button
          type="button"
          onClick={() => scrollToSlide(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Previous story moment"
          className="hidden md:flex items-center justify-center absolute left-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/90 border border-[#E5C76B]/50 text-[#6B1026] shadow-md hover:bg-[#6B1026] hover:text-white disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => scrollToSlide(activeIndex + 1)}
          disabled={activeIndex === STORY_MOMENTS.length - 1}
          aria-label="Next story moment"
          className="hidden md:flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/90 border border-[#E5C76B]/50 text-[#6B1026] shadow-md hover:bg-[#6B1026] hover:text-white disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar px-[11%] sm:px-[25%] md:px-[30%] py-4"
        >
          {STORY_MOMENTS.map((moment: StoryMoment, idx: number) => {
            const isActive = idx === activeIndex;
            return (
              <figure
                key={moment.id}
                onClick={() => scrollToSlide(idx)}
                className={`snap-center shrink-0 w-[260px] sm:w-[290px] rounded-t-[170px] rounded-b-[24px] bg-white p-2.5 border border-[#E5C76B]/45 transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'scale-100 opacity-100 shadow-[0_22px_45px_-16px_rgba(90,11,30,0.2)]'
                    : 'scale-[0.94] opacity-75 shadow-sm hover:opacity-95'
                }`}
              >
                <div className="relative h-[320px] sm:h-[345px] rounded-t-[160px] rounded-b-[16px] overflow-hidden bg-[#F7EBEE]">
                  <StorySceneIllustration scene={moment.scene} />
                  {moment.imageUrl && (
                    <img
                      src={moment.imageUrl}
                      alt={moment.caption}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover object-top"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  )}
                  {/* Floating caption strip */}
                  <figcaption className="absolute bottom-3 left-3 right-3 rounded-xl bg-white/92 backdrop-blur-xs px-4 py-2.5 text-center shadow-sm border border-[#E5C76B]/30">
                    <p className="font-display italic text-lg sm:text-xl text-[#3E131E] leading-tight">
                      {moment.caption}
                    </p>
                    <p className="font-body text-[10px] tracking-[0.16em] uppercase text-[#7B4B58] mt-0.5">
                      {moment.subtitle}
                    </p>
                  </figcaption>
                </div>
              </figure>
            );
          })}
        </div>

        <div className="mt-4 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2" role="tablist" aria-label="Our story moments">
            {STORY_MOMENTS.map((moment, idx) => (
              <button
                key={moment.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`View moment: ${moment.caption}`}
                onClick={() => scrollToSlide(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'w-6 bg-[#6B1026]'
                    : 'w-2 bg-[#6B1026]/25 hover:bg-[#6B1026]/50'
                }`}
              />
            ))}
          </div>
          <p className="font-body text-[10px] tracking-[0.24em] uppercase text-[#8A5B66] font-medium">
            &lsaquo; Swipe to see more &rsaquo;
          </p>
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FESTIVITIES, type FestivityEvent } from '../data/weddingData';
import { FestivityMotifIcon } from './WeddingArtwork';

const LOOPED_FESTIVITIES: FestivityEvent[] = [
  ...FESTIVITIES,
  ...FESTIVITIES,
  ...FESTIVITIES,
];

export const FestivitiesCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const isPausedRef = useRef(false);
  const manualPauseTimerRef = useRef<number | null>(null);
  const singleSetWidthRef = useRef(0);

  // Measure single set width and initialize scroll position into the middle copy
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateMetrics = () => {
      const setLen = FESTIVITIES.length;
      const firstOfSet0 = track.children[0] as HTMLElement | undefined;
      const firstOfSet1 = track.children[setLen] as HTMLElement | undefined;
      if (firstOfSet0 && firstOfSet1) {
        const setWidth = firstOfSet1.offsetLeft - firstOfSet0.offsetLeft;
        singleSetWidthRef.current = setWidth;
        if (track.scrollLeft === 0) {
          track.scrollLeft = setWidth;
        }
      }
    };

    updateMetrics();
    window.addEventListener('resize', updateMetrics);
    return () => window.removeEventListener('resize', updateMetrics);
  }, []);

  // Continuous live rolling loop via requestAnimationFrame
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    let rafId = 0;
    let lastTime = performance.now();
    let subPixelCarry = 0;
    const speedPxPerSec = 44;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const track = trackRef.current;
      const setWidth = singleSetWidthRef.current;

      if (track && setWidth > 0 && !isPausedRef.current) {
        subPixelCarry += speedPxPerSec * dt;
        const step = Math.floor(subPixelCarry);
        if (step >= 1) {
          track.scrollLeft += step;
          subPixelCarry -= step;
        }

        // Seamless infinite wrap-around
        if (track.scrollLeft >= setWidth * 2) {
          track.scrollLeft -= setWidth;
        } else if (track.scrollLeft <= setWidth * 0.25) {
          track.scrollLeft += setWidth;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    return () => {
      if (manualPauseTimerRef.current !== null) {
        window.clearTimeout(manualPauseTimerRef.current);
      }
    };
  }, []);

  const pauseTemporarily = (ms = 2200) => {
    isPausedRef.current = true;
    if (manualPauseTimerRef.current !== null) {
      window.clearTimeout(manualPauseTimerRef.current);
    }
    manualPauseTimerRef.current = window.setTimeout(() => {
      isPausedRef.current = false;
    }, ms);
  };

  const scrollToCard = (targetIndex: number) => {
    const len = FESTIVITIES.length;
    const normalized = ((targetIndex % len) + len) % len;
    setActiveIndex(normalized);
    pauseTemporarily(2400);

    const track = trackRef.current;
    if (!track) return;
    // Always target the middle set so there is plenty of room on both sides
    const card = track.children[len + normalized] as HTMLElement | undefined;
    if (card) {
      const targetLeft =
        card.offsetLeft - track.clientWidth / 2 + card.offsetWidth / 2;
      track.scrollTo({ left: targetLeft, behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;

    const setWidth = singleSetWidthRef.current;
    if (setWidth > 0 && isPausedRef.current) {
      if (track.scrollLeft >= setWidth * 2.15) {
        track.scrollLeft -= setWidth;
      } else if (track.scrollLeft <= setWidth * 0.25) {
        track.scrollLeft += setWidth;
      }
    }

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
    setActiveIndex(closest % FESTIVITIES.length);
  };

  return (
    <section id="festivities" className="py-16 sm:py-24 px-4 overflow-hidden">
      <div className="max-w-5xl mx-auto text-center">
        <p className="font-body text-[11px] tracking-[0.28em] uppercase text-[#8A4A5A] font-medium">
          Swipe Through The Celebrations
        </p>
        <h2 className="mt-2 font-display text-4xl sm:text-5xl text-[#3E131E] font-medium">
          Wedding Festivities
        </h2>
      </div>

      {/* Live Infinite Carousel Wrapper */}
      <div
        className="relative max-w-5xl mx-auto mt-10"
        onMouseEnter={() => {
          isPausedRef.current = true;
        }}
        onMouseLeave={() => {
          isPausedRef.current = false;
        }}
      >
        {/* Left/Right Navigation Buttons (infinite wrap) */}
        <button
          type="button"
          onClick={() => scrollToCard(activeIndex - 1)}
          aria-label="Previous festivity"
          className="hidden md:flex items-center justify-center absolute left-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/90 border border-[#E5C76B]/50 text-[#6B1026] shadow-md hover:bg-[#6B1026] hover:text-white transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => scrollToCard(activeIndex + 1)}
          aria-label="Next festivity"
          className="hidden md:flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/90 border border-[#E5C76B]/50 text-[#6B1026] shadow-md hover:bg-[#6B1026] hover:text-white transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Soft edge fade masks on desktop */}
        <div
          className="pointer-events-none hidden md:block absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-[#FDF0F3] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none hidden md:block absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-[#FDF0F3] to-transparent"
          aria-hidden="true"
        />

        <div
          ref={trackRef}
          onScroll={handleScroll}
          onTouchStart={() => {
            isPausedRef.current = true;
          }}
          onTouchEnd={() => {
            pauseTemporarily(1800);
          }}
          className="flex gap-5 overflow-x-auto no-scrollbar py-4"
        >
          {LOOPED_FESTIVITIES.map((event: FestivityEvent, idx: number) => {
            const logicalIdx = idx % FESTIVITIES.length;
            const isActive = logicalIdx === activeIndex;
            return (
              <article
                key={`${event.id}-${idx}`}
                onClick={() => scrollToCard(logicalIdx)}
                className={`shrink-0 w-[268px] sm:w-[295px] rounded-[26px] bg-white border border-[#E5C76B]/35 overflow-hidden transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'scale-100 opacity-100 shadow-[0_22px_45px_-16px_rgba(90,11,30,0.2)]'
                    : 'scale-[0.95] opacity-85 shadow-sm hover:opacity-100'
                }`}
              >
                {/* Warm themed gradient banner */}
                <div
                  className={`h-28 bg-gradient-to-br ${event.headerGradient} flex items-center justify-center relative`}
                >
                  <div className="shadow-sm rounded-full">
                    <FestivityMotifIcon motif={event.motif} />
                  </div>
                </div>

                {/* Event details */}
                <div className="px-5 pt-5 pb-6 text-center">
                  <p className="font-body text-[10px] tracking-[0.22em] uppercase text-[#7B4B58] font-medium">
                    {event.dateTime}
                  </p>
                  <h3 className="mt-1.5 font-display text-3xl font-medium text-[#3E131E]">
                    {event.title}
                  </h3>
                  <p className="mt-1 font-body text-xs text-[#6B4A53]">
                    {event.venue}
                  </p>

                  {/* Dress Code Box */}
                  <div className="mt-5 flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#FBF4F6] border border-[#E5C76B]/35 text-left">
                    <span
                      className="w-8 h-8 rounded-lg shrink-0 border border-black/10 shadow-inner"
                      style={{ backgroundColor: event.swatchColor }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="font-body text-[9px] tracking-[0.2em] uppercase text-[#8A5B66] font-semibold">
                        Dress Code
                      </p>
                      <p className="font-body text-xs font-medium text-[#3E131E] truncate">
                        {event.dressCode}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Pagination Dots & Swipe Hint */}
        <div className="mt-4 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2" role="tablist" aria-label="Wedding festivities">
            {FESTIVITIES.map((event, idx) => (
              <button
                key={event.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`View ${event.title}`}
                onClick={() => scrollToCard(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'w-6 bg-[#6B1026]'
                    : 'w-2 bg-[#6B1026]/25 hover:bg-[#6B1026]/50'
                }`}
              />
            ))}
          </div>
          <p className="font-body text-[10px] tracking-[0.24em] uppercase text-[#8A5B66] font-medium">
            &lsaquo; Swipe to see every function &rsaquo;
          </p>
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useRef, useState } from 'react';
import { CalendarPlus, Check, ExternalLink } from 'lucide-react';
import type { WeddingConfig } from '../data/weddingData';
import { downloadWeddingIcs, getGoogleCalendarUrl } from '../utils/weddingHelpers';

interface PullToRevealProps {
  config: WeddingConfig;
}

interface ConfettiPiece {
  id: number;
  left: number;
  top: number;
  tx: number;
  ty: number;
  rot: number;
  color: string;
  width: number;
  height: number;
}

const CONFETTI_COLORS = ['#721128', '#D4AF37', '#F2A7B8', '#E06C88', '#F7E5B7', '#9E2A47'];

function computeTimeLeft(isoDate: string) {
  const target = new Date(isoDate).getTime();
  const fallback = new Date('2032-02-12T22:30:00+04:00').getTime();
  const diff = Math.max(0, (Number.isNaN(target) ? fallback : target) - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export const PullToReveal: React.FC<PullToRevealProps> = ({ config }) => {
  const [isRevealed, setIsRevealed] = useState(false);
  const [dragProgress, setDragProgress] = useState(0); // 0 to 1
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(config.weddingIsoDate));
  const [calendarMenuOpen, setCalendarMenuOpen] = useState(false);
  const [icsDownloaded, setIcsDownloaded] = useState(false);

  const dragStartYRef = useRef<number | null>(null);
  const didDragRef = useRef(false);

  useEffect(() => {
    setTimeLeft(computeTimeLeft(config.weddingIsoDate));
    const interval = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(config.weddingIsoDate));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [config.weddingIsoDate]);

  const triggerConfetti = () => {
    const pieces: ConfettiPiece[] = Array.from({ length: 42 }, (_, idx) => {
      const angle = (Math.PI * 2 * idx) / 42 + (Math.random() - 0.5) * 0.4;
      const dist = 80 + Math.random() * 170;
      return {
        id: Date.now() + idx,
        left: 20 + Math.random() * 60,
        top: 25 + Math.random() * 35,
        tx: Math.cos(angle) * dist,
        ty: Math.sin(angle) * dist + 90,
        rot: (Math.random() - 0.5) * 680,
        color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
        width: 7 + Math.random() * 6,
        height: 5 + Math.random() * 8,
      };
    });
    setConfetti(pieces);
    window.setTimeout(() => setConfetti([]), 1900);
  };

  const completeReveal = () => {
    if (isRevealed) return;
    setDragProgress(1);
    setIsRevealed(true);
    triggerConfetti();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (isRevealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartYRef.current = e.clientY;
    didDragRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (isRevealed || dragStartYRef.current === null) return;
    const deltaY = Math.max(0, e.clientY - dragStartYRef.current);
    if (deltaY > 6) {
      didDragRef.current = true;
    }
    const progress = Math.min(1, deltaY / 165);
    setDragProgress(progress);
    if (progress >= 0.85) {
      dragStartYRef.current = null;
      completeReveal();
    }
  };

  const handlePointerUp = () => {
    if (isRevealed) return;
    if (!didDragRef.current || dragProgress >= 0.32) {
      completeReveal();
    } else {
      setDragProgress(0);
    }
    dragStartYRef.current = null;
    didDragRef.current = false;
  };

  const handleDownloadIcs = () => {
    downloadWeddingIcs(config);
    setIcsDownloaded(true);
    window.setTimeout(() => setIcsDownloaded(false), 2600);
    setCalendarMenuOpen(false);
  };

  const visibleProgress = isRevealed ? 1 : dragProgress;
  const scrollMaxHeight = Math.round(visibleProgress * 310);

  return (
    <section
      id="save-the-date"
      className="relative py-16 sm:py-24 px-4 flex flex-col items-center text-center overflow-hidden"
    >
      <p className="font-body text-[11px] tracking-[0.28em] uppercase text-[#8A4A5A] font-medium">
        Save The Date
      </p>
      <h2 className="mt-2 font-display text-4xl sm:text-5xl text-[#3E131E] font-medium">
        Pull to Reveal
      </h2>

      {/* Interactive Golden Scroll */}
      <div className="relative mt-10 w-full max-w-[360px] sm:max-w-[400px] flex flex-col items-center">
        {/* Confetti Burst Overlay */}
        {confetti.length > 0 && (
          <div className="absolute inset-0 pointer-events-none z-30 overflow-visible" aria-hidden="true">
            {confetti.map((piece) => (
              <span
                key={piece.id}
                className="absolute rounded-[2px] animate-confetti"
                style={
                  {
                    left: `${piece.left}%`,
                    top: `${piece.top}%`,
                    width: `${piece.width}px`,
                    height: `${piece.height}px`,
                    backgroundColor: piece.color,
                    '--tx': `${piece.tx}px`,
                    '--ty': `${piece.ty}px`,
                    '--rot': `${piece.rot}deg`,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        )}

        {/* Top Golden Scroll Rod */}
        <div
          className="relative z-20 w-full h-5 rounded-full flex items-center justify-between shadow-[0_6px_14px_rgba(125,86,25,0.28)]"
          style={{
            background:
              'linear-gradient(180deg, #F6E3A1 0%, #D9AC4A 48%, #9D7121 100%)',
          }}
        >
          <span className="w-4 h-7 -ml-1.5 rounded-full bg-gradient-to-b from-[#F9E8B2] via-[#C99A3B] to-[#8C6118] shadow" />
          <span className="w-4 h-7 -mr-1.5 rounded-full bg-gradient-to-b from-[#F9E8B2] via-[#C99A3B] to-[#8C6118] shadow" />
        </div>

        {/* Unrolling Parchment Body */}
        <div
          className="relative w-[88%] bg-[#FFFDFB] border-x border-[#DFC07A]/60 shadow-[0_18px_40px_-14px_rgba(90,11,30,0.14)] overflow-hidden transition-[max-height,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            maxHeight: isRevealed ? '340px' : `${scrollMaxHeight}px`,
            opacity: visibleProgress > 0.04 ? 1 : 0,
          }}
        >
          <div className="px-6 py-8 sm:py-10 flex flex-col items-center justify-center border-x border-[#D4AF37]/25 m-2">
            <p className="font-body text-xs tracking-[0.26em] uppercase text-[#7B4B58] font-medium">
              {config.weddingDayOfWeek}
            </p>
            <p className="mt-2 font-display text-7xl sm:text-8xl font-semibold text-[#6B1026] leading-none tabular-nums">
              {config.weddingDayNum}
            </p>
            <p className="mt-2 font-display text-3xl sm:text-4xl text-[#3E131E] font-medium">
              {config.weddingMonth}
            </p>
            <p className="mt-1 font-body text-sm tracking-[0.22em] text-[#7B4B58] tabular-nums">
              {config.weddingYear}
            </p>

            <div className="w-12 h-px bg-[#D4AF37]/60 my-4" />

            <p className="font-body text-xs sm:text-sm text-[#57343E] font-medium">
              {config.ceremonySummary}
            </p>
          </div>
        </div>

        {/* Bottom Rod (appears once scroll begins unrolling) */}
        <div
          className={`relative z-20 w-full h-4 rounded-full flex items-center justify-between shadow-[0_6px_14px_rgba(125,86,25,0.22)] transition-opacity duration-300 ${
            visibleProgress > 0.08 ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'
          }`}
          style={{
            background:
              'linear-gradient(180deg, #F6E3A1 0%, #D9AC4A 48%, #9D7121 100%)',
          }}
        >
          <span className="w-3.5 h-6 -ml-1 rounded-full bg-gradient-to-b from-[#F9E8B2] via-[#C99A3B] to-[#8C6118] shadow" />
          <span className="w-3.5 h-6 -mr-1 rounded-full bg-gradient-to-b from-[#F9E8B2] via-[#C99A3B] to-[#8C6118] shadow" />
        </div>

        {/* Draggable Silk Tassel */}
        <button
          type="button"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onClick={() => {
            if (!isRevealed) completeReveal();
          }}
          aria-label={isRevealed ? 'Wedding date revealed' : 'Drag or tap the tassel to reveal the wedding date'}
          className={`relative z-20 -mt-0.5 flex flex-col items-center touch-none select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#721128] rounded-lg px-4 py-1 ${
            isRevealed ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
          }`}
        >
          <span className="animate-tassel-sway flex flex-col items-center">
            {/* Gold hanging cord */}
            <span className="w-[2px] h-7 bg-gradient-to-b from-[#B7882D] to-[#E5C76B]" />
            {/* Gold bead cap */}
            <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#F7E5B7] via-[#D4AF37] to-[#8E6518] shadow-sm border border-[#721128]/20" />
            {/* Crimson silk tassel strands */}
            <span className="w-4 h-11 rounded-b-md bg-gradient-to-b from-[#8E1632] via-[#6B1026] to-[#470817] shadow-md flex justify-evenly px-0.5 pt-1">
              <span className="w-px h-full bg-[#D4AF37]/35" />
              <span className="w-px h-full bg-[#F5C4CF]/25" />
              <span className="w-px h-full bg-[#D4AF37]/35" />
            </span>
          </span>

          {!isRevealed && (
            <span className="mt-4 inline-flex items-center gap-1.5 font-body text-xs tracking-wide text-[#7A4452] bg-white/70 border border-[#E5C76B]/45 px-3.5 py-1.5 rounded-full shadow-xs">
              Drag the tassel down (or tap)
            </span>
          )}
        </button>
      </div>

      {/* Revealed Date Summary, Live Countdown & Add to Calendar */}
      <div
        className={`mt-7 flex flex-col items-center transition-all duration-700 ${
          isRevealed ? 'opacity-100 translate-y-0' : 'opacity-85 translate-y-1'
        }`}
      >
        <p className="font-display italic text-lg sm:text-xl text-[#522430]">
          See you on {config.weddingDayOfWeek.charAt(0) + config.weddingDayOfWeek.slice(1).toLowerCase()},{' '}
          {config.weddingDayNum} {config.weddingMonth} {config.weddingYear}!
        </p>

        {/* Live Countdown */}
        <div
          className="mt-5 grid grid-cols-4 gap-3 sm:gap-6 px-5 py-3.5 rounded-2xl bg-white/75 border border-[#E5C76B]/35 shadow-xs"
          aria-label="Countdown to the wedding"
        >
          {[
            { value: timeLeft.days, label: 'DAYS' },
            { value: timeLeft.hours, label: 'HRS' },
            { value: timeLeft.minutes, label: 'MIN' },
            { value: timeLeft.seconds, label: 'SEC' },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center min-w-[52px]">
              <span className="font-display text-2xl sm:text-3xl font-semibold text-[#5A0B1E] tabular-nums">
                {String(item.value).padStart(2, '0')}
              </span>
              <span className="font-body text-[10px] tracking-[0.2em] text-[#8A5B66] font-medium">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Add to Calendar Control */}
        <div className="relative mt-6">
          <button
            type="button"
            onClick={() => setCalendarMenuOpen((prev) => !prev)}
            className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[44px] rounded-full border border-[#6B1026]/35 bg-white/85 hover:bg-[#6B1026] text-[#6B1026] hover:text-white font-body text-xs tracking-[0.18em] uppercase font-semibold transition-colors shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#721128]"
          >
            {icsDownloaded ? (
              <>
                <Check className="w-4 h-4" />
                <span>Saved to Calendar</span>
              </>
            ) : (
              <>
                <CalendarPlus className="w-4 h-4" />
                <span>Add to Calendar</span>
              </>
            )}
          </button>

          {calendarMenuOpen && (
            <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-60 rounded-xl bg-white border border-[#E5C76B]/50 shadow-xl p-1.5 z-30 text-left">
              <button
                type="button"
                onClick={handleDownloadIcs}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-medium text-[#3E131E] hover:bg-[#FDF3F5] transition-colors cursor-pointer"
              >
                <span>Apple / Outlook (.ics)</span>
                <CalendarPlus className="w-3.5 h-3.5 text-[#721128]" />
              </button>
              <a
                href={getGoogleCalendarUrl(config)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setCalendarMenuOpen(false)}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-medium text-[#3E131E] hover:bg-[#FDF3F5] transition-colors"
              >
                <span>Google Calendar</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#721128]" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

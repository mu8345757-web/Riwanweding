import { useEffect, useRef, useState } from 'react';
import { BookOpen, VolumeX } from 'lucide-react';
import { DEFAULT_WEDDING_CONFIG } from './data/weddingData';
import { AmbientWeddingAudio } from './utils/weddingHelpers';
import { FallingPetalsLayer, FloralCornerGarland } from './components/WeddingArtwork';
import { BookCover } from './components/BookCover';
import { HeroArch } from './components/HeroArch';
import { PullToReveal } from './components/PullToReveal';
import { FestivitiesCarousel } from './components/FestivitiesCarousel';
import { OurStoryCarousel } from './components/OurStoryCarousel';
import { GrandReception } from './components/GrandReception';
import { LocationSection } from './components/LocationSection';
import { RsvpSection } from './components/RsvpSection';

export default function App() {
  const config = DEFAULT_WEDDING_CONFIG;

  const [bookOpened, setBookOpened] = useState(false);
  const [isOpeningAnim, setIsOpeningAnim] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const audioRef = useRef<AmbientWeddingAudio | null>(null);

  useEffect(() => {
    return () => {
      audioRef.current?.stop();
    };
  }, []);

  const handleOpenBook = () => {
    if (isOpeningAnim || bookOpened) return;
    setIsOpeningAnim(true);

    // Start gentle ambient wedding melody on user gesture
    if (!audioRef.current) {
      audioRef.current = new AmbientWeddingAudio();
    }
    audioRef.current.start();
    setIsMusicPlaying(true);

    window.setTimeout(() => {
      setBookOpened(true);
      setIsOpeningAnim(false);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }, 820);
  };

  const handleReplayBook = () => {
    setBookOpened(false);
    setIsOpeningAnim(false);
  };

  const toggleMusic = () => {
    if (!audioRef.current) {
      audioRef.current = new AmbientWeddingAudio();
    }
    if (isMusicPlaying) {
      audioRef.current.stop();
      setIsMusicPlaying(false);
    } else {
      audioRef.current.start();
      setIsMusicPlaying(true);
    }
  };

  const scrollToSaveTheDate = () => {
    const el = document.getElementById('save-the-date');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="relative min-h-screen overflow-x-hidden"
      style={{
        background:
          'linear-gradient(180deg, #FDF2F4 0%, #FCE9EE 26%, #FDF4F6 58%, #FAE8ED 100%)',
      }}
    >
      {/* Ambient falling rose petals */}
      <FallingPetalsLayer />

      {/* Closed 3D Book Cover Screen */}
      {!bookOpened && (
        <BookCover config={config} isOpening={isOpeningAnim} onOpen={handleOpenBook} />
      )}

      {/* Main Wedding Invitation Content */}
      <main
        className={`relative z-20 transition-opacity duration-700 ${
          bookOpened ? 'opacity-100' : 'opacity-0 pointer-events-none h-screen overflow-hidden'
        }`}
      >
        {/* Top corner floral garlands */}
        <div className="fixed top-0 left-0 right-0 flex justify-between pointer-events-none z-30">
          <FloralCornerGarland side="left" />
          <FloralCornerGarland side="right" />
        </div>

        <HeroArch
          config={config}
          isRevealed={bookOpened}
          onScrollNext={scrollToSaveTheDate}
        />

        <PullToReveal config={config} />

        <FestivitiesCarousel />

        <OurStoryCarousel />

        <GrandReception config={config} />

        <LocationSection config={config} />

        <RsvpSection config={config} />

        {/* Quiet Editorial Footer with Replay control */}
        <footer className="pb-20 pt-8 px-4 text-center border-t border-[#E5C76B]/25 max-w-3xl mx-auto">
          <p className="font-display italic text-2xl text-[#6B1026]">
            {config.groomName} &amp; {config.brideName}
          </p>
          <p className="mt-1 font-body text-xs text-[#7B4B58]">
            {config.weddingDayNum} {config.weddingMonth} {config.weddingYear} · {config.venueName}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleReplayBook}
              className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-white/80 hover:bg-white border border-[#E5C76B]/45 text-xs font-medium text-[#5A0B1E] transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Replay Book Cover</span>
            </button>
          </div>
        </footer>
      </main>

      {/* Floating Ambient Music Toggle (matches bottom-right circular equalizer button in video) */}
      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isMusicPlaying ? 'Pause wedding melody' : 'Play wedding melody'}
        title={isMusicPlaying ? 'Pause ambient melody' : 'Play ambient melody'}
        className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-white/95 backdrop-blur-xs border border-[#E5C76B]/60 shadow-[0_10px_25px_rgba(90,11,30,0.2)] flex items-center justify-center text-[#6B1026] hover:scale-105 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#721128]"
      >
        {isMusicPlaying ? (
          <span className="flex items-end gap-1 h-4" aria-hidden="true">
            <span className="w-[3px] h-full rounded-full bg-[#6B1026] animate-eq-1" />
            <span className="w-[3px] h-full rounded-full bg-[#6B1026] animate-eq-2" />
            <span className="w-[3px] h-full rounded-full bg-[#6B1026] animate-eq-3" />
          </span>
        ) : (
          <VolumeX className="w-4 h-4" />
        )}
      </button>
    </div>
  );
}

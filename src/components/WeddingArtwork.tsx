import React from 'react';
import type { FestivityEvent, StoryMoment } from '../data/weddingData';

export const GaneshaCrest: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-14 h-14',
  color = '#D4AF37',
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="40" cy="40" r="36" stroke={color} strokeWidth="1.25" strokeOpacity="0.85" />
    <circle cx="40" cy="40" r="32" stroke={color} strokeWidth="0.7" strokeOpacity="0.45" />
    {/* Crown / Tilak */}
    <path
      d="M40 16 L43.5 23.5 L36.5 23.5 Z"
      stroke={color}
      strokeWidth="1.35"
      strokeLinejoin="round"
    />
    <path
      d="M34 25.5 C36.5 22 43.5 22 46 25.5"
      stroke={color}
      strokeWidth="1.35"
      strokeLinecap="round"
    />
    {/* Ears */}
    <path
      d="M30 29 C22 28 20 38 25 44 C27.5 46.5 30 44.5 30.5 41"
      stroke={color}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M50 29 C58 28 60 38 55 44 C52.5 46.5 50 44.5 49.5 41"
      stroke={color}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Forehead & Trunk */}
    <path
      d="M32 30 C34 27 46 27 48 30 C49 34 45 38 43 42 C41 46 43 53 48 54 C51.5 54.5 53 51.5 51.5 49"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Eyes */}
    <circle cx="35.5" cy="34" r="1.2" fill={color} />
    <circle cx="44.5" cy="34" r="1.2" fill={color} />
    {/* Modak / Blessing dot */}
    <path
      d="M33 52 C35 56 42 58 46 57"
      stroke={color}
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeOpacity="0.8"
    />
  </svg>
);

export const FloralCornerGarland: React.FC<{ side: 'left' | 'right' }> = ({ side }) => (
  <svg
    viewBox="0 0 180 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none w-36 h-36 sm:w-48 sm:h-48 opacity-85 ${
      side === 'right' ? '-scale-x-100' : ''
    }`}
    aria-hidden="true"
  >
    {/* Hanging jasmine / marigold strands */}
    <path d="M22 0 V88" stroke="#E5B869" strokeWidth="1" strokeDasharray="3 4" />
    <path d="M52 0 V64" stroke="#E5B869" strokeWidth="1" strokeDasharray="3 4" />
    <path d="M84 0 V42" stroke="#E5B869" strokeWidth="0.9" strokeDasharray="3 4" />
    {[24, 42, 60, 78].map((y) => (
      <circle key={y} cx="22" cy={y} r="3.2" fill="#FFFDF7" stroke="#E5B869" strokeWidth="0.8" />
    ))}
    <circle cx="22" cy="92" r="5" fill="#D98A2B" opacity="0.85" />
    {[20, 38, 56].map((y) => (
      <circle key={y} cx="52" cy={y} r="3" fill="#FFFDF7" stroke="#E5B869" strokeWidth="0.8" />
    ))}
    <circle cx="52" cy="68" r="4.5" fill="#DC6B82" opacity="0.8" />
    <circle cx="84" cy="46" r="4" fill="#F2B84B" opacity="0.85" />

    {/* Corner Rose Cluster */}
    <g transform="translate(8, 6)">
      <path d="M10 38 C24 30 34 38 28 52 C18 54 8 46 10 38 Z" fill="#6D8B58" opacity="0.72" />
      <path d="M44 10 C56 18 54 32 40 32 C34 22 36 12 44 10 Z" fill="#7B9B64" opacity="0.72" />
      <circle cx="26" cy="24" r="16" fill="#E895A7" />
      <circle cx="26" cy="24" r="11" fill="#D66881" />
      <circle cx="26" cy="24" r="5.5" fill="#9E2A47" />
      <circle cx="56" cy="18" r="11" fill="#F3B8C4" />
      <circle cx="56" cy="18" r="6.5" fill="#DE768E" />
      <circle cx="16" cy="54" r="10" fill="#F5C4CF" />
      <circle cx="16" cy="54" r="5.5" fill="#DC768E" />
      <circle cx="82" cy="14" r="7" fill="#F7D098" />
      <circle cx="82" cy="14" r="3.5" fill="#E59A3C" />
    </g>
  </svg>
);

const PETAL_ITEMS = [
  { left: '6%', delay: '0s', duration: '11s', size: 12, color: '#F2A7B8' },
  { left: '16%', delay: '2.5s', duration: '13s', size: 10, color: '#E88DA2' },
  { left: '28%', delay: '1.2s', duration: '10.5s', size: 14, color: '#F6C1CD' },
  { left: '42%', delay: '4.1s', duration: '14s', size: 11, color: '#F4A2B5' },
  { left: '58%', delay: '0.8s', duration: '12s', size: 13, color: '#E993A8' },
  { left: '72%', delay: '3.4s', duration: '11.5s', size: 10, color: '#F6C1CD' },
  { left: '84%', delay: '1.9s', duration: '13.5s', size: 14, color: '#F2A7B8' },
  { left: '93%', delay: '5.2s', duration: '12.5s', size: 11, color: '#E88DA2' },
];

export const FallingPetalsLayer: React.FC = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none z-10" aria-hidden="true">
    {PETAL_ITEMS.map((petal, idx) => (
      <span
        key={idx}
        className="absolute -top-8 animate-petal-fall"
        style={{
          left: petal.left,
          animationDelay: petal.delay,
          animationDuration: petal.duration,
        }}
      >
        <svg width={petal.size} height={petal.size * 1.3} viewBox="0 0 16 22" fill="none">
          <path
            d="M8 1C12.5 5 15 10.5 13 15.5C11.5 19.2 8.5 21 8 21C7.5 21 4.5 19.2 3 15.5C1 10.5 3.5 5 8 1Z"
            fill={petal.color}
            fillOpacity="0.68"
          />
        </svg>
      </span>
    ))}
  </div>
);

export const FestivityMotifIcon: React.FC<{ motif: FestivityEvent['motif'] }> = ({ motif }) => {
  switch (motif) {
    case 'kalash':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill="#FFFDF9" fillOpacity="0.92" />
          <path d="M24 26 L32 16 L40 26" stroke="#6B8E23" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="32" cy="24" r="5" fill="#C87941" />
          <path
            d="M23 28 H41 C43 35 41 44 32 45 C23 44 21 35 23 28 Z"
            fill="#E09F5A"
            stroke="#8B4513"
            strokeWidth="1.5"
          />
        </svg>
      );
    case 'haldi':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill="#FFFDF9" fillOpacity="0.92" />
          <path d="M18 33 H46 C45 42 39 46 32 46 C25 46 19 42 18 33 Z" fill="#D97706" />
          <ellipse cx="32" cy="33" rx="14" ry="4" fill="#FBBF24" />
          <circle cx="29" cy="26" r="2" fill="#F59E0B" />
          <circle cx="36" cy="24" r="2.5" fill="#FBBF24" />
        </svg>
      );
    case 'mehendi':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill="#FFFDF9" fillOpacity="0.92" />
          <path
            d="M32 16 C37 24 44 30 42 40 C40 46 36 48 32 48 C28 48 24 46 22 40 C20 30 27 24 32 16 Z"
            fill="#15803D"
            fillOpacity="0.18"
            stroke="#15803D"
            strokeWidth="1.8"
          />
          <circle cx="32" cy="36" r="4" stroke="#15803D" strokeWidth="1.5" />
          <path d="M32 23 V30" stroke="#15803D" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'sangeet':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill="#FFFDF9" fillOpacity="0.92" />
          <path
            d="M26 42 V22 L42 19 V39"
            stroke="#7E22CE"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="23" cy="42" r="4" fill="#9333EA" />
          <circle cx="39" cy="39" r="4" fill="#DB2777" />
        </svg>
      );
    case 'diya':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill="#FFFDF9" fillOpacity="0.92" />
          <path d="M32 17 C35 22 36 26 32 29 C28 26 29 22 32 17 Z" fill="#F59E0B" />
          <path d="M18 35 H46 C44 43 38 46 32 46 C26 46 20 43 18 35 Z" fill="#C2410C" />
        </svg>
      );
    case 'mandap':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill="#FFFDF9" fillOpacity="0.92" />
          <path d="M18 28 L32 17 L46 28" stroke="#9F1239" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M22 28 V46 M42 28 V46 M18 46 H46" stroke="#9F1239" strokeWidth="2" strokeLinecap="round" />
          <path d="M32 35 C34.5 38 35 41 32 43 C29 41 29.5 38 32 35 Z" fill="#F59E0B" />
        </svg>
      );
  }
};

export const CoupleHeroBackdropSvg: React.FC = () => (
  <svg
    viewBox="0 0 420 580"
    preserveAspectRatio="xMidYMid slice"
    className="w-full h-full"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="heroSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#E4CBD2" />
        <stop offset="48%" stopColor="#F4E3E7" />
        <stop offset="100%" stopColor="#FBF3F5" />
      </linearGradient>
      <radialGradient id="lanternGlow" cx="50%" cy="30%" r="42%">
        <stop offset="0%" stopColor="#FFF7E2" stopOpacity="0.95" />
        <stop offset="55%" stopColor="#F3D6DB" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#F3D6DB" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="420" height="580" fill="url(#heroSky)" />
    <circle cx="210" cy="185" r="145" fill="url(#lanternGlow)" />
    {/* Soft romantic floating lantern / moonlit mist */}
    <ellipse cx="210" cy="160" rx="18" ry="23" fill="#FFFDF8" fillOpacity="0.72" />
    <rect x="204" y="182" width="12" height="5" rx="2" fill="#D4AF37" fillOpacity="0.45" />
    {/* Dreamy soft couple silhouette holding lantern upward */}
    <g fill="#4E2A35" fillOpacity="0.24">
      {/* Groom silhouette */}
      <circle cx="195" cy="408" r="18" />
      <path d="M168 438 C170 422 218 422 222 442 L226 580 H164 Z" />
      <path d="M204 434 L212 315 L218 318 L210 436 Z" />
      {/* Bride silhouette */}
      <circle cx="242" cy="422" r="16" />
      <path d="M214 452 C222 435 262 435 270 456 L284 580 H206 Z" />
      <path d="M232 452 L212 325 L217 324 L238 450 Z" />
    </g>
    {/* Soft pastel mist overlay so dark serif text reads effortlessly */}
    <rect width="420" height="580" fill="#FDF3F5" fillOpacity="0.52" />
  </svg>
);

export const StorySceneIllustration: React.FC<{ scene: StoryMoment['scene'] }> = ({ scene }) => {
  switch (scene) {
    case 'sea':
      return (
        <svg viewBox="0 0 360 440" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="seaSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EAD2D8" />
              <stop offset="55%" stopColor="#F8E7E1" />
              <stop offset="100%" stopColor="#B9C8D4" />
            </linearGradient>
          </defs>
          <rect width="360" height="440" fill="url(#seaSky)" />
          <circle cx="180" cy="185" r="54" fill="#FFF7EC" fillOpacity="0.85" />
          <rect y="285" width="360" height="155" fill="#9BB1C2" fillOpacity="0.55" />
          <path d="M0 325 Q90 315 180 328 T360 322 V440 H0 Z" fill="#D8C8C4" fillOpacity="0.65" />
          {/* Couple walking hand in hand */}
          <g fill="#2E161E" fillOpacity="0.88">
            <circle cx="160" cy="245" r="13" />
            <path d="M144 264 C146 254 174 254 176 268 L174 348 H146 Z" />
            <circle cx="198" cy="254" r="12" />
            <path d="M182 272 C186 262 212 262 216 278 L224 348 H180 Z" />
            <path d="M172 282 Q180 292 187 284" stroke="#2E161E" strokeWidth="4" strokeLinecap="round" />
          </g>
        </svg>
      );
    case 'lantern':
      return (
        <svg viewBox="0 0 360 440" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="lanternSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B1D2C" />
              <stop offset="55%" stopColor="#9D5A6E" />
              <stop offset="100%" stopColor="#EBC5CC" />
            </linearGradient>
          </defs>
          <rect width="360" height="440" fill="url(#lanternSky)" />
          <circle cx="180" cy="140" r="78" fill="#FDE68A" fillOpacity="0.22" />
          <ellipse cx="180" cy="128" rx="18" ry="24" fill="#FFFBEB" fillOpacity="0.95" />
          <ellipse cx="110" cy="88" rx="7" ry="9" fill="#FDE68A" fillOpacity="0.7" />
          <ellipse cx="265" cy="96" rx="8" ry="11" fill="#FDE68A" fillOpacity="0.65" />
          <g fill="#230E16" fillOpacity="0.9">
            <circle cx="158" cy="288" r="14" />
            <path d="M138 308 C142 296 176 296 180 314 L182 440 H136 Z" />
            <path d="M168 302 L176 210 L182 212 L174 304 Z" />
            <circle cx="204" cy="298" r="13" />
            <path d="M184 316 C188 305 220 305 224 322 L234 440 H182 Z" />
          </g>
        </svg>
      );
    case 'promise':
      return (
        <svg viewBox="0 0 360 440" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="promiseBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B1921" />
              <stop offset="50%" stopColor="#F5ECE8" />
              <stop offset="100%" stopColor="#1B1921" />
            </linearGradient>
          </defs>
          <rect width="360" height="440" fill="url(#promiseBg)" />
          <circle cx="180" cy="210" r="115" fill="#FFF9F2" fillOpacity="0.9" />
          {/* Left & Right facing silhouette profiles */}
          <g fill="#191115">
            <path d="M0 440 V120 C52 128 84 155 96 186 C108 214 128 228 118 250 C110 266 94 270 100 284 C105 294 82 316 86 440 Z" />
            <path d="M360 440 V120 C308 128 276 155 264 186 C252 214 232 228 242 250 C250 266 266 270 260 284 C255 294 278 316 274 440 Z" />
            {/* Hands forming promise */}
            <path d="M126 300 C145 276 168 276 180 292 C192 276 215 276 234 300 C214 316 196 322 180 330 C164 322 146 316 126 300 Z" />
          </g>
        </svg>
      );
    case 'stars':
      return (
        <svg viewBox="0 0 360 440" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="starSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E162B" />
              <stop offset="65%" stopColor="#4F2D49" />
              <stop offset="100%" stopColor="#C98A95" />
            </linearGradient>
          </defs>
          <rect width="360" height="440" fill="url(#starSky)" />
          {[
            [50, 70], [110, 45], [170, 82], [230, 50], [295, 78],
            [75, 130], [140, 120], [215, 140], [280, 125], [320, 165],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={idx % 2 === 0 ? 1.8 : 1.2} fill="#FFF7E2" fillOpacity="0.85" />
          ))}
          <path d="M0 340 Q180 310 360 345 V440 H0 Z" fill="#2B1622" />
          <g fill="#160910">
            <circle cx="164" cy="272" r="13" />
            <path d="M146 292 C148 282 178 282 180 295 L178 360 H144 Z" />
            <circle cx="196" cy="278" r="12" />
            <path d="M178 296 C180 286 210 286 214 300 L220 360 H178 Z" />
          </g>
        </svg>
      );
    case 'arch':
      return (
        <svg viewBox="0 0 360 440" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="archSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5D0D8" />
              <stop offset="60%" stopColor="#FBEAE5" />
              <stop offset="100%" stopColor="#E6C29F" />
            </linearGradient>
          </defs>
          <rect width="360" height="440" fill="url(#archSky)" />
          <path
            d="M70 440 V200 C70 118 118 68 180 68 C242 68 290 118 290 200 V440"
            stroke="#C89B52"
            strokeWidth="4"
            fill="#FFF7EF"
            fillOpacity="0.45"
          />
          <g fill="#4F1524" fillOpacity="0.88">
            <circle cx="158" cy="252" r="14" />
            <path d="M138 272 C142 260 176 260 178 278 L178 390 H136 Z" />
            <circle cx="204" cy="260" r="13" />
            <path d="M184 278 C188 266 220 266 224 284 L234 390 H182 Z" />
          </g>
        </svg>
      );
  }
};

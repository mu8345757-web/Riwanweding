import React, { useState } from 'react';
import { Check, Copy, MapPin, Navigation } from 'lucide-react';
import type { WeddingConfig } from '../data/weddingData';
import { getGoogleMapsDirectionsUrl } from '../utils/weddingHelpers';

interface LocationSectionProps {
  config: WeddingConfig;
}

export const LocationSection: React.FC<LocationSectionProps> = ({ config }) => {
  const [copied, setCopied] = useState(false);

  const mapsUrl = getGoogleMapsDirectionsUrl(config);

  const handleCopyAddress = async () => {
    const text = `${config.venueName}, ${config.venueAddress}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback copy
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section id="location" className="py-14 sm:py-20 px-4">
      <div className="max-w-xl mx-auto text-center">
        <p className="font-body text-[11px] tracking-[0.28em] uppercase text-[#8A4A5A] font-medium">
          Location
        </p>
        <h2 className="mt-2 font-display text-4xl sm:text-5xl text-[#3E131E] font-medium">
          How to Reach
        </h2>

        {/* Interactive Stylized Map Card */}
        <div className="mt-8 rounded-[26px] bg-white border border-[#E5C76B]/40 p-4 sm:p-5 shadow-[0_20px_48px_-18px_rgba(90,11,30,0.16)]">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${config.venueName} in Google Maps`}
            className="group relative block h-56 sm:h-64 rounded-[18px] overflow-hidden border border-[#E5C76B]/30 bg-[#F4ECE7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#721128]"
          >
            {/* Illustrated Palm Jumeirah, Dubai Coastal Map */}
            <svg
              viewBox="0 0 420 240"
              preserveAspectRatio="xMidYMid slice"
              className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]"
              aria-hidden="true"
            >
              {/* Arabian Gulf turquoise sea */}
              <rect width="420" height="240" fill="#DCEAF0" />

              {/* Dubai coastline along bottom */}
              <path
                d="M0 198 Q120 185 215 192 T420 186 V240 H0 Z"
                fill="#EFE6DE"
              />

              {/* Palm Jumeirah outer crescent island */}
              <path
                d="M118 142 C106 78 158 34 226 34 C294 34 346 78 334 142"
                stroke="#F3ECE5"
                strokeWidth="14"
                strokeLinecap="round"
                fill="none"
              />
              {/* Palm trunk */}
              <rect x="219" y="68" width="14" height="128" rx="6" fill="#F3ECE5" />
              {/* Palm fronds */}
              <path
                d="M226 86 L180 72 M226 86 L272 72 M226 105 L168 92 M226 105 L284 92 M226 124 L166 114 M226 124 L286 114 M226 143 L176 136 M226 143 L276 136"
                stroke="#F3ECE5"
                strokeWidth="7"
                strokeLinecap="round"
              />

              {/* Main white Palm Trunk & Crescent Road */}
              <path
                d="M226 218 V68"
                stroke="#FFFFFF"
                strokeWidth="4"
                fill="none"
              />
              <path
                d="M126 138 C114 82 162 34 226 34 C290 34 338 82 326 138"
                stroke="#FFFFFF"
                strokeWidth="3.5"
                fill="none"
              />

              {/* Animated dashed route path up the trunk to Crescent Road pin */}
              <path
                d="M122 204 C174 198 226 184 226 136 V66 C226 42 262 36 292 48"
                stroke="#6B1026"
                strokeWidth="2.5"
                strokeDasharray="6 5"
                fill="none"
              />

              {/* Map Labels */}
              <text x="28" y="34" fill="#638091" fontSize="9" letterSpacing="2" fontWeight="600">
                ARABIAN GULF
              </text>
              <text x="178" y="168" fill="#7D6269" fontSize="8" letterSpacing="1.6" fontWeight="600">
                PALM JUMEIRAH
              </text>
              <text x="234" y="26" fill="#7D6269" fontSize="7.5" letterSpacing="1.4" fontWeight="600">
                CRESCENT ROAD
              </text>
              <text x="292" y="220" fill="#8C777D" fontSize="8" letterSpacing="1.5" fontWeight="600">
                DUBAI MARINA
              </text>

              {/* Destination pin on Crescent Road */}
              <g transform="translate(296, 48)">
                <circle cx="0" cy="0" r="14" fill="#6B1026" fillOpacity="0.16" />
                <path
                  d="M0 -18 C-7 -18 -12 -12 -12 -5 C-12 4 0 14 0 14 C0 14 12 4 12 -5 C12 -12 7 -18 0 -18 Z"
                  fill="#721128"
                />
                <circle cx="0" cy="-6" r="4" fill="#FFFDFB" />
              </g>
            </svg>

            {/* Floating Venue Pill-Free Tag Box */}
            <div className="absolute bottom-3.5 left-3.5 bg-white/95 backdrop-blur-xs rounded-xl px-3.5 py-2.5 text-left shadow-md border border-[#E5C76B]/35 max-w-[230px]">
              <div className="flex items-center gap-1.5 text-[#6B1026]">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span className="font-display text-base font-semibold truncate">
                  {config.venueName}
                </span>
              </div>
              <p className="font-body text-[11px] text-[#7B4B58] mt-0.5">
                Tap to open in Maps
              </p>
            </div>
          </a>

          {/* Venue Title & Full Address */}
          <div className="mt-5 px-2">
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#3E131E]">
              {config.venueName}
            </h3>
            <p className="mt-1 font-body text-xs sm:text-sm text-[#6B4A53]">
              {config.venueAddress}
            </p>

            {/* Buttons Row */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl bg-[#6B1026] hover:bg-[#530A1B] text-white font-body text-xs tracking-[0.16em] uppercase font-semibold transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#721128]"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Directions</span>
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl bg-[#FAF0F2] hover:bg-[#F3DCE1] border border-[#6B1026]/20 text-[#5A0B1E] font-body text-xs tracking-[0.16em] uppercase font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#721128]"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Address Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

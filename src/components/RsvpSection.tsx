import React, { useEffect, useState } from 'react';
import { CheckCircle2, HeartHandshake } from 'lucide-react';
import { FESTIVITIES, type WeddingConfig } from '../data/weddingData';

interface RsvpSectionProps {
  config: WeddingConfig;
}

interface RsvpSubmission {
  name: string;
  attending: 'yes' | 'no';
  guests: number;
  events: string[];
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = 'shubh_vivaah_rsvp_v1';

export const RsvpSection: React.FC<RsvpSectionProps> = ({ config }) => {
  const [savedRsvp, setSavedRsvp] = useState<RsvpSubmission | null>(null);
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guests, setGuests] = useState(2);
  const [selectedEvents, setSelectedEvents] = useState<string[]>([
    'Haldi',
    'Sangeet',
    'Baraat & Pheras',
    'Grand Reception',
  ]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as RsvpSubmission;
        setSavedRsvp(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleEvent = (title: string) => {
    setSelectedEvents((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Please enter your name so the families can welcome you.');
      return;
    }
    setError('');

    const payload: RsvpSubmission = {
      name: trimmed,
      attending,
      guests: attending === 'yes' ? guests : 0,
      events: attending === 'yes' ? selectedEvents : [],
      message: message.trim(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage errors
    }
    setSavedRsvp(payload);
  };

  const handleEdit = () => {
    if (savedRsvp) {
      setName(savedRsvp.name);
      setAttending(savedRsvp.attending);
      setGuests(savedRsvp.guests || 2);
      setSelectedEvents(savedRsvp.events.length ? savedRsvp.events : ['Baraat & Pheras']);
      setMessage(savedRsvp.message);
    }
    setSavedRsvp(null);
  };

  const eventOptions = [...FESTIVITIES.map((f) => f.title), 'Grand Reception'];

  return (
    <section id="rsvp" className="py-14 sm:py-20 px-4">
      <div className="max-w-xl mx-auto">
        <div className="text-center">
          <p className="font-body text-[11px] tracking-[0.28em] uppercase text-[#8A4A5A] font-medium">
            Kindly Respond
          </p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl text-[#3E131E] font-medium">
            RSVP
          </h2>
          <p className="mt-2 font-body text-sm text-[#6B4A53]">
            Please let us know if you can celebrate with {config.groomName} &amp; {config.brideName}.
          </p>
        </div>

        <div className="mt-8 rounded-[26px] bg-white border border-[#E5C76B]/45 p-6 sm:p-8 shadow-[0_20px_48px_-18px_rgba(90,11,30,0.14)]">
          {savedRsvp ? (
            <div className="text-center py-4">
              <div className="w-12 h-12 rounded-full bg-[#FDF3F5] border border-[#E5C76B]/50 text-[#6B1026] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="mt-4 font-display text-3xl text-[#3E131E] font-medium">
                {savedRsvp.attending === 'yes'
                  ? `We can't wait to celebrate with you, ${savedRsvp.name}!`
                  : `Thank you for your warm wishes, ${savedRsvp.name}`}
              </h3>
              <p className="mt-2 font-body text-xs sm:text-sm text-[#6B4A53]">
                {savedRsvp.attending === 'yes'
                  ? `Confirmed for ${savedRsvp.guests} ${savedRsvp.guests === 1 ? 'guest' : 'guests'} · ${savedRsvp.events.join(', ') || 'All ceremonies'}`
                  : 'Your blessings mean the world to both families.'}
              </p>
              {savedRsvp.message && (
                <p className="mt-4 font-display italic text-lg text-[#5A0B1E] bg-[#FAF0F2] rounded-xl px-4 py-3">
                  &ldquo;{savedRsvp.message}&rdquo;
                </p>
              )}
              <button
                type="button"
                onClick={handleEdit}
                className="mt-6 inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl border border-[#6B1026]/25 text-xs tracking-[0.16em] uppercase font-semibold text-[#6B1026] hover:bg-[#FDF3F5] transition-colors cursor-pointer"
              >
                Update Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="rsvp-name"
                  className="block font-body text-xs tracking-[0.16em] uppercase font-semibold text-[#5A0B1E] mb-2"
                >
                  Your Full Name
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rohan & Priya Kapoor"
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FDF8F9] border border-[#E5C76B]/50 text-sm text-[#2D141B] placeholder:text-[#A3848C] focus:outline-none focus:ring-2 focus:ring-[#721128]"
                />
                {error && <p className="mt-1.5 text-xs text-[#9F1239] font-medium">{error}</p>}
              </div>

              {/* Attending Segmented Control */}
              <div>
                <span className="block font-body text-xs tracking-[0.16em] uppercase font-semibold text-[#5A0B1E] mb-2">
                  Will You Be Attending?
                </span>
                <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#FAF0F2] border border-[#E5C76B]/30">
                  <button
                    type="button"
                    onClick={() => setAttending('yes')}
                    className={`min-h-[42px] rounded-lg text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                      attending === 'yes'
                        ? 'bg-[#6B1026] text-white shadow-xs'
                        : 'text-[#5A0B1E] hover:bg-white/60'
                    }`}
                  >
                    Joyfully Accepts
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending('no')}
                    className={`min-h-[42px] rounded-lg text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                      attending === 'no'
                        ? 'bg-[#6B1026] text-white shadow-xs'
                        : 'text-[#5A0B1E] hover:bg-white/60'
                    }`}
                  >
                    Regretfully Declines
                  </button>
                </div>
              </div>

              {attending === 'yes' && (
                <>
                  <div>
                    <label
                      htmlFor="rsvp-guests"
                      className="block font-body text-xs tracking-[0.16em] uppercase font-semibold text-[#5A0B1E] mb-2"
                    >
                      Number of Guests
                    </label>
                    <select
                      id="rsvp-guests"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FDF8F9] border border-[#E5C76B]/50 text-sm text-[#2D141B] focus:outline-none focus:ring-2 focus:ring-[#721128]"
                    >
                      {[1, 2, 3, 4, 5, 6].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block font-body text-xs tracking-[0.16em] uppercase font-semibold text-[#5A0B1E] mb-2">
                      Events You&apos;ll Attend
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {eventOptions.map((ev) => {
                        const checked = selectedEvents.includes(ev);
                        return (
                          <button
                            key={ev}
                            type="button"
                            onClick={() => toggleEvent(ev)}
                            aria-pressed={checked}
                            className={`min-h-[42px] px-3 py-2 rounded-xl border text-left text-xs font-medium transition-colors cursor-pointer ${
                              checked
                                ? 'bg-[#6B1026]/8 border-[#6B1026] text-[#5A0B1E]'
                                : 'bg-[#FDF8F9] border-[#E5C76B]/40 text-[#6B4A53] hover:border-[#6B1026]/40'
                            }`}
                          >
                            {ev}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

              <div>
                <label
                  htmlFor="rsvp-note"
                  className="block font-body text-xs tracking-[0.16em] uppercase font-semibold text-[#5A0B1E] mb-2"
                >
                  Blessings or Dietary Note (Optional)
                </label>
                <textarea
                  id="rsvp-note"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a warm wish for the couple..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FDF8F9] border border-[#E5C76B]/50 text-sm text-[#2D141B] placeholder:text-[#A3848C] focus:outline-none focus:ring-2 focus:ring-[#721128]"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#6B1026] hover:bg-[#530A1B] text-white font-body text-xs tracking-[0.2em] uppercase font-semibold transition-colors shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#721128]"
              >
                <HeartHandshake className="w-4 h-4" />
                <span>Send RSVP</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

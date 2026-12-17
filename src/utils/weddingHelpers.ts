import type { WeddingConfig } from '../data/weddingData';

function formatIcsDate(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
}

export function downloadWeddingIcs(config: WeddingConfig): void {
  const start = new Date(config.weddingIsoDate);
  const validStart = Number.isNaN(start.getTime())
    ? new Date('2027-02-12T17:00:00Z')
    : start;
  const end = new Date(validStart.getTime() + 4 * 60 * 60 * 1000);

  const summary = `${config.groomName} & ${config.brideName} — Wedding Pheras`;
  const description = `${config.ceremonySummary}. We look forward to celebrating with you!`;
  const location = `${config.venueName}, ${config.venueAddress}`;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Shubh Vivaah//Digital Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@shubhvivaah.invite`,
    `DTSTAMP:${formatIcsDate(new Date())}`,
    `DTSTART:${formatIcsDate(validStart)}`,
    `DTEND:${formatIcsDate(end)}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${config.groomName.toLowerCase()}-${config.brideName.toLowerCase()}-wedding.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function getGoogleCalendarUrl(config: WeddingConfig): string {
  const start = new Date(config.weddingIsoDate);
  const validStart = Number.isNaN(start.getTime())
    ? new Date('2027-02-12T17:00:00Z')
    : start;
  const end = new Date(validStart.getTime() + 4 * 60 * 60 * 1000);

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${config.groomName} & ${config.brideName} — Wedding Ceremony`,
    dates: `${formatIcsDate(validStart)}/${formatIcsDate(end)}`,
    details: config.ceremonySummary,
    location: `${config.venueName}, ${config.venueAddress}`,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function getGoogleMapsDirectionsUrl(config: WeddingConfig): string {
  const q = encodeURIComponent(`${config.venueName}, ${config.venueMapQuery}`);
  return `https://www.google.com/maps/dir/?api=1&destination=${q}`;
}

/**
 * Gentle Web Audio API synthesized wedding melody (Raag Yaman / Bhopali inspired warm harp plucks)
 */
export class AmbientWeddingAudio {
  private ctx: AudioContext | null = null;
  private timerId: number | null = null;
  private isPlaying = false;
  private masterGain: GainNode | null = null;

  // Pentatonic warm frequencies (C4, D4, E4, G4, A4, C5, D5, E5)
  private readonly notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
  private step = 0;
  private readonly pattern = [0, 2, 3, 5, 4, 3, 2, 1, 0, 3, 5, 7, 6, 5, 3, 2];

  public start(): void {
    if (this.isPlaying) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.14, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);

    this.isPlaying = true;
    this.playNextPluck();
    this.timerId = window.setInterval(() => {
      if (this.isPlaying) {
        this.playNextPluck();
      }
    }, 680);
  }

  private playNextPluck(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const freq = this.notes[this.pattern[this.step % this.pattern.length]];
    this.step += 1;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.15, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.35, now + 0.04);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);

    osc.connect(noteGain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 1.5);
    overtone.stop(now + 1.5);
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.12);
    }
  }
}

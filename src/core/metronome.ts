import type { PianoAudio } from './audio';
import { TimeSignature, beatLength, isCompound, measureSeconds } from './recording';

// Clicks are queued on the audio clock this far ahead, in seconds, by a timer.
const AHEAD = 1.2;
const INTERVAL_MS = 100;
const LEAD_IN = 0.3;

/**
 * Counts one measure in, then beats time. Tells where a moment falls in the
 * music as the player hears it, whatever the delay of the sound output.
 */
export class Metronome {
  private origin = 0;            // first beat after the count-in, on the audio clock
  private next = 0;              // clicks queued so far, from the count-in
  private timer: ReturnType<typeof setInterval> | undefined;
  // The two clocks drift apart by next to nothing, but reading them is
  // uneven: the median of recent readings is steady.
  private offsets: number[] = [];

  constructor(private audio: Pick<PianoAudio, 'currentTime' | 'heardOffset' | 'click' | 'stopClicks'>) {}

  start(bpm: number, time: TimeSignature, clickThroughout: boolean) {
    this.stop();
    this.origin = this.audio.currentTime + LEAD_IN + measureSeconds({ bpm, time });
    // In 6/8 the eighths are heard too, softly.
    const parts = isCompound(time) ? 3 : 1;
    const perMeasure = Math.round(time.beats * 4 / time.beatType / beatLength(time)) * parts;
    this.next = -perMeasure;
    this.offsets = [];
    const tick = () => {
      this.offsets = [...this.offsets.slice(-30), this.audio.heardOffset];
      const now = this.audio.currentTime;
      for (; clickThroughout || this.next < 0; this.next++) {
        const when = this.origin + this.next * 60 / bpm / parts;
        if (when > now + AHEAD) break;
        // After a pause of the page, the clicks missed are not caught up.
        if (when < now) continue;
        this.audio.click(when, this.next % perMeasure === 0 ? 'bar' : this.next % parts === 0 ? 'beat' : 'light');
      }
    };
    this.timer = setInterval(tick, INTERVAL_MS);
    tick();
  }

  stop() {
    clearInterval(this.timer);
    this.timer = undefined;
    this.audio.stopClicks();
  }

  /** Seconds from the first beat after the count-in, for a time given by performance.now(). */
  positionAt(moment: number): number {
    const sorted = [...this.offsets].sort((a, b) => a - b);
    return moment / 1000 + sorted[sorted.length >> 1] - this.origin;
  }
}

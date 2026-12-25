import type { PianoAudio } from './audio';
import { TimeSignature, beatLength, isCompound, measureSeconds } from './recording';

// Clicks are queued on the audio clock this far ahead, in seconds, by a timer.
const AHEAD = 1.2;
const INTERVAL_MS = 100;
const LEAD_IN = 0.3;
// Readings of the clock taken into account on each side of a moment.
const AROUND = 8;

/**
 * Counts one measure in, then beats time. Tells where a moment falls in the
 * music as the player hears it, whatever the delay of the sound output.
 */
export class Metronome {
  private origin = 0;            // first beat after the count-in, on the audio clock
  private next = 0;              // clicks queued so far, from the count-in
  private timer: ReturnType<typeof setInterval> | undefined;
  // The audio clock against performance.now(), read at every tick, in seconds.
  private readings: { at: number; offset: number; latency: number }[] = [];
  private latency = { of: 0, value: 0 };   // median of the first `of` readings

  constructor(private audio: Pick<PianoAudio, 'currentTime' | 'outputLatency' | 'click' | 'stopClicks'>) {}

  start(bpm: number, time: TimeSignature, clickThroughout: boolean) {
    this.stop();
    this.origin = this.audio.currentTime + LEAD_IN + measureSeconds({ bpm, time });
    // In 6/8 the eighths are heard too, softly.
    const parts = isCompound(time) ? 3 : 1;
    const perMeasure = Math.round(time.beats * 4 / time.beatType / beatLength(time)) * parts;
    this.next = -perMeasure;
    this.readings = [];
    this.latency = { of: 0, value: 0 };
    const tick = () => {
      const now = this.audio.currentTime;
      const at = performance.now() / 1000;
      this.readings.push({ at, offset: now - at, latency: this.audio.outputLatency });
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

  /**
   * Seconds from the first beat after the count-in, for a time given by
   * performance.now(). Surest once the recording is over: the delay of the
   * sound output, whose readings waver, is then taken from all of them.
   */
  positionAt(moment: number): number {
    const { readings } = this;
    if (this.latency.of !== readings.length) {
      this.latency = { of: readings.length, value: median(readings.map(r => r.latency)) };
    }
    // The audio clock advances by small leaps, and may fall behind if the
    // computer is overloaded: its offset is the median around the moment.
    let low = 0;
    let high = readings.length;
    while (low < high) {
      const middle = (low + high) >> 1;
      if (readings[middle].at < moment / 1000) low = middle + 1; else high = middle;
    }
    const start = Math.max(0, low - AROUND);
    const offset = median(readings.slice(start, low + AROUND).map(r => r.offset));
    return moment / 1000 + offset - this.latency.value - this.origin;
  }
}

const median = (values: number[]) => values.sort((a, b) => a - b)[values.length >> 1];

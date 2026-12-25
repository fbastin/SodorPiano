// What was played, as it was played: times are in seconds from the first beat
// after the count-in, negative during the count-in.

export interface RecordedNote {
  keyIndex: number;
  start: number;
  end: number;         // key release
  velocity: number;    // 0–1
}

export interface PedalMove {
  time: number;
  down: boolean;
}

export interface TimeSignature {
  beats: number;
  beatType: number;
}

export interface Recording {
  notes: RecordedNote[];
  pedals: PedalMove[];
  bpm: number;         // metronome beats per minute (see beatLength)
  time: TimeSignature;
}

/** Length of a metronome beat in quarter notes: a dotted quarter in 6/8. */
export const beatLength = (time: TimeSignature) =>
  isCompound(time) ? 1.5 : 4 / time.beatType;

export const isCompound = (time: TimeSignature) => time.beatType === 8 && time.beats % 3 === 0;

export const quartersPerMinute = (r: Pick<Recording, 'bpm' | 'time'>) => r.bpm * beatLength(r.time);

/** Length of a measure in quarter notes. */
export const measureLength = (time: TimeSignature) => time.beats * 4 / time.beatType;

export const measureSeconds = (r: Pick<Recording, 'bpm' | 'time'>) => measureLength(r.time) * 60 / quartersPerMinute(r);

// Notes of a chord struck on the screen are this close, in seconds.
const CHORD = 0.06;

/** Writes down the keys and the pedal as they are played. */
export class Recorder {
  private notes: RecordedNote[] = [];
  private pedals: PedalMove[] = [];
  private held = new Map<number, RecordedNote>();
  private struck: RecordedNote[] = [];

  noteOn(keyIndex: number, velocity: number, time: number) {
    this.noteOff(keyIndex, time);
    const note = { keyIndex, start: time, end: Infinity, velocity };
    this.notes.push(note);
    this.held.set(keyIndex, note);
  }

  noteOff(keyIndex: number, time: number) {
    const note = this.held.get(keyIndex);
    if (!note) return;
    note.end = Math.max(time, note.start);
    this.held.delete(keyIndex);
  }

  /**
   * A note struck on the screen, where keys are not held: it lasts until the
   * next one, or as long as it sounds.
   */
  strike(keyIndex: number, velocity: number, time: number, duration: number) {
    for (const n of this.struck) if (time - n.start > CHORD) n.end = Math.min(n.end, time);
    this.struck = this.struck.filter(n => n.end > time);
    const note = { keyIndex, start: time, end: time + duration, velocity };
    this.notes.push(note);
    this.struck.push(note);
  }

  pedal(down: boolean, time: number) {
    const last = this.pedals[this.pedals.length - 1];
    if ((last?.down ?? false) !== down) this.pedals.push({ time, down });
  }

  /** What was played until `time`; keys and pedal still down go up then. */
  finish(time: number, bpm: number, signature: TimeSignature): Recording {
    [...this.held.keys()].forEach(key => this.noteOff(key, time));
    this.pedal(false, time);
    return {
      notes: this.notes.map(n => ({ ...n, end: Math.max(n.start, Math.min(n.end, time)) }))
        .sort((a, b) => a.start - b.start || a.keyIndex - b.keyIndex),
      pedals: this.pedals,
      bpm,
      time: signature,
    };
  }
}

/**
 * The recording set right against the beat: the player's constant lead or lag
 * removed, and the piece starting in its first measure. Measures left empty
 * before the first note are dropped; notes played during the count-in, as an
 * upbeat would be, make it the first measure.
 */
export function align(recording: Recording): Recording {
  if (!recording.notes.length) return recording;
  const lag = constantLag(recording);
  const sixteenth = 15 / quartersPerMinute(recording);
  const measure = measureSeconds(recording);
  const first = Math.min(...recording.notes.map(n => n.start)) - lag;
  const shift = -lag - Math.floor((first + sixteenth / 2) / measure) * measure;
  // A first beat struck a little early starts with the measure.
  const at = (time: number) => Math.max(0, time + shift);
  return {
    ...recording,
    notes: recording.notes.map(n => ({ ...n, start: at(n.start), end: at(n.end) })),
    pedals: recording.pedals.map(p => ({ ...p, time: at(p.time) })),
  };
}

// Players strike a little ahead of a metronome, and hear themselves a little
// late: how far off the grid the notes are on average, when they agree on it.
// The mean is circular, over the sixteenths or else the eighths: notes at a
// third of a beat cancel out and do not sway it.
const MAX_LAG = 0.08;

function constantLag({ notes, bpm, time }: Recording): number {
  if (notes.length < 4) return 0;
  for (const divisor of [4, 2]) {
    const step = 60 / quartersPerMinute({ bpm, time }) / divisor;
    let x = 0;
    let y = 0;
    for (const n of notes) {
      x += Math.cos(2 * Math.PI * n.start / step);
      y += Math.sin(2 * Math.PI * n.start / step);
    }
    const agreement = Math.hypot(x, y) / notes.length;
    const lag = Math.atan2(y, x) / (2 * Math.PI) * step;
    if (agreement >= 0.5 && Math.abs(lag) <= MAX_LAG) return lag;
  }
  return 0;
}

/** For a key released at a given time, when its string is damped: at once, or when the pedal lifts. */
export function damperFall(pedals: PedalMove[]): (time: number) => number {
  return time => {
    let down = false;
    for (const p of pedals) {
      if (p.time > time) return down && !p.down ? p.time : time;
      down = p.down;
    }
    return time;
  };
}

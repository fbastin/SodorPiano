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

/** Writes down the keys and the pedal as they are played, times in seconds on any clock. */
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

  /**
   * What was played until `time`; keys and pedal still down go up then.
   * `position` converts times to seconds from the first beat.
   */
  finish(time: number, bpm: number, signature: TimeSignature, position = (t: number) => t): Recording {
    [...this.held.keys()].forEach(key => this.noteOff(key, time));
    this.pedal(false, time);
    return {
      notes: this.notes.map(n => {
        const start = position(n.start);
        return { ...n, start, end: Math.max(start, position(Math.min(n.end, time))) };
      }).sort((a, b) => a.start - b.start || a.keyIndex - b.keyIndex),
      pedals: this.pedals.map(p => ({ ...p, time: position(p.time) })),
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

// Players strike a little ahead of a metronome, and wireless headphones may
// sound later than the browser says: how late all the notes are, in seconds,
// is the shift that brings them nearest the beats, then the eighths, then the
// rest. A large one is only believed on strong evidence.
const LAGS = { from: -0.15, to: 0.3, step: 0.0025, usual: 0.08 };
const JITTER = 0.03;
// Places in a beat, and how likely a note is to stand there.
const PLACES: [number, number][] = [
  [0, 0.45], [1 / 2, 0.25], [1 / 4, 0.08], [3 / 4, 0.1], [1 / 3, 0.06], [2 / 3, 0.06],
];

function constantLag({ notes, bpm, time }: Recording): number {
  if (notes.length < 4) return 0;
  const beat = 60 / quartersPerMinute({ bpm, time });
  // A few hundred notes tell as much as thousands.
  const every = Math.ceil(notes.length / 400);
  const starts = notes.filter((_, i) => i % every === 0).map(n => n.start);
  let best = { fit: -Infinity, lag: 0 };
  for (let k = Math.round(LAGS.from / LAGS.step); k * LAGS.step <= LAGS.to; k++) {
    const lag = k * LAGS.step;
    let fit = -((lag / LAGS.usual) ** 2) / 2;
    if (Math.abs(lag) > LAGS.usual) fit -= 4 + 0.1 * starts.length;
    for (const start of starts) {
      const at = (start - lag) / beat;
      let likely = 0.001;
      for (const [place, weight] of PLACES) {
        const off = at - place;
        likely += weight * Math.exp(-(((off - Math.round(off)) * beat / JITTER) ** 2) / 2);
      }
      fit += Math.log(likely);
    }
    if (fit > best.fit) best = { fit, lag };
  }
  return best.lag;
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

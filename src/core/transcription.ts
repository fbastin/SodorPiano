import { Recording, TimeSignature, damperFall, isCompound, measureLength, quartersPerMinute } from './recording';

// From what was played to what can be written: rhythm rounded to sixteenths
// and triplets, notes shared between the two hands, a key signature. All of it
// is estimated; the score is a draft to be corrected in a notation program.
//
// Real times are in quarter notes ("beats" below), positions in the score in
// divisions of a quarter note.

/** Divisions of a quarter note: 3 for a sixteenth, 4 for a triplet eighth. */
export const DIVISIONS = 12;
const SIXTEENTH = 3;
const TRIPLET = 4;

export interface WrittenNote {
  keyIndex: number;
  velocity: number;
}

export interface WrittenChord {
  start: number;
  end: number;
  notes: WrittenNote[];   // lowest first
}

/** The two voices of a staff, the upper one first; chords of a voice never overlap. */
export type WrittenStaff = [WrittenChord[], WrittenChord[]];

export interface WrittenPedal {
  at: number;
  type: 'start' | 'stop' | 'change';
}

export interface Transcription {
  time: TimeSignature;
  bpm: number;
  fifths: number;                          // key signature
  measures: number;
  staves: [WrittenStaff, WrittenStaff];    // right hand, left hand
  pedals: WrittenPedal[];
}

interface Note extends WrittenNote {
  end: number;    // key release, in beats
  ring: number;   // when the string is damped, by the key or the pedal
}

interface Chord {
  onset: number;  // in beats
  notes: Note[];
}

interface PlacedChord extends Chord {
  slot: number;   // onset as written, in divisions
}

// Notes struck within this time, in seconds, make a chord.
const CHORD = 0.045;
// How far off the beat a careful player strikes, in seconds.
const JITTER = 0.025;
// How much better thirds must suit a beat than quarters, and what it costs to
// change from one to the other, on the scale of squared misfits.
const TRIPLET_DOUBT = 0.5;
const TRIPLET_CHANGE = 0.5;

export function transcribe(recording: Recording): Transcription {
  const perSecond = quartersPerMinute(recording) / 60;
  const measure = measureLength(recording.time);
  const damped = damperFall(recording.pedals);
  const chords = group(recording.notes.map(n => ({
    keyIndex: n.keyIndex,
    velocity: n.velocity,
    onset: n.start * perSecond,
    end: n.end * perSecond,
    // A string left ringing on the pedal is not written longer than a measure.
    ring: Math.min(damped(n.end) * perSecond, n.end * perSecond + measure),
  })), CHORD * perSecond);

  const left = splitHands(chords);
  const staves = [false, true].map(isLeft => {
    const played = chords
      .map((c, i) => ({ onset: c.onset, notes: c.notes.filter((_, k) => (k < left[i]) === isLeft) }))
      .filter(c => c.notes.length);
    return writeStaff(played, isCompound(recording.time), perSecond);
  }) as [WrittenStaff, WrittenStaff];

  const end = Math.max(1, ...staves.flat(2).map(c => c.end));
  const measures = Math.ceil(end / (measure * DIVISIONS));
  return {
    time: recording.time,
    bpm: recording.bpm,
    fifths: keySignature(recording),
    measures,
    staves,
    pedals: writePedals(recording.pedals.map(p => ({ ...p, time: p.time * perSecond })), measures * measure * DIVISIONS),
  };
}

// Notes struck together, lowest first. A chord never holds a key twice.
function group(notes: (Note & { onset: number })[], within: number): Chord[] {
  const chords: (Chord & { first: number; sum: number })[] = [];
  for (const { onset, ...note } of [...notes].sort((a, b) => a.onset - b.onset)) {
    let chord = chords[chords.length - 1];
    if (!chord || onset - chord.first > within || chord.notes.some(n => n.keyIndex === note.keyIndex)) {
      chord = { onset, first: onset, sum: 0, notes: [] };
      chords.push(chord);
    }
    chord.notes.push(note);
    chord.sum += onset;
    chord.onset = chord.sum / chord.notes.length;
  }
  for (const c of chords) c.notes.sort((a, b) => a.keyIndex - b.keyIndex);
  return chords;
}

// ---------------------------------------------------------------------------
// Hands

const MIDDLE_C = 39;
const REACH = 12;          // semitones a hand spans without effort

interface Hand {
  at: number;              // middle of the last keys struck
  since: number;           // when, in beats
  held: Note[];
}

interface Hands {
  cost: number;
  left: Hand;
  right: Hand;
  splits: { count: number; before: Hands['splits'] } | null;
}

/**
 * For each chord, how many of its notes, from the lowest, the left hand
 * plays. The cheapest way through the piece is kept: hands that do not
 * stretch, leap or cross, each on its side of middle C if nothing else tells.
 */
function splitHands(chords: Chord[]): number[] {
  let paths: Hands[] = [{
    cost: 0,
    left: { at: MIDDLE_C - 12, since: -1, held: [] },
    right: { at: MIDDLE_C + 12, since: -1, held: [] },
    splits: null,
  }];
  for (const { onset, notes } of chords) {
    // One path is kept for each way of sharing this chord.
    paths = Array.from({ length: notes.length + 1 }, (_, count) => {
      let best: Hands | null = null;
      for (const path of paths) {
        const left = play(path.left, notes.slice(0, count), onset, 1);
        const right = play(path.right, notes.slice(count), onset, -1);
        const crossed = left.hand.held.some(l => right.hand.held.some(r => l.keyIndex > r.keyIndex));
        const cost = path.cost + left.cost + right.cost + (crossed ? 10 : 0);
        if (!best || cost < best.cost) {
          best = { cost, left: left.hand, right: right.hand, splits: { count, before: path.splits } };
        }
      }
      return best!;
    });
  }
  const counts: number[] = [];
  const best = paths.reduce((a, b) => (b.cost < a.cost ? b : a));
  for (let s = best.splits; s; s = s.before) counts.push(s.count);
  return counts.reverse();
}

// `side` is 1 for the left hand, at ease below middle C, and -1 for the right.
function play(hand: Hand, notes: Note[], onset: number, side: 1 | -1): { cost: number; hand: Hand } {
  const held = hand.held.filter(n => n.end > onset + 0.05);
  if (!notes.length) return { cost: 0, hand: { ...hand, held } };
  const keys = [...held, ...notes].map(n => n.keyIndex);
  const span = Math.max(...keys) - Math.min(...keys);
  const at = notes.reduce((sum, n) => sum + n.keyIndex, 0) / notes.length;
  const cost =
    Math.max(0, span - REACH) * 3 +
    Math.max(0, keys.length - 5) * 10 +
    Math.abs(at - hand.at) * 0.15 / (1 + Math.max(0, onset - hand.since)) +
    notes.reduce((sum, n) => sum + Math.max(0, (n.keyIndex - MIDDLE_C) * side), 0) * 0.3;
  return { cost, hand: { at, since: onset, held: [...held, ...notes] } };
}

// ---------------------------------------------------------------------------
// Rhythm

function writeStaff(chords: Chord[], compound: boolean, perSecond: number): WrittenStaff {
  const jitter = JITTER * perSecond;
  const onsets = chords.map(c => c.onset);
  const triplets = compound ? new Set<number>() : tripletBeats(onsets, jitter);
  const slots = placeOnsets(onsets, triplets, jitter);

  const placed: PlacedChord[] = [];
  chords.forEach((c, i) => {
    const last = placed[placed.length - 1];
    if (last?.slot !== slots[i]) {
      placed.push({ ...c, notes: [...c.notes], slot: slots[i] });
      return;
    }
    // Too fast to be written apart: one chord, each key once.
    for (const n of c.notes) if (!last.notes.some(m => m.keyIndex === n.keyIndex)) last.notes.push(n);
    last.notes.sort((a, b) => a.keyIndex - b.keyIndex);
  });

  // Notes held while others move go to a voice of their own.
  const moving: PlacedChord[] = [];
  const held: WrittenChord[] = [];
  placed.forEach((chord, i) => {
    const next = placed[i + 1];
    const free = !held.length || held[held.length - 1].end <= chord.slot;
    // Legato overlaps the next note a little: that is not holding.
    const overlap = next && Math.max(0.12 * perSecond, 0.6 * (next.onset - chord.onset));
    const sustained = next && free ? chord.notes.filter(n => n.end - next.onset > overlap) : [];
    if (sustained.length) {
      const release = Math.max(...sustained.map(n => n.end));
      const end = Math.max(nextSlot(next.slot + 1, triplets), endSlot(release, chord.slot, triplets));
      held.push({ start: chord.slot, end, notes: sustained });
    }
    const others = chord.notes.filter(n => !sustained.includes(n));
    if (others.length) moving.push({ ...chord, notes: others });
  });

  const main = moving.map((chord, i): WrittenChord => {
    const next = moving[i + 1];
    const release = Math.max(...chord.notes.map(n => n.ring));
    let end = next?.slot ?? Infinity;
    if (next) {
      // Notes are released a little early, or detached: a short silence before
      // the next note is not written as a rest.
      const silence = next.onset - release;
      const joined = silence < 0.4 * (next.onset - chord.onset) && silence < 0.75;
      if (!joined) end = Math.min(end, endSlot(release, chord.slot, triplets));
    } else {
      end = endSlot(release, chord.slot, triplets);
    }
    return { start: chord.slot, end, notes: chord.notes };
  });
  const strip = (c: WrittenChord): WrittenChord =>
    ({ ...c, notes: c.notes.map(({ keyIndex, velocity }) => ({ keyIndex, velocity })) });
  return orderVoices(main.map(strip), held.map(strip));
}

/**
 * The beats counted in three. A beat is, when its notes fall clearly nearer
 * the thirds than the quarters; triplets come in runs, so that changing from
 * one count to the other must be worth it.
 */
function tripletBeats(onsets: number[], jitter: number): Set<number> {
  const beats = new Map<number, number[]>();
  for (const t of onsets) {
    const beat = Math.floor(t);
    beats.set(beat, [...(beats.get(beat) ?? []), t - beat]);
  }
  const misfit = (fractions: number[], parts: number) => {
    const slots = fractions.map(f => Math.round(f * parts));
    return fractions.reduce((sum, f, i) => sum + ((f - slots[i] / parts) / jitter) ** 2 / 2, 0) +
      (slots.length - new Set(slots).size) * 6;
  };
  const last = Math.max(-1, ...beats.keys());
  let costs = [0, TRIPLET_CHANGE];
  const cameFrom: number[][] = [];
  for (let beat = 0; beat <= last; beat++) {
    const fractions = beats.get(beat) ?? [];
    const fit = [misfit(fractions, 4), misfit(fractions, 3) + TRIPLET_DOUBT];
    const from = [0, 1].map(k => (costs[1 - k] + TRIPLET_CHANGE < costs[k] ? 1 - k : k));
    costs = [0, 1].map(k => costs[from[k]] + (from[k] === k ? 0 : TRIPLET_CHANGE) + fit[k]);
    cameFrom.push(from);
  }
  const triplets = new Set<number>();
  let count = costs[1] < costs[0] ? 1 : 0;
  for (let beat = last; beat >= 0; beat--) {
    if (count) triplets.add(beat);
    count = cameFrom[beat][count];
  }
  return triplets;
}

const isTriplet = (triplets: Set<number>, slot: number) => triplets.has(Math.floor(slot / DIVISIONS));

/** The first position at or after `slot` where a note can start or end. */
function nextSlot(slot: number, triplets: Set<number>): number {
  const step = isTriplet(triplets, slot) ? TRIPLET : SIXTEENTH;
  const beat = Math.floor(slot / DIVISIONS) * DIVISIONS;
  return beat + Math.ceil((slot - beat) / step) * step;
}

/** Positions where a note can start or end, between two times in beats. */
function slotsBetween(from: number, to: number, triplets: Set<number>): number[] {
  const slots: number[] = [];
  const first = Math.max(0, Math.ceil(from * DIVISIONS));
  for (let s = nextSlot(first, triplets); s <= to * DIVISIONS; s = nextSlot(s + 1, triplets)) slots.push(s);
  return slots;
}

/**
 * Where each chord is written: near where it was played, in order, and apart
 * from the previous one whenever there is room.
 */
function placeOnsets(onsets: number[], triplets: Set<number>, jitter: number): number[] {
  interface Place { slot: number; cost: number; before: Place | null }
  let places: Place[] = [];
  for (const onset of onsets) {
    const candidates = slotsBetween(onset - 0.4, onset + 0.4, triplets);
    const next: Place[] = [];
    for (const slot of candidates) {
      const misfit = ((slot / DIVISIONS - onset) / jitter) ** 2 / 2;
      let best: Place | null = null;
      for (const p of places) {
        if (p.slot > slot) continue;
        const cost = p.cost + misfit + (p.slot === slot ? 8 : 0);
        if (!best || cost < best.cost) best = { slot, cost, before: p };
      }
      if (best) next.push(best);
      else if (!places.length) next.push({ slot, cost: misfit, before: null });
    }
    places = next;
  }
  const slots: number[] = [];
  if (!places.length) return slots;
  let place: Place | null = places.reduce((a, b) => (b.cost < a.cost ? b : a));
  for (; place; place = place.before) slots.push(place.slot);
  return slots.reverse();
}

/**
 * Where a note followed by a silence ends: near its release, rather later
 * than earlier, and rather on a beat than between two.
 */
function endSlot(release: number, start: number, triplets: Set<number>): number {
  let best = nextSlot(start + 1, triplets);
  let bestCost = Infinity;
  for (const slot of slotsBetween(release - 0.6, release + 1.1, triplets)) {
    if (slot <= start) continue;
    const late = slot / DIVISIONS - release;
    const inBeat = slot % DIVISIONS;
    const cost = (late > 0 ? late / 2 : -late) + (inBeat === 0 ? 0 : inBeat % SIXTEENTH === 0 && inBeat !== 6 ? 0.25 : 0.12);
    if (cost < bestCost) { best = slot; bestCost = cost; }
  }
  return best;
}

/**
 * The upper voice first. Where the two sound together, the voice whose notes
 * are higher is the upper one; elsewhere there is only one voice, the first.
 */
function orderVoices(moving: WrittenChord[], held: WrittenChord[]): WrittenStaff {
  const voices: WrittenStaff = [[], []];
  const all = [...moving.map(chord => ({ chord, isHeld: false })), ...held.map(chord => ({ chord, isHeld: true }))]
    .sort((a, b) => a.chord.start - b.chord.start);
  const pitch = (chords: typeof all) => {
    const keys = chords.flatMap(c => c.chord.notes.map(n => n.keyIndex));
    return keys.reduce((a, b) => a + b, 0) / keys.length;
  };
  for (let i = 0; i < all.length;) {
    // A stretch where chords overlap from one to the next.
    let j = i;
    for (let end = all[i].chord.start + 1; j < all.length && all[j].chord.start < end; j++) {
      end = Math.max(end, all[j].chord.end);
    }
    const stretch = all.slice(i, j);
    const sustained = stretch.filter(c => c.isHeld);
    const others = stretch.filter(c => !c.isHeld);
    const heldOnTop = sustained.length > 0 && (!others.length || pitch(sustained) > pitch(others));
    for (const c of stretch) voices[c.isHeld === heldOnTop ? 0 : 1].push(c.chord);
    i = j;
  }
  return voices;
}

// Pedal moves, to the nearest sixteenth. Lifted and pressed again at the same
// place, it is changed.
function writePedals(moves: { time: number; down: boolean }[], end: number): WrittenPedal[] {
  const presses: { from: number; to: number }[] = [];
  let from: number | null = null;
  for (const { time, down } of moves) {
    const at = Math.min(end, Math.round(time * DIVISIONS / SIXTEENTH) * SIXTEENTH);
    if (down) {
      from = Math.max(at, presses[presses.length - 1]?.to ?? 0);
    } else if (from !== null) {
      if (at > from) presses.push({ from, to: at });
      from = null;
    }
  }
  return presses.flatMap((p, i): WrittenPedal[] => [
    { at: p.from, type: presses[i - 1]?.to === p.from ? 'change' : 'start' },
    ...(presses[i + 1]?.from === p.to ? [] : [{ at: p.to, type: 'stop' as const }]),
  ]);
}

// ---------------------------------------------------------------------------
// Key and spelling

// How often each degree is met in a major and a minor key, from the tonic up
// (counted by Temperley in the Kostka and Payne harmony textbook).
const MAJOR = [0.748, 0.060, 0.488, 0.082, 0.670, 0.460, 0.096, 0.715, 0.104, 0.366, 0.057, 0.400];
const MINOR = [0.712, 0.084, 0.474, 0.618, 0.049, 0.460, 0.105, 0.747, 0.404, 0.067, 0.133, 0.330];

/** The key signature that suits the notes best: sharps, or flats if negative. */
export function keySignature(recording: Pick<Recording, 'notes'>): number {
  const heard = new Array(12).fill(0);
  for (const n of recording.notes) {
    heard[(n.keyIndex + 9) % 12] += Math.min(1, Math.max(0.1, n.end - n.start));
  }
  let best = { fit: -Infinity, fifths: 0 };
  for (let tonic = 0; tonic < 12; tonic++) {
    for (const [profile, toMajor] of [[MAJOR, 0], [MINOR, 3]] as const) {
      const fit = correlation(heard, heard.map((_, pitch) => profile[(pitch - tonic + 12) % 12]));
      const fifths = ((tonic + toMajor) * 7) % 12;
      if (fit > best.fit + 1e-9) best = { fit, fifths: fifths > 6 ? fifths - 12 : fifths };
    }
  }
  return best.fifths;
}

function correlation(a: number[], b: number[]): number {
  const mean = (v: number[]) => v.reduce((x, y) => x + y, 0) / v.length;
  const [ma, mb] = [mean(a), mean(b)];
  let ab = 0, aa = 0, bb = 0;
  a.forEach((x, i) => {
    ab += (x - ma) * (b[i] - mb);
    aa += (x - ma) ** 2;
    bb += (b[i] - mb) ** 2;
  });
  return aa && bb ? ab / Math.sqrt(aa * bb) : 0;
}

/**
 * How a key is written under a key signature: letter 0–6 (C to B) and
 * alteration. Notes outside the key are the ones met most: in C major,
 * E flat and B flat, F, C and G sharp.
 */
export function spell(keyIndex: number, fifths: number): { letter: number; alter: number } {
  const pitch = (keyIndex + 9) % 12;
  // Position on the line of fifths: … B flat -2, F -1, C 0, G 1 … F sharp 6 …
  const lowest = fifths - 3;
  const position = lowest + ((pitch * 7 - lowest) % 12 + 12) % 12;
  const fromF = position + 1;
  const letter = [3, 0, 4, 1, 5, 2, 6][((fromF % 7) + 7) % 7];
  return { letter, alter: Math.floor(fromF / 7) };
}

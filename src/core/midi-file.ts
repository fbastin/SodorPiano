import { Recording, align, quartersPerMinute } from './recording';

// Writes a recording as a Standard MIDI File: the notes as they were played,
// not rounded, under the tempo and the time signature of the metronome.

const TICKS = 960;      // per quarter note

export function writeMidiFile(recording: Recording, title: string): Uint8Array {
  const { notes, pedals, time } = align(recording);
  const perMinute = quartersPerMinute(recording);
  const tick = (seconds: number) => Math.round(seconds * perMinute / 60 * TICKS);

  // `order` settles what comes first at the same tick: a key goes up before it
  // is struck again.
  const events: { at: number; order: number; data: number[] }[] = [];
  for (const n of notes) {
    const start = tick(n.start);
    const pitch = n.keyIndex + 21;
    const velocity = Math.max(1, Math.min(127, Math.round(n.velocity * 127)));
    events.push({ at: start, order: 2, data: [0x90, pitch, velocity] });
    events.push({ at: Math.max(start + 1, tick(n.end)), order: 0, data: [0x80, pitch, 64] });
  }
  for (const p of pedals) events.push({ at: tick(p.time), order: 1, data: [0xb0, 64, p.down ? 127 : 0] });
  events.sort((a, b) => a.at - b.at || a.order - b.order);

  const name = [...new TextEncoder().encode(title)];
  const track: number[] = [
    0, 0xff, 0x03, ...variableLength(name.length), ...name,
    0, 0xff, 0x51, 0x03, ...bytes(Math.round(60e6 / perMinute), 3),
    // Time signature; 24 MIDI clocks per quarter note, 8 thirty-seconds to a quarter.
    0, 0xff, 0x58, 0x04, time.beats, Math.log2(time.beatType), time.beatType === 8 ? 36 : 24, 8,
  ];
  let now = 0;
  for (const { at, data } of events) {
    track.push(...variableLength(at - now), ...data);
    now = at;
  }
  track.push(0, 0xff, 0x2f, 0);

  return new Uint8Array([
    ...ascii('MThd'), ...bytes(6, 4), ...bytes(0, 2), ...bytes(1, 2), ...bytes(TICKS, 2),
    ...ascii('MTrk'), ...bytes(track.length, 4), ...track,
  ]);
}

const ascii = (text: string) => [...text].map(c => c.charCodeAt(0));

const bytes = (value: number, count: number) =>
  Array.from({ length: count }, (_, i) => (value >> (8 * (count - 1 - i))) & 0xff);

// Seven bits per byte, the high bit set on all but the last.
function variableLength(value: number): number[] {
  const out = [value & 0x7f];
  for (let v = value >> 7; v > 0; v >>= 7) out.unshift((v & 0x7f) | 0x80);
  return out;
}

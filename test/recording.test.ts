import { afterEach, describe, expect, test, vi } from 'vitest';
import { Metronome } from '../src/core/metronome';
import { writeMidiFile } from '../src/core/midi-file';
import { parseMusicXml } from '../src/core/parser';
import { recordingToScore } from '../src/core/recorded-score';
import { PedalMove, Recorder, Recording, TimeSignature, align } from '../src/core/recording';
import { keySignature, spell, transcribe } from '../src/core/transcription';
import { keyName } from './helpers';

const FOUR_FOUR = { beats: 4, beatType: 4 };
const C4 = 39;

/** Notes given in quarter notes, [key, start, end], played at 60 quarters a minute: one per second. */
function played(notes: [number, number, number][], time: TimeSignature = FOUR_FOUR, pedals: PedalMove[] = []): Recording {
  const compound = time.beatType === 8;
  return {
    notes: notes.map(([keyIndex, start, end]) => ({ keyIndex, start, end, velocity: 0.6 })),
    pedals, bpm: compound ? 40 : 60, time,
  };
}

/** The chords of a voice as "start-end keys", in quarter notes. */
const written = (recording: Recording, staff: 0 | 1 = 0, voice: 0 | 1 = 0) =>
  transcribe(align(recording)).staves[staff][voice].map(c =>
    `${+(c.start / 12).toFixed(2)}-${+(c.end / 12).toFixed(2)} ${c.notes.map(n => keyName(n.keyIndex)).join(' ')}`);

const xmlOf = (recording: Recording) =>
  new DOMParser().parseFromString(recordingToScore(recording, 'Test')!.source!.text, 'text/xml');

/** The notes of a staff in the MusicXML, as types: "quarter", "eighth.", "rest half"… */
const types = (recording: Recording, staff = 1) =>
  Array.from(xmlOf(recording).querySelectorAll('note'))
    .filter(n => n.querySelector('staff')!.textContent === String(staff) && !n.querySelector('chord'))
    .map(n => (n.querySelector('rest') ? 'rest ' : '') + (n.querySelector('type')?.textContent ?? 'measure') +
      '.'.repeat(n.querySelectorAll('dot').length) + (n.querySelector('time-modification') ? ' in 3' : '') +
      (n.querySelector('tie[type="start"]') ? ' ~' : ''));

describe('recorder', () => {
  test('keys, pedal, and what is still down at the end', () => {
    const r = new Recorder();
    r.pedal(false, 0);                 // already up: nothing to write
    r.noteOn(C4, 0.5, 1);
    r.pedal(true, 1.2);
    r.noteOff(C4, 2);
    r.noteOn(C4 + 4, 0.7, 2);
    const { notes, pedals } = r.finish(5, 60, FOUR_FOUR);
    expect(notes).toEqual([
      { keyIndex: C4, start: 1, end: 2, velocity: 0.5 },
      { keyIndex: C4 + 4, start: 2, end: 5, velocity: 0.7 },
    ]);
    expect(pedals).toEqual([{ time: 1.2, down: true }, { time: 5, down: false }]);
  });

  test('a note struck on the screen lasts until the next one, a chord stays whole', () => {
    const r = new Recorder();
    r.strike(C4, 0.5, 0, 2.5);
    r.strike(C4 + 4, 0.5, 0.02, 2.5);
    r.strike(C4 + 7, 0.5, 1, 2.5);
    expect(r.finish(10, 60, FOUR_FOUR).notes.map(n => [n.start, n.end])).toEqual([[0, 1], [0.02, 1], [1, 3.5]]);
  });
});

describe('alignment with the metronome', () => {
  const quarters = (shift: number) => played([0, 1, 2, 3, 4, 5].map(i => [C4 + i, i + shift, i + shift + 0.9]));

  test('a constant lag is removed', () => {
    // The last one, as through headphones that sound later than the browser says.
    for (const lag of [-0.05, 0.05, 0.2]) {
      align(quarters(lag)).notes.forEach((n, i) => expect(Math.abs(n.start - i)).toBeLessThan(0.01));
    }
  });

  test('syncopations are not taken for a lag', () => {
    const offbeat = played([
      [C4, 0, 0.5], [C4 + 2, 0.5, 1.5], [C4 + 4, 1.5, 2.5], [C4 + 5, 2.5, 3.5], [C4 + 7, 3.5, 4], [C4 + 5, 4, 5], [C4 + 4, 5.75, 6],
    ]);
    align(offbeat).notes.forEach((n, i) => expect(n.start).toBeCloseTo(offbeat.notes[i].start, 1));
  });

  test('measures left empty before the first note are dropped', () => {
    expect(written(quarters(9))[0]).toBe('1-2 C4');
  });

  test('an upbeat played during the count-in opens the piece', () => {
    expect(written(quarters(-1)).slice(0, 2)).toEqual(['3-4 C4', '4-5 C#4']);
  });
});

describe('transcription', () => {
  test('uneven playing is rounded to the rhythm meant', () => {
    expect(written(played([
      [C4 + 12, 0.02, 0.9], [C4 + 14, 0.98, 1.4], [C4 + 16, 1.53, 1.9], [C4 + 17, 2.03, 2.2], [C4 + 19, 2.24, 2.5],
      [C4 + 21, 2.49, 2.95], [C4 + 23, 3.02, 3.9],
    ]))).toEqual(['0-1 C5', '1-1.5 D5', '1.5-2 E5', '2-2.25 F5', '2.25-2.5 G5', '2.5-3 A5', '3-4 B5']);
  });

  test('triplets, among eighths and sixteenths', () => {
    const recording = played([
      [C4 + 12, 0, 0.3], [C4 + 14, 0.35, 0.6], [C4 + 16, 0.66, 1], [C4 + 17, 1, 1.5], [C4 + 16, 1.5, 2],
      [C4 + 14, 2, 2.6], [C4 + 12, 2.67, 3], [C4 + 12, 3, 4],
    ]);
    expect(types(recording)).toEqual([
      'eighth in 3', 'eighth in 3', 'eighth in 3', 'eighth', 'eighth', 'quarter in 3', 'eighth in 3', 'quarter']);
  });

  test('a short silence is not written, a long one is', () => {
    expect(written(played([[C4 + 12, 0, 0.7], [C4 + 14, 1, 1.4], [C4 + 16, 3, 4]])))
      .toEqual(['0-1 C5', '1-1.5 D5', '3-4 E5']);
  });

  test('each hand on its staff, even past middle C', () => {
    const recording = played([
      [C4 - 24, 0, 2], [C4 - 12, 0, 2], [C4 + 12, 0, 1], [C4 + 16, 1, 2],
      [C4 - 5, 2, 3], [C4, 2, 3], [C4 + 4, 2, 3], [C4 + 19, 2, 3], [C4 + 24, 2, 3],
    ]);
    expect(written(recording, 1)).toEqual(['0-2 C2 C3', '2-3 G3 C4 E4']);
    expect(written(recording, 0)).toEqual(['0-1 C5', '1-2 E5', '2-3 G5 C6']);
  });

  test('a note held while others move has its own voice, the upper one if it is higher', () => {
    const recording = played([[C4 + 24, 0, 4], [C4 + 12, 0, 1], [C4 + 14, 1, 2], [C4 + 12, 2, 3], [C4 + 14, 3, 4]]);
    expect(written(recording, 0, 0)).toEqual(['0-4 C6']);
    expect(written(recording, 0, 1)).toEqual(['0-1 C5', '1-2 D5', '2-3 C5', '3-4 D5']);
  });

  test('notes are kept, whatever the speed', () => {
    const fast = played(Array.from({ length: 16 }, (_, i) => [C4 + i, i / 8, i / 8 + 0.12]));
    expect(transcribe(align(fast)).staves.flat(2).flatMap(c => c.notes)).toHaveLength(16);
  });

  test('pedal, changed where it is lifted and pressed again', () => {
    const recording = played([[C4, 0, 4], [C4, 4, 8]], FOUR_FOUR, [
      { time: 0.1, down: true }, { time: 2.02, down: false }, { time: 2.1, down: true }, { time: 4.02, down: false },
      { time: 5, down: true }, { time: 5.03, down: false },
    ]);
    expect(transcribe(recording).pedals).toEqual([
      { at: 0, type: 'start' }, { at: 24, type: 'change' }, { at: 48, type: 'stop' }]);
  });
});

describe('key and spelling', () => {
  const scale = (tonic: number, steps: number[]) =>
    played([...steps, 12, 7, 4, 0].map((s, i) => [tonic + s, i, i + 1]));
  const MAJOR = [0, 2, 4, 5, 7, 9, 11];

  test('the key signature of major scales', () => {
    // From C, up by fifths, then down.
    expect([0, 7, 2, 9].map(t => keySignature(scale(C4 + t, MAJOR)))).toEqual([0, 1, 2, 3]);
    expect([5, 10, 3].map(t => keySignature(scale(C4 + t, MAJOR)))).toEqual([-1, -2, -3]);
  });

  test('black keys follow the key', () => {
    const names = (fifths: number) => [1, 3, 6, 8, 10].map(k => {
      const { letter, alter } = spell(C4 + k, fifths);
      return 'CDEFGAB'[letter] + (alter > 0 ? '#' : 'b');
    }).join(' ');
    expect(names(0)).toBe('C# Eb F# G# Bb');
    expect(names(4)).toBe('C# D# F# G# A#');
    expect(names(-4)).toBe('Db Eb Gb Ab Bb');
  });
});

describe('MusicXML', () => {
  test('long notes are cut at the beats and tied', () => {
    expect(types(played([[C4 + 12, 0.5, 2], [C4 + 14, 2, 2.5], [C4 + 12, 2.5, 5], [C4 + 12, 5, 8]])))
      .toEqual(['rest eighth', 'quarter.', 'eighth', 'quarter. ~', 'quarter', 'half.']);
    // In 6/8, by three eighths.
    expect(types(played([[C4 + 12, 0, 2], [C4 + 14, 2, 3]], { beats: 6, beatType: 8 })))
      .toEqual(['quarter. ~', 'eighth', 'quarter']);
  });

  test('beams join the notes of a beat', () => {
    const xml = xmlOf(played([[C4 + 12, 0, 0.75], [C4 + 14, 0.75, 1], [C4 + 12, 1, 1.5], [C4 + 14, 1.5, 2], [C4 + 12, 2, 4]]));
    const beams = Array.from(xml.querySelectorAll('note')).slice(0, 5)
      .map(n => Array.from(n.querySelectorAll('beam')).map(b => b.textContent).join('+'));
    expect(beams).toEqual(['begin', 'end+backward hook', 'begin', 'end', '']);
  });

  test('every measure is full on both staves', () => {
    const recording = played([[C4 + 12, 0.33, 0.6], [C4 + 14, 0.67, 1.2], [C4 + 12, 2.25, 6.5], [C4 + 24, 2.25, 3], [C4 - 24, 5, 5.3]]);
    for (const measure of Array.from(xmlOf(recording).querySelectorAll('measure'))) {
      for (const voice of ['1', '5']) {
        const length = Array.from(measure.querySelectorAll('note'))
          .filter(n => n.querySelector('voice')!.textContent === voice && !n.querySelector('chord'))
          .reduce((sum, n) => sum + Number(n.querySelector('duration')!.textContent), 0);
        expect(length).toBe(48);
      }
    }
  });

  test('read back, it has the same notes, at the same place, as loud', () => {
    const recording = played([
      [C4 + 12, 0, 1], [C4 + 16, 0, 1], [C4 + 14, 1, 1.33], [C4 + 15, 1.33, 1.67], [C4 + 16, 1.67, 2], [C4 + 18, 2, 6], [C4 - 20, 0, 6],
    ]);
    recording.notes.forEach((n, i) => { n.velocity = 0.3 + i / 10; });
    const score = recordingToScore(recording, 'Rags & <riches>')!;
    const back = parseMusicXml(score.source!.text);
    expect(back.title).toBe('Rags & <riches>');
    expect(back.measures).toEqual(score.measures);
    const list = (notes: typeof back.notes) => notes
      .map(n => ({ key: n.keyIndex, time: n.time, velocity: n.velocity!, letter: n.letter }))
      .sort((a, b) => a.key - b.key);
    const [from, to] = [list(score.notes), list(back.notes)];
    expect(to.map(n => n.key)).toEqual(from.map(n => n.key));
    to.forEach((n, i) => {
      expect(n.time).toBeCloseTo(from[i].time, 1);
      expect(n.velocity).toBeCloseTo(from[i].velocity, 3);
      expect(n.letter).toBe(from[i].letter);
    });
  });
});

test('the score plays exactly what was played, strings ringing on the pedal', () => {
  const recording = played([[C4, 0, 0.4], [C4 + 4, 1.07, 1.5]], FOUR_FOUR, [{ time: 0.2, down: true }, { time: 3, down: false }]);
  const score = recordingToScore(recording, 'Test')!;
  expect(score.notes.map(n => [n.time, n.hold, n.duration].map(x => +x!.toFixed(2)))).toEqual([[0, 0.4, 3], [1.07, 0.43, 1.93]]);
  expect(recordingToScore({ ...recording, notes: [] }, 'Test')).toBeNull();
});

test('MIDI file: the notes and the pedal at their exact time', () => {
  const recording = played([[C4, 0, 0.5], [C4, 0.5, 1.26]], { beats: 3, beatType: 4 }, [{ time: 0.25, down: true }, { time: 1, down: false }]);
  const file = writeMidiFile(recording, 'Été');
  const text = (from: number, to: number) => String.fromCharCode(...file.slice(from, to));
  expect([text(0, 4), [...file.slice(8, 14)]]).toEqual(['MThd', [0, 0, 0, 1, 960 >> 8, 960 & 255]]);
  expect(text(14, 18)).toBe('MTrk');
  expect(new DataView(file.buffer).getUint32(18)).toBe(file.length - 22);

  let i = 22;
  let tick = 0;
  const events: string[] = [];
  while (i < file.length) {
    let delta = 0;
    do delta = delta * 128 + (file[i] & 127); while (file[i++] & 128);
    tick += delta;
    const status = file[i];
    const size = status === 0xff ? 3 + file[i + 2] : 3;
    events.push(`${tick} ${[...file.slice(i, i + size)].map(b => b.toString(16)).join(' ')}`);
    i += size;
  }
  expect(events).toEqual([
    '0 ff 3 5 c3 89 74 c3 a9',        // name, in UTF-8
    '0 ff 51 3 f 42 40',              // a million microseconds a quarter
    '0 ff 58 4 3 2 18 8',             // 3/4
    '0 90 3c 4c', '240 b0 40 7f', '480 80 3c 40', '480 90 3c 4c', '960 b0 40 0', '1210 80 3c 40',
    '1210 ff 2f 0',
  ]);
});

describe('metronome', () => {
  afterEach(() => vi.useRealTimers());

  /** An audio clock that runs with the fake timers; sound comes out `latency` later. */
  function run(bpm: number, time: TimeSignature, throughout: boolean, latency = () => 0) {
    vi.useFakeTimers();
    const clicks: [number, string][] = [];
    const audio = {
      get currentTime() { return 100 + performance.now() / 1000; },
      get outputLatency() { return latency(); },
      click: (when: number, strength: string) => { clicks.push([+(when - audio.zero).toFixed(3), strength]); },
      stopClicks: vi.fn(),
      zero: 100 + performance.now() / 1000 + 0.3,
    };
    const metronome = new Metronome(audio);
    metronome.start(bpm, time, throughout);
    return { clicks, metronome, audio };
  }

  test('one measure counted in, then every beat until it stops', () => {
    const { clicks, metronome, audio } = run(120, FOUR_FOUR, true);
    vi.advanceTimersByTime(2000);
    expect(clicks.slice(0, 6)).toEqual([[0, 'bar'], [0.5, 'beat'], [1, 'beat'], [1.5, 'beat'], [2, 'bar'], [2.5, 'beat']]);
    metronome.stop();
    const queued = clicks.length;
    vi.advanceTimersByTime(2000);
    expect(clicks).toHaveLength(queued);
    expect(audio.stopClicks).toHaveBeenCalled();
  });

  test('the count-in alone; in 6/8, the eighths softly', () => {
    const { clicks } = run(60, { beats: 6, beatType: 8 }, false);
    vi.advanceTimersByTime(5000);
    expect(clicks.map(c => c[1])).toEqual(['bar', 'light', 'light', 'beat', 'light', 'light']);
  });

  test('a note struck on a click heard late falls on the beat', () => {
    const { metronome } = run(120, FOUR_FOUR, true, () => 0.2);
    // The first beat is computed 0.3 + 2 s after the start, and heard 0.2 s later.
    const start = performance.now();
    expect(metronome.positionAt(start + 2500)).toBeCloseTo(0, 6);
  });

  test('a wavering estimate of the output delay does not move the notes', () => {
    let reading = 0;
    // Mostly 50 ms, but now and then, and for a second at a time, 200 ms.
    const { metronome } = run(120, FOUR_FOUR, true, () => (reading++ % 40 < 10 ? 0.2 : 0.05));
    const start = performance.now();
    vi.advanceTimersByTime(20000);
    metronome.stop();
    for (let beat = 0; beat < 30; beat++) {
      expect(metronome.positionAt(start + 2350 + beat * 500)).toBeCloseTo(beat * 0.5, 6);
    }
  });

  test('an audio clock that stalls is followed: the clicks stall with it', () => {
    vi.useFakeTimers();
    const start = performance.now();
    const stalled = () => (performance.now() - start > 5000 ? 0.4 : 0);
    const metronome = new Metronome({
      get currentTime() { return (performance.now() - start) / 1000 - stalled(); },
      outputLatency: 0, click: () => {}, stopClicks: () => {},
    });
    metronome.start(120, FOUR_FOUR, true);
    vi.advanceTimersByTime(10000);
    expect(metronome.positionAt(start + 2300)).toBeCloseTo(0, 6);
    expect(metronome.positionAt(start + 8700)).toBeCloseTo(6, 6);
  });
});

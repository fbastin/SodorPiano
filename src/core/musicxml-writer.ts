import { isCompound, measureLength, quartersPerMinute } from './recording';
import { DIVISIONS, Transcription, WrittenChord, WrittenPedal, spell } from './transcription';

// Writes a transcription as MusicXML: a piano part on two staves, with beams,
// ties and triplets, the velocity of each note and the pedal.

const STEPS = 'CDEFGAB';
const STEP_SEMITONES = [0, 2, 4, 5, 7, 9, 11];

// Note values, in divisions: type and number of dots.
const VALUES: Record<number, [string, number]> = {
  3: ['16th', 0], 6: ['eighth', 0], 9: ['eighth', 1], 12: ['quarter', 0], 18: ['quarter', 1],
  24: ['half', 0], 36: ['half', 1], 48: ['whole', 0],
};
// In a triplet: three eighths, or a quarter and an eighth, in a beat.
const TRIPLET_VALUES: Record<number, string> = { 4: 'eighth', 8: 'quarter' };

// One sign on the staff: a note, a chord or a rest.
interface Sign {
  start: number;            // in divisions from the start of the measure
  length: number;
  chord: WrittenChord | null;
  tieStop: boolean;
  tieStart: boolean;
  triplet: boolean;
  tripletEdge?: 'start' | 'stop';
  beams: string[];
}

export function writeMusicXml(score: Transcription, title: string): string {
  const { time } = score;
  const length = measureLength(time) * DIVISIONS;
  const bpm = quartersPerMinute(score);
  const out: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 4.0 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">',
    '<score-partwise version="4.0">',
    `<work><work-title>${escape(title)}</work-title></work>`,
    '<identification><encoding><software>Sodor Piano</software></encoding></identification>',
    '<part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list>',
    '<part id="P1">',
  ];

  for (let m = 0; m < score.measures; m++) {
    out.push(`<measure number="${m + 1}">`);
    if (m === 0) {
      out.push(
        `<attributes><divisions>${DIVISIONS}</divisions><key><fifths>${score.fifths}</fifths></key>` +
        `<time><beats>${time.beats}</beats><beat-type>${time.beatType}</beat-type></time><staves>2</staves>` +
        '<clef number="1"><sign>G</sign><line>2</line></clef><clef number="2"><sign>F</sign><line>4</line></clef></attributes>',
        '<direction placement="above"><direction-type><metronome><beat-unit>quarter</beat-unit>' +
        `${isCompound(time) ? '<beat-unit-dot/>' : ''}<per-minute>${score.bpm}</per-minute></metronome></direction-type>` +
        `<staff>1</staff><sound tempo="${bpm}"/></direction>`);
    }

    // One voice after the other: <backup> and <forward> move between them.
    let cursor = 0;
    const moveTo = (at: number) => {
      if (at > cursor) out.push(`<forward><duration>${at - cursor}</duration></forward>`);
      if (at < cursor) out.push(`<backup><duration>${cursor - at}</duration></backup>`);
      cursor = at;
    };
    const from = m * length;
    // A mark on a barline opens the next measure, unless there is none.
    const isLast = m === score.measures - 1;
    for (const pedal of score.pedals) {
      const at = pedal.at - from;
      if (at < 0 || at > length || (at === length && !isLast)) continue;
      moveTo(at);
      out.push(pedalXml(pedal));
    }
    score.staves.forEach((voices, staff) => {
      const both = voices[1].some(c => c.start < from + length && c.end > from);
      voices.forEach((chords, voice) => {
        for (const sign of measureSigns(chords, from, length, score, voice === 0)) {
          moveTo(sign.start);
          out.push(...signXml(sign, score, staff, voice, both, sign.length === length));
          cursor += sign.length;
        }
      });
    });
    moveTo(length);
    out.push('</measure>');
  }
  out.push('</part>', '</score-partwise>', '');
  return out.join('\n');
}

// The signs of one voice in one measure. Only the first voice has all its
// rests written.
function measureSigns(chords: WrittenChord[], from: number, length: number,
                        score: Transcription, allRests: boolean): Sign[] {
  const compound = isCompound(score.time);
  const inMeasure = chords.filter(c => c.start < from + length && c.end > from);
  if (!inMeasure.length && !allRests) return [];

  // The measure cut into notes and silences…
  const spans: { start: number; end: number; chord: WrittenChord | null }[] = [];
  let at = 0;
  for (const chord of inMeasure) {
    const start = Math.max(0, chord.start - from);
    const end = Math.min(length, chord.end - from);
    if (start > at) spans.push({ start: at, end: start, chord: null });
    spans.push({ start, end, chord });
    at = end;
  }
  if (at < length) spans.push({ start: at, end: length, chord: null });

  // …then into signs, tied where a note takes several.
  const signs = spans.flatMap(({ start, end, chord }) =>
    cut(start, end, length, score, !chord).map((piece): Sign => ({
      ...piece,
      chord,
      tieStop: !!chord && from + piece.start > chord.start,
      tieStart: !!chord && from + piece.start + piece.length < chord.end,
      beams: [],
    })));

  // Triplet brackets, a beat at a time.
  const triplets = signs.filter(s => s.triplet);
  const beatOf = (s: Sign) => Math.floor(s.start / DIVISIONS);
  triplets.forEach((s, i) => {
    if (i === 0 || beatOf(triplets[i - 1]) !== beatOf(s)) s.tripletEdge = 'start';
    else if (i === triplets.length - 1 || beatOf(triplets[i + 1]) !== beatOf(s)) s.tripletEdge = 'stop';
  });
  addBeams(signs, compound ? DIVISIONS * 1.5 : DIVISIONS);

  // The second voice only needs the rests that complete a triplet.
  return allRests ? signs : signs.filter(s => s.chord || s.triplet);
}

type Piece = Pick<Sign, 'start' | 'length' | 'triplet'>;

/** Cuts a note or a rest into values that can be written, showing the beats. */
function cut(start: number, end: number, measure: number, score: Transcription, rest: boolean): Piece[] {
  if (rest && start === 0 && end === measure) return [{ start, length: measure, triplet: false }];
  // A beat holding a third of a beat is written as a triplet, on its own.
  const onThird = (at: number) => at % 3 !== 0;
  const beatAfter = (Math.floor(start / DIVISIONS) + 1) * DIVISIONS;
  if (onThird(start) && end > beatAfter) {
    return [...cut(start, beatAfter, measure, score, rest), ...cut(beatAfter, end, measure, score, rest)];
  }
  const beatBefore = Math.floor(end / DIVISIONS) * DIVISIONS;
  if (onThird(end) && start < beatBefore) {
    return [...cut(start, beatBefore, measure, score, rest), ...cut(beatBefore, end, measure, score, rest)];
  }
  if (onThird(start) || onThird(end)) return [{ start, length: end - start, triplet: true }];

  if (VALUES[end - start] && canStand(start, end, measure, score, rest)) {
    return [{ start, length: end - start, triplet: false }];
  }
  // Otherwise it is cut at the strongest beat it covers: the last one if the
  // note starts on a stronger beat than it ends, the first one if not.
  const longFirst = weight(start, measure, score) >= weight(end, measure, score);
  let at = start + 3;
  for (let p = start + 3; p < end; p += 3) {
    const more = weight(p, measure, score) - weight(at, measure, score);
    if (more > 0 || (more === 0 && longFirst)) at = p;
  }
  return [...cut(start, at, measure, score, rest), ...cut(at, end, measure, score, rest)];
}

/** How strong a position is in the measure: barline 4, half-measure 3, beat 2, eighth 1. */
function weight(at: number, measure: number, { time }: Transcription): number {
  if (at % measure === 0) return 4;
  if (isCompound(time)) return at % 18 === 0 ? 3 : at % 6 === 0 ? 1 : 0;
  if (time.beats === 4 && at % (measure / 2) === 0) return 3;
  return at % 12 === 0 ? 2 : at % 6 === 0 ? 1 : 0;
}

/** Whether a single sign from `start` to `end` leaves the beats readable. */
function canStand(start: number, end: number, measure: number, score: Transcription, rest: boolean): boolean {
  let covered = -1;
  for (let p = start + 3; p < end; p += 3) covered = Math.max(covered, weight(p, measure, score));
  const [from, to] = [weight(start, measure, score), weight(end, measure, score)];
  const compound = isCompound(score.time);
  if (rest) {
    const value = end - start;
    if (compound) return value === 18 ? start % 18 === 0 : covered < 3 && start % 18 === 0 || value <= 6;
    // Rests are not dotted, start on their own beat, and show each beat in 3/4.
    return VALUES[value][1] === 0 && start % value === 0 && !(score.time.beats === 3 && covered >= 2);
  }
  // Across the middle of a compound measure, only the whole of it.
  if (compound && covered >= 3) return start === 0 && end === measure;
  if (Math.max(from, to) >= covered) return true;
  // Plain syncopations: eighth, quarter, eighth and the like.
  return !compound && from === covered - 1 && to === covered - 1 && VALUES[end - start][1] === 0;
}

// Beams join the eighths and sixteenths of a beat, unless a rest parts them.
function addBeams(signs: Sign[], beat: number) {
  const level = (s: Sign) => s.triplet ? (s.length === 4 ? 1 : 0) : s.length === 3 ? 2 : s.length < 12 ? 1 : 0;
  let group: Sign[] = [];
  const close = () => {
    if (group.length > 1) {
      group.forEach((s, i) => {
        s.beams.push(i === 0 ? 'begin' : i === group.length - 1 ? 'end' : 'continue');
        if (level(s) < 2) return;
        const before = i > 0 && level(group[i - 1]) === 2;
        const after = i < group.length - 1 && level(group[i + 1]) === 2;
        s.beams.push(before && after ? 'continue' : after ? 'begin' : before ? 'end' : i > 0 ? 'backward hook' : 'forward hook');
      });
    }
    group = [];
  };
  for (const s of signs) {
    const last = group[group.length - 1];
    if (last && Math.floor(last.start / beat) !== Math.floor(s.start / beat)) close();
    if (s.chord && level(s) > 0) group.push(s);
    else close();
  }
  close();
}

function signXml(sign: Sign, score: Transcription, staff: number, voice: number,
                   twoVoices: boolean, wholeMeasure: boolean): string[] {
  const { chord, length, triplet } = sign;
  const [type, dots] = triplet ? [TRIPLET_VALUES[length], 0] : VALUES[length] ?? ['', 0];
  const head = `<duration>${length}</duration>`;
  // MusicXML fixes the order of what describes a note.
  const tail = (first: boolean, notations: string) =>
    `<voice>${staff * 4 + voice + 1}</voice>` +
    (type && !(wholeMeasure && !chord) ? `<type>${type}</type>${'<dot/>'.repeat(dots)}` : '') +
    (triplet ? '<time-modification><actual-notes>3</actual-notes><normal-notes>2</normal-notes>' +
      `${length === 4 ? '' : '<normal-type>eighth</normal-type>'}</time-modification>` : '') +
    (chord && twoVoices ? `<stem>${voice === 0 ? 'up' : 'down'}</stem>` : '') +
    `<staff>${staff + 1}</staff>` +
    (first ? sign.beams.map((b, i) => `<beam number="${i + 1}">${b}</beam>`).join('') : '') +
    (notations ? `<notations>${notations}</notations>` : '');
  const tuplet = sign.tripletEdge ? `<tuplet type="${sign.tripletEdge}"/>` : '';

  if (!chord) {
    return [`<note><rest${wholeMeasure ? ' measure="yes"' : ''}/>${head}${tail(true, tuplet)}</note>`];
  }
  return chord.notes.map((note, i) => {
    const { letter, alter } = spell(note.keyIndex, score.fifths);
    const octave = Math.floor((note.keyIndex + 21 - alter - STEP_SEMITONES[letter]) / 12) - 1;
    const ties = (sign.tieStop ? ['stop'] : []).concat(sign.tieStart ? ['start'] : []);
    // Velocity is given as a percentage of 90, MusicXML's forte.
    return `<note dynamics="${+(note.velocity * 127 / 0.9).toFixed(2)}">${i > 0 ? '<chord/>' : ''}` +
      `<pitch><step>${STEPS[letter]}</step>${alter ? `<alter>${alter}</alter>` : ''}<octave>${octave}</octave></pitch>` +
      head + ties.map(t => `<tie type="${t}"/>`).join('') +
      tail(i === 0, ties.map(t => `<tied type="${t}"/>`).join('') + (i === 0 ? tuplet : '')) + '</note>';
  });
}

const pedalXml = ({ type }: WrittenPedal) =>
  `<direction placement="below"><direction-type><pedal type="${type}" line="yes"/></direction-type><staff>2</staff></direction>`;

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

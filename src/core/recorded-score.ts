import { MusicNote, MusicScore } from '../types';
import { writeMusicXml } from './musicxml-writer';
import { Recording, align, damperFall, measureSeconds } from './recording';
import { spell, transcribe } from './transcription';

/**
 * A recording as a score. It plays back exactly what was played; its notation,
 * the MusicXML in `source`, has the rhythm rounded to be read. Null if nothing
 * was played.
 */
export function recordingToScore(recording: Recording, title: string): MusicScore | null {
  if (!recording.notes.length) return null;
  const aligned = align(recording);
  const written = transcribe(aligned);
  const damped = damperFall(aligned.pedals);
  const measures = Array.from({ length: written.measures }, (_, i) => i);
  const notes: MusicNote[] = aligned.notes.map(n => ({
    keyIndex: n.keyIndex,
    time: n.start,
    duration: Math.max(0.05, damped(n.end) - n.start),
    hold: Math.max(0.05, n.end - n.start),
    velocity: n.velocity,
    ...spell(n.keyIndex, written.fifths),
  }));
  return {
    id: `recording-${Date.now()}`,
    title,
    thumbnail: '🎼',
    notes: notes.sort((a, b) => a.time - b.time),
    measures: measures.map(i => i * measureSeconds(aligned)),
    measureOrder: measures,
    source: { format: 'musicxml', text: writeMusicXml(written, title) },
  };
}

// Sodor Piano for other pages: its sound engine (the recorded grand piano,
// its dampers, resonance and room) and a small keyboard that lights up.
// Built as assets/sodor-embed.js, under a name that does not change, so that
// a page can import it:
//
//   import { PianoAudio, MiniKeyboard } from '/SodorPiano/assets/sodor-embed.js';
//
//   const audio = new PianoAudio();
//   audio.playNote(60 - 21, 'grand', 1, 0.7);   // middle C: key 39 of 88
//
// Key indexes run from 0 (A0) to 87 (C8): a MIDI note is its index + 21.
export { PianoAudio } from './core/audio';
export { MiniKeyboard } from './ui/mini-keyboard';
export type { MiniKeyboardOptions } from './ui/mini-keyboard';

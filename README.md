# Sodor Piano Studio

A browser-based 88-key piano synthesizer with a realistic sampled grand piano, multiple sound presets, and playback of MusicXML and MuseScore scores. The **Sodor Grand** preset plays real recorded grand-piano samples; the other presets are generated in real time using the Web Audio API.

![Sodor Piano playing a score: the engraved score scrolls above the keyboard, and the keys of the chord being played light up](docs/capture.webp)

## Features

- Full 88-key piano keyboard (A0 to C8)
- 6 sound presets: Sodor Grand, Electric Whistle, Tidmouth Synth, Vicarstown Organ, Steam Whistle, Station Bell
- Sodor Grand uses 30 recorded notes × 3 velocity layers from the Salamander Grand Piano library, with velocity touch, dampers that fall when a key is released (the top strings have none, as on a real grand), sympathetic resonance and a light room reverb
- Score import and automated playback: MusicXML (`.musicxml`, `.xml`), compressed MusicXML (`.mxl`) and MuseScore 2, 3 and 4 files (`.mscz`, `.mscx`)
- Repeats (nested ones included), first/second endings, and the road map (D.C., D.S., al Fine, al Coda, section breaks) are played as MuseScore plays them; tempo changes apply to every staff
- Scores are performed with their dynamics and hairpins (crescendo, decrescendo), accents, staccato and tenuto marks, and sustain pedal; notes are scheduled on the audio clock, so chords sound together and the tempo never drifts
- A scrolling view above the keyboard follows the score as it plays: either a simple grand staff (notes placed by time, also showing the notes played by hand) or the full score, engraved with OpenSheetMusicDisplay (loaded on demand; MuseScore files are converted to MusicXML for it). It can be hidden for small screens
- A score can be opened from a link: `index.html?score=/path/to/piece.mscz` loads it, ready to play (files on the same site only)
- Volume, tempo (0.25× to 2×) and sustain pedal controls; a key struck near its front sounds louder than one grazed at the top
- Touch and mouse input support
- Live playing from a MIDI keyboard or digital piano, with velocity and sustain pedal (Chrome, Edge and Firefox)
- Recording of what is played, with a metronome, saved as sheet music (`.musicxml`) or as MIDI (`.mid`)

## Playing from a MIDI keyboard

1. Connect the keyboard to the computer with a USB cable.
2. Open the page in Chrome, Edge or Firefox (Safari does not support Web MIDI), served over HTTPS or from `localhost`.
3. Click **Connect MIDI** and accept the permission request. The status bar shows the name of the keyboard, and *loading sounds* while the piano samples are fetched: until then, some notes may be late or missing.

Keyboards can be plugged in and unplugged at any time, and several can be played together. MIDI channel 10 (drum pads and rhythms) is ignored. The sustain pedal is either up or down: there is no half-pedaling. Velocity acts on Sodor Grand only; the synthesized presets have a fixed level.

A digital piano also plays its own sound. To hear Sodor Piano alone, turn its *Local Control* off. On a Yamaha P-225, hold [METRONOME] and [RHYTHM] and press the B above middle C (B3 in the Yamaha manual, B4 on the Sodor Piano keyboard); do the same to turn it back on.

## Recording

1. Click **Record**, then set the tempo and the time signature (2/4, 3/4, 4/4 or 6/8).
2. Click **Start recording**. One measure is counted in; play with the clicks, from the first beat after it or later: empty measures at the start are dropped, and an upbeat played during the count-in is kept.
3. Click **Stop recording**. The recording can be played back and seen as a full score, and saved:
   - **Save MusicXML**: sheet music for MuseScore and other notation programs. The rhythm is rounded to sixteenths and eighth-note triplets, and the hands, the voices (two per staff) and the key are estimated: a draft to correct, not a finished score.
   - **Save MIDI**: every note at the moment it was played, with its velocity and the pedal. The better choice for free playing, without the metronome (untick **Click while playing**).

**Play Song** plays what was performed, not the rounded score. The notes come from a MIDI keyboard or from the keys on the screen; a note struck on the screen lasts until the next one. Recordings are kept in the page only: save them before closing it.

## Finding scores

Any MusicXML or MuseScore file will do. Some places to find them:

- [OpenScore](https://github.com/OpenScore): public-domain works transcribed by volunteers, released under CC0 (no restrictions). The [Lieder](https://github.com/OpenScore/Lieder) collection — songs for voice and piano — comes as MuseScore (`.mscz`) and compressed MusicXML (`.mxl`) files; the [String Quartets](https://github.com/OpenScore/StringQuartets) as `.mscx` and `.mxl`.
- [MuseScore.com](https://musescore.com/): a very large catalogue shared by its users. Downloading often requires an account, and the license varies from score to score.
- [IMSLP](https://imslp.org/): mostly scanned PDFs, but some works also have MusicXML files.
- [MusicXML example set](https://www.musicxml.com/music-in-musicxml/example-set/): a handful of reference scores, handy for a first try.

A score of a work still under copyright may only be used as its license allows.

## Sound sources & credits

The `Sodor Grand` preset plays the **Salamander Grand Piano** sample library by Alessandro Iafrati, released under the [Creative Commons Attribution 3.0](https://creativecommons.org/licenses/by/3.0/) license (CC-BY-3.0). The samples are bundled under `assets/samples/`; see `assets/samples/samples-LICENSE.txt` for full attribution.

The remaining presets are synthesized live with the Web Audio API and require no samples.

The full-score view is engraved by [OpenSheetMusicDisplay](https://opensheetmusicdisplay.org/) (BSD-3-Clause), which includes VexFlow, JSZip, pako, loglevel and typescript-collections (MIT). Their copyright notices and license texts are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

All other app code is released under the MIT license.

## Installation

```bash
git clone https://github.com/fbastin/SodorPiano.git
cd SodorPiano
npm install
```

## Usage

### Development server

```bash
npm run dev
```

Starts a local development server and opens the source page, `index.src.html` (http://localhost:5173/SodorPiano/index.src.html).

### Production build and deployment

The application is served straight from the repository: `index.html` and the bundles in `assets/` (`index-*.js`, and `notation-*.js` for the full-score view) are build output, committed alongside the sources. Edit `index.src.html`, never `index.html`.

```bash
npm run deploy
```

Builds the application and replaces `index.html` and the bundles in `assets/` with the new ones, removing those of the previous build; the samples in `assets/samples/` are left as they are. Commit the result to publish it.

`npm run build` alone builds into `dist/` without touching the served files; `npm run preview` serves that build locally.

### Deploying behind another base path

The application expects to be served under `/SodorPiano/`. To serve it elsewhere (e.g. `https://example.com/piano/`), change `base` in `vite.config.ts`, and the paths opened by the `dev` and `preview` scripts in `package.json`:

```ts
export default defineConfig({
  base: '/piano/',
  // …
});
```

Then run `npm run deploy` again.

## Testing

```bash
npm test
```

The tests check SodorPiano against MuseScore itself, on scores from MuseScore's own test suite whose expected results MuseScore publishes alongside them:

- **Repeats and jumps**: the 69 scores of `src/engraving/tests/repeat_data`, with the order in which MuseScore plays their measures (`repeat_tests.cpp`). 66 match; the 3 others, jumps landing inside a first ending, are marked as known differences.
- **Dynamics, articulations and pedal**: MuseScore's MIDI export of four scores (`src/importexport/midi/tests/midiexport_data`), and the velocities it gives under six hairpins (`midirenderer_tests.cpp`).
- **Files**: MuseScore's demo scores (formats 2 and 3), MuseScore 4 archives, the spelling of notes, and the MuseScore → MusicXML conversion used by the full-score view (same notes after a round trip).
- **MIDI input**: the messages of a simulated keyboard, and its connection (plugging, unplugging, permission refused, keyboard in use).
- **Recording**: performances with uneven timing written in the tests, their transcription, the MusicXML read back, the MIDI file byte by byte, and the metronome.
- **MusicXML and playback order**: scores and repeat structures written in the tests themselves (repeats, voltas, nested repeats, D.C. and D.S., dynamics, pedal, articulations, `.mxl` files).

Before the tests run, `scripts/fetch-fixtures.mjs` downloads the MuseScore files they need (1.3 MB) from a fixed commit of [MuseScore's repository](https://github.com/musescore/MuseScore), into `test/fixtures/`. They are MuseScore's, under GPL-3.0: they are kept out of version control and never bundled.

## Embedding in another page

In a project built with Vite (or another bundler that compiles TypeScript), you can use the `SodorPiano` class directly:

```ts
import { SodorPiano } from './SodorPiano/src/ui/piano-vanilla';

new SodorPiano(document.getElementById('piano')!);   // e.g. <div id="piano" style="width:100%;height:600px">
```

To load a score programmatically, pass a `File` or `Blob` in any supported format to `loadScoreFile`, then call `playScore`:

```ts
const piano = new SodorPiano(container);
await piano.loadScoreFile(await (await fetch('song.mscz')).blob());
piano.playScore();
```

Other public methods: `loadMusicXml(text)`, `stopScore()`, `playNote(keyIndex, duration, velocity)` (key 0 is A0, 87 is C8), `noteOn(keyIndex, velocity)` and `noteOff(keyIndex)` for a key held for a time not known in advance, `setSoundType(type)`, `setPedal(down)`, `connectMidi()` (from a click) and `disconnectMidi()`.

### Sound and a small keyboard, without a build

A page that only needs the sound and a few octaves of keys can import the built module `assets/sodor-embed.js` (from `src/embed.ts`), whose name does not change from one build to the next. It exports the sound engine, `PianoAudio`, and `MiniKeyboard`, keys that light up and can be played:

```js
import { PianoAudio, MiniKeyboard } from '/SodorPiano/assets/sodor-embed.js';

const audio = new PianoAudio();
const keys = new MiniKeyboard(document.getElementById('keys'), {
  low: 60, high: 83,            // MIDI notes, widened to whole octaves (C to B)
  labels: 'en',                 // or 'fr' (do, ré, mi… with middle C as do3), or 'none'
  onPress: note => audio.playNote(note - 21, 'grand', 1.2, 0.75),
});

await audio.preloadGrand([{ keyIndex: 60 - 21 }]);   // fetch the samples first
const t = audio.currentTime;
audio.playNote(60 - 21, 'grand', 1, 0.7, t + 0.1);  // middle C, scheduled on the audio clock
keys.press(60);                                      // light it; keys.release(60) turns it off
```

The samples are fetched from `/SodorPiano/assets/samples/`. Call `audio.currentTime` or `preloadGrand` in the click or tap that starts the sound: browsers only let a page start audio from a user gesture. The interactive music theory lessons of slashbin.net (`/musique/lecon.php`) play their examples this way.

## Project structure

```
src/
  core/
    audio.ts              Audio engine (Web Audio API): sampled grand, synthesized presets, reverb
    midi.ts               MIDI keyboard input (Web MIDI API)
    metronome.ts          Count-in and clicks, and the time of a note as the player hears it
    recording.ts          What was played, and its alignment with the metronome
    transcription.ts      Recording → notation: rhythm, hands, voices, key, spelling
    musicxml-writer.ts    Notation → MusicXML
    midi-file.ts          Recording → MIDI file
    recorded-score.ts     Recording → score, to be played and engraved
    parser.ts             MusicXML parser
    mscx.ts               MuseScore (.mscx) parser
    mscx-to-musicxml.ts   MuseScore → MusicXML conversion, for the full-score view
    timeline.ts           Shared playback model: repeats, voltas and jumps, tempo map,
                          dynamics and hairpins, pedal, ties
    zip.ts                ZIP reader for .mxl and .mscz archives
    score-file.ts         Score file loader: detects the format from the content
    score-url.ts          Score named in the page address (?score=…), same site only
  ui/
    piano-vanilla.ts      Self-contained piano UI component
    record-panel.ts       Recording controls and file saving
    staff.ts              Simple scrolling grand staff (canvas)
    notation.ts           Full-score view (OpenSheetMusicDisplay), loaded on demand
    mini-keyboard.ts      A few octaves of keys for other pages (see embed.ts)
  types.ts                Shared type definitions
  main.ts                 Application entry point
  index.ts                Library barrel export
  embed.ts                Sound engine and small keyboard for other pages, built as
                          assets/sodor-embed.js
index.src.html            Source page (Vite entry)
index.php                 Presentation page on slashbin.net, drawn from README.md
                          (English) or README.fr.md (French)
index.html                Built page, served (build output — see npm run deploy)
assets/                   Built bundles (build output) and samples/, the Salamander
                          Grand Piano samples (see samples/samples-LICENSE.txt)
scripts/deploy.mjs        Build and deployment script
scripts/fetch-fixtures.mjs  Downloads the MuseScore test files (npm test runs it)
test/                     Tests (Vitest); test/fixtures/ is downloaded, not versioned
THIRD_PARTY_NOTICES.md    Licenses of the libraries bundled in the full-score view
```

## License

MIT (application code). The bundled `Sodor Grand` piano samples are the Salamander Grand Piano by Alessandro Iafrati, CC-BY-3.0. The libraries bundled in the full-score view keep their own licenses (BSD-3-Clause and MIT); see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

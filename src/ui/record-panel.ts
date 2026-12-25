import type { PianoAudio } from '../core/audio';
import { Metronome } from '../core/metronome';
import { writeMidiFile } from '../core/midi-file';
import { recordingToScore } from '../core/recorded-score';
import { Recorder, Recording, TimeSignature, beatLength, isCompound } from '../core/recording';
import { MusicScore } from '../types';

// The recording panel: tempo and time signature, a measure counted in, then
// what is played on the MIDI keyboard or on the screen, saved as MusicXML or
// MIDI.

export interface RecordHooks {
  /** Settled once the sounds are loaded: a late one would mislead the player. */
  ready(): Promise<unknown>;
  started(): void;
  /** The score recorded, or null if nothing was played. */
  finished(score: MusicScore | null): void;
}

const SETTINGS = 'sodorpiano.record';
const TIMES = ['2/4', '3/4', '4/4', '6/8'];
const MIN_BPM = 30;
const MAX_BPM = 240;

const parseTime = (text: string): TimeSignature => {
  const [beats, beatType] = text.split('/').map(Number);
  return { beats, beatType };
};

export class RecordPanel {
  private bpm = 90;
  private time = '4/4';
  private click = true;
  private state: 'idle' | 'starting' | 'recording' = 'idle';
  private metronome: Metronome;
  private recorder: Recorder | null = null;
  private display: ReturnType<typeof setInterval> | undefined;
  private last: { recording: Recording; score: MusicScore; name: string; saved: boolean } | null = null;

  constructor(private root: HTMLElement, private audio: PianoAudio, private hooks: RecordHooks) {
    this.metronome = new Metronome(audio);
    this.readSettings();
    this.render();
  }

  /** From the count-in to the last note. */
  get active() { return this.state !== 'idle'; }

  get open() { return this.root.style.display !== 'none'; }
  set open(open: boolean) { this.root.style.display = open ? '' : 'none'; }

  // What is played, at times given by performance.now(). They are set against
  // the metronome at the end, when its clock is known best.
  noteOn(keyIndex: number, velocity: number, at: number) {
    this.recorder?.noteOn(keyIndex, velocity, at / 1000);
  }

  noteOff(keyIndex: number, at: number) {
    this.recorder?.noteOff(keyIndex, at / 1000);
  }

  strike(keyIndex: number, velocity: number, duration: number, at: number) {
    this.recorder?.strike(keyIndex, velocity, at / 1000, duration);
  }

  pedal(down: boolean, at: number) {
    this.recorder?.pedal(down, at / 1000);
  }

  /** To be called from a click: browsers only let a page start audio then. */
  async start() {
    if (this.active) return;
    if (this.last && !this.last.saved &&
        !confirm('The last recording has not been saved. Record over it?')) return;
    void this.audio.currentTime;   // starts the audio engine
    this.state = 'starting';
    this.say('Loading sounds…');
    this.update();
    await this.hooks.ready();
    if (this.state !== 'starting') return;   // stopped meanwhile

    this.last = null;
    this.state = 'recording';
    this.recorder = new Recorder();
    this.metronome.start(this.bpm, parseTime(this.time), this.click);
    if (this.audio.pedal) this.pedal(true, performance.now());
    this.say('');
    this.display = setInterval(() => this.showPosition(), 50);
    this.showPosition();
    this.update();
    this.hooks.started();
  }

  stop() {
    if (!this.active) return;
    const recorder = this.recorder;
    this.metronome.stop();
    clearInterval(this.display);
    this.recorder = null;
    this.state = 'idle';
    this.element('#sp-rec-position').textContent = '';

    if (recorder) {
      const recording = recorder.finish(performance.now() / 1000, this.bpm, parseTime(this.time),
                                        time => this.metronome.positionAt(time * 1000));
      const now = new Date();
      const two = (n: number) => String(n).padStart(2, '0');
      const day = `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
      const score = recordingToScore(recording, `Recording ${day} ${two(now.getHours())}:${two(now.getMinutes())}`);
      if (score) {
        const name = `sodor-piano-${day}-${two(now.getHours())}${two(now.getMinutes())}${two(now.getSeconds())}`;
        this.last = { recording, score, name, saved: false };
        this.say(`${count(score.measures!.length, 'measure')}, ${count(score.notes.length, 'note')}`);
      } else {
        this.say('Nothing was played');
      }
      this.update();
      this.hooks.finished(score);
    } else {
      this.say('');
      this.update();
    }
  }

  private save(format: 'musicxml' | 'mid') {
    if (!this.last) return;
    const { recording, score, name } = this.last;
    const file = format === 'mid'
      ? new Blob([writeMidiFile(recording, score.title)], { type: 'audio/midi' })
      : new Blob([score.source!.text], { type: 'application/vnd.recordare.musicxml+xml' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = `${name}.${format}`;
    link.click();
    // Browsers read the file after the click returns.
    setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
    this.last.saved = true;
  }

  private showPosition() {
    const position = this.metronome.positionAt(performance.now());
    const time = parseTime(this.time);
    const beats = Math.round(time.beats * 4 / time.beatType / beatLength(time));
    const beat = Math.floor(position * this.bpm / 60);
    this.element('#sp-rec-position').textContent = beat < 0
      ? `Count-in ${Math.max(1, beats + beat + 1)}`
      : `Measure ${Math.floor(beat / beats) + 1} · beat ${beat % beats + 1}`;
  }

  private say(message: string) {
    this.element('#sp-rec-status').textContent = message;
  }

  private element<T extends HTMLElement>(selector: string): T {
    return this.root.querySelector(selector) as T;
  }

  private update() {
    const button = this.element<HTMLButtonElement>('#sp-rec-start');
    button.classList.toggle('sp-rec-on', this.active);
    button.textContent = this.active ? 'Stop recording' : 'Start recording';
    this.root.querySelectorAll<HTMLInputElement>('input, select').forEach(input => { input.disabled = this.active; });
    this.element('#sp-rec-unit').textContent = isCompound(parseTime(this.time)) ? '♩. =' : '♩ =';
    this.element('#sp-rec-files').style.display = this.last ? '' : 'none';
  }

  private readSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem(SETTINGS) ?? '{}');
      if (saved.bpm >= MIN_BPM && saved.bpm <= MAX_BPM) this.bpm = saved.bpm;
      if (TIMES.includes(saved.time)) this.time = saved.time;
      if (typeof saved.click === 'boolean') this.click = saved.click;
    } catch (_) { /* private mode, or not ours */ }
  }

  private saveSettings() {
    try {
      localStorage.setItem(SETTINGS, JSON.stringify({ bpm: this.bpm, time: this.time, click: this.click }));
    } catch (_) { /* private mode */ }
  }

  private render() {
    this.root.innerHTML = `
      <style>
        .sp-rec {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px 16px;
          margin-top: 12px;
          font-size: 12px;
          color: #cbd5e1;
        }
        .sp-rec label, .sp-rec-files { display: flex; align-items: center; gap: 6px; }
        .sp-rec input[type="number"], .sp-rec select {
          background: #1e293b;
          color: white;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 6px;
          padding: 4px 6px;
          font: inherit;
        }
        .sp-rec input[type="number"] { width: 60px; }
        .sp-rec :disabled { opacity: 0.5; }
        .sp-rec-start { background: #1e293b; color: #fecaca; }
        .sp-rec-start:hover { background: #334155; }
        .sp-rec-start.sp-rec-on { background: #dc2626; color: white; }
        .sp-rec-save { background: #059669; color: white; }
        .sp-rec-save:hover { background: #10b981; }
        #sp-rec-position { font-variant-numeric: tabular-nums; font-weight: 700; color: white; }
      </style>
      <div class="sp-rec" role="group" aria-label="Recording">
        <label title="Metronome beats per minute"><span id="sp-rec-unit"></span>
          <input type="number" id="sp-rec-bpm" min="${MIN_BPM}" max="${MAX_BPM}" step="1" aria-label="Beats per minute"></label>
        <label>Time <select id="sp-rec-time">${TIMES.map(t => `<option>${t}</option>`).join('')}</select></label>
        <label title="Off: only the count-in is heard"><input type="checkbox" id="sp-rec-click"> Click while playing</label>
        <button class="sp-btn sp-rec-start" id="sp-rec-start"></button>
        <span id="sp-rec-position"></span>
        <span id="sp-rec-status" role="status"></span>
        <span class="sp-rec-files" id="sp-rec-files">
          <button class="sp-btn sp-rec-save" id="sp-rec-xml" title="Sheet music, rhythm rounded, for MuseScore and others">Save MusicXML</button>
          <button class="sp-btn sp-rec-save" id="sp-rec-mid" title="Exactly what was played">Save MIDI</button>
        </span>
      </div>
    `;
    const bpm = this.element<HTMLInputElement>('#sp-rec-bpm');
    bpm.value = String(this.bpm);
    bpm.onchange = () => {
      this.bpm = Math.max(MIN_BPM, Math.min(MAX_BPM, Math.round(Number(bpm.value)) || this.bpm));
      bpm.value = String(this.bpm);
      this.saveSettings();
    };
    const time = this.element<HTMLSelectElement>('#sp-rec-time');
    time.value = this.time;
    time.onchange = () => { this.time = time.value; this.saveSettings(); this.update(); };
    const click = this.element<HTMLInputElement>('#sp-rec-click');
    click.checked = this.click;
    click.onchange = () => { this.click = click.checked; this.saveSettings(); };
    this.element('#sp-rec-start').onclick = () => (this.active ? this.stop() : this.start());
    this.element('#sp-rec-xml').onclick = () => this.save('musicxml');
    this.element('#sp-rec-mid').onclick = () => this.save('mid');
    this.update();
  }
}

const count = (n: number, thing: string) => `${n} ${thing}${n === 1 ? '' : 's'}`;

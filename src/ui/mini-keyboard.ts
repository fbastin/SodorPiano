// A small keyboard for other pages: a few octaves of Sodor Piano's keys,
// which light up when a page plays notes and play them when touched.
// Notes are MIDI numbers (middle C = 60); the keys run from a C to a B.
// Octaves are numbered as each language does: middle C is C4 in English,
// do3 in French (the A of 440 Hz is la3).

const WHITE = [0, 2, 4, 5, 7, 9, 11];
const NAMES = {
  fr: ['do', 'do♯', 'ré', 'ré♯', 'mi', 'fa', 'fa♯', 'sol', 'sol♯', 'la', 'la♯', 'si'],
  en: ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'],
};

export interface MiniKeyboardOptions {
  /** Lowest and highest notes shown, widened to whole octaves (C to B). */
  low?: number;
  high?: number;
  /** Names on the white keys: in French, in English, or none. */
  labels?: 'fr' | 'en' | 'none';
  /** Called when a key is pressed by hand (mouse, touch or keyboard). */
  onPress?: (note: number) => void;
}

const STYLE_ID = 'sodor-mini-keyboard-style';
const STYLE = `
.smk { position: relative; display: flex; height: 100%; min-height: 64px; user-select: none;
  -webkit-user-select: none; touch-action: manipulation; }
.smk-white { flex: 1; position: relative; border: 1px solid rgba(148,163,184,0.7); border-top: 0;
  border-radius: 0 0 5px 5px; background: #f8f8f2; cursor: pointer; padding: 0; margin: 0;
  box-shadow: inset 0 -3px 4px rgba(0,0,0,0.08); transition: background 0.08s; font: inherit; }
.smk-white + .smk-white { border-left: 0; }
.smk-black { position: absolute; top: 0; height: 60%; z-index: 2; border: 0; padding: 0;
  border-radius: 0 0 4px 4px; cursor: pointer; background: linear-gradient(to bottom, #333, #222, #111);
  box-shadow: 1px 3px 5px rgba(0,0,0,0.5); transition: background 0.08s; }
.smk-white.smk-on { background: var(--smk-white-on, #fce7f3);
  box-shadow: inset 0 -2px 3px rgba(219,39,119,0.2); }
.smk-black.smk-on { background: var(--smk-black-on, linear-gradient(to bottom, #f472b6, #ec4899, #be185d));
  box-shadow: 0 0 10px rgba(236,72,153,0.7); }
.smk-white:focus-visible, .smk-black:focus-visible { outline: 2px solid #2563eb; outline-offset: -3px; }
.smk-label { position: absolute; left: 0; right: 0; bottom: 4px; text-align: center; pointer-events: none;
  font-size: 10px; line-height: 1; color: #475569; }
.smk-c .smk-label { font-weight: 700; color: #0f172a; }
`;

function octave(note: number, labels: 'fr' | 'en' | 'none') {
  return Math.floor(note / 12) - (labels === 'fr' ? 2 : 1);
}

function isWhite(note: number) {
  return WHITE.includes(((note % 12) + 12) % 12);
}

export class MiniKeyboard {
  readonly element: HTMLElement;
  private keys = new Map<number, HTMLElement>();
  private lit = new Map<number, number>();
  private low = 48;
  private high = 83;
  private labels: 'fr' | 'en' | 'none';
  private onPress?: (note: number) => void;

  constructor(container: HTMLElement, options: MiniKeyboardOptions = {}) {
    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = STYLE;
      document.head.appendChild(style);
    }
    this.labels = options.labels ?? 'none';
    this.onPress = options.onPress;
    this.element = document.createElement('div');
    this.element.className = 'smk';
    this.element.setAttribute('role', 'group');
    container.appendChild(this.element);
    this.setRange(options.low ?? 48, options.high ?? 83);
  }

  /** The notes shown, widened to whole octaves; the keys lit stay lit. */
  setRange(low: number, high: number) {
    const from = Math.max(21, Math.floor(Math.min(low, high) / 12) * 12);
    const to = Math.min(108, Math.floor(Math.max(low, high) / 12) * 12 + 11);
    if (from === this.low && to === this.high && this.keys.size) return;
    this.low = from;
    this.high = to;
    this.render();
  }

  get range(): [number, number] {
    return [this.low, this.high];
  }

  /** Lights a key; a key pressed twice stays lit until released twice. */
  press(note: number) {
    this.lit.set(note, (this.lit.get(note) ?? 0) + 1);
    this.keys.get(note)?.classList.add('smk-on');
  }

  release(note: number) {
    const n = (this.lit.get(note) ?? 0) - 1;
    if (n > 0) {
      this.lit.set(note, n);
      return;
    }
    this.lit.delete(note);
    this.keys.get(note)?.classList.remove('smk-on');
  }

  releaseAll() {
    this.lit.clear();
    this.keys.forEach(k => k.classList.remove('smk-on'));
  }

  private name(note: number) {
    if (this.labels === 'none') return '';
    const pc = ((note % 12) + 12) % 12;
    return NAMES[this.labels][pc] + (pc === 0 ? octave(note, this.labels) : '');
  }

  private render() {
    this.element.innerHTML = '';
    this.keys.clear();
    const whites: number[] = [];
    for (let n = this.low; n <= this.high; n++) if (isWhite(n)) whites.push(n);
    const blackWidth = (100 / whites.length) * 0.6;
    const label = this.labels === 'fr' ? 'Touche' : 'Key';
    for (let n = this.low; n <= this.high; n++) {
      const key = document.createElement('button');
      key.type = 'button';
      key.dataset.note = String(n);
      const lang = this.labels === 'en' ? 'en' : 'fr';
      key.setAttribute('aria-label', `${label} ${NAMES[lang][n % 12]}${octave(n, lang)}`);
      if (isWhite(n)) {
        key.className = 'smk-white' + (n % 12 === 0 ? ' smk-c' : '');
        if (this.labels !== 'none') {
          const span = document.createElement('span');
          span.className = 'smk-label';
          span.textContent = this.name(n);
          key.appendChild(span);
        }
      } else {
        key.className = 'smk-black';
        const before = whites.filter(w => w < n).length;
        key.style.left = `${(before / whites.length) * 100 - blackWidth / 2}%`;
        key.style.width = `${blackWidth}%`;
      }
      if (this.lit.has(n)) key.classList.add('smk-on');
      key.addEventListener('pointerdown', e => {
        e.preventDefault();
        this.onPress?.(n);
      });
      key.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.onPress?.(n);
        }
      });
      this.keys.set(n, key);
      this.element.appendChild(key);
    }
  }
}

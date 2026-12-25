export type MidiState = 'off' | 'connecting' | 'unsupported' | 'denied' | 'failed' | 'no-device' | 'busy' | 'connected';

// `at` is when the message arrived, on the clock of performance.now(): the page
// may be busy and handle it later.
export interface MidiHandlers {
  noteOn(keyIndex: number, velocity: number, at: number): void;
  noteOff(keyIndex: number, at: number): void;
  pedal(down: boolean, at: number): void;
  // Everything must be released: keyboard unplugged, MIDI switched off, or panic message.
  releaseAll(): void;
  stateChange(state: MidiState, devices: string[]): void;
}

const LOWEST_NOTE = 21; // A0, the first of the 88 keys
const PERCUSSION_CHANNEL = 9; // channel 10 for humans
const CC_SUSTAIN = 64;
const CC_ALL_SOUND_OFF = 120;
const CC_ALL_NOTES_OFF = 123;

// Listens to every MIDI keyboard plugged into the computer (Web MIDI API).
export class MidiInput {
  private access: MIDIAccess | null = null;
  // Which port and channel holds each key. A keyboard layering two voices sends every
  // note on two channels: only the first one counts, or the note would be struck twice.
  private heldBy: Map<number, string> = new Map();

  constructor(private handlers: MidiHandlers) {}

  get active() { return this.access !== null; }

  async connect() {
    if (this.access) return;
    if (!navigator.requestMIDIAccess) {
      this.handlers.stateChange('unsupported', []);
      return;
    }
    this.handlers.stateChange('connecting', []);
    try {
      this.access = await navigator.requestMIDIAccess();
    } catch (err) {
      const name = (err as DOMException).name;
      const denied = name === 'NotAllowedError' || name === 'SecurityError';
      if (!denied) console.error('MIDI initialization failed:', err);
      this.handlers.stateChange(denied ? 'denied' : 'failed', []);
      return;
    }
    this.access.onstatechange = (e) => {
      if (e.port?.type !== 'input') return;
      if (e.port.state === 'disconnected') this.releaseAll();
      this.openInputs();
    };
    await this.openInputs();
  }

  disconnect() {
    if (!this.access) return;
    this.access.onstatechange = null;
    this.access.inputs.forEach(input => {
      input.onmidimessage = null;
      input.close().catch(() => {});
    });
    this.access = null;
    this.releaseAll();
    this.handlers.stateChange('off', []);
  }

  private async openInputs() {
    const access = this.access;
    if (!access) return;
    const inputs = Array.from(access.inputs.values()).filter(i => i.state === 'connected');
    await Promise.all(inputs.map(input => {
      input.onmidimessage = (e) => { if (e.data) this.handleMessage(input.id, e.data, arrival(e)); };
      // Rejected when another program has exclusive use of the port.
      return input.open().catch(() => {});
    }));
    if (this.access !== access) return; // switched off in the meantime
    const devices = inputs.filter(i => i.connection === 'open').map(i => i.name || 'MIDI keyboard');
    this.handlers.stateChange(devices.length ? 'connected' : inputs.length ? 'busy' : 'no-device', devices);
  }

  private releaseAll() {
    this.heldBy.clear();
    this.handlers.releaseAll();
  }

  private handleMessage(portId: string, data: Uint8Array, at: number) {
    const [status, data1, data2] = data;
    const channel = status & 0x0f;
    if (channel === PERCUSSION_CHANNEL) return; // drum pads and rhythms

    switch (status & 0xf0) {
      case 0x90:
        if (data2 > 0) this.noteOn(data1 - LOWEST_NOTE, data2 / 127, `${portId}/${channel}`, at);
        else this.noteOff(data1 - LOWEST_NOTE, `${portId}/${channel}`, at); // velocity 0 = release
        break;
      case 0x80:
        this.noteOff(data1 - LOWEST_NOTE, `${portId}/${channel}`, at);
        break;
      case 0xb0:
        if (data1 === CC_SUSTAIN) this.handlers.pedal(data2 >= 64, at);
        else if (data1 === CC_ALL_SOUND_OFF || data1 === CC_ALL_NOTES_OFF) this.releaseAll();
        break;
    }
  }

  private noteOn(keyIndex: number, velocity: number, source: string, at: number) {
    if (keyIndex < 0 || keyIndex > 87) return;
    const holder = this.heldBy.get(keyIndex);
    if (holder !== undefined && holder !== source) return;
    this.heldBy.set(keyIndex, source);
    this.handlers.noteOn(keyIndex, velocity, at);
  }

  private noteOff(keyIndex: number, source: string, at: number) {
    if (this.heldBy.get(keyIndex) !== source) return;
    this.heldBy.delete(keyIndex);
    this.handlers.noteOff(keyIndex, at);
  }
}

// A stamp far from now would be on another clock.
function arrival(event: Event): number {
  const now = performance.now();
  return Math.abs(now - event.timeStamp) < 1000 ? event.timeStamp : now;
}

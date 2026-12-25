import { afterEach, describe, expect, test, vi } from 'vitest';
import { MidiInput, MidiState } from '../src/core/midi';

/** A MIDI port as the browser presents it, plugged into a fake MIDIAccess. */
function fakeMidi(names: string[], options: { busy?: boolean; error?: string } = {}) {
  const inputs = new Map<string, any>();
  const access: any = { inputs, onstatechange: null };
  const plug = (name: string) => {
    const port: any = {
      id: name, name, type: 'input', state: 'connected', connection: 'closed', onmidimessage: null,
      open: async () => {
        if (options.busy) throw new DOMException('in use', 'InvalidAccessError');
        port.connection = 'open';
      },
      close: async () => { port.connection = 'closed'; },
    };
    inputs.set(name, port);
    access.onstatechange?.({ port });
  };
  const unplug = (name: string) => {
    const port = inputs.get(name);
    port.state = 'disconnected';
    port.connection = 'pending';
    access.onstatechange?.({ port });
  };
  names.forEach(plug);
  vi.stubGlobal('navigator', {
    requestMIDIAccess: async () => {
      if (options.error) throw new DOMException('refused', options.error);
      return access;
    },
  });
  const send = (name: string, ...data: number[]) =>
    inputs.get(name).onmidimessage?.({ data: new Uint8Array(data) });
  return { plug, unplug, send };
}

/** A MidiInput whose calls are written down, in order. */
function recorder() {
  const log: string[] = [];
  const states: [MidiState, string[]][] = [];
  const midi = new MidiInput({
    noteOn: (key, velocity) => log.push(`on ${key} ${velocity.toFixed(2)}`),
    noteOff: key => log.push(`off ${key}`),
    pedal: down => log.push(down ? 'pedal down' : 'pedal up'),
    releaseAll: () => log.push('release all'),
    stateChange: (state, devices) => states.push([state, devices]),
  });
  return { midi, log, last: () => states[states.length - 1] };
}

const settled = () => new Promise(r => setTimeout(r));

afterEach(() => vi.unstubAllGlobals());

describe('MIDI messages', () => {
  test('notes, with their velocity; velocity 0 is a release', async () => {
    const { send } = fakeMidi(['P-225']);
    const { midi, log } = recorder();
    await midi.connect();
    send('P-225', 0x90, 60, 127);
    send('P-225', 0x80, 60, 64);
    send('P-225', 0x90, 21, 64);
    send('P-225', 0x90, 21, 0);
    expect(log).toEqual(['on 39 1.00', 'off 39', 'on 0 0.50', 'off 0']);
  });

  test('sustain pedal, down from the middle of its travel', async () => {
    const { send } = fakeMidi(['P-225']);
    const { midi, log } = recorder();
    await midi.connect();
    [127, 64, 63, 0].forEach(v => send('P-225', 0xb0, 64, v));
    expect(log).toEqual(['pedal down', 'pedal down', 'pedal up', 'pedal up']);
  });

  test('notes off the piano, drums, clock and other controls are ignored', async () => {
    const { send } = fakeMidi(['P-225']);
    const { midi, log } = recorder();
    await midi.connect();
    send('P-225', 0x90, 20, 80);
    send('P-225', 0x90, 109, 80);
    send('P-225', 0x99, 40, 80);
    send('P-225', 0xf8);
    send('P-225', 0xfe);
    send('P-225', 0xb0, 1, 80);
    expect(log).toEqual([]);
  });

  test('a note layered on two channels is struck once', async () => {
    const { send } = fakeMidi(['P-225']);
    const { midi, log } = recorder();
    await midi.connect();
    send('P-225', 0x90, 60, 127);
    send('P-225', 0x91, 60, 127);
    send('P-225', 0x81, 60, 64);
    send('P-225', 0x80, 60, 64);
    expect(log).toEqual(['on 39 1.00', 'off 39']);
  });

  test('each message comes with the time it arrived', async () => {
    fakeMidi(['P-225']);
    const times: number[] = [];
    const midi = new MidiInput({
      noteOn: (_key, _velocity, at) => times.push(at), noteOff: (_key, at) => times.push(at),
      pedal: (_down, at) => times.push(at), releaseAll: () => {}, stateChange: () => {},
    });
    await midi.connect();
    const port = (await navigator.requestMIDIAccess()).inputs.get('P-225')!;
    const send = (timeStamp: number, ...data: number[]) =>
      port.onmidimessage!({ data: new Uint8Array(data), timeStamp } as unknown as MIDIMessageEvent);
    const stamp = performance.now() - 40;
    send(stamp, 0x90, 60, 80);
    send(stamp + 10, 0xb0, 64, 127);
    send(stamp + 20, 0x80, 60, 64);
    expect(times).toEqual([stamp, stamp + 10, stamp + 20]);
    // A stamp from another clock: the present time instead.
    send(Date.now(), 0x90, 60, 80);
    expect(Math.abs(times[3] - performance.now())).toBeLessThan(100);
  });

  test('all notes off releases everything', async () => {
    const { send } = fakeMidi(['P-225']);
    const { midi, log } = recorder();
    await midi.connect();
    send('P-225', 0xb0, 123, 0);
    expect(log).toEqual(['release all']);
  });
});

describe('MIDI connection', () => {
  test('keyboards come and go', async () => {
    const { plug, unplug, send } = fakeMidi([]);
    const { midi, log, last } = recorder();
    await midi.connect();
    expect(last()).toEqual(['no-device', []]);
    plug('P-225');
    await settled();
    expect(last()).toEqual(['connected', ['P-225']]);
    plug('Oxygen Pro 61');
    await settled();
    expect(last()).toEqual(['connected', ['P-225', 'Oxygen Pro 61']]);
    send('P-225', 0x90, 60, 127);
    unplug('P-225');
    await settled();
    expect(log).toEqual(['on 39 1.00', 'release all']);
    expect(last()).toEqual(['connected', ['Oxygen Pro 61']]);
  });

  test('disconnecting releases everything and stops listening', async () => {
    const { send } = fakeMidi(['P-225']);
    const { midi, log, last } = recorder();
    await midi.connect();
    expect(midi.active).toBe(true);
    midi.disconnect();
    send('P-225', 0x90, 60, 127);
    expect(log).toEqual(['release all']);
    expect(last()).toEqual(['off', []]);
    expect(midi.active).toBe(false);
  });

  test('a keyboard used by another program', async () => {
    fakeMidi(['P-225'], { busy: true });
    const { midi, last } = recorder();
    await midi.connect();
    expect(last()).toEqual(['busy', []]);
  });

  test('permission refused', async () => {
    fakeMidi([], { error: 'NotAllowedError' });
    const { midi, last } = recorder();
    await midi.connect();
    expect(last()).toEqual(['denied', []]);
    expect(midi.active).toBe(false);
  });

  test('a browser without Web MIDI', async () => {
    vi.stubGlobal('navigator', {});
    const { midi, last } = recorder();
    await midi.connect();
    expect(last()).toEqual(['unsupported', []]);
  });
});

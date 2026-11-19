import { createStore } from '../state/store';
import { settingsStore, updateDrone } from '../state/settings';
import { midiToFreq } from '../music/notes';
import { getAudioContext, holdWake, unlockAudio } from './context';

/** Harmonic recipe for a warm, organ/string-like sustained tone. */
const HARMONICS = [0, 1, 0.62, 0.45, 0.32, 0.24, 0.17, 0.12, 0.08, 0.055, 0.035, 0.02];
const LEVEL = 0.22;

interface Voice {
  oscs: OscillatorNode[];
  gain: GainNode;
  semitones: number;
}

let wave: PeriodicWave | null = null;
function getWave(ctx: AudioContext) {
  if (!wave) {
    const imag = new Float32Array(HARMONICS);
    const real = new Float32Array(HARMONICS.length);
    wave = ctx.createPeriodicWave(real, imag);
  }
  return wave;
}

export interface DroneRuntime {
  playing: boolean;
}

class DroneEngine {
  runtime = createStore<DroneRuntime>({ playing: false });

  private master: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private voices: Voice[] = [];
  private unsub: (() => void) | null = null;

  async play(preset?: { midi?: number; fifth?: boolean }) {
    if (preset) updateDrone(preset);
    const ctx = await unlockAudio();
    if (this.runtime.get().playing) {
      this.sync();
      return;
    }
    const s = settingsStore.get();
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.filter = ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.value = 3200;
    this.filter.connect(this.master).connect(ctx.destination);

    this.voices = [];
    this.addVoice(0, 1);
    if (s.drone.fifth) this.addVoice(7, 0.7);
    this.master.gain.setTargetAtTime(s.drone.volume * LEVEL, ctx.currentTime, 0.12);

    this.unsub = settingsStore.subscribe(() => this.sync());
    this.runtime.set({ playing: true });
    holdWake('drone', true);
  }

  stop() {
    if (!this.runtime.get().playing) return;
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    this.master?.gain.cancelScheduledValues(now);
    this.master?.gain.setTargetAtTime(0, now, 0.08);
    const voices = this.voices;
    const master = this.master;
    voices.forEach((v) => v.oscs.forEach((o) => o.stop(now + 0.6)));
    setTimeout(() => master?.disconnect(), 800);
    this.voices = [];
    this.master = null;
    this.filter = null;
    this.unsub?.();
    this.unsub = null;
    this.runtime.set({ playing: false });
    holdWake('drone', false);
  }

  toggle(preset?: { midi?: number; fifth?: boolean }) {
    if (this.runtime.get().playing) this.stop();
    else void this.play(preset);
  }

  /** A short reference tone (e.g. "what should the D string sound like?"). */
  async reference(midi: number, seconds = 1.6) {
    const ctx = await unlockAudio();
    const s = settingsStore.get();
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.25, now + 0.05);
    gain.gain.setTargetAtTime(0, now + seconds - 0.3, 0.1);
    gain.connect(ctx.destination);
    const osc = ctx.createOscillator();
    osc.setPeriodicWave(getWave(ctx));
    osc.frequency.value = midiToFreq(midi, s.a4);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + seconds + 0.3);
  }

  private addVoice(semitones: number, level: number) {
    const ctx = getAudioContext();
    if (!this.filter) return;
    const s = settingsStore.get();
    const gain = ctx.createGain();
    gain.gain.value = level;
    gain.connect(this.filter);
    const freq = midiToFreq(s.drone.midi + semitones, s.a4);
    // Two slightly detuned oscillators give a gentle, natural chorus.
    const oscs = [-3, 3].map((detune) => {
      const o = ctx.createOscillator();
      o.setPeriodicWave(getWave(ctx));
      o.frequency.value = freq;
      o.detune.value = detune;
      o.connect(gain);
      o.start();
      return o;
    });
    this.voices.push({ oscs, gain, semitones });
  }

  /** Apply settings changes (note, fifth, volume, A4) while playing. */
  private sync() {
    if (!this.runtime.get().playing || !this.master) return;
    const ctx = getAudioContext();
    const s = settingsStore.get();
    const now = ctx.currentTime;
    this.master.gain.setTargetAtTime(s.drone.volume * LEVEL, now, 0.05);

    const hasFifth = this.voices.some((v) => v.semitones === 7);
    if (s.drone.fifth && !hasFifth) this.addVoice(7, 0.7);
    if (!s.drone.fifth && hasFifth) {
      const v = this.voices.find((x) => x.semitones === 7)!;
      v.gain.gain.setTargetAtTime(0, now, 0.05);
      v.oscs.forEach((o) => o.stop(now + 0.4));
      this.voices = this.voices.filter((x) => x !== v);
    }
    for (const v of this.voices) {
      const f = midiToFreq(s.drone.midi + v.semitones, s.a4);
      v.oscs.forEach((o) => o.frequency.setTargetAtTime(f, now, 0.03));
    }
  }
}

export const drone = new DroneEngine();

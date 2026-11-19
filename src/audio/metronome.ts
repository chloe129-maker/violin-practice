import { createStore } from '../state/store';
import { settingsStore, updateMetronome, type MeterId, type Settings } from '../state/settings';
import { tempoForBar } from '../music/ramp';
import { getAudioContext, holdWake, unlockAudio } from './context';

export const METERS: Record<MeterId, { beats: number; medium: number[]; label: string }> = {
  '2/4': { beats: 2, medium: [], label: '2/4' },
  '3/4': { beats: 3, medium: [], label: '3/4' },
  '4/4': { beats: 4, medium: [2], label: '4/4' },
  '6/8': { beats: 6, medium: [3], label: '6/8' },
};

export interface MetronomeRuntime {
  running: boolean;
  /** Beat index currently sounding, −1 when stopped. */
  beat: number;
  sub: number;
  /** Tempo of the beat currently sounding (differs from settings while the speed trainer runs). */
  bpm: number;
  bar: number;
}

const LOOKAHEAD_S = 0.12;

class MetronomeEngine {
  runtime = createStore<MetronomeRuntime>({ running: false, beat: -1, sub: 0, bpm: 60, bar: 0 });

  private worker: Worker | null = null;
  private master: GainNode | null = null;
  private nextTime = 0;
  private beat = 0;
  private sub = 0;
  private barsCompleted = 0;
  private startBpm = 60;
  private rampEnabled = false;
  private currentBpm = 60;
  private queue: { time: number; beat: number; sub: number; bpm: number; bar: number }[] = [];
  private raf = 0;

  async start(preset?: Partial<Pick<Settings['metronome'], 'bpm' | 'meter'>>) {
    if (preset) updateMetronome(preset);
    const ctx = await unlockAudio();
    if (this.runtime.get().running) return;

    const s = settingsStore.get().metronome;
    this.startBpm = s.bpm;
    this.rampEnabled = s.ramp.enabled;
    this.barsCompleted = 0;
    this.currentBpm = tempoForBar(0, this.startBpm, s.ramp);
    this.beat = 0;
    this.sub = 0;
    this.queue = [];
    this.nextTime = ctx.currentTime + 0.08;

    this.master = ctx.createGain();
    this.master.connect(ctx.destination);

    this.worker = new Worker(new URL('./metronomeWorker.ts', import.meta.url), { type: 'module' });
    this.worker.onmessage = () => this.schedule();
    this.worker.postMessage({ cmd: 'start', interval: 25 });
    this.schedule();

    this.runtime.set({ running: true, beat: -1, sub: 0, bpm: this.currentBpm, bar: 0 });
    holdWake('metronome', true);
    this.raf = requestAnimationFrame(this.draw);
  }

  stop() {
    this.worker?.postMessage({ cmd: 'stop' });
    this.worker?.terminate();
    this.worker = null;
    cancelAnimationFrame(this.raf);
    const m = this.master;
    this.master = null;
    if (m) setTimeout(() => m.disconnect(), 200);
    this.queue = [];
    this.runtime.set({ running: false, beat: -1, sub: 0, bpm: settingsStore.get().metronome.bpm, bar: 0 });
    holdWake('metronome', false);
  }

  toggle() {
    if (this.runtime.get().running) this.stop();
    else void this.start();
  }

  private schedule() {
    const ctx = getAudioContext();
    const s = settingsStore.get().metronome;
    const meter = METERS[s.meter];

    // The user changed the base tempo, or switched the speed trainer on/off, while running:
    // restart the speed trainer from the current base tempo.
    if (s.bpm !== this.startBpm || s.ramp.enabled !== this.rampEnabled) {
      this.rampEnabled = s.ramp.enabled;
      this.startBpm = s.bpm;
      this.barsCompleted = 0;
      this.currentBpm = tempoForBar(0, s.bpm, s.ramp);
    }
    if (!s.ramp.enabled) this.currentBpm = s.bpm;

    while (this.nextTime < ctx.currentTime + LOOKAHEAD_S) {
      if (this.beat >= meter.beats) this.beat = 0;
      this.click(this.nextTime, this.beat, this.sub, meter.medium, s.volume);
      this.queue.push({ time: this.nextTime, beat: this.beat, sub: this.sub, bpm: this.currentBpm, bar: this.barsCompleted });

      this.nextTime += 60 / this.currentBpm / s.subdivision;
      this.sub++;
      if (this.sub >= s.subdivision) {
        this.sub = 0;
        this.beat++;
        if (this.beat >= meter.beats) {
          this.beat = 0;
          this.barsCompleted++;
          if (s.ramp.enabled) this.currentBpm = tempoForBar(this.barsCompleted, this.startBpm, s.ramp);
        }
      }
    }
  }

  private click(time: number, beat: number, sub: number, medium: number[], volume: number) {
    const ctx = getAudioContext();
    if (!this.master) return;
    let freq: number;
    let level: number;
    if (sub > 0) {
      freq = 900;
      level = 0.3;
    } else if (beat === 0) {
      freq = 1760;
      level = 1;
    } else if (medium.includes(beat)) {
      freq = 1320;
      level = 0.7;
    } else {
      freq = 1180;
      level = 0.55;
    }
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = freq;
    const peak = Math.max(level * volume, 0.0001);
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(peak, time + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.07);
    osc.connect(gain).connect(this.master);
    osc.start(time);
    osc.stop(time + 0.08);
  }

  private draw = () => {
    const ctx = getAudioContext();
    let last: (typeof this.queue)[number] | undefined;
    while (this.queue.length && this.queue[0].time <= ctx.currentTime) last = this.queue.shift();
    if (last) {
      const r = this.runtime.get();
      if (r.beat !== last.beat || r.sub !== last.sub || r.bpm !== last.bpm || r.bar !== last.bar) {
        this.runtime.set({ running: true, beat: last.beat, sub: last.sub, bpm: last.bpm, bar: last.bar });
      }
    }
    if (this.runtime.get().running) this.raf = requestAnimationFrame(this.draw);
  };
}

export const metronome = new MetronomeEngine();

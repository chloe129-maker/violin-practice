import { createStore } from './store';

export type MeterId = '2/4' | '3/4' | '4/4' | '6/8';
export type Subdivision = 1 | 2 | 3 | 4;

export interface RampSettings {
  enabled: boolean;
  target: number;
  step: number;
  everyBars: number;
}

export interface Settings {
  a4: number;
  drone: { midi: number; fifth: boolean; volume: number };
  metronome: {
    bpm: number;
    meter: MeterId;
    subdivision: Subdivision;
    volume: number;
    ramp: RampSettings;
  };
  tuner: { mode: 'strings' | 'free' };
}

export const DEFAULT_SETTINGS: Settings = {
  a4: 440,
  drone: { midi: 62, fifth: false, volume: 0.6 },
  metronome: {
    bpm: 60,
    meter: '4/4',
    subdivision: 1,
    volume: 0.8,
    ramp: { enabled: false, target: 80, step: 2, everyBars: 4 },
  },
  tuner: { mode: 'strings' },
};

function revive(raw: unknown): Settings {
  const r = (raw ?? {}) as Partial<Settings>;
  return {
    a4: typeof r.a4 === 'number' ? r.a4 : DEFAULT_SETTINGS.a4,
    drone: { ...DEFAULT_SETTINGS.drone, ...(r.drone ?? {}) },
    metronome: {
      ...DEFAULT_SETTINGS.metronome,
      ...(r.metronome ?? {}),
      ramp: { ...DEFAULT_SETTINGS.metronome.ramp, ...(r.metronome?.ramp ?? {}) },
    },
    tuner: { ...DEFAULT_SETTINGS.tuner, ...(r.tuner ?? {}) },
  };
}

export const settingsStore = createStore<Settings>(DEFAULT_SETTINGS, 'vp.settings.v1', revive);

export function updateDrone(patch: Partial<Settings['drone']>) {
  settingsStore.set((s) => ({ ...s, drone: { ...s.drone, ...patch } }));
}

export function updateMetronome(patch: Partial<Settings['metronome']>) {
  settingsStore.set((s) => ({ ...s, metronome: { ...s.metronome, ...patch } }));
}

export function updateRamp(patch: Partial<RampSettings>) {
  settingsStore.set((s) => ({
    ...s,
    metronome: { ...s.metronome, ramp: { ...s.metronome.ramp, ...patch } },
  }));
}

export function setA4(a4: number) {
  settingsStore.set((s) => ({ ...s, a4 }));
}

export function setTunerMode(mode: Settings['tuner']['mode']) {
  settingsStore.set((s) => ({ ...s, tuner: { mode } }));
}

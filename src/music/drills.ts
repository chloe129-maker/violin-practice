import { spot, type Spot } from './fingering';

export interface Drill {
  id: string;
  title: string;
  description: string;
  /** The course unit after which this drill makes sense. */
  unit: number;
  /** Note spots in order. */
  steps: string[];
}

/** Up and back down, without repeating the top note. */
const upDown = (ids: string[]) => [...ids, ...ids.slice(0, -1).reverse()];

export const DRILLS: Drill[] = [
  {
    id: 'd-string',
    title: 'D 弦三个手指',
    description: 'D、E、F♯、G，上去再下来。',
    unit: 8,
    steps: upDown(['D-0', 'D-1', 'D-2H', 'D-3']),
  },
  {
    id: 'd-major',
    title: 'D 大调音阶',
    description: 'D 弦和 A 弦，高二指。',
    unit: 9,
    steps: upDown(['D-0', 'D-1', 'D-2H', 'D-3', 'A-0', 'A-1', 'A-2H', 'A-3']),
  },
  {
    id: 'g-major-low',
    title: 'G 大调音阶（低八度）',
    description: 'G 弦和 D 弦，高二指。',
    unit: 11,
    steps: upDown(['G-0', 'G-1', 'G-2H', 'G-3', 'D-0', 'D-1', 'D-2H', 'D-3']),
  },
  {
    id: 'a-major',
    title: 'A 大调音阶',
    description: 'A 弦和 E 弦，高二指。',
    unit: 12,
    steps: upDown(['A-0', 'A-1', 'A-2H', 'A-3', 'E-0', 'E-1', 'E-2H', 'E-3']),
  },
  {
    id: 'high-low-2',
    title: '高二指 ↔ 低二指',
    description: 'A 弦和 E 弦上，二指来回换位置。',
    unit: 13,
    steps: ['A-1', 'A-2H', 'A-2L', 'A-2H', 'A-2L', 'E-1', 'E-2H', 'E-2L', 'E-2H', 'E-2L'],
  },
  {
    id: 'g-major-high',
    title: 'G 大调音阶（高八度）',
    description: 'A 弦和 E 弦用低二指。',
    unit: 13,
    steps: upDown(['D-3', 'A-0', 'A-1', 'A-2L', 'A-3', 'E-0', 'E-1', 'E-2L']),
  },
  {
    id: 'c-major',
    title: 'C 大调音阶',
    description: 'D 弦和 A 弦都用低二指。',
    unit: 13,
    steps: upDown(['G-3', 'D-0', 'D-1', 'D-2L', 'D-3', 'A-0', 'A-1', 'A-2L']),
  },
  {
    id: 'fourth',
    title: '第四指',
    description: '四指要和下一根空弦一样准。',
    unit: 14,
    steps: ['G-3', 'G-4', 'D-0', 'D-3', 'D-4', 'A-0', 'A-3', 'A-4', 'E-0', 'E-3', 'E-4'],
  },
];

export function drill(id: string): Drill {
  const d = DRILLS.find((x) => x.id === id);
  if (!d) throw new Error(`Unknown drill: ${id}`);
  return d;
}

export interface NoteResult {
  spot: Spot;
  /** Average cents where the finger first landed (before correcting). */
  landing: number;
  attempts: number;
}

/**
 * Summarise a drill run: one row per distinct note, averaging where the finger landed
 * each time it was played. `landings` holds one entry per step (null = skipped).
 */
export function summarise(steps: string[], landings: (number | null)[]): NoteResult[] {
  const rows = new Map<string, { sum: number; n: number }>();
  steps.forEach((id, i) => {
    const c = landings[i];
    if (c === null || c === undefined) return;
    const r = rows.get(id) ?? { sum: 0, n: 0 };
    r.sum += c;
    r.n += 1;
    rows.set(id, r);
  });
  const order = [...new Set(steps)];
  return order.filter((id) => rows.has(id)).map((id) => ({ spot: spot(id), landing: rows.get(id)!.sum / rows.get(id)!.n, attempts: rows.get(id)!.n }));
}

/** The one or two most useful things to work on, in words. */
export function advice(results: NoteResult[]): string[] {
  const fingered = results.filter((r) => r.spot.slot !== '0' && Math.abs(r.landing) > 12);
  fingered.sort((a, b) => Math.abs(b.landing) - Math.abs(a.landing));
  return fingered.slice(0, 2).map((r) => {
    const n = Math.round(Math.abs(r.landing));
    if (r.landing < 0) {
      if (r.spot.slot === '2H') return `${r.spot.name}（${r.spot.label}）落下时平均低 ${n} 音分：高二指要更贴近三指。`;
      return `${r.spot.name}（${r.spot.label}）落下时平均低 ${n} 音分：这根手指放的时候往琴码方向一点。`;
    }
    if (r.spot.slot === '2L') return `${r.spot.name}（${r.spot.label}）落下时平均高 ${n} 音分：低二指要更贴近一指。`;
    return `${r.spot.name}（${r.spot.label}）落下时平均高 ${n} 音分：这根手指放的时候往琴头方向一点。`;
  });
}

// ---------- Per-frame drill logic (pure, so it can be tested without a microphone) ----------

/** How long a note must stay in tune to count. */
export const HOLD_MS = 700;
/** Readings used to measure where the finger first landed. */
export const LANDING_SAMPLES = 10;

export interface DrillRun {
  index: number;
  /** Where the finger landed for each step (cents); null = skipped. */
  landings: (number | null)[];
  buf: number[];
  goodSince: number | null;
  /** Pitch (MIDI) of the step just finished, while waiting for the player to leave it. */
  waitRelease: number | null;
}

export const newRun = (): DrillRun => ({ index: 0, landings: [], buf: [], goodSince: null, waitRelease: null });

const median = (xs: number[]) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];

const centsOff = (freq: number, midi: number, a4: number) => 1200 * Math.log2(freq / (a4 * Math.pow(2, (midi - 69) / 12)));

/**
 * Feed one detector reading (freq in Hz, or null for silence) at time `now` (ms).
 * Mutates `run`. Returns how full the hold bar is (0..1) and whether this step was just passed.
 */
export function drillFrame(run: DrillRun, steps: string[], freq: number | null, now: number, a4 = 440): { holdPct: number; passed: boolean } {
  if (run.index >= steps.length) return { holdPct: 0, passed: false };
  const target = spot(steps[run.index]);

  if (run.waitRelease !== null) {
    if (freq === null || Math.abs(centsOff(freq, run.waitRelease, a4)) > 50) run.waitRelease = null;
    else return { holdPct: 0, passed: false };
  }

  const cents = freq === null ? null : centsOff(freq, target.midi, a4);
  if (cents !== null && Math.abs(cents) <= 120 && run.landings[run.index] === undefined) {
    run.buf.push(cents);
    if (run.buf.length >= LANDING_SAMPLES) run.landings[run.index] = median(run.buf);
  }

  if (cents !== null && Math.abs(cents) <= 10) {
    if (run.goodSince === null) run.goodSince = now;
    const holdPct = (now - run.goodSince) / HOLD_MS;
    if (holdPct < 1) return { holdPct, passed: false };
    if (run.landings[run.index] === undefined) run.landings[run.index] = run.buf.length ? median(run.buf) : cents;
    finishStep(run, steps);
    return { holdPct: 1, passed: true };
  }
  run.goodSince = null;
  return { holdPct: 0, passed: false };
}

/** Move past the current step (after passing it, or when the player skips it). */
export function finishStep(run: DrillRun, steps: string[], skipped = false) {
  if (skipped) run.landings[run.index] = null;
  run.waitRelease = spot(steps[run.index]).midi;
  run.buf = [];
  run.goodSince = null;
  run.index += 1;
}

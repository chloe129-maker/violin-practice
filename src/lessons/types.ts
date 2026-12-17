import type { MeterId } from '../state/settings';

export type FigureId = 'violin-parts' | 'bow-parts' | 'contact-point' | 'string-levels';

export type StringName = 'G' | 'D' | 'A' | 'E';

/** Where finger 2 sits: high (next to 3, e.g. F♯ on D) or low (next to 1, e.g. F on D). */
export type FingerPattern = 'high2' | 'low2' | 'both';

export type Block =
  /** Markdown paragraph(s). */
  | { type: 'text'; md: string }
  | { type: 'tip'; tone?: 'info' | 'warn' | 'teacher' | 'good'; title?: string; md: string }
  | { type: 'figure'; figure: FigureId; caption?: string }
  /** Fingerboard chart: where each finger goes on the given strings. */
  | { type: 'fingers'; strings: StringName[]; fingers?: number[]; pattern?: FingerPattern | Partial<Record<StringName, FingerPattern>>; caption?: string }
  /** ABC notation (header added by `abc()`); played with abcjs. */
  | { type: 'score'; title?: string; abc: string; bpm: number; note?: string }
  | { type: 'drone'; midi: number; label: string }
  | { type: 'metronome'; bpm: number; meter?: MeterId; label?: string }
  | { type: 'tuner'; label?: string }
  /** Inline intonation check for a few notes (ids from music/fingering, e.g. "D-2H"). */
  | { type: 'pitchCheck'; notes: string[] }
  /** Inline scale drill (id from music/drills). */
  | { type: 'pitchDrill'; drill: string }
  /** Numbered practice steps (inline markdown). */
  | { type: 'steps'; title?: string; items: string[] }
  /** Self-check list the learner can tick. */
  | { type: 'checklist'; title?: string; items: string[] }
  | { type: 'askTeacher'; items: string[] };

export interface Lesson {
  id: string;
  title: string;
  goal: string;
  minutes: number;
  blocks: Block[];
}

export interface Unit {
  id: string;
  number: number;
  /** Stage heading shown above the first unit of each stage. */
  stage: string;
  title: string;
  summary: string;
  /**
   * Pitches (MIDI numbers) this unit teaches. Tests check that every melody in a unit
   * only uses notes taught in this or earlier units.
   */
  newNotes: number[];
  lessons: Lesson[];
}

export const STAGE_1 = '第一阶段 · 空弦与基础';
export const STAGE_2 = '第二阶段 · 左手按指';
export const STAGE_3 = '第三阶段 · 音阶、弓法与乐曲';

/**
 * Build a full ABC tune from a body.
 * @param meter time signature
 * @param key key signature (C = none, D = 2 sharps, G = 1 sharp, A = 3 sharps)
 * @param unit default note length; '1/4' means a bare note is a quarter note
 */
export function abc(body: string, meter: '2/4' | '3/4' | '4/4' = '4/4', key: 'C' | 'D' | 'G' | 'A' = 'C', unit: '1/4' | '1/8' = '1/4'): string {
  return `X:1\nM:${meter}\nL:${unit}\nK:${key}\n${body.trim()}\n`;
}

/** MIDI numbers, for readable `newNotes` lists. */
export const N = {
  G3: 55, A3: 57, Bb3: 58, B3: 59, C4: 60, D4: 62, E4: 64, F4: 65, Fs4: 66, G4: 67, A4: 69,
  B4: 71, C5: 72, Cs5: 73, D5: 74, E5: 76, F5: 77, Fs5: 78, G5: 79, Gs5: 80, A5: 81, B5: 83,
} as const;

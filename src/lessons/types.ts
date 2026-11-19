import type { MeterId } from '../state/settings';

export type FigureId = 'violin-parts' | 'bow-parts' | 'contact-point' | 'string-levels';

export type Block =
  /** Markdown paragraph(s). */
  | { type: 'text'; md: string }
  | { type: 'tip'; tone?: 'info' | 'warn' | 'teacher' | 'good'; title?: string; md: string }
  | { type: 'figure'; figure: FigureId; caption?: string }
  /** ABC notation (header added by `abc()`); played with abcjs. */
  | { type: 'score'; title?: string; abc: string; bpm: number; note?: string }
  | { type: 'drone'; midi: number; label: string }
  | { type: 'metronome'; bpm: number; meter?: MeterId; label?: string }
  | { type: 'tuner'; label?: string }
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
  title: string;
  summary: string;
  lessons: Lesson[];
}

/** Build a full ABC tune from a body. Every exercise uses quarter-note beats and no key signature. */
export function abc(body: string, meter: '2/4' | '3/4' | '4/4' = '4/4'): string {
  return `X:1\nM:${meter}\nL:1/4\nK:C\n${body.trim()}\n`;
}

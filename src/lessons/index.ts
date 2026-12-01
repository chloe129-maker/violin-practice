import type { Lesson, Unit } from './types';
import { u0 } from './units/u0-instrument';
import { u1 } from './units/u1-posture';
import { u2 } from './units/u2-bow-hold';
import { u3 } from './units/u3-open-strings';
import { u4 } from './units/u4-reading';
import { u5 } from './units/u5-bowing';
import { u6 } from './units/u6-rhythms';
import { u7 } from './units/u7-string-crossing';
import { u8 } from './units/u8-d-string-fingers';
import { u9 } from './units/u9-a-string-fingers';
import { u10 } from './units/u10-rhythm-slurs';
import { u11 } from './units/u11-g-string-fingers';
import { u12 } from './units/u12-e-string-fingers';
import { u13 } from './units/u13-low-two';
import { u14 } from './units/u14-fourth-finger';
import { u15 } from './units/u15-expression';
import { u16 } from './units/u16-graduation';

/** The learning path, in order. Add new units here as the learner progresses. */
export const UNITS: Unit[] = [u0, u1, u2, u3, u4, u5, u6, u7, u8, u9, u10, u11, u12, u13, u14, u15, u16];

export const ALL_LESSONS: { lesson: Lesson; unit: Unit }[] = UNITS.flatMap((unit) => unit.lessons.map((lesson) => ({ lesson, unit })));

export function findLesson(id: string) {
  const i = ALL_LESSONS.findIndex((x) => x.lesson.id === id);
  if (i < 0) return null;
  return { ...ALL_LESSONS[i], index: i, prev: ALL_LESSONS[i - 1] ?? null, next: ALL_LESSONS[i + 1] ?? null };
}

/** First lesson not yet finished, in path order. */
export function nextLesson(done: Record<string, string>) {
  return ALL_LESSONS.find((x) => !done[x.lesson.id]) ?? null;
}

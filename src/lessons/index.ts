import type { Lesson, Unit } from './types';
import { u0 } from './units/u0-instrument';
import { u1 } from './units/u1-posture';
import { u2 } from './units/u2-bow-hold';
import { u3 } from './units/u3-open-strings';
import { u4 } from './units/u4-reading';
import { u5 } from './units/u5-bowing';
import { u6 } from './units/u6-rhythms';
import { u7 } from './units/u7-string-crossing';

/** The learning path, in order. Add new units here as the learner progresses. */
export const UNITS: Unit[] = [u0, u1, u2, u3, u4, u5, u6, u7];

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

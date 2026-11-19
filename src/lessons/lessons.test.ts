import { describe, expect, it } from 'vitest';
import abcjs from 'abcjs';
import { ALL_LESSONS, UNITS } from './index';

describe('lesson content', () => {
  it('has unique lesson ids', () => {
    const ids = ALL_LESSONS.map((x) => x.lesson.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('numbers units in order', () => {
    UNITS.forEach((u, i) => expect(u.number).toBe(i));
  });

  it('every lesson has a goal and at least one block', () => {
    for (const { lesson } of ALL_LESSONS) {
      expect(lesson.goal.length).toBeGreaterThan(4);
      expect(lesson.blocks.length).toBeGreaterThan(0);
    }
  });

  const scores = ALL_LESSONS.flatMap(({ lesson }) =>
    lesson.blocks.flatMap((b, i) => (b.type === 'score' ? [{ id: `${lesson.id}#${i}`, abc: b.abc }] : [])),
  );

  it('has scores to play', () => {
    expect(scores.length).toBeGreaterThan(10);
  });

  for (const s of scores) {
    it(`score ${s.id} parses cleanly and has full bars`, () => {
      const [tune] = abcjs.parseOnly(s.abc);
      expect(tune.warnings ?? []).toEqual([]);
      // Every bar must add up to the meter (no accidental short/long bars).
      const { num, den } = tune.getMeterFraction();
      const barLength = num / (den ?? 4);
      const bars: number[] = [];
      let sum = 0;
      for (const line of tune.lines) {
        for (const staff of line.staff ?? []) {
          for (const voice of staff.voices ?? []) {
            for (const el of voice as { el_type: string; duration?: number }[]) {
              if (el.el_type === 'note') sum += el.duration ?? 0;
              if (el.el_type === 'bar') {
                if (sum > 0) bars.push(sum);
                sum = 0;
              }
            }
          }
        }
      }
      expect(bars.length).toBeGreaterThan(0);
      bars.forEach((b) => expect(b).toBeCloseTo(barLength, 6));
    });
  }
});

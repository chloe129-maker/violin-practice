import { describe, expect, it } from 'vitest';
import abcjs from 'abcjs';
import { ALL_LESSONS, UNITS } from './index';
import { noteName } from '../music/notes';
import { spot } from '../music/fingering';
import { drill, DRILLS } from '../music/drills';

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

  const scores = ALL_LESSONS.flatMap(({ lesson, unit }) =>
    lesson.blocks.flatMap((b, i) => (b.type === 'score' ? [{ id: `${lesson.id}#${i}`, abc: b.abc, unit: unit.number }] : [])),
  );

  it('has scores to play', () => {
    expect(scores.length).toBeGreaterThan(40);
  });

  /** Notes taught up to and including each unit. */
  const allowedByUnit = new Map<number, Set<number>>();
  {
    const acc = new Set<number>();
    for (const u of UNITS) {
      u.newNotes.forEach((n) => acc.add(n));
      allowedByUnit.set(u.number, new Set(acc));
    }
  }

  it('pitch checks and drills only use notes taught by then', () => {
    for (const { lesson, unit } of ALL_LESSONS) {
      const allowed = allowedByUnit.get(unit.number)!;
      for (const b of lesson.blocks) {
        const ids = b.type === 'pitchCheck' ? b.notes : b.type === 'pitchDrill' ? drill(b.drill).steps : [];
        for (const id of ids) expect(allowed.has(spot(id).midi), `${lesson.id}: ${id}`).toBe(true);
        if (b.type === 'pitchDrill') expect(drill(b.drill).unit, `${lesson.id}: drill unit`).toBeLessThanOrEqual(unit.number);
      }
    }
    for (const d of DRILLS) {
      const allowed = allowedByUnit.get(d.unit)!;
      for (const id of d.steps) expect(allowed.has(spot(id).midi), `${d.id}: ${id}`).toBe(true);
    }
  });

  it('the note check really catches untaught notes', () => {
    // F♯4 is taught in unit 8, so it must not be allowed in unit 3.
    const [tune] = abcjs.parseOnly('X:1\nM:4/4\nL:1/4\nK:D\nD E F G|]');
    const tracks = tune.setUpAudio({ chordsOff: true }).tracks as { cmd: string; pitch: number }[][];
    const pitches = tracks.flatMap((t) => t.filter((e) => e.cmd === 'note').map((e) => e.pitch));
    expect(pitches).toEqual([62, 64, 66, 67]);
    expect(allowedByUnit.get(3)!.has(66)).toBe(false);
    expect(allowedByUnit.get(8)!.has(66)).toBe(true);
  });

  for (const s of scores) {
    describe(`score ${s.id}`, () => {
      const [tune] = abcjs.parseOnly(s.abc);

      it('parses cleanly', () => {
        expect(tune.warnings ?? []).toEqual([]);
      });

      it('has full bars (a pickup bar is allowed if the last bar completes it)', () => {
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
        const first = bars[0];
        const last = bars[bars.length - 1];
        const middle = first < barLength - 1e-6 ? bars.slice(1, -1) : bars;
        middle.forEach((b, i) => expect(b, `bar ${i + 1}`).toBeCloseTo(barLength, 6));
        if (first < barLength - 1e-6) expect(first + last).toBeCloseTo(barLength, 6);
      });

      it('only uses notes taught so far', () => {
        const tracks = tune.setUpAudio({ chordsOff: true }).tracks as { cmd: string; pitch: number }[][];
        const pitches = new Set(tracks.flatMap((t) => t.filter((e) => e.cmd === 'note').map((e) => e.pitch)));
        const allowed = allowedByUnit.get(s.unit)!;
        const extra = [...pitches].filter((p) => !allowed.has(p)).map(noteName);
        expect(extra, `notes not taught yet in unit ${s.unit}`).toEqual([]);
      });
    });
  }
});

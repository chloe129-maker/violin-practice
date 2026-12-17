import { describe, expect, it } from 'vitest';
import { fixHint, judge, spot, SPOTS } from './fingering';
import { advice, drill, drillFrame, DRILLS, finishStep, newRun, summarise } from './drills';
import { noteName } from './notes';

describe('first-position notes', () => {
  it('has 4 strings × 6 slots', () => {
    expect(SPOTS).toHaveLength(24);
  });

  it('puts each finger on the right pitch', () => {
    expect(noteName(spot('D-1').midi)).toBe('E4');
    expect(spot('D-2H').midi).toBe(66); // F♯4
    expect(spot('D-2L').midi).toBe(65); // F4
    expect(noteName(spot('A-2L').midi)).toBe('C5');
    expect(spot('E-2H').name).toBe('G♯');
    expect(spot('E-2L').name).toBe('G');
    expect(spot('G-2L').name).toBe('B♭');
    expect(noteName(spot('E-4').midi)).toBe('B5');
  });

  it('4th finger equals the next open string', () => {
    expect(spot('G-4').midi).toBe(spot('D-0').midi);
    expect(spot('D-4').midi).toBe(spot('A-0').midi);
    expect(spot('A-4').midi).toBe(spot('E-0').midi);
  });

  it('judges how far off a note is', () => {
    expect(judge(null)).toBe('silent');
    expect(judge(-8)).toBe('good');
    expect(judge(20)).toBe('close');
    expect(judge(-60)).toBe('off');
    expect(judge(1195)).toBe('octave-up');
    expect(judge(-1210)).toBe('octave-down');
    expect(judge(400)).toBe('wrong');
  });

  it('tells the player which way to move the finger', () => {
    expect(fixHint(spot('D-2H'), -20)).toContain('贴近三指');
    expect(fixHint(spot('A-2L'), 20)).toContain('贴近一指');
    expect(fixHint(spot('D-1'), -20)).toContain('琴码');
    expect(fixHint(spot('D-1'), 20)).toContain('琴头');
    expect(fixHint(spot('D-0'), 20)).toContain('调音器');
  });
});

describe('drills', () => {
  it('only use known spots', () => {
    for (const d of DRILLS) d.steps.forEach((id) => expect(() => spot(id)).not.toThrow());
  });

  it('summarise averages each note and advice names the worst finger', () => {
    const steps = ['D-1', 'D-2H', 'D-1'];
    const rows = summarise(steps, [-10, -22, -20]);
    expect(rows.map((r) => r.spot.id)).toEqual(['D-1', 'D-2H']);
    expect(rows[0].landing).toBe(-15);
    expect(rows[0].attempts).toBe(2);
    const tips = advice(rows);
    expect(tips[0]).toContain('F♯');
    expect(tips[0]).toContain('贴近三指');
  });

  it('skipped notes are left out', () => {
    expect(summarise(['D-1', 'D-3'], [null, 4]).map((r) => r.spot.id)).toEqual(['D-3']);
  });
});

describe('drill frames', () => {
  const hz = (midi: number, cents = 0) => 440 * Math.pow(2, (midi - 69) / 12 + cents / 1200);
  /** Play `cents` off for `offMs`, then in tune until passed. Returns time used. */
  function play(run: ReturnType<typeof newRun>, steps: string[], midi: number, cents: number, t0: number) {
    let t = t0;
    for (; t < t0 + 300; t += 16) drillFrame(run, steps, hz(midi, cents), t);
    for (let i = 0; i < 200; i++, t += 16) {
      if (drillFrame(run, steps, hz(midi, 1), t).passed) return t + 16;
    }
    throw new Error('never passed');
  }

  it('records where each finger first landed, then advances', () => {
    const steps = drill('d-string').steps; // D E F♯ G F♯ E D
    const run = newRun();
    const offs = [-3, -6, -22, 4, -18, -8, 2];
    let t = 0;
    offs.forEach((c, i) => {
      t = play(run, steps, spot(steps[i]).midi, c, t);
      for (let k = 0; k < 5; k++, t += 16) drillFrame(run, steps, null, t); // short gap between notes
    });
    expect(run.index).toBe(steps.length);
    const rows = summarise(steps, run.landings);
    const fs = rows.find((r) => r.spot.id === 'D-2H')!;
    expect(fs.landing).toBeCloseTo(-20, 0);
    expect(advice(rows)[0]).toContain('F♯');
  });

  it('needs a hold of 700 ms in tune', () => {
    const run = newRun();
    const steps = ['D-1'];
    expect(drillFrame(run, steps, hz(64), 0).passed).toBe(false);
    expect(drillFrame(run, steps, hz(64), 600).passed).toBe(false);
    expect(drillFrame(run, steps, hz(64, 30), 650).holdPct).toBe(0); // drifted out: hold resets
    expect(drillFrame(run, steps, hz(64), 700).passed).toBe(false);
    expect(drillFrame(run, steps, hz(64), 1400).passed).toBe(true);
  });

  it('waits for the player to leave a note before the same pitch counts again', () => {
    const steps = ['D-4', 'A-0']; // both are A4
    const run = newRun();
    let t = 0;
    while (!drillFrame(run, steps, hz(69), t).passed) t += 16;
    // Still holding the same A: must not count for the next step.
    for (let i = 0; i < 100; i++) expect(drillFrame(run, steps, hz(69), (t += 16)).passed).toBe(false);
    drillFrame(run, steps, null, (t += 16)); // a short silence
    let passed = false;
    for (let i = 0; i < 100 && !passed; i++) passed = drillFrame(run, steps, hz(69), (t += 16)).passed;
    expect(passed).toBe(true);
  });

  it('skipping leaves a gap in the results', () => {
    const steps = ['D-1', 'D-3'];
    const run = newRun();
    finishStep(run, steps, true);
    expect(run.landings[0]).toBeNull();
    expect(run.index).toBe(1);
  });
});

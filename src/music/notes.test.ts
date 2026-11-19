import { describe, expect, it } from 'vitest';
import { analyzeFrequency, centsBetween, midiToFreq, nearestOpenString, noteName } from './notes';

describe('notes', () => {
  it('A4 = 440 Hz reads as A4, 0 cents', () => {
    const r = analyzeFrequency(440);
    expect(r.name).toBe('A');
    expect(r.octave).toBe(4);
    expect(Math.abs(r.cents)).toBeLessThan(0.01);
  });

  it('recognises the four open strings', () => {
    expect(noteName(analyzeFrequency(196.0).midi)).toBe('G3');
    expect(noteName(analyzeFrequency(293.66).midi)).toBe('D4');
    expect(noteName(analyzeFrequency(440).midi)).toBe('A4');
    expect(noteName(analyzeFrequency(659.25).midi)).toBe('E5');
  });

  it('respects a different A4 reference', () => {
    expect(midiToFreq(69, 442)).toBeCloseTo(442, 6);
    // 440 Hz is about 7.85 cents flat when the orchestra tunes to 442.
    expect(analyzeFrequency(440, 442).cents).toBeCloseTo(-7.85, 1);
  });

  it('measures cents', () => {
    expect(centsBetween(midiToFreq(70), midiToFreq(69))).toBeCloseTo(100, 6);
    expect(centsBetween(445, 440)).toBeCloseTo(19.56, 1);
  });

  it('finds the nearest open string even when it is badly out of tune', () => {
    const r = nearestOpenString(280); // a flat D string
    expect(r.string.name).toBe('D');
    expect(r.cents).toBeLessThan(-50);
    expect(nearestOpenString(650).string.name).toBe('E');
    expect(nearestOpenString(190).string.name).toBe('G');
  });
});

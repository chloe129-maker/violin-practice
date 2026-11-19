import { describe, expect, it } from 'vitest';
import { PitchDetector } from 'pitchy';
import { analyzeFrequency, midiToFreq, OPEN_STRINGS } from '../music/notes';

const SR = 48000;
const N = 4096;

/** A bowed-string-like tone: sawtooth-ish harmonic series with a little noise. */
function violinLike(freq: number): Float32Array {
  const buf = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    let v = 0;
    for (let h = 1; h <= 12; h++) v += Math.sin((2 * Math.PI * freq * h * i) / SR) / h;
    buf[i] = 0.3 * v + (Math.random() - 0.5) * 0.01;
  }
  return buf;
}

describe('pitch detection (same settings as the tuner)', () => {
  const detector = PitchDetector.forFloat32Array(N);

  for (const s of OPEN_STRINGS) {
    it(`hears the ${s.name} string within ±3 cents`, () => {
      const target = midiToFreq(s.midi);
      const [pitch, clarity] = detector.findPitch(violinLike(target), SR);
      expect(clarity).toBeGreaterThan(0.9);
      const r = analyzeFrequency(pitch);
      expect(r.midi).toBe(s.midi);
      expect(Math.abs(r.cents)).toBeLessThan(3);
    });
  }

  it('reports a string that is 20 cents sharp as about +20', () => {
    const target = midiToFreq(62) * Math.pow(2, 20 / 1200);
    const [pitch] = detector.findPitch(violinLike(target), SR);
    expect(analyzeFrequency(pitch).cents).toBeGreaterThan(17);
    expect(analyzeFrequency(pitch).cents).toBeLessThan(23);
  });
});

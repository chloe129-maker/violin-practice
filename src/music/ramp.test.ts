import { describe, expect, it } from 'vitest';
import { tempoForBar } from './ramp';

const ramp = { enabled: true, target: 80, step: 2, everyBars: 4 };

describe('speed trainer', () => {
  it('holds the start tempo when off', () => {
    expect(tempoForBar(100, 60, { ...ramp, enabled: false })).toBe(60);
  });

  it('adds `step` every `everyBars` bars', () => {
    expect(tempoForBar(0, 60, ramp)).toBe(60);
    expect(tempoForBar(3, 60, ramp)).toBe(60);
    expect(tempoForBar(4, 60, ramp)).toBe(62);
    expect(tempoForBar(8, 60, ramp)).toBe(64);
  });

  it('stops at the target', () => {
    expect(tempoForBar(400, 60, ramp)).toBe(80);
  });

  it('can also slow down toward a lower target', () => {
    expect(tempoForBar(4, 100, ramp)).toBe(98);
    expect(tempoForBar(400, 100, ramp)).toBe(80);
  });
});

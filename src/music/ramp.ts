import type { RampSettings } from '../state/settings';

/**
 * Tempo for a bar when the speed trainer is on.
 * `barsCompleted` counts whole bars already played since Start (0 for the first bar).
 * The tempo moves from `start` toward `target` by `step` every `everyBars` bars and then holds.
 */
export function tempoForBar(barsCompleted: number, start: number, ramp: RampSettings): number {
  if (!ramp.enabled || ramp.step <= 0 || ramp.everyBars <= 0) return start;
  const steps = Math.floor(barsCompleted / ramp.everyBars);
  const direction = ramp.target >= start ? 1 : -1;
  const value = start + direction * steps * ramp.step;
  return direction > 0 ? Math.min(value, ramp.target) : Math.max(value, ramp.target);
}

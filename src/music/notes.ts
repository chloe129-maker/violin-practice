/** Pitch math shared by the tuner, the drone and lessons. MIDI 69 = A4. */

export const PITCH_CLASSES = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'] as const;

export interface OpenString {
  name: 'G' | 'D' | 'A' | 'E';
  midi: number;
  label: string;
}

/** Violin open strings, lowest to highest. */
export const OPEN_STRINGS: OpenString[] = [
  { name: 'G', midi: 55, label: 'G 弦' },
  { name: 'D', midi: 62, label: 'D 弦' },
  { name: 'A', midi: 69, label: 'A 弦' },
  { name: 'E', midi: 76, label: 'E 弦' },
];

export function midiToFreq(midi: number, a4 = 440): number {
  return a4 * Math.pow(2, (midi - 69) / 12);
}

export function freqToMidiFloat(freq: number, a4 = 440): number {
  return 69 + 12 * Math.log2(freq / a4);
}

/** Cents of `freq` above (+) or below (−) the target frequency. */
export function centsBetween(freq: number, target: number): number {
  return 1200 * Math.log2(freq / target);
}

export function pitchClassName(midi: number): string {
  return PITCH_CLASSES[((midi % 12) + 12) % 12];
}

export function octaveOf(midi: number): number {
  return Math.floor(midi / 12) - 1;
}

export function noteName(midi: number): string {
  return `${pitchClassName(midi)}${octaveOf(midi)}`;
}

export interface NoteReading {
  midi: number;
  name: string;
  octave: number;
  cents: number;
}

/** Nearest equal-tempered note to `freq`, and how far off it is. */
export function analyzeFrequency(freq: number, a4 = 440): NoteReading {
  const m = freqToMidiFloat(freq, a4);
  const midi = Math.round(m);
  return { midi, name: pitchClassName(midi), octave: octaveOf(midi), cents: (m - midi) * 100 };
}

/** The open string closest to `freq` (in log-frequency), with cents relative to it. */
export function nearestOpenString(freq: number, a4 = 440): { string: OpenString; cents: number } {
  let best = OPEN_STRINGS[0];
  let bestDist = Infinity;
  for (const s of OPEN_STRINGS) {
    const d = Math.abs(centsBetween(freq, midiToFreq(s.midi, a4)));
    if (d < bestDist) {
      bestDist = d;
      best = s;
    }
  }
  return { string: best, cents: centsBetween(freq, midiToFreq(best.midi, a4)) };
}

/** Italian tempo word for a BPM (rough, for display). */
export function tempoTerm(bpm: number): string {
  if (bpm < 50) return 'Largo 广板';
  if (bpm < 66) return 'Larghetto 小广板';
  if (bpm < 76) return 'Adagio 柔板';
  if (bpm < 108) return 'Andante 行板';
  if (bpm < 120) return 'Moderato 中板';
  if (bpm < 168) return 'Allegro 快板';
  return 'Presto 急板';
}

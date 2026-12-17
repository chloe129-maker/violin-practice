/** Every note a beginner plays in first position: which string, which finger, which pitch. */

export type StringName = 'G' | 'D' | 'A' | 'E';
export type Slot = '0' | '1' | '2L' | '2H' | '3' | '4';

export interface Spot {
  /** e.g. "D-2H" */
  id: string;
  string: StringName;
  slot: Slot;
  finger: 0 | 1 | 2 | 3 | 4;
  midi: number;
  /** Note name as a violinist reads it in first position, e.g. "F♯", "B♭". */
  name: string;
  /** e.g. "D 弦 · 2 指（高）" */
  label: string;
}

export const STRINGS: StringName[] = ['G', 'D', 'A', 'E'];
export const SLOTS: Slot[] = ['0', '1', '2L', '2H', '3', '4'];

const OPEN_MIDI: Record<StringName, number> = { G: 55, D: 62, A: 69, E: 76 };
const SEMITONES: Record<Slot, number> = { '0': 0, '1': 2, '2L': 3, '2H': 4, '3': 5, '4': 7 };
const NAMES: Record<StringName, Record<Slot, string>> = {
  G: { '0': 'G', '1': 'A', '2L': 'B♭', '2H': 'B', '3': 'C', '4': 'D' },
  D: { '0': 'D', '1': 'E', '2L': 'F', '2H': 'F♯', '3': 'G', '4': 'A' },
  A: { '0': 'A', '1': 'B', '2L': 'C', '2H': 'C♯', '3': 'D', '4': 'E' },
  E: { '0': 'E', '1': 'F♯', '2L': 'G', '2H': 'G♯', '3': 'A', '4': 'B' },
};

export const SLOT_LABEL: Record<Slot, string> = {
  '0': '空弦',
  '1': '1 指',
  '2L': '低 2 指',
  '2H': '高 2 指',
  '3': '3 指',
  '4': '4 指',
};

function makeSpot(string: StringName, slot: Slot): Spot {
  const finger = (slot === '2L' || slot === '2H' ? 2 : Number(slot)) as Spot['finger'];
  const label = slot === '0' ? `${string} 空弦` : `${string} 弦 · ${SLOT_LABEL[slot]}`;
  return { id: `${string}-${slot}`, string, slot, finger, midi: OPEN_MIDI[string] + SEMITONES[slot], name: NAMES[string][slot], label };
}

export const SPOTS: Spot[] = STRINGS.flatMap((s) => SLOTS.map((slot) => makeSpot(s, slot)));

const BY_ID = new Map(SPOTS.map((s) => [s.id, s]));

export function spot(id: string): Spot {
  const s = BY_ID.get(id);
  if (!s) throw new Error(`Unknown note spot: ${id}`);
  return s;
}

/** How far a played note is from the target, and what to tell the player. */
export type TargetStatus = 'silent' | 'good' | 'close' | 'off' | 'octave-up' | 'octave-down' | 'wrong';

/** Cents within which a fingered note counts as in tune for a beginner. */
export const IN_TUNE_CENTS = 10;

export function judge(cents: number | null): TargetStatus {
  if (cents === null) return 'silent';
  const a = Math.abs(cents);
  if (a <= IN_TUNE_CENTS) return 'good';
  if (a <= 25) return 'close';
  if (a <= 120) return 'off';
  if (Math.abs(cents - 1200) <= 120) return 'octave-up';
  if (Math.abs(cents + 1200) <= 120) return 'octave-down';
  return 'wrong';
}

/** A short, finger-specific instruction for fixing the pitch. */
export function fixHint(target: Spot, cents: number | null): string {
  const status = judge(cents);
  if (status === 'silent') return `拉一个长音：${target.label}`;
  if (status === 'good') return '准了！保持住这个手指位置';
  if (status === 'octave-up') return '差了一个八度（太高）：检查是不是拉到了更细的弦';
  if (status === 'octave-down') return '差了一个八度（太低）：检查是不是拉到了更粗的弦';
  if (status === 'wrong') return `听到的不是 ${target.name}：检查弦和手指对不对（${target.label}）`;
  const flat = (cents as number) < 0;
  if (target.slot === '0') return flat ? '空弦偏低：先去「调音器」把这根弦调准' : '空弦偏高：先去「调音器」把这根弦调准';
  if (target.slot === '2H' && flat) return '偏低 → 高二指要更贴近三指（往琴码方向挪）';
  if (target.slot === '2L' && !flat) return '偏高 → 低二指要更贴近一指（往琴头方向挪）';
  return flat ? '偏低 → 手指往琴码方向（往下）挪一点点' : '偏高 → 手指往琴头方向（往上）挪一点点';
}

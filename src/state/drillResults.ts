import { createStore } from './store';

/** Last result of each intonation drill: where each note's finger landed, in cents. */
export interface DrillResult {
  date: string;
  landings: Record<string, number>;
}

export const drillResultsStore = createStore<Record<string, DrillResult>>({}, 'vp.drills.v1', (raw) =>
  raw && typeof raw === 'object' ? (raw as Record<string, DrillResult>) : {},
);

export function saveDrillResult(drillId: string, landings: Record<string, number>) {
  const d = new Date();
  const date = `${d.getMonth() + 1} 月 ${d.getDate()} 日`;
  drillResultsStore.set((all) => ({ ...all, [drillId]: { date, landings } }));
}

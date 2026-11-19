import { createStore } from './store';
import { settingsStore, DEFAULT_SETTINGS, type Settings } from './settings';

export interface Progress {
  /** lessonId → date finished (YYYY-MM-DD) */
  done: Record<string, string>;
  /** lessonId → ticked checklist keys ("block.item") */
  checks: Record<string, string[]>;
  lastLesson?: string;
}

const EMPTY: Progress = { done: {}, checks: {} };

function revive(raw: unknown): Progress {
  const r = (raw ?? {}) as Partial<Progress>;
  return {
    done: r.done && typeof r.done === 'object' ? r.done : {},
    checks: r.checks && typeof r.checks === 'object' ? r.checks : {},
    lastLesson: typeof r.lastLesson === 'string' ? r.lastLesson : undefined,
  };
}

export const progressStore = createStore<Progress>(EMPTY, 'vp.progress.v1', revive);

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export function setDone(lessonId: string, done: boolean) {
  progressStore.set((p) => {
    const next = { ...p.done };
    if (done) next[lessonId] = today();
    else delete next[lessonId];
    return { ...p, done: next };
  });
}

export function setManyDone(lessonIds: string[]) {
  progressStore.set((p) => {
    const next = { ...p.done };
    for (const id of lessonIds) if (!next[id]) next[id] = today();
    return { ...p, done: next };
  });
}

export function toggleCheck(lessonId: string, key: string) {
  progressStore.set((p) => {
    const cur = new Set(p.checks[lessonId] ?? []);
    if (cur.has(key)) cur.delete(key);
    else cur.add(key);
    return { ...p, checks: { ...p.checks, [lessonId]: [...cur] } };
  });
}

export function visitLesson(lessonId: string) {
  if (progressStore.get().lastLesson !== lessonId) progressStore.set((p) => ({ ...p, lastLesson: lessonId }));
}

// ---------- Backup / move between iPad and Mac ----------

interface Backup {
  app: 'violin-practice';
  version: 1;
  exportedAt: string;
  progress: Progress;
  settings: Settings;
}

export function exportBackup() {
  const data: Backup = {
    app: 'violin-practice',
    version: 1,
    exportedAt: new Date().toISOString(),
    progress: progressStore.get(),
    settings: settingsStore.get(),
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `练琴进度-${today()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export async function importBackup(file: File): Promise<string> {
  let data: Partial<Backup>;
  try {
    data = JSON.parse(await file.text());
  } catch {
    throw new Error('这个文件打不开，请选择从本 app 导出的 .json 文件。');
  }
  if (data.app !== 'violin-practice' || !data.progress) throw new Error('这不是本 app 导出的进度文件。');
  progressStore.set(revive(data.progress));
  if (data.settings) settingsStore.set({ ...DEFAULT_SETTINGS, ...data.settings });
  const n = Object.keys(progressStore.get().done).length;
  return `已导入：完成了 ${n} 节课。`;
}

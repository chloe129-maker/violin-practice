/** One AudioContext for the whole app, plus iOS audio-session and screen wake-lock helpers. */

let ctx: AudioContext | null = null;

type AudioSessionType = 'auto' | 'playback' | 'play-and-record';

export function setAudioSessionType(type: AudioSessionType) {
  const nav = navigator as Navigator & { audioSession?: { type: string } };
  try {
    if (nav.audioSession) nav.audioSession.type = type;
  } catch {
    /* not supported */
  }
}

export function getAudioContext(): AudioContext {
  if (!ctx) {
    // iPhone/iPad: 'playback' keeps Web Audio audible even when the ring/silent switch is on.
    setAudioSessionType('playback');
    ctx = new AudioContext({ latencyHint: 'interactive' });
  }
  return ctx;
}

/** Must be called from a user gesture (tap/click) before the first sound on iOS. */
export async function unlockAudio(): Promise<AudioContext> {
  const c = getAudioContext();
  if (c.state !== 'running') {
    try {
      await c.resume();
    } catch {
      /* ignore */
    }
  }
  return c;
}

// ---------- Screen wake lock: keep the iPad awake while a tool is running ----------

type Sentinel = { release(): Promise<void> };
const wakeReasons = new Set<string>();
let sentinel: Sentinel | null = null;

async function syncWakeLock() {
  const nav = navigator as Navigator & { wakeLock?: { request(type: 'screen'): Promise<Sentinel> } };
  if (!nav.wakeLock) return;
  try {
    if (wakeReasons.size > 0 && !sentinel && document.visibilityState === 'visible') {
      sentinel = await nav.wakeLock.request('screen');
      (sentinel as unknown as EventTarget).addEventListener?.('release', () => {
        sentinel = null;
      });
    } else if (wakeReasons.size === 0 && sentinel) {
      const s = sentinel;
      sentinel = null;
      await s.release();
    }
  } catch {
    sentinel = null;
  }
}

export function holdWake(reason: string, on: boolean) {
  if (on) wakeReasons.add(reason);
  else wakeReasons.delete(reason);
  void syncWakeLock();
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') void syncWakeLock();
  });
}

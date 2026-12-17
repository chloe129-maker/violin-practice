import { useEffect, useRef } from 'react';
import { tuner } from '../../audio/tuner';
import { drone } from '../../audio/drone';
import { settingsStore } from '../../state/settings';
import { useStore } from '../../state/store';
import { centsBetween, midiToFreq, noteName } from '../../music/notes';
import { fixHint, IN_TUNE_CENTS, judge, type Spot } from '../../music/fingering';
import { Tip } from '../../ui/controls';
import { Gauge } from '../tuner/Gauge';

/** Cents of the currently heard note relative to `target`, or null when nothing clear is heard. */
export function useTargetCents(target: Spot): number | null {
  const rt = useStore(tuner.runtime);
  const { a4 } = useStore(settingsStore);
  if (rt.status !== 'on' || rt.freq === null) return null;
  return centsBetween(rt.freq, midiToFreq(target.midi, a4));
}

export function playReference(target: Spot) {
  tuner.muteUntil = performance.now() + 1900;
  void drone.reference(target.midi);
}

/**
 * Live check of one target note: big note name, needle, and which way to move the finger.
 * Turns the microphone on with a tap and off again when it leaves the screen.
 */
export function TargetTuner({ target, compact = false, holdPct }: { target: Spot; compact?: boolean; holdPct?: number }) {
  const rt = useStore(tuner.runtime);
  const droneRt = useStore(drone.runtime);
  const cents = useTargetCents(target);
  const startedHere = useRef(false);
  const on = rt.status === 'on';
  const status = judge(cents);
  const near = status === 'good' || status === 'close' || status === 'off';

  useEffect(
    () => () => {
      if (startedHere.current) tuner.stop();
    },
    [],
  );

  const start = () => {
    startedHere.current = true;
    void tuner.start();
  };

  return (
    <div className={`target-tuner ${compact ? 'compact' : ''} status-${on ? status : 'idle'}`}>
      <div className="target-head">
        <span className="target-name">{target.name}</span>
        <span className="target-label">{target.label}</span>
      </div>

      <Gauge cents={near ? cents : null} active={on} tolerance={IN_TUNE_CENTS} />

      <div className="target-readout">
        {on && near && cents !== null && `${cents > 0 ? '+' : ''}${Math.round(cents)} 音分`}
        {on && !near && rt.freq !== null && `听到的是 ${noteName(Math.round(69 + 12 * Math.log2(rt.freq / settingsStore.get().a4)))}`}
      </div>
      <p className="target-hint">{on ? fixHint(target, cents) : '先点「♪ 听标准音」记住这个音，再打开麦克风拉一个长音。'}</p>

      {holdPct !== undefined && (
        <div className="hold-bar" aria-hidden>
          <div style={{ width: `${Math.round(Math.min(1, holdPct) * 100)}%` }} />
        </div>
      )}

      <div className="target-actions">
        <button className="btn" onClick={() => playReference(target)}>
          ♪ 听标准音
        </button>
        {on ? (
          <button className="btn" onClick={() => tuner.stop()}>
            关麦克风
          </button>
        ) : (
          <button className="btn primary" onClick={start} disabled={rt.status === 'starting'}>
            {rt.status === 'starting' ? '正在打开…' : '打开麦克风'}
          </button>
        )}
      </div>
      {rt.status === 'error' && <Tip tone="warn">{rt.error}</Tip>}
      {on && droneRt.playing && (
        <Tip tone="warn">
          持续音正在播放，麦克风会听到它。<button className="link" onClick={() => drone.stop()}>停止持续音</button>
        </Tip>
      )}
    </div>
  );
}

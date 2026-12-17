import { useEffect, useRef, useState } from 'react';
import { tuner } from '../../audio/tuner';
import { settingsStore } from '../../state/settings';
import { drillResultsStore, saveDrillResult } from '../../state/drillResults';
import { useStore } from '../../state/store';
import { spot } from '../../music/fingering';
import { advice, drill, drillFrame, finishStep, newRun, summarise } from '../../music/drills';
import { TargetTuner } from './TargetTuner';

/** How long the green ✓ shows before the next note. */
const FLASH_MS = 350;

/**
 * Scale "level": one note at a time; hold it in tune to move on.
 * Records where each finger first lands, then shows which fingers tend to be flat or sharp.
 */
export function PitchDrill({ id }: { id: string }) {
  const d = drill(id);
  const rt = useStore(tuner.runtime);
  const { a4 } = useStore(settingsStore);
  const saved = useStore(drillResultsStore)[id];

  const [phase, setPhase] = useState<'ready' | 'running' | 'done'>('ready');
  const [index, setIndex] = useState(0);
  const [holdPct, setHoldPct] = useState(0);
  const [flash, setFlash] = useState(false);
  const run = useRef(newRun());
  const startedHere = useRef(false);
  /** The result from before this run started, for "上次" comparisons. */
  const previousRef = useRef(drillResultsStore.get()[id]);
  const previous = phase === 'done' ? previousRef.current : saved;

  const target = spot(d.steps[Math.min(index, d.steps.length - 1)]);
  const sameAsPrevious = index > 0 && spot(d.steps[index - 1]).midi === target.midi;

  useEffect(
    () => () => {
      if (startedHere.current) tuner.stop();
    },
    [],
  );

  const afterStep = () => {
    setHoldPct(0);
    setFlash(true);
    setTimeout(() => {
      setFlash(false);
      if (run.current.index >= d.steps.length) {
        const rows = summarise(d.steps, run.current.landings);
        saveDrillResult(id, Object.fromEntries(rows.map((r) => [r.spot.id, Math.round(r.landing)])));
        setPhase('done');
      } else {
        setIndex(run.current.index);
      }
    }, FLASH_MS);
  };

  // One detector reading per animation frame.
  useEffect(() => {
    if (phase !== 'running' || flash || rt.status !== 'on') return;
    const { holdPct: pct, passed } = drillFrame(run.current, d.steps, rt.freq, performance.now(), a4);    setHoldPct(pct);
    if (passed) afterStep();
  }, [rt]); // eslint-disable-line react-hooks/exhaustive-deps

  const begin = () => {
    previousRef.current = drillResultsStore.get()[id];
    run.current = newRun();
    setIndex(0);
    setHoldPct(0);
    setPhase('running');
    if (tuner.runtime.get().status !== 'on') {
      startedHere.current = true;
      void tuner.start();
    }
  };

  const skip = () => {
    finishStep(run.current, d.steps, true);
    afterStep();
  };

  if (phase === 'ready') {
    return (
      <div className="drill">
        <div className="drill-head">
          <h3>{d.title}</h3>
          <p className="muted">
            {d.description}一共 {d.steps.length} 个音：每个音拉准并保持一下，就自动进入下一个。
          </p>
        </div>
        <div className="drill-notes">
          {d.steps.map((sid, i) => (
            <span key={i} className="drill-note">
              {spot(sid).name}
            </span>
          ))}
        </div>
        <button className="btn primary big" onClick={begin}>
          开始闯关（使用麦克风）
        </button>
        {previous && <p className="muted small">上次练习：{previous.date}</p>}
      </div>
    );
  }

  if (phase === 'done') {
    const rows = summarise(d.steps, run.current.landings);
    const tips = advice(rows);
    return (
      <div className="drill">
        <div className="drill-head">
          <h3>{d.title} · 完成！</h3>
          <p className="muted">
            下面是每个音<b>手指刚落下时</b>平均差了多少（还没调整之前）。这能看出每根手指的习惯。
          </p>
        </div>
        <ul className="drill-results">
          {rows.map((r) => {
            const c = Math.round(r.landing);
            const tone = Math.abs(c) <= 10 ? 'good' : Math.abs(c) <= 25 ? 'close' : 'off';
            const prev = previous?.landings[r.spot.id];
            return (
              <li key={r.spot.id}>
                <span className="dr-name">
                  {r.spot.name}
                  <small>{r.spot.label}</small>
                </span>
                <span className="dr-bar" aria-hidden>
                  <i className={tone} style={{ left: `${50 + Math.max(-50, Math.min(50, c))}%` }} />
                </span>
                <span className={`dr-val ${tone}`}>
                  {c > 0 ? '+' : ''}
                  {c}
                  {prev !== undefined && (
                    <small>
                      {' '}
                      上次 {prev > 0 ? '+' : ''}
                      {prev}
                    </small>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
        <div className="dr-legend muted small">
          <span />
          <span className="dr-legend-scale">
            <span>← 偏低</span>
            <span>准</span>
            <span>偏高 →</span>
          </span>
          <span />
        </div>
        {tips.length > 0 ? (
          <div className="tip tip-teacher">
            <strong className="tip-title">下次重点</strong>
            <ul>
              {tips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="tip tip-good">
            <strong className="tip-title">很棒！</strong>每根手指落下的位置都很接近，继续保持。
          </div>
        )}
        <button className="btn primary" onClick={begin}>
          再来一次
        </button>
      </div>
    );
  }

  return (
    <div className="drill">
      <div className="drill-progress">
        <span>
          第 {index + 1} / {d.steps.length} 个音
        </span>
        <div className="drill-dots" aria-hidden>
          {d.steps.map((_, i) => (
            <i key={i} className={i < index ? 'done' : i === index ? 'now' : ''} />
          ))}
        </div>
      </div>
      <div className={`drill-stage ${flash ? 'flash' : ''}`}>
        <TargetTuner target={target} compact holdPct={holdPct} />
        {flash && <div className="drill-check">✓</div>}
      </div>
      {sameAsPrevious && <p className="muted small">和上一个音一样高：先停一下弓，再换到 {target.label} 拉。</p>}
      <div className="row-wrap">
        <button className="btn" onClick={skip}>
          跳过这个音
        </button>
        <button className="btn" onClick={() => setPhase('ready')}>
          退出
        </button>
      </div>
    </div>
  );
}

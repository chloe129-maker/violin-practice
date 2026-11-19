import { useRef } from 'react';
import { metronome, METERS } from '../../audio/metronome';
import { settingsStore, updateMetronome, updateRamp, type MeterId, type Subdivision } from '../../state/settings';
import { useStore } from '../../state/store';
import { tempoTerm } from '../../music/notes';
import { Segmented, Slider, Stepper, Tip, Toggle } from '../../ui/controls';
import { IconPlay, IconStop } from '../../ui/icons';
import { BeatIndicator } from './BeatIndicator';

const MIN = 30;
const MAX = 240;
const clamp = (v: number) => Math.min(MAX, Math.max(MIN, Math.round(v)));

export function MetronomePage() {
  const { metronome: m } = useStore(settingsStore);
  const rt = useStore(metronome.runtime);
  const taps = useRef<number[]>([]);

  const shownBpm = rt.running ? rt.bpm : m.bpm;
  const setBpm = (v: number) => updateMetronome({ bpm: clamp(v) });

  const tap = () => {
    const now = performance.now();
    const t = taps.current.filter((x) => now - x < 2500);
    t.push(now);
    taps.current = t.slice(-5);
    if (taps.current.length >= 2) {
      const intervals = taps.current.slice(1).map((x, i) => x - taps.current[i]);
      const avg = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      setBpm(60000 / avg);
    }
  };

  return (
    <div className="page metronome-page">
      <header className="page-head">
        <h1>节拍器</h1>
      </header>

      <section className="card metro-hero">
        <div className="bpm">
          <span className="bpm-value">{shownBpm}</span>
          <span className="bpm-unit">拍/分钟</span>
          <span className="bpm-term">{tempoTerm(shownBpm)}</span>
        </div>

        <BeatIndicator meter={m.meter} beat={rt.beat} sub={rt.sub} subdivision={m.subdivision} running={rt.running} />

        <div className="bpm-buttons">
          <button className="btn" onClick={() => setBpm(m.bpm - 5)}>−5</button>
          <button className="btn" onClick={() => setBpm(m.bpm - 1)}>−1</button>
          <button className={`btn primary big play ${rt.running ? 'on' : ''}`} onClick={() => metronome.toggle()} aria-label={rt.running ? '停止' : '开始'}>
            {rt.running ? <IconStop /> : <IconPlay />}
            {rt.running ? '停止' : '开始'}
          </button>
          <button className="btn" onClick={() => setBpm(m.bpm + 1)}>+1</button>
          <button className="btn" onClick={() => setBpm(m.bpm + 5)}>+5</button>
        </div>

        <input
          className="bpm-slider"
          type="range"
          min={MIN}
          max={MAX}
          value={m.bpm}
          onChange={(e) => setBpm(Number(e.target.value))}
          aria-label="速度"
        />
        <button className="btn tap" onClick={tap}>
          点按测速（跟着心里的速度连点几下）
        </button>
      </section>

      <section className="card">
        <div className="row-wrap">
          <div>
            <span className="label">拍号</span>
            <Segmented
              label="拍号"
              value={m.meter}
              onChange={(meter: MeterId) => updateMetronome({ meter })}
              options={(Object.keys(METERS) as MeterId[]).map((k) => ({ value: k, label: k }))}
            />
          </div>
          <div>
            <span className="label">细分</span>
            <Segmented
              label="细分"
              value={m.subdivision}
              onChange={(subdivision: Subdivision) => updateMetronome({ subdivision })}
              options={[
                { value: 1 as Subdivision, label: '四分' },
                { value: 2 as Subdivision, label: '八分' },
                { value: 3 as Subdivision, label: '三连音' },
                { value: 4 as Subdivision, label: '十六分' },
              ]}
            />
          </div>
        </div>
        <Slider label="音量" value={Math.round(m.volume * 100)} min={0} max={100} onChange={(v) => updateMetronome({ volume: v / 100 })} format={(v) => `${v}%`} />
        {m.meter === '6/8' && <small className="muted">6/8 拍：每个八分音符响一下，第 1 拍最重，第 4 拍次重。</small>}
      </section>

      <section className="card">
        <Toggle label={<b>渐进提速（慢练 → 逐步加快）</b>} checked={m.ramp.enabled} onChange={(enabled) => updateRamp({ enabled })} />
        {m.ramp.enabled && (
          <>
            <p className="muted">
              从 <b>{m.bpm}</b> 开始，每 <b>{m.ramp.everyBars}</b> 小节加 <b>{m.ramp.step}</b>，到 <b>{m.ramp.target}</b> 为止。
              {rt.running && ` 现在：第 ${rt.bar + 1} 小节，速度 ${rt.bpm}。`}
            </p>
            <div className="stepper-grid">
              <Stepper label="目标速度" value={m.ramp.target} min={MIN} max={MAX} onChange={(target) => updateRamp({ target })} />
              <Stepper label="每次加" value={m.ramp.step} min={1} max={20} onChange={(step) => updateRamp({ step })} />
              <Stepper label="每几小节" value={m.ramp.everyBars} min={1} max={32} onChange={(everyBars) => updateRamp({ everyBars })} />
            </div>
          </>
        )}
      </section>

      <Tip tone="teacher" title="节拍器小贴士">
        <ul>
          <li>新的练习先放慢（比如 60），能稳稳拉对三遍再加速。</li>
          <li>空弦节奏练习时，边拉边在心里数「1、2、3、4」，和节拍器对齐。</li>
          <li>看圆点也能跟上拍子，拉琴时耳朵不一定听得清节拍器。</li>
        </ul>
      </Tip>
    </div>
  );
}

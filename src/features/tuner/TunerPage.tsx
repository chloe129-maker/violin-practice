import { useEffect, useState } from 'react';
import { tuner } from '../../audio/tuner';
import { drone } from '../../audio/drone';
import { settingsStore, setTunerMode } from '../../state/settings';
import { useStore } from '../../state/store';
import { analyzeFrequency, centsBetween, midiToFreq, nearestOpenString, OPEN_STRINGS, type OpenString } from '../../music/notes';
import { A4Picker, Segmented, Tip } from '../../ui/controls';
import { Gauge } from './Gauge';

const showTestTones = typeof location !== 'undefined' && new URLSearchParams(location.search).has('test');

export function TunerPage() {
  const rt = useStore(tuner.runtime);
  const settings = useStore(settingsStore);
  const droneRt = useStore(drone.runtime);
  const [locked, setLocked] = useState<OpenString | null>(null);
  const mode = settings.tuner.mode;
  const a4 = settings.a4;

  // Turn the microphone off when leaving the page.
  useEffect(() => () => tuner.stop(), []);

  const on = rt.status === 'on';
  let title = '—';
  let sub = '拉或拨一根空弦';
  let cents: number | null = null;
  let activeString: OpenString | null = null;

  if (on && rt.freq !== null) {
    if (mode === 'strings') {
      if (locked) {
        activeString = locked;
        cents = centsBetween(rt.freq, midiToFreq(locked.midi, a4));
      } else {
        const n = nearestOpenString(rt.freq, a4);
        activeString = n.string;
        cents = n.cents;
      }
      title = activeString.name;
      sub = activeString.label;
    } else {
      const r = analyzeFrequency(rt.freq, a4);
      title = `${r.name}${r.octave}`;
      cents = r.cents;
      sub = `${rt.freq.toFixed(1)} Hz`;
    }
  }

  const hint = (() => {
    if (!on) return '';
    if (cents === null) return '没听到清楚的声音：靠近 iPad 一点，拉长一点的音';
    if (Math.abs(cents) <= 5) return '准了！';
    if (mode === 'strings' && Math.abs(cents) > 50) return cents < 0 ? '差得比较多（偏低）。微调器拧到头了的话，请老师帮忙用弦轴调' : '差得比较多（偏高）。小心别再拧紧了，请老师帮忙';
    if (mode === 'strings') return cents < 0 ? '偏低 → 微调器顺时针（向右）拧一点点' : '偏高 → 微调器逆时针（向左）拧一点点';
    return cents < 0 ? '偏低' : '偏高';
  })();

  const playReference = (s: OpenString) => {
    tuner.muteUntil = performance.now() + 1900;
    void drone.reference(s.midi);
  };

  return (
    <div className="page tuner-page">
      <header className="page-head">
        <h1>调音器</h1>
        <Segmented
          label="模式"
          value={mode}
          onChange={setTunerMode}
          options={[
            { value: 'strings', label: '调空弦' },
            { value: 'free', label: '任意音' },
          ]}
        />
      </header>

      {droneRt.playing && on && (
        <Tip tone="warn">
          持续音正在播放，调音器会把它也听进去。<button className="link" onClick={() => drone.stop()}>停止持续音</button>
        </Tip>
      )}

      <section className="card tuner-card">
        <div className={`tuner-note ${on && cents !== null && Math.abs(cents) <= 5 ? 'good' : ''}`}>
          <span className="tuner-note-name">{title}</span>
          <span className="tuner-note-sub">{on ? sub : '点下面的按钮开始'}</span>
        </div>
        <Gauge cents={cents} active={on} />
        <div className="tuner-readout">
          {on && cents !== null ? `${cents > 0 ? '+' : ''}${Math.round(cents)} 音分` : ' '}
        </div>
        <p className={`tuner-hint ${on && cents !== null && Math.abs(cents) <= 5 ? 'good' : ''}`}>{hint}</p>
        <div className="level" aria-hidden>
          <div style={{ width: `${Math.round(rt.level * 100)}%` }} />
        </div>

        {mode === 'strings' && (
          <div className="string-row">
            {OPEN_STRINGS.map((s) => {
              const isLocked = locked?.name === s.name;
              const isActive = activeString?.name === s.name;
              return (
                <div key={s.name} className={`string-btn ${isActive ? 'active' : ''} ${isLocked ? 'locked' : ''}`}>
                  <button onClick={() => setLocked(isLocked ? null : s)} aria-pressed={isLocked}>
                    <b>{s.name}</b>
                    <small>{isLocked ? '已锁定' : s.label}</small>
                  </button>
                  <button className="ref" onClick={() => playReference(s)} aria-label={`听 ${s.name} 弦的标准音`}>
                    ♪ 听
                  </button>
                </div>
              );
            })}
          </div>
        )}

        <div className="tuner-actions">
          {on ? (
            <button className="btn" onClick={() => tuner.stop()}>
              停止
            </button>
          ) : (
            <button className="btn primary big" onClick={() => void tuner.start()} disabled={rt.status === 'starting'}>
              {rt.status === 'starting' ? '正在打开麦克风…' : '开始调音（使用麦克风）'}
            </button>
          )}
        </div>
        {rt.status === 'error' && <Tip tone="warn">{rt.error}</Tip>}

        {showTestTones && (
          <div className="test-tones">
            <small>开发测试音：</small>
            {OPEN_STRINGS.map((s) => (
              <button key={s.name} className="btn small" onClick={() => void tuner.startTest(midiToFreq(s.midi, a4))}>
                {s.name}
              </button>
            ))}
            <button className="btn small" onClick={() => void tuner.startTest(midiToFreq(62, a4) * Math.pow(2, 20 / 1200))}>
              D +20
            </button>
            <button className="btn small" onClick={() => void tuner.startTest(midiToFreq(69, a4) * Math.pow(2, -12 / 1200))}>
              A −12
            </button>
          </div>
        )}
      </section>

      <section className="card">
        <A4Picker />
      </section>

      <Tip tone="teacher" title="调音小贴士">
        <ul>
          <li>
            初学阶段<b>只用微调器</b>（拉弦板上的小螺丝），每次只拧一点点，拧完再听。弦轴（琴头上的木头旋钮）交给老师调，自己拧容易断弦，尤其是最细的 E 弦。
          </li>
          <li>按顺序调：A → D → G → E。拉长弓，或者用手指拨弦都可以。</li>
          <li>如果指针来回乱跳：离 iPad 近一点，周围安静一点，拉一个稳定的长音。</li>
          <li>点每根弦旁边的「♪ 听」，可以听到这根弦应该是什么音，练练耳朵。</li>
        </ul>
      </Tip>
    </div>
  );
}

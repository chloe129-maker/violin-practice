import { useState } from 'react';
import { spot } from '../../music/fingering';
import { DRILLS } from '../../music/drills';
import { nextLesson } from '../../lessons';
import { progressStore } from '../../state/progress';
import { drillResultsStore } from '../../state/drillResults';
import { useStore } from '../../state/store';
import { Tip } from '../../ui/controls';
import { IconBack } from '../../ui/icons';
import { FingerboardPicker } from './NotePicker';
import { PitchDrill } from './PitchDrill';
import { TargetTuner } from './TargetTuner';

export function IntonationPage() {
  const [target, setTarget] = useState('D-2H');
  const [drillId, setDrillId] = useState<string | null>(null);
  const p = useStore(progressStore);
  const results = useStore(drillResultsStore);
  const reached = nextLesson(p.done)?.unit.number ?? 99;

  if (drillId) {
    return (
      <div className="page intonation-page">
        <button className="back link" onClick={() => setDrillId(null)}>
          <IconBack /> 音准练习
        </button>
        <PitchDrill key={drillId} id={drillId} />
      </div>
    );
  }

  return (
    <div className="page intonation-page">
      <header className="page-head">
        <h1>音准</h1>
        <p className="page-sub">左手按得准不准？选一个音，先听标准音，再拉长音，看手指该往哪边挪。</p>
      </header>

      <section className="card intonation-single">
        <div>
          <h2>单音检查</h2>
          <p className="muted small">表格就像指板：左边是 G 弦，右边是 E 弦，越往下手指越靠近琴码。</p>
          <FingerboardPicker value={target} onChange={setTarget} />
        </div>
        <TargetTuner target={spot(target)} />
      </section>

      <section className="card">
        <h2>音阶闯关</h2>
        <p className="muted">一个音一个音地拉，拉准并保持住才进入下一个。最后会告诉你哪根手指习惯偏低或偏高。</p>
        <div className="drill-list">
          {DRILLS.map((d) => {
            const locked = d.unit > reached;
            const last = results[d.id];
            return (
              <button key={d.id} className={`drill-card ${locked ? 'later' : ''}`} onClick={() => setDrillId(d.id)}>
                <b>{d.title}</b>
                <span className="muted small">{d.description}</span>
                <span className="small">{locked ? `学到第 ${d.unit} 单元再练` : last ? `上次：${last.date}` : `${d.steps.length} 个音`}</span>
              </button>
            );
          })}
        </div>
      </section>

      <Tip tone="teacher" title="怎么按得更准">
        <ul>
          <li>
            <b>先听再拉</b>：点「♪ 听标准音」，在心里唱一遍，再放手指。耳朵知道目标，手指才找得到。
          </li>
          <li>
            <b>偏低</b>：手指往琴码方向（往下）挪；<b>偏高</b>：往琴头方向（往上）挪。每次只挪一点点。
          </li>
          <li>找到准的位置后，把手指抬起来再放下，练到「一放就准」，而不是放下后再滑过去。</li>
          <li>有些音可以和空弦比：三指 G 和空 G 弦、三指 D 和空 D 弦、四指和下一根空弦，准的时候琴会一起共鸣。</li>
        </ul>
      </Tip>
    </div>
  );
}

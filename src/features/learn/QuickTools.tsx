import { drone } from '../../audio/drone';
import { metronome } from '../../audio/metronome';
import { settingsStore, updateDrone, updateMetronome } from '../../state/settings';
import { useStore } from '../../state/store';
import { noteName, OPEN_STRINGS } from '../../music/notes';
import { href } from '../../router';
import { IconPlay, IconStop } from '../../ui/icons';

/** Compact drone + metronome panel shown beside a lesson on wide screens. */
export function QuickTools() {
  const s = useStore(settingsStore);
  const d = useStore(drone.runtime);
  const m = useStore(metronome.runtime);
  const bpm = (v: number) => updateMetronome({ bpm: Math.min(240, Math.max(30, v)) });

  return (
    <div className="quick-tools">
      <div className="card qt">
        <div className="qt-head">
          <a href={href({ name: 'drone' })}>持续音</a>
          <span className="muted">{noteName(s.drone.midi)}</span>
        </div>
        <div className="qt-row">
          {OPEN_STRINGS.map((o) => (
            <button key={o.name} className={`chip ${s.drone.midi === o.midi ? 'on' : ''}`} onClick={() => updateDrone({ midi: o.midi })}>
              {o.name}
            </button>
          ))}
        </div>
        <button className={`btn primary play ${d.playing ? 'on' : ''}`} onClick={() => drone.toggle()}>
          {d.playing ? <IconStop /> : <IconPlay />}
          {d.playing ? '停止' : '播放'}
        </button>
      </div>

      <div className="card qt">
        <div className="qt-head">
          <a href={href({ name: 'metronome' })}>节拍器</a>
          <span className="muted">{s.metronome.meter}</span>
        </div>
        <div className="qt-row qt-bpm">
          <button className="btn" onClick={() => bpm(s.metronome.bpm - 5)}>
            −5
          </button>
          <b>{m.running ? m.bpm : s.metronome.bpm}</b>
          <button className="btn" onClick={() => bpm(s.metronome.bpm + 5)}>
            +5
          </button>
        </div>
        <div className="qt-beats" aria-hidden>
          {Array.from({ length: s.metronome.meter === '6/8' ? 6 : Number(s.metronome.meter[0]) }, (_, i) => (
            <i key={i} className={m.running && m.beat === i ? 'on' : ''} />
          ))}
        </div>
        <button className={`btn primary play ${m.running ? 'on' : ''}`} onClick={() => metronome.toggle()}>
          {m.running ? <IconStop /> : <IconPlay />}
          {m.running ? '停止' : '开始'}
        </button>
      </div>
      <a className="btn" href={href({ name: 'tuner' })}>
        打开调音器
      </a>
    </div>
  );
}

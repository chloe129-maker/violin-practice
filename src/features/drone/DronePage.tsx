import { drone } from '../../audio/drone';
import { settingsStore, updateDrone } from '../../state/settings';
import { useStore } from '../../state/store';
import { noteName, octaveOf, OPEN_STRINGS, PITCH_CLASSES } from '../../music/notes';
import { A4Picker, Segmented, Slider, Tip, Toggle } from '../../ui/controls';
import { IconPlay, IconStop } from '../../ui/icons';

export function DronePage() {
  const { drone: d } = useStore(settingsStore);
  const { playing } = useStore(drone.runtime);
  const octave = octaveOf(d.midi);
  const pc = ((d.midi % 12) + 12) % 12;

  const setMidi = (midi: number) => updateDrone({ midi });

  return (
    <div className="page drone-page">
      <header className="page-head">
        <h1>持续音</h1>
        <p className="page-sub">一个一直响着的参考音。你在它上面拉琴，用耳朵对比两个声音是否「融」在一起。</p>
      </header>

      <section className="card drone-hero">
        <button
          className={`big-round ${playing ? 'on' : ''}`}
          onClick={() => drone.toggle()}
          aria-label={playing ? '停止持续音' : '播放持续音'}
        >
          <span className="big-round-note">
            {noteName(d.midi)}
            {d.fifth && <small> + {noteName(d.midi + 7)}</small>}
          </span>
          <span className="big-round-icon">{playing ? <IconStop /> : <IconPlay />}</span>
        </button>

        <div className="drone-quick">
          <span className="label">空弦</span>
          <div className="drone-quick-row">
            {OPEN_STRINGS.map((s) => (
              <button key={s.name} className={`chip ${d.midi === s.midi ? 'on' : ''}`} onClick={() => setMidi(s.midi)}>
                {s.name}
                <small>{noteName(s.midi)}</small>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="card">
        <div className="note-grid">
          {PITCH_CLASSES.map((name, i) => (
            <button key={name} className={`chip ${pc === i ? 'on' : ''}`} onClick={() => setMidi((octave + 1) * 12 + i)}>
              {name}
            </button>
          ))}
        </div>
        <div className="row-wrap">
          <div>
            <span className="label">八度</span>
            <Segmented
              label="八度"
              value={octave}
              onChange={(o) => setMidi((o + 1) * 12 + pc)}
              options={[3, 4, 5].map((o) => ({ value: o, label: `${o}` }))}
            />
          </div>
          <Toggle label="加五度（空五度，更像和声）" checked={d.fifth} onChange={(fifth) => updateDrone({ fifth })} />
        </div>
        <Slider label="音量" value={Math.round(d.volume * 100)} min={0} max={100} onChange={(v) => updateDrone({ volume: v / 100 })} format={(v) => `${v}%`} />
      </section>

      <section className="card">
        <A4Picker />
      </section>

      <Tip tone="teacher" title="怎么用持续音练习">
        <ul>
          <li>
            <b>空弦长弓：</b>选 D，拉 D 空弦长弓。音准的时候两个声音会融成一个，很平稳；不准的时候会听到「哇哇哇」的波动（拍音）。
          </li>
          <li>先调好音再用持续音。弦不准的话，你会一直听到拍音。</li>
          <li>以后学了按指，可以开 D 持续音拉 D 大调音阶，这是练音准最有效的方法之一。</li>
          <li>持续音和节拍器可以同时开，切换页面也不会停。</li>
        </ul>
      </Tip>
    </div>
  );
}

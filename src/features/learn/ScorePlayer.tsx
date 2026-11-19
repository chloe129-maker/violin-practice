import { useEffect, useRef, useState } from 'react';
import abcjs from 'abcjs';
import { holdWake, unlockAudio } from '../../audio/context';
import { Toggle } from '../../ui/controls';
import { IconPlay, IconStop } from '../../ui/icons';

/** Count-in / click patterns per number of beats in a bar (abcjs drum syntax). */
const DRUMS: Record<number, string> = {
  2: 'dd 76 77 100 70',
  3: 'ddd 76 77 77 100 70 70',
  4: 'dddd 76 77 77 77 100 70 70 70',
};

const VIOLIN = 40;

/** Only one score plays at a time across the app. */
let stopActive: (() => void) | null = null;

export function ScorePlayer({ abc, bpm: defaultBpm, title, note }: { abc: string; bpm: number; title?: string; note?: string }) {
  const paperRef = useRef<HTMLDivElement>(null);
  const tuneRef = useRef<abcjs.TuneObject | null>(null);
  const synthRef = useRef<abcjs.MidiBuffer | null>(null);
  const timerRef = useRef<abcjs.TimingCallbacks | null>(null);
  const lit = useRef<Element[]>([]);
  const loopRef = useRef(false);
  const runId = useRef(0);

  const hasChords = /"[A-G]/.test(abc);
  const [bpm, setBpm] = useState(defaultBpm);
  const [melody, setMelody] = useState(true);
  const [accomp, setAccomp] = useState(hasChords);
  const [click, setClick] = useState(true);
  const [loop, setLoop] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'playing' | 'error'>('idle');

  loopRef.current = loop;

  const clearHighlight = () => {
    lit.current.forEach((el) => el.classList.remove('abc-hl'));
    lit.current = [];
  };

  const stop = () => {
    runId.current++;
    synthRef.current?.stop();
    synthRef.current = null;
    timerRef.current?.stop();
    timerRef.current = null;
    clearHighlight();
    holdWake('score', false);
    if (stopActive === stop) stopActive = null;
    setStatus((s) => (s === 'error' ? s : 'idle'));
  };
  const stopRef = useRef(stop);
  stopRef.current = stop;

  useEffect(() => {
    if (!paperRef.current) return;
    const tunes = abcjs.renderAbc(paperRef.current, abc, {
      responsive: 'resize',
      add_classes: true,
      selectTypes: false,
      foregroundColor: 'currentColor',
      paddingtop: 0,
      paddingbottom: 0,
      paddingleft: 0,
      paddingright: 0,
      staffwidth: 640,
      wrap: { minSpacing: 1.6, maxSpacing: 2.6, preferredMeasuresPerLine: 4 },
    });
    tuneRef.current = tunes[0] ?? null;
    return () => stopRef.current();
  }, [abc]);

  const play = async (opts?: { bpm?: number; melody?: boolean; accomp?: boolean; click?: boolean }) => {
    const tune = tuneRef.current;
    if (!tune) return;
    if (stopActive && stopActive !== stopRef.current) stopActive();
    stopRef.current();
    const run = ++runId.current;
    const o = { bpm, melody, accomp, click, ...opts };
    setStatus('loading');
    try {
      const ctx = await unlockAudio();
      const beats = tune.getBeatsPerMeasure();
      const synth = new abcjs.synth.CreateSynth();
      await synth.init({
        visualObj: tune,
        audioContext: ctx,
        millisecondsPerMeasure: tune.millisecondsPerMeasure(o.bpm),
        options: {
          program: VIOLIN,
          chordsOff: !o.accomp,
          voicesOff: !o.melody,
          drum: DRUMS[beats] ?? DRUMS[4],
          drumBars: 1,
          drumIntro: 1,
          drumOff: !o.click,
          onEnded: () => {
            if (run !== runId.current) return;
            if (loopRef.current) void play(o);
            else stopRef.current();
          },
        },
      });
      await synth.prime();
      if (run !== runId.current) return;
      synthRef.current = synth;
      synth.start();

      const timer = new abcjs.TimingCallbacks(tune, {
        qpm: o.bpm,
        extraMeasuresAtBeginning: 1,
        eventCallback: (ev) => {
          clearHighlight();
          if (!ev?.elements) return undefined;
          ev.elements.forEach((group) =>
            group.forEach((el) => {
              el.classList.add('abc-hl');
              lit.current.push(el);
            }),
          );
          return undefined;
        },
      });
      timer.start();
      timerRef.current = timer;
      stopActive = stopRef.current;
      holdWake('score', true);
      setStatus('playing');
    } catch {
      if (run === runId.current) setStatus('error');
    }
  };

  /** Change a setting; if playing, restart with it. */
  const change = <K extends 'bpm' | 'melody' | 'accomp' | 'click'>(key: K, value: { bpm: number; melody: boolean; accomp: boolean; click: boolean }[K]) => {
    if (key === 'bpm') setBpm(value as number);
    if (key === 'melody') setMelody(value as boolean);
    if (key === 'accomp') setAccomp(value as boolean);
    if (key === 'click') setClick(value as boolean);
    if (status === 'playing') void play({ [key]: value });
  };

  const playing = status === 'playing';

  return (
    <div className="score">
      {(title || note) && (
        <div className="score-head">
          {title && <h3>{title}</h3>}
          {note && <p className="muted">{note}</p>}
        </div>
      )}
      <div className="score-paper" ref={paperRef} />
      <div className="score-controls">
        <button className={`btn primary play ${playing ? 'on' : ''}`} onClick={() => (playing ? stop() : void play())} disabled={status === 'loading'}>
          {playing ? <IconStop /> : <IconPlay />}
          {status === 'loading' ? '准备中…' : playing ? '停止' : '播放'}
        </button>
        <label className="score-tempo">
          <span>
            速度 <b>{bpm}</b>
          </span>
          <input
            type="range"
            min={Math.max(30, Math.round(defaultBpm * 0.5))}
            max={Math.round(defaultBpm * 1.5)}
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            onPointerUp={() => playing && void play()}
            onKeyUp={() => playing && void play()}
            aria-label="播放速度"
          />
        </label>
        <div className="score-toggles">
          <Toggle label="示范旋律" checked={melody} onChange={(v) => change('melody', v)} />
          {hasChords && <Toggle label="钢琴伴奏" checked={accomp} onChange={(v) => change('accomp', v)} />}
          <Toggle label="节拍声" checked={click} onChange={(v) => change('click', v)} />
          <Toggle label="循环" checked={loop} onChange={setLoop} />
        </div>
      </div>
      {status === 'error' && <p className="error-text">声音素材加载失败。第一次播放需要联网，联网后再点一次「播放」。</p>}
      {status !== 'error' && <p className="muted small">开头会先响一小节预备拍（嗒 嗒 嗒 嗒），然后开始。</p>}
    </div>
  );
}

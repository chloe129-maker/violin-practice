import { marked } from 'marked';
import type { Block } from '../../lessons/types';
import { Figure, FingerChart } from '../../lessons/figures';
import { drone } from '../../audio/drone';
import { metronome } from '../../audio/metronome';
import { settingsStore } from '../../state/settings';
import { progressStore, toggleCheck } from '../../state/progress';
import { useStore } from '../../state/store';
import { noteName } from '../../music/notes';
import { href } from '../../router';
import { Tip } from '../../ui/controls';
import { IconCheck, IconPlay, IconStop } from '../../ui/icons';
import { ScorePlayer } from './ScorePlayer';
import { useState } from 'react';
import { spot } from '../../music/fingering';
import { NoteChips } from '../intonation/NotePicker';
import { PitchDrill } from '../intonation/PitchDrill';
import { TargetTuner } from '../intonation/TargetTuner';

const md = (s: string) => ({ __html: marked.parse(s, { async: false }) as string });
const mdInline = (s: string) => ({ __html: marked.parseInline(s, { async: false }) as string });

export function DroneButton({ midi, label }: { midi: number; label?: string }) {
  const { playing } = useStore(drone.runtime);
  const s = useStore(settingsStore);
  const mine = playing && s.drone.midi === midi;
  return (
    <button className={`tool-btn ${mine ? 'on' : ''}`} onClick={() => (mine ? drone.stop() : void drone.play({ midi, fifth: false }))}>
      {mine ? <IconStop /> : <IconPlay />}
      <span>
        {mine ? '停止持续音' : label ?? `开 ${noteName(midi)} 持续音`}
        <small>持续音 · {noteName(midi)}</small>
      </span>
    </button>
  );
}

export function MetronomeButton({ bpm, meter = '4/4', label }: { bpm: number; meter?: '2/4' | '3/4' | '4/4' | '6/8'; label?: string }) {
  const rt = useStore(metronome.runtime);
  const s = useStore(settingsStore);
  const mine = rt.running && s.metronome.bpm === bpm && s.metronome.meter === meter;
  return (
    <button
      className={`tool-btn ${mine ? 'on' : ''}`}
      onClick={() => {
        if (mine) metronome.stop();
        else {
          if (rt.running) metronome.stop();
          void metronome.start({ bpm, meter });
        }
      }}
    >
      {mine ? <IconStop /> : <IconPlay />}
      <span>
        {mine ? '停止节拍器' : label ?? `开节拍器 ${bpm}`}
        <small>
          节拍器 · {meter} · ♩={bpm}
        </small>
      </span>
    </button>
  );
}

function Checklist({ lessonId, blockIndex, title, items }: { lessonId: string; blockIndex: number; title?: string; items: string[] }) {
  const p = useStore(progressStore);
  const ticked = new Set(p.checks[lessonId] ?? []);
  return (
    <div className="checklist">
      <h3>{title ?? '自检清单'}</h3>
      <ul>
        {items.map((item, i) => {
          const key = `${blockIndex}.${i}`;
          const on = ticked.has(key);
          return (
            <li key={key}>
              <button className={`check ${on ? 'on' : ''}`} onClick={() => toggleCheck(lessonId, key)} aria-pressed={on}>
                <span className="box">{on && <IconCheck />}</span>
                <span dangerouslySetInnerHTML={mdInline(item)} />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Pick one of the lesson's new notes and check it live. */
function NoteCheck({ ids }: { ids: string[] }) {
  const [id, setId] = useState(ids[0]);
  return (
    <div className="note-check">
      <span className="eyebrow">音准检查</span>
      {ids.length > 1 && <NoteChips ids={ids} value={id} onChange={setId} />}
      <TargetTuner target={spot(id)} compact />
    </div>
  );
}

export function BlockView({ block, lessonId, index }: { block: Block; lessonId: string; index: number }) {
  switch (block.type) {
    case 'text':
      return <div className="prose" dangerouslySetInnerHTML={md(block.md)} />;
    case 'tip':
      return (
        <Tip tone={block.tone ?? 'info'} title={block.title}>
          <div className="prose" dangerouslySetInnerHTML={md(block.md)} />
        </Tip>
      );
    case 'figure':
      return <Figure id={block.figure} caption={block.caption} />;
    case 'pitchCheck':
      return <NoteCheck ids={block.notes} />;
    case 'pitchDrill':
      return (
        <div className="lesson-drill">
          <span className="eyebrow">音准闯关</span>
          <PitchDrill id={block.drill} />
        </div>
      );
    case 'fingers':
      return <FingerChart strings={block.strings} fingers={block.fingers} pattern={block.pattern} caption={block.caption} />;
    case 'score':
      return <ScorePlayer abc={block.abc} bpm={block.bpm} title={block.title} note={block.note} />;
    case 'drone':
      return <DroneButton midi={block.midi} label={block.label} />;
    case 'metronome':
      return <MetronomeButton bpm={block.bpm} meter={block.meter} label={block.label} />;
    case 'tuner':
      return (
        <a className="tool-btn" href={href({ name: 'tuner' })}>
          <IconPlay />
          <span>
            {block.label ?? '打开调音器'}
            <small>调音器</small>
          </span>
        </a>
      );
    case 'steps':
      return (
        <div className="steps">
          {block.title && <h3>{block.title}</h3>}
          <ol>
            {block.items.map((s, i) => (
              <li key={i} dangerouslySetInnerHTML={mdInline(s)} />
            ))}
          </ol>
        </div>
      );
    case 'checklist':
      return <Checklist lessonId={lessonId} blockIndex={index} title={block.title} items={block.items} />;
    case 'askTeacher':
      return (
        <Tip tone="teacher" title="下次上课可以问老师">
          <ul>
            {block.items.map((s, i) => (
              <li key={i} dangerouslySetInnerHTML={mdInline(s)} />
            ))}
          </ul>
        </Tip>
      );
  }
}

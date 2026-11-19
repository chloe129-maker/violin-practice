import { useEffect } from 'react';
import { findLesson } from '../../lessons';
import { progressStore, setDone, visitLesson } from '../../state/progress';
import { useStore } from '../../state/store';
import { href } from '../../router';
import { IconBack, IconCheck } from '../../ui/icons';
import { BlockView } from './blocks';
import { QuickTools } from './QuickTools';

export function LessonPage({ id }: { id: string }) {
  const found = findLesson(id);
  const p = useStore(progressStore);

  useEffect(() => {
    if (found) visitLesson(id);
    window.scrollTo(0, 0);
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!found) {
    return (
      <div className="page">
        <p>找不到这节课。</p>
        <a href={href({ name: 'learn' })}>回到学习首页</a>
      </div>
    );
  }

  const { lesson, unit, next, prev } = found;
  const done = !!p.done[lesson.id];

  return (
    <div className="page lesson-page">
      <div className="lesson-main">
        <a className="back" href={href({ name: 'learn' })}>
          <IconBack /> 全部课程
        </a>
        <header className="lesson-head">
          <span className="eyebrow">
            单元 {unit.number} · {unit.title}
          </span>
          <h1>{lesson.title}</h1>
          <p className="lesson-goal">
            <b>目标：</b>
            {lesson.goal}
            <span className="muted"> · 约 {lesson.minutes} 分钟</span>
          </p>
        </header>

        <div className="blocks">
          {lesson.blocks.map((b, i) => (
            <BlockView key={`${lesson.id}-${i}`} block={b} lessonId={lesson.id} index={i} />
          ))}
        </div>

        <footer className="lesson-foot">
          <button className={`btn big ${done ? 'done' : 'primary'}`} onClick={() => setDone(lesson.id, !done)}>
            {done ? (
              <>
                <IconCheck /> 已完成（点一下取消）
              </>
            ) : (
              '这节课我练好了'
            )}
          </button>
          <nav className="lesson-nav">
            {prev ? <a href={href({ name: 'lesson', id: prev.lesson.id })}>← {prev.lesson.title}</a> : <span />}
            {next && <a href={href({ name: 'lesson', id: next.lesson.id })}>{next.lesson.title} →</a>}
          </nav>
          <p className="muted small">练好的标准：自检清单大部分能做到。不用追求完美，下节课让老师看一看。</p>
        </footer>
      </div>
      <aside className="lesson-aside">
        <QuickTools />
      </aside>
    </div>
  );
}

import { useRef, useState } from 'react';
import { UNITS, ALL_LESSONS, nextLesson } from '../../lessons';
import { exportBackup, importBackup, progressStore, setManyDone } from '../../state/progress';
import { useStore } from '../../state/store';
import { href } from '../../router';
import { Tip } from '../../ui/controls';
import { IconCheck } from '../../ui/icons';
import { DroneButton } from './blocks';

export function LearnHome() {
  const p = useStore(progressStore);
  const next = nextLesson(p.done);
  const doneCount = ALL_LESSONS.filter((x) => p.done[x.lesson.id]).length;
  const lastDone = [...ALL_LESSONS].reverse().find((x) => p.done[x.lesson.id]);
  const fileRef = useRef<HTMLInputElement>(null);
  const [importMsg, setImportMsg] = useState<string | null>(null);

  return (
    <div className="page learn-home">
      <header className="page-head">
        <h1>学习</h1>
        <p className="page-sub">
          一步一步来。已完成 {doneCount} / {ALL_LESSONS.length} 节课。
        </p>
      </header>

      {doneCount === 0 && (
        <Tip tone="info" title="欢迎！">
          如果老师已经教过前面的内容，可以在单元卡片上点「这个单元我学过了」直接跳过。app 只是你在家的帮手，<b>和老师说的不一样时，听老师的</b>。
        </Tip>
      )}

      {next ? (
        <a className="card continue-card" href={href({ name: 'lesson', id: next.lesson.id })}>
          <span className="eyebrow">
            继续学习 · 单元 {next.unit.number} {next.unit.title}
          </span>
          <span className="continue-title">{next.lesson.title}</span>
          <span className="muted">{next.lesson.goal}</span>
          <span className="btn primary">开始这节课 · 约 {next.lesson.minutes} 分钟</span>
        </a>
      ) : (
        <Tip tone="good" title="全部完成！">
          空弦阶段的课都学完了。学到按指以后，告诉 Claude 你在教材的哪里，就会加上新的单元。
        </Tip>
      )}

      <section className="card routine">
        <h2>今天练什么（约 25 分钟）</h2>
        <ol>
          <li>
            <b>调音</b>（2 分钟）：<a href={href({ name: 'tuner' })}>打开调音器</a>，用微调器把四根弦调准。
          </li>
          <li>
            <b>姿势检查</b>（2 分钟）：对着镜子架琴、持弓，放松肩膀。
          </li>
          <li>
            <b>长弓配持续音</b>（5 分钟）：D 弦和 A 弦，每弓 4 拍。
            <div className="inline-tools">
              <DroneButton midi={62} label="D 持续音" />
              <DroneButton midi={69} label="A 持续音" />
            </div>
          </li>
          <li>
            <b>新内容</b>（10 分钟）：{next ? <a href={href({ name: 'lesson', id: next.lesson.id })}>{next.lesson.title}</a> : '复习你最喜欢的练习曲'}
          </li>
          <li>
            <b>复习</b>（5 分钟）：
            {lastDone ? <a href={href({ name: 'lesson', id: lastDone.lesson.id })}>{lastDone.lesson.title}</a> : '上一节课的内容'}
            ，或者跟着伴奏拉一首学过的练习曲。
          </li>
        </ol>
        <p className="muted small">一次 20–30 分钟就很好。每天练一点，比周末一次练很久有效。手腕、肩膀或脖子酸了就停下来休息。</p>
      </section>

      <h2 className="section-title">学习路径</h2>
      <div className="units">
        {UNITS.map((u) => {
          const total = u.lessons.length;
          const done = u.lessons.filter((l) => p.done[l.id]).length;
          return (
            <section key={u.id} className={`card unit ${done === total ? 'complete' : ''}`}>
              <header className="unit-head">
                <span className="unit-num">{u.number}</span>
                <div>
                  <h3>{u.title}</h3>
                  <p className="muted small">{u.summary}</p>
                </div>
                <span className="unit-count">
                  {done}/{total}
                </span>
              </header>
              <ul className="lesson-list">
                {u.lessons.map((l) => {
                  const isDone = !!p.done[l.id];
                  const isNext = next?.lesson.id === l.id;
                  return (
                    <li key={l.id}>
                      <a href={href({ name: 'lesson', id: l.id })} className={`lesson-link ${isDone ? 'done' : ''} ${isNext ? 'next' : ''}`}>
                        <span className="status">{isDone ? <IconCheck /> : isNext ? '●' : ''}</span>
                        <span className="lesson-link-title">{l.title}</span>
                        <span className="muted small">{l.minutes} 分钟</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
              {done < total && (
                <button className="link small" onClick={() => setManyDone(u.lessons.map((l) => l.id))}>
                  这个单元我学过了
                </button>
              )}
            </section>
          );
        })}
      </div>

      <section className="card">
        <h2>我的进度</h2>
        <p className="muted">
          进度保存在这台设备上。想在 iPad 和 Mac 之间同步：在一台上「导出」，把文件传到另一台（比如用 AirDrop），再「导入」。也可以把导出的文件发给 Claude，让它帮你调整练习计划。
        </p>
        <div className="row-wrap">
          <button className="btn" onClick={exportBackup}>
            导出进度
          </button>
          <button className="btn" onClick={() => fileRef.current?.click()}>
            导入进度
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={async (e) => {
              const f = e.target.files?.[0];
              e.target.value = '';
              if (!f) return;
              if (!window.confirm('导入会覆盖这台设备上现在的进度和设置，继续吗？')) return;
              try {
                setImportMsg(await importBackup(f));
              } catch (err) {
                setImportMsg((err as Error).message);
              }
            }}
          />
        </div>
        {importMsg && <p className="muted">{importMsg}</p>}
      </section>
    </div>
  );
}

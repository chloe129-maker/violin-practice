import { abc, N, STAGE_2, type Unit } from '../types';
import { checkPitch, playAlong } from './common';

export const u12: Unit = {
  id: 'u12',
  number: 12,
  stage: STAGE_2,
  newNotes: [N.Fs5, N.Gs5, N.A5],
  title: 'E 弦上的手指',
  summary: 'E 弦上的 F♯、G♯、A，A 大调音阶，用新调拉小星星。',
  lessons: [
    {
      id: 'u12-l1',
      title: 'E 弦上的 1、2、3 指',
      goal: '在最细的 E 弦上按出 F♯、G♯、A。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: `E 弦上：第一指 **F♯**，第二指 **G♯**（高二指），第三指 **A**。

E 弦又细又高，声音容易尖。弓的**重量轻一点**，弓要走直。左手手肘往左（往身体这边）收，手指才能落到 E 弦上，同时别碰到 A 弦。

读谱：F♯ 在**第五线**上，G♯ 在第五线**上方**，A 在**上加一线**上。`,
        },
        { type: 'fingers', strings: ['A', 'E'] },
        {
          type: 'score',
          title: 'E 弦上的四个音',
          abc: abc(`
"E"!0!e !1!^f !2!^g "A"!3!a | "A"a4 | "A"a "E"^g ^f e | "A"e4 |
"D"^f a ^f a | "E"^g4 | "A"a "E"^g ^f ^g | "A"a4 |]`),
          bpm: 60,
        },
        { type: 'steps', title: '检查音准', items: checkPitch },
        { type: 'pitchCheck', notes: ['E-1', 'E-2H', 'E-3'] },
        {
          type: 'tip',
          tone: 'good',
          md: '第三指 A 和空 A 弦差一个八度，用它来检查。',
        },
        { type: 'checklist', items: ['F♯、G♯、A 用调音器检查都准', 'E 弦声音不尖、不刺耳', '按 E 弦时手指没有碰到 A 弦'] },
      ],
    },
    {
      id: 'u12-l2',
      title: 'A 大调音阶',
      goal: '看懂三个升号的调号，拉准 A 大调音阶。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: '**A 大调**有三个升号：F♯、C♯、G♯。音阶从空 A 弦开始：A 弦 0 1 2 3，接着 E 弦 0 1 2 3：A B C♯ D E F♯ G♯ A。',
        },
        { type: 'fingers', strings: ['A', 'E'], caption: 'A 大调音阶：A 弦 0、1、2、3，E 弦 0、1、2、3' },
        {
          type: 'score',
          title: 'A 大调音阶',
          abc: abc(`"A"!0!A !1!B !2!c "D"!3!d | "A"!0!e !1!f "E"!2!g "A"!3!a | "A"a "E"g f e | "D"d "A"c "E"B "A"A |]\nw: A B C♯ D E F♯ G♯ A A G♯ F♯ E D C♯ B A`, '4/4', 'A'),
          bpm: 60,
        },
        { type: 'drone', midi: N.A4, label: '开 A 持续音，配着拉音阶' },
        { type: 'pitchDrill', drill: 'a-major' },
        { type: 'checklist', items: ['我知道三个 ♯ 的调号是 A 大调', 'A 大调音阶上行、下行都准', 'G♯ 没有偏低'] },
      ],
    },
    {
      id: 'u12-l3',
      title: '换个调拉小星星',
      goal: '同一首歌换到 A 大调，用 A 弦和 E 弦来拉。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: '同一首歌，换一个调，就要用不同的弦和手指来拉，声音也更明亮。这叫**移调**。比一比：D 大调的小星星用 D、A 弦，A 大调的小星星用 A、E 弦。',
        },
        {
          type: 'score',
          title: '小星星（A 大调）',
          abc: abc(
            `
"A"A A e e | "D"f f "A"e2 | "D"d d "A"c c | "E"B B "A"A2 |
"A"e e "D"d d | "A"c c "E"B2 | "A"e e "D"d d | "A"c c "E"B2 |
"A"A A e e | "D"f f "A"e2 | "D"d d "A"c c | "E"B B "A"A2 |]`,
            '4/4',
            'A',
          ),
          bpm: 84,
        },
        { type: 'steps', items: playAlong },
        { type: 'checklist', items: ['E 弦上的 F♯ 准', '从 E 弦回到 A 弦时换弦干净', '能跟着伴奏拉完'] },
      ],
    },
  ],
};

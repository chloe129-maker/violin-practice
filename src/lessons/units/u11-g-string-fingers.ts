import { abc, N, STAGE_2, type Unit } from '../types';
import { checkPitch, playAlong } from './common';

export const u11: Unit = {
  id: 'u11',
  number: 11,
  stage: STAGE_2,
  newNotes: [N.A3, N.B3, N.C4],
  title: 'G 弦上的手指',
  summary: 'G 弦上的 A、B、C，G 大调音阶，两只老虎、欢乐颂、奇异恩典。',
  lessons: [
    {
      id: 'u11-l1',
      title: 'G 弦上的 1、2、3 指',
      goal: '在最粗的 G 弦上按出 A、B、C。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: `G 弦上：第一指 **A**，第二指 **B**，第三指 **C**。手型还是一样，二指靠近三指。

G 弦最粗，手指要**按到底**，左手手肘再往右（往琴的下面）多转一点，手指才能够到。

读谱：G 弦的音都在五线谱下面的**加线**附近。C 在**下加一线**上，B 挂在下加一线下面，A 在**下加二线**上。`,
        },
        { type: 'fingers', strings: ['G', 'D'] },
        {
          type: 'score',
          title: 'G 弦上的四个音',
          abc: abc(`
"G"!0!G, !1!A, !2!B, !3!C | "C"C4 | "G"C B, A, G, | "G"G,4 |
"G"G, A, B, G, | "D"A,2 D2 | "G"B, A, G, B, | "G"G,4 |]`),
          bpm: 60,
        },
        { type: 'steps', title: '检查音准', items: checkPitch },
        { type: 'pitchCheck', notes: ['G-1', 'G-2H', 'G-3'] },
        {
          type: 'tip',
          tone: 'good',
          md: '第一指 A 和空 A 弦差一个八度：按一指拉 A，再拉空 A 弦，听是否「和」在一起。',
        },
        { type: 'checklist', items: ['A、B、C 用调音器检查都准', 'G 弦声音饱满、不发虚', '拉 G 弦时手臂抬到了 G 弦的高度'] },
      ],
    },
    {
      id: 'u11-l2',
      title: 'G 大调音阶（低八度）',
      goal: '看懂一个升号的调号，拉准 G 大调音阶。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: '**G 大调**只有一个升号：**F♯**。调号里只写一个 ♯（在第五线上）。音阶从空 G 弦开始：G 弦 0 1 2 3，接着 D 弦 0 1 2 3：G A B C D E F♯ G。',
        },
        { type: 'fingers', strings: ['G', 'D'], caption: 'G 大调音阶：G 弦 0、1、2、3，D 弦 0、1、2、3' },
        {
          type: 'score',
          title: 'G 大调音阶',
          abc: abc(`"G"!0!G, !1!A, !2!B, !3!C | "D"!0!D !1!E !2!F "G"!3!G | "G"G "D"F E D | "C"C B, A, "G"G, |]\nw: G A B C D E F♯ G G F♯ E D C B A G`, '4/4', 'G'),
          bpm: 60,
        },
        { type: 'drone', midi: N.G3, label: '开 G 持续音，配着拉音阶' },
        { type: 'pitchDrill', drill: 'g-major-low' },
        { type: 'checklist', items: ['我知道一个 ♯ 的调号是 G 大调', 'G 大调音阶上行、下行都准', '从 G 弦换到 D 弦时，弓的高度换得干净'] },
      ],
    },
    {
      id: 'u11-l3',
      title: '两只老虎',
      goal: '拉一首用到 G 弦第一指的乐曲。',
      minutes: 15,
      blocks: [
        {
          type: 'score',
          title: '两只老虎（法国民歌《雅克兄弟》）',
          abc: abc(
            `
"D"D E F D | "D"D E F D | "D"F G A2 | "D"F G A2 |
"D"A/B/A/G/ F D | "D"A/B/A/G/ F D | "D"D "A"A, "D"D2 | "D"D "A"A, "D"D2 |]`,
            '4/4',
            'D',
          ),
          bpm: 100,
          note: '最后两小节的低音 A 在 G 弦上，用第一指。',
        },
        { type: 'steps', items: playAlong },
        { type: 'checklist', items: ['第 5、6 小节的八分音符清楚整齐', 'D 弦和 G 弦之间换弦干净', '能跟伴奏拉完'] },
      ],
    },
    {
      id: 'u11-l4',
      title: '欢乐颂（完整版）',
      goal: '拉完整的「欢乐颂」，包括中间的附点和八分音符。',
      minutes: 20,
      blocks: [
        {
          type: 'score',
          title: '欢乐颂（贝多芬《第九交响曲》）',
          abc: abc(
            `
"D"F F G A | "A"A G F E | "D"D D E F | "A"F3/2 E/ E2 |
"D"F F G A | "A"A G F E | "D"D D E F | "A"E3/2 D/ "D"D2 |
"A"E E "D"F D | "A"E F/G/ "D"F D | "A"E F/G/ "D"F "A"E | "D"D "A"E A,2 |
"D"F F G A | "A"A G F E | "D"D D E F | "A"E3/2 D/ "D"D2 |]`,
            '4/4',
            'D',
          ),
          bpm: 96,
          note: '第 10、11 小节的 F♯ G 是八分音符；第 12 小节结尾的低音 A 在 G 弦上。',
        },
        { type: 'steps', items: playAlong },
        { type: 'checklist', items: ['附点节奏（第 4、8、16 小节）拉对了', '中间段的八分音符清楚', '能跟伴奏拉完全曲'] },
      ],
    },
    {
      id: 'u11-l5',
      title: '奇异恩典',
      goal: '拉一首 3/4 拍、有弱起和连音线的乐曲。',
      minutes: 20,
      blocks: [
        {
          type: 'text',
          md: '这首歌从一个不完整的小节开始，叫**弱起**：第一个音在第 3 拍上，然后才进入第一个完整的小节。最后一小节会把开头缺的拍子补上。',
        },
        {
          type: 'score',
          title: '奇异恩典（美国传统圣歌）',
          abc: abc(
            `
D | "G"G2 B/G/ | "G"B2 A | "C"G2 E | "G"D2 D | "G"G2 B/G/ | "G"B2 A/B/ | "D"d3- | "G"d2 B |
"G"d2 B/G/ | "G"B2 A | "C"G2 E | "G"D2 D | "G"G2 B/G/ | "D"B2 A | "G"G3- | "G"G2 |]`,
            '3/4',
            'G',
          ),
          bpm: 80,
          note: '第 7–8 小节和最后两小节有连音线：长音一直拉着，不要重新拉。',
        },
        { type: 'steps', items: playAlong },
        { type: 'checklist', items: ['弱起：第一个音在第 3 拍进来', '连音线的长音没有断', '三拍子的感觉：强、弱、弱'] },
      ],
    },
  ],
};

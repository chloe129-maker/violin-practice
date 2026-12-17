import { abc, N, STAGE_2, type Unit } from '../types';
import { checkPitch, playAlong } from './common';

export const u9: Unit = {
  id: 'u9',
  number: 9,
  stage: STAGE_2,
  newNotes: [N.B4, N.Cs5, N.D5],
  title: 'A 弦上的手指与 D 大调',
  summary: 'A 弦上的 B、C♯、D，调号，D 大调音阶，第一批完整的乐曲。',
  lessons: [
    {
      id: 'u9-l1',
      title: 'A 弦上的 1、2、3 指',
      goal: '用和 D 弦一样的手型，在 A 弦上按出 B、C♯、D。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: '把 D 弦上的手型原样搬到 A 弦：第一指 **B**（第三线），第二指 **C♯**（第三间），第三指 **D**（第四线）。二指同样是**高二指**，紧挨着三指。\n\n换到 A 弦时，左手手肘稍微往左边（往你身体这边）收一点，手指才能落到 A 弦上。',
        },
        { type: 'fingers', strings: ['D', 'A'] },
        {
          type: 'score',
          title: 'A 弦上的四个音',
          abc: abc(`
"A"!0!A !1!B !2!^c "D"!3!d | "D"d4 | "D"d "A"^c B A | "A"A4 |
"A"A B ^c "D"d | "D"d "A"^c B A | "A"B ^c B A | "D"d4 |]`),
          bpm: 60,
        },
        { type: 'steps', title: '检查音准', items: checkPitch },
        { type: 'pitchCheck', notes: ['A-1', 'A-2H', 'A-3'] },
        {
          type: 'tip',
          tone: 'good',
          md: '第三指 D 和空 D 弦差一个八度：按三指拉 D，再拉空 D 弦，听两个音是不是很「和」。',
        },
        { type: 'checklist', items: ['B、C♯、D 用调音器检查都准', '换到 A 弦时左手手型不变', 'C♯ 没有按低（二指要靠近三指）'] },
      ],
    },
    {
      id: 'u9-l2',
      title: '调号与 D 大调音阶',
      goal: '看懂两个升号的调号，拉准 D 大调音阶。',
      minutes: 20,
      blocks: [
        {
          type: 'text',
          md: `D 弦和 A 弦上的 0、1、2、3 指连起来，正好是 **D 大调音阶**：D E F♯ G A B C♯ D。

在 D 大调里，F 和 C 永远是升的。所以乐谱就在开头的谱号后面写上两个 ♯，叫**调号**。有了调号，后面所有的 F 和 C 都自动是 F♯ 和 C♯，不用一个个再标。从现在开始，你看到的谱子大多都有调号。`,
        },
        { type: 'fingers', strings: ['D', 'A'], caption: 'D 大调音阶：D 弦 0、1、2、3，A 弦 0、1、2、3' },
        {
          type: 'score',
          title: 'D 大调音阶',
          abc: abc(`"D"!0!D !1!E !2!F !3!G | "A"!0!A !1!B !2!c "D"!3!d | "D"d "A"c B A | "A"G F E "D"D |]\nw: D E F♯ G A B C♯ D D C♯ B A G F♯ E D`, '4/4', 'D'),
          bpm: 60,
        },
        {
          type: 'score',
          title: '长弓音阶（每个音 2 拍）',
          abc: abc(`D2 E2 | F2 G2 | A2 B2 | c2 d2 | d2 c2 | B2 A2 | G2 F2 | E2 D2 |]`, '4/4', 'D'),
          bpm: 66,
        },
        { type: 'drone', midi: N.D4, label: '开 D 持续音，配着拉音阶' },
        {
          type: 'steps',
          items: [
            '开 D 持续音，慢慢拉「长弓音阶」，每个音都和持续音比一比。',
            '特别注意 F♯ 和 C♯：很多人会按低，要靠近三指。',
            '能拉准以后，再拉上面一行四分音符的音阶，上行下行连起来。',
          ],
        },
        { type: 'pitchDrill', drill: 'd-major' },
        { type: 'checklist', items: ['我知道两个 ♯ 的调号表示 F♯ 和 C♯', 'D 大调音阶上行、下行都能拉准', 'F♯ 和 C♯ 没有偏低'] },
      ],
    },
    {
      id: 'u9-l3',
      title: '小星星',
      goal: '用 D 大调拉一首完整的「小星星」。',
      minutes: 15,
      blocks: [
        {
          type: 'score',
          title: '小星星（法国民歌）',
          abc: abc(
            `
"D"D D A A | "G"B B "D"A2 | "G"G G "D"F F | "A"E E "D"D2 |
"D"A A "G"G G | "D"F F "A"E2 | "D"A A "G"G G | "D"F F "A"E2 |
"D"D D A A | "G"B B "D"A2 | "G"G G "D"F F | "A"E E "D"D2 |]`,
            '4/4',
            'D',
          ),
          bpm: 84,
          note: '两个 A 音之后要换到 A 弦的第一指拉 B；下来的时候 G、F♯、E 回到 D 弦。',
        },
        { type: 'steps', items: playAlong },
        { type: 'checklist', items: ['A→B 换弦干净', 'G、F♯、E 下行时音准', '能关掉示范旋律跟伴奏拉完'] },
      ],
    },
    {
      id: 'u9-l4',
      title: '轻轻划',
      goal: '拉一首用到 D 弦和 A 弦所有手指的乐曲。',
      minutes: 15,
      blocks: [
        {
          type: 'score',
          title: '轻轻划（德国民歌 Lightly Row）',
          abc: abc(
            `
"D"A F F2 | "A7"G E E2 | "D"D E F G | "D"A A A2 |
"D"A F F2 | "A7"G E E2 | "D"D F A A | "D"D4 |
"A"E E E E | "A7"E F G2 | "D"F F F F | "D"F G A2 |
"D"A F F2 | "A7"G E E2 | "D"D F A A | "D"D4 |]`,
            '4/4',
            'D',
          ),
          bpm: 92,
        },
        { type: 'steps', items: playAlong },
        { type: 'checklist', items: ['二分音符拉满 2 拍', '第 9–12 小节（E 和 F♯ 一直重复）音准稳定', '能跟伴奏拉完全曲'] },
      ],
    },
  ],
};

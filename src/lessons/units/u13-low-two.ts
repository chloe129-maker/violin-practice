import { abc, N, STAGE_3, type Unit } from '../types';
import { checkPitch, playAlong } from './common';

export const u13: Unit = {
  id: 'u13',
  number: 13,
  stage: STAGE_3,
  newNotes: [N.C5, N.G5, N.F4],
  title: '低二指：G 大调与 C 大调',
  summary: '二指的第二个位置：还原 C、还原 G、还原 F。G 大调（高八度）、C 大调，生日快乐。',
  lessons: [
    {
      id: 'u13-l1',
      title: '什么是低二指',
      goal: '分清高二指和低二指，按准 A 弦上的还原 C。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: `到目前为止，二指都是**高二指**（靠近三指）。把二指往回放，**紧挨着一指**，音就低了半音，这叫**低二指**。

- A 弦低二指 = **C**（不是 C♯）
- E 弦低二指 = **G**（不是 G♯）
- D 弦低二指 = **F**（不是 F♯）

谱上的 **♮** 叫**还原记号**，表示取消前面的升号或调号里的升号。比如在 D 大调里看到 ♮C，就要用低二指。`,
        },
        { type: 'fingers', strings: ['D', 'A', 'E'], pattern: 'both', caption: '橙色是高二指，蓝色是低二指。两个位置只差半音。' },
        {
          type: 'score',
          title: '高二指 ↔ 低二指（A 弦）',
          abc: abc(`"A"A B c B | "Am"A B =c B | "A"A B c2 | "Am"A B =c2 |]\nw: A B C♯ B A B C B A B C♯ A B C`, '4/4', 'D'),
          bpm: 60,
          note: '调号里 C 是升的；看到 ♮ 时用低二指。每个新小节，还原记号就失效了。',
        },
        {
          type: 'score',
          title: '高二指 ↔ 低二指（E 弦）',
          abc: abc(`"E"e ^f ^g ^f | "Em"e ^f =g ^f | "E"e ^f ^g2 | "Em"e ^f =g2 |]`),
          bpm: 60,
        },
        { type: 'steps', title: '检查音准', items: checkPitch },
        { type: 'pitchCheck', notes: ['A-2H', 'A-2L', 'E-2H', 'E-2L'] },
        { type: 'pitchDrill', drill: 'high-low-2' },
        { type: 'checklist', items: ['我能说出高二指和低二指的区别', '低二指紧挨着一指', '看到 ♮ 知道要用低二指'] },
      ],
    },
    {
      id: 'u13-l2',
      title: 'G 大调音阶（高八度）',
      goal: '在 D、A、E 弦上拉 G 大调音阶，用上两个低二指。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: 'G 大调只有 F♯ 一个升号，所以 A 弦上的 **C** 和 E 弦上的 **G** 都是**低二指**。音阶从 D 弦三指 G 开始：G（D 弦 3）A（空弦）B C D（A 弦 1、低 2、3）E（空弦）F♯ G（E 弦 1、低 2）。',
        },
        { type: 'fingers', strings: ['A', 'E'], pattern: 'low2', caption: 'A 弦和 E 弦的低二指：一指和二指靠紧' },
        {
          type: 'score',
          title: 'G 大调音阶（高八度）',
          abc: abc(`"G"!3!G !0!A !1!B !2!c | "G"!3!d !0!e "D"!1!f "G"!2!g | "G"g "D"f e d | "C"c "G"B "D"A "G"G |]\nw: G A B C D E F♯ G G F♯ E D C B A G`, '4/4', 'G'),
          bpm: 60,
        },
        { type: 'drone', midi: N.G4, label: '开 G 持续音' },
        { type: 'pitchDrill', drill: 'g-major-high' },
        { type: 'checklist', items: ['C 和 G 用的是低二指', 'F♯ 用的是 E 弦一指', '整个音阶都准'] },
      ],
    },
    {
      id: 'u13-l3',
      title: 'C 大调：没有升降号',
      goal: '拉 C 大调音阶和 C 大调的小星星，用上 D 弦的低二指 F。',
      minutes: 20,
      blocks: [
        {
          type: 'text',
          md: '**C 大调**没有任何升号或降号。音阶从 G 弦三指 **C** 开始：C（G 弦 3）D E F G（D 弦 0、1、低 2、3）A B C（A 弦 0、1、低 2）。这里 D 弦和 A 弦都是**低二指**。',
        },
        { type: 'fingers', strings: ['D', 'A'], pattern: 'low2', caption: 'C 大调：D 弦和 A 弦都用低二指' },
        {
          type: 'score',
          title: 'C 大调音阶',
          abc: abc(`"C"!3!C !0!D !1!E !2!F | "C"!3!G !0!A !1!B !2!c | "C"c "G"B "F"A "C"G | "G7"F E D "C"C |]\nw: C D E F G A B C C B A G F E D C`),
          bpm: 60,
        },
        { type: 'pitchCheck', notes: ['D-2L', 'A-2L'] },
        { type: 'pitchDrill', drill: 'c-major' },
        {
          type: 'score',
          title: '小星星（C 大调）',
          abc: abc(`
"C"C C G G | "F"A A "C"G2 | "F"F F "C"E E | "G"D D "C"C2 |
"C"G G "F"F F | "C"E E "G"D2 | "C"G G "F"F F | "C"E E "G"D2 |
"C"C C G G | "F"A A "C"G2 | "F"F F "C"E E | "G"D D "C"C2 |]`),
          bpm: 84,
          note: '和 D 大调、A 大调的小星星比一比：同一首歌，第三种指法。',
        },
        { type: 'steps', items: playAlong },
        { type: 'checklist', items: ['F 和 C 都是低二指', '开头的 C 在 G 弦三指', '能跟伴奏拉完 C 大调小星星'] },
      ],
    },
    {
      id: 'u13-l4',
      title: '生日快乐',
      goal: '拉一首 3/4 拍、有弱起、要用低二指的歌。',
      minutes: 15,
      blocks: [
        {
          type: 'score',
          title: '生日快乐（G 大调）',
          abc: abc(
            `
D/D/ | "G"E D G | "D"F2 D/D/ | "D"E D A | "G"G2 D/D/ |
"G"d B G | "C"F E c/c/ | "G"B G "D"A | "G"G2 |]`,
            '3/4',
            'G',
          ),
          bpm: 100,
          note: '第 6 小节最后的两个 C 是 A 弦低二指。第 5 小节的高音 D 是 A 弦三指。',
        },
        { type: 'steps', items: [...playAlong, '学会了就拉给家人朋友过生日吧！'] },
        { type: 'checklist', items: ['弱起的两个八分音符轻一点', 'C 用的是低二指', '能跟伴奏拉完'] },
      ],
    },
  ],
};

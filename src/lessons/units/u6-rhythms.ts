import { abc, STAGE_1, type Unit } from '../types';

const playAlong = [
  '先听一遍示范，眼睛跟着高亮的音符。',
  '打开示范旋律，跟着一起拉。',
  '关掉「示范旋律」，只留钢琴伴奏，自己拉。这就是你第一次给自己伴奏！',
  '速度先放慢（拖动速度滑块），能连续拉对三遍，再慢慢调回原速。',
];

export const u6: Unit = {
  id: 'u6',
  number: 6,
  stage: STAGE_1,
  newNotes: [],
  title: '空弦节奏练习（跟伴奏）',
  summary: '用 D、A 空弦拉各种节奏，配上钢琴伴奏。',
  lessons: [
    {
      id: 'u6-l1',
      title: '小火车出发',
      goal: '用四分音符在 D 弦和 A 弦上拉得又稳又齐。',
      minutes: 15,
      blocks: [
        {
          type: 'score',
          title: '小火车出发',
          abc: abc(`
"D"D D D D | "D"D D D D | "A"A A A A | "A"A A A A |
"D"D D D D | "A"A A A A | "D"D D "A"A A | "D"D D D2 |
"A"A A A A | "D"D D D D | "A"A A A A | "D"D D D D |
"D"D D "A"A A | "D"D D "A"A A | "D"D D "A"A A | "D"D4 |]`),
          bpm: 80,
          note: '全部用中弓。第一个音下弓，然后上下交替。',
        },
        { type: 'steps', items: playAlong },
        {
          type: 'checklist',
          items: ['每个四分音符一样长', '从 D 弦换到 A 弦时没有碰到别的弦', '关掉示范，能跟着伴奏从头拉到尾'],
        },
      ],
    },
    {
      id: 'u6-l2',
      title: '走走停停',
      goal: '拉准二分音符和休止符的长度。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: '遇到休止符时，弓**停在弦上不要离开**，手臂准备好下一弓，心里继续数拍子（老师有不同要求时听老师的）。二分音符要拉满 2 拍，用的弓长一些。',
        },
        {
          type: 'score',
          title: '走走停停',
          abc: abc(`
"D"D2 D2 | "D"D D z2 | "A"A2 A2 | "A"A A z2 |
"D"D D D D | "A"A2 A2 | "D"D D "A"A A | "D"D2 z2 |
"A"A2 z2 | "D"D2 z2 | "A"A A A A | "D"D D D2 |
"A"A2 A2 | "D"D2 D2 | "A"A A z A | "D"D4 |]`),
          bpm: 72,
        },
        { type: 'steps', items: playAlong },
        {
          type: 'checklist',
          items: ['二分音符拉满 2 拍', '休止时弓停在弦上，心里还在数', '休止后能准时进来'],
        },
      ],
    },
    {
      id: 'u6-l3',
      title: '双弦进行曲',
      goal: '在 D 弦和 A 弦之间来回换，节奏不乱。',
      minutes: 15,
      blocks: [
        {
          type: 'score',
          title: '双弦进行曲',
          abc: abc(`
"D"D D A A | "G"D D D2 | "D"A A D D | "A"A4 |
"D"D D A A | "G"D D D2 | "A"A A A A | "D"D4 |
"Bm"D2 D2 | "G"D2 D2 | "D"A2 A2 | "A"A2 A2 |
"D"D D A A | "G"D D D2 | "A"A A "A7"A A | "D"D2 z2 |]`),
          bpm: 88,
          note: '伴奏的和弦多了一些变化，听听同一个空弦音在不同和弦下颜色有什么不同。',
        },
        { type: 'steps', items: playAlong },
        {
          type: 'checklist',
          items: ['换弦时只动手臂高度，动作小', '跟着伴奏不抢拍', '能完整拉一遍不停下来'],
        },
      ],
    },
    {
      id: 'u6-l4',
      title: '小圆舞曲（3/4 拍）',
      goal: '感受三拍子的律动，拉准附点二分音符。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: '圆舞曲是三拍子：**强**、弱、弱。每小节的第一拍可以拉得稍微饱满一点。**附点二分音符**是 3 拍，要用比较长的弓。',
        },
        {
          type: 'score',
          title: '小圆舞曲',
          abc: abc(
            `
"D"D2 D | "D"A2 A | "A"A2 A | "D"D3 |
"D"D D D | "A"A A A | "D"A2 D | "D"D3 |]`,
            '3/4',
          ),
          bpm: 96,
        },
        { type: 'steps', items: playAlong },
        {
          type: 'checklist',
          items: ['我能感觉到「强、弱、弱」', '附点二分音符拉满 3 拍', '能跟着伴奏拉完'],
        },
      ],
    },
  ],
};

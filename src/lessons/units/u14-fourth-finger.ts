import { abc, N, STAGE_3, type Unit } from '../types';

export const u14: Unit = {
  id: 'u14',
  number: 14,
  stage: STAGE_3,
  newNotes: [N.B5],
  title: '第四指',
  summary: '用小指按出和下一根空弦一样的音，以及 E 弦上的 B。',
  lessons: [
    {
      id: 'u14-l1',
      title: '小指来了：第四指',
      goal: '把小指放到三指前面一个全音的位置，和下一根空弦同音。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: `小指就是**第四指**，按在三指前面**一个全音**的位置（离三指大约一指宽）。

- G 弦四指 = **D**（和空 D 弦同音）
- D 弦四指 = **A**（和空 A 弦同音）
- A 弦四指 = **E**（和空 E 弦同音）
- E 弦四指 = **B**（新音，在上加一线上方）

为什么要用四指？少换弦、声音更统一，以后学揉弦时也离不开它。小指又短又弱，刚开始容易塌下去，要让它**弯着、指尖立起来**。`,
        },
        { type: 'fingers', strings: ['D', 'A'], fingers: [1, 2, 3, 4] },
        {
          type: 'score',
          title: '四指和空弦比一比',
          abc: abc(
            `
"D"!0!D !1!E !2!F !3!G | "D"!4!A2 !0!A2 | "D"!4!A G F E | "D"D4 |
"A"!0!A !1!B !2!c !3!d | "A"!4!e2 !0!e2 | "A"!4!e d c B | "A"A4 |]`,
            '4/4',
            'D',
          ),
          bpm: 60,
          note: '第 2、6 小节：先用四指拉，再拉空弦。两个声音应该完全一样，不准时会听到「哇哇」的拍音。',
        },
        { type: 'pitchCheck', notes: ['G-4', 'D-4', 'A-4'] },
        {
          type: 'steps',
          items: [
            '先放好一、二、三指，再把四指放下（前面的手指留在弦上，帮小指站稳）。',
            '四指和空弦交替拉，调到两个声音完全一样。',
            '小指累了就休息，不要硬撑。',
          ],
        },
        { type: 'checklist', items: ['四指和空弦同音', '小指是弯的，没有塌', '放四指时手没有整个往前倒'] },
      ],
    },
    {
      id: 'u14-l2',
      title: 'E 弦四指 B 和四指练习曲',
      goal: '在 E 弦上用四指拉 B，在音阶里用四指代替空弦。',
      minutes: 15,
      blocks: [
        {
          type: 'score',
          title: 'E 弦上的 B',
          abc: abc(`"A"!0!e !1!f !2!g !3!a | "E"!4!b4 | "E"b a g f | "A"e4 |]`, '4/4', 'A'),
          bpm: 60,
        },
        {
          type: 'score',
          title: '用四指的 D 大调音阶',
          abc: abc(`"D"!0!D !1!E !2!F !3!G | "A"!4!A !1!B !2!c "D"!3!d | "D"d "A"c B !4!A | "A"G F E "D"D |]`, '4/4', 'D'),
          bpm: 66,
          note: 'A 不再用空弦，而是 D 弦四指。这样整个音阶只在 D 弦和 A 弦之间换一次弦。',
        },
        { type: 'pitchCheck', notes: ['E-4'] },
        { type: 'pitchDrill', drill: 'fourth' },
        {
          type: 'tip',
          tone: 'teacher',
          md: '什么时候用四指、什么时候用空弦，要看谱上的指法和老师的要求。没有标的时候，初学阶段一般用空弦。',
        },
        { type: 'checklist', items: ['E 弦上的 B 准', '音阶里的四指 A 和空 A 弦一样准', '四指之后换到下一根弦很顺'] },
      ],
    },
  ],
};

import { abc, STAGE_3, type Unit } from '../types';

export const u15: Unit = {
  id: 'u15',
  number: 15,
  stage: STAGE_3,
  newNotes: [],
  title: '弓法与表情',
  summary: '强弱、渐强渐弱、顿弓、连三四个音，弓的分配。',
  lessons: [
    {
      id: 'u15-l1',
      title: '强与弱',
      goal: '用弓拉出明显的强、弱和渐强、渐弱。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: `谱上的**力度记号**告诉你拉多大声：

| 记号 | 意思 |
| --- | --- |
| **f**（forte） | 强 |
| **p**（piano） | 弱 |
| **mf** / **mp** | 中强 / 中弱 |
| 开口向右的「<」，或 cresc. | 渐强 |
| 开口向左的「>」，或 dim. | 渐弱 |

**怎么拉强**：弓速快一点，多一点手臂重量，接触点稍微靠近琴码。
**怎么拉弱**：弓速慢一点，轻一点，接触点稍微靠近指板。`,
        },
        {
          type: 'score',
          title: '强弱练习',
          abc: abc(
            `
"D"!f!D2 D2 | "D"!p!D2 D2 | "A"!f!A2 A2 | "A"!p!A2 A2 |
"D"!crescendo(!D E F G | "A"A B c !crescendo)!d | "D"!diminuendo(!d c B A | "A"G F E "D"!diminuendo)!D |]`,
            '4/4',
            'D',
          ),
          bpm: 66,
        },
        { type: 'checklist', items: ['f 和 p 差别很明显', '渐强时声音一点一点变大，不是突然变大', '拉 p 时声音还是清楚的，不发虚'] },
      ],
    },
    {
      id: 'u15-l2',
      title: '顿弓与连三个音',
      goal: '拉出短而清楚的顿弓，在一弓里连三个音。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: '音符上下的**小圆点**叫**顿弓（断奏）**：每个音拉完，弓在弦上**停一下**，声音短而清楚，像说话时一个字一个字地说。',
        },
        {
          type: 'score',
          title: '顿弓',
          abc: abc(`"D".D .D .D .D | "A".A .A .A .A | "D".D .E .F .G | "A"A4 | "A".A .G .F .E | "D".D .F .A .F | "A".E .E .E .E | "D"D4 |]`, '4/4', 'D'),
          bpm: 72,
        },
        {
          type: 'text',
          md: '圆滑线也可以连三个、四个音。弓要分得更均匀：一弓三个音，每个音分到三分之一的弓。',
        },
        {
          type: 'score',
          title: '一弓三个音（3/4 拍）',
          abc: abc(`"D"(D E F) | "G"(G F E) | "D"(D E F) | "D"D3 | "A"(A B c) | "D"(d c B) | "A"(A G F) | "A"E3 | "D"(D F A) | "D"(d A F) | "A"(E G c) | "D"d3 |]`, '3/4', 'D'),
          bpm: 80,
        },
        { type: 'checklist', items: ['顿弓每个音之间有短暂的停顿', '一弓三个音时弓够用，最后一个音没有挤', '连弓里的音一样长'] },
      ],
    },
    {
      id: 'u15-l3',
      title: '弓的分配',
      goal: '长音用长弓、短音用短弓，保持弓速均匀。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: `弓的长度是有限的，要**提前计划**每个音用多少弓。一个简单的办法是**保持弓速不变**：

- 二分音符（2 拍）用**半弓**
- 四分音符（1 拍）用**四分之一弓**

这样连着拉下去，你会发现弓的位置会在弓根和弓尖之间慢慢移动。练习时注意每个音结束时弓在哪里。`,
        },
        {
          type: 'score',
          title: '长短搭配',
          abc: abc(
            `
"D"!downbow!D2 !upbow!F !downbow!A | "A"!upbow!A2 !downbow!c !upbow!e | "D"!downbow!d2 !upbow!A !downbow!F | "D"!upbow!D4 |
"G"!downbow!G2 !upbow!B !downbow!d | "D"!upbow!d2 !downbow!A !upbow!F | "A"!downbow!E2 !upbow!c !downbow!A | "D"!upbow!d4 |]`,
            '4/4',
            'D',
          ),
          bpm: 66,
          note: '每小节第一个音是二分音符：用半弓。后面的四分音符各用四分之一弓。',
        },
        {
          type: 'tip',
          tone: 'teacher',
          md: '对着镜子拉：看每小节结束时弓停在哪里。如果弓越拉越往弓尖（或弓根）跑，说明某些音用的弓太多了。',
        },
        { type: 'checklist', items: ['二分音符用的弓大约是四分音符的两倍', '整段拉完弓没有用完', '声音大小一直均匀'] },
      ],
    },
  ],
};

import { abc, STAGE_2, type Unit } from '../types';
import { playAlong } from './common';

export const u10: Unit = {
  id: 'u10',
  number: 10,
  stage: STAGE_2,
  newNotes: [],
  title: '八分音符、连弓与附点',
  summary: '新的节奏：八分音符、附点四分音符；新的弓法：连弓（圆滑线）和连音线。',
  lessons: [
    {
      id: 'u10-l1',
      title: '八分音符',
      goal: '数准并拉准八分音符：一拍两个音。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: `**八分音符**是四分音符的一半：一拍里拉两个。单个八分音符带一条小尾巴，两个连在一起时用一条横线（符杠）连起来。

数法：把每一拍分成两半，数「**1 和 2 和 3 和 4 和**」。数字落在拍子上，「和」落在两拍中间。

拉八分音符时用**短一点的弓**（大约中弓的一小段），每个音一弓，下上交替。`,
        },
        {
          type: 'score',
          title: '八分音符练习',
          abc: abc(
            `
"D"D/D/ D/D/ D2 | "A"A/A/ A/A/ A2 | "D"D/E/ F/G/ "A"A2 | "A"A/G/ F/E/ "D"D2 |
"D"D/D/ E/E/ F/F/ G/G/ | "A"A/A/ A/A/ A2 | "A"A/A/ G/G/ F/F/ E/E/ | "D"D4 |]
w: 1 和 2 和 3~4 1 和 2 和 3~4`,
            '4/4',
            'D',
          ),
          bpm: 66,
        },
        {
          type: 'tip',
          tone: 'info',
          md: '在「节拍器」页面把「细分」选成「八分」，每一拍会响两下，正好对上八分音符。',
        },
        { type: 'metronome', bpm: 66, label: '开节拍器 66' },
        { type: 'checklist', items: ['我能数「1 和 2 和」', '八分音符两个一样长', '八分音符用的弓比四分音符短'] },
      ],
    },
    {
      id: 'u10-l2',
      title: '连弓与连音线',
      goal: '在一弓里拉两个不同的音；分清圆滑线和连音线。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: `谱上连接音符的弧线有两种：

- **圆滑线**：连接**不同**的音。这几个音在**同一弓**里拉，中间不换弓，只换手指（或换弦）。这种拉法叫**连弓**。
- **连音线**：连接**相同**的两个音。第二个音不再重新拉，直接把第一个音延长。

连弓时一弓要拉两个音，所以**弓速放慢**，把弓平均分给每个音。`,
        },
        {
          type: 'score',
          title: '连弓练习',
          abc: abc(
            `
"D"(D E) (F G) | "A"(A B) "D"(c d) | "D"(d c) "A"(B A) | "A"(G F) "D"(E D) |
"D"D2- D2 | "A"A2- A2 | "D"(F A) (F A) | "D"D4 |]`,
            '4/4',
            'D',
          ),
          bpm: 66,
          note: '第 5、6 小节是连音线：每小节只拉一个长音（4 拍）。',
        },
        {
          type: 'steps',
          items: [
            '先不连：每个音一弓，确认音准。',
            '再连起来：两个音一弓。换手指时，弓不要停也不要加速。',
            '注意听两个音之间是平滑地过去的，没有「断一下」。',
          ],
        },
        { type: 'checklist', items: ['我能分清圆滑线和连音线', '连弓时两个音一样长', '连弓中间换手指时声音不断'] },
      ],
    },
    {
      id: 'u10-l3',
      title: '附点四分音符：念故乡',
      goal: '拉准「附点四分 + 八分」的节奏。',
      minutes: 20,
      blocks: [
        {
          type: 'text',
          md: '附点让音符**变长一半**：附点四分音符 = 1 拍半。它后面常常跟一个八分音符，两个加起来正好 2 拍。\n\n数法：「**1 — 2 和**」。附点四分音符从「1」一直拉到「2」，后面的八分音符落在「和」上。',
        },
        {
          type: 'score',
          title: '附点节奏练习',
          abc: abc(`"D"D3/2 D/ D2 | "A"A3/2 A/ A2 | "D"D3/2 E/ F3/2 E/ | "D"D4 |]\nw: 1~2 和 3~4 1~2 和 3~4`, '4/4', 'D'),
          bpm: 66,
        },
        {
          type: 'score',
          title: '念故乡（德沃夏克《自新大陆》交响曲第二乐章主题）',
          abc: abc(
            `
"D"F3/2 A/ A2 | "D"F3/2 E/ D2 | "A"E3/2 F/ "D"A3/2 F/ | "A"E4 |
"D"F3/2 A/ A2 | "D"F3/2 E/ D2 | "A"E3/2 F/ E3/2 D/ | "D"D4 |]`,
            '4/4',
            'D',
          ),
          bpm: 56,
          note: '很慢、很宽广的旋律。每个长音拉满，弓速均匀。',
        },
        { type: 'steps', items: playAlong },
        { type: 'checklist', items: ['附点四分音符拉满 1 拍半', '八分音符不抢', '「念故乡」的长音饱满，不会越来越小'] },
      ],
    },
    {
      id: 'u10-l4',
      title: '铃儿响叮当',
      goal: '在一首欢快的曲子里用上八分音符和附点节奏。',
      minutes: 15,
      blocks: [
        {
          type: 'score',
          title: '铃儿响叮当（副歌，美国歌曲）',
          abc: abc(
            `
"D"F F F2 | "D"F F F2 | "D"F A D3/2 E/ | "D"F4 |
"G"G G G3/2 G/ | "D"G F F F/F/ | "E7"F E E F | "A7"E2 A2 |
"D"F F F2 | "D"F F F2 | "D"F A D3/2 E/ | "D"F4 |
"G"G G G G | "D"G F F F/F/ | "A7"A A G E | "D"D4 |]`,
            '4/4',
            'D',
          ),
          bpm: 104,
        },
        { type: 'steps', items: playAlong },
        { type: 'checklist', items: ['「D 附点、E」的节奏对了', '第 6 小节最后两个八分音符清楚', '能跟着伴奏拉完'] },
      ],
    },
  ],
};

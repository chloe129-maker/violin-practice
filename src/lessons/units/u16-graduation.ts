import { abc, N, STAGE_3, type Unit } from '../types';
import { playAlong } from './common';

export const u16: Unit = {
  id: 'u16',
  number: 16,
  stage: STAGE_3,
  newNotes: [],
  title: '第一阶段结业',
  summary: '两个八度的 G 大调音阶、小步舞曲，以及一次自我检查。',
  lessons: [
    {
      id: 'u16-l1',
      title: '两个八度的 G 大调音阶',
      goal: '用上四根弦、所有手指，拉两个八度的音阶。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: '从空 G 弦一直拉到 E 弦的低二指 G，跨四根弦、两个八度。这条音阶把你学过的指法都用上了：G 弦和 D 弦是**高二指**，A 弦和 E 弦是**低二指**。',
        },
        { type: 'fingers', strings: ['G', 'D', 'A', 'E'], pattern: { G: 'high2', D: 'high2', A: 'low2', E: 'low2' }, caption: 'G 大调两个八度：G、D 弦用高二指（橙），A、E 弦用低二指（蓝）' },
        {
          type: 'score',
          title: 'G 大调音阶（两个八度）',
          abc: abc(
            `
"G"G, A, B, C | "G"D E F G | "D"A B c d | "G"e f g2 |
"G"g f e d | "C"c B A G | "D"F E D C | "G"B, A, G,2 |]`,
            '4/4',
            'G',
          ),
          bpm: 66,
        },
        { type: 'drone', midi: N.G3, label: '开 G 持续音' },
        { type: 'checklist', items: ['每根弦上的二指位置都对', '四次换弦都干净', '上行和下行都能拉准'] },
      ],
    },
    {
      id: 'u16-l2',
      title: '小步舞曲（G 大调）',
      goal: '拉一首真正的古典曲目：佩措尔德的小步舞曲（第一段）。',
      minutes: 25,
      blocks: [
        {
          type: 'text',
          md: '这首曲子很长一段时间被认为是巴赫写的，后来学者发现作者是**佩措尔德**（Christian Petzold）。几乎每个学小提琴的人都拉过它。\n\n要点：八分音符用短弓、靠近中弓；第 3、11 小节的高音 F♯ 和 G 在 E 弦上（G 是低二指）；第 1、9 小节的 C 是 A 弦低二指。',
        },
        {
          type: 'score',
          title: '小步舞曲（佩措尔德）',
          abc: abc(
            `
"G"d2 GABc | "G"d2 G2 G2 | "C"e2 cdef | "G"g2 G2 G2 | "Am"c2 dcBA | "G"B2 cBAG | "D"F2 GABG | "D"A6 |
"G"d2 GABc | "G"d2 G2 G2 | "C"e2 cdef | "G"g2 G2 G2 | "Am"c2 dcBA | "G"B2 cBAG | "D7"A2 BAGF | "G"G6 |]`,
            '3/4',
            'G',
            '1/8',
          ),
          bpm: 88,
          note: '先用 60 的速度练熟，再慢慢加到 88。',
        },
        { type: 'steps', items: playAlong },
        { type: 'checklist', items: ['八分音符整齐，不抢不拖', '高音 G（E 弦低二指）准', '三拍子的感觉：第一拍稍重', '能关掉示范跟伴奏拉完'] },
      ],
    },
    {
      id: 'u16-l3',
      title: '结业检查与下一步',
      goal: '检查自己，开一场小小的家庭音乐会。',
      minutes: 20,
      blocks: [
        {
          type: 'text',
          md: '走到这里，你已经学完了入门第一册通常包含的全部内容。下面这些都能做到，就说明基础很扎实。',
        },
        {
          type: 'checklist',
          title: '结业总检查',
          items: [
            '能自己把琴调准',
            '持弓、架琴都放松，拉 20 分钟不酸疼',
            '能读出第一把位所有的音（G 弦的 G 到 E 弦的 B）',
            '会高二指和低二指，知道什么时候用哪个',
            '能拉准 D 大调、G 大调、A 大调、C 大调音阶',
            '会八分音符、附点、连弓、连音线、顿弓',
            '能看懂调号、还原记号、力度记号',
            '能跟伴奏拉完「欢乐颂」「奇异恩典」「小步舞曲」',
          ],
        },
        {
          type: 'steps',
          title: '我的小音乐会',
          items: [
            '从学过的曲子里选三首最喜欢的。',
            '用 iPad 录下来（打开示范旋律关掉，只留伴奏）。',
            '听一遍录音，写下一个做得好的地方和一个想改进的地方。',
            '拉给家人或朋友听，或者带去给老师听。',
          ],
        },
        {
          type: 'tip',
          tone: 'good',
          title: '下一步',
          md: '入门之后通常会学：更多的调和指型（比如低一指、高三指）、十六分音符和三连音、更多弓法，以及揉弦和换把的准备。学到新内容时，告诉 Claude 你在练什么，它可以继续为你加课。',
        },
        { type: 'askTeacher', items: ['我现在最需要加强的是什么？', '我可以开始准备揉弦了吗？'] },
      ],
    },
  ],
};

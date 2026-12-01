import { abc, STAGE_1, type Unit } from '../types';

export const u7: Unit = {
  id: 'u7',
  number: 7,
  stage: STAGE_1,
  newNotes: [],
  title: '换弦',
  summary: '四根弦的弓的高度，在相邻的弦之间换弦，用上全部四根空弦。',
  lessons: [
    {
      id: 'u7-l1',
      title: '四根弦的高度',
      goal: '知道拉每根弦时手臂在什么高度。',
      minutes: 10,
      blocks: [
        { type: 'figure', figure: 'string-levels', caption: '顺着琴弦看过去：弓搭在不同的弦上，角度不一样' },
        {
          type: 'text',
          md: '四根弦在琴码上排成一条弧线。要拉哪根弦，弓就要倾斜到那根弦的「平面」上，主要靠右臂（上臂和手肘）的高低来调整。**拉 G 弦时手臂最高，拉 E 弦时最低。**',
        },
        {
          type: 'steps',
          items: [
            '先不拉。把弓依次放到 G、D、A、E 弦上，每根停 3 秒，感受手臂高度的变化。',
            '再倒过来：E、A、D、G。',
            '然后在每根弦上拉 4 个四分音符（下面的谱）。',
          ],
        },
        {
          type: 'score',
          title: '每根弦拉 4 下',
          abc: abc(`"G"G, G, G, G, | "G"D D D D | "D"A A A A | "A"e e e e | "A"e e e e | "D"A A A A | "G"D D D D | "G"G,4 |]`),
          bpm: 60,
        },
        {
          type: 'checklist',
          items: ['我能把弓稳稳放到每根弦上，只碰那一根', '拉 G 弦时手臂最高，E 弦时最低', '拉 E 弦时声音不尖、不刺耳'],
        },
      ],
    },
    {
      id: 'u7-l2',
      title: 'D 弦和 A 弦之间换弦',
      goal: '在两根弦之间快速、干净地来回换。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: '换弦时**只改变手臂的高度**，动作小，而且要**提前**一点准备好：在上一个音快结束时，手臂就开始往下一根弦移。',
        },
        {
          type: 'score',
          title: '跨弦小步',
          abc: abc(`
"D"D A D A | "D"D A D A | "D"A D A D | "D"D2 A2 |
"D"D D A A | "A"A A A A | "D"D A D A | "D"D4 |]`),
          bpm: 72,
        },
        {
          type: 'steps',
          items: [
            '先用 50–60 的慢速，关掉伴奏，只开节拍声。',
            '换弦时不要碰到别的弦，也不要两根弦一起响（除非是故意的）。',
            '稳了以后打开伴奏，加快到 72。',
          ],
        },
        {
          type: 'checklist',
          items: ['换弦的时候没有杂音', '手臂动作小，手腕手指放松', '能跟上 72 的速度'],
        },
      ],
    },
    {
      id: 'u7-l3',
      title: '四根弦散步',
      goal: '在四根空弦之间按顺序换弦。',
      minutes: 15,
      blocks: [
        {
          type: 'score',
          title: '四根弦散步',
          abc: abc(`
"G"G,2 G,2 | "G"D2 D2 | "D"A2 A2 | "A"e2 e2 |
"A"e2 e2 | "D"A2 A2 | "G"D2 D2 | "G"G,4 |
"G"G, G, D D | "D"A A "A"e e | "A"e e A A | "D"D D "G"G,2 |
"G"G, D "D"A "A"e | "A"e "D"A D "G"G, | "D"D D A A | "D"D4 |]`),
          bpm: 66,
          note: '所有的换弦都在相邻的两根弦之间：G↔D↔A↔E。',
        },
        {
          type: 'steps',
          items: [
            '先只看谱，不拉：每个音指出是哪根弦。',
            '慢速，不开伴奏，拉一遍。',
            '打开伴奏，跟着拉。最后四小节每拍换一次弦，最有挑战！',
          ],
        },
        {
          type: 'checklist',
          items: ['我能从谱上看出每个音是哪根弦', '四根弦的声音都清楚', '能跟着伴奏拉完全曲'],
        },
      ],
    },
    {
      id: 'u7-l4',
      title: '空弦阶段小结',
      goal: '检查一下自己，准备进入下一阶段：左手按指。',
      minutes: 10,
      blocks: [
        {
          type: 'text',
          md: '恭喜你走完了空弦阶段！下面这些都能做到，就说明基础打得不错。做不到的，回到对应的课再练练，或者下次上课请老师看一看。',
        },
        {
          type: 'checklist',
          title: '空弦阶段总检查',
          items: [
            '能自己用调音器和微调器把琴调准',
            '架琴 1 分钟，脖子肩膀不紧张',
            '持弓手型放松，拇指和小指是弯的',
            '能用全弓拉出 4 拍均匀的长音',
            '能读出谱上 G、D、A、E 四个空弦音',
            '认识全音符、二分音符、四分音符和它们的休止符',
            '能跟着伴奏拉完「双弦进行曲」和「四根弦散步」',
          ],
        },
        {
          type: 'tip',
          tone: 'good',
          title: '下一步：左手按指',
          md: '接下来通常是在 D 弦上放第一指（发出 E 音）、第二指、第三指，然后在 A 弦上也这样做。下一个单元就从 D 弦上的第一指开始。',
        },
        { type: 'askTeacher', items: ['我可以开始学左手按指了吗？', '我的基础还有哪里需要加强？'] },
      ],
    },
  ],
};

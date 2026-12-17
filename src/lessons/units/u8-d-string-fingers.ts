import { abc, N, STAGE_2, type Unit } from '../types';
import { checkPitch } from './common';

export const u8: Unit = {
  id: 'u8',
  number: 8,
  stage: STAGE_2,
  newNotes: [N.E4, N.Fs4, N.G4],
  title: 'D 弦上的手指',
  summary: '左手手型，在 D 弦上放第一、二、三指：E、F♯、G。',
  lessons: [
    {
      id: 'u8-l1',
      title: '左手的准备',
      goal: '找到放松、正确的左手手型，手指能从上方落到弦上。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: '到现在为止，左手只负责托琴。从这个单元开始，左手手指按在弦上，改变音高。**手指按得准不准，直接决定音准**，所以先把手型摆好。',
        },
        {
          type: 'steps',
          title: '左手手型',
          items: [
            '架好琴。左手**手腕是直的**，不要往里折，手掌也不要贴到琴颈上。',
            '琴颈轻轻靠在**拇指**和**食指根部**之间。拇指放松，大约对着第一指或第二指，不要往里捏。',
            '手指弯成圆形，像握着一个小球，用**指尖**按弦（左手指甲要剪短）。',
            '手肘自然地转到琴的下方，让手指能从弦的正上方落下来。',
          ],
        },
        { type: 'fingers', strings: ['D'], fingers: [1, 2, 3], caption: 'D 弦上的三个手指。二指和三指靠在一起，叫「高二指」。' },
        {
          type: 'text',
          md: '很多老师会在指板上贴细胶带，标出手指的位置。胶带只是提示，**最后还是要靠耳朵听**。',
        },
        {
          type: 'steps',
          title: '不出声的练习',
          items: [
            '架好琴，左手摆好手型，第一指在 D 弦上轻轻落下、抬起，做 10 次。手指一直保持圆。',
            '换第二指、第三指，各做 10 次。',
            '每根手指落下时，其他手指不要僵住或翘得很高。',
          ],
        },
        {
          type: 'checklist',
          items: ['手腕是直的', '拇指放松，没有捏琴颈', '用指尖按弦，手指是圆的', '手掌没有贴住琴颈'],
        },
        {
          type: 'askTeacher',
          items: ['我的指板要不要贴指位胶带？贴在哪里？', '可以帮我拍一张左手手型的照片吗？'],
        },
      ],
    },
    {
      id: 'u8-l2',
      title: '第一指：E',
      goal: '在 D 弦上按第一指，拉出准确的 E。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: 'D 弦上按**第一指**，发出 **E** 音。谱上 E 在五线谱的**第一线**上。音符上方的小数字是**指法**：0 = 空弦，1 = 第一指，2 = 第二指，3 = 第三指。',
        },
        { type: 'fingers', strings: ['D'], fingers: [1] },
        {
          type: 'score',
          title: 'D 和 E',
          abc: abc(`
"D"!0!D !1!E D E | "D"D2 "A"E2 | "D"D E D E | "A"E4 |
"D"D D "A"E E | "A"E E "D"D D | "A"E D E D | "D"D4 |]`),
          bpm: 60,
        },
        { type: 'steps', title: '检查音准', items: checkPitch },
        { type: 'pitchCheck', notes: ['D-1'] },
        {
          type: 'tip',
          tone: 'good',
          title: '用耳朵检查',
          md: '按第一指拉 E，接着拉空的 E 弦。两个 E 差一个八度，准的时候听起来非常「和」，像同一个音。',
        },
        {
          type: 'checklist',
          items: ['调音器显示 E，指针基本在中间', '按第一指时手型没有变形', '从 D 换到 E，声音没有断开'],
        },
      ],
    },
    {
      id: 'u8-l3',
      title: '第二指：F♯（高二指）',
      goal: '把第二指放准在 F♯，靠近将来第三指的位置。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: '第二指在 D 弦上发出 **F♯**（升 F）。♯ 叫**升号**，表示把音升高半音。这里的二指要离一指远一点、**离三指近一点**，叫「高二指」。谱上 F♯ 在**第一间**，前面会写一个 ♯。',
        },
        { type: 'fingers', strings: ['D'], fingers: [1, 2] },
        {
          type: 'score',
          title: '爬楼梯',
          abc: abc(`
"D"!0!D !1!E !2!^F E | "D"D E ^F2 | "D"^F E D E | "D"D4 |
"D"D ^F D ^F | "A"E ^F E2 | "D"^F E D E | "D"D4 |]`),
          bpm: 66,
        },
        {
          type: 'score',
          title: '热十字包（英国童谣）',
          abc: abc(`"D"^F "A"E "D"D2 | "D"^F "A"E "D"D2 | "D"D D "A"E E | "D"^F "A"E "D"D2 |]`),
          bpm: 80,
          note: '你的第一首有手指的曲子！',
        },
        { type: 'steps', title: '检查音准', items: checkPitch },
        { type: 'pitchCheck', notes: ['D-1', 'D-2H'] },
        {
          type: 'checklist',
          items: ['F♯ 用调音器检查是准的', '二指放下时，一指可以继续留在弦上', '能跟着伴奏拉「热十字包」'],
        },
      ],
    },
    {
      id: 'u8-l4',
      title: '第三指：G，D 弦上的四个音',
      goal: '放准第三指，连起来拉 D、E、F♯、G，拉第一首完整的歌。',
      minutes: 20,
      blocks: [
        {
          type: 'text',
          md: '第三指发出 **G**，**紧挨着**第二指（F♯ 和 G 只差半音）。谱上 G 在**第二线**。\n\n检查小窍门：G 按准的时候，旁边的空 G 弦会跟着轻轻共振，琴声听起来特别响亮、有「嗡」的回声。',
        },
        { type: 'fingers', strings: ['D'], fingers: [1, 2, 3] },
        {
          type: 'score',
          title: 'D 弦上的四个音',
          abc: abc(`"D"!0!D !1!E !2!^F !3!G | "D"A4 | "D"A G ^F E | "D"D4 |]\nw: D E F♯ G A A G F♯ E D`),
          bpm: 60,
          note: '第 2 小节的 A 是空 A 弦。',
        },
        { type: 'steps', title: '检查音准', items: checkPitch },
        { type: 'pitchCheck', notes: ['D-1', 'D-2H', 'D-3'] },
        {
          type: 'score',
          title: '玛丽有只小羊（美国童谣）',
          abc: abc(`
"D"^F E D E | "D"^F F F2 | "A"E E E2 | "D"^F A A2 |
"D"^F E D E | "D"^F F F F | "A"E E ^F E | "D"D4 |]`),
          bpm: 84,
        },
        { type: 'pitchDrill', drill: 'd-string' },
        { type: 'steps', items: ['先慢慢拉，只看左手：每个手指都落在该落的地方。', '再打开伴奏，跟着拉。', '最后关掉示范旋律，自己拉。'] },
        {
          type: 'checklist',
          items: ['G 准的时候能听到 G 弦的共鸣', '下行时（G→F♯→E）手指一个一个抬起，不是一下全松开', '能完整拉「玛丽有只小羊」'],
        },
        { type: 'askTeacher', items: ['我的 F♯ 和 G 准吗？', '我的左手手型现在可以吗？'] },
      ],
    },
  ],
};

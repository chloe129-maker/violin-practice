import { abc, N, STAGE_1, type Unit } from '../types';

export const u3: Unit = {
  id: 'u3',
  number: 3,
  stage: STAGE_1,
  newNotes: [N.G3, N.D4, N.A4, N.E5],
  title: '空弦的音名与拨弦',
  summary: '认识 G D A E 四根空弦的声音，学会拨弦（pizz.）。',
  lessons: [
    {
      id: 'u3-l1',
      title: '四根空弦叫什么',
      goal: '说出四根空弦的名字，用耳朵分辨最低和最高的弦。',
      minutes: 10,
      blocks: [
        {
          type: 'text',
          md: '左手不按任何手指、直接拉或拨的弦，叫**空弦**。从低到高是 **G、D、A、E**。可以用一句英文帮你记：**G**ood **D**ogs **A**lways **E**at（好狗狗总在吃东西）。',
        },
        {
          type: 'score',
          title: '四根空弦的声音',
          abc: abc(`G,4 | D4 | A4 | e4 |]\nw: G弦 D弦 A弦 E弦`),
          bpm: 60,
          note: '点「播放」听听四根空弦的声音，从低到高。',
        },
        { type: 'tuner', label: '打开调音器，拨每根弦看看' },
        {
          type: 'steps',
          items: [
            '打开调音器，选「调空弦」模式。',
            '用右手食指拨最粗的那根弦，调音器应该显示 **G**。',
            '依次拨另外三根：D、A、E。',
            '闭上眼睛随便拨一根，先猜是哪根，再睁眼看调音器对不对。',
          ],
        },
        {
          type: 'checklist',
          items: ['我能说出四根弦的名字：G、D、A、E', '闭着眼睛听，我能分出最低的 G 弦和最高的 E 弦'],
        },
      ],
    },
    {
      id: 'u3-l2',
      title: '拨弦（pizz.）',
      goal: '用手指拨出清楚的声音，跟着伴奏拨得稳。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: '谱子上写 **pizz.**（pizzicato 的缩写），意思是**用手指拨弦**，不用弓。要换回用弓拉时，谱上会写 **arco**。',
        },
        {
          type: 'steps',
          title: '怎么拨',
          items: [
            '架好琴（或者按老师教的，先像抱吉他一样抱着琴）。',
            '右手拇指轻轻抵在指板末端的角上，当作支点。',
            '用食指的**指肚**（不是指甲）在指板末端附近拨弦。拨完手指顺势往旁边带开，让弦自由振动。',
          ],
        },
        {
          type: 'score',
          title: '拨弦小练习',
          abc: abc(`
"D""^pizz."D D D D | "D"D D D D | "A"A A A A | "A"A A A A |
"D"D D D D | "A"A A A A | "D"D D "A"A A | "D"D4 |]`),
          bpm: 72,
          note: '先听一遍示范。然后关掉「示范旋律」，只留钢琴伴奏，你来拨。',
        },
        {
          type: 'checklist',
          items: [
            '拨出来的声音清楚，没有「啪」的打板声',
            '跟着伴奏，不抢拍也不拖拍',
            '能边拨边在心里数 1、2、3、4',
          ],
        },
      ],
    },
  ],
};

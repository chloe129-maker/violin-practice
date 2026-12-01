import { abc, STAGE_1, type Unit } from '../types';

export const u5: Unit = {
  id: 'u5',
  number: 5,
  stage: STAGE_1,
  newNotes: [],
  title: '运弓',
  summary: '接触点、弓的分段、下弓与上弓、长弓。',
  lessons: [
    {
      id: 'u5-l1',
      title: '把弓放上弦：接触点',
      goal: '把弓放在正确的接触点，弓和琴码平行。',
      minutes: 15,
      blocks: [
        { type: 'figure', figure: 'bow-parts', caption: '弓的分段' },
        {
          type: 'text',
          md: '靠近手的一半叫**下半弓**，靠近弓尖的一半叫**上半弓**，中间的一段叫**中弓**，从弓根拉到弓尖叫**全弓**。刚开始多用中弓，最容易控制。',
        },
        { type: 'figure', figure: 'contact-point', caption: '从上往下看：弓、琴弦和琴码' },
        {
          type: 'text',
          md: '弓在弦上的位置叫**接触点**。初学时放在琴码和指板末端之间，大约正中间。太靠近指板，声音会发虚；太靠近琴码，声音会刺耳、发出「嘶嘶」声。弓还要和琴码**平行**，也就是和琴弦垂直。',
        },
        {
          type: 'steps',
          items: [
            '架好琴，用中弓把弓毛轻轻放到 D 弦上，接触点在琴码和指板中间。',
            '让手臂的重量通过食指自然「沉」进弦里，不要用力往下压。',
            '先不拉，看镜子：弓和琴码平行吗？是不是只碰到一根弦？',
          ],
        },
        {
          type: 'tip',
          tone: 'teacher',
          md: '站在镜子前面，让镜子里能看到琴和弓。弓歪没歪，看镜子最清楚。',
        },
        {
          type: 'checklist',
          items: ['弓放在琴码和指板中间', '从镜子里看，弓和琴码平行', '弓只碰到一根弦'],
        },
      ],
    },
    {
      id: 'u5-l2',
      title: '下弓 ⊓ 与上弓 V',
      goal: '用中弓拉出均匀的下弓和上弓，声音干净。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: `- **下弓**（记号 **⊓**）：从弓根往弓尖方向拉，右臂向右打开。
- **上弓**（记号 **V**）：从弓尖往弓根方向推，右臂往回收。

谱子上第一个音一般用下弓，之后下弓、上弓交替。`,
        },
        {
          type: 'score',
          title: '下弓上弓交替',
          abc: abc(`
"D"!downbow!D !upbow!D !downbow!D !upbow!D | "D"!downbow!D !upbow!D !downbow!D !upbow!D | "A"!downbow!A !upbow!A !downbow!A !upbow!A | "A"!downbow!A !upbow!A !downbow!A !upbow!A |
"D"!downbow!D2 !upbow!D2 | "A"!downbow!A2 !upbow!A2 | "D"!downbow!D2 !upbow!D2 | "D"!downbow!D4 |]`),
          bpm: 60,
        },
        { type: 'drone', midi: 62, label: '开 D 持续音，先单独练 D 弦' },
        {
          type: 'steps',
          items: [
            '先不开伴奏，用中弓慢慢拉 D 空弦：下、上、下、上。每一弓走的长度差不多。',
            '开 D 持续音，听你的声音和持续音是不是平稳地融在一起。',
            '稳了以后再播放上面的谱，跟着伴奏拉。',
          ],
        },
        {
          type: 'checklist',
          items: [
            '下弓和上弓的声音一样大、一样长',
            '声音干净，没有「嘶嘶」「咯咯」的杂音',
            '弓一直和琴码平行',
            '只响了一根弦',
          ],
        },
        { type: 'askTeacher', items: ['我的弓走直了吗？', '我拉的时候用多少重量合适？'] },
      ],
    },
    {
      id: 'u5-l3',
      title: '长弓配持续音',
      goal: '用全弓拉 4 拍长音，声音从头到尾一样大。',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: '**长弓**是每天都要练的基本功：用很长的弓，拉很长的音，专心听声音。和持续音一起拉，可以同时练音色和耳朵。',
        },
        { type: 'drone', midi: 62, label: '开 D 持续音' },
        { type: 'drone', midi: 69, label: '开 A 持续音' },
        { type: 'metronome', bpm: 60 },
        {
          type: 'steps',
          items: [
            '打开 D 持续音和节拍器 60。',
            '下弓拉 4 拍，上弓拉 4 拍，尽量用全弓。弓速要均匀：第 1 拍走完四分之一弓，第 2 拍走到中间……',
            '声音从头到尾一样大，不要忽大忽小。',
            '换成 A 弦和 A 持续音，再来一遍。',
          ],
        },
        {
          type: 'score',
          title: '长弓（全音符）',
          abc: abc(`
"D"!downbow!D4 | "D"!upbow!D4 | "D"!downbow!D4 | "D"!upbow!D4 |
"A"!downbow!A4 | "A"!upbow!A4 | "A"!downbow!A4 | "A"!upbow!A4 |]`),
          bpm: 60,
        },
        {
          type: 'tip',
          tone: 'good',
          md: '每天先拉 3–5 分钟长弓再练别的，就像跑步前的热身。',
        },
        {
          type: 'checklist',
          items: ['4 拍刚好用完一弓', '声音从头到尾一样大', '换弓的时候声音没有断开太久'],
        },
      ],
    },
  ],
};

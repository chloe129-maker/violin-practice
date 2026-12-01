import type { FigureId, FingerPattern, StringName } from './types';

const WOOD = '#c47a3f';
const WOOD_DARK = '#8f4f22';
const EBONY = '#2a1a10';
const STRING = '#d9d2c5';

function Label({ x, y, text, anchor = 'start' }: { x: number; y: number; text: string; anchor?: 'start' | 'end' | 'middle' }) {
  return (
    <text x={x} y={y} textAnchor={anchor} className="fig-label">
      {text}
    </text>
  );
}

function Leader({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return (
    <>
      <line x1={x1} y1={y1} x2={x2} y2={y2} className="fig-leader" />
      <circle cx={x2} cy={y2} r={3} className="fig-dot" />
    </>
  );
}

/** Front view of a violin (scroll up), with part names. */
function ViolinParts() {
  const strX = [282, 294, 306, 318]; // at the bridge (absolute)
  const nutX = [291, 297, 303, 309];
  const tailX = [287, 295, 305, 313];
  return (
    <svg viewBox="0 0 600 730" className="figure-svg" role="img" aria-label="小提琴各部位名称图">
      <g transform="translate(40 0)">
        {/* body */}
        <path
          d="M260 290 C330 290 375 310 375 365 C375 410 332 420 332 470 C332 520 395 530 395 600 C395 668 330 700 260 700 C190 700 125 668 125 600 C125 530 188 520 188 470 C188 420 145 410 145 365 C145 310 190 290 260 290 Z"
          fill={WOOD}
          stroke={WOOD_DARK}
          strokeWidth={3}
        />
        {/* f-holes */}
        <path d="M206 515 C194 545 222 572 206 604" stroke={EBONY} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M314 515 C326 545 298 572 314 604" stroke={EBONY} strokeWidth={4} fill="none" strokeLinecap="round" />
        {/* pegbox + scroll */}
        <path d="M250 50 L270 50 L272 112 L248 112 Z" fill={WOOD_DARK} />
        <circle cx={260} cy={38} r={20} fill={WOOD} stroke={WOOD_DARK} strokeWidth={3} />
        <circle cx={260} cy={38} r={8} fill="none" stroke={WOOD_DARK} strokeWidth={3} />
        {/* pegs */}
        {[66, 92].map((y) => (
          <g key={y}>
            <rect x={222} y={y - 4} width={28} height={8} rx={3} fill={EBONY} />
            <ellipse cx={220} cy={y} rx={7} ry={10} fill={EBONY} />
            <rect x={270} y={y - 4} width={28} height={8} rx={3} fill={EBONY} />
            <ellipse cx={300} cy={y} rx={7} ry={10} fill={EBONY} />
          </g>
        ))}
        {/* fingerboard */}
        <path d="M248 110 L272 110 L281 470 L239 470 Z" fill={EBONY} />
        {/* tailpiece + fine tuners */}
        <path d="M246 592 L274 592 L290 688 Q260 698 230 688 Z" fill={EBONY} />
        {/* chinrest (bass side) */}
        <path d="M165 650 C180 628 230 636 234 662 C236 690 180 702 167 682 Z" fill={EBONY} opacity={0.92} />
      </g>
      {/* strings: nut → bridge → tailpiece */}
      {strX.map((x, i) => (
        <polyline key={i} points={`${nutX[i]},110 ${x},560 ${tailX[i]},598`} fill="none" stroke={STRING} strokeWidth={1.6 - i * 0.25} />
      ))}
      {/* bridge */}
      <path d="M268 562 Q300 548 332 562 L330 570 L270 570 Z" fill="#e8c99a" stroke={WOOD_DARK} strokeWidth={1.5} />
      {tailX.map((x) => (
        <circle key={x} cx={x} cy={606} r={3.6} fill="#b8b8b8" stroke="#666" strokeWidth={1} />
      ))}
      {['G', 'D', 'A', 'E'].map((s, i) => (
        <text key={s} x={strX[i]} y={545} textAnchor="middle" className="fig-small">
          {s}
        </text>
      ))}

      {/* labels */}
      <Leader x1={455} y1={40} x2={320} y2={40} />
      <Label x={462} y={45} text="琴头（琴卷）" />
      <Leader x1={150} y1={92} x2={254} y2={92} />
      <Label x={143} y={97} text="弦轴" anchor="end" />
      <Leader x1={150} y1={200} x2={293} y2={200} />
      <Label x={143} y={205} text="琴弦" anchor="end" />
      <Leader x1={455} y1={250} x2={316} y2={250} />
      <Label x={462} y={255} text="指板" />
      <Leader x1={150} y1={420} x2={206} y2={420} />
      <Label x={143} y={425} text="琴身（面板）" anchor="end" />
      <Leader x1={455} y1={530} x2={356} y2={530} />
      <Label x={462} y={535} text="f 孔" />
      <Leader x1={150} y1={566} x2={268} y2={566} />
      <Label x={143} y={571} text="琴码" anchor="end" />
      <Leader x1={455} y1={606} x2={318} y2={606} />
      <Label x={462} y={611} text="微调器" />
      <Leader x1={455} y1={655} x2={324} y2={655} />
      <Label x={462} y={660} text="拉弦板" />
      <Leader x1={150} y1={690} x2={212} y2={672} />
      <Label x={143} y={695} text="腮托" anchor="end" />
    </svg>
  );
}

/** The bow, its parts, and the names of bow regions. */
function BowParts() {
  const FROG = 112;
  const TIP = 598;
  const MID = (FROG + TIP) / 2;
  const q1 = FROG + (TIP - FROG) / 4;
  const q3 = FROG + ((TIP - FROG) * 3) / 4;
  const Range = ({ x1, x2, y, text, strong }: { x1: number; x2: number; y: number; text: string; strong?: boolean }) => (
    <g className={strong ? 'fig-range strong' : 'fig-range'}>
      <line x1={x1 + 2} y1={y} x2={x2 - 2} y2={y} />
      <line x1={x1 + 2} y1={y - 6} x2={x1 + 2} y2={y + 6} />
      <line x1={x2 - 2} y1={y - 6} x2={x2 - 2} y2={y + 6} />
      <text x={(x1 + x2) / 2} y={y - 8} textAnchor="middle" className="fig-small">
        {text}
      </text>
    </g>
  );
  return (
    <svg viewBox="0 0 640 300" className="figure-svg" role="img" aria-label="琴弓各部位与弓的分段">
      {/* stick */}
      <path d="M40 72 Q330 96 600 64" fill="none" stroke={WOOD_DARK} strokeWidth={6} strokeLinecap="round" />
      {/* grip */}
      <path d="M122 76 Q160 79 196 81" fill="none" stroke="#6b6b6b" strokeWidth={9} />
      {/* hair */}
      <line x1={FROG} y1={106} x2={TIP} y2={90} stroke="#efe8da" strokeWidth={5} />
      <line x1={FROG} y1={106} x2={TIP} y2={90} stroke="#bdb5a5" strokeWidth={1} />
      {/* frog, screw, tip */}
      <path d="M62 76 L118 78 L118 110 L80 110 Q64 98 62 76 Z" fill={EBONY} />
      <circle cx={92} cy={95} r={5} fill="#d8c08a" />
      <rect x={32} y={67} width={30} height={10} rx={3} fill="#b9a46f" />
      <path d="M590 58 L608 54 L608 94 L596 94 Z" fill={WOOD_DARK} />

      <Leader x1={46} y1={34} x2={46} y2={66} />
      <Label x={46} y={26} text="螺丝" anchor="middle" />
      <Leader x1={160} y1={34} x2={160} y2={72} />
      <Label x={160} y={26} text="缠线" anchor="middle" />
      <Leader x1={360} y1={34} x2={360} y2={80} />
      <Label x={360} y={26} text="弓杆" anchor="middle" />
      <Leader x1={590} y1={34} x2={600} y2={56} />
      <Label x={590} y={26} text="弓尖" anchor="middle" />
      <Leader x1={90} y1={142} x2={90} y2={112} />
      <Label x={90} y={160} text="弓根（握在这里）" anchor="middle" />
      <Leader x1={420} y1={132} x2={420} y2={96} />
      <Label x={420} y={150} text="弓毛（马尾）" anchor="middle" />

      <Range x1={FROG} x2={MID} y={200} text="下半弓（靠近手）" />
      <Range x1={MID} x2={TIP} y={200} text="上半弓（靠近弓尖）" />
      <Range x1={q1} x2={q3} y={244} text="中弓" strong />
      <Range x1={FROG} x2={TIP} y={288} text="全弓" />
    </svg>
  );
}

/** Top view between fingerboard and bridge: where the bow should sit. */
function ContactPoint() {
  const xs = [238, 254, 270, 286];
  return (
    <svg viewBox="0 0 600 300" className="figure-svg" role="img" aria-label="接触点：弓放在琴码和指板之间，和琴码平行">
      <rect x={196} y={0} width={128} height={40} rx={4} fill={EBONY} stroke="#6b5442" strokeWidth={1.5} />
      <rect x={196} y={118} width={128} height={56} className="fig-zone" />
      {xs.map((x) => (
        <line key={x} x1={x} y1={0} x2={x} y2={262} stroke="#9c9486" strokeWidth={2} />
      ))}
      <rect x={186} y={252} width={148} height={14} rx={4} fill="#e8c99a" stroke={WOOD_DARK} strokeWidth={1.5} />
      {/* bow across the strings, parallel to the bridge */}
      <rect x={40} y={136} width={440} height={9} rx={4} fill={WOOD_DARK} />
      <rect x={40} y={146} width={440} height={6} rx={2} fill="#efe8da" stroke="#bdb5a5" strokeWidth={0.8} />

      <Label x={186} y={26} text="指板末端" anchor="end" />
      <Label x={176} y={264} text="琴码" anchor="end" />
      <Label x={500} y={145} text="接触点：" />
      <Label x={500} y={168} text="大约正中间" />
      <text x={340} y={76} className="fig-small">太靠近指板 → 声音发虚</text>
      <text x={340} y={226} className="fig-small">太靠近琴码 → 声音刺耳、嘶嘶响</text>
      <text x={40} y={108} className="fig-small">弓和琴码平行（和琴弦垂直）</text>
    </svg>
  );
}

/** Bow angle for each string, seen along the strings (G on the left). */
function StringLevels() {
  const names = ['G', 'D', 'A', 'E'];
  const arm = ['手臂最高', '手臂较高', '手臂较低', '手臂最低'];
  const offsets = [-36, -12, 12, 36];
  const R = 90;
  return (
    <svg viewBox="0 0 560 250" className="figure-svg" role="img" aria-label="拉四根弦时弓的角度：G 弦手臂最高，E 弦最低">
      {names.map((name, i) => {
        const ox = 4 + i * 139;
        const cx = ox + 68;
        const cy = 190;
        const sx = (dx: number) => cx + dx;
        const sy = (dx: number) => cy - Math.sqrt(R * R - dx * dx);
        const dx = offsets[i];
        const px = sx(dx);
        const py = sy(dx);
        const nx = dx / R;
        const ny = (py - cy) / R;
        const tx = -ny;
        const ty = nx;
        const bx = px + nx * 7;
        const by = py + ny * 7;
        const L = 58;
        const e = sx(-55);
        const f = sx(55);
        return (
          <g key={name}>
            <path d={`M${e} ${sy(-55)} A${R} ${R} 0 0 1 ${f} ${sy(55)} L${f - 10} 165 L${f - 26} 165 L${f - 30} 150 L${e + 30} 150 L${e + 26} 165 L${e + 10} 165 Z`} fill="#e8c99a" stroke={WOOD_DARK} strokeWidth={1.5} />
            {offsets.map((o, j) => (
              <circle key={j} cx={sx(o)} cy={sy(o) - 3} r={j === i ? 5.5 : 3.5} className={j === i ? 'fig-string on' : 'fig-string'} />
            ))}
            <line x1={bx - tx * L} y1={by - ty * L} x2={bx + tx * L} y2={by + ty * L} stroke={WOOD_DARK} strokeWidth={5} strokeLinecap="round" />
            <text x={cx} y={30} textAnchor="middle" className="fig-label">
              {name} 弦
            </text>
            <text x={cx} y={226} textAnchor="middle" className="fig-small">
              {arm[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ---------- Fingerboard chart ----------

const STRING_X: Record<StringName, number> = { G: 110, D: 160, A: 210, E: 260 };
/** Note names by semitones above each open string (first position). */
const FINGER_NOTES: Record<StringName, Record<number, string>> = {
  G: { 2: 'A', 3: 'B♭', 4: 'B', 5: 'C', 7: 'D' },
  D: { 2: 'E', 3: 'F', 4: 'F♯', 5: 'G', 7: 'A' },
  A: { 2: 'B', 3: 'C', 4: 'C♯', 5: 'D', 7: 'E' },
  E: { 2: 'F♯', 3: 'G', 4: 'G♯', 5: 'A', 7: 'B' },
};
const NUT_Y = 60;
/** Distance from the nut for a note `n` semitones above the open string (real string physics, scaled). */
const fretY = (n: number) => NUT_Y + 1170 * (1 - Math.pow(2, -n / 12));

export function FingerChart({
  strings,
  fingers = [1, 2, 3],
  pattern = 'high2',
  caption,
}: {
  strings: StringName[];
  fingers?: number[];
  pattern?: FingerPattern | Partial<Record<StringName, FingerPattern>>;
  caption?: string;
}) {
  const patternOf = (s: StringName): FingerPattern => (typeof pattern === 'string' ? pattern : pattern[s] ?? 'high2');
  const used = new Set(strings.map(patternOf));
  const mixed = used.has('both') || (used.has('high2') && used.has('low2'));

  // (finger, semitones above open string, is it a low 2?)
  type Spot = { finger: number; n: number; low: boolean };
  const spotsFor = (p: FingerPattern): Spot[] => {
    const out: Spot[] = [];
    for (const f of fingers) {
      if (f === 1) out.push({ finger: 1, n: 2, low: false });
      if (f === 2 && p !== 'low2') out.push({ finger: 2, n: 4, low: false });
      if (f === 2 && p !== 'high2') out.push({ finger: 2, n: 3, low: true });
      if (f === 3) out.push({ finger: 3, n: 5, low: false });
      if (f === 4) out.push({ finger: 4, n: 7, low: false });
    }
    return out;
  };
  // Tape lines: every position used on any shown string.
  const spots = [...new Map(strings.flatMap((s) => spotsFor(patternOf(s))).map((x) => [x.n, x])).values()].sort((a, b) => a.n - b.n);
  const bottom = fretY(fingers.includes(4) ? 7 : 5) + 44;
  const label = (s: Spot) => (s.finger === 2 && mixed ? (s.low ? '低 2 指' : '高 2 指') : `${s.finger} 指`);
  const only = !mixed ? [...used][0] : null;
  const half = only === 'high2' && fingers.includes(2) && fingers.includes(3) ? [4, 5] : only === 'low2' && fingers.includes(1) && fingers.includes(2) ? [2, 3] : null;

  return (
    <figure className="figure">
      <svg viewBox={`0 0 380 ${bottom + 10}`} className="figure-svg finger-chart" role="img" aria-label={`指位图：${strings.join('、')} 弦`}>
        <rect x={76} y={NUT_Y} width={218} height={bottom - NUT_Y} rx={6} fill={EBONY} stroke="#6b5442" strokeWidth={1.5} />
        <rect x={72} y={NUT_Y - 7} width={226} height={8} rx={2} fill="#e8dcc4" />
        {spots.map((s) => (
          <g key={`${s.finger}-${s.n}`}>
            <line x1={76} x2={294} y1={fretY(s.n)} y2={fretY(s.n)} className="fig-tape" />
            <text x={304} y={fretY(s.n) + 5} className="fig-small">
              {label(s)}
            </text>
          </g>
        ))}
        {(Object.keys(STRING_X) as StringName[]).map((name) => {
          const on = strings.includes(name);
          return (
            <g key={name} opacity={on ? 1 : 0.35}>
              <line x1={STRING_X[name]} x2={STRING_X[name]} y1={NUT_Y - 4} y2={bottom} stroke={STRING} strokeWidth={name === 'G' ? 2.6 : name === 'E' ? 1.2 : 1.8} />
              <text x={STRING_X[name]} y={NUT_Y - 18} textAnchor="middle" className="fig-label">
                {name}
              </text>
              {on &&
                spotsFor(patternOf(name)).map((s) => (
                  <g key={`${s.finger}-${s.n}`} className={s.low && mixed ? 'fig-finger low' : 'fig-finger'}>
                    <circle cx={STRING_X[name]} cy={fretY(s.n)} r={17} />
                    <text x={STRING_X[name]} y={fretY(s.n) + 5} textAnchor="middle">
                      {FINGER_NOTES[name][s.n]}
                    </text>
                  </g>
                ))}
            </g>
          );
        })}
        {half && (
          <g className="fig-range strong">
            <line x1={60} x2={60} y1={fretY(half[0])} y2={fretY(half[1])} />
            <line x1={56} x2={66} y1={fretY(half[0])} y2={fretY(half[0])} />
            <line x1={56} x2={66} y1={fretY(half[1])} y2={fretY(half[1])} />
            <text x={50} y={(fretY(half[0]) + fretY(half[1])) / 2 - 4} textAnchor="end" className="fig-small">
              半音
            </text>
            <text x={50} y={(fretY(half[0]) + fretY(half[1])) / 2 + 14} textAnchor="end" className="fig-small">
              靠紧
            </text>
          </g>
        )}
      </svg>
      <figcaption>{caption ?? '从你拉琴时的视角看指板（琴头在上）。圆点是手指按的位置，里面是发出的音。'}</figcaption>
    </figure>
  );
}

export function Figure({ id, caption }: { id: FigureId; caption?: string }) {
  const content = {
    'violin-parts': <ViolinParts />,
    'bow-parts': <BowParts />,
    'contact-point': <ContactPoint />,
    'string-levels': <StringLevels />,
  }[id];
  return (
    <figure className="figure">
      {content}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

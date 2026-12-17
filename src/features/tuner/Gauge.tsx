const CX = 160;
const CY = 172;
const R = 138;
const MAX_DEG = 60; // ±50 cents → ±60°

function point(deg: number, r = R) {
  const rad = (deg * Math.PI) / 180;
  return [CX + r * Math.sin(rad), CY - r * Math.cos(rad)] as const;
}

const centsToDeg = (c: number) => (Math.max(-50, Math.min(50, c)) / 50) * MAX_DEG;

export function Gauge({ cents, active, tolerance = 5 }: { cents: number | null; active: boolean; tolerance?: number }) {
  const inTune = active && cents !== null && Math.abs(cents) <= tolerance;
  const deg = cents === null ? 0 : centsToDeg(cents);
  const [zx1, zy1] = point(centsToDeg(-tolerance));
  const [zx2, zy2] = point(centsToDeg(tolerance));
  const [ax1, ay1] = point(-MAX_DEG);
  const [ax2, ay2] = point(MAX_DEG);

  return (
    <svg className={`gauge ${inTune ? 'in-tune' : ''} ${active && cents !== null ? '' : 'idle'}`} viewBox="0 0 320 196" role="img" aria-label={cents === null ? '没有听到声音' : `偏差 ${Math.round(cents)} 音分`}>
      <path d={`M${ax1} ${ay1} A${R} ${R} 0 0 1 ${ax2} ${ay2}`} className="gauge-arc" />
      <path d={`M${zx1} ${zy1} A${R} ${R} 0 0 1 ${zx2} ${zy2}`} className="gauge-zone" />
      {Array.from({ length: 11 }, (_, i) => {
        const c = -50 + i * 10;
        const d = centsToDeg(c);
        const major = c === 0 || Math.abs(c) === 50;
        const [x1, y1] = point(d, R - (major ? 20 : 12));
        const [x2, y2] = point(d, R);
        return <line key={c} x1={x1} y1={y1} x2={x2} y2={y2} className={major ? 'gauge-tick major' : 'gauge-tick'} />;
      })}
      <text x={point(-MAX_DEG, R + 4)[0] - 8} y={CY + 18} className="gauge-label" textAnchor="middle">
        偏低 −50
      </text>
      <text x={point(MAX_DEG, R + 4)[0] + 8} y={CY + 18} className="gauge-label" textAnchor="middle">
        +50 偏高
      </text>
      <g className="gauge-needle" style={{ transform: `rotate(${deg}deg)`, transformOrigin: `${CX}px ${CY}px` }}>
        <line x1={CX} y1={CY} x2={CX} y2={CY - R + 22} />
      </g>
      <circle cx={CX} cy={CY} r={8} className="gauge-hub" />
    </svg>
  );
}

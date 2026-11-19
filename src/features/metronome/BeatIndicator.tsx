import { METERS } from '../../audio/metronome';
import type { MeterId } from '../../state/settings';

export function BeatIndicator({ meter, beat, sub, subdivision, running }: { meter: MeterId; beat: number; sub: number; subdivision: number; running: boolean }) {
  const m = METERS[meter];
  return (
    <div className="beats" aria-hidden>
      {Array.from({ length: m.beats }, (_, i) => {
        const strong = i === 0;
        const medium = m.medium.includes(i);
        const lit = running && beat === i;
        return (
          <div key={i} className={`beat ${strong ? 'strong' : ''} ${medium ? 'medium' : ''} ${lit ? (sub === 0 ? 'lit' : 'lit-sub') : ''}`}>
            <span>{i + 1}</span>
            {subdivision > 1 && (
              <div className="subs">
                {Array.from({ length: subdivision }, (_, j) => (
                  <i key={j} className={lit && sub === j ? 'on' : ''} />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

import { SLOT_LABEL, SLOTS, spot, SPOTS, STRINGS } from '../../music/fingering';

/** A fingerboard-shaped grid: strings across (G on the left), fingers down from the nut. */
export function FingerboardPicker({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  return (
    <div className="fb-picker" role="radiogroup" aria-label="选择要检查的音">
      <span />
      {STRINGS.map((s) => (
        <span key={s} className="fb-col-head">
          {s} 弦
        </span>
      ))}
      {SLOTS.map((slot) => (
        <div key={slot} className="fb-row">
          <span className="fb-row-head">{SLOT_LABEL[slot]}</span>
          {STRINGS.map((s) => {
            const sp = SPOTS.find((x) => x.string === s && x.slot === slot)!;
            const on = sp.id === value;
            return (
              <button key={sp.id} role="radio" aria-checked={on} aria-label={`${sp.name}，${sp.label}`} className={`fb-cell ${on ? 'on' : ''} ${slot === '2L' ? 'low' : ''}`} onClick={() => onChange(sp.id)}>
                {sp.name}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}

/** A short row of note buttons, for lessons. */
export function NoteChips({ ids, value, onChange }: { ids: string[]; value: string; onChange: (id: string) => void }) {
  return (
    <div className="note-chips" role="radiogroup" aria-label="选择要检查的音">
      {ids.map((id) => {
        const sp = spot(id);
        return (
          <button key={id} role="radio" aria-checked={id === value} className={`chip ${id === value ? 'on' : ''}`} onClick={() => onChange(id)}>
            {sp.name}
            <small>{sp.label}</small>
          </button>
        );
      })}
    </div>
  );
}

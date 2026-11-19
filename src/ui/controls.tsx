import type { ReactNode } from 'react';
import { setA4, settingsStore } from '../state/settings';
import { useStore } from '../state/store';

export function Segmented<T extends string | number>({
  value,
  options,
  onChange,
  label,
}: {
  value: T;
  options: { value: T; label: ReactNode }[];
  onChange: (v: T) => void;
  label?: string;
}) {
  return (
    <div className="segmented" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button
          key={String(o.value)}
          role="radio"
          aria-checked={o.value === value}
          className={o.value === value ? 'on' : ''}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  format,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  format?: (v: number) => string;
}) {
  return (
    <label className="slider">
      <span className="slider-label">
        {label}
        <b>{format ? format(value) : value}</b>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

export function Stepper({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  suffix,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  suffix?: string;
}) {
  const clamp = (v: number) => Math.min(max, Math.max(min, v));
  return (
    <div className="stepper">
      <span className="stepper-label">{label}</span>
      <div className="stepper-row">
        <button aria-label={`${label} 减少`} onClick={() => onChange(clamp(value - step))}>
          −
        </button>
        <span className="stepper-value">
          {value}
          {suffix && <small>{suffix}</small>}
        </span>
        <button aria-label={`${label} 增加`} onClick={() => onChange(clamp(value + step))}>
          +
        </button>
      </div>
    </div>
  );
}

export function Toggle({ label, checked, onChange }: { label: ReactNode; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="toggle">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="toggle-track" aria-hidden />
      <span>{label}</span>
    </label>
  );
}

export function Tip({ tone = 'info', title, children }: { tone?: 'info' | 'warn' | 'teacher' | 'good'; title?: string; children: ReactNode }) {
  return (
    <aside className={`tip tip-${tone}`}>
      {title && <strong className="tip-title">{title}</strong>}
      <div>{children}</div>
    </aside>
  );
}

export function A4Picker() {
  const { a4 } = useStore(settingsStore);
  return (
    <div className="a4-picker">
      <span>标准音 A4</span>
      <Segmented
        label="标准音 A4"
        value={a4}
        onChange={setA4}
        options={[440, 441, 442, 443].map((v) => ({ value: v, label: `${v}` }))}
      />
      <small>不确定就用 440；如果老师用 442，就跟老师一样。</small>
    </div>
  );
}

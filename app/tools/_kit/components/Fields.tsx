'use client';
export function NumField({ label, value, onChange, suffix, hint, step = 'any', testId }: {
  label: string; value: string; onChange: (v: string) => void; suffix?: string; hint?: string; step?: string; testId?: string;
}) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <div className="flex items-center gap-2">
        <input className="input" type="number" inputMode="decimal" step={step} value={value} onChange={(e) => onChange(e.target.value)} data-testid={testId} />
        {suffix && <span className="shrink-0 text-sm text-muted">{suffix}</span>}
      </div>
      {hint && <span className="hint mt-1 block">{hint}</span>}
    </label>
  );
}
export const n = (s: string) => { const v = parseFloat(s); return isFinite(v) ? v : 0; };
export const GST_RATES = [0, 3, 5, 12, 18, 40];
export const GST_NOTE = 'Common GST rates since the 22 Sep 2025 change: 0%, 5%, 18% and 40%, with 3% for gold and jewellery and 12% for a few items such as bricks. Check your item\'s HSN/SAC rate with your accountant.';

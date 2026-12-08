// From the 4 PM AI Owner Toolkit (site-source-v4). Only the small shared pieces are kept here.
export function SampleNote() {
  return (
    <p className="mt-2 inline-block rounded-lg bg-[#FFF3CC] px-2 py-1 text-xs font-semibold text-[#7A5E00]" data-testid="sample-note">
      Showing sample data. These names and numbers are made up.
    </p>
  );
}

export function Stat({ label, value, tone, gold }: { label: string; value: string; tone?: 'warn' | 'good'; gold?: boolean }) {
  return (
    <div className="min-w-0 rounded-xl border border-line bg-white p-3" data-gold={gold ? '' : undefined}>
      <p className="text-xs text-muted">{label}</p>
      <p className={`mt-0.5 break-words text-base font-bold tabular-nums sm:text-lg ${tone === 'warn' ? 'text-[#A8461F]' : tone === 'good' ? 'text-sangam' : ''}`}>{value}</p>
    </div>
  );
}

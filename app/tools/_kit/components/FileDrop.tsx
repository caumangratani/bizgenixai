'use client';
import { useEffect, useRef, useState } from 'react';
import { fileToCsvText, takeDrop } from '@/app/tools/_kit/lib/readfile';

export function FileDrop({ onText, onSample, sampleLabel = 'Load sample data', accept = '.csv,.xlsx,text/csv' }: {
  onText: (text: string, name: string) => void; onSample: () => void; sampleLabel?: string; accept?: string;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const [err, setErr] = useState('');
  // A file dropped on the home page is handed over here.
  // eslint-disable-next-line react-hooks/exhaustive-deps -- run once, for a file dropped on another page
  useEffect(() => { const d = takeDrop(); if (d) onText(d.text, d.name); }, []);
  const handle = async (f?: File | null) => {
    setErr('');
    if (!f) return;
    if (f.size > 20 * 1024 * 1024) { setErr('That file is over 20 MB. Try a shorter date range.'); return; }
    try { onText(await fileToCsvText(f), f.name); } catch (e) { setErr(e instanceof Error ? e.message : 'That file could not be read.'); }
  };
  return (
    <div>
      <div
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); handle(e.dataTransfer.files?.[0]); }}
        className={`rounded-2xl border-2 border-dashed p-5 text-center ${over ? 'border-sangam bg-sangam-50' : 'border-line bg-white'}`}
      >
        <p className="font-semibold">Drop an Excel or CSV file here</p>
        <p className="hint mt-1">It is read inside this browser tab. Nothing is uploaded.</p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          <button type="button" className="btn-primary" onClick={() => ref.current?.click()}>Choose file</button>
          <button type="button" className="btn-sample" onClick={onSample} data-testid="load-sample">{sampleLabel}</button>
        </div>
        <input ref={ref} type="file" accept={accept} className="hidden" data-testid="file-input" onChange={(e) => handle(e.target.files?.[0])} />
      </div>
      {err && <p className="mt-2 text-sm text-[#A8461F]">{err}</p>}
    </div>
  );
}

import type { Job, Level } from '@/app/tools/_kit/lib/jobs';

export const levelStyle: Record<Level, string> = {
  Chat: 'bg-sangam-50 text-sangam-dark border-sangam-100',
  Recipe: 'bg-[#FFF6DD] text-[#7A5E00] border-[#F1DFA6]',
  Agent: 'bg-[#EDEBFA] text-[#43399A] border-[#D9D5F3]',
};

export function JobMeta({ job }: { job: Job }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
      <span className={`rounded-full border px-2 py-0.5 ${levelStyle[job.level]}`}>{job.level}</span>
      <span className="rounded-full border border-line bg-white px-2 py-0.5 text-ink">{job.tool}</span>
      <span className="rounded-full border border-line bg-white px-2 py-0.5 text-muted">Setup ~{job.setup} min</span>
      <span className="rounded-full border border-line bg-white px-2 py-0.5 text-muted">{job.freq}</span>
    </div>
  );
}

import type { Job, Level } from '@/app/tools/_kit/lib/jobs';

export const levelStyle: Record<Level, string> = {
  Chat: 'bg-[#F4F7F5] text-[#1E6138] border-[#BCD0C3]',
  Recipe: 'bg-[#E8EFEB] text-[#154427] border-[#769E85]',
  Agent: 'bg-[#F4F7F5] text-[#154427] border-[#1E6138]',
};

export function JobMeta({ job }: { job: Job }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-sm font-semibold">
      <span className={`rounded-full border px-2 py-0.5 ${levelStyle[job.level]}`}>{job.level}</span>
      <span className="rounded-full border border-line bg-white px-2 py-0.5 text-ink">{job.tool}</span>
      <span className="rounded-full border border-line bg-white px-2 py-0.5 text-muted">Setup ~{job.setup} min</span>
      <span className="rounded-full border border-line bg-white px-2 py-0.5 text-muted">{job.freq}</span>
    </div>
  );
}

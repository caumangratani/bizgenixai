'use client';
import KitRoot from './KitRoot';
import JobRunner from './components/JobRunner';
import { JobMeta } from './components/JobBits';
import { LEVELS, type Job } from './lib/jobs';

// The "do it now" block of an AI job page: fill the blanks, open the prompt in an AI assistant, then check.
export default function KitJob({ job }: { job: Job }) {
  return <KitRoot>
    <JobMeta job={job} />
    <p className="hint mt-2">{LEVELS.find(level => level.id === job.level)?.line}</p>
    <div data-clarity-mask="true"><JobRunner title={job.title} prompt={job.prompt} slug={job.slug} /></div>
    <section className="card mt-5 border-[#769E85]">
      <h2 className="font-bold">What you still check</h2>
      <p className="mt-1 text-sm">{job.check}</p>
      <p className="hint mt-2">The rule from the book: AI drafts, a named person approves. Run it on 10 real past cases before you trust it live.</p>
    </section>
  </KitRoot>;
}

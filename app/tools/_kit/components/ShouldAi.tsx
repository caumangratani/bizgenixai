'use client';
import Link from 'next/link';
import { useState } from 'react';

const QS = [
  'Do you or your team do this job again and again (every day, week or month)?',
  'Is it mostly words or numbers (messages, documents, lists, sheets)?',
  'Would doing it faster bring in money or save real hours?',
  'Must every single one be 100% right before it goes out?',
  'Does it need knowledge that lives only in your head?',
];
type V = { title: string; body: string; tone: 'go' | 'care' | 'wait' };
function verdict(a: boolean[]): V {
  const [repeat, text, worth, exact, head] = a;
  if (!text) return { tone: 'wait', title: 'Not this job. Hand over the paperwork around it.', body: 'AI works on words and numbers. For physical work, give it the quote, the checklist, the follow-up message and the report that surround the job.' };
  if (!repeat && !worth) return { tone: 'wait', title: 'Do it by hand for now.', body: 'It does not repeat and speed is not worth much. Setting it up would cost more than it saves. Pick a job you do every week.' };
  if (exact && head) return { tone: 'care', title: 'Yes, as a draft. First write down what you know.', body: 'Put your rules on one page (your Context File), let AI draft, and have a named person approve every one before it goes out.' };
  if (exact) return { tone: 'care', title: 'Yes, as a draft. A person approves every one.', body: 'Let AI prepare it and keep a named person as the checker. Test it on 10 past cases before you trust it live.' };
  if (head) return { tone: 'care', title: 'Yes, this week. Write down what you know first.', body: 'AI cannot guess what is only in your head. Spend 20 minutes on your Context File, then hand the job over.' };
  return { tone: 'go', title: 'Yes. Start today.', body: 'It repeats, it is words or numbers, and speed pays. Find the job below, fill the blanks and run it once on a real case.' };
}
export default function ShouldAi() {
  const [a, setA] = useState<(boolean | null)[]>([null, null, null, null, null]);
  const ready = a.every((x) => x !== null); const v = ready ? verdict(a as boolean[]) : null;
  const box = v?.tone === 'go' ? 'border-sangam bg-sangam-50' : v?.tone === 'care' ? 'border-[#1E6138] bg-[#F4F7F5]' : 'border-line bg-white';
  return (
    <section>
      <ol className="space-y-3">
        {QS.map((q, i) => (
          <li key={i} className="card !p-4">
            <p className="text-sm font-semibold">{i + 1}. {q}</p>
            <div className="mt-2 flex gap-2">
              {[true, false].map((val) => (
                <button key={String(val)} type="button" aria-pressed={a[i] === val} data-testid={`sa-${i}-${val ? 'yes' : 'no'}`}
                  onClick={() => setA(a.map((x, k) => (k === i ? val : x)))}
                  className={`flex-1 rounded-xl border px-2 py-2 text-sm font-semibold ${a[i] === val ? 'border-sangam bg-sangam text-white' : 'border-line bg-white hover:border-sangam'}`}>{val ? 'Yes' : 'No'}</button>
              ))}
            </div>
          </li>
        ))}
      </ol>
      {v && (
        <div className={`mt-4 rounded-2xl border-2 p-5 ${box}`} data-testid="sa-verdict" role="status">
          <p className="kicker">Verdict</p>
          <h2 className="mt-1 text-xl font-extrabold">{v.title}</h2>
          <p className="mt-1 text-sm">{v.body}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link className="btn-primary" href="/tools/ai-jobs">Find the job in the 101</Link>
            <Link className="btn-ghost" href="/tools/ai-jobs/write-your-business-context-file-once">Write my Context File</Link>
          </div>
        </div>
      )}
      <p className="hint mt-3">The 5-question test from the Scale With AI course. It runs in this browser; nothing is sent anywhere.</p>
    </section>
  );
}

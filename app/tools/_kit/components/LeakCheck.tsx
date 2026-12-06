'use client';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { LEAKS, type Leak } from '@/app/tools/_kit/lib/jobs';
import { LEAK_QUESTIONS, leakStarters } from '@/app/tools/_kit/lib/picks';

const OPTS = ['Never', 'Sometimes', 'Often'];
export default function LeakCheck() {
  const [ans, setAns] = useState<Record<number, number>>({});
  const [done, setDone] = useState(false);
  const [url, setUrl] = useState('');
  // eslint-disable-next-line react-hooks/set-state-in-effect -- reads a browser-only value after hydration, on purpose
  useEffect(() => { setUrl(window.location.origin + '/tools/six-leak-check'); }, []);
  const answered = Object.keys(ans).length;
  const scores = useMemo(() => {
    const s = {} as Record<Leak, number>; LEAKS.forEach((l) => { s[l.id] = 0; });
    LEAK_QUESTIONS.forEach((q, i) => { s[q.leak] += ans[i] ?? 0; });
    return LEAKS.map((l) => ({ ...l, score: s[l.id] })).sort((a, b) => b.score - a.score);
  }, [ans]);
  const top = scores[0]; const total = scores.reduce((a, b) => a + b.score, 0);

  if (done) {
    if (total === 0) return (
      <section className="card" data-testid="leak-result">
        <h2 className="text-xl font-extrabold">No leak showed up.</h2>
        <p className="mt-1 text-sm text-muted">Either the business runs very well, or the answers were kind. Ask your deputy to take the same check and compare.</p>
        <button type="button" className="btn-ghost mt-3" onClick={() => { setAns({}); setDone(false); }}>Take it again</button>
      </section>
    );
    const share = `https://wa.me/?text=${encodeURIComponent(`My biggest leak is ${top.name.toUpperCase()}: "${top.says}" What's yours? Free 2-minute check for business owners, no signup: ${url}`)}`;
    return (
      <section data-testid="leak-result">
        <div className="rounded-2xl border-2 border-sangam bg-sangam-50 p-5">
          <p className="kicker">Your biggest leak</p>
          <h2 className="mt-1 text-3xl font-extrabold tracking-tight" data-testid="leak-top">{top.name}</h2>
          <p className="mt-1 text-lg font-semibold">&ldquo;{top.says}&rdquo;</p>
          <ul className="mt-4 space-y-2">
            {scores.map((l) => (
              <li key={l.id} className="flex items-center gap-3 text-sm">
                <span className="w-24 font-semibold">{l.name}</span>
                <span className="h-3 flex-1 overflow-hidden rounded-full bg-white"><span className="block h-3 rounded-full bg-sangam" style={{ width: `${(l.score / 4) * 100}%` }} /></span>
                <span className="w-8 text-right tabular-nums">{l.score}/4</span>
              </li>
            ))}
          </ul>
          <p className="hint mt-3">Your own answers, scored in this browser. Nothing was sent anywhere. It shows where to look first; it does not measure money.</p>
        </div>
        <h3 className="mt-6 text-lg font-bold">Start with these 3 jobs</h3>
        <ol className="mt-2 grid gap-2 sm:grid-cols-3">
          {leakStarters(top.id).map((jb, i) => (
            <li key={jb.slug}><Link href={`/tools/ai-jobs/${jb.slug}`} className="card block h-full !p-4 hover:border-sangam" data-testid="leak-job"><span className="text-sm font-bold text-sangam">#{i + 1}</span><b className="mt-1 block text-sm leading-snug">{jb.title}</b><span className="mt-2 block text-xs font-semibold text-sangam">Do this job →</span></Link></li>
          ))}
        </ol>
        {top.id === 'cash' && <p className="mt-3 text-sm">Have your outstanding list? <Link className="font-semibold text-sangam underline" href="/tools/payment-follow-up-call-list">Drop it here and see who to call today</Link>.</p>}
        <div className="mt-5 flex flex-wrap gap-2">
          <a className="btn-primary" href={share} target="_blank" rel="noopener" data-testid="leak-share">Send my result to another owner on WhatsApp</a>
          <Link className="btn-ghost" href={`/tools/ai-jobs#${top.id}`}>See all {top.name} jobs</Link>
          <button type="button" className="btn-ghost" onClick={() => { setAns({}); setDone(false); }}>Take it again</button>
        </div>
      </section>
    );
  }
  return (
    <section>
      <ol className="space-y-3">
        {LEAK_QUESTIONS.map((q, i) => (
          <li key={i} className="card !p-4" data-testid="leak-q">
            <p className="text-sm font-semibold">{i + 1}. {q.text}</p>
            <div className="mt-2 flex gap-2" role="group" aria-label={q.text}>
              {OPTS.map((o, v) => (
                <button key={o} type="button" onClick={() => setAns({ ...ans, [i]: v })} aria-pressed={ans[i] === v} data-testid={`leak-a-${v}`}
                  className={`flex-1 rounded-xl border px-2 py-2 text-sm font-semibold ${ans[i] === v ? 'border-sangam bg-sangam text-white' : 'border-line bg-white hover:border-sangam'}`}>{o}</button>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <button type="button" className="btn-primary mt-4 w-full sm:w-auto" disabled={answered < LEAK_QUESTIONS.length} onClick={() => { setDone(true); window.scrollTo(0, 0); }} data-testid="leak-submit">
        {answered < LEAK_QUESTIONS.length ? `Answer all 12 (${answered} done)` : 'Show my biggest leak'}
      </button>
    </section>
  );
}

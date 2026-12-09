import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { endsBadly, fitDescription, fitTitle } from '../app/seo.ts';

function midWord(source: string, out: string): boolean {
  if (!source.startsWith(out) || out === source) return false;
  const next = source[out.length];
  return Boolean(next && /[A-Za-z0-9]/.test(next));
}

test('a title already within 60 characters is kept', () => {
  const title = 'AI Consulting in Ahmedabad for Mid-Size Businesses';
  assert.equal(fitTitle(title), title);
});

test('trailing brand and byline segments drop whole, and a cut never stops on Dr.', () => {
  const trainer = 'AI Trainer in Ahmedabad for Business Owners & Teams | Dr. CA Umang Ratani';
  const fitted = fitTitle(trainer);
  assert.ok(fitted.length <= 60, fitted);
  assert.equal(fitted, 'AI Trainer in Ahmedabad for Business Owners & Teams');
  assert.equal(midWord(trainer, fitted), false);
  assert.equal(endsBadly(fitted), false);

  const scale = 'ScaleOS | Task and Workflow Management Software for Growing Teams';
  const scaleFitted = fitTitle(scale);
  assert.ok(scaleFitted.length <= 65, scaleFitted);
  assert.equal(scaleFitted.endsWith('Growing'), false);
  assert.equal(scaleFitted.endsWith('for'), false);
  assert.equal(endsBadly(scaleFitted), false);
  assert.equal(midWord(scale, scaleFitted), false);
});

test('a title may reach 65 only to keep the byline', () => {
  const title = 'Workshops for Indian business owners led by Dr. CA Umang Ratani';
  assert.ok(title.length > 60 && title.length <= 65, `${title.length} ${title}`);
  assert.equal(fitTitle(title), title);
});

test('descriptions do not treat Dr., CA., e.g., i.e., Pvt. or Ltd. as a sentence end', () => {
  const first = 'Scale With AI Mumbai took place on 2 May 2026 with 350+ business owners and decision-makers.';
  const lead = `${first} Led by Dr. CA Umang Ratani, founder and CEO of Bizgenix AI Pvt. Ltd., the day continued with prompting practice for every owner in the hall and a written plan to take home.`;
  assert.ok(lead.length > 155);
  const fitted = fitDescription(lead);
  assert.equal(fitted, first);
  assert.equal(fitted.endsWith('Dr.'), false);

  const noSentence = `${'See the note, e.g. the sample from a Pvt. Ltd. filing and the i.e. clause, then keep going with more detail on the same workflow so the line runs well past the description limit without a real stop. '}`;
  const clipped = fitDescription(noSentence + noSentence);
  assert.ok(clipped.length <= 155, `${clipped.length} ${clipped}`);
  assert.equal(clipped.endsWith('e.g.'), false);
  assert.equal(clipped.endsWith('Ltd.'), false);
  assert.equal(endsBadly(clipped), false);
  assert.match(clipped, /[.!?]$/);
});

test('a description with no sentence inside the limit ends on a word and a full stop', () => {
  const source = 'Growth Intelligence by Bizgenix AI is an AI Chief Value Officer for businesses on Tally: 14 financial measures, cash runway, receivables follow-up and a read-only MCP for Claude and ChatGPT.';
  const fitted = fitDescription(source);
  assert.ok(fitted.length <= 155, `${fitted.length} ${fitted}`);
  assert.equal(endsBadly(fitted), false);
  assert.match(fitted, /[.!?]$/);
  assert.equal(midWord(source, fitted.replace(/\.$/, '')), false);
});

test('the old finance-lead slug redirects to outsourced-finance-lead', () => {
  const source = readFileSync(new URL('../next.config.ts', import.meta.url), 'utf8');
  assert.match(source, /source: '\/guides\/virtual-cfo', destination: '\/guides\/outsourced-finance-lead', permanent: true/);
});

test('dangling endings are recognised', () => {
  for (const sample of ['Led by Dr.', 'start with.', 'guides, and', 'talks to', 'English for', 'the', 'CA']) {
    assert.equal(endsBadly(sample), true, sample);
  }
  assert.equal(endsBadly('Dr. CA Umang Ratani led the day.'), false);
  assert.equal(endsBadly('Training for owners in Ahmedabad.'), false);
});

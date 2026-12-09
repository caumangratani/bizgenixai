// Voice AI guides (Claude, 6 Dec 2026). Facts from app/products/voice-ai/page.tsx (languages, price, talk-time note)
// and FACTS.md. No competitor names, no call-volume or accuracy claims.
import type { Guide } from './content';

export const voiceGuides: Guide[] = [
  {
    slug: 'gujarati-voice-ai-agent',
    title: 'Gujarati Voice AI Agent: Uses, Cost and How to Test One',
    h1: 'Gujarati voice AI agent: what it can do, what it costs and how to test one',
    description: 'What a Gujarati, Hindi and English voice AI agent can handle for an Indian business, what it costs to run, and a 50-call test to run before you sign.',
    answer: 'A Gujarati voice AI agent is software that answers and makes phone calls in Gujarati, understands what the caller says and records the outcome, such as a booked visit, a payment promise or a support request. It works best on repetitive calls: first response to enquiries, lead qualification, reminders and confirmations. Test it on at least 50 real calls with your own scripts, names and accents before you commit.',
    date: '2026-12-06',
    updated: '2026-12-06',
    tags: ['Voice AI', 'Gujarati', 'Customer Support'],
    minutes: 6,
    html: `
<h2>What a Gujarati voice agent handles well</h2>
<ul>
<li><strong>First response to enquiries.</strong> Every call is answered, even at 9 PM or on a Sunday, and the caller's need is captured.</li>
<li><strong>Lead qualification.</strong> The agent asks the questions your salesperson would ask, such as budget, location and timeline, and saves the answers as data.</li>
<li><strong>Reminders.</strong> Payment, cheque, appointment and renewal reminders, with the outcome of each call logged.</li>
<li><strong>Bookings.</strong> Site visits, demos and appointments booked during the call.</li>
<li><strong>Routine support.</strong> Order status, timings and simple questions, with everything else handed to a person.</li>
</ul>

<h2>What it should not do alone</h2>
<p>Negotiation, complaints, anything that needs judgement, and any promise outside the approved script. A good setup identifies itself as an AI assistant and hands the call to a person by rule.</p>

<h2>Why Gujarati matters</h2>
<p>Many customers in Gujarat answer more openly in Gujarati, and switch between Gujarati, Hindi and English in one sentence. An agent that only speaks English or formal Hindi loses those callers in the first ten seconds. Ask whether the agent can follow mixed speech, and test it with your own customers' names, place names and product names.</p>

<h2>What it costs to run</h2>
<p>Expect three parts: a software subscription, talk time charged per minute, and phone-number rental. Integration with your CRM or ERP may be quoted separately. Ask for all three in writing, and ask how minutes are counted, because billing increments change the real cost.</p>

<h2>The 50-call test</h2>
<ol>
<li>Pick one call type, for example new enquiry follow-up.</li>
<li>Write the script, the questions and the hand-off rules.</li>
<li>Run 50 real calls, including callers who answer in mixed Gujarati and Hindi.</li>
<li>Check every call: was the information captured correctly, was the next action right, and did unclear calls reach a person?</li>
<li>Count failed calls as well as completed ones. Call volume alone is not a result.</li>
</ol>
<p>If the agent gets the captured details right on most calls and hands off the rest cleanly, extend it to the next call type.</p>

<h2>How the Bizgenix AI Voice Agent works</h2>
<p>The Bizgenix AI Voice Agent answers and makes calls in Gujarati, Hindi and English, qualifies leads, books visits and writes the outcome to your CRM or calendar. The annual subscription is ₹1,20,000 + GST; talk time and number rental are billed separately. You can hear a conversation for a use case like yours in a live demo. For Hindi, Hinglish and other Indian languages, see <a href="/guides/ai-voice-agent-indian-languages">AI voice agent in Indian languages</a>.</p>
`,
    faqs: [
      ['Is there a voice AI agent that speaks Gujarati?', 'Yes. Voice AI agents are now available in Gujarati as well as Hindi and English. The Bizgenix AI Voice Agent covers all three. Test pronunciation, names and mixed Gujarati-Hindi speech on your own calls before you deploy it.'],
      ['How much does a Gujarati voice AI agent cost?', 'Expect a software subscription, a per-minute talk-time charge and phone-number rental. The Bizgenix AI Voice Agent subscription is ₹1,20,000 a year + GST, with talk time and number rental billed separately.'],
      ['Will customers know they are talking to AI?', 'They should. A well-run setup tells callers they are speaking with an AI assistant and offers a person when the question needs one.'],
      ['Can it update our CRM?', 'Yes. Call summaries, outcomes and lead status can be written to a CRM, ERP or calendar, depending on the software and its APIs.'],
    ],
    next: { eyebrow: 'BIZGENIX AI VOICE AGENT', title: 'Hear it on a call like yours', text: 'Tell us the call type and language mix. We will show you a live conversation and the record it creates.', primary: { label: 'Schedule a live demo', href: '/contact?intent=product&product=voice-ai#contact-form' }, secondary: { label: 'See the Voice Agent', href: '/products/voice-ai' } },
  },
];

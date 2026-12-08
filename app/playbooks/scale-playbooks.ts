// Shortcut Vault and the lunch-break tricks, from the Scale With AI workshops (RAI ReTechCon, Sep 2026; Ahmedabad edition 5, 31 Oct 2026).
// These are lines you paste. They are not built-in commands.
import type { Playbook } from './content';

const checked = '2026-12-08';

export const scalePlaybooks: Playbook[] = [
  {
    slug: 'ai-power-moves',
    title: '12 AI Power Moves and Lunch-Break Tricks',
    h1: '12 AI power moves for business owners, and the lunch-break tricks',
    description: 'Twelve AI power moves for business owners, from interview me to prove done, plus twelve lunch-break tricks. Paste the line. They are not built-in commands.',
    topic: 'Working with AI assistants',
    question: 'What are the 12 AI power moves?',
    answer: 'These are not hidden commands. Each power move is one line you add to a prompt: interview me, use only these files, show the gaps, prove the work is done. The lunch-break tricks are two-minute jobs from the same workshops. The model follows the line only when you paste it or save it.',
    words: 1759,
    minutes: 12,
    keyword: '',
    fromReel: false,
    checked,
    file: '/downloads/playbooks/ai-power-moves.txt',
    related: [
      { label: 'ChatGPT prompt shortcuts', href: '/playbooks/chatgpt-prompt-shortcuts' },
      { label: 'Claude prompt shortcuts', href: '/playbooks/claude-prompt-shortcuts' },
      { label: 'Business Context File', href: '/guides/context-engineering-business-context-file' },
      { label: 'Prompt library', href: '/resources/ai-prompt-library-for-business' },
      { label: 'Scale With AI', href: '/scale-with-ai' },
    ],
    faqs: [
      ['Are these built into ChatGPT or Claude?', 'No. The shortcut lists make the same point: a short name does nothing until the instruction is in the message or saved in custom instructions or a Project. The twelve moves below are the instructions. Paste the sentence, or save it once with the line "when I use this name, follow the instruction."'],
      ['How is this different from the shortcut playbooks?', 'The ChatGPT list and the Claude list are long menus of named instructions. This page is the shorter set taught as a sequence: ask, think, build, verify. Use this page to learn the habit. Use those lists when you want a name for a narrower move.'],
      ['Which move do I use first?', 'Interview me, then show the gaps. Most weak answers come from starting to draft before the job is clear. The four Monday commands at the bottom are that sequence written out.'],
      ['Can I save all twelve?', 'Yes. Put them in the custom instructions or the Project you already use for work, under a heading "Power moves", with the rule that the name means the sentence. Keep the Business Context File there too, or the moves have no business to aim at.'],
      ['Do they check facts?', 'No. "Use only these" and "prove done" tell the model to show its working. You still open the file, the row and the citation. A confident table can be wrong.'],
    ],
    html: `<p>The Shortcut Vault is a set of twelve lines taught in Scale With AI. Each line changes an ordinary prompt. None of them is a hidden mode. The <a href="/playbooks/chatgpt-prompt-shortcuts">ChatGPT shortcut list</a> and the <a href="/playbooks/claude-prompt-shortcuts">Claude shortcut list</a> work the same way: the instruction has to be in the chat or saved where the product keeps standing instructions. This page is the short set, in the order to use it, plus twelve tricks that each take about two minutes.</p>
<h2>How to use a power move</h2>
<ol>
<li>Write the job in one sentence.</li>
<li>Add one move. Do not stack all twelve on a small task.</li>
<li>If you will use that move every week, save the sentence in the <a href="/guides/context-engineering-business-context-file">Business Context File</a> or in the Project, with its name.</li>
<li>Read the answer against a file you can open. The move does not do that for you.</li>
</ol>
<h2>The twelve power moves</h2>
<h3>1. Interview me</h3>
<pre>Ask me one question at a time until you have enough context. Then show your assumptions before answering.</pre>
<h3>2. Use only these</h3>
<pre>Use only the attached files. Cite the page or row for every claim. If it is not in the files, say so.</pre>
<h3>3. Show the gaps</h3>
<pre>List what information is missing, what conflicts, and what decisions cannot be made yet.</pre>
<h3>4. Three routes</h3>
<pre>Give me a safe, a balanced and a bold option, with the effort, the upside and the risk of each. The decision stays with me.</pre>
<h3>5. Critique first</h3>
<pre>Score this draft against a 5-point checklist for this reader. Rewrite only the parts that fail. Show the scores.</pre>
<h3>6. Teach it back</h3>
<pre>Explain this in plain Hinglish a shop supervisor can follow, then give one example from a [garment / retail / wholesale] business. Do not add a fact I did not give you.</pre>
<h3>7. Screenshot fix</h3>
<pre>Look at this screenshot of my [poster / website / message]. Name the exact defect and the smallest fix. Do not redesign the whole thing.</pre>
<h3>8. Voice to brief</h3>
<pre>Turn this rough voice note into decisions, open questions, owners and a clean brief. If a name or a date is unclear, mark it unclear.</pre>
<h3>9. Sheet to questions</h3>
<pre>Check this sheet's calculations, flag anomalies, and give me the 5 questions I should ask my accountant. Do not propose a journal entry.</pre>
<h3>10. Make it reusable</h3>
<pre>Convert this approved answer into a template, an SOP, a checklist and a form for the inputs I will have next time.</pre>
<h3>11. Simulate the customer</h3>
<pre>Act as my typical customer. Try to buy from this message. Tell me where you get confused or stop. Do not rewrite it until I ask.</pre>
<h3>12. Prove done</h3>
<pre>Before the final output, define how we will know it worked, what evidence, who owns it and when we review.</pre>
<h2>The sequence</h2>
<ol>
<li><strong>Ask.</strong> Interview me, then show the gaps.</li>
<li><strong>Think.</strong> Three routes, then critique first.</li>
<li><strong>Build.</strong> Screenshot fix, or make it reusable once the answer is approved.</li>
<li><strong>Verify.</strong> Simulate the customer, then prove done.</li>
</ol>
<h2>Four commands for a Monday</h2>
<h3>Clarify the real problem</h3>
<pre>Interview me one question at a time. Stop when you can state the customer, the pain, the current process and a measurable finish line. Then stop and wait.</pre>
<h3>Improve a draft</h3>
<pre>First create a 5-point quality checklist for this audience. Score my draft, show the 3 biggest gaps, and rewrite only the failed parts.</pre>
<h3>A safer decision</h3>
<pre>Give three routes, safe, balanced and bold, with effort, upside, downside and the decision that stays with me. Do not pick for me.</pre>
<h3>Turn approved work into a system</h3>
<pre>Turn the approved output into a reusable template, an input form, an SOP and an owner checklist. Leave blanks where I must fill a fact.</pre>
<h2>Twelve lunch-break tricks</h2>
<p>Each one is a small job from the edition of 31 October 2026. Try three. Show one to a colleague. Do not paste red data: no Aadhaar, bank details, card numbers or passwords. The rule is the <a href="/guides/safe-ai-for-teams-dpdp">data traffic light</a>.</p>
<h3>1. The screenshot</h3>
<pre>What do you see in this screenshot of [a price list / an invoice / a page] that I should act on? Quote the line. If a number is unclear, say so.</pre>
<h3>2. Voice, five questions</h3>
<pre>Be a practical adviser for my business. Ask me 5 sharp questions about this idea, one at a time. Do not give advice until I have answered.</pre>
<h3>3. The difficult email</h3>
<pre>Draft a firm but polite reply that keeps the relationship. Do not make a legal promise. Keep my facts: [paste the email].</pre>
<h3>4. Minutes from a photo</h3>
<pre>These are rough meeting notes in the photo. Write minutes with action items, owners and dates, plus a short email to the team. Mark anything you cannot read.</pre>
<h3>5. Contract, first filter</h3>
<pre>Flag clauses in this agreement that are unfavourable to me, and suggest questions for my lawyer. Do not tell me to sign. Cover any account number before you answer if one is visible.</pre>
<h3>6. Translation</h3>
<pre>Rewrite this for a Gujarati-speaking customer. Same tone, simple words. Do not add an offer that is not in the original.</pre>
<h3>7. Thirty posts</h3>
<pre>Using my Business Context File, write 30 posts, each under 80 words, with a hook and a question. Do not invent a price or a festival date.</pre>
<h3>8. A proposal shell</h3>
<pre>From this requirement, draft a proposal in our format: problem, solution, scope, timeline, terms. Leave the price blank for me to fill from the rate card.</pre>
<h3>9. Resumes, without phone numbers</h3>
<pre>I have removed phone numbers and ID numbers. Rank these resumes against this job description and shortlist 5 with reasons tied to the job. Do not infer age, family or anything not on the page. A person will decide who is called.</pre>
<h3>10. Bills into a table</h3>
<pre>From these bill photos, make a table: date, vendor, category, amount, GST. If a figure is unreadable, write "unreadable". Do not guess a total.</pre>
<h3>11. Argue against the decision</h3>
<pre>I am about to [decision]. Argue against it the way a tough board member would: 5 risks, 3 blind spots, 2 alternatives. Do not soften it.</pre>
<h3>12. Invoice anomalies</h3>
<pre>Flag duplicates, missing GST, unusual amounts against the history in this file, and the same vendor on close dates. Table with severity. Cite the row. I will verify every flag.</pre>
<h2>Save the names once</h2>
<pre>When I start a message with one of these names, follow the instruction and nothing extra: Interview me. Use only these. Show the gaps. Three routes. Critique first. Teach it back. Screenshot fix. Voice to brief. Sheet to questions. Make it reusable. Simulate the customer. Prove done. If I do not use a name, answer the message normally. Never invent a price, a date or a customer.</pre>
<p>That block is the same idea as the opening line on the <a href="/playbooks/claude-prompt-shortcuts">Claude shortcuts</a> page and the <a href="/playbooks/chatgpt-prompt-shortcuts">ChatGPT shortcuts</a> page. Those pages are the long lists. This one is the twelve. A larger set of ready prompts is the <a href="/resources/ai-prompt-library-for-business">prompt library</a>. The moves are taught in <a href="/scale-with-ai">Scale With AI</a>.</p>
<p><em>Checked 8 December 2026. The lines are the workshop method. They are not features of any one product, and they do not verify numbers.</em></p>`,
  },
];

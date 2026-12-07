import { j, Job } from './types';
export const OWNER: Job[] = [
j('owner','Sort your inbox into urgent, routine and junk','Gmail + Gemini','Chat',5,'Daily',[
'Open Gmail and the Gemini side panel (or paste subjects and senders into any assistant).','Use the prompt each morning.','Answer the urgent ones; batch the routine for later.'],
`Look at my unread emails from the last 24 hours. Sort them into: urgent (needs me today), routine (someone else or later), and junk. For urgent ones, one line each on what is needed and a suggested reply.`,
'Skim the routine pile at day end: owners report it mislabels something important now and then.'),
j('owner','Get a morning briefing in 2 minutes','ChatGPT scheduled task','Agent',20,'Daily',[
'Write your Context File once (see Start here).','Create a scheduled task for 8:00 each weekday with the prompt below.','Add your calendar and to-do list in the chat when you open it.'],
`Every weekday at 8:00, give me a briefing: today's meetings and what to prepare for each, the 3 most important things to do, anything due this week, and one question I should ask my team. Keep it to one screen.`,
'You decide the priorities; the briefing only suggests.'),
j('owner','Write your business Context File once','Claude Projects or ChatGPT Projects','Recipe',45,'Once, update monthly',[
'Answer the questions in the prompt.','Save the result as a project file in Claude or ChatGPT.','Every new chat in that project now knows your business.'],
`Interview me to build a one-page Context File for my business. Ask one question at a time about: what we sell and to whom, prices and terms, our customers and their problems, our rules (always/never), tone of voice, and 2 examples of replies I like.
When done, write the file in clear sections. Every rule carries: current term, approved by, effective date.`,
'One rule, one version, one owner. Update it when a price or policy changes.'),
j('owner','Have AI argue against your big decision','Claude','Chat',10,'Before big decisions',[
'Write the decision in 3 lines: what, cost, why.','Use the prompt.','Answer each risk in writing before you decide.'],
`I am about to [decision: hire, buy a machine, open a branch, take a loan]. Cost: [x]. My reasons: [reasons].
Argue against it like my toughest board member: 5 risks, 3 blind spots, 2 alternatives, and the one number I should check before deciding.`,
'You decide. Use it to find what you missed, not to make the call.'),
j('owner','Read the weekly numbers in 5 minutes','ChatGPT','Chat',10,'Weekly',[
'Collect sales, collections, enquiries, costs and cash for this week and last.','Use the prompt.','Pick one action and tell the team.'],
`This week: sales [x], collections [x], new enquiries [x], orders [x], costs [x], cash in bank [x]. Last week: [same].
Write a one-page summary: what changed, likely reasons, what to watch, and 3 actions ranked by impact.`,
'The numbers come from your books, not memory.'),
j('owner','Turn a voice note into a clear plan','ChatGPT voice','Chat',5,'When thinking aloud',[
'Open voice mode while driving or walking (hands-free).','Talk through the idea for 2 minutes.','Ask for the plan below and save it.'],
`I'll talk for two minutes about [idea/problem]. Then turn it into a clean plan: goal, 5 steps with owners and dates, risks, and the first thing to do tomorrow. Ask me 3 sharp questions if anything is unclear.`,
'Read the plan once at your desk before acting on it.'),
j('owner','Prepare a one-page agenda for any meeting','ChatGPT','Chat',5,'Before meetings',[
'Note the meeting purpose and who attends.','Use the prompt.','Send the agenda a day before.'],
`Write a one-page agenda for a [length] meeting with [who] about [purpose]. Include the decision we need, topics with time limits, what each person should bring, and the 3 questions we must answer.`,
'Cut anything that doesn\'t lead to a decision.'),
j('owner','Write a difficult email you\'ve been avoiding','Claude','Chat',5,'When needed',[
'Write the facts and what you want, in rough words.','Use the prompt.','Read it aloud once before sending.'],
`Help me write an email to [who] about [situation]. What I want: [outcome]. Facts: [facts].
Firm but polite, keeps the relationship, under 150 words. Give 2 versions: softer and more direct.`,
'You send it from your own account after reading it.'),
j('owner','Check a contract before your lawyer does','Claude','Chat',15,'Each contract',[
'Upload the agreement.','Use the prompt.','Take the flagged clauses to your lawyer.'],
`Read this agreement [attach]. In plain words: what I'm agreeing to, payment terms, length and how to exit, penalties, liability, and anything unusual or one-sided against me. List clauses to negotiate with a suggested change for each.`,
'A first filter only. Your lawyer makes the final call.'),
j('owner','Find the 5 interruptions you should hand off','ChatGPT','Chat',15,'Once, then monthly',[
'For 3 days, note every time someone interrupts you: who, what about.','Paste the list with the prompt.','Hand off one interruption type this week.'],
`Here is a log of every interruption I had over 3 days: [paste].
Group them by type and count them. For each type: could a person handle it with a rule, could AI draft it with a person checking, or does it truly need me? Suggest the first 5 to hand off and the rule to write for each.`,
'This is Core Move 1 in the book: count the first five. Check you\'re not keeping jobs out of habit.'),
j('owner','Take the Two-Week Test','The 4 PM AI Owner workbook','Chat',10,'Quarterly',[
'Score 8 areas: 2 runs fine without you, 1 limps, 0 stops.','Use the interactive test on this site (Start here).','Pick the lowest-scoring area as your next AI job.'],
`Here are my scores for how each area runs without me for two weeks (2 fine, 1 limps, 0 stops): enquiries and quotes [ ], prices and discounts [ ], collecting money [ ], buying from suppliers [ ], complaints [ ], hiring and people [ ], this week's numbers [ ], biggest customers [ ].
For my two lowest areas, suggest the first job to hand off, who should own it, and the rule they need.`,
'Be honest with the scores. 0–6: you are the system. 7–11: you are the bottleneck. 12–16: you are becoming an architect.'),
j('owner','Plan the next 90 days on one page','Claude','Chat',20,'Quarterly',[
'Note 3 goals, last quarter\'s numbers and your constraints.','Use the prompt.','Review progress every two weeks.'],
`Help me plan the next 90 days for my [type of business]. Last quarter: [numbers]. Goals: [3 goals]. Constraints: [money, people, time].
One page: the 3 priorities, what success looks like in numbers, monthly milestones, who owns each, and what I will stop doing to make room.`,
'Goals are yours; check the numbers are realistic with your team.'),
j('owner','Learn any new topic in 20 minutes','NotebookLM','Chat',10,'When needed',[
'Upload 3–5 articles, reports or videos on the topic.','Ask for an audio overview to listen to while you travel.','Then ask the questions below.'],
`From these sources, explain [topic] for a business owner: what it is, why it matters for a [type of business], 3 things to do, and 3 common mistakes. Quote the sources. Then quiz me with 5 questions.`,
'NotebookLM answers from your sources; check they are current and trustworthy.'),
j('owner','Write the brief for your first AI employee','Any chat assistant','Chat',15,'Once per job',[
'Pick one repeated job from this vault.','Fill in the 4-part brief below (from the book).','Run it on 10 real past cases before using it live.'],
`You are my [job title, e.g. quote assistant] for [business].
Who: who you are helping and who the customer is: [..].
What: the exact job: [..].
What happened: the situation and the facts you will get each time: [..].
What good looks like: an example of a good result, and what you must never do: [..].
Before you answer, ask me the questions you need. At the end, tell me what is missing, what you assumed, and how I can check this.`,
'Test on real past cases first. A named person approves its work until it has proven itself.'),
];

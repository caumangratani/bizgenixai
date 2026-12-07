import { j, Job } from './types';
export const PEOPLE: Job[] = [
j('people','Write a job post that attracts the right people','Claude','Chat',15,'Each hire',[
'Note what the person will actually do each day and the pay range.','Use the prompt.','Post it where your best current staff found you.'],
`Write a job post for a [role] at my [type of business] in [city].
Include: what a normal day looks like, must-haves (max 5), nice-to-haves, salary range [range], working hours, and how to apply. Plain words, no jargon, no "rockstar". Under 250 words.`,
'Salary and conditions are what you will actually offer. Wording is fair and legal where you hire.'),
j('people','Shortlist CVs against the job','ChatGPT','Chat',15,'Each hire',[
'Remove phone numbers, addresses and photos from CVs.','Upload with the job post and the prompt.','Read the top CVs yourself; interview, don\'t just trust the ranking.'],
`Here is the job post [paste] and [n] CVs [attach, personal details removed].
Rank the candidates against the must-haves. For each: score out of 10, 2 strengths, 1 gap, and one question to ask in interview. Flag any CV the ranking may be unfair to (career gaps, non-standard paths).`,
'A person decides. Check the ranking isn\'t biased by age, gender, school or gaps.'),
j('people','Prepare interview questions and a scorecard','ChatGPT','Chat',10,'Each hire',[
'Paste the job post.','Use the prompt.','Use the same questions for every candidate.'],
`For a [role] at my [type of business], give me 6 interview questions, what a strong answer sounds like, one red flag for each, and a simple 1–5 scorecard with 4 criteria. Include one practical task they can do in 15 minutes.`,
'Questions are fair and legal to ask. Same scorecard for everyone.'),
j('people','Make a two-week onboarding plan','Claude','Chat',20,'Each new joiner',[
'List who the new person works with and what they must learn.','Use the prompt.','Give it to the new joiner and their buddy on day one.'],
`Create a first-two-weeks onboarding plan for a new [role] at my [type of business]. Day 1, days 2–5, week 2. For each step: what they learn, who teaches, how we check they've got it. Include a day-10 check-in with 3 questions.`,
'Names and responsibilities match your team.'),
j('people','Write an SOP from a voice note','ChatGPT','Chat',10,'Per process',[
'Ask your best person to explain the task out loud while they do it; record a voice note.','Upload or paste the transcript with the prompt.','Ask a new person to follow it and fix where they get stuck.'],
`Turn this explanation of how we do [task] into a numbered SOP: [paste transcript].
Include: purpose, who does it, steps, checks at each step, who approves, the 3 most common mistakes, and how long it should take. Plain words a new joiner understands.`,
'The person who does the job confirms every step.'),
j('people','Create a quick training quiz','ChatGPT','Chat',10,'Per SOP',[
'Paste an SOP or policy.','Use the prompt.','Run it with new joiners after week one.'],
`From this SOP [paste], write a 10-question quiz (mix of multiple choice and "what would you do if…") with the right answers and why. Focus on mistakes that cost money or upset customers.`,
'Answers match your current SOP.'),
j('people','Prepare for a hard conversation with a team member','Claude','Chat',10,'When needed',[
'Write down the facts (dates, what happened) and what you want to change.','Use the prompt.','Have the conversation in person, in private.'],
`I need to talk to a team member about [issue]. Facts: [facts].
Give me a short, respectful plan: how to open, the facts to share, the question to ask to hear their side, how to agree next steps, and what to write down afterwards. Kind and clear.`,
'Facts are documented and you listen to their side before deciding anything.'),
j('people','Write a fair performance review','ChatGPT','Chat',20,'Each review cycle',[
'Collect examples from the period: wins, misses, feedback.','Use the prompt.','Edit in your own words and discuss face to face.'],
`Help me write a performance review for a [role]. Examples from this period: [paste].
Structure: what went well (with examples), what to improve (specific, not personal), 3 goals for next period with how we measure them, and support I will give. Balanced and honest.`,
'Every point has a real example. Nothing is copied from the AI unread.'),
j('people','Make a staff rota that\'s fair','Google Sheets + ChatGPT','Recipe',30,'Weekly',[
'List staff, their available days, skills and hours needed per shift.','Use the prompt.','Share it in the team group and fix swaps by hand.'],
`Make next week's rota for my [type of business]. Shifts needed: [list]. Staff with availability, skills and max hours: [list].
Spread weekends and late shifts fairly, keep everyone within max hours, and make sure every shift has someone who can [key skill]. Output as a table, then list any shift you couldn't fill.`,
'Hours comply with labour rules where you operate. Staff confirm.'),
j('people','Write a one-page AI policy for your team','Claude','Chat',20,'Once, review every 6 months',[
'Use the book\'s traffic light: green (public), amber (orders, stock, supplier rates), red (personal data, bank details).','Use the prompt.','Read it to the team and have each person sign.'],
`Write a one-page AI policy for my [type of business] of [n] people.
Use a traffic light: Green = public information, any tool. Amber = orders, stock, supplier rates: company accounts only. Red = customer and staff personal data, bank details, anything confidential: never in a free or personal tool.
Add: every AI job has a named supervisor; a person approves anything sent to customers; no payment on a voice or chat alone; who to ask when unsure. Plain words.`,
'The owner signs and dates it. Recheck every six months.'),
j('people','Answer staff HR questions consistently','NotebookLM','Recipe',30,'Daily use',[
'Upload your leave policy, holiday list, payroll dates and handbook.','Share the notebook with your HR or office manager.','Update the documents when policies change.'],
`(Ask inside the notebook)
A staff member asks: "[question about leave, pay date, holidays, rules]". Answer only from the uploaded documents in under 60 words and quote the section. If not covered, say who to ask.`,
'Sensitive cases (pay disputes, health, discipline) go to a person, not the notebook.'),
j('people','Write a warm exit and handover checklist','ChatGPT','Chat',10,'When someone leaves',[
'Note the role and what they own.','Use the prompt.','Walk through it in their last week.'],
`Create an exit checklist for a [role] leaving my [type of business]: handover of tasks, customers and passwords (reset, not shared), equipment return, final pay items, knowledge to write down, and a short exit interview of 5 questions.`,
'Access is removed on the last day. Final pay follows your local rules.'),
j('people','Turn a team meeting into clear actions','Gemini or ChatGPT','Chat',5,'After each meeting',[
'Record the meeting (with consent) or photograph your notes.','Use the prompt.','Post the actions in the team group the same day.'],
`From these meeting notes [paste or attach photo], list every decision, every action with an owner and a due date, and open questions. Then write a 5-line message to the team summarising it.`,
'Owners agree to their tasks and dates.'),
];

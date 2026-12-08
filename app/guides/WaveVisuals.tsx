import type { ReactNode } from 'react';

type Step = { title: string; text: string };
type Spec = { caption: string; heroLabels: string[]; hero: ReactNode; steps: Step[]; flowCaption: string; flow: ReactNode };

function Hero({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg className="gx-hero-svg" viewBox="0 0 640 220" role="img" aria-label={label}>
      <rect width="640" height="220" fill="#F2F7F4" />
      {children}
      <circle cx="600" cy="28" r="8" fill="#C8862A" />
    </svg>
  );
}

function Box({ x, y, w, h, text }: { x: number; y: number; w: number; h: number; text: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="12" fill="#E3EFE8" stroke="#1E6138" strokeWidth="2" />
      <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" fill="#1E6138" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="600">{text}</text>
    </g>
  );
}

function Arrow({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return <path d={`M${x1} ${y} H${x2 - 8}`} stroke="#1E6138" strokeWidth="2" markerEnd="url(#gx-arrow)" fill="none" />;
}

function Flow({ label, boxes }: { label: string; boxes: string[] }) {
  const w = 132;
  const gap = 28;
  const start = 24;
  return (
    <>
    <svg className="gx-flow-svg" viewBox="0 0 640 120" role="img" aria-label={label}>
      <defs>
        <marker id="gx-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0 0 L8 4 L0 8 Z" fill="#1E6138" />
        </marker>
      </defs>
      <rect width="640" height="120" fill="#F2F7F4" rx="16" />
      {boxes.map((text, i) => {
        const x = start + i * (w + gap);
        return (
          <g key={text}>
            {i > 0 && <Arrow x1={x - gap + 4} x2={x} y={60} />}
            <Box x={x} y={36} w={w} h={48} text={text} />
          </g>
        );
      })}
    </svg>
    <ol className="gx-flow-html">
      {boxes.map((text, i) => (
        <li key={`${text}-${i}`}>
          {i > 0 ? <span className="gx-flow-arrow" aria-hidden="true">→</span> : null}
          <span className="gx-flow-box">{text}</span>
        </li>
      ))}
    </ol>
    </>
  );
}

function HeroMobile({ labels, label }: { labels: string[]; label: string }) {
  return (
    <div className="gx-hero-mobile">
      <span className="gx-hero-gold" aria-hidden="true" />
      <ol aria-label={label}>
        {labels.map((text, i) => (
          <li key={`${text}-${i}`}>
            {i > 0 ? <span className="gx-hero-arrow" aria-hidden="true">↓</span> : null}
            <span className={i === labels.length - 1 ? 'gx-hero-box gx-hero-box-last' : 'gx-hero-box'}>{text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

const specs: Record<string, Spec> = {
  'notebooklm-for-business': {
    caption: 'Your documents go in. A cited answer comes out. A person checks the page.',
    heroLabels: ['Documents', 'Notebook'],
    hero: (
      <Hero label="Documents feeding one notebook">
        <rect x="36" y="48" width="70" height="90" rx="6" fill="#fff" stroke="#1E6138" strokeWidth="2" />
        <rect x="118" y="36" width="70" height="102" rx="6" fill="#fff" stroke="#1E6138" strokeWidth="2" />
        <rect x="200" y="56" width="70" height="82" rx="6" fill="#fff" stroke="#1E6138" strokeWidth="2" />
        <path d="M280 100 H360" stroke="#1E6138" strokeWidth="2" />
        <rect x="370" y="40" width="150" height="130" rx="16" fill="#1E6138" />
        <text x="445" y="112" textAnchor="middle" fill="#fff" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">Notebook</text>
      </Hero>
    ),
    steps: [
      { title: 'Name the job', text: 'One question the notebook is for, not every file you own.' },
      { title: 'Add the sources', text: 'Three to ten current documents, each with a clear name.' },
      { title: 'Ask and open the page', text: 'If the citation does not say it, the answer does not go out.' },
      { title: 'Share one output', text: 'A staff note or an audio briefing, after a person has checked it.' },
    ],
    flowCaption: 'The company-brain flow: sources, notebook, cited answer, then a person.',
    flow: <Flow label="Sources to notebook to a cited answer to a person" boxes={['Sources', 'Notebook', 'Cited answer', 'Person']} />,
  },
  'context-engineering-business-context-file': {
    caption: 'One file, written once, used by every later chat.',
    heroLabels: ['Context file', 'Chat', 'Project'],
    hero: (
      <Hero label="One context file feeding later chats">
        <rect x="40" y="40" width="160" height="140" rx="16" fill="#1E6138" />
        <text x="120" y="118" textAnchor="middle" fill="#fff" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">Context file</text>
        <path d="M210 110 H300" stroke="#1E6138" strokeWidth="2" />
        <rect x="310" y="36" width="90" height="48" rx="10" fill="#fff" stroke="#1E6138" />
        <rect x="420" y="36" width="90" height="48" rx="10" fill="#fff" stroke="#1E6138" />
        <rect x="310" y="120" width="90" height="48" rx="10" fill="#fff" stroke="#1E6138" />
        <rect x="420" y="120" width="90" height="48" rx="10" fill="#fff" stroke="#1E6138" />
        <text x="355" y="66" textAnchor="middle" fill="#1E6138" fontSize="13" fontFamily="Inter, sans-serif">Chat</text>
        <text x="465" y="66" textAnchor="middle" fill="#1E6138" fontSize="13" fontFamily="Inter, sans-serif">Chat</text>
        <text x="355" y="150" textAnchor="middle" fill="#1E6138" fontSize="13" fontFamily="Inter, sans-serif">Project</text>
        <text x="465" y="150" textAnchor="middle" fill="#1E6138" fontSize="13" fontFamily="Inter, sans-serif">Project</text>
      </Hero>
    ),
    steps: [
      { title: 'Interview', text: 'One question at a time. Leave a blank rather than invent a fact.' },
      { title: 'Seven fields', text: 'Who, what, price band, problems, team, tone, always and never.' },
      { title: 'Two versions', text: 'A short note for settings. The full file for a Project.' },
      { title: 'Update the file', text: 'When a fact changes, change the file, not every prompt.' },
    ],
    flowCaption: 'Build the file once, then test it with a question only the file can answer.',
    flow: <Flow label="Interview to file to settings to a test" boxes={['Interview', 'File', 'Settings', 'Test']} />,
  },
  'ai-power-moves': {
    caption: 'Four moves, in order. Paste the line. It is not a hidden command.',
    heroLabels: ['Ask', 'Think', 'Build', 'Verify'],
    hero: (
      <Hero label="Four power moves in order">
        {['Ask', 'Think', 'Build', 'Verify'].map((word, i) => (
          <g key={word}>
            <rect x={40 + i * 150} y="60" width="120" height="90" rx="16" fill={i === 3 ? '#1E6138' : '#fff'} stroke="#1E6138" strokeWidth="2" />
            <text x={100 + i * 150} y="112" textAnchor="middle" fill={i === 3 ? '#fff' : '#1E6138'} fontFamily="Inter, sans-serif" fontSize="18" fontWeight="600">{word}</text>
          </g>
        ))}
      </Hero>
    ),
    steps: [
      { title: 'Ask', text: 'Interview me, then show the gaps, before any draft.' },
      { title: 'Think', text: 'Three routes, then a critique of the one you prefer.' },
      { title: 'Build', text: 'Fix the exact defect, or turn an approved answer into a template.' },
      { title: 'Verify', text: 'Simulate the customer, then say how you will know it worked.' },
    ],
    flowCaption: 'The shortcut sequence. Use one move, not all twelve, on a small job.',
    flow: <Flow label="Ask, think, build, verify" boxes={['Ask', 'Think', 'Build', 'Verify']} />,
  },
  'claude-skills-for-business': {
    caption: 'Teach the job once. The next month starts from the skill, not from a blank chat.',
    heroLabels: ['Recipe', 'Skill', 'Again'],
    hero: (
      <Hero label="A recipe saved as a skill and run again">
        <rect x="36" y="48" width="150" height="120" rx="14" fill="#fff" stroke="#1E6138" strokeWidth="2" />
        <text x="111" y="116" textAnchor="middle" fill="#1E6138" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">Recipe</text>
        <path d="M196 108 H280" stroke="#1E6138" strokeWidth="2" />
        <rect x="290" y="48" width="150" height="120" rx="14" fill="#1E6138" />
        <text x="365" y="116" textAnchor="middle" fill="#fff" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">Skill</text>
        <path d="M450 108 H520" stroke="#1E6138" strokeWidth="2" />
        <rect x="530" y="70" width="80" height="76" rx="12" fill="#E3EFE8" stroke="#1E6138" />
        <text x="570" y="114" textAnchor="middle" fill="#1E6138" fontSize="13" fontFamily="Inter, sans-serif">Again</text>
      </Hero>
    ),
    steps: [
      { title: 'Pick one job', text: 'A task that must look the same every week.' },
      { title: 'Write the recipe', text: 'Inputs, steps, format, always, never, and one example.' },
      { title: 'Save the skill', text: 'Ask for the skill file, then read it before you trust it.' },
      { title: 'Run and check', text: 'Next month, same format. A missing figure stays missing.' },
    ],
    flowCaption: 'A skill is a procedure. The context file is who you are. They are different.',
    flow: <Flow label="Recipe to skill to the next run to a check" boxes={['Recipe', 'Skill', 'Next run', 'Check']} />,
  },
  'safe-ai-for-teams-dpdp': {
    caption: 'Sort the paste first. A person still reads anything that leaves the building.',
    heroLabels: ['Green', 'Amber', 'Red', 'Person'],
    hero: (
      <Hero label="Three lights before a person checks">
        <circle cx="120" cy="110" r="36" fill="#1E6138" />
        <text x="120" y="116" textAnchor="middle" fill="#fff" fontSize="14" fontFamily="Inter, sans-serif">Green</text>
        <circle cx="250" cy="110" r="36" fill="#E7D3B0" stroke="#1E6138" />
        <text x="250" y="116" textAnchor="middle" fill="#14241A" fontSize="14" fontFamily="Inter, sans-serif">Amber</text>
        <circle cx="380" cy="110" r="36" fill="#F0D4D4" stroke="#1E6138" />
        <text x="380" y="116" textAnchor="middle" fill="#14241A" fontSize="14" fontFamily="Inter, sans-serif">Red</text>
        <path d="M430 110 H500" stroke="#1E6138" strokeWidth="2" />
        <rect x="510" y="78" width="90" height="64" rx="12" fill="#1E6138" />
        <text x="555" y="116" textAnchor="middle" fill="#fff" fontSize="14" fontFamily="Inter, sans-serif">Person</text>
      </Hero>
    ),
    steps: [
      { title: 'Green', text: 'Catalogues, price lists, and text you would show a buyer.' },
      { title: 'Amber', text: 'A name and a phone number, only for that task, then out.' },
      { title: 'Red', text: 'Bank details, Aadhaar, passwords. They are never pasted.' },
      { title: 'A person checks', text: 'Anything for a customer, a court, a bank, or a portal.' },
    ],
    flowCaption: 'The house rule, then the Act. This page quotes the law. It does not apply it for you.',
    flow: <Flow label="Sort, strip, draft, then a person checks" boxes={['Sort', 'Strip', 'Draft', 'Person']} />,
  },
  'ai-for-retail': {
    caption: 'The draft can be fast. The price still comes from your rate card.',
    heroLabels: ['Shop draft', 'Rate card'],
    hero: (
      <Hero label="A shop draft checked against the rate card">
        <rect x="40" y="50" width="180" height="120" rx="16" fill="#fff" stroke="#1E6138" strokeWidth="2" />
        <text x="130" y="118" textAnchor="middle" fill="#1E6138" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">Shop draft</text>
        <path d="M230 110 H310" stroke="#1E6138" strokeWidth="2" />
        <rect x="320" y="50" width="180" height="120" rx="16" fill="#1E6138" />
        <text x="410" y="118" textAnchor="middle" fill="#fff" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">Rate card</text>
      </Hero>
    ),
    steps: [
      { title: 'Reply', text: 'The questions customers already ask, in your language.' },
      { title: 'Catalogue', text: 'One notebook of the files the floor actually uses.' },
      { title: 'Caption', text: 'One real product. No price the card does not show.' },
      { title: 'A person sends', text: 'Nothing goes to the customer until someone reads it.' },
    ],
    flowCaption: 'A shop fact becomes a draft, then a check, then a message you would sign.',
    flow: <Flow label="Fact to draft to a price check to send" boxes={['Fact', 'Draft', 'Price check', 'Send']} />,
  },
  'ai-for-apparel-businesses': {
    caption: 'Directions on screen. Cloth is cut only after a person chooses.',
    heroLabels: ['On screen', 'Choose', 'Cut'],
    hero: (
      <Hero label="From a direction on screen to cloth that is cut">
        <rect x="36" y="56" width="140" height="110" rx="14" fill="#fff" stroke="#1E6138" strokeWidth="2" />
        <text x="106" y="118" textAnchor="middle" fill="#1E6138" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="600">On screen</text>
        <path d="M186 110 H250" stroke="#1E6138" strokeWidth="2" />
        <rect x="260" y="56" width="140" height="110" rx="14" fill="#E3EFE8" stroke="#1E6138" strokeWidth="2" />
        <text x="330" y="118" textAnchor="middle" fill="#1E6138" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="600">Choose</text>
        <path d="M410 110 H470" stroke="#1E6138" strokeWidth="2" />
        <rect x="480" y="56" width="120" height="110" rx="14" fill="#1E6138" />
        <text x="540" y="118" textAnchor="middle" fill="#fff" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="600">Cut</text>
      </Hero>
    ),
    steps: [
      { title: 'Directions', text: 'Prints and colourways to accept or reject. Not a sample.' },
      { title: 'Tech pack', text: 'A first draft. Every measurement you did not supply stays blank.' },
      { title: 'Catalogue line', text: 'Two lines from facts you typed. No invented fabric or rate.' },
      { title: 'A person decides', text: 'Fit, finish, and the rate card stay with your team.' },
    ],
    flowCaption: 'Screen first, then a choice, then cloth. The last decision is human.',
    flow: <Flow label="Idea to screen to a choice to cutting cloth" boxes={['Idea', 'Screen', 'Choose', 'Cut']} />,
  },
  'how-to-make-ai-videos-for-business': {
    caption: 'One job, one shot, several versions, then a check against the real product.',
    heroLabels: ['One shot', 'Versions', 'Keep'],
    hero: (
      <Hero label="One shot becomes several versions and one is kept">
        <rect x="36" y="58" width="120" height="100" rx="14" fill="#fff" stroke="#1E6138" strokeWidth="2" />
        <text x="96" y="114" textAnchor="middle" fill="#1E6138" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="600">One shot</text>
        <path d="M166 108 H230" stroke="#1E6138" strokeWidth="2" />
        <rect x="240" y="40" width="90" height="50" rx="10" fill="#E3EFE8" stroke="#1E6138" />
        <rect x="240" y="100" width="90" height="50" rx="10" fill="#E3EFE8" stroke="#1E6138" />
        <rect x="340" y="70" width="90" height="50" rx="10" fill="#E3EFE8" stroke="#1E6138" />
        <path d="M440 108 H500" stroke="#1E6138" strokeWidth="2" />
        <rect x="510" y="58" width="100" height="100" rx="14" fill="#1E6138" />
        <text x="560" y="114" textAnchor="middle" fill="#fff" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="600">Keep</text>
      </Hero>
    ),
    steps: [
      { title: 'Pick the job', text: 'One video does one job: show the product, welcome a visitor, or mark a day.' },
      { title: 'Write one shot', text: 'Camera, subject, action, setting, and the light. Then stop.' },
      { title: 'Generate several', text: 'Keep the version where the product or the place is still true.' },
      { title: 'Check, then edit', text: 'Add the logo and the words in a normal editor, not inside the model.' },
    ],
    flowCaption: 'The six-step path, drawn as four decisions you can see.',
    flow: <Flow label="Job to shot to versions to a check" boxes={['Job', 'Shot', 'Versions', 'Check']} />,
  },
  'claude-vs-chatgpt-vs-gemini-for-business': {
    caption: 'No ranking. Pick by the job, then test on your own work.',
    heroLabels: ['ChatGPT', 'Claude', 'Gemini', 'Test'],
    hero: (
      <Hero label="Three tools side by side and a test you run">
        {['ChatGPT', 'Claude', 'Gemini'].map((name, i) => (
          <g key={name}>
            <rect x={40 + i * 150} y="55" width="130" height="110" rx="16" fill="#fff" stroke="#1E6138" strokeWidth="2" />
            <text x={105 + i * 150} y="118" textAnchor="middle" fill="#1E6138" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">{name}</text>
          </g>
        ))}
        <rect x="490" y="70" width="110" height="80" rx="14" fill="#1E6138" />
        <text x="545" y="116" textAnchor="middle" fill="#fff" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">Test</text>
      </Hero>
    ),
    steps: [
      { title: 'Name the job', text: 'Writing, a long document, a sheet, or an image. One job at a time.' },
      { title: 'Read the vendor page', text: 'A feature claim on this page is tied to that vendor’s own help.' },
      { title: 'Run your test', text: 'Three of your real tasks, in the tool you already have open.' },
      { title: 'Keep what fits', text: 'More than one tool is normal. This page does not crown a winner.' },
    ],
    flowCaption: 'A job, a test on your own work, then the tool you keep for that job.',
    flow: <Flow label="Job to a vendor page to your test to the tool you keep" boxes={['Job', 'Vendor page', 'Your test', 'Keep']} />,
  },
  'ai-for-excel': {
    caption: 'Describe the columns, ask for the formula, then check the maths yourself.',
    heroLabels: ['Sheet', 'Formula', 'Check'],
    hero: (
      <Hero label="A sheet, a formula, and a hand check">
        <rect x="36" y="48" width="200" height="120" rx="12" fill="#fff" stroke="#1E6138" strokeWidth="2" />
        {[0, 1, 2].map(row => (
          <g key={row}>
            <rect x="48" y={62 + row * 32} width="50" height="24" fill="#E3EFE8" />
            <rect x="102" y={62 + row * 32} width="50" height="24" fill="#E3EFE8" />
            <rect x="156" y={62 + row * 32} width="64" height="24" fill="#E3EFE8" />
          </g>
        ))}
        <path d="M250 108 H320" stroke="#1E6138" strokeWidth="2" />
        <rect x="330" y="58" width="140" height="100" rx="14" fill="#1E6138" />
        <text x="400" y="114" textAnchor="middle" fill="#fff" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">Formula</text>
        <rect x="490" y="70" width="110" height="76" rx="12" fill="#fff" stroke="#1E6138" strokeWidth="2" />
        <text x="545" y="114" textAnchor="middle" fill="#1E6138" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="600">Check</text>
      </Hero>
    ),
    steps: [
      { title: 'Name the columns', text: 'Say what each column is, and give three sample rows, not the whole file.' },
      { title: 'Ask for the formula', text: 'The result you want, the formula, and a one-line explanation.' },
      { title: 'Hand-check it', text: 'Type the formula on a row you can do yourself. The model does not sign the sheet.' },
      { title: 'Strip what is sensitive', text: 'Names, account numbers and amounts that identify a person stay out.' },
    ],
    flowCaption: 'Columns, a formula, a check, then you decide whether it stays in the workbook.',
    flow: <Flow label="Columns to a formula to a check to you" boxes={['Columns', 'Formula', 'Check', 'You']} />,
  },
  'ai-for-chartered-accountants': {
    caption: 'Draft, summarise, check and explain. You still sign what is filed.',
    heroLabels: ['Draft', 'Source', 'You sign'],
    hero: (
      <Hero label="A draft beside the source, and a person who signs">
        <rect x="40" y="50" width="160" height="120" rx="14" fill="#fff" stroke="#1E6138" strokeWidth="2" />
        <text x="120" y="118" textAnchor="middle" fill="#1E6138" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">Draft</text>
        <rect x="230" y="50" width="160" height="120" rx="14" fill="#E3EFE8" stroke="#1E6138" strokeWidth="2" />
        <text x="310" y="118" textAnchor="middle" fill="#1E6138" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">Source</text>
        <rect x="430" y="60" width="160" height="100" rx="14" fill="#1E6138" />
        <text x="510" y="118" textAnchor="middle" fill="#fff" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">You sign</text>
      </Hero>
    ),
    steps: [
      { title: 'Draft and explain', text: 'Emails, summaries and a note on numbers you have already checked.' },
      { title: 'Strip the file', text: 'PAN, Aadhaar, account numbers, and names where a code will do.' },
      { title: 'Do not let it decide', text: 'A filed return, a legal position, or a figure with no source stays with you.' },
      { title: 'Keep the working', text: 'Source, prompt and reply stay with the file. The reply is a draft until you tick it.' },
    ],
    flowCaption: 'Strip what the task does not need, draft from the source, then you sign.',
    flow: <Flow label="Strip, draft, check the source, then you sign" boxes={['Strip', 'Draft', 'Source', 'You sign']} />,
  },
  'chatgpt-photo-editing-prompts': {
    caption: 'Say what must stay, then the one change, then how the picture should finish.',
    heroLabels: ['Stay', 'Change', 'Finish'],
    hero: (
      <Hero label="A photo with what stays locked and one change allowed">
        <rect x="48" y="40" width="200" height="140" rx="12" fill="#fff" stroke="#1E6138" strokeWidth="2" />
        <circle cx="148" cy="100" r="36" fill="#E3EFE8" stroke="#1E6138" strokeWidth="2" />
        <text x="148" y="106" textAnchor="middle" fill="#1E6138" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="600">Stay</text>
        <path d="M260 110 H330" stroke="#1E6138" strokeWidth="2" />
        <rect x="340" y="55" width="120" height="110" rx="14" fill="#1E6138" />
        <text x="400" y="118" textAnchor="middle" fill="#fff" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">Change</text>
        <rect x="480" y="55" width="120" height="110" rx="14" fill="#fff" stroke="#1E6138" strokeWidth="2" />
        <text x="540" y="118" textAnchor="middle" fill="#1E6138" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">Finish</text>
      </Hero>
    ),
    steps: [
      { title: 'Keep', text: 'Face, product, pose or label. Say it before you say what may change.' },
      { title: 'Change one thing', text: 'Light, background, crop or one colour. One change is easier to undo.' },
      { title: 'Finish', text: 'The look and the shape of the frame, still without redrawing the subject.' },
      { title: 'Compare', text: 'Put the result next to the original at full size before you publish it.' },
    ],
    flowCaption: 'The keep, change, finish formula, then a comparison with the original.',
    flow: <Flow label="Keep, change, finish, then compare" boxes={['Keep', 'Change', 'Finish', 'Compare']} />,
  },
  'complete-claude-ai-guide': {
    caption: 'One job, one place to keep it, a prompt, then a check.',
    heroLabels: ['Job', 'Project', 'Check'],
    hero: (
      <Hero label="A job kept in a project, then checked">
        <rect x="40" y="55" width="140" height="110" rx="14" fill="#fff" stroke="#1E6138" strokeWidth="2" />
        <text x="110" y="118" textAnchor="middle" fill="#1E6138" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">Job</text>
        <rect x="220" y="55" width="160" height="110" rx="14" fill="#1E6138" />
        <text x="300" y="118" textAnchor="middle" fill="#fff" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">Project</text>
        <rect x="420" y="55" width="170" height="110" rx="14" fill="#E3EFE8" stroke="#1E6138" strokeWidth="2" />
        <text x="505" y="118" textAnchor="middle" fill="#1E6138" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">Check</text>
      </Hero>
    ),
    steps: [
      { title: 'Pick the tool', text: 'The one that already sits next to the files you use each day.' },
      { title: 'One project', text: 'Instructions and a few files for one recurring job, not for everything.' },
      { title: 'A prompt', text: 'The facts you have. The model does not invent the missing ones.' },
      { title: 'A person checks', text: 'Numbers, names and anything a customer will see.' },
    ],
    flowCaption: 'How an owner uses ChatGPT, Claude or Gemini: the job, the project, the prompt, the check.',
    flow: <Flow label="Job to project to prompt to a check" boxes={['Job', 'Project', 'Prompt', 'Check']} />,
  },
};

export default function WaveVisuals({ slug, part = 'all' }: { slug: string; part?: 'all' | 'flow' }) {
  const spec = specs[slug];
  if (!spec) return null;
  if (part === 'flow') {
    return (
      <figure className="gx-flow">
        {spec.flow}
        <figcaption>{spec.flowCaption}</figcaption>
      </figure>
    );
  }
  return (
    <div className="gx-visuals">
      <figure className="gx-hero">
        {spec.hero}
        <HeroMobile labels={spec.heroLabels} label={spec.caption} />
        <figcaption>{spec.caption}</figcaption>
      </figure>
      <ol className="gx-steps">
        {spec.steps.map((step, index) => (
          <li key={step.title}>
            <strong><span className="n">{index + 1}</span>{step.title}</strong>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
      <figure className="gx-flow">
        {spec.flow}
        <figcaption>{spec.flowCaption}</figcaption>
      </figure>
    </div>
  );
}

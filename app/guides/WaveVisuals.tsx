import type { ReactNode } from 'react';

type Step = { title: string; text: string };
type Spec = { caption: string; hero: ReactNode; steps: Step[]; flowCaption: string; flow: ReactNode };

function Hero({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 640 220" role="img" aria-label={label}>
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
  return <path d={`M${x1} ${y} H${x2 - 8} l-1 0`} stroke="#1E6138" strokeWidth="2" markerEnd="url(#gx-arrow)" fill="none" />;
}

function Flow({ label, boxes }: { label: string; boxes: string[] }) {
  const w = 132;
  const gap = 28;
  const start = 24;
  return (
    <svg viewBox="0 0 640 120" role="img" aria-label={label}>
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
  );
}

const specs: Record<string, Spec> = {
  'notebooklm-for-business': {
    caption: 'Your documents go in. A cited answer comes out. A person checks the page.',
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
};

export default function WaveVisuals({ slug }: { slug: string }) {
  const spec = specs[slug];
  if (!spec) return null;
  return (
    <div className="gx-visuals">
      <figure className="gx-hero">
        {spec.hero}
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

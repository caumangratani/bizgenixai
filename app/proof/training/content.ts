// Proof of training: links to our own public posts and reels (Instagram, @umangratani.ai).
// Labels, dates, venues and head-counts follow the live /proof hub built by the SEO desk on 6 Dec 2026, which took them
// from each post's caption. Do not change a figure here without changing the hub. No logos, no client results.
const ig = (path: string) => `https://www.instagram.com/${path}/`;

export type ProofItem = { label: string; note?: string; href: string };
export type ProofGroup = { id: string; title: string; intro: string; items: ProofItem[] };

export const trainingGroups: ProofGroup[] = [
  {
    id: 'scale-with-ai',
    title: 'Scale With AI: our own events for business owners.',
    intro: 'One-day, in-person AI workshops for business owners, run by Bizgenix AI in four cities.',
    items: [
      { label: 'Ahmedabad, 5th edition', note: '31 October 2026, Hyatt Ahmedabad. 300+ attendees', href: ig('reel/DfZryzgoKhL') },
      { label: 'Vadodara', note: '22 August 2026, Hyatt Place Vadodara. Nearly 150 people', href: ig('p/Dcf2U90E_Im') },
      { label: 'Mumbai', note: '2 May 2026, Radisson Mumbai Goregaon. 350+ business owners', href: ig('reel/DYICllWonKz') },
      { label: 'Surat', note: '28 February 2026. 210+ business owners', href: ig('p/DVYQcR1D0EN') },
      { label: 'Ahmedabad, first edition', note: '10 January 2026, Science City. 100+ people', href: ig('p/DTa3g_XiBpr') },
      { label: 'Ahmedabad invite reel', note: 'A look back at the earlier editions', href: ig('reel/Dew7qj7IA1x') },
    ],
  },
  {
    id: 'corporate-training',
    title: 'Corporate AI training delivered.',
    intro: 'In-house sessions for company teams, on their own work.',
    items: [
      { label: 'Precihole Group', note: '100+ people. Posted 18 October 2026', href: ig('reel/Den_74aN1S5') },
      { label: 'Kalamandir Jewellers, Surat', note: '150 people. 19 September 2026', href: ig('p/DdeJ5YnFAu9') },
      { label: 'Lilac Insights, Navi Mumbai', note: 'Management training. 2 June 2026', href: ig('reel/DZAmbCuyyzV') },
      { label: 'SJ Sangath Group, GIFT City', note: 'Level 2 session with the MD and team. 18 February 2026', href: ig('reel/DU5bej9iIg_') },
    ],
  },
  {
    id: 'associations',
    title: 'Associations and business networks.',
    intro: 'Sessions for industry bodies and business communities.',
    items: [
      { label: 'CMAI, Mumbai', note: '3 June 2026. 600+ apparel professionals', href: ig('reel/DZKTU_JNYzQ') },
      { label: 'RAI with CMAI: AI for MSMEs masterclass', note: 'Posted 27 September 2026', href: ig('p/Ddx4gjpkzu3') },
      { label: 'AI Summit, Gurugram, with RAI and CMAI', note: '7 September 2026. Hosted by Gurgaon Vyapar Mandal', href: ig('p/DdeJ5YnFAu9') },
      { label: 'JITO Pune, Skillthon', note: 'Three-hour session. 26 April 2026', href: ig('reel/DXl81oxCDp9') },
      { label: 'BNI Ahmedabad, Vinci chapter', note: '26 February 2026', href: ig('reel/DVNXbtGCKtG') },
    ],
  },
  {
    id: 'professional-bodies',
    title: 'Professional bodies.',
    intro: 'Full-day AI workshops for ICAI members in 2026, in the AICA Level 1 programme.',
    items: [
      { label: 'Gandhinagar', note: 'AICA Level 1, 60+ participants. Posted 6 April 2026', href: ig('reel/DWyVsgeE8id') },
      { label: 'Surat', note: 'AICA Level 1 workshop at the Surat Branch of WIRC of ICAI. Posted 29 May 2026', href: ig('reel/DY7aVeJodHi') },
      { label: 'Jamnagar', note: 'Full-day AI workshop. Posted 17 June 2026', href: ig('reel/DZmEfZloQk7') },
    ],
  },
  {
    id: 'testimonials',
    title: 'What participants say.',
    intro: 'Participants on camera, at the end of the day.',
    items: [
      { label: 'Vadodara participants', href: ig('reel/DdWVykmIHxg') },
      { label: 'Mumbai participants, part 2', href: ig('reel/DZ99ntZNiVT') },
      { label: 'Mumbai participants, part 1', href: ig('reel/DYWNP3Goeea') },
      { label: 'Surat participants', href: ig('reel/DWInXqiCDtN') },
      { label: 'Ahmedabad participants', href: ig('reel/DT9_qntD97D') },
    ],
  },
];

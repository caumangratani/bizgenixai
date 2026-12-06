// Proof of training. Every item points to our own public video or post (YouTube and Instagram, @umangratani.ai).
// Dates, venues and head-counts follow the live /proof hub and the desk's design brief of 6 Dec 2026, which took them
// from each post's caption. Do not change a figure here without changing the hub. No logos, no client results, no prices.
// YouTube ids were checked against the video titles on 6 Dec 2026.
const ig = (path: string) => `https://www.instagram.com/${path}/`;

export type EventItem = { date: string; city: string; venue: string; count: string; youtube: string; videoTitle: string; instagram: string; page?: string };
export type Session = { org: string; place: string; text: string; youtube?: string; videoTitle?: string; photo?: { src: string; alt: string; pos?: string }; instagram: string; tag: string };

export const events: EventItem[] = [
  { date: '31 October 2026', city: 'Ahmedabad, 5th edition', venue: 'Hyatt Ahmedabad', count: '300+ attendees', youtube: 'LW5W4j4eRZo', videoTitle: 'AI Workshop in Ahmedabad for Business Owners, 31 October 2026, Hyatt', instagram: ig('reel/DfZryzgoKhL'), page: '/scale-with-ai/ahmedabad-october-2026' },
  { date: '22 August 2026', city: 'Vadodara', venue: 'Hyatt Place Vadodara', count: 'Nearly 150 people', youtube: 'DhA-d-F3fo4', videoTitle: 'AI Workshop in Vadodara for Business Owners, 22 August 2026', instagram: ig('p/Dcf2U90E_Im'), page: '/scale-with-ai/vadodara-august-2026' },
  { date: '2 May 2026', city: 'Mumbai', venue: 'Radisson Mumbai Goregaon', count: '350+ business owners', youtube: 'cNiD5Wpuz8k', videoTitle: 'AI Training for Business Owners in Mumbai, 2 May 2026', instagram: ig('reel/DYICllWonKz'), page: '/scale-with-ai/mumbai-may-2026' },
  { date: '28 February 2026', city: 'Surat', venue: '', count: '210+ business owners', youtube: 'QsszN925EZY', videoTitle: 'AI Workshop for Business Owners in Surat, 28 February 2026', instagram: ig('p/DVYQcR1D0EN'), page: '/scale-with-ai/surat-february-2026' },
  { date: '10 January 2026', city: 'Ahmedabad, first edition', venue: 'Science City, Ahmedabad', count: '100+ people', youtube: '0J5ydk8jNXw', videoTitle: 'AI Workshop for Business Owners in Ahmedabad, first edition, 10 January 2026', instagram: ig('p/DTa3g_XiBpr') },
];

export const corporate: Session[] = [
  { tag: 'Leadership team', org: 'SJ Sangath Group', place: 'GIFT City · 18 February 2026', text: 'Level 2 session with the MD and the leadership team.', youtube: 'gWMdvgxzlRo', videoTitle: 'Corporate AI Training for Leadership Team, SJ Sangath Group, GIFT City, February 2026', instagram: ig('reel/DU5bej9iIg_') },
  { tag: 'Management', org: 'Lilac Insights', place: 'Navi Mumbai · 2 June 2026', text: 'Management training on using AI in day-to-day work.', photo: { src: '/corporate-training/lialac-insight-group.png', alt: 'Team at Lilac Insights after the AI training in Navi Mumbai, 2 June 2026', pos: 'center 30%' }, instagram: ig('reel/DZAmbCuyyzV') },
  { tag: 'Company-wide', org: 'Precihole Group', place: 'Posted 18 October 2026', text: 'AI training for 100+ people across the group.', instagram: ig('reel/Den_74aN1S5') },
  { tag: 'Retail team', org: 'Kalamandir Jewellers', place: 'Surat · 19 September 2026', text: 'AI training for 150 people.', instagram: ig('p/DdeJ5YnFAu9') },
];

export const associations: Session[] = [
  { tag: 'Apparel industry', org: 'CMAI', place: 'Mumbai · 3 June 2026', text: 'Masterclass for 600+ apparel professionals.', youtube: 'sOXXUzSpSQU', videoTitle: 'Full CMAI Masterclass, Mumbai, 3 June 2026', instagram: ig('reel/DZKTU_JNYzQ') },
  { tag: 'Retail', org: 'RAI with CMAI', place: 'JW Marriott Mumbai Sahar · 23 September 2026', text: 'ReTechCon 2026 masterclass on AI for MSMEs, Retailers Association of India with CMAI.', youtube: 'Z85WdZrzRRA', videoTitle: 'MSME AI Training at ReTechCon 2026, Mumbai', instagram: ig('p/Ddx4gjpkzu3') },
  { tag: 'Business community', org: 'JITO Pune', place: 'Pune · 25–26 April 2026', text: 'Skillathon: a three-hour session for business leaders.', youtube: 'm68_ZVoNhD4', videoTitle: 'AI Training for Business Leaders, JITO Pune, April 2026', instagram: ig('reel/DXl81oxCDp9') },
  { tag: 'Business network', org: 'BNI Ahmedabad, Vinci chapter', place: 'Ahmedabad · 26 February 2026', text: 'AI for business talk to the chapter.', youtube: '1FexSCTJxVY', videoTitle: 'AI for Business Talk at BNI Vinci, Ahmedabad, February 2026', instagram: ig('reel/DVNXbtGCKtG') },
  { tag: 'Trade body', org: 'AI Summit, Gurugram', place: 'Gurugram · 7 September 2026', text: 'With RAI and CMAI, hosted by Gurgaon Vyapar Mandal.', photo: { src: '/corporate-training/amog-group.png', alt: 'Dr. CA Umang Ratani on stage at the AI Summit in Gurugram, 7 September 2026', pos: 'center 88%' }, instagram: ig('p/DdeJ5YnFAu9') },
];

// Past sessions, stated plainly. No logo, no partner wording.
export const professionalBodies = [
  { place: 'Gandhinagar', text: 'Full-day AICA Level 1 workshop for ICAI members, 60+ participants. Posted 6 April 2026.', href: ig('reel/DWyVsgeE8id') },
  { place: 'Surat', text: 'AICA Level 1 workshop at the Surat Branch of WIRC of ICAI. Posted 29 May 2026.', href: ig('reel/DY7aVeJodHi') },
  { place: 'Jamnagar', text: 'Full-day AI workshop for ICAI members. Posted 17 June 2026.', href: ig('reel/DZmEfZloQk7') },
];

export const voiceVideos = [
  { youtube: 'MbAg0cZmbCM', title: 'What business owners say after the workshop', place: 'Scale With AI participants' },
  { youtube: 'kaSbVX7JeY8', title: 'Vadodara participants', place: 'Vadodara · 22 August 2026' },
];
export const voiceReels = [
  { title: 'Mumbai participants, part 1', place: 'Mumbai · 2 May 2026', href: ig('reel/DYWNP3Goeea') },
  { title: 'Mumbai participants, part 2', place: 'Mumbai · 2 May 2026', href: ig('reel/DZ99ntZNiVT') },
  { title: 'Surat participants', place: 'Surat · 28 February 2026', href: ig('reel/DWInXqiCDtN') },
  { title: 'Ahmedabad participants', place: 'Ahmedabad · 10 January 2026', href: ig('reel/DT9_qntD97D') },
];

export const clientNames = ['CMAI', 'RAI (ReTechCon)', 'Precihole', 'Kalamandir Jewellers', 'SJ Sangath Group', 'Lilac Insights', 'JITO Pune', 'Amog Group', 'BNI Ahmedabad', 'Gurgaon Vyapar Mandal'];
export const cities = 'Ahmedabad · Surat · Mumbai · Vadodara · Pune · Gurugram · GIFT City · Navi Mumbai';

// Proof of work: links to our own public posts and reels (Instagram, @umangratani.ai), sent by Umang on 6 Dec 2026.
// Rules: real posts only; a figure appears only where Umang gave it or it is already on the site; no client results.
// The label-to-link mapping follows the order of Umang's messages and still needs a check against each post
// (the proof library thread is dating and verifying them). ICAI/AICA workshop reels are held back until Umang decides.
const ig = (path: string) => `https://www.instagram.com/${path}/`;

export type ProofItem = { label: string; note?: string; href: string };
export type ProofGroup = { id: string; title: string; intro: string; items: ProofItem[] };

export const proofGroups: ProofGroup[] = [
  {
    id: 'corporate-training',
    title: 'Corporate training and industry sessions.',
    intro: 'Sessions for company teams and industry bodies, led by our founder, Umang Ratani.',
    items: [
      { label: 'CMAI, Mumbai', note: 'AI leadership session for 600+ apparel professionals, 3 June 2026', href: ig('reel/DZKTU_JNYzQ') },
      { label: 'RAI (Retailers Association of India)', note: 'Industry session', href: ig('p/Ddx4gjpkzu3') },
      { label: 'AI Summit, Gurugram, and Kalamandir Jewellers, Surat', note: 'With the Dainik Jagran report on the Gurugram summit', href: ig('p/DdeJ5YnFAu9') },
      { label: 'Precihole', note: 'Corporate AI workshops', href: ig('reel/Den_74aN1S5') },
      { label: 'Lilac Insights', note: 'Corporate AI training', href: ig('reel/DZAmbCuyyzV') },
      { label: 'SJ Sangath Group', note: 'Training with the MD and team', href: ig('reel/DU5bej9iIg_') },
      { label: 'JITO', note: 'AI session for 300 business leaders', href: ig('reel/DXl81oxCDp9') },
      { label: 'BNI Ahmedabad, Vinci chapter', note: 'AI session for members', href: ig('reel/DVNXbtGCKtG') },
    ],
  },
  {
    id: 'scale-with-ai',
    title: 'Scale With AI: our own events for business owners.',
    intro: 'One-day, in-person AI workshops for business owners, run by Bizgenix AI.',
    items: [
      { label: 'The first event', note: '120+ people', href: ig('p/DTa3g_XiBpr') },
      { label: 'Surat', note: '200+ people, 28 February 2026', href: ig('p/DVYQcR1D0EN') },
      { label: 'Mumbai', note: '250+ business owners, 2 May 2026', href: ig('reel/DYICllWonKz') },
      { label: 'Vadodara', note: '250+ business owners, 22 August 2026', href: ig('p/Dcf2U90E_Im') },
      { label: 'Ahmedabad', note: '350+ business owners, 31 October 2026', href: ig('reel/DfZryzgoKhL') },
      { label: 'All our events in one reel', href: ig('reel/Dew7qj7IA1x') },
    ],
  },
  {
    id: 'testimonials',
    title: 'What participants say.',
    intro: 'Video testimonials recorded at our sessions.',
    items: [
      { label: 'Participant testimonial 1', href: ig('reel/DT9_qntD97D') },
      { label: 'Participant testimonial 2', href: ig('reel/DWInXqiCDtN') },
      { label: 'Participant testimonial 3', href: ig('reel/DYWNP3Goeea') },
      { label: 'Participant testimonial 4', href: ig('reel/DZ99ntZNiVT') },
      { label: 'Participant testimonial 5', href: ig('reel/DdWVykmIHxg') },
    ],
  },
  {
    id: 'reels',
    title: 'Reels from the events.',
    intro: 'Short clips from the rooms.',
    items: [
      { label: 'Event reel 1', href: ig('reel/Dc5wxE9tVeo') },
      { label: 'Event reel 2', href: ig('reel/DYj-Gf5oIEF') },
      { label: 'Event reel 3', href: ig('reel/DbYKzd0tjIX') },
      { label: 'Event reel 4', href: ig('reel/DfHghaioXF4') },
      { label: 'Event reel 5', href: ig('reel/DdOo6GFoU4I') },
    ],
  },
  {
    id: 'launches',
    title: 'Product launch.',
    intro: 'Where we showed our own product to the people who would use it.',
    items: [
      { label: 'Growth Intelligence launch event', note: '100+ people', href: ig('p/DeTZyXuILmr') },
    ],
  },
];

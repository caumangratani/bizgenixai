/** Pages that get the hero, step cards and flow diagram. */
export const visualSlugs = new Set([
  'notebooklm-for-business',
  'context-engineering-business-context-file',
  'ai-power-moves',
  'claude-skills-for-business',
  'safe-ai-for-teams-dpdp',
  'ai-for-retail',
  'ai-for-apparel-businesses',
  'how-to-make-ai-videos-for-business',
  'claude-vs-chatgpt-vs-gemini-for-business',
  'ai-for-excel',
  'ai-for-chartered-accountants',
  'chatgpt-photo-editing-prompts',
]);

/** Wave 2 pages get the premium visual system. Wave 1 and wave 2 both get the byline and the gated PDF. */
export const wave2Slugs = new Set([
  'notebooklm-for-business',
  'context-engineering-business-context-file',
  'ai-power-moves',
  'claude-skills-for-business',
  'safe-ai-for-teams-dpdp',
  'ai-for-retail',
  'ai-for-apparel-businesses',
]);

export const clusterSlugs = new Set([
  ...wave2Slugs,
  'how-to-make-ai-videos-for-business',
  'claude-vs-chatgpt-vs-gemini-for-business',
  'ai-for-excel',
  'ai-for-chartered-accountants',
  'chatgpt-photo-editing-prompts',
  'complete-claude-ai-guide',
]);

export function guidePdfPath(slug: string) {
  if (slug === 'complete-claude-ai-guide') return '/downloads/how-business-owners-use-chatgpt-claude-gemini.pdf';
  return `/downloads/${slug}.pdf`;
}

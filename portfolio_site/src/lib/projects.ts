import type { Project } from './types';

/**
 * One ordering for every surface that lists work: the homepage carousel, the
 * projects index, and the case-study "next project" chain.
 */
const preferredProjectOrder = [
  'sentinels',
  'fairmatch',
  'ai-workflow-automation',
  'brox',
  'spellcast',
  'rain-p2p-messenger',
  'campus-suit',
  'silvator',
  'so-she-picks-ecommerce',
  'devops-library',
];

export function orderProjects(projects: Project[]): Project[] {
  return [...projects].sort((left, right) => {
    const leftIndex = preferredProjectOrder.indexOf(left.slug);
    const rightIndex = preferredProjectOrder.indexOf(right.slug);
    const normalizedLeft = leftIndex === -1 ? Number.MAX_SAFE_INTEGER : leftIndex;
    const normalizedRight = rightIndex === -1 ? Number.MAX_SAFE_INTEGER : rightIndex;
    if (normalizedLeft !== normalizedRight) return normalizedLeft - normalizedRight;
    return left.display_order - right.display_order;
  });
}

/** Domain used by the projects filters. */
export function projectCategory(slug: string): string {
  if (['sentinels', 'devops-library'].includes(slug)) return 'devops-aiops';
  if (['brox', 'rain-p2p-messenger', 'silvator'].includes(slug)) return 'cross-platform';
  if (['ai-workflow-automation', 'fairmatch'].includes(slug)) return 'ai-automation';
  return 'systems-web';
}

/** Background tint paired with each project's card art. */
export function projectTone(slug: string): string {
  return (
    {
      sentinels: 'aiops',
      fairmatch: 'fairmatch',
      'devops-library': 'devops',
      brox: 'brox',
      spellcast: 'spell',
      'rain-p2p-messenger': 'rain',
      'campus-suit': 'campus',
      silvator: 'silvator',
      'ai-workflow-automation': 'ai',
      'so-she-picks-ecommerce': 'shop',
    }[slug] ?? 'default'
  );
}

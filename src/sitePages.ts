/** The four assessed pages. Drives the navigation, the real routes and the lab grouping. */
export const SITE_PAGES = [
  { slug: 'about', routePath: '/', navigationLabel: 'About me' },
  { slug: 'resume', routePath: '/resume', navigationLabel: 'Resume' },
  { slug: 'reflection', routePath: '/reflection', navigationLabel: 'Reflection' },
  { slug: 'cover-letter', routePath: '/cover-letter', navigationLabel: 'Cover letter' },
] as const

export type SitePageSlug = (typeof SITE_PAGES)[number]['slug']

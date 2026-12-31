import type { TimelineEntry } from './types'

/*
 * About-me timeline. Add entries in any order; the page sorts them oldest first.
 *   date:  'YYYY-MM'
 *   type:  'project' | 'experience' | 'random'
 *   icon:  optional single character or emoji
 *   blurb: one or two sentences
 *   body:  blog-style blocks, e.g.
 *     { kind: 'paragraph', text: '...' }
 *     { kind: 'heading', text: '...' }
 *     { kind: 'image', imagePathInsidePublicFolder: 'images/example.jpg', altText: '...', caption: '...' }
 */
export const timelineEntries: TimelineEntry[] = [
  {
    date: '2023-02',
    type: 'experience',
    title: 'Started at UTS',
    blurb: '',
    body: [],
  },
  {
    date: '2023-07',
    type: 'project',
    title: 'R8ERapp API retrieval program',
    blurb: '',
    body: [],
  },
  {
    date: '2024-06',
    type: 'experience',
    title: 'UTS Tech Festival programming competition',
    blurb: '',
    body: [],
  },
  {
    date: '2026-01',
    type: 'experience',
    title: 'Software Developer Intern at CyberCX',
    blurb: '',
    body: [],
  },
]

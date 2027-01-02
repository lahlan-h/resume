import type { TimelineEntry } from './types'

/*
 * About-me timeline. Add entries in any order; the page sorts them oldest first.
 *   date:    'YYYY-MM'. The month it happened, or the month it started.
 *   endDate: optional. 'YYYY-MM' for the month it finished, or 'present' while it is still going.
 *            Leave the line out for something that happened in a single month.
 *   type:    'project' | 'experience' | 'random'
 *   icon:    optional single character or emoji
 *   blurb:   one or two sentences
 *   body:    blog-style blocks, e.g.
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
    date: '2023-02',
    type: 'project',
    title: 'Python Chess Program',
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
    date: '2023-08',
    type: 'project',
    title: 'Travel Agency System',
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
    date: '2024-09',
    type: 'project',
    title: 'Web Socket Programming',
    blurb: '',
    body: [],
  },
  {
    date: '2025-05',
    type: 'project',
    title: 'Python Port Scanner',
    blurb: '',
    body: [],
  },
  {
    date: '2026-05',
    type: 'experience',
    title: 'Software Developer Intern at CyberCX',
    blurb: '',
    body: [],
  },
  {
    date: '2026-08',
    endDate: 'present',
    type: 'project',
    title: 'PLC Teaching Tool | Pharos',
    blurb: '',
    body: [],
  },
  {
    date: '2026-10',
    endDate: '2026-11',
    type: 'project',
    title: 'Sunrise Clock',
    blurb: '',
    body: [],
  },
  {
    date: '2026-11',
    endDate: '2027-01',
    type: 'project',
    title: 'Smart LED Display | Celestial Melody',
    blurb: '',
    body: [],
  },
]

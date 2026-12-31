import type { Resume } from './types'

/* Any order is fine here: the page sorts each section most recent first. */
export const resume: Resume = {
  education: [
    {
      qualification: 'Bachelor of Engineering (Honours), Software Engineering',
      institution: 'University of Technology Sydney',
      startDate: '2023-02',
      endDate: '2026-12',
      details: ['Sub-major: Information Security', 'Distinction average (WAM 80.26)'],
    },
  ],
  skillGroups: [
    { groupName: 'Languages', skills: ['Python'] },
    { groupName: 'Frameworks and runtimes', skills: ['SvelteKit', 'NodeJS'] },
  ],
  experience: [
    {
      roleTitle: 'Software Developer Intern',
      organisation: 'CyberCX',
      location: 'South Australia',
      startDate: '2026-01',
      endDate: '2026-07',
      technologies: ['SvelteKit', 'NodeJS'],
      highlights: [],
    },
    {
      roleTitle: 'Competitor',
      organisation: 'UTS Tech Festival programming competition',
      startDate: '2024-06',
      endDate: '2024-06',
      technologies: [],
      highlights: [],
    },
  ],
  projects: [
    {
      projectName: 'API retrieval program for R8ERapp',
      roleTitle: 'Co-developer',
      startDate: '2023-07',
      endDate: '2023-08',
      technologies: ['Python'],
      highlights: [],
    },
  ],
}

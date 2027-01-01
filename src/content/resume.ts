import type { Resume } from './types'

/*
 * How to edit the resume:
 *   - Any order is fine: the page sorts each section most recent first.
 *   - Dates are 'YYYY-MM' (for example '2026-01'). The page writes them as "Jan 2026 – Jul 2026".
 *   - For something still going, leave the endDate line out: the page writes "Present".
 *   - details and highlights are dot points: one piece of text between backticks (`like this`) per dot point,
 *     followed by a comma. Inside the backticks you can type apostrophes and quotation marks freely.
 *   - skills and technologies are short names between quotes, separated by commas.
 *   - To add an item, copy a whole { ... } block, paste it after the comma that follows it, and change the text.
 *   - Do not add a phone number or a Referees section: the assessment asks for neither.
 *   - The download link offers the file at public/files/Lachlan-Head-Resume.pdf. To update it, save the new PDF
 *     over that file, keeping the same name.
 */
export const resume: Resume = {
  downloadableResumeFile: {
    filePathInsidePublicFolder: 'files/Lachlan-Head-Resume.pdf',
    fileNameWhenDownloaded: 'Lachlan-Head-Resume.pdf',
  },
  education: [
    {
      qualification: `Bachelor of Engineering (Honours)`,
      institution: `University of Technology Sydney (UTS)`,
      startDate: '2023-02',
      details: [
        `Majoring in Software Engineering`,
        `Sub-major in Information Security`,
        `Distinction average (WAM 80.26)`,
      ],
    },
    {
      qualification: `NSW Higher School Certificate`,
      institution: `St Paul’s Catholic College Manly`,
      startDate: '2017-02',
      endDate: '2022-09',
      details: [
        `First place in Software Design and Development in years 11 and 12`,
        `Received highest mark in Software Design and Development Major Work (97%)`,
      ],
    },
  ],
  skillGroups: [
    { groupName: 'Languages', skills: ['C', 'C++', 'C#', 'Java', 'JavaScript', 'HTML', 'CSS', 'Python'] },
    { groupName: 'Systems', skills: ['Windows', 'macOS', 'Linux (Red Hat, Ubuntu, Kali, Raspbian)'] },
    { groupName: 'Software', skills: ['Wireshark', 'PuTTY', 'GitHub', 'GitLab', 'VS Code'] },
    { groupName: 'Hardware', skills: ['Microcontrollers', 'Microcomputers (Raspberry Pi)', 'Cisco Switches'] },
  ],
  experience: [
    {
      roleTitle: `Software Developer Intern`,
      organisation: `CyberCX`,
      location: `South Australia`,
      startDate: '2026-05',
      endDate: '2026-07',
      technologies: ['SvelteKit', 'Node.js'],
      highlights: [
        `Assisted in developing and implementing cybersecurity solutions for enterprise clients`,
        `Worked with SvelteKit and Node.js to deliver operational outcomes`,
        `Collaborated with cybersecurity engineers and consultants to deliver client projects`,
      ],
    },
    {
      roleTitle: `Programming Competition`,
      organisation: `UTS Tech Festival 2024`,
      startDate: '2024-06',
      endDate: '2024-06',
      technologies: [],
      highlights: [
        `Worked in a fast-paced team environment to solve programming problems`,
        `Developed communication abilities, ensuring ideas are clearly conveyed`,
      ],
    },
  ],
  projects: [
    {
      projectName: `API retrieval program for R8ERapp`,
      roleTitle: `Co-developer`,
      startDate: '2023-07',
      endDate: '2023-08',
      technologies: ['Python'],
      highlights: [
        `Collaborated with stakeholders to outline program requirements`,
        `Researched and tested various APIs to integrate into the program`,
        `Developed and refined a Python script that sent and received requests from an API`,
      ],
    },
  ],
}

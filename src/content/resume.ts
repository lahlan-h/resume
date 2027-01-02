import type { Resume } from './types'

/*
 * How to edit the resume:
 *   - Any order is fine: the page sorts each section most recent first, with anything still going at the top.
 *   - Dates are 'YYYY-MM' (for example '2026-01'). The page writes them as "Jan 2026 – Jul 2026".
 *   - For something still going, leave the endDate line out: the page writes "Present".
 *   - For a degree you have not finished, add the line endDateIsExpected: true and the page writes "(expected)"
 *     after the end date.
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
      endDate: '2027-02',
      endDateIsExpected: true,
      details: [
        `Majoring in Software Engineering`,
        `Sub-major in Information Security`,
        `Distinction average (WAM 80.26)`,
      ],
    },
  ],
  skillGroups: [
    { groupName: 'Languages', skills: ['JavaScript', 'TypeScript', 'C', 'C++', 'Python', 'HTML', 'CSS'] },
    { groupName: 'Web & APIs', skills: ['Node.js', 'React', 'React Native (Expo)', 'Tauri', 'REST APIs', 'OAuth 2.0'] },
    {
      groupName: 'Systems',
      skills: ['Linux (Red Hat, Ubuntu, Debian, Kali, CachyOS, OpenWrt)', 'macOS', 'Windows'],
    },
    {
      groupName: 'Software',
      skills: ['Git', 'GitHub', 'GitLab', 'Docker', 'Turborepo', 'OpenPLC', 'Wireshark', 'VS Code', 'CAD'],
    },
    { groupName: 'Hardware', skills: ['Raspberry Pi', 'ESP32', 'PLCs', '3D Printing'] },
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
        `Worked with SvelteKit and Node.js to achieve project milestones`,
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
    {
      roleTitle: `Co-Developer API Retrieval Program`,
      organisation: `R8ERapp`,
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
  projects: [
    {
      projectName: `PLC Teaching Tool | Pharos`,
      projectKind: `Capstone Project`,
      startDate: '2026-08',
      technologies: ['Raspberry Pi', 'Docker', 'GitHub Actions', '3D Printing'],
      highlights: [
        `Building a Raspberry Pi tool for students to monitor and program an industrial PLC`,
        `Automated over-the-air updates using Docker and GitHub Actions`,
        `Designed and 3D-printed a custom device enclosure`,
      ],
    },
    {
      projectName: `Smart LED Display | Celestial Melody`,
      projectKind: `Personal Project`,
      startDate: '2026-11',
      endDate: '2027-01',
      technologies: ['React', 'TypeScript', 'Go', 'C++', 'OAuth 2.0'],
      highlights: [
        `64x64 LED display showing a clock, weather, photos and the current Spotify track`,
        `Linked Spotify accounts using the OAuth 2.0 authorisation code flow`,
        `Full stack: React/TypeScript dashboard, Go and C++ backend, 3D-printed brackets`,
      ],
    },
  ],
}

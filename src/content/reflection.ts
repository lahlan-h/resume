import type { Reflection } from './types'

/*
 * How to edit the reflection:
 *   - heading is the question shown above each answer.
 *   - paragraphs holds the answer: each paragraph is one piece of text between backticks (`like this`),
 *     followed by a comma. Inside the backticks you can type apostrophes and quotation marks freely.
 *   - Use *asterisks* for italics and [link text](https://example.com) for links.
 *   - Leave anchorId alone: the page uses it to tell the sections apart.
 *   - The page shows no photos until you add some: there is no placeholder for them.
 *   - photos, one per line:
 *       { imagePathInsidePublicFolder: 'images/example.jpg', altText: `What the photo shows`, caption: `Optional caption` },
 *     with the image file saved under public/images/.
 *   - references, one APA 7 entry per line between backticks, in alphabetical order by first author.
 *     The page has no References section while this list is empty; adding an entry brings the section back.
 */
export const reflection: Reflection = {
  sections: [
    {
      anchorId: 'expectations',
      heading: `What did I expect before I started?`,
      placeholderPrompt: 'What you expected of the internship, the work and yourself before starting.',
      paragraphs: [
        `Before starting at CyberCX I expected the stereotypical workplace I’ve seen online. I expected to be given simple jobs in bug fixes and documentation. I expected my Information Security sub-major to be utilised more than my coding abilities, since the company was cybersecurity focused. I expected a very formal workplace, with structure.`,
      ],
    },
    {
      anchorId: 'reality',
      heading: `What was it really like?`,
      placeholderPrompt: 'What the internship was actually like, compared with those expectations.',
      paragraphs: [
        `In reality, the company was a lot more laid-back than expected. My boss had a small, agile team and gave me space to complete my tasks. Instead of doing simple bug fixes and documentation, as I expected, I was actually assigned to develop the team’s internal tooling and to talk to stakeholders who directly utilise it.`,
      ],
    },
    {
      anchorId: 'lessons',
      heading: `What were the key lessons, and why do they matter?`,
      placeholderPrompt: 'The lessons that mattered most and the reason each one matters.',
      paragraphs: [
        `A key takeaway from my time at CyberCX is that people have very little time for excuses. If I ever made a mistake, this was something people didn’t want to hear; they wanted quick, concise answers. Rather than explaining why that mistake was made, a simple apology and moving forward showed more professionalism. Another key lesson I learned was simply talking to people I normally wouldn’t speak to; this broadened my network and allowed me to lean on others for expertise, advice on how to approach something, or just to get coffee.`,
      ],
    },
    {
      anchorId: 'value-proposition',
      heading: `What is my value proposition, and what evidence backs it?`,
      placeholderPrompt: 'What you offer an employer and the evidence that shows it.',
      paragraphs: [
        `I am a software engineer who understands the cybersecurity side of the industry. My evidence is 3 months at CyberCX delivering internal tooling, growing my cybersecurity knowledge base and learning to communicate that knowledge to stakeholders who may not be deeply familiar with cybersecurity concepts. I learn technology quickly and can adapt to new technology and deploy it for real client outcomes.`,
      ],
    },
    {
      anchorId: 'role-influence',
      heading: `How has the internship shaped the roles I’m interested in?`,
      placeholderPrompt: 'How the internship changed or confirmed the role you are aiming for.',
      paragraphs: [
        `Before the internship, I wanted to do something software-engineering-related, mainly developing software, and I didn’t care which industry it was in. After my time at CyberCX, I want to orient my career towards cybersecurity, as the field is varied, requires deep knowledge, and carries real stakes. It showed me what I needed improvement in, and how to do it.`,
      ],
    },
  ],
  photos: [],
  references: [],
}

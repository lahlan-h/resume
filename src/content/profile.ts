import type { Profile } from './types'

/*
 * How to edit the About me text:
 *   - Each paragraph is one piece of text between backticks (`like this`), followed by a comma.
 *   - Inside the backticks you can type apostrophes and quotation marks freely.
 *   - Use *asterisks* for italics and [link text](https://example.com) for links.
 *   - To add a paragraph, add another line in the same pattern. To remove one, delete its line.
 */
export const profile: Profile = {
  fullName: 'Lachlan Head',
  badges: ['Software Engineering', 'Information Security', 'UTS'],
  photo: {
    imagePathInsidePublicFolder: 'images/profile-picture.jpg',
    altText: `Lachlan’s profile picture: a forest canopy seen from directly above`,
  },
  aboutMeParagraphs: [
    `My passion for software engineering didn’t start when I wrote my first line of code. It started when I was playing Minecraft with a group of friends at 13; we were trying to create a roleplay town. Our first real obstacle wasn’t building the houses or the police station; it was implementing features like earning money and spending it. If you’re familiar with Minecraft, you’ll know that the concept of a bank account doesn’t exist in the game. This obstacle prompted me to learn command blocks, and with them I was using variables, conditionals, and loops before I knew what they were called. To my surprise, and my friends’, it worked really well, and I remember being amazed at how ad hoc coding at a small scale could make such a big impact on the end product.`,
    `Ten years later, I’m almost finished with my Bachelor of Engineering (Honours) in Software Engineering at the University of Technology Sydney, with a sub-major in Information Security. Throughout my time at university, I’ve had countless experiences that have shaped who I am today. My most recent experience was a 3-month internship at CyberCX, a cybersecurity and cloud services company. My role involved contributing to live software used by clients, which showed me how serious the consequences can be when bad actors abuse software.`,
    `Moving on from my degree, I’m aiming for a role as a Junior Cybersecurity Analyst. What I’d bring is the ability to identify problems and build solutions, explain them to non-technical stakeholders whose systems we are defending, and automate repetitive tasks.`,
  ],
  links: [{ label: 'GitHub', url: 'https://github.com/lahlan-h' }],
}

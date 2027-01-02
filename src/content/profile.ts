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
    `Finding unique solutions to problems has always been a passion of mine. I’m passionate about learning the underlying concepts and understanding how they work, mapping how they interact with other things, and then leveraging that knowledge to create a solution that is straightforward and commonsense.`,
    `I’m studying Software Engineering at the University of Technology Sydney and recently completed an internship at CyberCX that advanced my professional knowledge and skills. I think a real strength of mine is being a team player, helping to ascertain vital project information to support others in my team and help us all achieve a common goal.`,
    `I always treat others with respect and dignity. I believe it’s a driving reason why teams I’ve been part of in the past have been able to communicate openly and work well together.`,
  ],
  links: [{ label: 'GitHub', url: 'https://github.com/lahlan-h' }],
}

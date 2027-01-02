import { PixelButton } from '../../../components/PixelButton'
import { profile } from '../../../content/profile'
import { resume } from '../../../content/resume'
import type { YearMonth } from '../../../lib/dates'
import styles from './DateRail.module.css'
import { DatedRailItem } from './DatedRailItem'
import { RailSection } from './RailSection'
import { SkillsTable } from './SkillsTable'

const SKILLS_HEADING_ID = 'resume-technical-skills'
const HIGHLIGHTS_PLACEHOLDER_PROMPT = 'Dot points: what you did and the outcome.'

function sortNewestFirst<DatedItem extends { startDate: YearMonth }>(items: DatedItem[]): DatedItem[] {
  return [...items].sort((first, second) => second.startDate.localeCompare(first.startDate))
}

export default function DateRailResumePage() {
  return (
    <div className={styles.resumePage}>
      <header className={styles.resumeHeader}>
        <div className={styles.nameBlock}>
          <p className={styles.documentLabel}>Resume</p>
          <h1>{profile.fullName}</h1>
        </div>
        {profile.links.length > 0 && (
          <ul className={styles.profileLinks} aria-label="Profile links">
            {profile.links.map((link) => (
              <li key={link.url}>
                <PixelButton variant="secondary" externalUrl={link.url}>
                  {link.label}
                </PixelButton>
              </li>
            ))}
          </ul>
        )}
      </header>

      <RailSection headingId="resume-education" heading="Education" accentTone="amber">
        <ol className={styles.datedItems}>
          {sortNewestFirst(resume.education).map((educationItem) => (
            <DatedRailItem
              key={`${educationItem.startDate}-${educationItem.qualification}`}
              title={educationItem.qualification}
              subtitle={educationItem.institution}
              startDate={educationItem.startDate}
              endDate={educationItem.endDate}
              accentTone="amber"
              dotPoints={educationItem.details}
              dotPointsPlaceholderPrompt="Details: major, results or awards."
            />
          ))}
        </ol>
      </RailSection>

      <RailSection headingId={SKILLS_HEADING_ID} heading="Technical skills">
        <SkillsTable skillGroups={resume.skillGroups} labelledById={SKILLS_HEADING_ID} />
      </RailSection>

      <RailSection headingId="resume-experience" heading="Experience" accentTone="green">
        <ol className={styles.datedItems}>
          {sortNewestFirst(resume.experience).map((experienceItem) => (
            <DatedRailItem
              key={`${experienceItem.startDate}-${experienceItem.roleTitle}-${experienceItem.organisation}`}
              title={experienceItem.roleTitle}
              subtitle={experienceItem.organisation}
              location={experienceItem.location}
              startDate={experienceItem.startDate}
              endDate={experienceItem.endDate}
              accentTone="green"
              technologies={experienceItem.technologies}
              dotPoints={experienceItem.highlights}
              dotPointsPlaceholderPrompt={HIGHLIGHTS_PLACEHOLDER_PROMPT}
            />
          ))}
        </ol>
      </RailSection>

      <RailSection headingId="resume-projects" heading="Projects" accentTone="cyan">
        <ol className={styles.datedItems}>
          {sortNewestFirst(resume.projects).map((project) => (
            <DatedRailItem
              key={`${project.startDate}-${project.projectName}`}
              title={project.projectName}
              subtitle={project.projectKind}
              startDate={project.startDate}
              endDate={project.endDate}
              accentTone="cyan"
              technologies={project.technologies}
              dotPoints={project.highlights}
              dotPointsPlaceholderPrompt={HIGHLIGHTS_PLACEHOLDER_PROMPT}
            />
          ))}
        </ol>
      </RailSection>
    </div>
  )
}

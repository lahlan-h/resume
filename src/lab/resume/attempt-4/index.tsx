import { Badge } from '../../../components/Badge'
import { PixelButton } from '../../../components/PixelButton'
import { PixelCard } from '../../../components/PixelCard'
import { Placeholder } from '../../../components/Placeholder'
import { profile } from '../../../content/profile'
import { resume } from '../../../content/resume'
import type { YearMonth } from '../../../lib/dates'
import styles from './CharacterSheet.module.css'
import { DotPoints, LogEntry, Technologies } from './LogEntry'
import { SheetPanel } from './SheetPanel'

const HIGHLIGHTS_PLACEHOLDER_PROMPT = 'Dot points: what you did and the outcome.'

function sortMostRecentFirst<DatedItem extends { startDate: YearMonth }>(items: DatedItem[]): DatedItem[] {
  return [...items].sort((first, second) => second.startDate.localeCompare(first.startDate))
}

function IdentityPanel() {
  return (
    <PixelCard as="div" className={styles.identityPanel}>
      <div className={styles.identity}>
        <h1>{profile.fullName}</h1>
        <ul className={styles.identityBadges} aria-label="Background">
          {profile.badges.map((badge) => (
            <li key={badge}>
              <Badge>{badge}</Badge>
            </li>
          ))}
        </ul>
      </div>
      <ul className={styles.identityLinks} aria-label="Links">
        {profile.links.map((link) => (
          <li key={link.url}>
            <PixelButton variant="secondary" externalUrl={link.url}>
              {link.label}
            </PixelButton>
          </li>
        ))}
      </ul>
    </PixelCard>
  )
}

function EducationPanel() {
  return (
    <SheetPanel heading="Education" iconName="graduationCap" accentTone="pink">
      <ul className={styles.log}>
        {sortMostRecentFirst(resume.education).map((item) => (
          <LogEntry
            key={`${item.startDate}-${item.qualification}`}
            title={item.qualification}
            subtitle={item.institution}
            startDate={item.startDate}
            endDate={item.endDate}
          >
            <DotPoints dotPoints={item.details} placeholderPrompt="Dot points: major, results and awards." />
          </LogEntry>
        ))}
      </ul>
    </SheetPanel>
  )
}

function SkillsPanel() {
  return (
    <SheetPanel heading="Technical skills" iconName="toolbox" accentTone="amber">
      <div className={styles.inventory}>
        {resume.skillGroups.map((skillGroup) => (
          <div key={skillGroup.groupName} className={styles.inventoryGroup}>
            <h3 className={styles.inventoryGroupName}>{skillGroup.groupName}</h3>
            {skillGroup.skills.length === 0 ? (
              <Placeholder prompt="Skills in this group." />
            ) : (
              <ul className={styles.inventoryTray}>
                {skillGroup.skills.map((skill) => (
                  <li key={skill} className={styles.inventorySlot}>
                    {skill}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </SheetPanel>
  )
}

function ExperiencePanel() {
  return (
    <SheetPanel heading="Experience" iconName="logbook" accentTone="green">
      <ul className={styles.log}>
        {sortMostRecentFirst(resume.experience).map((item) => (
          <LogEntry
            key={`${item.startDate}-${item.roleTitle}-${item.organisation}`}
            title={item.roleTitle}
            subtitle={item.organisation}
            location={item.location}
            startDate={item.startDate}
            endDate={item.endDate}
          >
            <Technologies technologies={item.technologies} />
            <DotPoints dotPoints={item.highlights} placeholderPrompt={HIGHLIGHTS_PLACEHOLDER_PROMPT} />
          </LogEntry>
        ))}
      </ul>
    </SheetPanel>
  )
}

function ProjectsPanel() {
  return (
    <SheetPanel heading="Projects" iconName="codeBrackets" accentTone="cyan">
      <ul className={styles.log}>
        {sortMostRecentFirst(resume.projects).map((item) => (
          <LogEntry
            key={`${item.startDate}-${item.projectName}`}
            title={item.projectName}
            subtitle={item.projectKind}
            startDate={item.startDate}
            endDate={item.endDate}
          >
            <Technologies technologies={item.technologies} />
            <DotPoints dotPoints={item.highlights} placeholderPrompt={HIGHLIGHTS_PLACEHOLDER_PROMPT} />
          </LogEntry>
        ))}
      </ul>
    </SheetPanel>
  )
}

export default function CharacterSheetResume() {
  return (
    <div className={styles.sheet}>
      <IdentityPanel />
      <div className={styles.column}>
        <EducationPanel />
        <SkillsPanel />
      </div>
      <div className={styles.column}>
        <ExperiencePanel />
      </div>
      <div className={styles.fullWidthRow}>
        <ProjectsPanel />
      </div>
    </div>
  )
}

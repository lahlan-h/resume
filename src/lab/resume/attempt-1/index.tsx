import { useId, type ReactNode } from 'react'
import { Badge } from '../../../components/Badge'
import { PixelButton } from '../../../components/PixelButton'
import { PixelCard } from '../../../components/PixelCard'
import { Placeholder } from '../../../components/Placeholder'
import { RichText } from '../../../components/RichText'
import { profile } from '../../../content/profile'
import { resume } from '../../../content/resume'
import type { RichTextString } from '../../../content/types'
import { assetUrl } from '../../../lib/assetUrl'
import { formatDateRange, type YearMonth } from '../../../lib/dates'
import styles from './ResumeSheet.module.css'

const HIGHLIGHTS_PLACEHOLDER_PROMPT = 'Dot points: what you did and the outcome.'

function sortByStartDateNewestFirst<DatedItem extends { startDate: YearMonth }>(items: DatedItem[]): DatedItem[] {
  return [...items].sort((first, second) => second.startDate.localeCompare(first.startDate))
}

function ResumeSection({ heading, children }: { heading: string; children: ReactNode }) {
  const headingId = useId()
  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <h2 id={headingId} className={`heading-label ${styles.sectionHeading}`}>
        {heading}
      </h2>
      {children}
    </section>
  )
}

function SkillChips({ skills, accessibleName }: { skills: string[]; accessibleName: string }) {
  return (
    <ul className={styles.skillChips} aria-label={accessibleName}>
      {skills.map((skill) => (
        <li key={skill}>
          <Badge>{skill}</Badge>
        </li>
      ))}
    </ul>
  )
}

type ResumeItemProps = {
  title: string
  /** The organisation, institution or project role shown under the title. */
  subtitle?: string
  location?: string
  startDate: YearMonth
  endDate?: YearMonth
  technologies?: string[]
  dotPoints: RichTextString[]
  dotPointsPlaceholderPrompt: string
}

function ResumeItem({
  title,
  subtitle,
  location,
  startDate,
  endDate,
  technologies = [],
  dotPoints,
  dotPointsPlaceholderPrompt,
}: ResumeItemProps) {
  const titleId = useId()
  return (
    <article className={styles.item} aria-labelledby={titleId}>
      <header className={styles.itemHeader}>
        <h3 id={titleId}>{title}</h3>
        {subtitle && (
          <p className={styles.itemSubtitle}>
            <strong>{subtitle}</strong>
            {location && <span className={styles.itemLocation}>, {location}</span>}
          </p>
        )}
        <time className={styles.itemDates} dateTime={startDate}>
          {formatDateRange(startDate, endDate)}
        </time>
      </header>
      {technologies.length > 0 && <SkillChips skills={technologies} accessibleName="Technologies" />}
      {dotPoints.length > 0 ? (
        <ul className={styles.dotPoints}>
          {dotPoints.map((dotPoint) => (
            <li key={dotPoint}>
              <RichText text={dotPoint} />
            </li>
          ))}
        </ul>
      ) : (
        <Placeholder prompt={dotPointsPlaceholderPrompt} />
      )}
    </article>
  )
}

export default function ResumeSheetPage() {
  const { downloadableResumeFile } = resume
  return (
    <PixelCard className={styles.sheet}>
      <header className={styles.sheetHeader}>
        <h1>
          {profile.fullName}
          <span className="visually-hidden">, resume</span>
        </h1>
        <ul className={styles.downloadAndProfileLinks} aria-label="Resume download and profile links">
          <li>
            {downloadableResumeFile ? (
              <PixelButton
                externalUrl={assetUrl(downloadableResumeFile.filePathInsidePublicFolder)}
                downloadAsFileName={downloadableResumeFile.fileNameWhenDownloaded}
              >
                Download resume (PDF)
              </PixelButton>
            ) : (
              <Placeholder prompt="Resume PDF for download" />
            )}
          </li>
          {profile.links.map((link) => (
            <li key={link.url}>
              <PixelButton variant="secondary" externalUrl={link.url}>
                {link.label}
              </PixelButton>
            </li>
          ))}
        </ul>
      </header>

      <ResumeSection heading="Education">
        {sortByStartDateNewestFirst(resume.education).map((educationItem) => (
          <ResumeItem
            key={`${educationItem.startDate}-${educationItem.qualification}`}
            title={educationItem.qualification}
            subtitle={educationItem.institution}
            startDate={educationItem.startDate}
            endDate={educationItem.endDate}
            dotPoints={educationItem.details}
            dotPointsPlaceholderPrompt="Details: majors, results or awards."
          />
        ))}
      </ResumeSection>

      <ResumeSection heading="Technical skills">
        <dl className={styles.skillGroups}>
          {resume.skillGroups.map((skillGroup) => (
            <div key={skillGroup.groupName} className={styles.skillGroup}>
              <dt>{skillGroup.groupName}</dt>
              <dd>
                <SkillChips skills={skillGroup.skills} accessibleName={skillGroup.groupName} />
              </dd>
            </div>
          ))}
        </dl>
      </ResumeSection>

      <ResumeSection heading="Experience">
        {sortByStartDateNewestFirst(resume.experience).map((experienceItem) => (
          <ResumeItem
            key={`${experienceItem.startDate}-${experienceItem.roleTitle}-${experienceItem.organisation}`}
            title={experienceItem.roleTitle}
            subtitle={experienceItem.organisation}
            location={experienceItem.location}
            startDate={experienceItem.startDate}
            endDate={experienceItem.endDate}
            technologies={experienceItem.technologies}
            dotPoints={experienceItem.highlights}
            dotPointsPlaceholderPrompt={HIGHLIGHTS_PLACEHOLDER_PROMPT}
          />
        ))}
      </ResumeSection>

      <ResumeSection heading="Projects">
        {sortByStartDateNewestFirst(resume.projects).map((projectItem) => (
          <ResumeItem
            key={`${projectItem.startDate}-${projectItem.projectName}`}
            title={projectItem.projectName}
            subtitle={projectItem.roleTitle}
            startDate={projectItem.startDate}
            endDate={projectItem.endDate}
            technologies={projectItem.technologies}
            dotPoints={projectItem.highlights}
            dotPointsPlaceholderPrompt={HIGHLIGHTS_PLACEHOLDER_PROMPT}
          />
        ))}
      </ResumeSection>
    </PixelCard>
  )
}

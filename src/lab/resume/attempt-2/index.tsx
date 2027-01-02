import type { ReactNode } from 'react'
import { PixelButton } from '../../../components/PixelButton'
import { profile } from '../../../content/profile'
import { resume } from '../../../content/resume'
import type { YearMonth } from '../../../lib/dates'
import { DateRange } from './DateRange'
import { DotPoints } from './DotPoints'
import { ResumeEntryCard } from './ResumeEntryCard'
import styles from './SidebarSplit.module.css'
import { useFitsBelowStickyHeader } from './useFitsBelowStickyHeader'

function sortMostRecentFirst<DatedItem extends { startDate: YearMonth }>(items: DatedItem[]): DatedItem[] {
  return [...items].sort((first, second) => second.startDate.localeCompare(first.startDate))
}

function ResumeSection({
  headingId,
  heading,
  className,
  children,
}: {
  headingId: string
  heading: string
  className: string
  children: ReactNode
}) {
  return (
    <section className={className} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.sectionHeading}>
        {heading}
      </h2>
      <div className={styles.sectionItems}>{children}</div>
    </section>
  )
}

export default function SidebarSplitResume() {
  const { elementRef: sideColumnRef, fitsBelowStickyHeader } = useFitsBelowStickyHeader<HTMLDivElement>()

  return (
    <div className={styles.resume}>
      <div ref={sideColumnRef} className={`${styles.sideColumn} ${fitsBelowStickyHeader ? styles.sideColumnPinned : ''}`}>
        <header className={styles.nameBlock}>
          <h1 className={styles.fullName}>{profile.fullName}</h1>
          <ul className={styles.profileLinks} aria-label="Links">
            {profile.links.map((link) => (
              <li key={link.url}>
                <PixelButton variant="secondary" externalUrl={link.url}>
                  {link.label}
                </PixelButton>
              </li>
            ))}
          </ul>
        </header>

        <ResumeSection headingId="resume-education" heading="Education" className={styles.sideSection}>
          {sortMostRecentFirst(resume.education).map((educationItem) => (
            <article key={`${educationItem.startDate}-${educationItem.qualification}`} className={styles.educationItem}>
              <h3 className={styles.qualification}>{educationItem.qualification}</h3>
              <p>{educationItem.institution}</p>
              <DateRange startDate={educationItem.startDate} endDate={educationItem.endDate} />
              <DotPoints
                points={educationItem.details}
                placeholderPrompt="Dot points: majors, results and awards."
              />
            </article>
          ))}
        </ResumeSection>

        <ResumeSection headingId="resume-technical-skills" heading="Technical skills" className={styles.sideSection}>
          {resume.skillGroups.map((skillGroup) => (
            <div key={skillGroup.groupName} className={styles.skillGroup}>
              <h3 className={styles.skillGroupName}>{skillGroup.groupName}</h3>
              <ul className={styles.skills}>
                {skillGroup.skills.map((skill) => (
                  <li key={skill} className={styles.skill}>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </ResumeSection>
      </div>

      <div className={styles.mainColumn}>
        <ResumeSection
          headingId="resume-experience"
          heading="Experience"
          className={`${styles.mainSection} tone-green`}
        >
          {sortMostRecentFirst(resume.experience).map((experienceItem) => (
            <ResumeEntryCard
              key={`${experienceItem.startDate}-${experienceItem.roleTitle}`}
              title={experienceItem.roleTitle}
              subtitle={experienceItem.organisation}
              location={experienceItem.location}
              startDate={experienceItem.startDate}
              endDate={experienceItem.endDate}
              technologies={experienceItem.technologies}
              highlights={experienceItem.highlights}
              accentTone="green"
            />
          ))}
        </ResumeSection>

        <ResumeSection headingId="resume-projects" heading="Projects" className={`${styles.mainSection} tone-cyan`}>
          {sortMostRecentFirst(resume.projects).map((projectItem) => (
            <ResumeEntryCard
              key={`${projectItem.startDate}-${projectItem.projectName}`}
              title={projectItem.projectName}
              subtitle={projectItem.projectKind}
              startDate={projectItem.startDate}
              endDate={projectItem.endDate}
              technologies={projectItem.technologies}
              highlights={projectItem.highlights}
              accentTone="cyan"
            />
          ))}
        </ResumeSection>
      </div>
    </div>
  )
}

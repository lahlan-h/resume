import { type ReactNode, useRef } from 'react'
import { Placeholder } from '../../../components/Placeholder'
import { RichText } from '../../../components/RichText'
import { profile } from '../../../content/profile'
import { resume } from '../../../content/resume'
import type { RichTextString } from '../../../content/types'
import { formatDateRange, type YearMonth } from '../../../lib/dates'
import styles from './ResumePrintout.module.css'

const SECTION_HEADINGS = ['Education', 'Technical skills', 'Experience', 'Projects'] as const
type SectionHeading = (typeof SECTION_HEADINGS)[number]

const HIGHLIGHTS_PROMPT = 'Dot points: what you did and the outcome.'

function sortNewestFirst<DatedItem extends { startDate: YearMonth }>(items: DatedItem[]): DatedItem[] {
  return [...items].sort((first, second) => second.startDate.localeCompare(first.startDate))
}

/** One key and value line. 'long' values move under their key before they become too narrow to read. */
function FactRow({ factName, valueKind = 'short', children }: { factName: string; valueKind?: 'short' | 'long'; children: ReactNode }) {
  return (
    <div className={`${styles.factRow} ${valueKind === 'long' ? styles.factRowLongValue : ''}`}>
      <dt className={styles.factName}>{factName}</dt>
      <dd className={styles.factValue}>{children}</dd>
    </div>
  )
}

function BracketedTags({ tags, placeholderPrompt }: { tags: string[]; placeholderPrompt: string }) {
  if (tags.length === 0) return <Placeholder prompt={placeholderPrompt} />
  return (
    <ul className={styles.tagList}>
      {tags.map((tag) => (
        <li key={tag} className={styles.tag}>
          {tag}
        </li>
      ))}
    </ul>
  )
}

function DotPoints({ dotPoints, placeholderPrompt }: { dotPoints: RichTextString[]; placeholderPrompt: string }) {
  if (dotPoints.length === 0) return <Placeholder prompt={placeholderPrompt} />
  return (
    <ul className={styles.dotPoints}>
      {dotPoints.map((dotPoint, dotPointIndex) => (
        <li key={dotPointIndex}>
          <RichText text={dotPoint} />
        </li>
      ))}
    </ul>
  )
}

/** Dates in the fixed left column, then a title with its facts. */
function DatedRecord({ title, startDate, endDate, children }: { title: string; startDate: YearMonth; endDate?: YearMonth; children: ReactNode }) {
  return (
    <li>
      <article className={styles.record} aria-label={title}>
        <time className={styles.recordDates} dateTime={startDate}>
          {formatDateRange(startDate, endDate)}
        </time>
        <div className={styles.recordBody}>
          <h3 className={styles.recordTitle}>{title}</h3>
          <dl className={styles.factList}>{children}</dl>
        </div>
      </article>
    </li>
  )
}

export default function ResumePrintout() {
  const sectionHeadingElements = useRef<Partial<Record<SectionHeading, HTMLHeadingElement | null>>>({})

  function jumpToSection(sectionHeading: SectionHeading) {
    const headingElement = sectionHeadingElements.current[sectionHeading]
    headingElement?.focus({ preventScroll: true })
    headingElement?.scrollIntoView()
  }

  function renderSection(sectionHeading: SectionHeading, sectionContent: ReactNode) {
    const headingId = `resume-${sectionHeading.toLowerCase().replaceAll(' ', '-')}`
    return (
      <section className={styles.section} aria-labelledby={headingId}>
        <h2
          id={headingId}
          className={styles.sectionHeading}
          tabIndex={-1}
          ref={(headingElement) => {
            sectionHeadingElements.current[sectionHeading] = headingElement
          }}
        >
          {sectionHeading}
        </h2>
        {sectionContent}
      </section>
    )
  }

  return (
    <div className={styles.window}>
      <div className={styles.titleBar}>
        <p className={styles.titleBarLabel}>Resume</p>
        <span className={styles.windowControls} aria-hidden="true">
          <span className={styles.windowControl} />
          <span className={styles.windowControl} />
          <span className={styles.windowControl} />
        </span>
      </div>

      <div className={styles.screen}>
        <header className={styles.resumeHeader}>
          <h1>
            {profile.fullName}
            <span className={styles.blockCursor} aria-hidden="true" />
          </h1>
          <dl className={styles.headerFacts}>
            <div className={styles.headerFactRow}>
              <dt className={styles.factName}>Links</dt>
              <dd className={styles.factValue}>
                <ul className={styles.linkList}>
                  {profile.links.map((link) => (
                    <li key={link.url}>
                      <a href={link.url}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className={styles.headerFactRow}>
              <dt className={styles.factName}>Jump to</dt>
              <dd className={styles.factValue}>
                <nav aria-label="Resume sections">
                  <ul className={styles.linkList}>
                    {SECTION_HEADINGS.map((sectionHeading) => (
                      <li key={sectionHeading}>
                        <button type="button" className={styles.jumpButton} onClick={() => jumpToSection(sectionHeading)}>
                          {sectionHeading}
                        </button>
                      </li>
                    ))}
                  </ul>
                </nav>
              </dd>
            </div>
          </dl>
        </header>

        {renderSection(
          'Education',
          <ul className={styles.recordList}>
            {sortNewestFirst(resume.education).map((educationItem) => (
              <DatedRecord
                key={`${educationItem.startDate}-${educationItem.qualification}`}
                title={educationItem.qualification}
                startDate={educationItem.startDate}
                endDate={educationItem.endDate}
              >
                <FactRow factName="Institution">
                  <strong className={styles.prominentValue}>{educationItem.institution}</strong>
                </FactRow>
                <FactRow factName="Details" valueKind="long">
                  <DotPoints dotPoints={educationItem.details} placeholderPrompt="Dot points: majors, results or awards." />
                </FactRow>
              </DatedRecord>
            ))}
          </ul>,
        )}

        {renderSection(
          'Technical skills',
          <dl className={styles.skillTable}>
            {resume.skillGroups.map((skillGroup) => (
              <div key={skillGroup.groupName} className={styles.skillRow}>
                <dt className={styles.skillGroupName}>{skillGroup.groupName}</dt>
                <dd className={styles.factValue}>
                  <BracketedTags tags={skillGroup.skills} placeholderPrompt="Skills in this group." />
                </dd>
              </div>
            ))}
          </dl>,
        )}

        {renderSection(
          'Experience',
          <ul className={styles.recordList}>
            {sortNewestFirst(resume.experience).map((experienceItem) => (
              <DatedRecord
                key={`${experienceItem.startDate}-${experienceItem.roleTitle}-${experienceItem.organisation}`}
                title={experienceItem.roleTitle}
                startDate={experienceItem.startDate}
                endDate={experienceItem.endDate}
              >
                <FactRow factName="Organisation">
                  <strong className={styles.prominentValue}>{experienceItem.organisation}</strong>
                </FactRow>
                {experienceItem.location && <FactRow factName="Location">{experienceItem.location}</FactRow>}
                <FactRow factName="Technologies" valueKind="long">
                  <BracketedTags tags={experienceItem.technologies} placeholderPrompt="Technologies used." />
                </FactRow>
                <FactRow factName="Highlights" valueKind="long">
                  <DotPoints dotPoints={experienceItem.highlights} placeholderPrompt={HIGHLIGHTS_PROMPT} />
                </FactRow>
              </DatedRecord>
            ))}
          </ul>,
        )}

        {renderSection(
          'Projects',
          <ul className={styles.recordList}>
            {sortNewestFirst(resume.projects).map((projectItem) => (
              <DatedRecord
                key={`${projectItem.startDate}-${projectItem.projectName}`}
                title={projectItem.projectName}
                startDate={projectItem.startDate}
                endDate={projectItem.endDate}
              >
                {projectItem.projectKind && (
                  <FactRow factName="Kind">
                    <strong className={styles.prominentValue}>{projectItem.projectKind}</strong>
                  </FactRow>
                )}
                <FactRow factName="Technologies" valueKind="long">
                  <BracketedTags tags={projectItem.technologies} placeholderPrompt="Technologies used." />
                </FactRow>
                <FactRow factName="Highlights" valueKind="long">
                  <DotPoints dotPoints={projectItem.highlights} placeholderPrompt={HIGHLIGHTS_PROMPT} />
                </FactRow>
              </DatedRecord>
            ))}
          </ul>,
        )}
      </div>
    </div>
  )
}

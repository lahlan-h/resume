import type { YearMonth } from '../lib/dates'

/**
 * Inline text conventions understood by <RichText>:
 *   *italic*            (needed for APA 7 titles)
 *   [link text](https://example.com)
 */
export type RichTextString = string

/** One piece of a long-form write-up. */
export type ContentBlock =
  | { kind: 'paragraph'; text: RichTextString }
  | { kind: 'heading'; text: string }
  | { kind: 'image'; imagePathInsidePublicFolder: string; altText: string; caption?: string }

export type Photo = { imagePathInsidePublicFolder: string; altText: string; caption?: string }

export type Profile = {
  fullName: string
  /** Short labels shown in a row beside the name. */
  badges: string[]
  /** null until a photo is added under public/images/. */
  photo: Photo | null
  aboutMeParagraphs: RichTextString[]
  links: { label: string; url: string }[]
}

export type TimelineEntryType = 'project' | 'experience' | 'random'

export type TimelineEntry = {
  /** The month it happened, or the month it started when endDate is set. */
  date: YearMonth
  /** Only for something that ran longer than a month: the month it finished, or 'present' while it is still going. */
  endDate?: YearMonth | 'present'
  type: TimelineEntryType
  title: string
  /** Optional single character or emoji shown beside the title. */
  icon?: string
  blurb: RichTextString
  /** Blog-style write-up shown in the larger box. */
  body: ContentBlock[]
}

export type EducationItem = {
  qualification: string
  institution: string
  startDate: YearMonth
  endDate?: YearMonth
  /** True while endDate is still in the future: the page writes "(expected)" after it. */
  endDateIsExpected?: boolean
  details: RichTextString[]
}

export type SkillGroup = { groupName: string; skills: string[] }

export type ExperienceItem = {
  roleTitle: string
  organisation: string
  location?: string
  startDate: YearMonth
  endDate?: YearMonth
  technologies: string[]
  highlights: RichTextString[]
}

export type ProjectItem = {
  projectName: string
  /** What sort of project it was, shown under the name: for example 'Capstone Project' or 'Personal Project'. */
  projectKind?: string
  startDate: YearMonth
  endDate?: YearMonth
  technologies: string[]
  highlights: RichTextString[]
}

/** A file under public/ that a page offers as a download. */
export type DownloadableFile = {
  filePathInsidePublicFolder: string
  /** The name the visitor's browser saves it under. */
  fileNameWhenDownloaded: string
}

export type Resume = {
  /** The resume as a document. null shows a placeholder where the download link goes. */
  downloadableResumeFile: DownloadableFile | null
  education: EducationItem[]
  skillGroups: SkillGroup[]
  experience: ExperienceItem[]
  projects: ProjectItem[]
}

export type ReflectionSection = {
  anchorId: string
  heading: string
  /** One-line reminder shown in the placeholder while the answer is empty. */
  placeholderPrompt: string
  paragraphs: RichTextString[]
}

export type Reflection = {
  sections: ReflectionSection[]
  photos: Photo[]
  /** APA 7 entries, alphabetical by first author. Use *asterisks* for italic titles. */
  references: RichTextString[]
}

export type StarAnswer = {
  selectionCriterion: string
  situation: RichTextString[]
  task: RichTextString[]
  action: RichTextString[]
  result: RichTextString[]
}

export type CoverLetter = {
  /** null until the assigned job advertisement is supplied. */
  jobAdvertisement: { positionTitle: string; organisation: string; sourceUrl?: string } | null
  openingParagraphs: RichTextString[]
  starAnswers: StarAnswer[]
  closingParagraphs: RichTextString[]
}

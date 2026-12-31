import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import { SITE_PAGES, type SitePageSlug } from '../sitePages'

/*
 * Lab attempts register themselves by existing. Each attempt lives in
 *   src/lab/<page-slug>/attempt-<number>/
 * and must contain:
 *   index.tsx  default export: the page component (rendered inside the shared SiteLayout)
 *   meta.ts    export const attemptMeta: LabAttemptMeta
 * Nothing outside the attempt's own folder needs to change.
 */
export type LabAttemptMeta = {
  /** Two to four words naming the design direction. */
  directionName: string
  /** Two or three neutral sentences describing the direction taken. */
  description: string
}

export type LabAttempt = {
  pageSlug: SitePageSlug
  attemptNumber: number
  routePath: string
  meta: LabAttemptMeta
  PageComponent: LazyExoticComponent<ComponentType>
}

const ATTEMPT_FILE_PATTERN = /^\.\/([a-z-]+)\/attempt-(\d+)\/(?:index\.tsx|meta\.ts)$/

const pageComponentLoaders = import.meta.glob<{ default: ComponentType }>('./*/attempt-*/index.tsx')
const metaModules = import.meta.glob<{ attemptMeta: LabAttemptMeta }>('./*/attempt-*/meta.ts', { eager: true })

function parseAttemptFilePath(filePath: string): { pageSlug: SitePageSlug; attemptNumber: number } {
  const match = ATTEMPT_FILE_PATTERN.exec(filePath)
  const pageSlug = SITE_PAGES.find((sitePage) => sitePage.slug === match?.[1])?.slug
  if (!match || !pageSlug) {
    throw new Error(`Lab attempt at "${filePath}" is not inside src/lab/<page-slug>/attempt-<number>/`)
  }
  return { pageSlug, attemptNumber: Number(match[2]) }
}

export const labAttempts: LabAttempt[] = Object.entries(pageComponentLoaders)
  .map(([indexFilePath, loadPageComponent]) => {
    const { pageSlug, attemptNumber } = parseAttemptFilePath(indexFilePath)
    const metaModule = metaModules[indexFilePath.replace(/index\.tsx$/, 'meta.ts')]
    if (!metaModule?.attemptMeta) {
      throw new Error(`Lab attempt at "${indexFilePath}" is missing meta.ts exporting attemptMeta`)
    }
    return {
      pageSlug,
      attemptNumber,
      routePath: `/lab/${pageSlug}/${attemptNumber}`,
      meta: metaModule.attemptMeta,
      PageComponent: lazy(loadPageComponent),
    }
  })
  .sort((first, second) => first.attemptNumber - second.attemptNumber)

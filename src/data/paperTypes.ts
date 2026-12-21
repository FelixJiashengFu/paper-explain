import type { CollectionChapter } from './collections'
import type { ComponentType } from 'react'

export type Lang = 'zh' | 'en'

export interface PaperPageProps {
  lang: Lang
  isDark: boolean
}

export interface PaperNavSection {
  id: string
  label: Record<Lang, string>
}

export interface PaperCatalogItem {
  /** When present this is a single multi-paper walkthrough. IDs match section IDs. */
  chapters?: readonly CollectionChapter[]
  slug: string
  category: string
  categoryLabel: Record<Lang, string>
  categoryShortLabel?: Record<Lang, string>
  badge: string
  date: string
  addedAt?: string
  venue: string
  license: string
  doi: string
  doiUrl: string
  title: Record<Lang, string>
  originalTitle: string
  authors: string
  affiliation: Record<Lang, string>
  summary: Record<Lang, string>
  highlights: Record<Lang, string[]>
  metrics: Array<{ value: Record<Lang, string>; label: Record<Lang, string> }>
}

export interface PaperModule {
  meta: PaperCatalogItem
  loadPage: () => Promise<{ default: ComponentType<PaperPageProps> }>
}

export interface PaperCategoryOption {
  value: string
  label: Record<Lang, string>
  shortLabel: Record<Lang, string>
  count: number
}

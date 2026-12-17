import type { PaperModule } from '@/data/paperTypes'
import { CIDER_META } from './data/ciderData'

export const paperModule: PaperModule = {
  meta: {
    slug: CIDER_META.slug,
    category: CIDER_META.category,
    categoryLabel: CIDER_META.categoryLabel,
    categoryShortLabel: CIDER_META.categoryShortLabel,
    badge: CIDER_META.badge,
    date: CIDER_META.date,
    addedAt: CIDER_META.addedAt,
    venue: CIDER_META.venue,
    license: CIDER_META.license,
    doi: CIDER_META.doi,
    doiUrl: CIDER_META.doiUrl,
    title: CIDER_META.title,
    originalTitle: CIDER_META.originalTitle,
    authors: CIDER_META.authors,
    affiliation: CIDER_META.affiliation,
    summary: CIDER_META.summary,
    highlights: CIDER_META.highlights,
    metrics: CIDER_META.metrics,
  },
  loadPage: () => import('./components/CiderPage').then((m) => ({ default: m.CiderPage })),
}

export default paperModule

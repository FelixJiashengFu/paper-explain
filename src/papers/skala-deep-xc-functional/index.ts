import type { PaperModule } from '@/data/paperTypes'
import { SKALA_META } from './data/skalaData'

export const paperModule: PaperModule = {
  meta: {
    slug: SKALA_META.slug,
    category: SKALA_META.category,
    categoryLabel: SKALA_META.categoryLabel,
    categoryShortLabel: SKALA_META.categoryShortLabel,
    badge: SKALA_META.badge,
    date: SKALA_META.date,
    addedAt: SKALA_META.addedAt,
    venue: SKALA_META.venue,
    license: SKALA_META.license,
    doi: SKALA_META.doi,
    doiUrl: SKALA_META.doiUrl,
    title: SKALA_META.title,
    originalTitle: SKALA_META.originalTitle,
    authors: SKALA_META.authors,
    affiliation: SKALA_META.affiliation,
    summary: SKALA_META.summary,
    highlights: SKALA_META.highlights,
    metrics: SKALA_META.metrics,
  },
  loadPage: () => import('./components/SkalaPage').then((m) => ({ default: m.SkalaPage })),
}

export default paperModule

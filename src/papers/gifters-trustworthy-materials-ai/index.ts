import type { PaperModule } from '@/data/paperTypes'
import { GIFTERS_META } from './data/giftersData'

export const paperModule: PaperModule = {
  meta: {
    slug: GIFTERS_META.slug,
    category: GIFTERS_META.category,
    categoryLabel: GIFTERS_META.categoryLabel,
    categoryShortLabel: GIFTERS_META.categoryShortLabel,
    badge: GIFTERS_META.badge,
    date: GIFTERS_META.date,
    addedAt: GIFTERS_META.addedAt,
    venue: GIFTERS_META.venue,
    license: GIFTERS_META.license,
    doi: GIFTERS_META.doi,
    doiUrl: GIFTERS_META.doiUrl,
    title: GIFTERS_META.title,
    originalTitle: GIFTERS_META.originalTitle,
    authors: GIFTERS_META.authors,
    affiliation: GIFTERS_META.affiliation,
    summary: GIFTERS_META.summary,
    highlights: GIFTERS_META.highlights,
    metrics: GIFTERS_META.metrics,
  },
  loadPage: () =>
    import('./components/GiftersPage').then((m) => ({
      default: m.GiftersPage,
    })),
}

export default paperModule

import type { PaperModule } from '@/data/paperTypes'
import { BURKE_META } from './data/mldftData'

export const paperModule: PaperModule = {
  meta: {
    slug: BURKE_META.slug,
    category: BURKE_META.category,
    categoryLabel: BURKE_META.categoryLabel,
    categoryShortLabel: BURKE_META.categoryShortLabel,
    badge: BURKE_META.badge,
    date: BURKE_META.date,
    addedAt: BURKE_META.addedAt,
    venue: BURKE_META.venue,
    license: BURKE_META.license,
    doi: BURKE_META.doi,
    doiUrl: BURKE_META.doiUrl,
    title: BURKE_META.title,
    originalTitle: BURKE_META.originalTitle,
    authors: BURKE_META.authors,
    affiliation: BURKE_META.affiliation,
    summary: BURKE_META.summary,
    highlights: BURKE_META.highlights,
    metrics: BURKE_META.metrics,
  },
  loadPage: () =>
    import('./components/BurkeMlDftPage').then((m) => ({
      default: m.BurkeMlDftPage,
    })),
}

export default paperModule

import type { PaperModule } from '@/data/paperTypes'
import { TAE25_META } from './data/tae25Data'

export const paperModule: PaperModule = {
  meta: {
    slug: TAE25_META.slug,
    category: TAE25_META.category,
    categoryLabel: TAE25_META.categoryLabel,
    categoryShortLabel: TAE25_META.categoryShortLabel,
    badge: TAE25_META.badge,
    date: TAE25_META.date,
    addedAt: TAE25_META.addedAt,
    venue: TAE25_META.venue,
    license: TAE25_META.license,
    doi: TAE25_META.doi,
    doiUrl: TAE25_META.doiUrl,
    title: TAE25_META.title,
    originalTitle: TAE25_META.originalTitle,
    authors: TAE25_META.authors,
    affiliation: TAE25_META.affiliation,
    summary: TAE25_META.summary,
    highlights: TAE25_META.highlights,
    metrics: TAE25_META.metrics,
  },
  loadPage: () => import('./components/Tae25Page').then((m) => ({ default: m.Tae25Page })),
}

export default paperModule

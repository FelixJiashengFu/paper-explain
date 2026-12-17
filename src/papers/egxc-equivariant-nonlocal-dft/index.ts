import type { PaperModule } from '@/data/paperTypes'
import { EGXC_META } from './data/egxcData'

export const paperModule: PaperModule = {
  meta: {
    slug: EGXC_META.slug,
    category: EGXC_META.category,
    categoryLabel: EGXC_META.categoryLabel,
    categoryShortLabel: EGXC_META.categoryShortLabel,
    badge: EGXC_META.badge,
    date: EGXC_META.date,
    addedAt: EGXC_META.addedAt,
    venue: EGXC_META.venue,
    license: EGXC_META.license,
    doi: EGXC_META.doi,
    doiUrl: EGXC_META.doiUrl,
    title: EGXC_META.title,
    originalTitle: EGXC_META.originalTitle,
    authors: EGXC_META.authors,
    affiliation: EGXC_META.affiliation,
    summary: EGXC_META.summary,
    highlights: EGXC_META.highlights,
    metrics: EGXC_META.metrics,
  },
  loadPage: () => import('./components/EgxcPage').then((m) => ({ default: m.EgxcPage })),
}

export default paperModule

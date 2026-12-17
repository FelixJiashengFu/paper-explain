import type { PaperModule } from '@/data/paperTypes'
import { VXC_META } from './data/vxcData'

export const paperModule: PaperModule = {
  meta: {
    slug: VXC_META.slug,
    category: VXC_META.category,
    categoryLabel: VXC_META.categoryLabel,
    categoryShortLabel: VXC_META.categoryShortLabel,
    badge: VXC_META.badge,
    date: VXC_META.date,
    addedAt: VXC_META.addedAt,
    venue: VXC_META.venue,
    license: VXC_META.license,
    doi: VXC_META.doi,
    doiUrl: VXC_META.doiUrl,
    title: VXC_META.title,
    originalTitle: VXC_META.originalTitle,
    authors: VXC_META.authors,
    affiliation: VXC_META.affiliation,
    summary: VXC_META.summary,
    highlights: VXC_META.highlights,
    metrics: VXC_META.metrics,
  },
  loadPage: () => import('./components/ExactVxcPage').then((m) => ({ default: m.ExactVxcPage })),
}

export default paperModule

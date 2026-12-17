import type { PaperModule } from '@/data/paperTypes'
import { DFT_META } from './data/dftData'

export const paperModule: PaperModule = {
  meta: {
    slug: DFT_META.slug,
    category: DFT_META.category,
    categoryLabel: { ...DFT_META.categoryLabel },
    categoryShortLabel: { ...DFT_META.categoryShortLabel },
    badge: DFT_META.badge,
    date: DFT_META.date,
    addedAt: DFT_META.addedAt,
    venue: DFT_META.venue,
    license: DFT_META.license,
    doi: DFT_META.doi,
    doiUrl: DFT_META.doiUrl,
    title: { ...DFT_META.title },
    originalTitle: DFT_META.originalTitle,
    authors: DFT_META.authors,
    affiliation: { ...DFT_META.affiliation },
    summary: { ...DFT_META.summary },
    highlights: {
      zh: [...DFT_META.highlights.zh],
      en: [...DFT_META.highlights.en],
    },
    metrics: DFT_META.metrics.map((m) => ({
      value: { ...m.value },
      label: { ...m.label },
    })),
  },
  loadPage: () => import('./components/DftPage').then((m) => ({ default: m.DftPage })),
}

export default paperModule

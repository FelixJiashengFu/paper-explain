import type { PaperModule } from '@/data/paperTypes'
import { SCHUR_META } from './data/schurCaspt2Data'

export const paperModule: PaperModule = {
  meta: {
    slug: SCHUR_META.slug,
    category: SCHUR_META.category,
    categoryLabel: SCHUR_META.categoryLabel,
    categoryShortLabel: SCHUR_META.categoryShortLabel,
    badge: SCHUR_META.badge,
    date: SCHUR_META.date,
    addedAt: SCHUR_META.addedAt,
    venue: SCHUR_META.venue,
    license: SCHUR_META.license,
    doi: SCHUR_META.doi,
    doiUrl: SCHUR_META.doiUrl,
    title: SCHUR_META.title,
    originalTitle: SCHUR_META.originalTitle,
    authors: SCHUR_META.authors,
    affiliation: SCHUR_META.affiliation,
    summary: SCHUR_META.summary,
    highlights: {
      zh: [...SCHUR_META.highlights.zh],
      en: [...SCHUR_META.highlights.en],
    },
    metrics: SCHUR_META.metrics.map((m) => ({ value: { ...m.value }, label: { ...m.label } })),
  },
  loadPage: () =>
    import('./components/SchurCaspt2Page').then((m) => ({ default: m.SchurCaspt2Page })),
}

export default paperModule

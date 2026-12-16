import type {
  Lang,
  PaperCatalogItem,
  PaperCategoryOption,
  PaperModule,
  PaperNavSection,
  PaperPageProps,
} from './paperTypes'

export type {
  Lang,
  PaperCatalogItem,
  PaperCategoryOption,
  PaperModule,
  PaperNavSection,
  PaperPageProps,
}

type RawPaperEntry = {
  default?: PaperModule
  paperModule?: PaperModule
}

const rawModules = import.meta.glob<RawPaperEntry>('../papers/*/index.ts', {
  eager: true,
})

function extractModule(path: string, mod: RawPaperEntry): PaperModule {
  const resolved = mod.paperModule ?? mod.default
  if (!resolved) {
    throw new Error(`Paper module at "${path}" must export "paperModule" or default.`)
  }
  return resolved
}

export interface DiscoveredPaperEntry {
  path: string
  folder: string
  module: PaperModule
}

export const PAPER_MODULE_ENTRIES: readonly DiscoveredPaperEntry[] = Object.entries(rawModules)
  .map(([path, mod]) => {
    const match = path.match(/\.\.\/papers\/([^/]+)\/index\.ts$/)
    return {
      path,
      folder: match?.[1] ?? path,
      module: extractModule(path, mod),
    }
  })
  .sort((a, b) => {
    const aKey = a.module.meta.addedAt ?? a.module.meta.date
    const bKey = b.module.meta.addedAt ?? b.module.meta.date
    return bKey.localeCompare(aKey) || a.module.meta.slug.localeCompare(b.module.meta.slug)
  })

export const PAPER_MODULES: readonly PaperModule[] = PAPER_MODULE_ENTRIES.map((e) => e.module)

export const PAPER_CATALOG: readonly PaperCatalogItem[] = PAPER_MODULES.map((m) => m.meta)

export const PAPER_MODULE_BY_SLUG: ReadonlyMap<string, PaperModule> = new Map(
  PAPER_MODULES.map((m) => [m.meta.slug, m]),
)

export function getPaperModule(slug: string): PaperModule | undefined {
  return PAPER_MODULE_BY_SLUG.get(slug)
}

export const PAPER_CATEGORIES: readonly PaperCategoryOption[] = (() => {
  const byValue = new Map<string, PaperCategoryOption>()
  for (const paper of PAPER_CATALOG) {
    const existing = byValue.get(paper.category)
    if (existing) {
      existing.count += 1
    } else {
      byValue.set(paper.category, {
        value: paper.category,
        label: paper.categoryLabel,
        shortLabel: paper.categoryShortLabel ?? paper.categoryLabel,
        count: 1,
      })
    }
  }
  return Array.from(byValue.values())
})()

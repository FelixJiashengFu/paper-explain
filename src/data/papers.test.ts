import { describe, expect, it } from 'vitest'
import {
  PAPER_CATALOG,
  PAPER_CATEGORIES,
  PAPER_MODULES,
  PAPER_MODULE_ENTRIES,
  getPaperModule,
} from './papers'

const KEBAB_SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

describe('Paper Explainer Auto-Discovery Registry Contract', () => {
  it('discovers all paper modules and orders newest additions first', () => {
    expect(PAPER_CATALOG.length).toBeGreaterThanOrEqual(3)

    const slugs = PAPER_CATALOG.map((p) => p.slug)
    expect(slugs).toContain('medlean-safety-world-model')
    expect(slugs).toContain('rax-dt-docking')
    expect(slugs).toContain('binary-nucleation-circuit')

    for (let i = 1; i < PAPER_CATALOG.length; i += 1) {
      const prevKey = PAPER_CATALOG[i - 1].addedAt ?? PAPER_CATALOG[i - 1].date
      const currKey = PAPER_CATALOG[i].addedAt ?? PAPER_CATALOG[i].date
      expect(prevKey.localeCompare(currKey)).toBeGreaterThanOrEqual(0)
    }
  })

  it('requires unique kebab-case slugs matching each paper folder name', () => {
    const seen = new Set<string>()
    for (const entry of PAPER_MODULE_ENTRIES) {
      const { slug } = entry.module.meta
      expect(slug).toMatch(KEBAB_SLUG_RE)
      expect(entry.folder).toBe(slug)
      expect(seen.has(slug)).toBe(false)
      seen.add(slug)
      expect(getPaperModule(slug)).toBe(entry.module)
    }
  })

  it('validates complete bilingual metadata, highlights, metrics, and DOI links', () => {
    for (const paper of PAPER_CATALOG) {
      expect(paper.title.zh.trim().length).toBeGreaterThan(0)
      expect(paper.title.en.trim().length).toBeGreaterThan(0)
      expect(paper.originalTitle.trim().length).toBeGreaterThan(0)
      expect(paper.authors.trim().length).toBeGreaterThan(0)
      expect(paper.category.trim().length).toBeGreaterThan(0)
      expect(paper.categoryLabel.zh.trim().length).toBeGreaterThan(0)
      expect(paper.categoryLabel.en.trim().length).toBeGreaterThan(0)
      expect(paper.affiliation.zh.trim().length).toBeGreaterThan(0)
      expect(paper.affiliation.en.trim().length).toBeGreaterThan(0)
      expect(paper.summary.zh.trim().length).toBeGreaterThan(0)
      expect(paper.summary.en.trim().length).toBeGreaterThan(0)
      expect(paper.doiUrl).toMatch(/^https?:\/\//)
      expect(paper.badge.trim().length).toBeGreaterThanOrEqual(1)
      expect(paper.badge.trim().length).toBeLessThanOrEqual(10)

      expect(paper.highlights.zh.length).toBeGreaterThanOrEqual(2)
      expect(paper.highlights.en.length).toBeGreaterThanOrEqual(2)
      expect(paper.metrics.length).toBeGreaterThanOrEqual(2)
      for (const metric of paper.metrics) {
        expect(metric.value.zh.trim().length).toBeGreaterThan(0)
        expect(metric.value.en.trim().length).toBeGreaterThan(0)
        expect(metric.label.zh.trim().length).toBeGreaterThan(0)
        expect(metric.label.en.trim().length).toBeGreaterThan(0)
      }
    }
  })

  it('aggregates discipline categories with consistent counts', () => {
    expect(PAPER_CATEGORIES.length).toBeGreaterThan(0)
    const totalCount = PAPER_CATEGORIES.reduce((acc, cat) => {
      expect(cat.count).toBeGreaterThan(0)
      expect(cat.label.zh.trim().length).toBeGreaterThan(0)
      expect(cat.label.en.trim().length).toBeGreaterThan(0)
      expect(cat.shortLabel.zh.trim().length).toBeGreaterThan(0)
      expect(cat.shortLabel.en.trim().length).toBeGreaterThan(0)
      return acc + cat.count
    }, 0)
    expect(totalCount).toBe(PAPER_CATALOG.length)
  })

  it('resolves every paper lazy page component cleanly', async () => {
    const loadedPages = await Promise.all(PAPER_MODULES.map((mod) => mod.loadPage()))
    for (const loaded of loadedPages) {
      expect(typeof loaded.default).toBe('function')
    }
  }, 20000)
})

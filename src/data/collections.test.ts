import { describe, expect, it } from 'vitest'
import { sources } from '@/papers/skala/data/sources'
import { chapterHref, filterCatalog, resolveReadingRoute } from './collections'
import { PAPER_CATALOG, getPaperModule, type PaperCatalogItem } from './papers'

const collections = PAPER_CATALOG.filter(paper => paper.chapters)
const skala = getPaperModule('skala')!.meta
const standalone = getPaperModule('gifters-trustworthy-materials-ai')!.meta

describe('Collection metadata', () => {
  it('registers one Skala entry with the four supplied PDF versions in reading order', () => {
    expect(collections.filter(p => p.slug === 'skala')).toHaveLength(1)
    expect(skala.chapters).toEqual(sources)
    expect(sources.map(source => source.reference)).toEqual([
      'arXiv:2406.11185v1', 'arXiv:2506.14492v5', 'arXiv:2506.14665v6', 'arXiv:2603.14155v2',
    ])
  })

  it('requires unique chapter anchors, bilingual labels and titles, and resolvable companion papers', () => {
    for (const { slug, chapters } of collections) {
      const ids = new Set<string>()
      expect(chapters!.length).toBeGreaterThan(1)
      for (const chapter of chapters!) {
        expect(chapter.id).toMatch(/^\S+$/)
        expect(ids.has(chapter.id)).toBe(false)
        ids.add(chapter.id)
        for (const value of [chapter.title.zh, chapter.title.en, chapter.label.zh, chapter.label.en,
          chapter.reference, chapter.authors]) {
          expect(value.trim()).not.toBe('')
        }
        if (chapter.relatedSlug) {
          expect(chapter.relatedSlug).not.toBe(slug)
          expect(getPaperModule(chapter.relatedSlug)).toBeDefined()
        }
      }
    }
  })
})

describe('Collection and standalone hash routes', () => {
  it('round-trips each chapter link through the hash reader without changing its parent', () => {
    expect(chapterHref('skala', 'pyscf')).toBe('#/paper/skala?chapter=pyscf')
    for (const paper of collections) {
      for (const chapter of paper.chapters!) {
        const hash = chapterHref(paper.slug, chapter.id)
        const result = resolveReadingRoute(hash.slice(1), PAPER_CATALOG)
        expect(result.paper).toBe(paper)
        expect(result.chapter).toBe(chapter)
      }
    }
  })

  it('decodes escaped identifiers and scopes the lookup to the selected collection', () => {
    const chapter = { ...sources[0], id: '能量+梯度&响应' }
    const other = { ...skala, slug: 'other-collection', chapters: [chapter, sources[1]] }
    const catalog = [skala, other]
    const route = chapterHref(other.slug, chapter.id).slice(1)
    expect(resolveReadingRoute(route, catalog).chapter).toBe(chapter)
    expect(resolveReadingRoute('/paper/skala' + route.slice(route.indexOf('?')), catalog).chapter).toBeUndefined()
  })

  it('keeps plain links and unknown chapter IDs at the parent, and ignores unrelated routes', () => {
    for (const paper of [skala, standalone]) {
      const hash = chapterHref(paper.slug)
      expect(hash).toBe('#/paper/' + paper.slug)
      for (const suffix of ['', '?chapter=missing-chapter']) {
        const result = resolveReadingRoute(hash.slice(1) + suffix, PAPER_CATALOG)
        expect(result.paper).toBe(paper)
        expect(result.chapter).toBeUndefined()
      }
    }
    expect(resolveReadingRoute('/paper/' + standalone.slug + '?chapter=pyscf', PAPER_CATALOG).chapter).toBeUndefined()
    for (const path of ['/', '/collections', '/paper/skala/extra', '/paper/missing?chapter=pyscf']) {
      expect(resolveReadingRoute(path, PAPER_CATALOG)).toEqual({ paper: undefined, chapter: undefined })
    }
  })
})

describe('Collection search', () => {
  it('returns collections in catalog order and keeps single papers on the main shelf', () => {
    expect(filterCatalog(PAPER_CATALOG, 'all', '  ', true)).toEqual(collections)
    expect(filterCatalog(PAPER_CATALOG, 'all', '', false)).toEqual(PAPER_CATALOG)
    expect(filterCatalog(PAPER_CATALOG, 'all', standalone.doi, false)).toContain(standalone)
  })

  it('finds a collection once by the title, label, authors or reference of any chapter', () => {
    for (const chapter of sources) {
      for (const term of [chapter.title.zh, chapter.title.en, chapter.label.zh, chapter.label.en,
        chapter.authors, chapter.reference]) {
        expect(filterCatalog(PAPER_CATALOG, 'all', term, true)).toContain(skala)
      }
    }
    expect(filterCatalog(PAPER_CATALOG, 'all', 'https://arxiv.org/pdf/2603.14155v2', true)).toContain(skala)
    // The author appears in multiple sources. The collection must appear only once.
    expect(filterCatalog([skala], 'all', '  JAN HERMANN  ', true)).toEqual([skala])
  })

  it('combines subject and text filters across multiple collections without hiding matching single papers', () => {
    const other: PaperCatalogItem = { ...skala, slug: 'other-collection', category: 'other-category' }
    const catalog = [skala, standalone, other]
    expect(filterCatalog(catalog, other.category, '2603.14155', true)).toEqual([other])
    expect(filterCatalog(catalog, other.category, 'unmatched keyword', true)).toEqual([])
    expect(filterCatalog(catalog, standalone.category, standalone.title.zh, true)).toEqual([])
    expect(filterCatalog(catalog, standalone.category, standalone.title.zh, false)).toEqual([standalone])
  })
})

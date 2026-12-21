import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { chapterHref } from '@/data/collections'
import { sources } from '../data/sources'
import { meta, bibtex } from '../data/collection'
import SkalaCollection from './SkalaCollection'

describe('Skala collection', () => {
  it.each(['zh', 'en'] as const)('renders one %s walkthrough with four working anchors and no KaTeX errors', lang => {
    const html = renderToStaticMarkup(<SkalaCollection lang={lang} isDark={lang === 'en'} />)
    expect(html.match(/<h1 /g)).toHaveLength(1)
    expect(html).not.toContain('katex-error')
    expect(html).toContain(meta.title[lang])
    expect(html.match(/<svg[^>]*class="sk-chart"/g)?.length).toBeGreaterThanOrEqual(5)
    for (const item of sources) {
      expect(html.split('<section id="' + item.id + '"')).toHaveLength(2)
      expect(html).toContain('href="' + chapterHref(meta.slug, item.id) + '"')
      expect(html).toContain(item.title[lang])
      expect(html).toContain('https://arxiv.org/pdf/' + item.reference.slice(6))
    }
  })
  it('cites the exact preprint versions, with one distinct entry per source', () => {
    expect(new Set(sources.map(s => s.cite)).size).toEqual(4)
    for (const source of sources) {
      expect(bibtex(source)).toContain('eprint = {' + source.reference.slice(6) + '}')
      expect(bibtex(source)).toContain(source.authors.split('; ').at(-1))
    }
    expect(sources.reduce((sum, s) => sum + s.pages, 0)).toBe(166)
  })
})

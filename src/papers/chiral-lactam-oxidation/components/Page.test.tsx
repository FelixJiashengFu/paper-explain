import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { bibtex, meta, sections } from '../data/study'
import Page from './Page'

it.each(['zh', 'en'] as const)('renders the intact study in %s', (lang) => {
  const html = renderToStaticMarkup(<Page lang={lang} isDark={lang === 'en'} />)
  expect(html).toContain(meta.title[lang])
  for (const { id } of sections) expect(html).toContain('<section id="' + id + '"')
  expect(html).toContain('SO₂Ar')
  expect(html).toContain('89.4')
  expect(html).toContain('5.71')
  expect(html).toContain('application/x-tex')
  expect(html).not.toMatch(/katex-error|NaN|Infinity/)
})

it('includes the complete citation', () => {
  expect(bibtex).toContain(meta.doi)
  expect(bibtex.split(' and ')).toHaveLength(13)
  expect(bibtex).toContain('Górski, Bartosz')
})

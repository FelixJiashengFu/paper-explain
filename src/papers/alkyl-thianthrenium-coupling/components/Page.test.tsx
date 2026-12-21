import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import Page from './Page'
import { bibtex, meta, sections } from '../data/study'

it.each(['zh', 'en'] as const)('renders the chemistry diagrams, lab and equations in %s', (lang) => {
  const html = renderToStaticMarkup(<Page lang={lang} isDark={lang === 'en'} />)
  expect(html).toContain(meta.title[lang])
  for (const { id } of sections) expect(html).toContain('<section id="' + id + '"')
  expect(html).toContain('CH₂OH')
  expect(html).toContain('6 / 6')
  expect(html).toContain('&lt;5%')
  expect(html).toContain('rac-36a')
  expect(html.match(/application\/x-tex/g)).toHaveLength(5)
  expect(html).not.toMatch(/katex-error|NaN/)
  expect(bibtex).toContain(meta.doi)
})

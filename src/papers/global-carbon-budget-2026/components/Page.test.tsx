import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import Page from './Page'
import { meta, sections } from '../data/study'

it.each(['zh', 'en'] as const)('renders all sections and equations in %s', (lang) => {
  const markup = renderToStaticMarkup(<Page lang={lang} isDark={lang === 'en'} />)
  expect(markup).toContain(meta.title[lang])
  for (const { id } of sections) expect(markup).toContain('<section id="' + id + '"')
  expect(markup).toContain('application/x-tex')
  expect(markup).not.toContain('katex-error')
  expect(markup).not.toContain('NaN')
})

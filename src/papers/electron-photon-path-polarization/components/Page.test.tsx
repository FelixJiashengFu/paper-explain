import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import Page from './Page'
import { meta, sections } from '../data/study'

it.each(['zh', 'en'] as const)('renders the tomography walkthrough in %s', (lang) => {
  const markup = renderToStaticMarkup(<Page lang={lang} isDark={lang === 'en'} />)
  expect(markup).toContain(meta.title[lang])
  for (const { id } of sections) expect(markup).toContain('<section id="' + id + '"')
  expect(markup).toContain('application/x-tex')
  expect(markup).toContain('0.54320')
  expect(markup).toContain('-0.05799')
  expect(markup).toContain('10.5281/zenodo.22145272')
  expect(markup).not.toMatch(/katex-error|NaN|undefined/)
})

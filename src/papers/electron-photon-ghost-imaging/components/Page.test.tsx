import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import Page from './Page'
import { meta, sections } from '../data/study'

it.each(['zh', 'en'] as const)('renders the ghost imaging lab, references and equations in %s', (lang) => {
  const markup = renderToStaticMarkup(<Page lang={lang} isDark={lang === 'en'} />)
  expect(markup).toContain(meta.title[lang])
  for (const { id } of sections) expect(markup).toContain('<section id="' + id + '"')
  expect(markup).toContain('href="#/paper/electron-photon-path-polarization"')
  expect(markup).toContain('0.529 ± 0.029')
  expect(markup).toContain('0.32134')
  expect(markup).toContain('104,625')
  expect(markup).toContain('104,439')
  expect(markup).toContain('41567_2026_3506_MOESM2_ESM.xlsx')
  expect(markup.match(/<img /g)).toHaveLength(2)
  expect(markup.match(/application\/x-tex/g)).toHaveLength(5)
  expect(markup.match(/type="range"/g)).toHaveLength(2)
  expect(markup).not.toMatch(/katex-error|NaN|Infinity/)
})

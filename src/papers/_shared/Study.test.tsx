import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { getPaperModule } from '@/data/papers'

describe('Shared study walkthroughs', () => {
  it.each([
    'regularized-caspt2',
    'flat-plane-dft',
    'quadratic-delocalization',
    'band-gap-localization',
    'lasch-near-room-superconductivity',
    'earth-as-exoplanet',
    'nir-multiple-resonance-dyes',
    'idpfold2-conformational-ensembles',
    'pull-push-vq',
    'nbp-semimetal-nanoribbons',
    'transparent-densified-wood',
    'bacterial-cellulose-supermaterial',
    'dielectric-capacitor-decoupling',
    'bismuth-sulfide-pseudo-direct',
    'mnte-chiral-altermagnon',
    'eusi-p-wave-magnetism',
    'bifeo3-altermagnetic-textures',
    'organic-long-persistent-luminescence',
    'pfas-reactive-hydrogen-membrane',
    'graphene-magnetophotoelectric',
    'molybdenum-pop-in-recrystallization',
  ])(
    'renders the sections and valid equations in both languages for %s',
    async (slug) => {
      const paper = getPaperModule(slug)!
      const { default: Page } = await paper.loadPage()
      for (const lang of ['en', 'zh'] as const) {
        const html = renderToStaticMarkup(<Page lang={lang} isDark={lang === 'en'} />)
        expect(html).toContain(paper.meta.title[lang])
        expect(html).not.toContain('katex-error')
        const equations = [
          ...html.matchAll(/<annotation encoding="application\/x-tex">([^<]+)<\/annotation>/g),
        ]
        expect(equations.length).toBeGreaterThanOrEqual(2)
        for (const [, tex] of equations) {
          // JSX attribute literals preserve backslashes. A doubled TeX command
          // can silently render as a line break followed by ordinary letters.
          expect(tex).not.toMatch(/\\\\[A-Za-z]/)
        }
        const anchors = [...html.matchAll(/href="#([a-z]+)"/g)]
        expect(anchors.length).toBe(5)
        for (const [, id] of anchors) expect(html).toContain('<section id="' + id + '"')
      }
    },
  )
})

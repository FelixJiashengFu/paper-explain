import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const doi = '10.1073/pnas.2613985123'
export const meta: PaperCatalogItem = {
  slug: 'pfas-reactive-hydrogen-membrane',
  category: 'environmental-catalysis',
  categoryLabel: { zh: '环境催化与水处理', en: 'Environmental Catalysis & Water Treatment' },
  categoryShortLabel: { zh: '环境催化', en: 'Env. Catalysis' },
  badge: 'PFAS',
  date: '2026-10-19',
  addedAt: '2026-12-28T04:45:00Z',
  venue: 'PNAS 123, e2613985123',
  license: 'CC BY-NC-ND 4.0',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: '钯膜上的活性氢，如何拆开 PFAS 的 C–F 键？',
    en: 'Reactive hydrogen on a palladium membrane: how are PFAS C–F bonds broken?',
  },
  originalTitle:
    'Catalytic reactive-hydrogen membranes for rapid capture and hydrodefluorination of six PFAS of regulatory concern',
  authors:
    'Min Long, Ai-Shi Wang, Welman C. Elias, Chen Zhou, Thomas P. Senftle, Michael S. Wong, Jie Cheng & Bruce E. Rittmann',
  affiliation: {
    zh: '亚利桑那州立大学 · 莱斯大学 · 同济大学 · 南京大学 · 新加坡国立大学',
    en: 'Arizona State University · Rice University · Tongji University · Nanjing University · National University of Singapore',
  },
  summary: {
    zh: 'PFAS 的 C–F 键极难打断，常规处理只是转移。钯涂在纤维上，氢气从内部通到钯层下裂解成活性原子氢，使 PFAS 脱氟。六种受监管 PFAS 连续运行 58 天，每种去除率超 90%，83% 的结合氟被释放。本页复算键能、计量与动力学。',
    en: 'PFAS, the forever chemicals, resist degradation because of their C–F bonds; activated carbon, ion exchange and membrane filtration merely move or concentrate them. Here palladium nanoparticles coat membrane fibres while hydrogen is fed through the fibre interior, splitting into reactive atomic hydrogen that hydrodefluorinates PFAS adsorbed on the palladium. Six PFAS of regulatory concern were removed by more than 90% each over 58 days of continuous operation, and about 83% of the originally bound fluorine was released. This page recomputes bond-breaking wavelengths, defluorination stoichiometry and first-order kinetics, and discusses palladium cost.',
  },
  highlights: {
    zh: [
      '切换 C–F、C–H、C–C 等键型，比较打断它们所需的光子能量与波长',
      '拖动脱氟率，读出每分子 PFOA 释放的氟与所需氢气的化学计量',
      '拖动运行天数，用一级动力学把 58 天 >90% 去除换算成速率与半衰期',
    ],
    en: [
      'Switch between C–F, C–H, C–C and other bonds to compare the photon energy and wavelength needed to break them',
      'Slide the defluorination fraction to read the fluorine released and hydrogen needed per PFOA molecule',
      'Slide the operating days to convert 58-day >90% removal into a rate constant and half-life',
    ],
  },
  metrics: [
    { value: { zh: '> 90%', en: '> 90%' }, label: { zh: '六种 PFAS 各自去除率', en: 'Removal of each of six PFAS' } },
    { value: { zh: '83%', en: '83%' }, label: { zh: '有机结合氟脱除率', en: 'Bound organic fluorine released' } },
    { value: { zh: '58 天', en: '58 days' }, label: { zh: '连续运行时长', en: 'Continuous operation' } },
    { value: { zh: '6 种', en: '6' }, label: { zh: '受监管 PFAS', en: 'PFAS of regulatory concern' } },
  ],
}

export const fullText = 'https://www.pnas.org/doi/10.1073/pnas.2613985123'

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '导读', en: 'Overview' } },
  { id: 'bond', label: { zh: 'C–F 键为什么难拆', en: 'Why C–F bonds resist breaking' } },
  { id: 'balance', label: { zh: '83% 的氟去了哪里', en: 'Where the 83% fluorine goes' } },
  { id: 'kinetics', label: { zh: '58 天、>90% 与半衰期', en: '58 days, >90% and the half-life' } },
  { id: 'limits', label: { zh: '钯的成本与放大边界', en: 'Palladium cost and scale-up limits' } },
]

export const bibtex = `@article{Long2026ReactiveHydrogen,
  author = {Long, Min and Wang, Ai-Shi and Elias, Welman C. and Zhou, Chen and Senftle, Thomas P. and Wong, Michael S. and Cheng, Jie and Rittmann, Bruce E.},
  title = {Catalytic reactive-hydrogen membranes for rapid capture and hydrodefluorination of six PFAS of regulatory concern},
  journal = {Proceedings of the National Academy of Sciences},
  volume = {123},
  pages = {e2613985123},
  year = {2026},
  doi = {10.1073/pnas.2613985123}
}`

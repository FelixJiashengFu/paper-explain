import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const doi = '10.1038/s41586-026-11395-6'
export const meta: PaperCatalogItem = {
  slug: 'earth-as-exoplanet',
  category: 'astrophysics',
  categoryLabel: { zh: '天体物理', en: 'Astrophysics' },
  categoryShortLabel: { zh: '天体物理', en: 'Astro' },
  badge: 'APEX',
  date: '2026-12-16',
  addedAt: '2026-12-24T05:04:00Z',
  venue: 'Nature 660, 1007–1011',
  license: 'CC BY 4.0',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: '如果地球是一颗系外行星，我们能看出它有海洋吗？',
    en: 'If Earth were an exoplanet, could we tell that it has an ocean?',
  },
  originalTitle: 'Spectral observations of Earth as a habitable exoplanet analogue',
  authors:
    'A. A. Simon, T. D. Robinson, L. C. Mayorga, R. Garcia, D. N. DellaGiustina, D. R. Golish, S. D. Guzewich, H. H. Kaplan, M. C. Nolan, A. T. Polit & M. M. Westermann',
  affiliation: {
    zh: 'NASA 戈达德太空飞行中心 · 亚利桑那大学 · 约翰斯·霍普金斯大学应用物理实验室',
    en: 'NASA Goddard Space Flight Center · University of Arizona · Johns Hopkins Applied Physics Laboratory',
  },
  summary: {
    zh: '2025 年 8–9 月，OSIRIS-APEX 探测器飞近地球时，从约 90° 到 115° 的相位角观测了月牙形的地球。在这个范围内，反射光比理想漫反射球衰减得慢，近红外部分还随相位角升高，海洋的镜面反光是原因之一。这一页比较两种相位曲线，计算海面反光怎样穿过大气，并检查光谱仪视场装下了多少地球。',
    en: 'In August and September 2025 the OSIRIS-APEX spacecraft approached Earth and saw it as a crescent, at phase angles from about 90° to 115°. Over this range the reflected light faded more slowly than from an ideal diffuse sphere, and the near-infrared part rose with phase, partly because of glint from the ocean. This page compares two phase curves, follows the glint through the atmosphere and checks how much of Earth fitted in the spectrometer’s view.',
  },
  highlights: {
    zh: ['调节相位角，比较两种相位曲线', '看月牙形地球上反光点移向边缘', '改变距离，检查视场是否被地球填满'],
    en: ['Vary the phase angle on two phase curves', 'Follow the glint toward the limb of a crescent Earth', 'Change the range until Earth overfills the view'],
  },
  metrics: [
    ['90–115°', '主要相位角', 'Main phase angles'],
    ['400–4,300 nm', 'OVIRS 光谱范围', 'OVIRS spectral range'],
    ['g = −0.30', 'H–G 不对称参数', 'H–G asymmetry'],
    ['> 1,500 nm', '反射率随相位角上升', 'Reflectance rises with phase'],
  ].map(([value, zh, en]) => ({ value: { zh: value, en: value }, label: { zh, en } })),
}

export const fullText = 'https://www.nature.com/articles/s41586-026-11395-6.pdf'

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '导读', en: 'Overview' } },
  { id: 'phase', label: { zh: '月牙形的地球有多亮？', en: 'How bright is a crescent Earth?' } },
  { id: 'glint', label: { zh: '为什么在红外波段找海面反光？', en: 'Why look for glint in the infrared?' } },
  { id: 'spot', label: { zh: '光谱仪看到了整个地球吗？', en: 'Did the spectrometer see all of Earth?' } },
  { id: 'limits', label: { zh: '能推广到系外行星吗', en: 'Does this carry over to exoplanets?' } },
]

export const bibtex = `@article{Simon2026Earth,
  author = {Simon, A. A. and Robinson, T. D. and Mayorga, L. C. and Garcia, R. and DellaGiustina, D. N. and Golish, D. R. and Guzewich, S. D. and Kaplan, H. H. and Nolan, M. C. and Polit, A. T. and Westermann, M. M.},
  title = {Spectral observations of Earth as a habitable exoplanet analogue},
  journal = {Nature},
  volume = {660},
  pages = {1007--1011},
  year = {2026},
  doi = {10.1038/s41586-026-11395-6}
}`

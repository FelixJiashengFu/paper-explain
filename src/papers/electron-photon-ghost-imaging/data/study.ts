import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const doi = '10.1038/s41567-026-03506-x'
export const meta: PaperCatalogItem = {
  slug: 'electron-photon-ghost-imaging',
  category: 'quantum-information',
  categoryLabel: { zh: '量子信息', en: 'Quantum information' },
  categoryShortLabel: { zh: '量子信息', en: 'Quantum' },
  badge: 'MGVT',
  date: '2026-12-09',
  addedAt: '2026-12-21T00:25:18Z',
  venue: 'Nature Physics',
  license: 'CC BY 4.0',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: '电子没穿过光栅，为什么能拍到它？从鬼成像看电子与光子的纠缠',
    en: 'How can electrons image a grating they never cross? Testing electron–photon entanglement',
  },
  originalTitle: 'Experimental demonstration of electron–photon entanglement',
  authors: 'Alexander Preimesberger, Sergei Bogdanov, Isobel C. Bicket, Phila Rembold & Philipp Haslinger',
  affiliation: {
    zh: '维也纳工业大学 · 原子研究所、维也纳量子科学与技术中心、透射电子显微镜服务中心',
    en: 'TU Wien · Atominstitut, Vienna Center for Quantum Science and Technology, and University Service Centre for Transmission Electron Microscopy',
  },
  summary: {
    zh: '只保留与透过光栅的光子同时被探测到的电子，电子相机上就出现了栅线。经典关联也能产生这种图像。维也纳团队换了两种测量方式，从图像的模糊程度估计位置差与动量和的涨落，发现两者同时小到了可分态无法解释的程度。',
    en: 'A grating appears on the electron camera when events are matched to photons that passed through it. Classical correlations can also produce this ghost image. By measuring the blur in two different settings, the Vienna team found that the position difference and momentum sum fluctuated too little for any separable state to explain.',
  },
  highlights: {
    zh: ['在光路中放置光栅，观察电子符合图像', '调节两种相关宽度，检验 MGVT 不等式', '比较保留与扣除偶然符合背景的结果'],
    en: ['See the grating through electron coincidences', 'Adjust two widths to test the MGVT inequality', 'Compare fits with and without accidental counts'],
  },
  metrics: [
    ['200 keV', '入射电子动能', 'Electron energy'],
    ['50 nm', '单晶硅膜厚度', 'Silicon thickness'],
    ['0.321 ± 0.027', '方差乘积上界', 'Variance product bound'],
    ['> 24σ', '低于可分态下限', 'Below separable limit'],
  ].map(([value, zh, en]) => ({ value: { zh: value, en: value }, label: { zh, en } })),
}

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '概览', en: 'Overview' } },
  { id: 'coincidence', label: { zh: '光栅藏在哪里？', en: 'Where is the grating?' } },
  { id: 'witness', label: { zh: '为什么界限是 1？', en: 'Why is the limit 1?' } },
  { id: 'lab', label: { zh: '从栅线模糊到纠缠判据', en: 'From blur to a witness' } },
  { id: 'controls', label: { zh: '背景会改变结论吗？', en: 'Does background matter?' } },
  { id: 'limits', label: { zh: '证据边界与姊妹篇', en: 'Limits and companion study' } },
]

export const bibtex = `@article{Preimesberger2026Entanglement,
  author = {Preimesberger, Alexander and Bogdanov, Sergei and Bicket, Isobel C. and Rembold, Phila and Haslinger, Philipp},
  title = {Experimental demonstration of electron--photon entanglement},
  journal = {Nature Physics},
  year = {2026},
  doi = {10.1038/s41567-026-03506-x},
  url = {https://doi.org/10.1038/s41567-026-03506-x}
}`

// Fig. 4d and pp. 4, 10. Widths are standard deviations, in µm and µm⁻¹.
export const fitted = { x: 1.164, dx: 0.044, k: 0.487, dk: 0.009 }
export const bounds = [
  { value: 0.321, error: 0.027, zh: '扣除背景', en: 'Subtracted', page: 4 },
  { value: 0.529, error: 0.029, zh: '保留背景', en: 'Retained', page: 10 },
] as const

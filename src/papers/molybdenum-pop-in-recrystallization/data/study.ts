import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const doi = '10.1073/pnas.2612140123'
export const meta: PaperCatalogItem = {
  slug: 'molybdenum-pop-in-recrystallization',
  category: 'metallurgy',
  categoryLabel: { zh: '金属材料与力学', en: 'Metals & Mechanical Behaviour' },
  categoryShortLabel: { zh: '金属材料', en: 'Metals' },
  badge: 'Mo',
  date: '2026-10-27',
  addedAt: '2026-12-28T04:55:00Z',
  venue: 'PNAS 123, e2612140123',
  license: 'CC BY-NC-ND 4.0',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: '室温“戳一下”就让钼再结晶：纳米压痕 pop-in 能局部改造金属吗？',
    en: 'A room-temperature poke that recrystallizes molybdenum: can nanoindentation pop-ins tailor metals locally?',
  },
  originalTitle: 'Mechanically driven grain refinement in Mo by nanoindentation pop-ins: A case of transient instability',
  authors: 'Feitao Li, Afnan Mostafa, Yaron Kauffmann, Niaz Abdolrahim & Eugen Rabkin',
  affiliation: {
    zh: '罗切斯特大学 · 以色列理工学院（Technion）',
    en: 'University of Rochester · Technion – Israel Institute of Technology',
  },
  summary: {
    zh: '钼熔点超过 2600 °C，传统再结晶却需加热到约 1000 °C。这项研究用金刚石针尖在室温下压入钼表面仅几纳米，借突然的 pop-in 位移让新晶粒在压痕周围形成；新晶粒是瞬态的，超过临界点会消失，pop-in 后立即停止才能保留。作者结合实验与模拟，展示局部修复缺陷、调控性能的可能，并联系到钼替代铜互连前景。本页以说明性估算对照。',
    en: 'Molybdenum melts above 2600 °C, yet conventional recrystallization requires heating it to about 1000 °C. This study presses a diamond nanoindenter tip only a few nanometres into molybdenum at room temperature; sudden “pop-in” displacement events then form new grains around the indent. The new grains are transient: push past a critical point and they disappear, while stopping right after a pop-in preserves the recrystallized zone. Combining experiments and simulations, the authors present a possible route to local defect repair and property tuning, and link it to molybdenum as a candidate to replace copper interconnects. This page computes Hertz contact pressures, thermal-acceleration factors and Hall–Petch strengths, marking illustrative assumptions.',
  },
  highlights: {
    zh: [
      '拖动载荷与针尖半径，观察 Hertz 接触半径、平均压力与最大接触压力',
      '切换激活能 Q，比较 300 K 与 1273 K 的 Arrhenius 热激活加速倍数',
      '调节晶粒尺寸，查看 Hall–Petch 强度曲线与 1 µm / 100 nm / 20 nm 对照表',
    ],
    en: [
      'Drag load and tip radius to watch Hertz contact radius, mean pressure and peak pressure',
      'Switch the activation energy Q to compare 300 K and 1273 K Arrhenius acceleration',
      'Vary grain size to explore the Hall–Petch curve and the 1 µm, 100 nm and 20 nm table',
    ],
  },
  metrics: [
    {
      value: { zh: '室温', en: 'Room temperature' },
      label: { zh: '无需加热即可再结晶', en: 'Recrystallization without heating' },
    },
    {
      value: { zh: '~1000 °C', en: '~1000 °C' },
      label: { zh: '传统再结晶温度', en: 'Conventional recrystallization temperature' },
    },
    {
      value: { zh: '几 nm', en: 'a few nm' },
      label: { zh: '金刚石针尖压入深度', en: 'Diamond-tip indentation depth' },
    },
    {
      value: { zh: '> 2600 °C', en: '> 2600 °C' },
      label: { zh: '钼的熔点', en: 'Melting point of molybdenum' },
    },
  ],
}

export const fullText = 'https://www.pnas.org/doi/10.1073/pnas.2612140123'

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '导读', en: 'Overview' } },
  { id: 'contact', label: { zh: '金刚石针尖下的接触压力', en: 'Contact pressure under a diamond tip' } },
  { id: 'thermal', label: { zh: '1000 °C 加热 vs 室温机械驱动', en: 'Heating to 1000 °C versus room-temperature mechanics' } },
  { id: 'grains', label: { zh: '晶粒细化与 Hall–Petch', en: 'Grain refinement and Hall–Petch' } },
  { id: 'limits', label: { zh: '瞬态失稳与工程边界', en: 'Transient instability and engineering limits' } },
]

export const bibtex = `@article{Li2026MoPopIn,
  author = {Li, Feitao and Mostafa, Afnan and Kauffmann, Yaron and Abdolrahim, Niaz and Rabkin, Eugen},
  title = {Mechanically driven grain refinement in {Mo} by nanoindentation pop-ins: A case of transient instability},
  journal = {Proceedings of the National Academy of Sciences},
  volume = {123},
  pages = {e2612140123},
  year = {2026},
  doi = {10.1073/pnas.2612140123}
}`

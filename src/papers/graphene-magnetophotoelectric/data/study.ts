import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const doi = '10.1103/k1y8-vr4y'
export const meta: PaperCatalogItem = {
  slug: 'graphene-magnetophotoelectric',
  category: '2d-materials',
  categoryLabel: { zh: '二维材料与光电器件', en: '2D Materials & Optoelectronics' },
  categoryShortLabel: { zh: '二维材料', en: '2D Materials' },
  badge: 'Graphene',
  date: '2026-08-21',
  addedAt: '2026-12-28T04:50:00Z',
  venue: 'Physical Review Applied 26, 024061',
  license: 'CC BY 4.0',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: '用电压“护栏”分开电子和空穴：石墨烯能否捕获硅错过的红外光？',
    en: 'Separating electrons and holes with voltage guardrails: can graphene harvest the infrared silicon misses?',
  },
  originalTitle: 'Magnetophotoelectric effect in graphene via tailored potential landscapes',
  authors: 'Joris Josiek, Friedemann Queisser, Stephan Winnerl & Ralf Schützhold',
  affiliation: {
    zh: '德国德累斯顿-罗森多夫亥姆霍兹中心（HZDR）理论物理研究所',
    en: 'Institute of Theoretical Physics, Helmholtz-Zentrum Dresden-Rossendorf (HZDR)',
  },
  summary: {
    zh: '石墨烯无带隙，能吸收低能红外光却难分电子和空穴。该理论方案用垂直磁场让两者反向回旋，再以绝缘层上窄金属电极的电压造出势垒“护栏”分流；红外下间距微米级、磁场约 0.1 T、电压几伏，无需切割或折叠边缘，但尚未做实验。本页复算回旋半径与硅带隙以下黑体占比。',
    en: 'Graphene has no bandgap, so in principle it can absorb low-energy infrared light, but separating the photogenerated electrons and holes has been difficult. This theoretical paper proposes a magnetophotoelectric effect: a perpendicular magnetic field makes electrons and holes orbit in opposite directions, while voltage-biased narrow metal electrodes on an insulator create barriers that act as guardrails, admitting one carrier type and steering it to separate contacts. For infrared light the electrode spacing is only micrometres, the field about 0.1 T and the voltage a few volts. The scheme needs no cut or folded graphene edge, but it is still a calculation. This page recomputes orbit radii, periods and the blackbody share below silicon’s bandgap.',
  },
  highlights: {
    zh: [
      '调节光子能量与磁场，读出回旋半径、轨道直径、轨道周期与频率',
      '查看 E = 0.1 eV、B = 0.1 T 时 r_c = 1 µm、轨道直径 2 µm 的电极间距例子',
      '改变带隙，看硅的截止波长与 5778 K 黑体在带隙以下的功率占比',
    ],
    en: [
      'Tune photon energy and magnetic field to read out orbit radius, diameter, period and frequency',
      'Inspect the E = 0.1 eV, B = 0.1 T case with a 1 µm radius and 2 µm electrode-spacing scale',
      'Vary the bandgap to see silicon’s cutoff wavelength and the 5778 K blackbody share below the gap',
    ],
  },
  metrics: [
    {
      value: { zh: '0.1 T', en: '0.1 T' },
      label: { zh: '红外波段所需磁场', en: 'Field needed for infrared' },
    },
    {
      value: { zh: 'µm', en: 'µm' },
      label: { zh: '电极间距量级', en: 'Electrode spacing scale' },
    },
    {
      value: { zh: '几伏', en: 'a few volts' },
      label: { zh: '电极电压', en: 'Electrode voltage' },
    },
    {
      value: { zh: '无带隙', en: 'No bandgap' },
      label: { zh: '可吸收硅利用不了的低能红外光', en: 'Can absorb low-energy infrared silicon cannot' },
    },
  ],
}

export const fullText = 'https://journals.aps.org/prapplied/abstract/10.1103/k1y8-vr4y'

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '导读', en: 'Overview' } },
  { id: 'orbit', label: { zh: '磁场里的回旋轨道', en: 'Cyclotron orbits in a magnetic field' } },
  { id: 'guardrail', label: { zh: '电压“护栏”怎样分流', en: 'Steering carriers with voltage guardrails' } },
  { id: 'silicon', label: { zh: '硅错过的红外光', en: 'Infrared light that silicon misses' } },
  { id: 'limits', label: { zh: '距离器件还很远', en: 'Still a theoretical proposal' } },
]

export const bibtex = `@article{Josiek2026Graphene,
  author = {Josiek, Joris and Queisser, Friedemann and Winnerl, Stephan and Sch{\\"u}tzhold, Ralf},
  title = {Magnetophotoelectric effect in graphene via tailored potential landscapes},
  journal = {Physical Review Applied},
  volume = {26},
  pages = {024061},
  year = {2026},
  doi = {10.1103/k1y8-vr4y}
}`

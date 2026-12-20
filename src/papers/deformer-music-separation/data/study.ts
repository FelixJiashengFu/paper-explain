import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export const meta: PaperCatalogItem = {
  slug: 'deformer-music-separation',
  category: 'music-audio',
  categoryLabel: {
    zh: '音乐与音频处理',
    en: 'Music & Audio Processing',
  },
  categoryShortLabel: {
    zh: '音乐',
    en: 'Music',
  },
  badge: 'arXiv',
  date: '2026-12-16',
  addedAt: '2026-12-20T01:17:03.862Z',
  venue: 'arXiv:2612.27220v1 [cs.SD] · Preprint',
  license: 'CC BY-NC-SA 4.0',
  doi: '10.48550/arXiv.2612.27220',
  doiUrl: 'https://arxiv.org/abs/2612.27220v1',
  title: {
    zh: 'DeFormer 如何从一首歌里分出 12 组乐器？',
    en: 'DeFormer: Latent-Based Music Source Separation Beyond Four Stems',
  },
  originalTitle: 'DeFormer: Latent-Based Music Source Separation Beyond Four Stems',
  authors: 'Or Tal, Yossi Adi',
  affiliation: {
    zh: 'Meta FAIR 与耶路撒冷希伯来大学',
    en: 'FAIR at Meta and The Hebrew University of Jerusalem',
  },
  summary: {
    zh: '把鼓、贝斯和人声分离后，怎样再把混在一起的钢琴、弦乐和吉他拆开？DeFormer 让各个声部在解码前交换信息。内部测试集上，12 组分轨的平均 cSDR 达到 6.59 dB，领先最强对照 1.06 dB。',
    en: 'After separating drums, bass and vocals, how can we untangle piano, strings and guitars? DeFormer lets instrument streams exchange information before decoding. It reaches 6.59 dB mean cSDR across 12 groups on the internal test set, 1.06 dB above the best baseline.',
  },
  highlights: {
    zh: [
      '入选 Hugging Face 热门论文榜（2026 年 12 月）',
      '试听两种合成音，改变串音与目标保留量，观察残差',
      '对照两个测试集，逐轨重算平均分',
    ],
    en: [
      'Hugging Face Trending Papers · December 2026',
      'Hear two synthetic tones and trace the effects of leakage and attenuation',
      'Recalculate the mean across stems in two test sets',
    ],
  },
  metrics: [
    {
      value: {
        zh: '12',
        en: '12',
      },
      label: {
        zh: '分轨组数',
        en: 'Stem groups',
      },
    },
    {
      value: {
        zh: '6.59 dB',
        en: '6.59 dB',
      },
      label: {
        zh: '内部平均 cSDR',
        en: 'Internal mean cSDR',
      },
    },
    {
      value: {
        zh: '+0.58 dB',
        en: '+0.58 dB',
      },
      label: {
        zh: 'MoisesDB 增益',
        en: 'MoisesDB gain',
      },
    },
    {
      value: {
        zh: '80',
        en: '80',
      },
      label: {
        zh: '专业听评人',
        en: 'Expert raters',
      },
    },
  ],
}

export const sections: readonly PaperNavSection[] = [
  {
    id: 'overview',
    label: {
      zh: '概览',
      en: 'Overview',
    },
  },
  {
    id: 'separate',
    label: {
      zh: '当两件乐器弹同一个音',
      en: 'When instruments share a note',
    },
  },
  {
    id: 'listen',
    label: {
      zh: '听一听残差',
      en: 'Listen to the residual',
    },
  },
  {
    id: 'stems',
    label: {
      zh: '拆开平均分看各个声部',
      en: 'Break down the stem scores',
    },
  },
  {
    id: 'limits',
    label: {
      zh: '为什么还需要人耳判断？',
      en: 'Why listening matters',
    },
  },
]

export const fullText = 'https://arxiv.org/pdf/2612.27220v1'
export const community = 'https://huggingface.co/papers/2612.27220'
export const bibtex = `@misc{tal2026deformer,
  title = {{DeFormer: Latent-Based Music Source Separation Beyond Four Stems}},
  author = {Tal, Or and Adi, Yossi},
  year = {2026},
  eprint = {2612.27220v1},
  archivePrefix = {arXiv},
  primaryClass = {cs.SD},
  doi = {10.48550/arXiv.2612.27220},
  url = {https://arxiv.org/abs/2612.27220v1}
}`

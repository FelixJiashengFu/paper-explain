import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export const meta: PaperCatalogItem = {
  slug: 'freehand-agent-harness',
  category: 'agentic-ml-systems',
  categoryLabel: {
    zh: '智能体与自动化 ML 系统',
    en: 'Agentic ML & AutoML Systems',
  },
  categoryShortLabel: {
    zh: '智能体 ML',
    en: 'Agentic ML',
  },
  badge: 'arXiv',
  date: '2026-12-01',
  addedAt: '2026-12-20T01:17:03.850Z',
  venue: 'arXiv:2612.02442v2 [cs.AI] · Preprint',
  license: 'arXiv non-exclusive',
  doi: '10.48550/arXiv.2612.02442',
  doiUrl: 'https://arxiv.org/abs/2612.02442v2',
  title: {
    zh: 'Freehand 让智能体自己管理上下文，哪些模型从中受益？',
    en: 'Freehand: The Bitter Lesson Comes to Agent Harnesses',
  },
  originalTitle: 'Freehand: The Bitter Lesson Comes to Agent Harnesses',
  authors:
    'Zezi Zeng, Yuke Zhao, Muzhao Tian, Yifan Yang, Qi Dai, Bei Liu, Kai Qiu, Zhaoxin Luo, Ji Li, Rao Fu, Carlos Castro, Shengyu Fu, Bohan Zhuang, Jihua Zhu, Chong Luo',
  affiliation: {
    zh: '西安交通大学、浙江大学、复旦大学与微软',
    en: 'Xi’an Jiaotong University, Zhejiang University, Fudan University and Microsoft',
  },
  summary: {
    zh: '如果智能体可以自己决定工具用法、时间分配和记忆取舍，表现会怎样？Freehand 在 11 组旗舰模型与基准的配对中，平均比原厂框架高 5.1 个百分点。换成三款较低档位的模型，Terminal-Bench 4 上的分数却全部下降。',
    en: 'What happens when an agent controls its tools, time and working memory? Freehand gained 5.1 points on average against first-party harnesses across 11 frontier settings. On Terminal-Bench 4, all three lower-tier models lost ground.',
  },
  highlights: {
    zh: [
      'Hugging Face 日榜第 2 名',
      '切换模型或单项基准，核算得分、账单和运行时间',
      '比较按任务数与按配置等权的结果，再看其他档位的反例',
    ],
    en: [
      'Hugging Face · #2 Paper of the day',
      'Recompute score, cost and runtime by model or benchmark',
      'Change the weighting and check the lower-tier counterexamples',
    ],
  },
  metrics: [
    {
      value: {
        zh: '11',
        en: '11',
      },
      label: {
        zh: '旗舰模型配对',
        en: 'Frontier settings',
      },
    },
    {
      value: {
        zh: '+5.1 pp',
        en: '+5.1 pp',
      },
      label: {
        zh: '宏平均分差',
        en: 'Macro score gain',
      },
    },
    {
      value: {
        zh: '45.4%',
        en: '45.4%',
      },
      label: {
        zh: '平均成本降幅',
        en: 'Mean cost reduction',
      },
    },
    {
      value: {
        zh: '5',
        en: '5',
      },
      label: {
        zh: '测试基准',
        en: 'Benchmarks',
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
    id: 'design',
    label: {
      zh: '框架替模型做了哪些决定？',
      en: 'Who makes the decisions?',
    },
  },
  {
    id: 'audit',
    label: {
      zh: '重算 11 组配对结果',
      en: 'Audit the 11 paired results',
    },
  },
  {
    id: 'reversal',
    label: {
      zh: '为什么要看模型能力？',
      en: 'When the effect reverses',
    },
  },
  {
    id: 'limits',
    label: {
      zh: '成本、时间与证据边界',
      en: 'Cost, time and scope',
    },
  },
]

export const fullText = 'https://arxiv.org/pdf/2612.02442v2'
export const community = 'https://huggingface.co/papers/2612.02442'
export const bibtex = `@misc{zeng2026freehand,
  title = {{Freehand: The Bitter Lesson Comes to Agent Harnesses}},
  author = {Zeng, Zezi and Zhao, Yuke and Tian, Muzhao and Yang, Yifan and Dai, Qi and Liu, Bei and Qiu, Kai and Luo, Zhaoxin and Li, Ji and Fu, Rao and Castro, Carlos and Fu, Shengyu and Zhuang, Bohan and Zhu, Jihua and Luo, Chong},
  year = {2026},
  eprint = {2612.02442v2},
  archivePrefix = {arXiv},
  primaryClass = {cs.AI},
  doi = {10.48550/arXiv.2612.02442},
  url = {https://arxiv.org/abs/2612.02442v2}
}`

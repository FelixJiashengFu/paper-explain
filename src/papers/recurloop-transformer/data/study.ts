import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export const meta: PaperCatalogItem = {
  slug: 'recurloop-transformer',
  category: 'language-models',
  categoryLabel: {
    zh: '大语言模型架构',
    en: 'Language Model Architectures',
  },
  categoryShortLabel: {
    zh: '语言模型',
    en: 'LLMs',
  },
  badge: 'arXiv',
  date: '2026-12-02',
  addedAt: '2026-12-20T01:17:03.852Z',
  venue: 'arXiv:2612.03907v1 [cs.CL] · Preprint',
  license: 'arXiv non-exclusive',
  doi: '10.48550/arXiv.2612.03907',
  doiUrl: 'https://arxiv.org/abs/2612.03907v1',
  title: {
    zh: 'Recurloop 如何在层间和词元间重复利用同一套权重？',
    en: 'Recurloop Transformer: Superposition Across Depth and Tokens',
  },
  originalTitle: 'Recurloop Transformer: Superposition Across Depth and Tokens',
  authors:
    'Wenjun Feng, Yifei Shen, Hao Liu, Jinbo Sun, Haoxiang Guan, Guang Liang, Xiaoqian Cheng, Zhouchen Lin, Bin Shao, Jiyan He',
  affiliation: {
    zh: '中关村学院、中关村人工智能研究院、中国科学技术大学、北京大学、中国科学院大学、南京大学',
    en: 'Zhongguancun Academy, Zhongguancun Institute of Artificial Intelligence, USTC, Peking University, UCAS and Nanjing University',
  },
  summary: {
    zh: '把前一个词元的状态叠到当前词元上，模型可能丢失当前输入的信息。Recurloop 保留一条原始输入通道，再用第二条通道引入历史。在 13 亿参数版本上，两遍全前缀解码的四任务均分达到 52.67%，同时保留约 93% 的单遍吞吐量。',
    en: 'Adding the previous state directly can obscure the current token. Recurloop keeps one stream intact and injects history into another. At 1.3B parameters, two-pass full-prefix decoding reaches a 52.67% four-task mean while retaining about 93% of single-pass throughput.',
  },
  highlights: {
    zh: [
      'Hugging Face 日榜第 1 名',
      '沿对角线追踪前一词元的反馈，区分预填充和逐词元计算',
      '给定 KV 缓存和首词延迟上限，在五种解码方式中选择',
    ],
    en: [
      'Hugging Face · #1 Paper of the day',
      'Trace diagonal feedback from prompt processing into generation',
      'Choose among five decoding modes under cache and first-token constraints',
    ],
  },
  metrics: [
    {
      value: {
        zh: '4',
        en: '4',
      },
      label: {
        zh: '参数规模',
        en: 'Model sizes',
      },
    },
    {
      value: {
        zh: '52.67%',
        en: '52.67%',
      },
      label: {
        zh: '1.3B 双遍均分',
        en: '1.3B two-pass mean',
      },
    },
    {
      value: {
        zh: '148.1',
        en: '148.1',
      },
      label: {
        zh: '双遍吞吐量 (tok/s)',
        en: 'Two-pass tok/s',
      },
    },
    {
      value: {
        zh: '2×',
        en: '2×',
      },
      label: {
        zh: '双遍全前缀 KV',
        en: 'Two-pass prefix KV',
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
    id: 'streams',
    label: {
      zh: '给当前词元留一条独立通道',
      en: 'Keep a clean token stream',
    },
  },
  {
    id: 'feedback',
    label: {
      zh: '沿对角线传递状态',
      en: 'Follow the diagonal',
    },
  },
  {
    id: 'budget',
    label: {
      zh: '解码预算实验台',
      en: 'Decoding budget lab',
    },
  },
  {
    id: 'limits',
    label: {
      zh: '怎样比较训练和推理？',
      en: 'Comparing training and inference',
    },
  },
]

export const fullText = 'https://arxiv.org/pdf/2612.03907v1'
export const community = 'https://huggingface.co/papers/2612.03907'
export const bibtex = `@misc{feng2026recurloop,
  title = {{Recurloop Transformer: Superposition Across Depth and Tokens}},
  author = {Feng, Wenjun and Shen, Yifei and Liu, Hao and Sun, Jinbo and Guan, Haoxiang and Liang, Guang and Cheng, Xiaoqian and Lin, Zhouchen and Shao, Bin and He, Jiyan},
  year = {2026},
  eprint = {2612.03907v1},
  archivePrefix = {arXiv},
  primaryClass = {cs.CL},
  doi = {10.48550/arXiv.2612.03907},
  url = {https://arxiv.org/abs/2612.03907v1}
}`

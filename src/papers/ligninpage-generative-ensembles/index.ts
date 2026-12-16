import type { PaperModule } from '@/data/paperTypes'

export const paperModule: PaperModule = {
  meta: {
    slug: 'ligninpage-generative-ensembles',
    category: 'polymer-ml',
    categoryLabel: {
      zh: '聚合物生成建模与分子模拟',
      en: 'Polymer Generative Modeling',
    },
    categoryShortLabel: {
      zh: '聚合物生成建模',
      en: 'Polymer ML',
    },
    badge: 'ChemRxiv',
    date: '2026-12-15',
    addedAt: '2026-12-16T02:06:53Z',
    venue: 'ChemRxiv Preprint · v2 · CC-BY 4.0',
    license: 'CC-BY 4.0',
    doi: '10.26434/chemrxiv.15008225/v2',
    doiUrl: 'https://doi.org/10.26434/chemrxiv.15008225/v2',
    title: {
      zh: 'LigninPAGE：面向原子模拟的群体感知木质素集成生成建模',
      en: 'LigninPAGE: Population-Aware Generative Modeling of Lignin Ensembles for Atomistic Simulations',
    },
    originalTitle:
      'LigninPAGE: Population-Aware Generative Modeling of Lignin Ensembles for Atomistic Simulations',
    authors:
      'Anthony Val Camposano, Hampus Gummesson Svensson, Karl Löwenmark, Aleksandar Y. Mehandzhiyski, Igor Zozoulenko',
    affiliation: {
      zh: '瑞典林雪平大学有机电子实验室 · AI4S AB · 瓦伦堡木材科学中心',
      en: 'Linköping University · AI4S AB · Wallenberg Wood Science Center',
    },
    summary: {
      zh: '先以 116 万条 LigninGraphs 木质素 SMILES 训练一个 REINVENT4 风格的 3 层 LSTM 先验，再用群体感知强化学习把整批分子作为一个种群与实验目标对照：Eq. (4) 给每个分子一个有界奖励（0.5 为中性），Eq. (5) 加权汇总，分子量按固定比例分为轻 / 中 / 重三组同时控制 Mn 与 Mw。芒草条件化在 9 项描述符中 8 项落入容差窗口，采样速度提升 17×（127 s vs 2,150 s / 1,000 结构），并可迁移到 6 种原料；997 条生成链拼成约 460 万原子的模拟盒子，300 K NPT 下 4 ns 内稳定。',
      en: 'Trains a REINVENT4-style 3-layer LSTM prior on 1.17 M LigninGraphs SMILES, then uses population-aware RL to score a whole batch as one population: Eq. (4) gives each molecule a bounded reward (0.5 neutral), Eq. (5) aggregates it, and fixed light/intermediate/heavy molar-mass groups control Mn and Mw together. Miscanthus conditioning lands 8 of 9 descriptors inside tolerance, samples 17× faster (127 s vs 2,150 s per 1,000 structures), transfers to six feedstocks, and packs 997 chains into a ~4.6 M-atom box that stabilises within 4 ns at 300 K.',
    },
    highlights: {
      zh: [
        '可交互群体奖励实验室：实时演示 Eq. (4)–(5) 有界奖励与分子量三组机制，看种群从先验收敛到 Table 1 目标',
        '9 项群体描述符 Table 1 对照（容差窗口、偏离度、达标状态）与六步管线',
        '先验质量与 Table 2 多样性（N = 100 → 100,000）、17× 采样加速与长链瓶颈',
        '六种原料迁移雷达图、UMAP 化学空间与计数 Tanimoto 小工具、MD 模拟体系参数',
      ],
      en: [
        'Live population reward lab: Eq. (4)–(5) bounded rewards and the three mass groups converging from prior to Table 1 targets',
        'Nine-descriptor Table 1 comparison (tolerance windows, deviation, pass/fail) & the 6-step pipeline',
        'Prior quality & Table 2 diversity (N = 100 → 100,000), 17× speed-up and the long-chain bottleneck',
        'Six-feedstock radar, UMAP chemical-space sketch with a count-Tanimoto widget, and MD system parameters',
      ],
    },
    metrics: [
      { value: { zh: '17×', en: '17×' }, label: { zh: '采样速度提升', en: 'Faster Sampling' } },
      { value: { zh: '8 / 9', en: '8 / 9' }, label: { zh: '描述符落入容差', en: 'Descriptors In Tolerance' } },
      { value: { zh: '1.17 M', en: '1.17 M' }, label: { zh: '训练木质素 SMILES', en: 'Training SMILES' } },
      { value: { zh: '997 / 1,000', en: '997 / 1,000' }, label: { zh: 'MD 拓扑构建成功', en: 'MD Topologies Built' } },
    ],
  },
  loadPage: () =>
    import('./components/LigninPage').then((m) => ({ default: m.LigninPage })),
}

export default paperModule

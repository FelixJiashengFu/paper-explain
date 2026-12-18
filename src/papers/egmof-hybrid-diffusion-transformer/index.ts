import type { PaperModule } from '@/data/paperTypes'

export const paperModule: PaperModule = {
  meta: {
    slug: 'egmof-hybrid-diffusion-transformer',
    category: 'materials-generative-ai',
    categoryLabel: {
      zh: '材料逆向设计与生成 AI',
      en: 'Materials Inverse Design & Generative AI',
    },
    categoryShortLabel: {
      zh: '材料生成',
      en: 'Mat. GenAI',
    },
    badge: 'arXiv',
    date: '2025-11-05',
    addedAt: '2026-12-18T17:40:00Z',
    venue: 'arXiv Preprint · v3 · cond-mat.mtrl-sci',
    license: 'arXiv Preprint',
    doi: 'arXiv:2511.03122v3',
    doiUrl: 'https://arxiv.org/abs/2511.03122v3',
    title: {
      zh: 'EGMOF：以混合扩散–Transformer 架构实现高效 MOF 逆向设计',
      en: 'EGMOF: Efficient Generation of MOFs via a Hybrid Diffusion–Transformer Architecture',
    },
    originalTitle:
      'EGMOF: Efficient Generation of Metal-Organic Frameworks Using a Hybrid Diffusion-Transformer Architecture',
    authors:
      'Seunghee Han, Yeonghun Kang, Taeun Bae, Junho Kim, Younghun Kim, Varinia Bernales, Alan Aspuru-Guzik, Jihan Kim',
    affiliation: {
      zh: '韩国科学技术院 (KAIST) · 多伦多大学 · Vector Institute · Acceleration Consortium · 成均馆大学 · CIFAR · NVIDIA',
      en: 'KAIST · University of Toronto · Vector Institute · Acceleration Consortium · SKKU · CIFAR · NVIDIA',
    },
    summary: {
      zh: 'EGMOF 将 MOF 逆向设计拆解为“性质 → 183 维化学描述符 (Prop2Desc 1D 扩散模型)”与“描述符 → 结构化 token / SELFIES (Desc2MOF 预训练编码器–解码器 Transformer)”两个解耦模块。换用新目标性质时只需重训轻量级 Prop2Desc，复用在 50 万假设 MOF 上预训练的 Desc2MOF，训练耗时减少 53%、显存减少 82%。在 77 K / 5 bar 储氢任务上，EGMOF 取得平均 >94% 有效率与 >91% 命中率（1,000 样本仍保持高水准），并将条件生成拓展至涵盖 CoREMOF、QMOF 与文献文本挖掘实验数据在内的 29 个跨来源数据集（平均有效率 87%、命中率 83%）。',
      en: 'EGMOF decouples MOF inverse design into two modular stages: a lightweight 1D diffusion model (Prop2Desc) mapping target properties to 183 chemically informed descriptors, and a pre-trained encoder–decoder transformer (Desc2MOF) translating descriptors into PORMAKE-compatible topology/node/edge tokens with SELFIES organic linkers. Switching target properties only retrains Prop2Desc while reusing Desc2MOF (pre-trained on ~500k hypothetical MOFs), cutting training time by 53% and memory by 82%. On 77 K / 5 bar H₂ uptake, EGMOF achieves >94% average validity and >91% hit rate (effective down to 1,000 samples) and scales across 29 diverse computational and experimental datasets (87% average validity, 83% hit rate).',
    },
    highlights: {
      zh: [
        '模块化架构与词表核验：拆解 Prop2Desc (183→184 维) 与 Desc2MOF (1,885 词表)，内嵌实时 L_CE / L_combo 损失与 SELFIES [Lr] 连接位点校验器',
        'DDPM 扩散与轨迹实验室：交互拖动时间步 t = 1000→0 观察 ᾱₜ 信噪比调度，逐帧重现 Fig. 7c–e 30 g/L 储氢去噪轨迹与 |30−ŷ| 精确偏差',
        '数据效率与 29 数据集全景：复现 Fig. 3 (1k–18k) 对比曲线与 Fig. 4a 五大数据库 29 项性质筛选视图，并逐条标注原文 39%/29% 表述差异与重复标签',
        'WMSE 加权引导解码实验室：复现 Eq. (WMSE) 与 beam=5 重排，实时切换储氢 vs 带隙特征重要性权重，观察候选 MOF 排名反转与 +5.44% 命中率增益',
      ],
      en: [
        'Modular architecture & vocab checker: breaks down Prop2Desc (183→184 dims) and Desc2MOF (1,885 tokens) with a live L_CE / L_combo loss & SELFIES [Lr] validator',
        'DDPM diffusion & trajectory lab: scrub t = 1000→0 to inspect ᾱₜ SNR schedules and replay the Fig. 7c–e 30 g/L H₂ denoising path and exact |30−ŷ| errors',
        'Data efficiency & 29-dataset atlas: reproduces Fig. 3 (1k–18k) scaling curves and filterable Fig. 4a bars across 5 databases, auditing text-vs-plot discrepancies',
        'WMSE guided-decoding lab: live beam=5 reranker contrasting unguided, unweighted MSE, and RF-importance-weighted WMSE for H₂ uptake vs bandgap',
      ],
    },
    metrics: [
      {
        value: { zh: '>94%', en: '>94%' },
        label: { zh: 'H₂ 储氢平均有效率', en: 'Avg H₂ Validity' },
      },
      {
        value: { zh: '>91%', en: '>91%' },
        label: { zh: 'H₂ 储氢平均命中率 (1σ)', en: 'Avg H₂ Hit Rate (1σ)' },
      },
      {
        value: { zh: '29', en: '29' },
        label: { zh: '跨库条件生成数据集', en: 'Diverse Datasets' },
      },
      {
        value: { zh: '−53% / −82%', en: '−53% / −82%' },
        label: { zh: '训练耗时 / 显存降幅', en: 'Time / VRAM Saved' },
      },
    ],
  },
  loadPage: () =>
    import('./components/EgmofPage').then((m) => ({ default: m.EgmofPage })),
}

export default paperModule

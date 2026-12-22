import type { PaperModule } from '@/data/paperTypes'

export const paperModule: PaperModule = {
  meta: {
    slug: 'uni-macro2-polymer-learning',
    category: 'polymer-ml',
    categoryLabel: {
      zh: '高分子信息学与聚合物建模',
      en: 'Polymer Informatics & ML',
    },
    categoryShortLabel: {
      zh: '高分子 AI',
      en: 'Polymer ML',
    },
    badge: 'ChemRxiv',
    date: '2026-12-21',
    addedAt: '2026-12-22T17:52:00Z',
    venue: 'ChemRxiv Preprint · v3 · CC-BY 4.0',
    license: 'CC-BY 4.0',
    doi: '10.26434/chemrxiv.15009049/v3',
    doiUrl: 'https://doi.org/10.26434/chemrxiv.15009049/v3',
    title: {
      zh: 'Uni-Macro2：紧凑而精准的跨尺度高分子深度学习框架',
      en: 'Uni-Macro2: Compact and Accurate Cross-Scale Polymer Deep Learning',
    },
    originalTitle: 'Uni-Macro2: Compact and Accurate Cross-Scale Polymer Deep Learning',
    authors: 'Jintao Wu, Yiran Shan, Rui Zhang*',
    affiliation: {
      zh: '华南理工大学前沿软物质学院 · 广东省功能与智能杂化材料与器件重点实验室',
      en: 'School of Emergent Soft Matter, South China University of Technology · Guangdong Provincial Key Lab',
    },
    summary: {
      zh: 'Uni-Macro2 将原子级单体语义编码器（Stage-1）与显式单链连接拓扑编码器（Stage-2）两个轻量级 Transformer 端到端耦合，无需任何预训练、仅凭 0.28 M 参数即可在同一框架内联合学习单体化学与长程链内相互作用。在 VIPEA 基准上取得 50.91 meV 平均 RMSE（较最强外部基线降幅 37.3%），并在新建的 1,640 条全原子分子动力学（MD）多拓扑多序列基准上以 11.3–15.1% 的 NMSE 优势领先全部基线，同时推理较 Uni-Macro 提速 13.3–14.8 倍。论文亦坦诚界定了连接感知跨尺度建模的边界：在简单线性嵌段共聚物（BCDB）与线性均聚物（PolyOmics）上，单体中心模型（Stage-1 Only）依然更具优势或旗鼓相当。',
      en: 'Uni-Macro2 couples an atom-informed monomer Transformer (Stage-1) with an explicit single-chain connectivity Transformer (Stage-2) end-to-end without pretraining using only 0.28 M parameters. It achieves state-of-the-art 50.91 meV mean RMSE on VIPEA (37.3% lower than the strongest external baseline) and lowers NMSE by 11.3–15.1% over SA-GCN on a new 1,640-record all-atom MD benchmark spanning five topologies and five sequence patterns, while accelerating inference 13.3–14.8× over Uni-Macro. Crucially, the authors map where connectivity-based cross-scale modeling stops helping: on simple linear architectures (BCDB diblocks and PolyOmics homopolymers), monomer-centric Stage-1 Only remains stronger or competitive.',
    },
    highlights: {
      zh: [
        'Stage-2 拓扑与距离偏置注意力实验室：在五种高分子链拓扑（线性/环形/支化/梳状/星形）与五种序列模式下，实时计算最短路径矩阵 Dᵢⱼ 与 Eq. (1) 全局自注意力，切换两跳截断复现表 4 消融',
        '4A:4B 八聚体序列分辨与筛选台：实时枚举 70→38→36 翻转对称空间，点击 Fig. 2b 十二条邻位交换路径核验 185 meV 三步差与 16→12 路径注记，并内置 Page 13 的 IPEA-xTB 线性校准与玻尔兹曼平均器',
        '全原子 MD 物理量计算器与效率帕累托：浏览器端直接运行 Lorentz–Lorenz 折射率、Neumann 介电涨落、Einstein 扩散系数、向列序张量特征值与跨温度 NMSE 公式，对照 Fig. 4 显存/延迟',
        '七张原表全景与边界审读：完整呈现 VIPEA、Fig. 2a 70 格 ΔEA/ΔIP 抵消悖论、MD 三窗口、4L 等深消融、BCDB/PolyOmics 反例与 pSMILES 218k 轻量编码器，并清晰标注未附补充材料项',
      ],
      en: [
        'Stage-2 topology & distance-biased attention lab: live BFS shortest-path Dᵢⱼ and Eq. (1) attention across all 5 chain topologies (Linear/Cyclic/Branched/Comb/Star) & 5 sequence patterns, with a 2-hop ablation toggle',
        '4A:4B octamer combinatorics & Fig. 2b–d screening lab: enumerates 70→38→36 reversal classes, interactively explores the 12-path A5–B422 lattice (verifying the 185 meV 3-swap spread) plus Wilbraham IPEA-xTB calibration',
        'All-atom MD physics verifier & Fig. 4 Pareto workbench: browser solvers for Lorentz–Lorenz RI, Neumann dielectric, Einstein log₁₀D, nematic order eigenvalue, and multi-T NMSE alongside exact GPU memory/latency',
        'Full 7-table verification & boundary audit: covers VIPEA, Fig. 2a offset cancellation, MD Windows A/B/C, 4L depth-matched ablations, BCDB/PolyOmics counterexamples, pSMILES 218k encoder, and unattached SI items',
      ],
    },
    metrics: [
      { value: { zh: '0.28 M', en: '0.28 M' }, label: { zh: '总参数量（无预训练）', en: 'Total Params (No Pretrain)' } },
      { value: { zh: '50.91 meV', en: '50.91 meV' }, label: { zh: 'VIPEA 平均 RMSE (−37.3%)', en: 'VIPEA Mean RMSE (−37.3%)' } },
      { value: { zh: '0.3118', en: '0.3118' }, label: { zh: 'MD 窗口 B NMSE (−15.1%)', en: 'MD Window B NMSE (−15.1%)' } },
      { value: { zh: '13.3× / 14.8×', en: '13.3× / 14.8×' }, label: { zh: '相对 Uni-Macro 推理提速', en: 'Inference Speedup vs Uni-Macro' } },
    ],
  },
  loadPage: () =>
    import('./components/UniMacro2Page').then((m) => ({ default: m.UniMacro2Page })),
}

export default paperModule

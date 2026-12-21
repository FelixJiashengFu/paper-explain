import type { Lang, PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export interface GiftersMetaExtended extends PaperCatalogItem {
  subtitle: Record<Lang, string>
  received: string
  accepted: string
  publishedOnline: string
  funding: Record<Lang, string>
  correspondence: string
  editorAndReviewer: Record<Lang, string>
}

export const GIFTERS_META: GiftersMetaExtended = {
  slug: 'gifters-trustworthy-materials-ai',
  category: 'trustworthy-materials-ai',
  categoryLabel: {
    zh: '可信材料 AI 与自主实验室',
    en: 'Trustworthy Materials AI & SDLs',
  },
  categoryShortLabel: {
    zh: '可信材料 AI',
    en: 'Trustworthy AI',
  },
  badge: 'NatCS',
  date: '2026-12-18',
  addedAt: '2026-12-18T18:50:00Z',
  venue: 'Nature Computational Science · Perspective',
  license: '© 2026 Springer Nature America, Inc.',
  doi: '10.1038/s43588-026-01077-8',
  doiUrl: 'https://doi.org/10.1038/s43588-026-01077-8',
  received: '2025-11-03',
  accepted: '2026-10-07',
  publishedOnline: '2026-12-18',
  correspondence: 'ashley.dale@utoronto.ca; jason.hattrick.simpers@utoronto.ca',
  title: {
    zh: '从自主实验室到 Z 分数：构建面向材料发现的可信人工智能（GIFTERS）',
    en: 'Building Trustworthy AI for Materials Discovery from Autonomous Laboratories to Z-Scores',
  },
  subtitle: {
    zh: '多伦多大学与田纳西大学团队在 Nature Computational Science 发表观点文章：提出面向材料科学的七维可信 AI 框架 GIFTERS，厘清不确定性量化（UQ）与可信度（TAI）的边界，通过对 63 篇实验验证文献的编码审计揭露“高精度 ≠ 可信”及贝叶斯方法的“公平—鲁棒错配”，并从气候、医疗、司法与教育引入可迁移工具与四大未来路线。',
    en: 'A Nature Computational Science Perspective introducing GIFTERS—a seven-principle trustworthy AI framework for materials science. Disentangles UQ from TAI, audits 63 experimentally validated papers to expose why accuracy fails to imply trustworthiness and why Bayesian studies diverge on fairness vs. robustness, and transfers battle-tested tools from climate science, healthcare, criminal justice, and education.',
  },
  originalTitle:
    'Building trustworthy AI for materials discovery from autonomous laboratories to Z-scores',
  authors: 'Benhour Amirian*, Ashley S. Dale*, Sergei Kalinin & Jason Hattrick-Simpers',
  affiliation: {
    zh: '多伦多大学（材料科学与工程系、Acceleration Consortium、Vector Institute、Schwartz Reisman Institute）· 田纳西大学诺克斯维尔分校',
    en: 'University of Toronto (MSE, Acceleration Consortium, Vector Institute, Schwartz Reisman Institute) · University of Tennessee, Knoxville',
  },
  funding: {
    zh: 'Schmidt Sciences (Eric and Wendy Schmidt AI in Science Fellowship, A.S.D.) · 加拿大国家研究委员会 CSTIP CBMI (J.H.-S., B.A.)',
    en: 'Schmidt Sciences (A.S.D.) · NRC Canada CSTIP Critical Battery Materials Initiative (J.H.-S., B.A.)',
  },
  editorAndReviewer: {
    zh: '审稿人：Markus Stricker · 主管编辑：Kaitlin McCardle',
    en: 'Peer reviewer: Markus Stricker · Primary Handling Editor: Kaitlin McCardle',
  },
  summary: {
    zh: '针对材料发现中 AI/ML “高指标却难采信”的核心瓶颈，本文提出 GIFTERS 七维可信框架（泛化性、可解释性、公平性、透明性、可解释归因、鲁棒性与稳定性）。通过对 63 篇含实验验证的文献（31 篇贝叶斯、32 篇非贝叶斯）的实证编码，研究发现总分中位数仅为 5/7，两类方法总分无显著差异（Mann–Whitney U = 523, P = 0.69），但贝叶斯研究在公平性上显著更低（OR = 0.06, q < 0.001）、鲁棒性上显著更高（OR = 4.5, q = 0.049）；若从“上游去偏”收紧为“含下游子群分层验证”的严格公平标准，达标率由 32/63（51%）暴跌至 2/63（3%），且 0/63 报告了软件质量指标。R² 达 0.998 的研究仍可能仅得 1/7，表明高性能绝不等价于可信 AI。',
    en: 'Addressing the trust bottleneck in AI-driven materials discovery, this Perspective defines the seven-principle GIFTERS framework (Generalizability, Interpretability, Fairness, Transparency, Explainability, Robustness, Stability). Coding 63 experimentally validated papers (31 Bayesian, 32 non-Bayesian) yields a median score of 5/7 with no total-score gap (U = 523, P = 0.69), yet sharp attribute divergence: Bayesian papers score far lower on fairness (OR = 0.06, q < 0.001) and higher on robustness (OR = 4.5, q = 0.049). Tightening fairness from upstream mitigation to include downstream subgroup checks collapses compliance from 32/63 (51%) to 2/63 (3%), while 0/63 report software quality metrics. Even R² = 0.998 can coincide with a 1/7 GIFTERS score.',
  },
  highlights: {
    zh: [
      'GIFTERS 七维自查雷达与文献原型台：自由勾选 7 项维度与严格子群/软件质量检查，一键载入中位文献 (5/7)、Sharma R²=0.998 (1/7)、Koizumi (2/7) 等画像',
      'UQ 校准 / 锐度 / 离散度 / 紧密度实时模拟器（Fig. 2）：拖动偏差、置信缩放 α 与异方差强度，即时渲染校准曲线、±3σ 置信带与 NLL',
      'Kailkhura Fig. 5 少数类误差对比台：复现 5 大材料性质 × 3 类别在 GBR 基线与迁移学习下的 MAE/MSE/R²，揭示总体均值掩盖少数类失灵',
      '63 篇文献统计检验台（Mann–Whitney U = 523 + Fisher OR 2×2 沙盒）与实时交互 Taylor 稳定性图（Law of Cosines）',
    ],
    en: [
      'Interactive GIFTERS heptagon radar & archetype scorer: toggle all 7 attributes plus strict subgroup fairness and software QA checks against published profiles',
      'Live UQ Calibration / Sharpness / Dispersion / Tightness lab (Fig. 2): adjust bias, confidence scale α, and heteroscedasticity with real-time calibration curve & NLL',
      'Kailkhura Fig. 5 minority-class explorer: reproduces all 5 properties × 3 classes across baseline GBR vs. transfer learning (MAE, MSE, R²)',
      '63-paper audit lab (Mann–Whitney U = 523 & 2×2 Fisher OR sandbox) plus live polar Taylor Diagram stability workbench (ref. 213)',
    ],
  },
  metrics: [
    {
      value: { zh: '5 / 7', en: '5 / 7' },
      label: { zh: '63 篇文献中位总分', en: 'Median Score (63 Papers)' },
    },
    {
      value: { zh: '32→2 / 63', en: '32→2 / 63' },
      label: { zh: '宽松→严格公平 (51%→3%)', en: 'Lenient→Strict Fairness' },
    },
    {
      value: { zh: '0.06 / 4.5', en: '0.06 / 4.5' },
      label: { zh: '贝叶斯公平 / 鲁棒 OR', en: 'Bayesian F / R Odds Ratio' },
    },
    {
      value: { zh: '0 / 63', en: '0 / 63' },
      label: { zh: '报告软件质量指标比例', en: 'Software Quality Metrics' },
    },
  ],
}

export const GIFTERS_BIBTEX = `@article{Amirian2026GIFTERS,
  author  = {Amirian, Benhour and Dale, Ashley S. and Kalinin, Sergei and Hattrick-Simpers, Jason},
  title   = {Building trustworthy AI for materials discovery from autonomous laboratories to Z-scores},
  journal = {Nature Computational Science},
  year    = {2026},
  doi     = {10.1038/s43588-026-01077-8},
  url     = {https://doi.org/10.1038/s43588-026-01077-8}
}`

export const GIFTERS_NAV_SECTIONS: readonly PaperNavSection[] = [
  { id: 'gf-hero', label: { zh: '概览与核心诊断', en: 'Overview & Thesis' } },
  { id: 'gf-framework', label: { zh: '§1 GIFTERS 七维框架', en: '§1 GIFTERS Framework' } },
  { id: 'gf-uq', label: { zh: '§2 UQ 与校准实验室', en: '§2 UQ & Calibration Lab' } },
  { id: 'gf-cases', label: { zh: '§3 案例与 Fig. 5 台', en: '§3 Cases & Fig. 5 Lab' } },
  { id: 'gf-audit', label: { zh: '§4 63 篇文献审计', en: '§4 63-Paper Audit' } },
  { id: 'gf-transfer', label: { zh: '§5 跨学科与 Taylor 图', en: '§5 Transfer & Taylor' } },
  { id: 'gf-roadmap', label: { zh: '§6 未来路线与核查', en: '§6 Roadmap & Audit' } },
]

export const HERO_KPIS = [
  {
    value: '5 / 7',
    label: { zh: '文献总分中位数', en: 'Median GIFTERS Score' },
    note: { zh: '63 篇实验验证论文普遍缺失 ≥2 项', en: 'Most omit ≥2 of 7 attributes (n=63)' },
  },
  {
    value: 'U = 523',
    label: { zh: '贝叶斯 vs 非贝叶斯', en: 'Bayesian vs. Non-Bayesian' },
    note: { zh: 'n₁=31 vs n₂=32 · P = 0.69 无总分差', en: 'n₁=31 vs n₂=32 · P = 0.69 (n.s.)' },
  },
  {
    value: '51% → 3%',
    label: { zh: '公平性收紧暴跌', en: 'Fairness Strict Collapse' },
    note: { zh: '32/63 上游去偏 → 2/63 含子群验证', en: '32/63 upstream → 2/63 + subgroup check' },
  },
  {
    value: 'R² = 0.998',
    label: { zh: '最高精度反例仅 1/7', en: 'R²=0.998 Scored 1/7' },
    note: { zh: 'Sharma 等 (ref. 147) · 6 维全为 0', en: 'Ref. 147 · 0 on six GIFTERS items' },
  },
] as const

export const HERO_THREE_COLUMNS = [
  {
    badge: { zh: '核心悖论 · Core Paradox', en: 'Core Paradox' },
    accent: 'border-rose-500/30 bg-rose-500/10 text-rose-800 dark:text-rose-200',
    title: { zh: '高预测精度绝不等价于可信', en: 'Accuracy Does Not Imply Trust' },
    verdict: {
      zh: '综述最低分的论文 (ref. 147) 报告介电性能回归 R² > 0.99（最高 0.998），却在 7 项 GIFTERS 属性中仅得 1 分；另一主动学习基准 (ref. 70) 亦仅得 2/7。',
      en: 'The lowest-scoring paper (ref. 147) reports R² > 0.99 (up to 0.998) for dielectric regressions while scoring 1/7 on GIFTERS; ref. 70 similarly scores 2/7.',
    },
    points: {
      zh: [
        '所有 63 篇文献无一报告软件质量指标（0/63）',
        '单元测试与可维护性缺位直接关联科学复现危机',
        'GIFTERS 将“性能之外的可信品质”转为可编码证据',
      ],
      en: [
        '0/63 studies reported software quality metrics',
        'Missing unit testing feeds the reproducibility crisis',
        'GIFTERS encodes concrete artifacts, never mere claims',
      ],
    },
  },
  {
    badge: { zh: '贝叶斯盲区 · UQ ≠ TAI', en: 'Bayesian Blind Spot' },
    accent: 'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-200',
    title: { zh: '把“观测噪声”误作“数据公平”', en: 'Noise Modeling ≠ Data Fairness' },
    verdict: {
      zh: '贝叶斯与非贝叶斯研究总分持平，但分项发生剧烈错配：贝叶斯鲁棒性显著更高（OR=4.5, q=0.049），公平性却骤降（OR=0.06, q<0.001）。',
      en: 'Total scores tie, but attributes split sharply: Bayesian papers excel on robustness (OR=4.5, q=0.049) while lagging severely on fairness (OR=0.06, q<0.001).',
    },
    points: {
      zh: [
        '不均衡数据集仍会产生“非常自信但有偏的后验”',
        '集成方差可能反映建模稳定性而非真实数据不确定性',
        '透明性、人类问责与能耗等维度无法由 UQ 替代',
      ],
      en: [
        'Imbalanced data still yields a confident biased posterior',
        'Ensemble spread can reflect stability rather than data noise',
        'Transparency, accountability, and energy need non-UQ metrics',
      ],
    },
  },
  {
    badge: { zh: '跨界处方 · Actionable Path', en: 'Cross-Domain Path' },
    accent: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200',
    title: { zh: '先修特征，再做验证，人机共治', en: 'Fix Features First, Human in Loop' },
    verdict: {
      zh: '从气候科学、医疗、司法与教育成熟方案借力，补齐下游子群评估、分布外距离度量、代码可读性与超参稳定性 Taylor 图。',
      en: 'Adopt proven safeguards from climate, healthcare, justice, and education: subgroup checks, OOD distances, FAIR software metrics, and Taylor diagrams.',
    },
    points: {
      zh: [
        'MAARS (医疗)：多模态中融合，子群平衡准确率差 ≤ 0.05',
        'FAIREDU (教育)：回归消除敏感代理关联，再验证指标',
        '四大前沿：弱物理约束、SDL 互锁量表、NLP 弃权、HITL',
      ],
      en: [
        'MAARS (health): mid-fusion transformer, ≤0.05 subgroup gap',
        'FAIREDU (ed.): remove proxy correlations before scoring',
        '4 fronts: weak physics, SDL readiness, NLP abstention, HITL',
      ],
    },
  },
] as const

export interface GiftersAttributeDef {
  key: 'G' | 'I' | 'F' | 'T' | 'E' | 'R' | 'S'
  name: Record<Lang, string>
  definition: Record<Lang, string>
  materialsMethods: Record<Lang, string>
  crossDomainUpgrade: Record<Lang, string>
  caveat: Record<Lang, string>
}

export const GIFTERS_ATTRIBUTES: readonly GiftersAttributeDef[] = [
  {
    key: 'G',
    name: { zh: '泛化性 · Generalizability', en: 'Generalizability' },
    definition: {
      zh: '在未知真值的未见数据上维持性能：包括分布偏移稳健、持续学习与面向更大更复杂环境的快速适应（ref. 37 三属性）。',
      en: 'Maintains performance on unseen data where ground truth is unknown: distribution-shift resilience, continual learning, and fast scaling adaptation (ref. 37).',
    },
    materialsMethods: {
      zh: '留出化学空间/相区测试、多温区外推（如 GNoME 在 400 K 训练、1,000 K 测试）。',
      en: 'Held-out chemistry/phase splits, temperature extrapolation (e.g., GNoME trained at 400 K, tested at 1,000 K).',
    },
    crossDomainUpgrade: {
      zh: '用 Wasserstein/EMD、Mahalanobis 或 Jensen–Shannon 散度显式区分“插值 vs 外推”；引入前向/后向迁移（FWT/BWT）与组合泛化压力测试。',
      en: 'Quantify interpolation vs. extrapolation via Wasserstein/EMD, Mahalanobis, or JSD; track continual-learning BWT/FWT and compositional stress tests.',
    },
    caveat: {
      zh: '文献常声称“泛化”却未界定测试集究竟是插值还是外推。',
      en: 'Studies frequently claim generalization without distinguishing interpolation from extrapolation.',
    },
  },
  {
    key: 'I',
    name: { zh: '可解释性 · Interpretability', en: 'Interpretability' },
    definition: {
      zh: '模型自身内部推理机制（参数、架构与逻辑流程）可用人类可理解方式表达，属于“白盒/内在可理解”。',
      en: 'Internal reasoning and structure (parameters, architecture, logic) are directly expressible in human-understandable terms.',
    },
    materialsMethods: {
      zh: '代理模型（GP）、特定核函数、决策树、特征工程、符号回归（refs 39–45）、每类独立小模型（Kailkhura）。',
      en: 'Surrogate models, basis kernels, decision trees, feature engineering, symbolic regression (refs 39–45), per-class models.',
    },
    crossDomainUpgrade: {
      zh: '引入神经符号结构与双超参透明降维（Griffin 等 ref. 96），并结合物理描述符交叉核验。',
      en: 'Combine neurosymbolic constraints and low-hyperparameter reductions with physics-based descriptors.',
    },
    caveat: {
      zh: '注意与 Explainability（事后用第二模型解释）区分，二者重叠但不等价。',
      en: 'Distinct from post-hoc Explainability (a second model explaining the first), though they overlap.',
    },
  },
  {
    key: 'F',
    name: { zh: '公平性 · Fairness', en: 'Fairness' },
    definition: {
      zh: '避免在训练中引入或放大针对个体、群体或（在材料科学中）特定材料类别、工艺路线、实验室来源的数据偏见。',
      en: 'Avoids introducing or amplifying biases across individuals, groups, or materials classes, processing routes, and origin labs.',
    },
    materialsMethods: {
      zh: '重采样、对抗学习、事后校准（ref. 49）；防泄漏去重切分（ref. 51）；聚类+代表性子采样（ref. 93）。',
      en: 'Resampling, adversarial learning, post-hoc calibration (ref. 49); deduplicated splits (ref. 51); clustering + subsampling (ref. 93).',
    },
    crossDomainUpgrade: {
      zh: '严格执行下游子群分层性能报告（如医疗 MAARS 平衡准确率差 ≤ 0.05）；用 FAIREDU 多元回归先消除仪器/工艺/来源等敏感代理关联。',
      en: 'Add downstream subgroup-stratified reporting (MAARS ≤0.05 gap); apply FAIREDU regression to scrub hidden proxy correlations before training.',
    },
    caveat: {
      zh: '本综述最显著短板：宽松编码 32/63 (51%)，含子群报告仅 5/63，严格达标仅 2/63 (3%)！',
      en: 'Biggest blind spot: lenient 32/63 (51%), subgroup reporting 5/63, strict compliance 2/63 (3%).',
    },
  },
  {
    key: 'T',
    name: { zh: '透明性 · Transparency', en: 'Transparency' },
    definition: {
      zh: '开放模型结构与参数、训练/测试数据以及训练/评估/部署代码，使他人能理解并重复完整开发流程。',
      en: 'Provides access to model structure, parameters, train/test data, and training/deployment software for independent replication.',
    },
    materialsMethods: {
      zh: '公开权重与代码仓库（在本次编码中，全部或部分开源即记 T=1）。',
      en: 'Released weights and code repositories (scored T=1 for full or partial open source in this review).',
    },
    crossDomainUpgrade: {
      zh: '补齐 Semmelrock 7 类完整复现产物（假设/方法/源码/硬件/依赖/实验装置/实验代码）、IJMI 自查清单、FAIR 量化指标、FMTI 13 维度及单元测试/代码可读性度量。',
      en: 'Adopt Semmelrock’s 7 completeness artifacts, IJMI checklists, quantitative FAIR metrics, FMTI 13 aspects, unit tests, and readability scores.',
    },
    caveat: {
      zh: '即使放宽至“开源即 T=1”，63 篇论文中仍无一篇报告软件质量指标（0/63）。',
      en: 'Even though open-source earned T=1, zero studies (0/63) reported software quality metrics.',
    },
  },
  {
    key: 'E',
    name: { zh: '可解释归因 · Explainability', en: 'Explainability' },
    definition: {
      zh: '在输入数据语境下理解模型预测，通常借助第二解释模型完成（含单实例与全局归因）。',
      en: 'Makes predictions understandable in the context of input data, typically using a secondary explainer model.',
    },
    materialsMethods: {
      zh: '全局特征归因（SHAP、LIME、部分依赖图 PDP）、单实例反事实解释（ref. 58）及 t-SNE 轨迹可视化（Fig. 4c）。',
      en: 'Global attribution (SHAP, LIME, PDP), counterfactuals (ref. 58), and t-SNE trajectory maps (Fig. 4c).',
    },
    crossDomainUpgrade: {
      zh: '借鉴气候科学原型层（prototype layers, ref. 163）回溯真实微观结构样例、材料反事实图网络（MEGAN, ref. 165）及预警仪表盘。',
      en: 'Adopt climate-science prototype layers (ref. 163) tracing predictions to real microstructures, counterfactual GNNs (MEGAN, ref. 165), and clear dashboards.',
    },
    caveat: {
      zh: '反事实推理在材料领域仍处于早期阶段，但可避免昂贵盲目试错实验。',
      en: 'Counterfactuals remain underused in materials science despite high potential to cut costly bench trials.',
    },
  },
  {
    key: 'R',
    name: { zh: '鲁棒性 · Robustness', en: 'Robustness' },
    definition: {
      zh: '确认模型学到了独立于数据噪声的表征：涵盖测量噪声（如 XRD 散粒噪声）与采样噪声（有限/有偏策展）。',
      en: 'Confirms representations are independent of stochastic data noise: measurement noise (e.g., XRD shot noise) and sampling noise.',
    },
    materialsMethods: {
      zh: '显式测量噪声建模（GP/BNN 似然项）、跨物理模型一致性（MD vs DFT）、变温扰动测试（400 K → 1,000 K）与多成本/质量低保真检验。',
      en: 'Explicit noise likelihoods (GP/BNN), MD vs. DFT trend checks, temperature stress tests (400 K → 1,000 K), and multi-fidelity cost perturbations.',
    },
    crossDomainUpgrade: {
      zh: '显式区分偶然噪声（aleatoric）与认知不确定性（epistemic），防止将噪声处理误当作数据公平。',
      en: 'Keep aleatoric noise modeling strictly separated from demographic/material-class fairness.',
    },
    caveat: {
      zh: '贝叶斯研究在 R 项上显著领先非贝叶斯（OR=4.5, q=0.049），但主因是其自带噪声项。',
      en: 'Bayesian papers lead significantly on R (OR=4.5, q=0.049), largely because noise terms are built in.',
    },
  },
  {
    key: 'S',
    name: { zh: '稳定性 · Stability', en: 'Stability' },
    definition: {
      zh: '面对超参数或模型权重的微扰，训练收敛至等价终态，证明结论来自数据与物理而非偶然调参。',
      en: 'Under perturbations to hyperparameters or weights, training converges to an equivalent state—showing results reflect data, not tuning luck.',
    },
    materialsMethods: {
      zh: '多折/重复优化收敛到一致 Pareto 前沿与超体积（ref. 91）、不同随机种子/编码下低方差（ref. 90）、独立训练双集成（ref. 95）。',
      en: 'Repeated optimizations converging to similar Pareto fronts/hypervolumes (ref. 91), multi-seed/encoding invariance (ref. 90), twin ensembles (ref. 95).',
    },
    crossDomainUpgrade: {
      zh: '系统报告超参优化器对比（Optuna/Vizier/SMAC/Hyperband/Tune）、Flexynesis 可审计仪表盘与成对检验，并用 Taylor 图浓缩多配置统计特征。',
      en: 'Report systematic HPO sensitivity (Optuna/Vizier/SMAC/Hyperband/Tune), paired tests, auditable dashboards, and compact Taylor diagrams (ref. 213).',
    },
    caveat: {
      zh: '非贝叶斯研究中因重训算力开销高，稳定性检验常被淡化或省略。',
      en: 'Often deprioritized in non-Bayesian ML due to the compute cost of repeated retraining.',
    },
  },
]

export interface ArchetypePreset {
  id: string
  label: Record<Lang, string>
  desc: Record<Lang, string>
  scores: Record<'G' | 'I' | 'F' | 'T' | 'E' | 'R' | 'S', boolean>
  strictSubgroup: boolean
  softwareQa: boolean
  sourceNote: Record<Lang, string>
}

export const PAPER_ARCHETYPES: readonly ArchetypePreset[] = [
  {
    id: 'median',
    label: { zh: '语料中位画像 (5/7)', en: 'Corpus Median (5/7)' },
    desc: {
      zh: '反映 63 篇文献的中位数水平（5/7）：多数研究至少遗漏 2 项维度（示例展示缺失严格公平与稳定性检验的典型组合）。',
      en: 'Reflects the 63-paper median (5/7): most studies omit at least two attributes (illustrative omission profile; exact SI matrix unavailable).',
    },
    scores: { G: true, I: true, F: false, T: true, E: true, R: true, S: false },
    strictSubgroup: false,
    softwareQa: false,
    sourceNote: { zh: '审读示意（中位数 5/7 为原文确切值，具体勾选组合为示意）', en: 'Illustrative combination matching exact median 5/7' },
  },
  {
    id: 'ref147',
    label: { zh: 'ref. 147 反例 (1/7)', en: 'Ref. 147 (1/7)' },
    desc: {
      zh: 'Sharma 等 (2025) 尖晶石纳米颗粒介电回归：R² 超过 0.99（最高 0.998），却有 6 项 GIFTERS 属性得 0 分，总分仅 1/7。',
      en: 'Sharma et al. (2025) spinel nanoparticle regression: R² > 0.99 (up to 0.998) yet scores 0 on six GIFTERS attributes (total 1/7).',
    },
    scores: { G: true, I: false, F: false, T: false, E: false, R: false, S: false },
    strictSubgroup: false,
    softwareQa: false,
    sourceNote: { zh: '原文确认总分 1/7（哪 1 项得 1 分在 SI，正文未列，此处仅作总量示意）', en: 'Total 1/7 verbatim from p. 7 (specific active bit in SI, not attached)' },
  },
  {
    id: 'ref70',
    label: { zh: 'ref. 70 反例 (2/7)', en: 'Ref. 70 (2/7)' },
    desc: {
      zh: 'Koizumi 等 (2024) 精度导向主动学习基准：总分仅 2/7，印证高 benchmark 精度不等同于可信度报告完整。',
      en: 'Koizumi et al. (2024) accuracy-focused active-learning benchmark: total GIFTERS score 2/7.',
    },
    scores: { G: true, I: false, F: false, T: false, E: false, R: true, S: false },
    strictSubgroup: false,
    softwareQa: false,
    sourceNote: { zh: '原文确认总分 2/7（具体哪 2 项见 SI，此处仅作总量示意）', en: 'Total 2/7 verbatim from p. 7 (specific bits in SI)' },
  },
  {
    id: 'bayesian',
    label: { zh: '贝叶斯偏科画像', en: 'Bayesian Profile' },
    desc: {
      zh: '体现 Fisher 检验揭露的结构性错配：强鲁棒性/噪声建模（OR=4.5）但弱数据公平性（OR=0.06）。',
      en: 'Illustrates the Fisher-test divergence: strong robustness/noise modeling (OR=4.5) paired with weak fairness (OR=0.06).',
    },
    scores: { G: true, I: true, F: false, T: true, E: true, R: true, S: true },
    strictSubgroup: false,
    softwareQa: false,
    sourceNote: { zh: '基于原文 p. 7 统计方向构造的教学原型', en: 'Illustrative profile reflecting p. 7 OR directions' },
  },
  {
    id: 'ideal',
    label: { zh: '完全可信标杆 (7/7+)', en: 'Full TAI Target (7/7+)' },
    desc: {
      zh: '同时满足 GIFTERS 全 7 项、严格下游子群公平分层评估（2/63 水平）以及软件工程质量/单元测试指标（0/63 待突破）。',
      en: 'Satisfies all 7 GIFTERS items plus strict downstream subgroup evaluation (currently 2/63) and software QA metrics (0/63).',
    },
    scores: { G: true, I: true, F: true, T: true, E: true, R: true, S: true },
    strictSubgroup: true,
    softwareQa: true,
    sourceNote: { zh: '本文建议的目标实践标杆', en: 'Target benchmark recommended by the Perspective' },
  },
]

export interface DomainFrameworkRow {
  domain: Record<Lang, string>
  priorities: Record<Lang, string>
  ref: string
}

export const CROSS_DOMAIN_TAI_MATRIX: readonly DomainFrameworkRow[] = [
  {
    domain: { zh: '计算机视觉 (CV)', en: 'Computer Vision' },
    priorities: {
      zh: '透明性、安全与安保、隐私、公平与正义、责任、自由与自治、可持续性、鲁棒性',
      en: 'Transparency, safety & security, privacy, fairness & justice, responsibility, freedom & autonomy, sustainability, robustness',
    },
    ref: 'ref. 13',
  },
  {
    domain: { zh: '自然语言处理 (NLP)', en: 'NLP' },
    priorities: {
      zh: '机器伦理、毒性控制、隐私、公平与正义、刻板印象、对抗示例鲁棒性、OOD 鲁棒性',
      en: 'Machine ethics, toxicity, privacy, fairness & justice, stereotyping, adversarial demonstration & OOD robustness',
    },
    ref: 'ref. 12',
  },
  {
    domain: { zh: '医疗健康 (Healthcare)', en: 'Healthcare' },
    priorities: {
      zh: '可解释机器人、预测性、可解释决策支持、医疗可信审查、数据安全、透明性、可信医疗物联网',
      en: 'Explainable robotics, predictiveness, explainable decision support, trustworthy review, data security, transparency, trustworthy IoMT',
    },
    ref: 'ref. 10',
  },
  {
    domain: { zh: '材料科学 (GIFTERS)', en: 'Materials (GIFTERS)' },
    priorities: {
      zh: '泛化性、可解释性、公平性、透明性、可解释归因、鲁棒性、稳定性 + 物理定律对齐与多保真度融合',
      en: 'Generalizability, Interpretability, Fairness, Transparency, Explainability, Robustness, Stability + physics alignment & multi-fidelity data',
    },
    ref: 'This work',
  },
]

export interface UqMethodPanel {
  id: string
  name: string
  shortType: Record<Lang, string>
  muDef: string
  sigmaDef: string
  note: Record<Lang, string>
  inCaptionList: boolean
}

export const FIG1_UQ_PANELS: readonly UqMethodPanel[] = [
  {
    id: 'nn',
    name: 'CGCNN (Standard NN)',
    shortType: { zh: '点预测基线', en: 'Point baseline' },
    muDef: '\\Delta\\hat{E}',
    sigmaDef: '\\text{— (none)}',
    note: { zh: '无内置不确定性输出，仅作均值基线。', en: 'No uncertainty output; baseline reference.' },
    inCaptionList: true,
  },
  {
    id: 'ensemble',
    name: 'NN Ensemble',
    shortType: { zh: '非贝叶斯集成', en: 'Non-Bayesian ensemble' },
    muDef: '\\Delta\\hat{E} := \\mu',
    sigmaDef: '\\mathrm{UQ} := \\sigma',
    note: { zh: '多网络方差可能混合建模稳定性与数据不确定性（ref. 80）。', en: 'Spread may reflect modeling stability rather than data noise (ref. 80).' },
    inCaptionList: false,
  },
  {
    id: 'nn-delta-nn',
    name: 'In-series NNs (NNΔNN)',
    shortType: { zh: '串联残差', en: 'In-series residual' },
    muDef: '\\text{Target}:=\\Delta E',
    sigmaDef: '\\mathrm{UQ}:=\\hat{\\varepsilon},\\;\\varepsilon=\\Delta\\hat{E}-\\Delta E',
    note: { zh: '第二网络直接拟合第一网络的预测残差。', en: 'Second NN predicts residual error of the first.' },
    inCaptionList: true,
  },
  {
    id: 'dropout',
    name: 'Dropout NN (MC)',
    shortType: { zh: '近似贝叶斯', en: 'Approx. Bayesian' },
    muDef: '\\Delta\\hat{E} := \\mu',
    sigmaDef: '\\mathrm{UQ} := \\sigma',
    note: { zh: '推断期多次随机失活采样近似后验分布（ref. 87）。', en: 'Repeated dropout passes approximate posterior spread (ref. 87).' },
    inCaptionList: true,
  },
  {
    id: 'bnn',
    name: 'Bayesian NN (BNN)',
    shortType: { zh: '全贝叶斯', en: 'Full Bayesian' },
    muDef: '\\Delta\\hat{E} := \\mu',
    sigmaDef: '\\mathrm{UQ} := \\sigma',
    note: { zh: '权重视为概率分布，融合先验与似然。', en: 'Places priors on network weights to form posterior predictions.' },
    inCaptionList: true,
  },
  {
    id: 'gp',
    name: 'Gaussian Process (GP)',
    shortType: { zh: '核方法贝叶斯', en: 'Kernel Bayesian' },
    muDef: '\\Delta\\hat{E}(x)',
    sigmaDef: '\\mathrm{UQ}(x)',
    note: { zh: '解析后验均值与协方差，小数据与主动学习常见。', en: 'Analytical posterior mean/variance; common in BO.' },
    inCaptionList: true,
  },
  {
    id: 'gp-nn-mean',
    name: 'GP with NN mean (GP_NN-μ)',
    shortType: { zh: '混合代理', en: 'Hybrid surrogate' },
    muDef: '\\text{NN mean}+\\text{GP}',
    sigmaDef: '\\mathrm{UQ}(x)',
    note: { zh: '以神经网络预测作为高斯过程的先验均值函数。', en: 'Uses NN prediction as prior mean for GP.' },
    inCaptionList: false,
  },
  {
    id: 'cfgp',
    name: 'CFGP (Best Overall)',
    shortType: { zh: '卷积特征+GP', en: 'Conv-fed GP' },
    muDef: '\\Delta\\hat{E}(h_{\\text{conv}})',
    sigmaDef: '\\mathrm{UQ}(h_{\\text{conv}})',
    note: { zh: 'Fig. 1 综合最佳：校准度、锐度与 NLL 优于 BNN 与纯 GP（ref. 77）。', en: 'Top overall performer on calibration, sharpness & NLL in ref. 77.' },
    inCaptionList: true,
  },
]

export interface KailkhuraPropertyData {
  key: 'energy' | 'volume' | 'bandgap' | 'formation' | 'stability'
  label: Record<Lang, string>
  distPrinted: [number, number, number]
  distNote?: Record<Lang, string>
  gbr: {
    mae: [number, number, number]
    mse: [number, number, number]
    r2: [number, number, number]
  }
  proposed: {
    mae: [number, number, number]
    mse: [number, number, number]
    r2: [number, number, number]
  }
}

/** Verbatim from Fig. 5c (conventional GBR) and Fig. 5d (proposed w/ transfer learning), p. 6 (ref. 93). */
export const KAILKHURA_FIG5_DATA: readonly KailkhuraPropertyData[] = [
  {
    key: 'energy',
    label: { zh: '单原子能量 (Energy/atom)', en: 'Energy per atom' },
    distPrinted: [1, 63, 26],
    distNote: {
      zh: '原文 Fig. 5c 印作 (1%, 63%, 26%)，三项之和为 90%（疑为排版漏字，原样保留并标注）',
      en: 'Printed verbatim as (1%, 63%, 26%) in Fig. 5c — sums to 90% (flagged in audit ledger)',
    },
    gbr: { mae: [0.17, 0.13, 0.11], mse: [0.05, 0.04, 0.03], r2: [0.94, 0.97, 0.95] },
    proposed: { mae: [0.13, 0.13, 0.07], mse: [0.04, 0.03, 0.02], r2: [0.95, 0.98, 0.953] },
  },
  {
    key: 'volume',
    label: { zh: '单原子体积 (Volume/atom)', en: 'Volume per atom' },
    distPrinted: [42, 55, 3],
    gbr: { mae: [0.46, 0.58, 1.3], mse: [0.52, 0.83, 6.3], r2: [0.93, 0.96, 0.89] },
    proposed: { mae: [0.39, 0.54, 1.2], mse: [0.43, 0.80, 6.7], r2: [0.94, 0.96, 0.88] },
  },
  {
    key: 'bandgap',
    label: { zh: '带隙 (Bandgap energy)', en: 'Bandgap energy' },
    distPrinted: [94, 5, 1],
    gbr: { mae: [0.02, 0.49, 0.77], mse: [0.02, 0.49, 1.29], r2: [1.0, 0.55, -0.13] },
    proposed: { mae: [0.01, 0.49, 0.70], mse: [0.02, 0.55, 1.42], r2: [1.0, 0.51, -0.24] },
  },
  {
    key: 'formation',
    label: { zh: '生成能 (Formation energy)', en: 'Formation energy' },
    distPrinted: [40, 53, 7],
    gbr: { mae: [0.10, 0.08, 0.14], mse: [0.02, 0.01, 0.07], r2: [0.97, 0.80, 0.47] },
    proposed: { mae: [0.08, 0.08, 0.2], mse: [0.02, 0.01, 0.07], r2: [0.97, 0.82, 0.46] },
  },
  {
    key: 'stability',
    label: { zh: '稳定性 (Stability)', en: 'Stability' },
    distPrinted: [8, 89, 3],
    gbr: { mae: [0.12, 0.08, 0.23], mse: [0.04, 0.01, 0.33], r2: [-0.86, 0.86, -0.09] },
    proposed: { mae: [0.08, 0.07, 0.19], mse: [0.03, 0.01, 0.31], r2: [-0.36, 0.87, -0.05] },
  },
]

export interface CaseStudyCard {
  id: string
  ref: string
  title: Record<Lang, string>
  domain: Record<Lang, string>
  paradigm: 'Bayesian' | 'Non-Bayesian'
  giftersHighlight: string[]
  summary: Record<Lang, string>
  evidence: Record<Lang, string>
}

export const CASE_STUDIES: readonly CaseStudyCard[] = [
  {
    id: 'oc20',
    ref: 'ref. 85 · Fig. 2',
    title: { zh: 'Open Catalyst 2020 吸附能 UQ 基准', en: 'OC20 Adsorption-Energy UQ Benchmark' },
    domain: { zh: '催化 · CGCNN', en: 'Catalysis · CGCNN' },
    paradigm: 'Bayesian',
    giftersHighlight: ['R', 'S', 'I'],
    summary: {
      zh: '系统对比 k-fold 集成、MC Dropout 与证据回归（evidential regression, γ, ν, α, β）三种 UQ 方法，并以准确度、锐度、离散度、校准度与紧密度五维评估。',
      en: 'Benchmarks k-fold ensembling, MC dropout, and evidential regression (γ, ν, α, β) inside CGCNN on Open Catalyst 2020 across 5 UQ metrics.',
    },
    evidence: {
      zh: '三步工作流：Step 1 UQ 建模 → Step 2 分位数/校准/紧密度评分 → Step 3 高/低可信 ±3σ 对比。',
      en: '3-step pipeline: apply UQ → score accuracy/sharpness/dispersion/calibration/tightness → contrast ±3σ trust bands.',
    },
  },
  {
    id: 'hea',
    ref: 'ref. 91 · Fig. 3',
    title: { zh: '高熵耐火合金多目标贝叶斯优化 (TS-EMO)', en: 'High-Entropy Alloy Multi-Objective BO (TS-EMO)' },
    domain: { zh: '合金 · MD/DFT', en: 'Alloys · MD/DFT' },
    paradigm: 'Bayesian',
    giftersHighlight: ['I', 'E', 'S', 'R'],
    summary: {
      zh: '在四元成分空间 {x_Mo, x_Nb, x_Ta, x_Ti} 上用 GP 代理结合谱采样与 NSGA-II 遗传算法寻找 Pareto 前沿，并以超体积（HV）增益指导采样。',
      en: 'Explores {x_Mo, x_Nb, x_Ta, x_Ti} → {α_L, C_P, B, BCC%} via GP surrogates, spectral sampling, NSGA-II, and expected HV improvement.',
    },
    evidence: {
      zh: '重复优化收敛到相似 Pareto 前沿（S）；跨 MD 与 DFT 物理模型趋势一致（R）。',
      en: 'Repeated runs converge to matching Pareto fronts (S); consistent trends across MD and DFT (R).',
    },
  },
  {
    id: 'synth',
    ref: 'ref. 90 · Fig. 4',
    title: { zh: 'BMS-911543 化学合成贝叶斯实验设计', en: 'BMS-911543 Synthesis BO-EI Optimization' },
    domain: { zh: '有机合成 · JAK2 抑制剂', en: 'Synthesis · JAK2 Inhibitor' },
    paradigm: 'Bayesian',
    giftersHighlight: ['I', 'E', 'R', 'S'],
    summary: {
      zh: '将机理过渡态洞察、高通量实验与响应面建模融合进 BO-EI，探索超 10⁵（>100,000）个配体/碱/溶剂/温度/时间反应配置。',
      en: 'Combines mechanistic studies, HTE, and BO-EI to navigate >100,000 (>10⁵) reaction configurations for BMS-911543.',
    },
    evidence: {
      zh: '用 t-SNE 投影轨迹展示探索–开发平衡（E）；多编码与多起点方差与最差损失均低（R/S）。',
      en: 't-SNE projections explain explore/exploit trajectories (E); low variance across restarts and encodings (R/S).',
    },
  },
  {
    id: 'mfbo',
    ref: 'ref. 94',
    title: { zh: '多保真度贝叶斯优化最佳实践', en: 'Multi-Fidelity Bayesian Optimization' },
    domain: { zh: '资源受限筛选', en: 'Budget-Constrained Search' },
    paradigm: 'Bayesian',
    giftersHighlight: ['I', 'E', 'R', 'S'],
    summary: {
      zh: '用规则决策图、核函数设计与迭代选择机制权衡昂贵高保真与廉价低保真实验，避免错误跨保真关联。',
      en: 'Uses rule-based decision charts and principled kernels to balance expensive high-fidelity and cheap low-fidelity data.',
    },
    evidence: {
      zh: '以简单懊悔（simple regret）提升可解释性（I）；超参保持跨保真相关性（S）。',
      en: 'Simple regret metrics aid interpretability (I); hyperparameters preserve cross-fidelity correlations (S).',
    },
  },
  {
    id: 'polysulfate',
    ref: 'ref. 95',
    title: { zh: '耐高温聚硫酸酯高通量筛选', en: 'Heat-Resistant Polysulfates Screening' },
    domain: { zh: '储能聚合物', en: 'Electrostatic Energy Storage' },
    paradigm: 'Non-Bayesian',
    giftersHighlight: ['F', 'S', 'E'],
    summary: {
      zh: '典型非贝叶斯可信实践：重采样缓解数据不均衡（F），独立训练两套集成模型验证稳定性（S），采用 SHAP 分析（E）。',
      en: 'Non-Bayesian TAI exemplar: dataset resampling (F), two independently trained ensembles (S), and SHAP feature attribution (E).',
    },
    evidence: {
      zh: '证明无先验/后验建模同样可落地多项 GIFTERS 原则。',
      en: 'Shows GIFTERS principles apply cleanly without Bayesian posteriors.',
    },
  },
  {
    id: 'gnome',
    ref: 'ref. 51',
    title: { zh: 'GNoME 规模化晶体发现与跨温验证', en: 'GNoME Large-Scale Discovery & Temp Stress Test' },
    domain: { zh: '晶体稳定性', en: 'Crystal Discovery' },
    paradigm: 'Non-Bayesian',
    giftersHighlight: ['F', 'R', 'S'],
    summary: {
      zh: '防止等价样本同时落入训练集与测试集（F），用深度集成衡量稳定性（S），并实施跨温度鲁棒性验证（R）。',
      en: 'Prevents equivalent structures leaking across splits (F), checks deep-ensemble stability (S), and tests temperature shifts (R).',
    },
    evidence: {
      zh: '在 T = 400 K 采样数据上训练，同时在 T = 400 K 与 T = 1,000 K 评估。',
      en: 'Trained on T = 400 K samples, then evaluated at both T = 400 K and T = 1,000 K.',
    },
  },
]

export const AUDIT_LITERATURE_STATS = {
  totalPapers: 63,
  bayesianCount: 31, // refs 85, 90, 91, 93, 94, 97–122
  nonBayesianCount: 32, // refs 39, 51, 65, 70, 95, 96, 123–148
  medianScore: 5,
  mannWhitneyU: 523,
  mannWhitneyP: 0.69,
  fisherFairnessOr: 0.06,
  fisherFairnessQ: '< 0.001',
  fisherRobustnessOr: 4.5,
  fisherRobustnessQ: 0.049,
  lenientFairnessCount: 32,
  subgroupReportedCount: 5,
  strictFairnessCount: 2,
  softwareQualityCount: 0,
  bayesianRefList: '85, 90, 91, 93, 94, 97–122',
  nonBayesianRefList: '39, 51, 65, 70, 95, 96, 123–148',
} as const

export const CROSS_DOMAIN_TOOLKIT = [
  {
    domain: { zh: '气候科学 · Climate Science', en: 'Climate Science' },
    ref: 'ref. 162',
    color: 'text-sky-700 dark:text-sky-300 border-sky-500/25 bg-sky-500/10',
    headline: { zh: '原型层、反事实推理与人类可操作界面', en: 'Prototypes, Counterfactuals & Dashboards' },
    methods: {
      zh: [
        '原型层（ref. 163）：将预测回溯到真实样本，便于材料学家对应微观结构或成分',
        '反事实推理（ref. 164 / MEGAN ref. 165）：在昂贵实验前模拟“若改变合成条件会怎样”',
        '预警仪表盘与简洁摘要：打通透明性→人类在环→问责与对齐闭环',
      ],
      en: [
        'Prototype layers (ref. 163): trace predictions to real microstructural/composition exemplars',
        'Counterfactuals (ref. 164 / MEGAN ref. 165): test “what-if” hypotheses before costly bench runs',
        'Warning dashboards & standardized summaries supporting human-in-the-loop accountability',
      ],
    },
  },
  {
    domain: { zh: '医疗健康 · Healthcare (MAARS)', en: 'Healthcare (MAARS)' },
    ref: 'ref. 149',
    color: 'text-emerald-700 dark:text-emerald-300 border-emerald-500/25 bg-emerald-500/10',
    headline: { zh: '多模态中融合降低跨子群偏差', en: 'Mid-Fusion Transformer for Subgroup Parity' },
    methods: {
      zh: [
        '为影像、报告与临床记录分设分支并在中层融合，抑制单一模态偏差与过拟合',
        '跨年龄与性别子群报告平衡准确率差异 ≤ 0.05 且 AUROC 稳定',
        '直接映射至材料表征：显微图像 + 衍射谱 + 成分数据多模态融合',
      ],
      en: [
        'Separate branches per modality fused mid-network to cut bias and variance',
        'Balanced accuracy within 0.05 and stable AUROC across age and sex subgroups',
        'Maps cleanly to materials: microscopy + diffraction + composition fusion',
      ],
    },
  },
  {
    domain: { zh: '刑事司法 · Criminal Justice (RCN)', en: 'Criminal Justice (RCN)' },
    ref: 'ref. 150',
    color: 'text-violet-700 dark:text-violet-300 border-violet-500/25 bg-violet-500/10',
    headline: { zh: 'SMOTE + 分层切分 + 代理变量审计', en: 'SMOTE + Stratified Split + Proxy Audit' },
    methods: {
      zh: [
        '采用 SMOTE 过采样稀有类别，并以分层 80/20 切分保持类别比例',
        '利用 SHAP 审计是否依赖隐性代理变量，用聚类检查族群过度/欠采样',
        '映射至材料科学：平衡稀有相区与少见工艺路线',
      ],
      en: [
        'SMOTE oversampling for minority cases with stratified 80/20 train/validation split',
        'SHAP proxy-variable checks paired with clustering to spot over/under-representation',
        'Maps to rare crystal phases and under-represented synthesis routes',
      ],
    },
  },
  {
    domain: { zh: '教育 AI · Education (FAIREDU)', en: 'Education (FAIREDU)' },
    ref: 'ref. 166',
    color: 'text-amber-700 dark:text-amber-300 border-amber-500/25 bg-amber-500/10',
    headline: { zh: '“先修特征，再看指标”去代理预处理', en: '“Fix Features First, Then Confirm”' },
    methods: {
      zh: [
        '在训练集拟合多元回归并应用于测试集，切断敏感与非敏感变量的统计关联',
        '模型无关，可对比 Fair-SMOTE、重加权与差异影响消除器等基线',
        '映射至材料科学：将仪器型号、合成路线或来源实验室视为敏感属性去偏',
      ],
      en: [
        'Fits multivariate regression on train set (applied to test) to scrub sensitive-variable links',
        'Model-agnostic; benchmarked against Fair-SMOTE, reweighing & disparate impact remover',
        'Treats instrument type, synthesis route, or origin lab as sensitive attributes to de-bias',
      ],
    },
  },
] as const

export const TRANSPARENCY_SEVEN_ARTIFACTS: readonly { id: number; name: Record<Lang, string>; note: Record<Lang, string> }[] = [
  { id: 1, name: { zh: '研究假设 (Hypothesis)', en: 'Hypothesis' }, note: { zh: '明确待检验科学命题与适用边界', en: 'Explicit testable scientific claim & scope' } },
  { id: 2, name: { zh: '预测方法 (Prediction method)', en: 'Prediction method' }, note: { zh: '完整模型结构、损失与超参配置', en: 'Architecture, objective, and hyperparameters' } },
  { id: 3, name: { zh: '模型源码 (Source code)', en: 'Source code' }, note: { zh: '可运行、有可读性文档与单元测试', en: 'Runnable, readable, and unit-tested code' } },
  { id: 4, name: { zh: '硬件规格 (Hardware specs)', en: 'Hardware specifications' }, note: { zh: 'GPU/CPU 型号、精度与算力预算', en: 'Compute hardware, precision, and budget' } },
  { id: 5, name: { zh: '软件依赖 (Software dependences)', en: 'Software dependences' }, note: { zh: '锁定版本的环境与随机种子', en: 'Pinned environments and library versions' } },
  { id: 6, name: { zh: '实验设置 (Experiment set-up)', en: 'Experiment set-up' }, note: { zh: '仪器校准标准、协议与切分策略', en: 'Protocol, calibration, and data splits' } },
  { id: 7, name: { zh: '实验源码 (Experiment source code)', en: 'Experiment source code' }, note: { zh: '完整复现图表、指标与统计检验脚本', en: 'End-to-end scripts reproducing tables/figures' } },
]

export const FUTURE_FRONTS = [
  {
    id: 'physics',
    num: '01',
    title: { zh: '无闭式方程时的弱物理与知识引导学习', en: 'Weak Physics & Knowledge-Guided Learning' },
    desc: {
      zh: '真实实验往往没有现成控制方程。未来需将弱物理先验、领域规律、实验协议与仪器传递函数直接编码为模型先验，并通过消融研究量化每个先验在分布偏移下的校准变化。',
      en: 'Experimental systems rarely possess closed-form PDEs. Encode weak physics, domain regularities, lab protocols, and instrument transfer functions as priors, stress-testing them via bench experiments.',
    },
    metric: {
      zh: '建议新指标：物理定律违背频率（physical-violation frequency）与软物理校准增益',
      en: 'New metric: physical-principle violation frequency & soft-physics calibration gain',
    },
    refs: 'refs 214–218',
  },
  {
    id: 'sdl',
    num: '02',
    title: { zh: '自主实验室（SDL）中的机器人可信 AI', en: 'Trust for Robotics AI/ML in Self-Driving Labs' },
    desc: {
      zh: '引入“实验室自主就绪量表”（laboratory autonomy readiness scale），强制包含经验证的安全互锁、不确定性驱动探索、校准漂移自动延期机制及跨仪器可复现验证。',
      en: 'Adopt a laboratory autonomy readiness scale: verified safety interlocks, uncertainty-guided exploration, automatic pause on calibration drift, and cross-instrument reproducibility.',
    },
    metric: {
      zh: '建议新产物：任务级计分卡（task-level scorecards）连接可审计性、不确定性与解释',
      en: 'New artifact: task-level scorecards linking auditability, uncertainty & explanation',
    },
    refs: 'refs 219–225',
  },
  {
    id: 'nlp',
    num: '03',
    title: { zh: '带显式可信指标的材料自然语言模型', en: 'NLP Models with Explicit Trust Metrics' },
    desc: {
      zh: '借鉴 NLP 置信度机制，在证据不足时主动“弃权/暂缓建议”；开展系统错误分析与人类认知对齐检验；将文本挖掘候选材料与物理描述符及可解释规则交叉核验。',
      en: 'Use confidence metrics to withhold suggestions lacking strong evidence, run structured error analysis, assess human alignment, and cross-check text-mined candidates with physics descriptors.',
    },
    metric: {
      zh: '建议机制：低置信弃权阈值 + 物理描述符双闸门核验',
      en: 'Mechanism: confidence abstention gate + physics-descriptor cross-check',
    },
    refs: 'refs 226–230',
  },
  {
    id: 'hitl',
    num: '04',
    title: { zh: '人机在环（HITL）与领域专家一等安全阀', en: 'Human-in-the-Loop as First-Class Safeguard' },
    desc: {
      zh: '整合置信门控、错误审计、专家引导控制、保持定义域的适应性与物理可解释性。根据模型不确定性动态分配人机权重，并在项目开始前预先规划人类角色、职责与认知负荷边界。',
      en: 'Unify confidence gating, error auditing, expert-guided control, and domain-preserving adaptation; dynamically weight human expertise against model uncertainty with roles planned in advance.',
    },
    metric: {
      zh: '核心理念：人类专家及时拦截 AI 与机器人遗漏的异常与故障',
      en: 'Principle: human experts catch unexpected anomalies missed by AI/robot loops',
    },
    refs: 'refs 231–234',
  },
] as const

export interface AuditLedgerEntry {
  tag: '原文' | '审读推导' | '不可核实'
  tagEn: 'Verbatim' | 'Derivation' | 'Unverified'
  topic: Record<Lang, string>
  detail: Record<Lang, string>
  location: string
}

export const AUDIT_LEDGER: readonly AuditLedgerEntry[] = [
  {
    tag: '原文',
    tagEn: 'Verbatim',
    topic: { zh: '出版日期核验（OCR 占位符修正）', en: 'Online publication date verified vs. OCR' },
    detail: {
      zh: '第 1 页 OCR 文本误识别为 “Published online: xx xx xxxx”，经第 1 页原版截图人工核验为 “Published online: 18 December 2026”（收稿 2025-11-03，接收 2026-10-07）。',
      en: 'Page 1 OCR read “xx xx xxxx”, whereas the page 1 image clearly displays “Published online: 18 December 2026” (received 3 Nov 2025, accepted 7 Oct 2026).',
    },
    location: 'p. 1 (screenshot)',
  },
  {
    tag: '审读推导',
    tagEn: 'Derivation',
    topic: { zh: 'Fig. 1 图注数量与子图面板数不一致', en: 'Fig. 1 caption vs. panel count mismatch' },
    detail: {
      zh: '图注写为 “Six different strategies”（列出 NN、BNN、NNΔNN、GP、Dropout NN、CFGP），但实际图中绘制了 8 个独立面板，额外包含 NN ensemble 与 GP_NN-μ（两者均源自 ref. 77）。',
      en: 'Caption states “Six different strategies” and names six, yet the graphic renders 8 distinct panels (adding NN ensemble and GP with NN mean).',
    },
    location: 'p. 3 · Fig. 1',
  },
  {
    tag: '原文',
    tagEn: 'Verbatim',
    topic: { zh: 'Fig. 2 Tightness 档位原图核验（修正 OCR 误识）', en: 'Fig. 2 tightness bands verified vs. OCR' },
    detail: {
      zh: '第 4 页原图 Tightness 面板四档区间实为 10%、30%、50%、90%（OCR 误识为 60%）；Calibration 面板左上标签 “Underconfident” 的首字母 U 被纵轴略微裁切。',
      en: 'Page 4 Tightness graphic shows 10%, 30%, 50%, 90% intervals (OCR misread 50% as 60%); Calibration y-axis slightly clips the leading “U” in “Underconfident”.',
    },
    location: 'p. 4 · Fig. 2',
  },
  {
    tag: '审读推导',
    tagEn: 'Derivation',
    topic: { zh: 'Fig. 5c/d 少数类改善并非跨指标单调', en: 'Fig. 5c/d minority gains are not monotonic across metrics' },
    detail: {
      zh: '尽管 Fig. 5 图注称迁移学习“在少数类改善最大”，但逐格核对可见：体积（3% 类）MSE 6.3→6.7、R² 0.89→0.88；带隙（1% 类）MSE 1.29→1.42、R² −0.13→−0.24；生成能（7% 类）MAE 0.14→0.20、R² 0.47→0.46，均出现小幅回退（MAE 在 4/5 少数类下降，稳定性 8%/3% 类 R² 仍为负值）。',
      en: 'While the Fig. 5 caption highlights minority-class gains, checking every cell reveals slight regressions under TL in Volume (3%: MSE 6.3→6.7, R² 0.89→0.88), Bandgap (1%: MSE 1.29→1.42, R² −0.13→−0.24), and Formation energy (7%: MAE 0.14→0.20, R² 0.47→0.46).',
    },
    location: 'p. 6 · Fig. 5c–d',
  },
  {
    tag: '审读推导',
    tagEn: 'Derivation',
    topic: { zh: 'Fig. 5c 单原子能量分布百分比之和 = 90%', en: 'Fig. 5c Energy/atom class percentages sum to 90%' },
    detail: {
      zh: '原文 Fig. 5c 印作 (1%, 63%, 26%)，相加仅 90%（其余 4 项性质均恰好为 100%）。本页如实复现原数并显式标记，疑似原图排印漏字（如 11% 误印为 1%），不擅自篡改。',
      en: 'Fig. 5c prints (1%, 63%, 26%) summing to 90% (the other four properties sum to 100%). Displayed verbatim without silently altering.',
    },
    location: 'p. 6 · Fig. 5c',
  },
  {
    tag: '审读推导',
    tagEn: 'Derivation',
    topic: { zh: '63 篇文献分组计数与 Mann–Whitney U 复算一致', en: 'n₁=31 / n₂=32 count checks out against U=523' },
    detail: {
      zh: '按正文引文号计数：贝叶斯 5 + (122−97+1) = 31 篇，非贝叶斯 6 + (148−123+1) = 32 篇，合计 63 篇。正态近似下 E[U] = 496，σ_U ≈ 72.74，U=523 对应 z ≈ 0.371、双侧 P ≈ 0.71（含并列修正后与正文 P = 0.69 高度一致）。',
      en: 'Citation lists yield n₁=31 Bayesian and n₂=32 non-Bayesian (63 total). Uncorrected normal approx gives E[U]=496, σ≈72.74, z=0.371, P≈0.71 — matching reported P=0.69 closely.',
    },
    location: 'pp. 6–7',
  },
  {
    tag: '不可核实',
    tagEn: 'Unverified',
    topic: { zh: 'Supplementary Information 原始编码矩阵未附', en: 'Supplementary Information not attached' },
    detail: {
      zh: 'SI Section 8.1（评分编码手册）、SI Table 1 与 SI Fig. 1–2（63 篇论文逐项 0/1 得分、G/I/T/E/S 分项 Fisher q 值与精确 2×2 列联计数）、SI Section 9（并列秩修正细节）均不在本次 PDF 内，故无法独立复核非显著项计数与 ref. 147 / ref. 70 各自具体得分项。',
      en: 'SI Sec. 8.1 codebook, SI Table 1, SI Figs. 1–2 (63-paper matrix & G/I/T/E/S exact counts), and SI Sec. 9 tie-correction details are absent from the PDF. Illustrative 2×2 tables are explicitly marked as non-verbatim.',
    },
    location: 'SI (external DOI)',
  },
  {
    tag: '原文',
    tagEn: 'Verbatim',
    topic: { zh: '作者自述的抽样与边界局限', en: 'Author-stated scope & sampling limits' },
    detail: {
      zh: '63 篇文献为“方法学广度代表样本”，并非全领域随机统计抽样；GIFTERS 亦明确省略了伦理、环境能耗、人类问责与双向价值对齐等更广义议题。',
      en: 'The 63-paper corpus targets methodological breadth rather than statistical representativeness; GIFTERS also explicitly excludes specific ethics, accountability, alignment, and environmental-impact metrics.',
    },
    location: 'pp. 2, 6',
  },
]

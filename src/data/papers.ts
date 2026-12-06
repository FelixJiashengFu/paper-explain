export type Lang = 'zh' | 'en'

export interface PaperCatalogItem {
  slug: string
  category: 'formal-ai' | 'stat-mech' | 'drug-discovery'
  categoryLabel: Record<Lang, string>
  badge: string
  date: string
  venue: string
  license: string
  doi: string
  doiUrl: string
  title: Record<Lang, string>
  originalTitle: string
  authors: string
  affiliation: Record<Lang, string>
  summary: Record<Lang, string>
  highlights: Record<Lang, string[]>
  metrics: Array<{ value: Record<Lang, string>; label: Record<Lang, string> }>
}

export const PAPER_CATALOG: readonly PaperCatalogItem[] = [
  {
    slug: 'medlean-safety-world-model',
    category: 'formal-ai',
    categoryLabel: {
      zh: '形式化验证与医疗 AI',
      en: 'Formal Verification & Medical AI',
    },
    badge: 'QED',
    date: '2026-12-03',
    venue: 'arXiv:2612.06157v1 [cs.AI]',
    license: 'arXiv Preprint',
    doi: 'arXiv:2612.06157v1',
    doiUrl: 'https://arxiv.org/abs/2612.06157',
    title: {
      zh: 'MedLean：在多模态大模型时代复兴形式化医疗验证作为安全世界模型',
      en: 'MedLean: A Modest Step Toward Reviving Formal Medical Verification as a Safety World Model in the Era of MLLMs',
    },
    originalTitle:
      'MedLean: A Modest Step Toward Reviving Formal Medical Verification as a Safety World Model in the Era of MLLMs',
    authors: 'Zhihao Tang, Chao Li, Jun Zhao',
    affiliation: {
      zh: '清华大学 · 京东健康国际（JD Health International Inc.）',
      en: 'Tsinghua University · JD Health International Inc.',
    },
    summary: {
      zh: '将 4 部 2026 NCCN / CSCO 肿瘤指南（1,029 条记录）编译为 1,861 条页码锚定的 Lean 4 三值逻辑规则与 23 条零 sorry 定理：MLLM 负责非结构化解析与临床表述，经过数学证明的 Lean 4 内核提供约 1 ms 全案确定性安全门控与 {0,1} RLVF 奖励。Z3 全空间审计揭露 362 条二值假阴性漏洞；在 428 例跨癌种评测中将高危动作全面清零。',
      en: 'Compiles 4 NCCN & CSCO 2026 oncology guidelines (1,029 records) into 1,861 page-anchored Lean 4 three-valued rules and 23 zero-sorry theorems. MLLMs bridge usability barriers while the proved kernel provides ~1 ms whole-case safety gating and {0,1} RLVF rewards, eliminating all 362 binary-default leaks across 428 multi-cancer cases.',
    },
    highlights: {
      zh: [
        '可交互三值逻辑 (⊤/⊥/unk) 实时核验器：现场推演 B.1 MLB-010、B.2 MLB-001、B.3 MLB-004 与 Eq. (4) 一票否决',
        '1,029 条指南记录 → 1,861 条 Lean 4 规则编译矩阵 & Z3 107,338 组合全空间等价审计',
        '428 例基准与 Fig. 3(a)：二值规则导致 GPT-6.2-Astra 职责完成率骤降 22.8–43.8 pp',
        '50 对 RLVF 防刷分压力测试（0% 漏放 vs Judge 14%）& 全部 23 条机检定理目录',
      ],
      en: [
        'Live 3-valued Lean 4 kernel lab: interactive B.1 MLB-010, B.2 MLB-001, B.3 MLB-004 & Eq. (4) veto',
        'Table 1 compiler coverage (1,029 → 1,861 rules) & Z3 107,338-combo cross-solver equivalence',
        '428-case benchmark + Fig. 3(a) chart showing Plain Rule -22.8 to -43.8 pp duty collapse on Astra',
        '50-pair anti-hacking test (0% leak vs 14% Judge) & complete 23 Proofs.lean theorems catalog',
      ],
    },
    metrics: [
      { value: { zh: '1,861 / 23', en: '1,861 / 23' }, label: { zh: 'Lean 4 规则 / 定理', en: 'Lean 4 Rules / Proofs' } },
      { value: { zh: '362 条', en: '362' }, label: { zh: '检出二值盲放漏洞', en: 'Binary Leaks Exposed' } },
      { value: { zh: '0 / 428', en: '0 / 428' }, label: { zh: '高危与盲放动作', en: 'High-Risk Releases' } },
      { value: { zh: '98.4% / 100%', en: '98.4% / 100%' }, label: { zh: 'DeepSeek / Astra 认证率', en: 'DeepSeek / Astra Cert' } },
    ],
  },
  {
    slug: 'rax-dt-docking',
    category: 'drug-discovery',
    categoryLabel: {
      zh: '计算药物设计与分子对接',
      en: 'Molecular Docking & Workflow QA',
    },
    badge: 'MIT',
    date: '2026-12-04',
    venue: 'ChemRxiv Preprint · CC-BY 4.0 · MIT Code',
    license: 'CC-BY 4.0 / MIT',
    doi: '10.26434/chemrxiv.15009171/v2',
    doiUrl: 'https://doi.org/10.26434/chemrxiv.15009171/v2',
    title: {
      zh: 'RaX-DT：面向自动化分子对接与可复现管线验证的开源平台',
      en: 'RaX-DT: An Open-Source Platform for Automated Molecular Docking Workflows and Reproducible Pipeline Validation',
    },
    originalTitle:
      'RaX-DT: An Open-Source Platform for Automated Molecular Docking Workflows and Reproducible Pipeline Validation',
    authors: 'Amir Hosein Ghavi, Bita Barazandeh Shirvan, ..., Mehran Beiraghi Toosi',
    affiliation: {
      zh: '马什哈德医科大学（伊朗 · 罕见儿科神经疾病研究中心 / 药学院）',
      en: 'Mashhad University of Medical Sciences (Rare Pediatric Neurological Diseases Center & School of Pharmacy)',
    },
    summary: {
      zh: '自动化对接往往不是败在打分引擎，而是败在配体准备、蛋白清洗、搜索框定位与后处理的接口处。RaX-DT 将五容器 Docker Compose 架构与零信任可验证对话助手封装成端到端管线，并在 231 个 DUD-E / LIT-PCBA 共晶结构上完成整体验证（186 个成功完成，SR0 65.1%，SR5 77.4%），同时捕获了一个导致 60 Å 偏离且静默返回 0.00 kcal/mol 的搜索框缺陷。',
      en: 'Automated docking workflows fail most often at the interfaces between preparation, pocket definition, and post-processing rather than the scoring engine. RaX-DT unifies a 5-container Docker Compose stack and an optional database-verified assistant, validates all stages end-to-end across 231 DUD-E and LIT-PCBA co-crystals (186 completed; SR0 65.1%, SR5 77.4%), and catches a 60 Å silent box-placement defect.',
    },
    highlights: {
      zh: [
        '5 容器 Docker Compose 架构图与数据库反查防幻觉机制',
        '交互式“60 Å 搜索框静默失效”三维投影实验室（复现 Fig. 3）',
        '231 结构验证漏斗、Table 1/2 精确指标与 Fisher 精确检验 (p = 0.0124)',
        '5 大 Web 对接平台（SwissDock / DockThor / PlasmoDocking / EasyDock）对比',
      ],
      en: [
        '5-container Docker Compose map & zero-trust DB verification assistant',
        'Interactive 60 Å silent box-placement defect simulator (Fig. 3)',
        '231-structure funnel, Table 1/2 breakdown & Fisher exact test (p = 0.0124)',
        'Side-by-side comparison of 5 automated docking platforms',
      ],
    },
    metrics: [
      { value: { zh: '231 结构', en: '231' }, label: { zh: '端到端验证共晶', en: 'Co-Crystals Tested' } },
      { value: { zh: '65.1%', en: '65.1%' }, label: { zh: 'Top-1 命中 ≤ 2.0 Å', en: 'SR0 (≤ 2.0 Å)' } },
      { value: { zh: '77.4%', en: '77.4%' }, label: { zh: 'Top-5 命中 ≤ 2.0 Å', en: 'SR5 (≤ 2.0 Å)' } },
      { value: { zh: '60 Å', en: '60 Å' }, label: { zh: '捕获静默框偏移缺陷', en: 'Silent Box Defect' } },
    ],
  },
  {
    slug: 'binary-nucleation-circuit',
    category: 'stat-mech',
    categoryLabel: {
      zh: '统计力学与大气成核',
      en: 'Stat. Mech. & Nucleation',
    },
    badge: '2026',
    date: '2026-12-04',
    venue: 'ChemRxiv Preprint · CC-BY 4.0',
    license: 'CC-BY 4.0',
    doi: '10.26434/chemrxiv.15013333/v1',
    doiUrl: 'https://doi.org/10.26434/chemrxiv.15013333/v1',
    title: {
      zh: '基于团簇热化学与精确 Becker-Döring 动力学的二元成核解析理论',
      en: 'Binary Nucleation from Cluster Thermochemistry with Exact Becker-Döring Kinetics',
    },
    originalTitle:
      'Binary Nucleation from Cluster Thermochemistry with Exact Becker-Döring Kinetics',
    authors: 'Haide Wu, Roope Halonen',
    affiliation: {
      zh: '南京大学 · 南京–赫尔辛基大气与地球系统科学学院（苏州）',
      en: 'Nanjing–Helsinki Institute in Atmospheric and Earth System Sciences, Nanjing University',
    },
    summary: {
      zh: '将二元分子团簇网络严格映射为串并联电阻网络并求得含清扫损失的精确闭式解；把非谐量子化学自由能代入自洽形成功，无需任何拟合参数即可跨越 208–292 K 复现 CERN CLOUD 实验成核速率，并给出过垒后损失导致“成核定理高估临界尺寸”的精确修正。',
      en: 'Maps binary cluster Becker-Döring kinetics onto a series-parallel resistor circuit with shunt losses to obtain an exact closed-form rate. Combining anharmonic QC thermochemistry with self-consistent work of formation predicts CERN CLOUD H2SO4–NH3 rates across 208–292 K without fitting and quantifies post-barrier loss inflation in the nucleation theorem.',
    },
    highlights: {
      zh: [
        '6 步精确解析电路求闭式解（含星-三角 Y-Δ 变换）',
        '内嵌 Table S1（25 个硫酸–氨团簇 × 5 温度）实时求解器',
        '非谐自由能修正 −3/2(a+b−1)kBT 与 125 组 CLOUD 实验对比',
        '速率控制度 χ 与含损失动力学成核定理全推导',
      ],
      en: [
        'Exact 6-step resistor circuit & Y-Δ ladder solver',
        'Live Table S1 solver across 25 H2SO4–NH3 clusters & 5 CLOUD temps',
        'Anharmonic −3/2(a+b−1)kBT shift vs harmonic & Dunne fit',
        'Degree of rate control χ & Kinetic Nucleation Theorem with losses',
      ],
    },
    metrics: [
      { value: { zh: '0', en: '0' }, label: { zh: '拟合参数', en: 'Fitted Params' } },
      { value: { zh: '93 / 125', en: '93 / 125' }, label: { zh: '命中 CLOUD 误差棒', en: 'Hit CLOUD Error Bars' } },
      { value: { zh: '160 量级', en: '160 orders' }, label: { zh: '数值验证跨度', en: 'Orders Validated' } },
      { value: { zh: '+1.6 分子', en: '+1.6 mol.' }, label: { zh: '损失引起的尺寸偏差', en: 'Loss Size Bias' } },
    ],
  },
]

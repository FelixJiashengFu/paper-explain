import type { PaperModule } from '@/data/paperTypes'

export const paperModule: PaperModule = {
  meta: {
    slug: 'genice3-ice-generator',
    category: 'molecular-simulation',
    categoryLabel: {
      zh: '分子模拟与计算化学',
      en: 'Molecular Simulation & Computational Chemistry',
    },
    categoryShortLabel: {
      zh: '分子模拟',
      en: 'Mol. Sim.',
    },
    badge: 'ChemRxiv',
    date: '2026-12-16',
    addedAt: '2026-12-16T23:30:00Z',
    venue: 'ChemRxiv Preprint · v3 · CC-BY 4.0',
    license: 'CC-BY 4.0',
    doi: '10.26434/chemrxiv.15013523/v3',
    doiUrl: 'https://doi.org/10.26434/chemrxiv.15013523/v3',
    title: {
      zh: 'GenIce3：面向氢无序冰与笼形水合物的重设计结构生成器',
      en: 'GenIce3: Redesigned Generator for Hydrogen-Disordered Ices and Clathrate Hydrates',
    },
    originalTitle: 'GenIce3: Redesigned generator for hydrogen-disordered ices and clathrate hydrates',
    authors: 'Masakazu Matsumoto, Takuma Yagasaki, Hideki Tanaka',
    affiliation: {
      zh: '冈山大学 异分野基础科学研究所（RIIS）· 大阪大学 基础工学研究科 · Engineering Advancement Association of Japan（ENAA）',
      en: 'Okayama University (RIIS) · Osaka University · Engineering Advancement Association of Japan (ENAA)',
    },
    summary: {
      zh: 'GenIce3 是生成氢无序冰与笼形水合物初始构型的开源 Python 包（v3.1.3, MIT, Python ≥3.11）。它把冰规则求解器 genice-core 拆成独立包（≥1.6），外围用响应式依赖引擎管理“输入 → cell/lattice_sites → graph/cages → fixed_edges → digraph → orientations → 导出”的依赖图：给输入赋值只标记失效，读结果只算必要祖先，3456 分子强极化晶胞二次导出由 1.5 s 降到 0.06 s（25×）。新能力包括任意目标极化指标 (nx,ny,nz) 的两阶段搜索（pol_loop_1 随机重定向 + pol_loop_2 逐环翻转）、晶胞内与点式离子掺杂、仅限 Python API 的 H₃O⁺/OH⁻ 与 Bjerrum L/D 缺陷（临时约束 + 后处理保持冰规则）、笼分析导出器 cage_survey、CIF 输入补全，以及插件发现、NDJSON 日志、agent skill 与 llms.txt。定量证据刻意克制：除 25× 缓存加速外，只有一个带种子的算例——6×6×6 共 3456 个水、目标 (0,0,72)，阶段 1 停在 (4,−2,12)，阶段 2 经 6251/10000 次试验命中。',
      en: 'GenIce3 is an open-source Python package (v3.1.3, MIT, Python ≥3.11) that generates hydrogen-disordered ice and clathrate hydrate structures for molecular simulation. The ice-rule solver is split out as genice-core (≥1.6); a reactive dependency engine manages the chain inputs → cell/lattice_sites → graph/cages → fixed_edges → digraph → orientations → export: assigning an input only marks dependents stale, reading a result computes the necessary ancestors only, and re-exporting the 3456-molecule polarized cell drops from 1.5 s to 0.06 s (25×). New capabilities include a two-stage search toward an arbitrary target polarization index (pol_loop_1 random re-assignment, pol_loop_2 cycle reversals), in-cell and spot ionic doping, Python-API-only H₃O⁺/OH⁻ and Bjerrum L/D defects (temporary constraints plus post-processing that keep the ice rules), the cage_survey exporter, CIF completion, and plugin discovery, NDJSON logs, an agent skill and llms.txt. Quantitative evidence is deliberately thin: besides the 25× caching number there is one seeded case — 6×6×6 = 3456 waters, target (0,0,72), stage 1 stalling at (4,−2,12) and stage 2 hitting the target after 6251 of 10000 trials.',
    },
    highlights: {
      zh: [
        '极化控制实验室：4×4 环面方冰（六顶点模型）实时分解同向环、计算极化指标，点击单键制造类水合氢/氢氧根失衡，对比阶段 1 随机重定向与阶段 2 贪心翻环',
        '响应式依赖实验室：点击 Fig. 2 依赖图上的输入触发失效、点击结果只补算缺失祖先，验证“改缺陷只失效 4 个节点、cage_survey 不触发求解器、换水模型只重算 coordinate”',
        '掺杂与缺陷账本：滑杆配平阳离子/阴离子/H₃O⁺/OH⁻/L/D 的供体–受体失衡，实时检验 4(c−a)+2(h−o)+2(L−d)=0，并逐步演示 L/D 缺陷的临时约束与后处理',
        'Pauling 熵与四面体水分子小工具；笼分析欧拉计数（A12=20 顶点、A16=28 顶点）与 CIF 氢位点判定；可交互 CLI 命令构建器逐字复现 §4.1 三条命令；Table 1–2 全表与复现性声明',
      ],
      en: [
        'Polarization lab: a 4×4 square-ice (six-vertex) torus decomposes live into homodromic cycles and computes the polarization index; clicking one bond creates hydronium-like / hydroxide-like imbalances, and stage 1 random re-assignment is contrasted with stage 2 greedy cycle reversal',
        'Reactive DAG lab: click inputs on the Fig. 2 dependency graph to invalidate, click results to recompute only missing ancestors — verify that a defect change invalidates 4 nodes, cage_survey never triggers the solver, and a water-model switch recomputes coordinate only',
        'Doping & defect ledger: sliders balance cation/anion/H₃O⁺/OH⁻/L/D donor–acceptor imbalances against 4(c−a)+2(h−o)+2(L−d)=0, with step-by-step L/D temporary-constraint and post-processing recipes',
        'Pauling entropy and tetrahedral-water widget; cage Euler counts (A12 = 20 vertices, A16 = 28) and CIF hydrogen-site verdicts; an interactive CLI builder reproducing all three §4.1 commands verbatim; full Tables 1–2 and reproducibility claims',
      ],
    },
    metrics: [
      { value: { zh: '25×', en: '25×' }, label: { zh: '缓存复用：1.5 s → 0.06 s', en: 'Cache reuse: 1.5 s → 0.06 s' } },
      { value: { zh: '6251', en: '6251' }, label: { zh: '阶段 2 命中 (0,0,72) 的试验数', en: 'Stage-2 trials to hit (0,0,72)' } },
      { value: { zh: '3456', en: '3456' }, label: { zh: '6×6×6 超胞水分子数', en: 'Waters in the 6×6×6 supercell' } },
      { value: { zh: '3', en: '3' }, label: { zh: '配置同一对象的接口', en: 'Interfaces to one object' } },
    ],
  },
  loadPage: () =>
    import('./components/GenIce3Page').then((m) => ({ default: m.GenIce3Page })),
}

export default paperModule

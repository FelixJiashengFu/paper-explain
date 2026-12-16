import type { PaperModule } from '@/data/paperTypes'

export const paperModule: PaperModule = {
  meta: {
    slug: 'rax-dt-docking',
    category: 'drug-discovery',
    categoryLabel: {
      zh: '计算药物设计与分子对接',
      en: 'Molecular Docking & Workflow QA',
    },
    categoryShortLabel: {
      zh: '分子对接与管线',
      en: 'Docking & QA',
    },
    badge: 'MIT',
    date: '2026-12-04',
    addedAt: '2026-12-06T19:20:14Z',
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
  loadPage: () => import('./components/RaxDtPage').then((m) => ({ default: m.RaxDtPage })),
}

export default paperModule

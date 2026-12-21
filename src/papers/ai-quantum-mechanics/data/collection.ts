import type { CollectionChapter } from '@/data/collections'
import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'
import { NQS_BIBTEX } from '../../nqs-rbm-2017/data/nqsData'
import { SUPERFLUID_BIBTEX } from '../../neural-superfluid-2024/data/superfluidData'
import { QIANKUN_BIBTEX } from '../../qiankunnet-2025/data/qiankunData'
import { FNQS_BIBTEX } from '../../fnqs-foundation-2025/data/fnqsData'
import { FQHL_BIBTEX } from '../../fqhl-magnet-2026/data/fqhlData'
import { METADESIGN_BIBTEX } from '../../metadesign-quantum-experiments/data/metadesignData'

export const AI_QM_CHAPTERS: readonly CollectionChapter[] = [
  {
    id: 'nqs-2017',
    label: { zh: 'NQS 2017', en: 'NQS 2017' },
    title: { zh: '受限玻尔兹曼机求解量子多体问题', en: 'Solving the Quantum Many-Body Problem with ANNs' },
    authors: 'Giuseppe Carleo & Matthias Troyer',
    reference: 'Science 355, 602–606 · 10.1126/science.aag2302',
    relatedSlug: 'nqs-rbm-2017',
  },
  {
    id: 'superfluid-2024',
    label: { zh: 'Superfluid 2024', en: 'Superfluid 2024' },
    title: { zh: '神经网络超流体波函数（AGPs FermiNet）', en: 'Neural Wave Functions for Superfluids' },
    authors: 'Wan Tong Lou et al.',
    reference: 'Phys. Rev. X 14, 021030 · arXiv:2305.06989',
    relatedSlug: 'neural-superfluid-2024',
  },
  {
    id: 'qiankun-2025',
    label: { zh: 'QiankunNet 2025', en: 'QiankunNet 2025' },
    title: { zh: '二次量子化自回归 Transformer 求解多电子方程', en: 'Solving the Many-Electron Schrödinger Eq. with a Transformer' },
    authors: 'Honghui Shang et al.',
    reference: 'Nature Communications 16, 8464 · s41467-025-63219-2',
    relatedSlug: 'qiankunnet-2025',
  },
  {
    id: 'fnqs-2025',
    label: { zh: 'FNQS 2025', en: 'FNQS 2025' },
    title: { zh: '跨哈密顿量统一基础神经量子态', en: 'Foundation Neural-Network Quantum States' },
    authors: 'Riccardo Rende et al.',
    reference: 'Nature Communications 16, 7213 · s41467-025-62098-x',
    relatedSlug: 'fnqs-foundation-2025',
  },
  {
    id: 'fqhl-2026',
    label: { zh: 'MagNet 2026', en: 'MagNet 2026' },
    title: { zh: '第一性原理 AI 发现分数量子霍尔液体晶化', en: 'First-Principles AI Finds Crystallization of FQH Liquids' },
    authors: 'Ahmed Abouelkomsan & Liang Fu',
    reference: 'PRX Intelligence · arXiv:2602.03927v2',
    relatedSlug: 'fqhl-magnet-2026',
  },
  {
    id: 'metadesign-2026',
    label: { zh: 'Meta-design 2026', en: 'Meta-design 2026' },
    title: { zh: '语言模型生成代码“元设计”整族量子实验', en: 'Meta-designing Quantum Experiments with Language Models' },
    authors: 'Sören Arlt et al.',
    reference: 'Nature Machine Intelligence 8, 148–157 · s42256-025-01153-0',
    relatedSlug: 'metadesign-quantum-experiments',
  },
]

export const ALL_SIX_BIBTEX = [
  NQS_BIBTEX,
  SUPERFLUID_BIBTEX,
  QIANKUN_BIBTEX,
  FNQS_BIBTEX,
  FQHL_BIBTEX,
  METADESIGN_BIBTEX,
].join('\n\n')

export const meta: PaperCatalogItem = {
  slug: 'ai-quantum-mechanics',
  category: 'quantum-information',
  categoryLabel: { zh: '量子信息', en: 'Quantum information' },
  categoryShortLabel: { zh: '量子信息', en: 'Quantum' },
  badge: '6-Set',
  date: '2026-12-21',
  addedAt: '2026-12-21T22:58:00Z',
  venue: 'Science · PRX · Nature Commun. · PRXI · NMI (2017–2026)',
  license: 'Curated 6-paper reading guide',
  doi: '10.1038/s42256-025-01153-0',
  doiUrl: 'https://doi.org/10.1038/s42256-025-01153-0',
  title: {
    zh: 'AI 与量子力学十年脉络合集（2017–2026 · 六篇核心精讲）',
    en: 'AI for Quantum Mechanics (2017–2026 · Six-paper interactive guide)',
  },
  originalTitle: 'NQS · AGPs Superfluid · QiankunNet · FNQS · MagNet FQHL · Meta-design',
  authors: 'Carleo & Troyer · Lou et al. · Shang et al. · Rende et al. · Abouelkomsan & Fu · Arlt et al.',
  affiliation: {
    zh: 'ETH Zurich · DeepMind · 中科大 · SISSA/EPFL · MIT · 图宾根/马普所/斯坦福',
    en: 'ETH Zurich · DeepMind · USTC · SISSA/EPFL · MIT · Tübingen / MPI / Stanford',
  },
  summary: {
    zh: '串起 2017–2026 年 AI 推动量子力学的六座里程碑：从“紧凑表示波函数”（NQS / AGPs / QiankunNet / FNQS）到“发现新量子相”（MagNet FQHL 晶化）再到“发现通用实验构造规律”（Meta-design）。每篇均配有独立交互实验室、原表核验与审稿批注，并清晰界定“突破求解极限”与“尚未改写基本公理”的边界。',
    en: 'Connects six milestones (2017–2026) from compact neural wavefunctions (NQS, AGPs, QiankunNet, FNQS) to new quantum phases (MagNet FQHL crystallization) and general experimental rules (Meta-design). Each links to its own live interactive lab and audit notes, cleanly separating numerical breakthroughs from still-unsolved fundamental axioms.',
  },
  highlights: {
    zh: [
      '一键跳转 6 篇独立浏览器端实验台与一次复制全部 6 条 BibTeX',
      '四层物理学进展标尺 + 对量子化学 / DFT / PySCF 的启示与交叉审稿纠偏汇总',
    ],
    en: [
      'Direct links to all 6 live browser simulators plus one-click copy for all 6 BibTeX entries',
      'Four-tier physics progress ladder, quantum-chemistry/DFT implications, and cross-paper audit summary',
    ],
  },
  metrics: [
    { value: { zh: '6 篇', en: '6 Papers' }, label: { zh: '均含独立模拟核验引擎', en: 'Each with live lab' } },
    { value: { zh: '2017–2026', en: '2017–2026' }, label: { zh: '十年方法演进脉络', en: '10-year progression' } },
    { value: { zh: 'L1–L3 ✓', en: 'L1–L3 ✓' }, label: { zh: '求解与现象层面已突破', en: 'Solving & phases' } },
    { value: { zh: 'L4 ✗', en: 'L4 ✗' }, label: { zh: '尚未改写基本公理', en: 'New axioms unachieved' } },
  ],
  chapters: AI_QM_CHAPTERS,
}

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '导读 · 六篇路线图', en: 'Six-paper roadmap' } },
  ...AI_QM_CHAPTERS.map((ch, i) => ({
    id: ch.id,
    label: { zh: `0${i + 1} · ${ch.label.zh}`, en: `0${i + 1} · ${ch.label.en}` },
  })),
  { id: 'synthesis', label: { zh: '四层标尺与量子化学启示', en: 'Synthesis & QChem' } },
]

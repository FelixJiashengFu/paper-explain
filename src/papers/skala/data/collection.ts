import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'
import { sources, type Source } from './sources'

export const meta: PaperCatalogItem = {
  slug: 'skala',
  category: 'quantum-chemistry',
  categoryLabel: { zh: '量子化学与机器学习泛函', en: 'Quantum Chemistry & Deep XC Functionals' },
  categoryShortLabel: { zh: '量子化学 ML', en: 'Quantum Chem ML' },
  badge: 'Skala',
  date: '2026-04-21',
  addedAt: '2026-12-21T00:34:34.061Z',
  venue: 'arXiv · 2024–2026',
  license: 'arXiv preprints',
  doi: 'arXiv:2506.14665v6',
  doiUrl: 'https://arxiv.org/abs/2506.14665v6',
  title: {
    zh: 'Skala 合集 · 从原子化能到自洽计算',
    en: 'The Skala collection · From atomization energies to self-consistency',
  },
  originalTitle: 'Accelerated DFT · MSR-ACC/TAE25 · Skala-1.1 · PySCF',
  authors: 'Fusong Ju et al. · Sebastian Ehlert et al. · Giulia Luise et al. · Qiming Sun et al.',
  affiliation: { zh: '微软研究院、新英格兰大学与 PySCF 社区等', en: 'Microsoft Research, University of New England, PySCF contributors and collaborators' },
  summary: {
    zh: 'Skala 怎样用小分子的高精度能量，学会在自洽场中处理电子密度？从 GPU 积分、参照数据、非局域泛函到开源框架，沿四篇论文复算误差与耗时。',
    en: 'How does Skala learn from accurate energies of small molecules and then work inside an SCF loop? Trace four papers through GPU integration, reference data, nonlocal exchange and correlation, and open-source software.',
  },
  highlights: {
    zh: ['对照泛素与水簇计时，区分整项任务、单步 SCF 和 XC 积分。', '重算原子化能误差，检查非局域作用，并逐项比较 GMTKN55 的 55 个子集。'],
    en: ['Distinguish a complete job, an SCF iteration and XC integration.', 'Reweight atomization errors, explore nonlocality and compare all 55 GMTKN55 subsets.'],
  },
  metrics: [
    { value: { zh: '4.71×', en: '4.71×' }, label: { zh: '泛素整项任务 · 8 → 128 GPU', en: 'Ubiquitin job · 8 → 128 GPUs' } },
    { value: { zh: '73,040', en: '73,040' }, label: { zh: '公开 TAE25 分子数', en: 'Public TAE25 molecules' } },
    { value: { zh: '2.80', en: '2.80' }, label: { zh: 'WTMAD-2 · kcal/mol', en: 'WTMAD-2 · kcal/mol' } },
    { value: { zh: '13.48 s', en: '13.48 s' }, label: { zh: '512 H₂O · PBE 单步 / H100', en: '512 H₂O · PBE step / H100' } },
  ],
  chapters: sources,
}

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '导读 · 四篇论文', en: 'Reading guide' } },
  ...sources.map(({ id, label }, i) => ({
    id, label: { zh: '0' + (i + 1) + '  ' + (i === 0 ? 'Accelerated DFT' : label.zh),
      en: '0' + (i + 1) + '  ' + (i === 0 ? 'Accelerated DFT' : label.en) },
  })),
  { id: 'synthesis', label: { zh: '对读 · 哪些数能比？', en: 'Comparing claims' } },
]

export function bibtex(source: Source) {
  const version = source.reference.split(':')[1]
  const id = version.split('v')[0]
  return [
    '@misc{' + source.cite + ',',
    '  title = {{' + source.title.en + '}},',
    '  author = {' + source.authors.split('; ').join(' and ') + '},',
    '  year = {20' + id.slice(0, 2) + '},',
    '  archivePrefix = {arXiv},',
    '  eprint = {' + version + '},',
    '  primaryClass = {physics.chem-ph},',
    '  doi = {10.48550/arXiv.' + id + '},',
    '  url = {https://arxiv.org/abs/' + version + '}',
    '}',
  ].join('\n')
}

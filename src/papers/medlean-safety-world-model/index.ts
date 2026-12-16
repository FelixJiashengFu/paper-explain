import type { PaperModule } from '@/data/paperTypes'

export const paperModule: PaperModule = {
  meta: {
    slug: 'medlean-safety-world-model',
    category: 'formal-ai',
    categoryLabel: {
      zh: '形式化验证与医疗 AI',
      en: 'Formal Verification & Medical AI',
    },
    categoryShortLabel: {
      zh: '形式化与医疗 AI',
      en: 'Formal Med. AI',
    },
    badge: 'QED',
    date: '2026-12-03',
    addedAt: '2026-12-06T19:40:06Z',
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
  loadPage: () => import('./components/MedLeanPage').then((m) => ({ default: m.MedLeanPage })),
}

export default paperModule

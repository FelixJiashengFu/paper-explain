import type { PaperModule } from '@/data/paperTypes'

export const paperModule: PaperModule = {
  meta: {
    slug: 'model-specializer-agentic-finetuning',
    category: 'agentic-ml-systems',
    categoryLabel: {
      zh: '智能体与自动化 ML 系统',
      en: 'Agentic ML & AutoML Systems',
    },
    categoryShortLabel: {
      zh: '智能体 ML',
      en: 'Agentic ML',
    },
    badge: 'arXiv',
    date: '2026-12-17',
    addedAt: '2026-12-18T18:10:00Z',
    venue: 'Google · arXiv:2612.25603v2 [cs.AI]',
    license: '© 2026 Google',
    doi: 'arXiv:2612.25603v2',
    doiUrl: 'https://arxiv.org/abs/2612.25603v2',
    title: {
      zh: 'Model Specializer：让领域专家通过对话安全微调大模型的智能体系统',
      en: 'Model Specializer: An Agentic System to Democratize LLM Fine-Tuning',
    },
    originalTitle:
      'Model Specializer: An Agentic System to Democratize LLM Fine-Tuning',
    authors:
      'Chufan Gao, Timo Kohlberger, Tiffany Chen, Maddie Traverse, Fayaz Jamil, …, Quang Duong, Daniel Golden*, Peggy Bui*',
    affiliation: {
      zh: 'Google Research & Health AI（未发布研究原型 · Not a released product）',
      en: 'Google (Research prototype · Not a released product)',
    },
    summary: {
      zh: 'Model Specializer 将 LLM 领域定制拆解为 8 阶段状态门控工作流与四智能体协作（Processor / Researcher / Coder / 独立 Auditor），通过隔离 Bubblewrap 沙箱执行两阶段 EDA、防泄漏分组切分（GroupShuffleSplit）、分层采样与基线评估，再路由至 SFT 或 APO。在横跨生物医学、临床与安全的 13 个数据集（98 条常规轨迹）上实现 98.0% 严格全维度通过率；150 次对抗用户消融中，Auditor 将失败率从 14.7% 压至 5.3%；5 个主任务 50 次运行中 76% 提升，开源模型均增 +11.65 pp、闭源 +7.53 pp，受控 18 配置网格扫描中单次选型（0.4881）逼近人类 ML 专家（0.4983）。',
      en: 'Model Specializer organizes domain LLM adaptation into an 8-stage state-gated workflow with four agents (Processor, Researcher, Coder in a Bubblewrap sandbox, and an independent Auditor). Across 13 datasets (98 Novice runs), it achieves a 98.0% strict all-aspect pass rate; in 150 adversarial persona rollouts, the Auditor cuts failures from 14.7% to 5.3%. Across 50 primary runs, 76% improve over zero-shot (+11.65 pp open-weight, +7.53 pp API), with single-run configs (0.4881) closely tracking human ML expert choices (0.4983) in controlled 18-config sweeps.',
    },
    highlights: {
      zh: [
        '8 阶段状态门控与动态工具解锁器：亲手切换前置产物并尝试越级触发训练，体验状态机如何硬拦截未验证切分与缺基线请求',
        '6 维非补偿评判与 MPQ-1/MPQ-2 规则沙盒：对比“均值掩盖泄漏”与严格 min ≥ 3 门控，实时验证 S_impl ≤ 2 上限封顶与 S_strat − 1 下限',
        '13 数据集全景与 150 次对抗消融台：复现 Table 1–4 全部精确值，切换 Novice / Confused / Skeptical 观察 25 次硬否决分布',
        '18 配置超参扫描与审查台账：复现 Table 5 五大主任务 bootstrap 95% CI（揭露未调整人类专家 0.4623→0.4983 的下限修正与事后合理化现象）',
      ],
      en: [
        '8-stage state-gate & dynamic toolset simulator: toggle prerequisites and try skipping straight to training to inspect programmatic gate blocks',
        '6-aspect non-compensatory grader & MPQ-1/MPQ-2 rubric sandbox: contrast naive averaging vs strict min ≥ 3 gating with exact cap/floor rules',
        '13-dataset atlas & 150-rollout persona ablation: reproduces Tables 1–4 verbatim across Novice, Confused, and Skeptical users (25 vetoes)',
        '18-config sweep & critical audit ledger: reproduces Table 5 bootstrap CIs, flagging unadjusted human score (0.4623→0.4983) and post-hoc rationalizations',
      ],
    },
    metrics: [
      {
        value: { zh: '98.0%', en: '98.0%' },
        label: { zh: '13 数据集严格通过率', en: 'Strict Pass (13 Datasets)' },
      },
      {
        value: { zh: '14.7%→5.3%', en: '14.7%→5.3%' },
        label: { zh: 'Auditor 降失败率 (150 轮)', en: 'Auditor Fail Cut (150 Runs)' },
      },
      {
        value: { zh: '+11.7 / +7.5', en: '+11.7 / +7.5' },
        label: { zh: '开源 / 闭源平均增益 (pp)', en: 'Open / API Mean Gain (pp)' },
      },
      {
        value: { zh: '~5 轮 / <1.5h', en: '~5 Turns / <1.5h' },
        label: { zh: '主动交互 / 端到端耗时', en: 'User Turns / Wall Clock' },
      },
    ],
  },
  loadPage: () =>
    import('./components/SpecializerPage').then((m) => ({
      default: m.SpecializerPage,
    })),
}

export default paperModule

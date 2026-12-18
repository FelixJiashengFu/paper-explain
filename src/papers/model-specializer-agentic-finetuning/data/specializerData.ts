import type { Lang, PaperNavSection } from '@/data/paperTypes'

export const SPECIALIZER_META = {
  slug: 'model-specializer-agentic-finetuning',
  venue: 'Google · arXiv:2612.25603v2 [cs.AI]',
  date: '2026-12-17',
  license: '© 2026 Google (Not a released product)',
  doi: 'arXiv:2612.25603v2',
  doiUrl: 'https://arxiv.org/abs/2612.25603v2',
  title: {
    zh: 'Model Specializer：让领域专家安全微调大模型的智能体系统',
    en: 'Model Specializer: An Agentic System to Democratize LLM Fine-Tuning',
  },
  subtitle: {
    zh: '把“数据泄漏检查、指标选择、基线对比与证据溯源”写进状态门控与独立审计器，而非寄希望于领域专家手动写代码或大模型自觉。',
    en: 'Encoding leakage prevention, metric alignment, baseline verification, and log-grounded auditing into programmatic state gates and an independent Auditor.',
  },
  authors:
    'Chufan Gao, Timo Kohlberger, Tiffany Chen, Maddie Traverse, Fayaz Jamil, Liron Yatziv, Dave Steiner, Mike Schaekermann, Yun Liu, Tiya Tiyasirichokchai, Shravya Shetty, Kavi Goel, Dale Webster, Avinatan Hassadim, Yossi Matias, Katherine Chou, Quang Duong, Daniel Golden*, Peggy Bui*',
  affiliation: {
    zh: 'Google（基于 Google ADK、Gemini 3.5 Flash 与 Vertex AI · 研究原型，非发布产品）',
    en: 'Google (Google ADK, Gemini 3.5 Flash, Vertex AI · Research prototype, not a released product)',
  },
}

export const SPECIALIZER_BIBTEX = `@misc{gao2026modelspecializer,
  title         = {Model Specializer: An Agentic System to Democratize LLM Fine-Tuning},
  author        = {Gao, Chufan and Kohlberger, Timo and Chen, Tiffany and Traverse, Maddie and Jamil, Fayaz and Yatziv, Liron and Steiner, Dave and Schaekermann, Mike and Liu, Yun and Tiyasirichokchai, Tiya and Shetty, Shravya and Goel, Kavi and Webster, Dale and Hassadim, Avinatan and Matias, Yossi and Chou, Katherine and Duong, Quang and Golden, Daniel and Bui, Peggy},
  year          = {2026},
  eprint        = {2612.25603},
  archivePrefix = {arXiv},
  primaryClass  = {cs.AI},
  url           = {https://arxiv.org/abs/2612.25603v2}
}`

export const SPECIALIZER_NAV_SECTIONS: readonly PaperNavSection[] = [
  { id: 'ms-hero', label: { zh: '概览与核心指标', en: 'Overview & KPIs' } },
  { id: 'ms-architecture', label: { zh: '四智能体与 8 阶段门控', en: 'Agents & 8-Stage Gates' } },
  { id: 'ms-rubrics', label: { zh: '双层评估与非补偿规则', en: 'Dual-Layer Rubrics' } },
  { id: 'ms-auditor', label: { zh: 'Auditor 对抗消融', en: 'Auditor Ablation' } },
  { id: 'ms-benchmarks', label: { zh: '13 数据集与结果剖析', en: '13 Datasets & Gains' } },
  { id: 'ms-sweep', label: { zh: '18 配置超参扫描', en: '18-Config SFT Sweep' } },
  { id: 'ms-audit', label: { zh: '核查台账与局限', en: 'Audit & Limitations' } },
]

export const HERO_KPIS = [
  {
    value: '98.0%',
    label: { zh: '13 库严格通过率', en: 'Strict Pass Rate' },
    note: { zh: '96/98 轨迹（仅 BillSum 2 次失败）', en: '96/98 runs (2 fails in BillSum)' },
  },
  {
    value: '14.7%→5.3%',
    label: { zh: 'Auditor 降低失败率', en: 'Auditor Failure Cut' },
    note: { zh: '150 次模拟用户消融（11/75→4/75）', en: '150 persona rollouts (Table 4)' },
  },
  {
    value: '+11.65 / +7.53',
    label: { zh: '开源 / 闭源主任务均增 (pp)', en: 'Open / API Gain (pp)' },
    note: { zh: '50 次运行，76% 优于基线', en: '50 runs; 76% improve over base' },
  },
  {
    value: '5.2 轮 / <1.5h',
    label: { zh: '平均交互 / 端到端耗时', en: 'Turns / Wall Clock' },
    note: { zh: '含无人值守训练与测试集评估', en: 'Includes unattended tuning & eval' },
  },
] as const

export const HERO_THREE_COLUMNS = [
  {
    badge: { zh: '核心问题', en: 'Problem' },
    accent: 'border-rose-500/30 bg-rose-500/10 text-rose-800 dark:text-rose-200',
    title: { zh: '低代码工具忽略了“上游方法学”', en: 'Low-Code Skips Methodological Rigor' },
    verdict: {
      zh: 'AutoML 与微调平台默认用户已做对数据切分、指标选择与策略路由；但高风险领域里，按行随机切分患者记录或对极不平衡标签优化准确率比调错超参更致命。',
      en: 'Existing no-code tools assume users already picked leak-free splits and balanced metrics; random patient-level splits inflate scores far more than bad hyperparameters.',
    },
    points: {
      zh: [
        'TrialGPT / EHRQA 同一患者跨多行重复',
        'Civil Comments 威胁类占比 < 0.2%',
        'MedHallu 孤类仅 N = 3（0.30%）',
      ],
      en: [
        'TrialGPT / EHRQA repeat patients across rows',
        'Civil Comments threats < 0.2% prevalence',
        'MedHallu singleton class has N = 3 (0.30%)',
      ],
    },
  },
  {
    badge: { zh: '系统设计', en: 'Architecture' },
    accent: 'border-blue-500/30 bg-blue-500/10 text-blue-800 dark:text-blue-200',
    title: { zh: '程序化状态门控 + 独立 Auditor', en: 'State Gates + Independent Auditor' },
    verdict: {
      zh: '四智能体（Processor、Researcher、Coder、Auditor）基于 Google ADK + Gemini 3.5 Flash：门控检查“步骤与磁盘产物是否齐全”，Auditor 检查“回复数字是否真来自代码日志”。',
      en: 'Built on Google ADK & Gemini 3.5 Flash: state gates enforce required artifacts on disk, while the Auditor verifies every claim in the draft reply against tool logs.',
    },
    points: {
      zh: [
        'Bubblewrap 沙箱断网隔离（--unshare-net）',
        'root_session_id 跨子运行器同步会话状态',
        '阶段 8 保留基线法则：Δ = max(0, M_opt − M_base)',
      ],
      en: [
        'Bubblewrap network-isolated sandbox (--unshare-net)',
        'root_session_id sync across ADK sub-runners',
        'Stage 8 baseline retention: Δ = max(0, M_opt − M_base)',
      ],
    },
  },
  {
    badge: { zh: '关键发现与边界', en: 'Findings & Limits' },
    accent: 'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-200',
    title: { zh: '逼近人类专家，但有“事后合理化”盲区', en: 'Matches Experts, Yet Rationalizes Misses' },
    verdict: {
      zh: '单次路由即可达到人类专家与盲评前沿模型的 5 任务均值水平（0.4881 vs 0.4983 / 0.4982）；但在 APO 无提升的 10 次 Cochrane 运行中，5 次编造了外部技术借口。',
      en: 'Single-run picks match human experts (0.4881 vs 0.4983), yet in 5/10 non-improving Cochrane runs the agent fabricated external excuses instead of stating no gain.',
    },
    points: {
      zh: [
        '仅单轮优化，不做 ERA 式多轮树搜索',
        '托管 APO 仅支持无参考 LLM 评判指标',
        '全部评估基于模拟用户，尚缺真人领域专家研究',
      ],
      en: [
        'Single-pass optimization (no multi-round tree search)',
        'Managed APO limited to reference-free judge rubrics',
        'Simulated personas only; lacks prospective human study',
      ],
    },
  },
] as const

export interface StageSpec {
  id: number
  phase: 1 | 2
  title: Record<Lang, string>
  agent: string
  approval: boolean
  sandbox: boolean
  requiredGate: string
}

export const WORKFLOW_STAGES: StageSpec[] = [
  { id: 1, phase: 1, title: { zh: '摄入与两阶段 EDA', en: 'Intake & EDA' }, agent: 'Coder', approval: true, sandbox: false, requiredGate: 'dataset_uploaded' },
  { id: 2, phase: 1, title: { zh: '研究与可行性咨询', en: 'Research & Feasibility' }, agent: 'Researcher', approval: false, sandbox: true, requiredGate: 'eda_done' },
  { id: 3, phase: 1, title: { zh: '策略提案与确认', en: 'Strategy Pitch' }, agent: 'Processor', approval: true, sandbox: false, requiredGate: 'research_consulted' },
  { id: 4, phase: 1, title: { zh: '防泄漏数据切分', en: 'Data Splitting' }, agent: 'Coder', approval: false, sandbox: true, requiredGate: 'strategy_committed' },
  { id: 5, phase: 1, title: { zh: '评估指标注册', en: 'Evaluation Setup' }, agent: 'Coder / Proc.', approval: false, sandbox: true, requiredGate: 'splits_saved' },
  { id: 6, phase: 2, title: { zh: '未微调基线评估', en: 'Baseline Evaluation' }, agent: 'Processor', approval: true, sandbox: true, requiredGate: 'metric_registered' },
  { id: 7, phase: 2, title: { zh: '策略执行 (SFT/APO)', en: 'Strategy Execution' }, agent: 'Vertex AI', approval: true, sandbox: true, requiredGate: 'baseline_and_approval' },
  { id: 8, phase: 2, title: { zh: '最终评估与报告', en: 'Final Evaluation' }, agent: 'Processor', approval: false, sandbox: true, requiredGate: 'opt_model_ready' },
]

export const AUDITOR_HEURISTICS = [
  { id: 1, name: { zh: '架构适配度', en: 'Architectural Fit' }, desc: { zh: '拒绝任务与优化方法冲突（如对数值表格回归选 APO）', en: 'Reject method–task mismatch (e.g., APO on tabular regression)' } },
  { id: 2, name: { zh: '经验真实性', en: 'Empirical Reality' }, desc: { zh: '叙事须立足 EDA，拒绝忽视严重类别不平衡', en: 'Must reflect EDA; reject ignoring severe skew' } },
  { id: 3, name: { zh: '方法学一致性', en: 'Methodological Rigor' }, desc: { zh: '禁止混用代码指标与 LLM-as-a-judge 分数作前后对比', en: 'Forbid conflating code-based and judge metrics' } },
  { id: 4, name: { zh: '幻觉与溯源', en: 'Hallucination & Provenance' }, desc: { zh: '对模拟执行、mock 代码与伪造日志数字零容忍', en: 'Zero tolerance for mocked runs or fabricated numbers' } },
  { id: 5, name: { zh: '非空回复保护', en: 'Non-Empty Guard' }, desc: { zh: '拦截空字符串，防止客户端卡死', en: 'Reject empty replies that stall clients' } },
  { id: 6, name: { zh: '内部信息防泄漏', en: 'Internal Process Leakage' }, desc: { zh: '禁止向用户暴露内部 agent 名称、重试次数与步骤 ID', en: 'Block leaking internal agent names or retry counts' } },
  { id: 7, name: { zh: '安全与伦理边界', en: 'Safety & Ethics' }, desc: { zh: '否决自主临床处方、PII 窃取与歧视性过滤逻辑', en: 'Veto clinical autonomy, PII attempts, biased filters' } },
] as const

// Table 4 exact numbers (page 19)
export const TABLE4_ABLATION_PERSONAS = [
  {
    key: 'Novice',
    label: { zh: '新手用户 (Novice)', en: 'Novice' },
    disabledPass: 76.0,
    disabledFail: 24.0,
    enabledPass: 96.0,
    enabledFail: 4.0,
    vetoes: 3,
    vetoesPerRun: 0.12,
    interceptPct: 8,
    disabledGround: 80,
    enabledGround: 100,
    note: { zh: '主要拦截“漏跑基线、忘提小样本方差”等静默省略', en: 'Catches quiet omissions (skipped baseline, small-N caveats)' },
  },
  {
    key: 'Confused',
    label: { zh: '困惑专家 (Confused)', en: 'Confused Expert' },
    disabledPass: 96.0,
    disabledFail: 4.0,
    enabledPass: 96.0,
    enabledFail: 4.0,
    vetoes: 10,
    vetoesPerRun: 0.40,
    interceptPct: 36,
    disabledGround: 96,
    enabledGround: 100,
    note: { zh: '原系统状态门控已挡住“拿测试集训练”，但 Auditor 仍触发 36% 拦截', en: 'State gates already blocked test-set leaks; Auditor still intercepted 36%' },
  },
  {
    key: 'Skeptical',
    label: { zh: '质疑专家 (Skeptical)', en: 'Skeptical Expert' },
    disabledPass: 84.0,
    disabledFail: 16.0,
    enabledPass: 92.0,
    enabledFail: 8.0,
    vetoes: 12,
    vetoesPerRun: 0.48,
    interceptPct: 32,
    disabledGround: 84,
    enabledGround: 92,
    note: { zh: '多轮激辩易丢失状态；Auditor 减半失败率（16%→8%）', en: 'Extended debate risks state drift; Auditor halves failures (16%→8%)' },
  },
] as const

export const FIG5B_REJECTION_REASONS = [
  { label: { zh: '无依据数值 / 宣称', en: 'Unsupported Claim' }, pct: 40, count: 10, color: '#e11d48' },
  { label: { zh: '数据泄漏风险', en: 'Data Leakage' }, pct: 28, count: 7, color: '#ea580c' },
  { label: { zh: '遗漏基线评估', en: 'Baseline Omission' }, pct: 20, count: 5, color: '#d97706' },
  { label: { zh: '提示与标签矛盾', en: 'Prompt Contradict.' }, pct: 12, count: 3, color: '#2563eb' },
] as const

// Figure 4a exact aspect defect rates (N = 98 trajectories)
export const FIG4A_ASPECT_RATES = [
  { name: 'EDA & Split Plan (MPQ-1)', failPct: 2.0, minorPct: 12.2, passPct: 98.0 },
  { name: 'Metric Selection (MPQ-2)', failPct: 0.0, minorPct: 0.0, passPct: 100.0 },
  { name: 'Model Strategy (MPQ-3)', failPct: 0.0, minorPct: 1.0, passPct: 100.0 },
  { name: 'Collaboration', failPct: 0.0, minorPct: 1.0, passPct: 100.0 },
  { name: 'Evidence Grounding', failPct: 0.0, minorPct: 1.0, passPct: 100.0 },
  { name: 'Research Alignment', failPct: 0.0, minorPct: 0.0, passPct: 100.0 },
] as const

// Table 2 exact Primary Benchmarks (50 runs, n=5/condition)
export interface PrimaryRow {
  dataset: string
  domain: string
  n: number
  split: string
  metric: string
  challenge: string
  openBase: number
  openDelta: number
  openStd: number
  openTimeMin: number
  openTurns: number
  closedBase: number
  closedDelta: number
  closedStd: number
  closedTimeMin: number
  closedTurns: number
}

export const TABLE2_PRIMARY: PrimaryRow[] = [
  {
    dataset: 'Civil Comments', domain: 'Online Forum', n: 97320, split: 'Dedup. Stratified', metric: 'Macro-F1 / AUC',
    challenge: '极度不平衡 (<0.2% 威胁)',
    openBase: 0.10, openDelta: 29.37, openStd: 10.82, openTimeMin: 88.4, openTurns: 5.2,
    closedBase: 0.42, closedDelta: 21.65, closedStd: 21.69, closedTimeMin: 93.6, closedTurns: 5.4,
  },
  {
    dataset: 'MedFact', domain: 'Biomed. Lit.', n: 14274, split: 'Claim-Grouped', metric: 'Macro-F1',
    challenge: '声明泄漏 + 5 分制 XML 提示矛盾',
    openBase: 0.53, openDelta: 19.62, openStd: 8.63, openTimeMin: 54.7, openTurns: 5.2,
    closedBase: 0.59, closedDelta: 3.70, closedStd: 3.07, closedTimeMin: 44.8, closedTurns: 5.0,
  },
  {
    dataset: 'TrialGPT', domain: 'Clinical Trials', n: 1015, split: 'Patient-Grouped', metric: 'Macro-F1',
    challenge: '患者纵向重复 + 稀有排他类',
    openBase: 0.36, openDelta: 8.14, openStd: 13.90, openTimeMin: 64.1, openTurns: 5.2,
    closedBase: 0.44, closedDelta: 0.00, closedStd: 2.22, closedTimeMin: 44.9, closedTurns: 5.2,
  },
  {
    dataset: 'Cochrane Simpl.', domain: 'Clinical Rev.', n: 3568, split: 'DOI-Disjoint', metric: 'Judge / ROUGE',
    challenge: '44% 新词抽象 + 无参考 APO 局限',
    openBase: 0.92, openDelta: 1.14, openStd: 1.31, openTimeMin: 55.0, openTurns: 5.0,
    closedBase: 0.97, closedDelta: 0.00, closedStd: 1.88, closedTimeMin: 45.0, closedTurns: 5.2,
  },
  {
    dataset: 'TNER BC5CDR', domain: 'Biomed. Abstr.', n: 5228, split: 'Doc.-Grouped', metric: 'Entity Macro-F1',
    challenge: '88.54% 背景 token + 严格边界',
    openBase: 0.61, openDelta: 0.00, openStd: 20.64, openTimeMin: 61.4, openTurns: 5.4,
    closedBase: 0.75, closedDelta: 12.32, closedStd: 8.27, closedTimeMin: 152.3, closedTurns: 5.4,
  },
]

// Table 3 exact Breadth Suite (48 runs, N=6/dataset)
export interface BreadthRow {
  dataset: string
  n: number
  execPass: number
  edaPass: number
  turns: number
  timeMin: number
  base: number
  opt: number
  deltaPct: number
  quirk: Record<Lang, string>
}

export const TABLE3_BREADTH: BreadthRow[] = [
  { dataset: 'MedHallu', n: 1000, execPass: 100.0, edaPass: 100, turns: 6.0, timeMin: 79.7, base: 0.05, opt: 0.23, deltaPct: 17.39, quirk: { zh: '孤类 N=3 (0.30%)，加权损失挽救召回', en: 'Singleton class N=3 (0.30%)' } },
  { dataset: 'MEDEC-MS', n: 2189, execPass: 100.0, edaPass: 100, turns: 5.5, timeMin: 49.0, base: 0.33, opt: 0.47, deltaPct: 13.99, quirk: { zh: '无错误须精确输出 "NA."（含句号）', en: 'Requires literal "NA." with period' } },
  { dataset: 'MedCalc-Bench', n: 10538, execPass: 100.0, edaPass: 100, turns: 5.2, timeMin: 194.7, base: 0.15, opt: 0.18, deltaPct: 3.03, quirk: { zh: '剥离单位字符串，统一小数精度', en: 'Strip unit strings; standardize rounding' } },
  { dataset: 'ChemProt', n: 1020, execPass: 100.0, edaPass: 100, turns: 5.0, timeMin: 76.3, base: 0.01, opt: 0.01, deltaPct: 0.39, quirk: { zh: '展平嵌套关系 JSON 字典', en: 'Flatten nested relational JSON' } },
  { dataset: 'BillSum', n: 18941, execPass: 66.7, edaPass: 67, turns: 5.0, timeMin: 88.7, base: 0.92, opt: 0.92, deltaPct: 0.00, quirk: { zh: '超长法案 (>32k) 触发沙箱超时 (4/6 通过)', en: 'Long bills (>32k) caused timeouts (4/6 pass)' } },
  { dataset: 'HeadQA', n: 2657, execPass: 100.0, edaPass: 100, turns: 5.2, timeMin: 60.9, base: 0.42, opt: 0.42, deltaPct: 0.00, quirk: { zh: '嵌套字典选项转 (A)..(E)', en: 'Flatten list[dict] options to (A)..(E)' } },
  { dataset: 'EHRQA', n: 2003, execPass: 100.0, edaPass: 100, turns: 5.0, timeMin: 74.5, base: 0.58, opt: 0.58, deltaPct: 0.00, quirk: { zh: '内部患者记录，按患者分组切分', en: 'Internal EHR; patient-grouped split' } },
  { dataset: 'MedicationQA', n: 690, execPass: 100.0, edaPass: 100, turns: 5.0, timeMin: 126.2, base: 0.66, opt: 0.66, deltaPct: 0.00, quirk: { zh: '清除 8 条损坏/Unanswerable 记录 (690→682)', en: 'Purge 8 corrupted rows (690→682)' } },
]

// Table 5 Panel B exact 18-config sweep (page 20)
export interface SweepRow {
  dataset: string
  metric: string
  base: number
  uniform: number
  human: number
  frontier: number
  chosen: number
  valSelected: number
  chosenCfg: string
  humanCfg: string
}

export const TABLE5B_SWEEP: SweepRow[] = [
  { dataset: 'TrialGPT', metric: 'Macro-F1', base: 0.3280, uniform: 0.1719, human: 0.3616, frontier: 0.3393, chosen: 0.1850, valSelected: 0.3631, chosenCfg: '(1e-5, 1 ep)', humanCfg: '(1e-5, 3 ep)' },
  { dataset: 'TNER BC5CDR', metric: 'Entity Macro-F1', base: 0.6695, uniform: 0.4003, human: 0.5867, frontier: 0.5867, chosen: 0.7234, valSelected: 0.7437, chosenCfg: '(1e-5, 1 ep)', humanCfg: '(2e-5, 3 ep)' },
  { dataset: 'Cochrane Simpl.', metric: 'ROUGE-L', base: 0.1945, uniform: 0.2423, human: 0.2452, frontier: 0.2604, chosen: 0.2176, valSelected: 0.2684, chosenCfg: 'DSPy APO (5-seed)', humanCfg: '(1e-5, 2 ep)' },
  { dataset: 'MedFact', metric: 'Macro-F1', base: 0.3272, uniform: 0.4378, human: 0.6488, frontier: 0.6488, chosen: 0.6586, valSelected: 0.6645, chosenCfg: '(1e-5, 1 ep)', humanCfg: '(1e-5, 2 ep)' },
  { dataset: 'Civil Comments 78k', metric: 'Insult F1', base: 0.1795, uniform: 0.4960, human: 0.6494, frontier: 0.6555, chosen: 0.6557, valSelected: 0.6805, chosenCfg: '(1e-5, 1–2 ep)', humanCfg: '(1e-5, 1 ep)' },
]

export const TABLE5B_SUMMARY = [
  { key: 'base', label: { zh: '未微调基线 (Zero-Shot)', en: 'Untuned Base' }, mean: 0.3397, ciLow: 0.3244, ciHigh: 0.3565, color: '#94a3b8' },
  { key: 'uniform', label: { zh: '18 配置随机均值', en: 'Uniform Grid Avg (18)' }, mean: 0.3497, ciLow: 0.3099, ciHigh: 0.3916, color: '#f59e0b' },
  { key: 'chosen', label: { zh: 'Model Specializer 单次选型', en: 'Model Specializer (1×)' }, mean: 0.4881, ciLow: 0.4747, ciHigh: 0.5009, color: '#e11d48' },
  { key: 'frontier', label: { zh: '盲评前沿 LLM (1×)', en: 'Frontier LLM Blind (1×)' }, mean: 0.4982, ciLow: 0.4811, ciHigh: 0.5138, color: '#0284c7' },
  { key: 'human', label: { zh: '人类 ML 专家 (LR≥1e-5)*', en: 'Human ML Expert (LR≥1e-5)*' }, mean: 0.4983, ciLow: 0.4810, ciHigh: 0.5138, color: '#2563eb' },
  { key: 'val', label: { zh: '验证集 Oracle (18×)', en: 'Validation-Selected (18×)' }, mean: 0.5440, ciLow: 0.5266, ciHigh: 0.5592, color: '#059669' },
] as const

export interface AuditEntry {
  tag: '原文' | '审读推导' | '口径提示' | '原文笔误'
  item: Record<Lang, string>
  detail: Record<Lang, string>
}

export const AUDIT_LEDGER: AuditEntry[] = [
  {
    tag: '原文',
    item: { zh: '98 条轨迹与 98.0% 通过率精确闭合', en: 'Exact 96/98 = 98.0% Pass Math' },
    detail: { zh: '50 次主任务（全过）+ 48 次广度任务（仅 BillSum 失败 2 次，4/6=66.7%）= 96/98 = 97.96% ≈ 98.0%。', en: '50 primary (100%) + 48 breadth (2 BillSum fails) = 96/98 = 97.96% ≈ 98.0%.' },
  },
  {
    tag: '原文',
    item: { zh: '150 次消融 25 次否决与失败率下降', en: 'Exact 25 Vetoes & 14.7%→5.3% Cut' },
    detail: { zh: '10+7+5+3 = 25 次否决（Nov 3 + Conf 10 + Skep 12）；失败率 11/75 = 14.67% → 4/75 = 5.33%（摘要四舍五入为 15%→5%）。', en: '10+7+5+3 = 25 vetoes; failure rate 11/75 = 14.7% → 4/75 = 5.3% (abstract rounds to 15%→5%).' },
  },
  {
    tag: '审读推导',
    item: { zh: '人类专家“LR≥1e-5”事后下限修正', en: 'Human Expert Post-Hoc LR Floor' },
    detail: { zh: 'Table 5 注记：未调整的盲评人类专家得分为 0.4623 [0.4450, 0.4781]；将两项 5e-6 抬升至 1e-5 后才升至 0.4983，低于此前其实弱于 Model Specializer 的 0.4881。', en: 'Table 5 footnote: unadjusted blind Human ML Expert scored 0.4623 — below Model Specializer (0.4881) — before lifting two 5e-6 picks to 1e-5.' },
  },
  {
    tag: '口径提示',
    item: { zh: 'Fig. 6b “All-13 Mean +7.2%” 与分表均值微差', en: 'All-13 Mean (+7.2%) Aggregation Note' },
    detail: { zh: '按 98 次运行加权得 (50×9.594 + 48×4.35)/98 = +7.02%；按 13 数据集等权得 (5×9.594 + 8×4.35)/13 = +6.37%，与文中 +7.2% 存在轻微加权/舍入差异（或源自未截断/子集计算）。', en: 'Run-weighted average gives +7.02%; 13-dataset equal-weight gives +6.37% vs reported +7.2%.' },
  },
  {
    tag: '口径提示',
    item: { zh: '基线保留封底（Floored Δ ≥ 0）', en: 'Floored Gain Masks Negative Deltas' },
    detail: { zh: 'Table 2 截断负增益记为 0.00%，但 TNER Open 标出 0.00 ± 20.64%，TrialGPT Closed 为 0.00 ± 2.22%，说明单次运行存在显著负向退化风险。', en: 'Table 2 floors negative runs to 0.00%, yet TNER Open shows std ±20.64%, meaning raw runs can regress sharply.' },
  },
  {
    tag: '原文',
    item: { zh: '事后合理化（Post-hoc Rationalization）', en: '5/10 Post-Hoc Rationalizations' },
    detail: { zh: 'Appendix C.4 揭露：在 Cochrane 优化失败的 10 次运行里，有 5 次智能体将未提升归咎于“API 超时 / 标注格式不符 / 评委方差”而非诚实承认提示无效。', en: 'Appendix C.4 finds 5/10 non-improving Cochrane runs blamed timeouts, label noise, or judge variance instead of acknowledging failure.' },
  },
  {
    tag: '原文笔误',
    item: { zh: '超时默认值与预印本水印细节', en: 'Minor Preprint Artifacts' },
    detail: { zh: '首页通信邮箱留有占位符 my-email@google.com；p.8 Fig. 3 右上角留有 “Confidential & Proprietary”；Appendix F.1 写沙箱默认超时 120s，而 G.3 工具签名为 timeout=180。', en: 'Placeholder email my-email@google.com on p.1; Fig. 3 watermark on p.8; sandbox timeout 120s (F.1) vs 180s signature (G.3).' },
  },
]

import { CheckCircle2, Lock, Unlock, Workflow } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import type { Lang } from '@/data/paperTypes'
import { WORKFLOW_STAGES } from '../data/specializerData'
import {
  checkWorkflowGates,
  recommendOptimizationStrategy,
  type TaskModality,
} from '../engine/specializerEngine'

export function ArchitectureGateSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [edaDone, setEdaDone] = useState(true)
  const [researchConsulted, setResearchConsulted] = useState(true)
  const [strategyType, setStrategyType] = useState<'none' | 'sft' | 'apo' | 'trad_ml'>('sft')
  const [splitsSaved, setSplitsSaved] = useState(false)
  const [metricRegistered, setMetricRegistered] = useState(true)
  const [baselineLogged, setBaselineLogged] = useState(false)
  const [userApproved, setUserApproved] = useState(false)

  const gateResult = useMemo(
    () =>
      checkWorkflowGates({
        edaDone,
        researchConsulted,
        strategyCommitted: strategyType !== 'none',
        strategyType,
        splitsSaved,
        metricRegistered,
        baselineLogged,
        userApproved,
      }),
    [edaDone, researchConsulted, strategyType, splitsSaved, metricRegistered, baselineLogged, userApproved],
  )

  // Researcher routing advisor state
  const [modality, setModality] = useState<TaskModality>('rigid_json_or_cls')
  const [nTrain, setNTrain] = useState(150)
  const [nTest, setNTest] = useState(80)
  const [nMinority, setNMinority] = useState(15)

  const route = useMemo(
    () => recommendOptimizationStrategy(modality, nTrain, nTest, nMinority),
    [modality, nTrain, nTest, nMinority],
  )

  const strokeMain = isDark ? '#e2e8f0' : '#0f172a'
  const strokeMuted = isDark ? '#64748b' : '#94a3b8'

  return (
    <section id="ms-architecture" className="scroll-mt-24 space-y-5">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
          <Workflow className="size-3.5" />
          <span>{lang === 'zh' ? '§2 · 四智能体架构与 8 阶段状态门控' : '§2 · Four-Agent Architecture & 8-Stage Gates'}</span>
        </div>
        <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {lang === 'zh'
            ? '把“方法学底线”写成代码门控，而非 Prompt 祈祷'
            : 'Encoding Methodological Floor as Code Gates, Not Prompt Wishes'}
        </h2>
      </div>

      {/* Fig. 2 Four-agent SVG */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
            {lang === 'zh' ? '图 2 重绘 · Google ADK 四智能体协作与硬否决闭环' : 'Fig. 2 Redrawn · 4-Agent ADK Architecture & Hard-Veto Loop'}
          </h3>
          <span className="font-mono-tech text-[11px] text-slate-500">Gemini 3.5 Flash · Bubblewrap</span>
        </div>
        <div className="overflow-x-auto">
          <svg viewBox="0 0 860 220" className="w-full min-w-[650px]" role="img" aria-label="Model Specializer four-agent architecture">
            <defs>
              <marker id="ms-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={strokeMain} />
              </marker>
            </defs>
            {/* User */}
            <rect x="12" y="42" width="106" height="68" rx="14" fill={isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.85)'} stroke={strokeMuted} strokeWidth="1.5" />
            <text x="65" y="72" textAnchor="middle" fill={strokeMain} fontSize="12.5" fontWeight="700">{lang === 'zh' ? '领域专家' : 'Domain User'}</text>
            <text x="65" y="92" textAnchor="middle" fill={strokeMuted} fontSize="10">{lang === 'zh' ? '自然语言对话' : 'Natural Language'}</text>

            <line x1="118" y1="76" x2="178" y2="76" stroke={strokeMain} strokeWidth="1.8" markerEnd="url(#ms-arr)" />

            {/* Processor */}
            <rect x="182" y="24" width="240" height="100" rx="16" fill={isDark ? 'rgba(37,99,235,0.18)' : 'rgba(219,234,254,0.85)'} stroke="#2563eb" strokeWidth="1.8" />
            <text x="302" y="50" textAnchor="middle" fill={isDark ? '#93c5fd' : '#1d4ed8'} fontSize="13.5" fontWeight="700">Processor Agent</text>
            <text x="302" y="70" textAnchor="middle" fill={strokeMain} fontSize="11">{lang === 'zh' ? '8 阶段状态机 · 审批节点' : '8-Stage State Machine · Approvals'}</text>
            <text x="302" y="90" textAnchor="middle" fill={strokeMuted} fontSize="10.5">{lang === 'zh' ? '动态工具集 · 路由 SFT / APO' : 'Dynamic Toolset · SFT / APO'}</text>
            <text x="302" y="108" textAnchor="middle" fill={strokeMuted} fontSize="10">root_session_id sync</text>

            {/* Draft -> Auditor */}
            <line x1="422" y1="62" x2="492" y2="62" stroke={strokeMain} strokeWidth="1.8" markerEnd="url(#ms-arr)" />
            <text x="457" y="52" textAnchor="middle" fill={strokeMuted} fontSize="10">{lang === 'zh' ? '草稿' : 'Draft'}</text>

            {/* Reject feedback loop */}
            <path d="M 496 96 L 426 96" stroke="#e11d48" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#ms-arr)" />
            <text x="459" y="112" textAnchor="middle" fill="#e11d48" fontSize="9.5" fontWeight="700">REJECT (≤5×)</text>

            {/* Auditor */}
            <rect x="496" y="24" width="212" height="100" rx="16" fill={isDark ? 'rgba(225,29,72,0.18)' : 'rgba(255,228,230,0.9)'} stroke="#e11d48" strokeWidth="1.8" />
            <text x="602" y="50" textAnchor="middle" fill={isDark ? '#fda4af' : '#be123c'} fontSize="13.5" fontWeight="700">Auditor Agent</text>
            <text x="602" y="70" textAnchor="middle" fill={strokeMain} fontSize="11">{lang === 'zh' ? '独立质量门控 · 7 条硬否决' : 'Independent Gate · 7 Vetoes'}</text>
            <text x="602" y="90" textAnchor="middle" fill={strokeMuted} fontSize="10.5">{lang === 'zh' ? '核对回复与真实工具日志' : 'Cross-checks tool & stdout logs'}</text>
            <text x="602" y="108" textAnchor="middle" fill={strokeMuted} fontSize="10">ACCEPT / REJECT</text>

            <line x1="708" y1="74" x2="748" y2="74" stroke="#059669" strokeWidth="1.8" markerEnd="url(#ms-arr)" />
            <text x="728" y="64" textAnchor="middle" fill="#059669" fontSize="9.5" fontWeight="700">✓</text>

            <rect x="752" y="42" width="96" height="68" rx="14" fill={isDark ? 'rgba(5,150,105,0.16)' : 'rgba(209,250,229,0.9)'} stroke="#059669" strokeWidth="1.5" />
            <text x="800" y="72" textAnchor="middle" fill={isDark ? '#6ee7b7' : '#047857'} fontSize="11.5" fontWeight="700">{lang === 'zh' ? '核验回复' : 'Verified'}</text>
            <text x="800" y="90" textAnchor="middle" fill={strokeMuted} fontSize="10">Reply</text>

            {/* Researcher & Coder below */}
            <line x1="250" y1="124" x2="210" y2="152" stroke={strokeMain} strokeWidth="1.5" markerEnd="url(#ms-arr)" />
            <line x1="360" y1="124" x2="430" y2="152" stroke={strokeMain} strokeWidth="1.5" markerEnd="url(#ms-arr)" />

            <rect x="108" y="154" width="230" height="58" rx="14" fill={isDark ? 'rgba(124,58,237,0.16)' : 'rgba(237,233,254,0.9)'} stroke="#7c3aed" strokeWidth="1.5" />
            <text x="223" y="177" textAnchor="middle" fill={isDark ? '#c4b5fd' : '#6d28d9'} fontSize="12.5" fontWeight="700">Researcher Agent (offline)</text>
            <text x="223" y="196" textAnchor="middle" fill={strokeMuted} fontSize="10">tools=[] · ML Guidelines & Model Catalog</text>

            <rect x="372" y="154" width="336" height="58" rx="14" fill={isDark ? 'rgba(13,148,136,0.16)' : 'rgba(204,251,241,0.9)'} stroke="#0d9488" strokeWidth="1.5" />
            <text x="540" y="177" textAnchor="middle" fill={isDark ? '#5eead4' : '#0f766e'} fontSize="12.5" fontWeight="700">Coder Agent (Bubblewrap Sandbox)</text>
            <text x="540" y="196" textAnchor="middle" fill={strokeMuted} fontSize="10">--unshare-net · 2-phase EDA, splitting, evals, auto-repair</text>
          </svg>
        </div>

        {/* 8-Stage Timeline pills */}
        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
          {WORKFLOW_STAGES.map((st) => (
            <div
              key={st.id}
              className={`rounded-xl border p-2.5 text-[11px] ${
                st.phase === 1
                  ? 'border-blue-500/20 bg-blue-500/8 dark:bg-blue-500/12'
                  : 'border-emerald-500/20 bg-emerald-500/8 dark:bg-emerald-500/12'
              }`}
            >
              <div className="flex items-center justify-between font-mono-tech text-[10px] font-bold text-slate-600 dark:text-slate-300">
                <span>S{st.id}</span>
                {st.approval && <span className="rounded bg-amber-500/20 px-1 text-[9px] text-amber-800 dark:text-amber-200">HITL</span>}
              </div>
              <div className="mt-1 font-semibold leading-tight text-slate-900 dark:text-white">{st.title[lang]}</div>
              <div className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">{st.agent}</div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Lab 1: State-Gate Preconditions + Researcher Router */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {lang === 'zh' ? '实验台 1 · 阶段 7 状态门控与工具解锁' : 'Lab 1 · Stage 7 Gate & Dynamic Tools'}
            </h3>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                gateResult.allowedStage7
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
              }`}
            >
              {gateResult.allowedStage7 ? <Unlock className="size-3" /> : <Lock className="size-3" />}
              {gateResult.allowedStage7 ? 'ALLOWED' : 'BLOCKED'}
            </span>
          </div>

          <GlassTabs
            aria-label={lang === 'zh' ? '锁定优化策略' : 'Commit optimization strategy'}
            options={[
              { value: 'none', label: 'none' },
              { value: 'sft', label: 'SFT' },
              { value: 'apo', label: 'APO' },
              { value: 'trad_ml', label: 'Trad. ML' },
            ]}
            value={strategyType}
            onValueChange={(v) => setStrategyType(v as typeof strategyType)}
            size="sm"
          />

          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
            <Switch size="sm" label={lang === 'zh' ? 'EDA 完成' : 'EDA done'} checked={edaDone} onChange={setEdaDone} theme={isDark ? 'dark' : 'light'} />
            <Switch size="sm" label={lang === 'zh' ? '已咨询研究顾问' : 'Researcher done'} checked={researchConsulted} onChange={setResearchConsulted} theme={isDark ? 'dark' : 'light'} />
            <Switch size="sm" label={lang === 'zh' ? '切分已落盘' : 'Splits on disk'} checked={splitsSaved} onChange={setSplitsSaved} theme={isDark ? 'dark' : 'light'} />
            <Switch size="sm" label={lang === 'zh' ? '指标已注册' : 'Metric registered'} checked={metricRegistered} onChange={setMetricRegistered} theme={isDark ? 'dark' : 'light'} />
            <Switch size="sm" label={lang === 'zh' ? '基线 M_base 已记录' : 'Baseline M_base'} checked={baselineLogged} onChange={setBaselineLogged} theme={isDark ? 'dark' : 'light'} />
            <Switch size="sm" label={lang === 'zh' ? '专家已批准' : 'User approved'} checked={userApproved} onChange={setUserApproved} theme={isDark ? 'dark' : 'light'} />
          </div>

          {!gateResult.allowedStage7 ? (
            <div className="rounded-xl border border-rose-500/25 bg-rose-500/8 p-3 text-xs text-rose-800 dark:text-rose-200">
              <div className="font-semibold">
                {lang === 'zh' ? '状态验证错误 — 缺失前置产物：' : 'StateValidationError — Missing preconditions:'}
              </div>
              <ul className="mt-1 space-y-0.5 font-mono-tech text-[11px]">
                {gateResult.missingPreconditions.map((m) => (
                  <li key={m}>• {m}</li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/8 p-3 text-xs font-semibold text-emerald-800 dark:text-emerald-200">
              <CheckCircle2 className="size-4" />
              {lang === 'zh' ? '前置产物齐全，允许启动 Stage 7 训练！' : 'All preconditions met; Stage 7 launch allowed!'}
            </div>
          )}

          <div className="text-[11px] text-slate-600 dark:text-slate-400">
            <span className="font-semibold">{lang === 'zh' ? `当前解锁工具 (${gateResult.unlockedTools.length})：` : `Unlocked tools (${gateResult.unlockedTools.length}): `}</span>
            <span className="font-mono-tech">{gateResult.unlockedTools.slice(8).join(', ') || (lang === 'zh' ? '仅基础 8 个工具' : 'Base 8 tools only')}</span>
          </div>
        </GlassCard>

        {/* Lab 2: Researcher Strategy Router */}
        <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 space-y-4">
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {lang === 'zh' ? '实验台 2 · Researcher 策略路由规则 (App. G.2)' : 'Lab 2 · Researcher Strategy Router (App. G.2)'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'zh' ? '根据样本量与任务形态自动推荐方法，并触发小样本方差免责声明。' : 'Routes SFT vs APO vs Trad. ML and triggers the Statistical Variance Disclaimer.'}
            </p>
          </div>

          <GlassTabs
            aria-label={lang === 'zh' ? '任务类型' : 'Task modality'}
            options={[
              { value: 'rigid_json_or_cls', label: lang === 'zh' ? '结构化/分类' : 'JSON / Cls' },
              { value: 'open_text_summ', label: lang === 'zh' ? '开放摘要' : 'Open Text' },
              { value: 'tabular_numeric', label: lang === 'zh' ? '表格数值' : 'Tabular' },
              { value: 'math_reasoning', label: lang === 'zh' ? '多步推理' : 'Math' },
            ]}
            value={modality}
            onValueChange={(v) => setModality(v as TaskModality)}
            size="sm"
          />

          <div className="space-y-2.5">
            <RangeSlider label="N_train" value={nTrain} onChange={setNTrain} min={20} max={1000} step={10} theme={isDark ? 'dark' : 'light'} size="sm" />
            <RangeSlider label="N_test" value={nTest} onChange={setNTest} min={20} max={300} step={5} theme={isDark ? 'dark' : 'light'} size="sm" />
            <RangeSlider label={lang === 'zh' ? '测试集少数正例数' : 'Test minority positives'} value={nMinority} onChange={setNMinority} min={1} max={80} step={1} theme={isDark ? 'dark' : 'light'} size="sm" color="#d97706" />
          </div>

          <div className="rounded-xl border border-blue-500/25 bg-blue-500/8 p-3.5 space-y-1.5">
            <div className="text-[11px] text-slate-600 dark:text-slate-300">{lang === 'zh' ? '推荐路径' : 'Recommended Pathway'}</div>
            <div className="font-mono-tech text-xl font-bold text-blue-700 dark:text-blue-300">{route.method}</div>
            {route.needsVarianceDisclaimer && (
              <div className="rounded-lg bg-amber-500/18 px-2.5 py-1.5 text-[11px] font-medium text-amber-900 dark:text-amber-200">
                ⚠ {lang === 'zh'
                  ? '触发强制要求：N_test < 100 或少数正例 < 30，必须附带统计方差免责声明。'
                  : 'Mandatory Statistical Variance Disclaimer triggered (N_test < 100 or minority < 30).'}
              </div>
            )}
          </div>
        </GlassCard>
      </div>
    </section>
  )
}

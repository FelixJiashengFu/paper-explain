import { AlertTriangle, Cpu, ShieldCheck } from 'lucide-react'
import { GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/papers'
import {
  PUBLISHED_GUIDELINE_CONFLICTS,
  TABLE1_GUIDELINES,
  TABLE1_TOTALS,
  Z3_AUDIT_CHECKS,
} from '../data/medleanData'

export function CompilerZ3Section({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  return (
    <section id="ml-compiler" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
              {lang === 'zh'
                ? '模块 03 · MedLean-Compiler 与 Z3 全空间形式化审计 (Fig. 2b & Table 1)'
                : 'Module 03 · Offline MedLean-Compiler & Z3 Full-Space Audit (Fig. 2b & Table 1)'}
            </div>
            <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {lang === 'zh'
                ? '从 4 部指南的 1,029 条解析记录到 1,861 条页码溯源 Lean 4 规则与全空间 SMT 验证'
                : 'Compiling 1,029 Guideline Records into 1,861 Page-Anchored Lean 4 Rules + Z3 Audits'}
            </h2>
          </div>

          {/* Architectural Offline Pipeline SVG (Fig. 2b reconstruction) */}
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <svg
              viewBox="0 0 920 132"
              className="w-full overflow-visible"
              role="img"
              aria-label={
                lang === 'zh'
                  ? 'MedLean-Compiler 离线编译与 Z3 全空间审计流程图'
                  : 'MedLean-Compiler offline build and Z3 full-space audit diagram'
              }
            >
              <defs>
                <marker
                  id="ml-arrow"
                  markerWidth="8"
                  markerHeight="8"
                  refX="6"
                  refY="3"
                  orient="auto"
                >
                  <path
                    d="M0,0 L0,6 L7,3 z"
                    fill={isDark ? '#60a5fa' : '#1d4ed8'}
                  />
                </marker>
              </defs>

              {[
                {
                  x: 8,
                  w: 162,
                  title: lang === 'zh' ? '4 部 2026 指南' : '4 2026 Guidelines',
                  sub: 'NCCN + CSCO (OCR)',
                  meta: '1,029 records',
                },
                {
                  x: 192,
                  w: 170,
                  title: 'MedLean-Compiler',
                  sub: 'SHA-fingerprinted IR',
                  meta: '1,861 rules · 41 mods',
                },
                {
                  x: 384,
                  w: 176,
                  title: lang === 'zh' ? 'Z3 全空间静态审计' : 'Z3 Full-Space Audit',
                  sub: '{⊥, ⊤, unk} 5 checks',
                  meta: '362 leaks · 107,338 eq',
                },
                {
                  x: 582,
                  w: 162,
                  title: 'Proofs.lean',
                  sub: lang === 'zh' ? '核心内核 (~410 行)' : 'Core Kernel (~410 LOC)',
                  meta: '23 Theorems · 0 sorry',
                },
                {
                  x: 766,
                  w: 146,
                  title: lang === 'zh' ? '原生认证二进制' : 'Native Binary',
                  sub: lang === 'zh' ? '确定性安全世界模型' : 'Safety World Model',
                  meta: '~1 ms / case',
                },
              ].map((node, i, arr) => (
                <g key={node.x}>
                  <rect
                    x={node.x}
                    y={16}
                    width={node.w}
                    height={96}
                    rx={14}
                    fill={isDark ? 'rgba(15,23,42,0.75)' : 'rgba(255,255,255,0.85)'}
                    stroke={isDark ? 'rgba(148,163,184,0.28)' : 'rgba(15,23,42,0.16)'}
                    strokeWidth={1.2}
                  />
                  <text
                    x={node.x + node.w / 2}
                    y={44}
                    textAnchor="middle"
                    fill={isDark ? '#f8fafc' : '#0f172a'}
                    fontSize="12.5"
                    fontWeight="600"
                  >
                    {node.title}
                  </text>
                  <text
                    x={node.x + node.w / 2}
                    y={66}
                    textAnchor="middle"
                    fill={isDark ? '#94a3b8' : '#475569'}
                    fontSize="11"
                  >
                    {node.sub}
                  </text>
                  <text
                    x={node.x + node.w / 2}
                    y={92}
                    textAnchor="middle"
                    fill={isDark ? '#60a5fa' : '#1d4ed8'}
                    fontSize="11"
                    fontWeight="600"
                    className="font-mono-tech"
                  >
                    {node.meta}
                  </text>
                  {i < arr.length - 1 && (
                    <line
                      x1={node.x + node.w + 2}
                      y1={64}
                      x2={arr[i + 1].x - 4}
                      y2={64}
                      stroke={isDark ? '#60a5fa' : '#1d4ed8'}
                      strokeWidth={1.6}
                      markerEnd="url(#ml-arrow)"
                    />
                  )}
                </g>
              ))}
            </svg>
          </div>

          {/* Table 1 Compilation Coverage Matrix */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                  <Cpu className="size-4 text-blue-700 dark:text-blue-400" />
                  <span>
                    {lang === 'zh'
                      ? 'Table 1 · 四大肿瘤临床指南编译覆盖审计 (v4)'
                      : 'Table 1 · Compilation Coverage Across Four 2026 Oncology Guidelines (v4)'}
                  </span>
                </div>
                <span className="font-mono-tech text-xs font-semibold text-blue-700 dark:text-blue-400">
                  {TABLE1_TOTALS.rules.toLocaleString()} Rules
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left font-mono-tech text-xs">
                  <thead>
                    <tr className="border-b border-black/10 text-[11px] text-slate-500 dark:border-white/10 dark:text-slate-400">
                      <th className="py-2 pr-2">Guideline</th>
                      <th className="py-2 pr-2 text-right">Records</th>
                      <th className="py-2 pr-2 text-right">Complete</th>
                      <th className="py-2 pr-2 text-right">Partial</th>
                      <th className="py-2 pr-2 text-right">Pend</th>
                      <th className="py-2 pr-2 text-right">Flow</th>
                      <th className="py-2 text-right text-blue-700 dark:text-blue-400">Lean 4 Rules</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/8 dark:divide-white/8">
                    {TABLE1_GUIDELINES.map((g) => (
                      <tr key={g.id}>
                        <td className="py-2 pr-2 font-sans font-medium text-slate-900 dark:text-slate-100">
                          {g.name[lang]}{' '}
                          <span className="font-mono-tech text-[11px] text-slate-500">{g.version}</span>
                        </td>
                        <td className="py-2 pr-2 text-right">{g.records}</td>
                        <td className="py-2 pr-2 text-right text-teal-700 dark:text-teal-400">{g.complete}</td>
                        <td className="py-2 pr-2 text-right text-amber-700 dark:text-amber-400">{g.partial}</td>
                        <td className="py-2 pr-2 text-right">{g.pending}</td>
                        <td className="py-2 pr-2 text-right text-slate-500">{g.flowIndex}</td>
                        <td className="py-2 text-right font-semibold text-blue-700 dark:text-blue-400">
                          {g.rules}
                        </td>
                      </tr>
                    ))}
                    <tr className="border-t border-black/15 font-semibold text-slate-950 dark:border-white/20 dark:text-white">
                      <td className="py-2 pr-2 font-sans">{lang === 'zh' ? '合计 Total' : 'Total'}</td>
                      <td className="py-2 pr-2 text-right">{TABLE1_TOTALS.records.toLocaleString()}</td>
                      <td className="py-2 pr-2 text-right text-teal-700 dark:text-teal-400">{TABLE1_TOTALS.complete}</td>
                      <td className="py-2 pr-2 text-right text-amber-700 dark:text-amber-400">{TABLE1_TOTALS.partial}</td>
                      <td className="py-2 pr-2 text-right">{TABLE1_TOTALS.pending}</td>
                      <td className="py-2 pr-2 text-right">{TABLE1_TOTALS.flowIndex}</td>
                      <td className="py-2 text-right text-blue-700 dark:text-blue-400">
                        {TABLE1_TOTALS.rules.toLocaleString()}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {lang === 'zh'
                  ? `含 41 个确定性 SHA 指纹模块；针对 143 条涉及个体解剖/医院 SOP/偏好的 partial 与 pending 记录，系统拒绝强行硬编码。`
                  : `Built across 41 deterministic SHA-fingerprinted modules; explicitly surfaces 143 partial/pending records instead of silently dropping ambiguous prose.`}
              </p>
            </div>

            {/* 5 Z3 Checks + Real Published Conflicts */}
            <div className="flex flex-col gap-3 lg:col-span-5">
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                  <ShieldCheck className="size-4 text-teal-700 dark:text-teal-400" />
                  <span>{lang === 'zh' ? '5 项 Z3 全空间自动化检查' : '5 Automated Z3 SMT Audits'}</span>
                </div>
                <div className="space-y-2">
                  {Z3_AUDIT_CHECKS.map((chk) => (
                    <div
                      key={chk.id}
                      className="rounded-xl border border-black/6 bg-black/[0.02] px-3 py-2 dark:border-white/8 dark:bg-white/[0.02]"
                    >
                      <div className="flex items-start justify-between gap-2 text-xs font-semibold text-slate-900 dark:text-white">
                        <span>
                          {chk.num}. {chk.title[lang]}
                        </span>
                        <span className="shrink-0 whitespace-nowrap font-mono-tech text-[11px] text-blue-700 dark:text-blue-400">
                          {chk.result[lang]}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] leading-snug text-slate-600 dark:text-slate-300">
                        {chk.detail[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Exposed Guideline Conflicts Callout */}
          <div className="rounded-2xl border border-amber-700/25 bg-amber-500/[0.06] p-4 dark:border-amber-400/30 dark:bg-amber-500/10">
            <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold text-amber-900 dark:text-amber-300">
              <AlertTriangle className="size-4" />
              <span>
                {lang === 'zh'
                  ? '全空间形式化编译暴露出的已发表指南内部口径分歧（Section 4.2）'
                  : 'Real Published Guideline Conflicts Exposed by Full-Space Auditing (Sec. 4.2)'}
              </span>
            </div>
            <ul className="space-y-1 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
              {PUBLISHED_GUIDELINE_CONFLICTS.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 size-1 shrink-0 rounded-full bg-amber-700 dark:bg-amber-400" />
                  <span>{item[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}

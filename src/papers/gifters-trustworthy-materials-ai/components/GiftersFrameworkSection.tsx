import { Compass } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassCard, GlassButton } from '@/components/liquid-glass'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import type { Lang } from '@/data/paperTypes'
import {
  CROSS_DOMAIN_TAI_MATRIX,
  GIFTERS_ATTRIBUTES,
  PAPER_ARCHETYPES,
} from '../data/giftersData'
import { evaluateGiftersProfile, type GiftersKey } from '../engine/giftersEngine'

function polarPoint(cx: number, cy: number, radius: number, index: number, total: number) {
  const angle = -Math.PI / 2 + (index * 2 * Math.PI) / total
  return { x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) }
}

export function GiftersFrameworkSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [selectedPreset, setSelectedPreset] = useState('median')
  const [activeKey, setActiveKey] = useState<GiftersKey>('F')
  const [scores, setScores] = useState<Record<GiftersKey, boolean>>({
    ...PAPER_ARCHETYPES[0].scores,
  })
  const [strictSubgroup, setStrictSubgroup] = useState(false)
  const [softwareQa, setSoftwareQa] = useState(false)

  const evalResult = useMemo(
    () => evaluateGiftersProfile(scores, strictSubgroup, softwareQa, 5),
    [scores, strictSubgroup, softwareQa],
  )

  const applyPreset = (id: string) => {
    const p = PAPER_ARCHETYPES.find((item) => item.id === id)
    if (!p) return
    setSelectedPreset(id)
    setScores({ ...p.scores })
    setStrictSubgroup(p.strictSubgroup)
    setSoftwareQa(p.softwareQa)
  }

  const toggleKey = (key: GiftersKey) => {
    setSelectedPreset('custom')
    setActiveKey(key)
    setScores((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const activeDef = GIFTERS_ATTRIBUTES.find((a) => a.key === activeKey) ?? GIFTERS_ATTRIBUTES[0]
  const currentPreset = PAPER_ARCHETYPES.find((p) => p.id === selectedPreset)

  const cx = 140
  const cy = 136
  const maxR = 92
  const outerPoints = GIFTERS_ATTRIBUTES.map((_, i) => polarPoint(cx, cy, maxR, i, 7))
  const midPoints = GIFTERS_ATTRIBUTES.map((_, i) => polarPoint(cx, cy, maxR * 0.5, i, 7))
  const valuePoints = GIFTERS_ATTRIBUTES.map((attr, i) =>
    polarPoint(cx, cy, scores[attr.key] ? maxR * 0.92 : maxR * 0.22, i, 7),
  )

  return (
    <section id="gf-framework" className="scroll-mt-24 space-y-5">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
          <Compass className="size-3.5" />
          <span>{lang === 'zh' ? '§1 · GIFTERS 七维可信框架' : '§1 · The GIFTERS Framework'}</span>
        </div>
        <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {lang === 'zh'
            ? '从“泛化到稳定”：七个可核验证据维度'
            : 'Seven Evidence-Backed Pillars Beyond Predictive Accuracy'}
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {lang === 'zh'
            ? '作者规定：每项属性只有当论文报告了“具体、可验证的行动、产物或分析”时才记 1 分；仅作口头声称或意图表达记 0 分。点击下方维度或一键载入文献画像，体验与 63 篇语料中位数（5/7）的实时对照。'
            : 'Each attribute scores 1 only when a study reports a concrete action, artifact, or analysis — claims or good intentions score 0. Toggle attributes or load published profiles to compare live against the 5/7 corpus median.'}
        </p>
      </div>

      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="space-y-5 rounded-[24px] p-5 sm:p-6">
        <div className="flex flex-wrap gap-2">
          {PAPER_ARCHETYPES.map((preset) => (
            <GlassButton
              key={preset.id}
              size="sm"
              className={
                selectedPreset === preset.id
                  ? 'bg-slate-900 text-white dark:bg-teal-500 dark:text-slate-950'
                  : ''
              }
              onClick={() => applyPreset(preset.id)}
            >
              {preset.label[lang]}
            </GlassButton>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col items-center justify-center rounded-2xl border border-black/8 bg-white/50 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.03]">
            <svg viewBox="0 0 280 272" className="w-full max-w-[280px]" role="img" aria-label="GIFTERS heptagon radar">
              <polygon
                points={outerPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
                fill="none"
                stroke={isDark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.14)'}
                strokeWidth="1.2"
              />
              <polygon
                points={midPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
                fill="none"
                stroke={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.08)'}
                strokeDasharray="3 3"
              />
              {outerPoints.map((p, idx) => (
                <line
                  key={idx}
                  x1={cx}
                  y1={cy}
                  x2={p.x}
                  y2={p.y}
                  stroke={isDark ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.08)'}
                />
              ))}
              <polygon
                points={valuePoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
                fill={isDark ? 'rgba(20,184,166,0.28)' : 'rgba(13,148,136,0.22)'}
                stroke={isDark ? '#2dd4bf' : '#0f766e'}
                strokeWidth="2.2"
              />
              {GIFTERS_ATTRIBUTES.map((attr, idx) => {
                const vp = valuePoints[idx]
                const lp = polarPoint(cx, cy, maxR + 22, idx, 7)
                const active = scores[attr.key]
                return (
                  <g
                    key={attr.key}
                    className="cursor-pointer"
                    onClick={() => setActiveKey(attr.key)}
                  >
                    <circle
                      cx={vp.x}
                      cy={vp.y}
                      r={activeKey === attr.key ? 6.5 : 4.5}
                      fill={
                        active
                          ? isDark
                            ? '#2dd4bf'
                            : '#0f766e'
                          : isDark
                            ? '#fb7185'
                            : '#e11d48'
                      }
                      stroke={isDark ? '#0f172a' : '#ffffff'}
                      strokeWidth="1.5"
                    />
                    <text
                      x={lp.x}
                      y={lp.y + 4}
                      textAnchor="middle"
                      className="font-mono-tech text-[13px] font-bold"
                      fill={
                        activeKey === attr.key
                          ? isDark
                            ? '#5eead4'
                            : '#0f766e'
                          : isDark
                            ? '#e2e8f0'
                            : '#0f172a'
                      }
                    >
                      {attr.key}
                    </text>
                  </g>
                )
              })}
              <text
                x={cx}
                y={cy - 4}
                textAnchor="middle"
                className="font-mono-tech text-[24px] font-bold"
                fill={isDark ? '#ffffff' : '#0f172a'}
              >
                {evalResult.total}/7
              </text>
              <text
                x={cx}
                y={cy + 14}
                textAnchor="middle"
                className="text-[10px]"
                fill={isDark ? '#94a3b8' : '#475569'}
              >
                {lang === 'zh' ? '中位数 5/7' : 'Median 5/7'}
              </text>
            </svg>

            <div className="mt-2 flex flex-wrap justify-center gap-2 text-[11px] font-mono-tech">
              <span
                className={`rounded-full px-2.5 py-0.5 font-semibold ${
                  evalResult.beatsMedian
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : evalResult.meetsMedian
                      ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                      : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                }`}
              >
                {evalResult.deltaVsMedian > 0 ? `+${evalResult.deltaVsMedian}` : evalResult.deltaVsMedian} vs median
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 font-semibold ${
                  evalResult.strictFairnessReady
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : 'bg-slate-500/15 text-slate-700 dark:text-slate-300'
                }`}
              >
                {lang === 'zh' ? '严格公平' : 'Strict F'}: {evalResult.strictFairnessReady ? 'PASS' : 'NO'}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 font-semibold ${
                  evalResult.fullReproducibilityReady
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : 'bg-slate-500/15 text-slate-700 dark:text-slate-300'
                }`}
              >
                {lang === 'zh' ? '软件 QA' : 'SW QA'}: {evalResult.fullReproducibilityReady ? 'PASS' : '0/63'}
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {GIFTERS_ATTRIBUTES.map((attr) => {
                const checked = scores[attr.key]
                return (
                  <button
                    key={attr.key}
                    type="button"
                    onClick={() => toggleKey(attr.key)}
                    className={`rounded-xl border px-3 py-2 text-left transition ${
                      checked
                        ? 'border-teal-500/40 bg-teal-500/12 text-teal-900 dark:text-teal-100'
                        : 'border-black/10 bg-white/40 text-slate-600 dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-400'
                    } ${activeKey === attr.key ? 'ring-2 ring-teal-500/45' : ''}`}
                  >
                    <div className="flex items-center justify-between font-mono-tech text-sm font-bold">
                      <span>{attr.key}</span>
                      <span className="text-[11px]">{checked ? '1' : '0'}</span>
                    </div>
                    <div className="truncate text-[11px] opacity-85">
                      {lang === 'zh' ? attr.name.zh.split(' · ')[0] : attr.name.en}
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="flex flex-wrap gap-5 rounded-xl border border-black/8 bg-white/40 px-4 py-2.5 dark:border-white/10 dark:bg-white/[0.02]">
              <Switch
                size="sm"
                label={lang === 'zh' ? '附带下游子群分层评估 (严格公平)' : 'Downstream subgroup check (strict F)'}
                checked={strictSubgroup}
                onChange={(v) => {
                  setSelectedPreset('custom')
                  setStrictSubgroup(v)
                }}
                theme={isDark ? 'dark' : 'light'}
              />
              <Switch
                size="sm"
                label={lang === 'zh' ? '报告软件质量/单元测试指标' : 'Software quality / unit tests'}
                checked={softwareQa}
                onChange={(v) => {
                  setSelectedPreset('custom')
                  setSoftwareQa(v)
                }}
                theme={isDark ? 'dark' : 'light'}
              />
            </div>

            <div className="space-y-2 rounded-2xl border border-teal-500/20 bg-teal-500/[0.05] p-4 dark:bg-teal-500/[0.08]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-slate-950 dark:text-white">
                  {activeDef.key} — {activeDef.name[lang]}
                </span>
                <span className="font-mono-tech text-[11px] text-teal-700 dark:text-teal-300">
                  {scores[activeDef.key] ? 'SCORE = 1' : 'SCORE = 0'}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {activeDef.definition[lang]}
              </p>
              <div className="grid grid-cols-1 gap-2 pt-1 text-[11px] leading-relaxed sm:grid-cols-2">
                <div className="rounded-lg bg-white/60 p-2.5 dark:bg-black/20">
                  <div className="font-semibold text-slate-800 dark:text-slate-200">
                    {lang === 'zh' ? '材料科学常见做法' : 'Materials Practice'}
                  </div>
                  <div className="text-slate-600 dark:text-slate-400">{activeDef.materialsMethods[lang]}</div>
                </div>
                <div className="rounded-lg bg-white/60 p-2.5 dark:bg-black/20">
                  <div className="font-semibold text-slate-800 dark:text-slate-200">
                    {lang === 'zh' ? '跨学科进阶升级' : 'Cross-Domain Upgrade'}
                  </div>
                  <div className="text-slate-600 dark:text-slate-400">{activeDef.crossDomainUpgrade[lang]}</div>
                </div>
              </div>
              <div className="text-[11px] font-medium text-amber-800 dark:text-amber-300">
                ⚠ {activeDef.caveat[lang]}
              </div>
            </div>

            {currentPreset && (
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {currentPreset.desc[lang]} · <span className="italic">{currentPreset.sourceNote[lang]}</span>
              </p>
            )}
          </div>
        </div>
      </GlassCard>

      <GlassCard blur={5} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
            {lang === 'zh' ? '跨领域 TAI 框架侧重对比（原文 p. 1）' : 'Cross-Domain TAI Framework Priorities (p. 1)'}
          </h3>
          <span className="font-mono-tech text-[10px] text-slate-500">CV · NLP · Healthcare · Materials</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-black/10 text-slate-600 dark:border-white/10 dark:text-slate-400">
                <th className="py-2 pr-4 font-semibold">{lang === 'zh' ? '领域' : 'Domain'}</th>
                <th className="py-2 pr-4 font-semibold">{lang === 'zh' ? '核心可信维度' : 'Prioritized Principles'}</th>
                <th className="py-2 font-mono-tech font-semibold">{lang === 'zh' ? '出处' : 'Source'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/6 dark:divide-white/6">
              {CROSS_DOMAIN_TAI_MATRIX.map((row, idx) => (
                <tr key={idx} className={idx === 3 ? 'bg-teal-500/[0.06] font-medium' : ''}>
                  <td className="py-2.5 pr-4 whitespace-nowrap text-slate-900 dark:text-slate-100">
                    {row.domain[lang]}
                  </td>
                  <td className="py-2.5 pr-4 leading-relaxed text-slate-700 dark:text-slate-300">
                    {row.priorities[lang]}
                  </td>
                  <td className="py-2.5 font-mono-tech text-[11px] whitespace-nowrap text-slate-500 dark:text-slate-400">
                    {row.ref}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </section>
  )
}

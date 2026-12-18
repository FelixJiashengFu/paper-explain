import { Compass } from 'lucide-react'
import { useMemo, useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import type { Lang } from '@/data/paperTypes'
import {
  FIG5_REGIONS_BG,
  FIG5_REGIONS_H2,
  FIG6B_GUIDED_BARS,
} from '../data/egmofData'
import {
  type DecodingMode,
  GUIDANCE_PRESETS,
  rankBeamCandidates,
  WMSE_THRESHOLD,
} from '../engine/egmofEngine'

export function GuidedDecodingLabSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [presetKey, setPresetKey] = useState<'h2_30' | 'bandgap_325'>('h2_30')
  const [mode, setMode] = useState<DecodingMode>('weighted')
  const [primaryWeightPct, setPrimaryWeightPct] = useState(70)

  const handlePresetChange = (next: string) => {
    const key = next as 'h2_30' | 'bandgap_325'
    setPresetKey(key)
    setPrimaryWeightPct(key === 'h2_30' ? 70 : 45)
  }

  const preset = GUIDANCE_PRESETS[presetKey]

  const effectiveWeights = useMemo(() => {
    const w = primaryWeightPct / 100
    if (presetKey === 'h2_30') {
      return { ...preset.weights, vf: w }
    }
    return { ...preset.weights, mcChi: w }
  }, [preset, presetKey, primaryWeightPct])

  const ranked = useMemo(
    () => rankBeamCandidates(preset.candidates, preset.target, effectiveWeights, mode, WMSE_THRESHOLD),
    [preset, effectiveWeights, mode],
  )

  const winner = ranked[0]
  const regions = presetKey === 'h2_30' ? FIG5_REGIONS_H2 : FIG5_REGIONS_BG

  return (
    <section id="egmof-guidance" className="scroll-mt-24 space-y-5">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
          <Compass className="size-3.5" />
          <span>{lang === 'zh' ? '§6 · 特征重要性、EMD 与引导解码' : '§6 · Feature Importance, EMD & Guided Decoding'}</span>
        </div>
        <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {lang === 'zh'
            ? '只追最关键的物理描述符：加权 WMSE 带来 +5.44% 命中率增益'
            : 'Focus on What Physics Demands: Weighted WMSE Adds +5.44% Hit Ratio'}
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {lang === 'zh'
            ? 'Fig. 5 发现 Prop2Desc 会主动调节与目标最相关的描述符：对 77 K / 5 bar 储氢，全局几何特征（Void Fraction、Surface Area）的推土机距离 (EMD) 最大；对带隙，金属局部电负性与核电荷（mc-chi-0-all、mc-Z-0-all）主导偏移。因此解码阶段无需平均匹配所有 183 维，而用随机森林特征重要性加权。'
            : 'Fig. 5 reveals Prop2Desc actively shifts property-relevant descriptors: global geometry (VF, SA) dominates H₂ uptake, whereas local metal electronics (mc-chi-0-all, mc-Z-0-all) dominate bandgap. Guided decoding weights those dimensions via RF feature importance.'}
        </p>
      </div>

      {/* Live WMSE Beam-5 Reranker */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {lang === 'zh'
                ? '交互实验台 3 · Beam=5 加权描述符引导重排器'
                : 'Lab 3 · Live Beam=5 WMSE Guided Reranker'}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {lang === 'zh'
                ? '切换目标性质或解码策略，拖动主特征权重滑杆，观察等权 MSE 与加权 WMSE 如何选出截然不同的最优候选 MOF。'
                : 'Toggle property profile or decoding strategy and drag the primary weight to watch unweighted MSE and weighted WMSE pick different winners.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <GlassTabs
              aria-label={lang === 'zh' ? '目标性质预设' : 'Target property preset'}
              options={[
                { value: 'h2_30', label: lang === 'zh' ? 'H₂ 30 g/L (VF)' : 'H₂ 30 g/L (VF)' },
                { value: 'bandgap_325', label: lang === 'zh' ? '带隙 3.25 eV (χ)' : 'Bandgap 3.25 eV (χ)' },
              ]}
              value={presetKey}
              onValueChange={handlePresetChange}
              size="sm"
            />
            <GlassTabs
              aria-label={lang === 'zh' ? '解码策略' : 'Decoding strategy'}
              options={[
                { value: 'unguided', label: lang === 'zh' ? '无引导' : 'Unguided' },
                { value: 'unweighted', label: lang === 'zh' ? '等权 MSE' : 'MSE' },
                { value: 'weighted', label: lang === 'zh' ? '加权 WMSE' : 'WMSE' },
              ]}
              value={mode}
              onValueChange={(v) => setMode(v as DecodingMode)}
              size="sm"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-black/8 bg-white/50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <MathFormula
            display
            tex="\mathrm{WMSE}(x,\hat{x}) = \frac{\sum_{d=1}^{D} w_d (x_d - \hat{x}_d)^2}{\sum_{d=1}^{D} w_d},\qquad \text{accept if } \mathrm{WMSE} < 0.5"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <RangeSlider
              label={
                presetKey === 'h2_30'
                  ? lang === 'zh'
                    ? '主权重 w(Void Fraction) ×100'
                    : 'Primary w(Void Fraction) ×100'
                  : lang === 'zh'
                    ? '主权重 w(mc-chi-0-all) ×100'
                    : 'Primary w(mc-chi-0-all) ×100'
              }
              value={primaryWeightPct}
              onChange={setPrimaryWeightPct}
              min={5}
              max={95}
              step={1}
              theme={isDark ? 'dark' : 'light'}
              size="sm"
            />

            <div className="rounded-2xl border border-blue-500/25 bg-blue-500/8 p-4 space-y-2 text-xs">
              <div className="font-mono-tech text-[11px] font-semibold text-blue-700 dark:text-blue-300">
                {lang === 'zh' ? '当前选中最优候选' : 'Selected Top Candidate'} · {winner.candidate.id}
              </div>
              <div className="text-lg font-bold font-mono-tech text-slate-950 dark:text-white">
                {winner.candidate.predictedProperty.toFixed(2)} {presetKey === 'h2_30' ? 'g/L' : 'eV'}
                <span className="ml-2 text-xs font-normal text-slate-500">
                  (target {preset.targetLabel})
                </span>
              </div>
              <div className="font-mono-tech text-[11px] text-slate-700 dark:text-slate-300">
                MSE = {winner.unweightedMse.toFixed(3)} · WMSE = {winner.wmse.toFixed(3)}{' '}
                <span className={winner.passesThreshold ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>
                  ({winner.passesThreshold ? '< 0.5 PASS' : '≥ 0.5 FAIL'})
                </span>
              </div>
            </div>

            <div className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              {lang === 'zh'
                ? '注：候选描述符向量为基于 Fig. 5 趋势构造的归一化教学示例，公式与阈值 (<0.5) 严格源自 Methods p.25。'
                : 'Note: candidate vectors are illustrative normalized profiles grounded in Fig. 5; formula & threshold (<0.5) match Methods p.25.'}
            </div>
          </div>

          <div className="overflow-x-auto lg:col-span-8">
            <table className="w-full min-w-[520px] text-left text-xs">
              <thead>
                <tr className="border-b border-black/10 text-slate-500 dark:border-white/10 dark:text-slate-400">
                  <th className="py-2 pr-2 font-semibold">#</th>
                  <th className="py-2 pr-3 font-semibold">Beam</th>
                  <th className="py-2 pr-3 font-semibold">{lang === 'zh' ? '预测性质' : 'Pred.'}</th>
                  <th className="py-2 pr-3 font-semibold">MSE</th>
                  <th className="py-2 pr-3 font-semibold">WMSE</th>
                  <th className="py-2 font-semibold">{lang === 'zh' ? '门控' : 'Gate'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/6 font-mono-tech dark:divide-white/8">
                {ranked.map((r, idx) => (
                  <tr
                    key={r.candidate.id}
                    className={idx === 0 ? 'bg-blue-500/10 dark:bg-blue-500/15' : ''}
                  >
                    <td className="py-2.5 pr-2 font-bold text-slate-700 dark:text-slate-300">{idx + 1}</td>
                    <td className="py-2.5 pr-3">
                      <span className="font-bold text-slate-950 dark:text-white">{r.candidate.id}</span>
                      <div className="max-w-[210px] truncate text-[10px] text-slate-500 dark:text-slate-400">
                        {r.candidate.tokens}
                      </div>
                    </td>
                    <td className="py-2.5 pr-3 text-slate-800 dark:text-slate-200">
                      {r.candidate.predictedProperty.toFixed(2)} {presetKey === 'h2_30' ? 'g/L' : 'eV'}
                    </td>
                    <td className="py-2.5 pr-3 text-slate-600 dark:text-slate-300">{r.unweightedMse.toFixed(3)}</td>
                    <td className="py-2.5 pr-3 font-semibold text-blue-700 dark:text-blue-400">{r.wmse.toFixed(3)}</td>
                    <td className="py-2.5">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          r.passesThreshold
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                        }`}
                      >
                        {r.passesThreshold ? 'PASS' : 'FAIL'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </GlassCard>

      {/* Fig 5 Regions & Fig 6b bar comparison */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <GlassCard blur={5} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 space-y-3">
          <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
            {lang === 'zh'
              ? `Fig. 5${presetKey === 'h2_30' ? 'c' : 'd'} · 特征重要性 vs EMD 分区（图读 ~）`
              : `Fig. 5${presetKey === 'h2_30' ? 'c' : 'd'} · Feature Importance vs EMD Regions (~)`}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-black/10 text-slate-500 dark:border-white/10 dark:text-slate-400">
                  <th className="py-1.5 pr-3 font-semibold">{lang === 'zh' ? '描述符' : 'Descriptor'}</th>
                  <th className="py-1.5 pr-3 font-semibold">FI</th>
                  <th className="py-1.5 pr-3 font-semibold">EMD</th>
                  <th className="py-1.5 font-semibold">{lang === 'zh' ? '分区' : 'Region'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/6 font-mono-tech dark:divide-white/8">
                {regions.map((item) => (
                  <tr key={item.name}>
                    <td className="py-2 pr-3 font-sans font-medium text-slate-900 dark:text-white">{item.name}</td>
                    <td className="py-2 pr-3 text-slate-600 dark:text-slate-300">~{item.fi}</td>
                    <td className="py-2 pr-3 text-blue-700 dark:text-blue-400">~{item.emd}</td>
                    <td className="py-2 text-[11px] text-slate-500 dark:text-slate-400">{item.region}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>

        <GlassCard blur={5} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {lang === 'zh' ? 'Fig. 6b · 引导解码消融对比（图读 ~）' : 'Fig. 6b · Guided Decoding Ablation (~)'}
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              {lang === 'zh'
                ? '正文 p.18 明确报告：加权距离引导较无引导解码命中率提升 5.44%。'
                : 'Main text p.18 reports weighted distance guidance improves hit ratio by 5.44% over unguided decoding.'}
            </p>
          </div>
          <div className="space-y-3">
            {FIG6B_GUIDED_BARS.map((bar) => (
              <div key={bar.key} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slate-900 dark:text-white">{bar.label[lang]}</span>
                  <span className="font-mono-tech text-[11px] text-slate-600 dark:text-slate-300">
                    ~{bar.hitApprox}% <span className="text-slate-400">[{bar.low}–{bar.high}%]</span>
                  </span>
                </div>
                <div className="relative h-3 w-full rounded-full bg-slate-200/80 dark:bg-white/10">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${bar.hitApprox}%`, backgroundColor: bar.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  )
}

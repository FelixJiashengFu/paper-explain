import { Activity } from 'lucide-react'
import { useMemo, useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { GlassButton, GlassCard } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import type { Lang } from '@/data/paperTypes'
import { FIG1_UQ_PANELS } from '../data/giftersData'
import { simulateUqMetrics } from '../engine/giftersEngine'

const UQ_PRESETS = [
  { id: 'high', label: { zh: '高可信 (校准良好)', en: 'High Trust' }, bias: 0, scale: 1.0, het: 0.65, base: 0.22 },
  { id: 'over', label: { zh: '过度自信 (σ 偏小)', en: 'Overconfident' }, bias: 0, scale: 0.45, het: 0.55, base: 0.22 },
  { id: 'under', label: { zh: '过于保守 (σ 偏大)', en: 'Underconfident' }, bias: 0, scale: 2.1, het: 0.55, base: 0.22 },
  { id: 'flat', label: { zh: '低离散度 (无区分)', en: 'Low Dispersion' }, bias: 0, scale: 1.0, het: 0.0, base: 0.22 },
  { id: 'bias', label: { zh: '系统偏差 (低精度)', en: 'Low Accuracy' }, bias: 0.3, scale: 1.0, het: 0.45, base: 0.22 },
]

export function UqCalibrationLabSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [bias, setBias] = useState(0)
  const [scale, setScale] = useState(1.0)
  const [het, setHet] = useState(0.65)
  const [baseSigma, setBaseSigma] = useState(0.22)

  const sim = useMemo(
    () =>
      simulateUqMetrics({
        bias,
        scale,
        heteroscedasticity: het,
        baseSigma,
        nSamples: 180,
        seed: 20261218,
      }),
    [bias, scale, het, baseSigma],
  )

  // Calibration curve SVG coordinates
  const cPad = 34
  const cW = 240
  const cH = 220
  const cInnerW = cW - cPad * 1.4
  const cInnerH = cH - cPad * 1.5
  const cxOf = (v: number) => cPad + v * cInnerW
  const cyOf = (v: number) => cH - cPad + 2 - v * cInnerH
  const calPath = sim.calibrationCurve
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${cxOf(p.expected).toFixed(1)},${cyOf(p.observed).toFixed(1)}`)
    .join(' ')

  // Prediction interval fan SVG coordinates
  const fPad = 28
  const fW = 340
  const fH = 220
  const fInnerW = fW - fPad * 1.6
  const fInnerH = fH - fPad * 1.6
  const fxOf = (x: number) => fPad + x * fInnerW
  const fyOf = (y: number) => fPad + fInnerH / 2 - (y / 1.55) * (fInnerH / 2)

  const sampled = sim.samples.filter((_, idx) => idx % 5 === 0)
  const bandPath = [
    ...sampled.map((s, i) => `${i === 0 ? 'M' : 'L'}${fxOf(s.x).toFixed(1)},${fyOf(s.yPred + 2 * s.sigmaPred).toFixed(1)}`),
    ...[...sampled].reverse().map((s) => `L${fxOf(s.x).toFixed(1)},${fyOf(s.yPred - 2 * s.sigmaPred).toFixed(1)}`),
    'Z',
  ].join(' ')
  const trueLine = sampled
    .map((s, i) => `${i === 0 ? 'M' : 'L'}${fxOf(s.x).toFixed(1)},${fyOf(s.yTrue).toFixed(1)}`)
    .join(' ')

  const diagColor =
    sim.diagnosis === 'high-trust'
      ? 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-200'
      : sim.diagnosis === 'biased'
        ? 'bg-rose-500/15 text-rose-800 dark:text-rose-200'
        : 'bg-amber-500/15 text-amber-800 dark:text-amber-200'

  return (
    <section id="gf-uq" className="scroll-mt-24 space-y-5">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-400">
          <Activity className="size-3.5" />
          <span>{lang === 'zh' ? '§2 · 不确定性量化（UQ）与 Z 分数校准实验室' : '§2 · UQ Methods & Z-Score Calibration Lab'}</span>
        </div>
        <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {lang === 'zh'
            ? '从 Z 分数到五维 UQ 体检：为什么不同方法的 σ 不可直接比较'
            : 'From Z-Scores to Five UQ Diagnostics — Why σ Isn’t Always Comparable'}
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {lang === 'zh'
            ? '本文明确指出：UQ 为 GIFTERS 提供部分量化支撑，但不同 UQ 方法输出的 σ 并不天然可比（集成方差常混入模型稳定性，ref. 80）；且透明性、问责与能耗等维度无法由 UQ 替代。拖动滑块实时重现 Fig. 2 的五维评估权衡。'
            : 'UQ supports part of TAI, yet σ estimates from different methods are not inherently comparable (ensemble spread can reflect stability rather than data noise, ref. 80). Drag sliders below to explore the five Fig. 2 diagnostics live.'}
        </p>
      </div>

      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="space-y-5 rounded-[24px] p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-3 rounded-2xl border border-black/8 bg-white/50 p-3.5 md:grid-cols-2 dark:border-white/10 dark:bg-white/[0.03]">
          <MathFormula
            display
            tex="z_i = \frac{y_i - \hat{\mu}_i}{\hat{\sigma}_i}, \qquad \mathrm{NLL} = \frac{1}{N}\sum_{i=1}^N \left[\frac{1}{2}\ln(2\pi\hat{\sigma}_i^2) + \frac{(y_i-\hat{\mu}_i)^2}{2\hat{\sigma}_i^2}\right]"
          />
          <MathFormula
            display
            tex="\mathrm{Sharpness} = \sqrt{\tfrac{1}{N}\textstyle\sum \hat{\sigma}_i^2}, \qquad C_v(\hat{\sigma}) = \frac{\mathrm{s.d.}(\hat{\sigma})}{\mathrm{mean}(\hat{\sigma})}"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {UQ_PRESETS.map((p) => (
            <GlassButton
              key={p.id}
              size="sm"
              onClick={() => {
                setBias(p.bias)
                setScale(p.scale)
                setHet(p.het)
                setBaseSigma(p.base)
              }}
            >
              {p.label[lang]}
            </GlassButton>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <RangeSlider
            label={lang === 'zh' ? '系统偏差 Bias (准确度)' : 'Bias (Accuracy)'}
            value={bias}
            onChange={setBias}
            min={-0.45}
            max={0.45}
            step={0.03}
            size="sm"
            theme={isDark ? 'dark' : 'light'}
            color="#e11d48"
          />
          <RangeSlider
            label={lang === 'zh' ? '置信缩放 α = σ_pred/σ_true' : 'Scale α = σ_pred/σ_true'}
            value={scale}
            onChange={setScale}
            min={0.35}
            max={2.4}
            step={0.05}
            size="sm"
            theme={isDark ? 'dark' : 'light'}
            color="#0284c7"
          />
          <RangeSlider
            label={lang === 'zh' ? '异方差强度 (离散度)' : 'Heteroscedasticity (Dispersion)'}
            value={het}
            onChange={setHet}
            min={0}
            max={1}
            step={0.05}
            size="sm"
            theme={isDark ? 'dark' : 'light'}
            color="#7c3aed"
          />
          <RangeSlider
            label={lang === 'zh' ? '基础噪声 σ₀ (锐度/紧密度)' : 'Base Noise σ₀ (Sharpness)'}
            value={baseSigma}
            onChange={setBaseSigma}
            min={0.08}
            max={0.42}
            step={0.02}
            size="sm"
            theme={isDark ? 'dark' : 'light'}
            color="#0f766e"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="rounded-2xl border border-black/8 bg-white/55 p-3 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mb-1 flex items-center justify-between text-[11px] font-semibold text-slate-700 dark:text-slate-300">
              <span>{lang === 'zh' ? '校准曲线 (Fig. 2 Calibration)' : 'Calibration Curve (Fig. 2)'}</span>
              <span className="font-mono-tech">Cov@90% = {(sim.coverage90 * 100).toFixed(1)}%</span>
            </div>
            <svg viewBox={`0 0 ${cW} ${cH}`} className="w-full" role="img" aria-label="UQ Calibration Curve">
              <rect
                x={cPad}
                y={cPad * 0.5}
                width={cInnerW}
                height={cInnerH}
                fill={isDark ? 'rgba(255,255,255,0.03)' : 'rgba(15,23,42,0.02)'}
                stroke={isDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)'}
              />
              <polygon
                points={`${cxOf(0)},${cyOf(0)} ${cxOf(1)},${cyOf(1)} ${cxOf(0)},${cyOf(1)}`}
                fill="rgba(245,158,11,0.06)"
              />
              <polygon
                points={`${cxOf(0)},${cyOf(0)} ${cxOf(1)},${cyOf(1)} ${cxOf(1)},${cyOf(0)}`}
                fill="rgba(225,29,72,0.06)"
              />
              <line
                x1={cxOf(0)}
                y1={cyOf(0)}
                x2={cxOf(1)}
                y2={cyOf(1)}
                stroke={isDark ? '#64748b' : '#94a3b8'}
                strokeDasharray="4 3"
              />
              <path d={calPath} fill="none" stroke={isDark ? '#38bdf8' : '#0284c7'} strokeWidth="2.4" />
              {sim.calibrationCurve.map((p, idx) => (
                <circle
                  key={idx}
                  cx={cxOf(p.expected)}
                  cy={cyOf(p.observed)}
                  r="2.8"
                  fill={isDark ? '#38bdf8' : '#0284c7'}
                />
              ))}
              <text x={cxOf(0.24)} y={cyOf(0.76)} fontSize="9" fill={isDark ? '#fcd34d' : '#b45309'}>
                {lang === 'zh' ? '过于保守' : 'Underconf.'}
              </text>
              <text x={cxOf(0.56)} y={cyOf(0.22)} fontSize="9" fill={isDark ? '#fda4af' : '#be123c'}>
                {lang === 'zh' ? '过度自信' : 'Overconf.'}
              </text>
              <text x={cW / 2} y={cH - 6} textAnchor="middle" fontSize="9.5" fill={isDark ? '#94a3b8' : '#475569'}>
                {lang === 'zh' ? '期望区间覆盖率' : 'Expected proportion'}
              </text>
              <text
                x={12}
                y={cH / 2}
                textAnchor="middle"
                fontSize="9.5"
                fill={isDark ? '#94a3b8' : '#475569'}
                transform={`rotate(-90 12 ${cH / 2})`}
              >
                {lang === 'zh' ? '实测覆盖率' : 'Observed proportion'}
              </text>
            </svg>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/55 p-3 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mb-1 flex items-center justify-between text-[11px] font-semibold text-slate-700 dark:text-slate-300">
              <span>{lang === 'zh' ? '预测区间带 (±2σ 与真实值采样)' : 'Predictive ±2σ Band vs. True Values'}</span>
              <span className={`rounded-full px-2 py-0.5 font-mono-tech text-[10px] ${diagColor}`}>
                {sim.diagnosis.toUpperCase()}
              </span>
            </div>
            <svg viewBox={`0 0 ${fW} ${fH}`} className="w-full" role="img" aria-label="UQ predictive interval fan">
              <path d={bandPath} fill={isDark ? 'rgba(56,189,248,0.18)' : 'rgba(2,132,199,0.15)'} />
              <path d={trueLine} fill="none" stroke={isDark ? '#2dd4bf' : '#0f766e'} strokeWidth="2" />
              {sampled.map((s) => {
                const inside = Math.abs(s.yTrue - s.yPred) <= 2 * s.sigmaPred
                return (
                  <circle
                    key={s.index}
                    cx={fxOf(s.x)}
                    cy={fyOf(s.yPred)}
                    r="2.6"
                    fill={inside ? (isDark ? '#38bdf8' : '#0284c7') : '#e11d48'}
                  />
                )
              })}
              <text x={fW / 2} y={fH - 6} textAnchor="middle" fontSize="9.5" fill={isDark ? '#94a3b8' : '#475569'}>
                {lang === 'zh' ? '样本坐标 x（从低噪声到高噪声区 · 异方差演示）' : 'Sample index x (synthetic heteroscedastic slice)'}
              </text>
              <text x={fPad} y={16} fontSize="9" fill={isDark ? '#5eead4' : '#0f766e'}>
                {lang === 'zh' ? '青线=真值  蓝点=落在±2σ内  红点=越界' : 'Teal=truth · Blue=in ±2σ · Red=miss'}
              </text>
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6 font-mono-tech text-xs">
          <div className="rounded-xl bg-black/[0.03] p-2.5 dark:bg-white/[0.04]">
            <div className="text-[10px] text-slate-500">RMSE</div>
            <div className="text-base font-bold text-slate-950 dark:text-white">{sim.rmse.toFixed(3)}</div>
          </div>
          <div className="rounded-xl bg-black/[0.03] p-2.5 dark:bg-white/[0.04]">
            <div className="text-[10px] text-slate-500">Sharpness</div>
            <div className="text-base font-bold text-slate-950 dark:text-white">{sim.sharpness.toFixed(3)}</div>
          </div>
          <div className="rounded-xl bg-black/[0.03] p-2.5 dark:bg-white/[0.04]">
            <div className="text-[10px] text-slate-500">Dispersion C_v</div>
            <div className="text-base font-bold text-slate-950 dark:text-white">{sim.dispersion.toFixed(3)}</div>
          </div>
          <div className="rounded-xl bg-black/[0.03] p-2.5 dark:bg-white/[0.04]">
            <div className="text-[10px] text-slate-500">Miscal. Area</div>
            <div className="text-base font-bold text-slate-950 dark:text-white">{sim.miscalibrationArea.toFixed(3)}</div>
          </div>
          <div className="rounded-xl bg-black/[0.03] p-2.5 dark:bg-white/[0.04]">
            <div className="text-[10px] text-slate-500">Mean NLL</div>
            <div className="text-base font-bold text-slate-950 dark:text-white">{sim.meanNll.toFixed(3)}</div>
          </div>
          <div className="rounded-xl bg-black/[0.03] p-2.5 dark:bg-white/[0.04]">
            <div className="text-[10px] text-slate-500">Tightness 90%</div>
            <div className="text-base font-bold text-slate-950 dark:text-white">
              ±{(sim.tightnessLevels[3].width / 2).toFixed(3)}
            </div>
          </div>
        </div>
      </GlassCard>

      <GlassCard blur={5} tint={isDark ? 0.64 : 0.78} className="space-y-3 rounded-[24px] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
            {lang === 'zh' ? 'Fig. 1 八种 UQ 架构面板总览（源自 ref. 77）' : 'Fig. 1 Eight UQ Architecture Panels (from ref. 77)'}
          </h3>
          <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-amber-800 dark:text-amber-200">
            {lang === 'zh' ? '注：图注写“6 种策略”，实绘 8 面板' : 'Note: Caption says 6, graphic shows 8'}
          </span>
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {FIG1_UQ_PANELS.map((panel) => (
            <div
              key={panel.id}
              className={`rounded-xl border p-3 text-xs ${
                panel.id === 'cfgp'
                  ? 'border-teal-500/40 bg-teal-500/[0.08]'
                  : 'border-black/8 bg-white/45 dark:border-white/10 dark:bg-white/[0.02]'
              }`}
            >
              <div className="flex items-start justify-between gap-1">
                <div className="font-semibold text-slate-950 dark:text-white">{panel.name}</div>
                {!panel.inCaptionList && (
                  <span className="rounded bg-amber-500/15 px-1 py-0.5 font-mono-tech text-[9px] text-amber-800 dark:text-amber-200">
                    +fig
                  </span>
                )}
              </div>
              <div className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">{panel.shortType[lang]}</div>
              <div className="mt-2 rounded bg-black/[0.03] px-2 py-1 text-[10px] dark:bg-white/[0.04]">
                <MathFormula tex={`${panel.muDef},\\; ${panel.sigmaDef}`} />
              </div>
              <p className="mt-1.5 text-[11px] leading-snug text-slate-600 dark:text-slate-400">{panel.note[lang]}</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </section>
  )
}

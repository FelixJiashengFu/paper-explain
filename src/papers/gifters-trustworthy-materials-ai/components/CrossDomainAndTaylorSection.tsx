import { Share2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { GlassButton, GlassCard } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import type { Lang } from '@/data/paperTypes'
import {
  CROSS_DOMAIN_TOOLKIT,
  TRANSPARENCY_SEVEN_ARTIFACTS,
} from '../data/giftersData'
import { computeTaylorPoint, computeTaylorSpread } from '../engine/giftersEngine'

export function CrossDomainAndTaylorSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [m1R, setM1R] = useState(0.95)
  const [m1S, setM1S] = useState(1.02)
  const [m2R, setM2R] = useState(0.93)
  const [m2S, setM2S] = useState(0.98)
  const [m3R, setM3R] = useState(0.94)
  const [m3S, setM3S] = useState(1.06)

  const points = useMemo(
    () => [
      computeTaylorPoint('s1', 'Seed A', m1R, m1S),
      computeTaylorPoint('s2', 'Seed B', m2R, m2S),
      computeTaylorPoint('s3', 'Seed C', m3R, m3S),
    ],
    [m1R, m1S, m2R, m2S, m3R, m3S],
  )
  const spread = useMemo(() => computeTaylorSpread(points), [points])

  // Polar Taylor quadrant SVG mapping
  const size = 270
  const originX = 36
  const originY = size - 32
  const maxSigma = 1.6
  const scale = (size - 66) / maxSigma
  const px = (x: number) => originX + x * scale
  const py = (y: number) => originY - y * scale

  const corrTicks = [0.2, 0.4, 0.6, 0.8, 0.9, 0.95, 0.99]
  const sigmaTicks = [0.5, 1.0, 1.5]
  const crmsdTicks = [0.4, 0.8]
  const ptColors = [
    isDark ? '#2dd4bf' : '#0f766e',
    isDark ? '#38bdf8' : '#0284c7',
    isDark ? '#c084fc' : '#7c3aed',
  ]

  return (
    <section id="gf-transfer" className="scroll-mt-24 space-y-5">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-purple-700 uppercase dark:text-purple-400">
          <Share2 className="size-3.5" />
          <span>{lang === 'zh' ? '§5 · 跨学科工具迁移与 Taylor 稳定性图实验室' : '§5 · Cross-Domain Tools & Taylor Stability Lab'}</span>
        </div>
        <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {lang === 'zh'
            ? '从气候/医疗/司法/教育借方法，用 Taylor 图浓缩超参稳定性'
            : 'Borrowing Battle-Tested Safeguards & Visualizing Stability via Taylor Diagrams'}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {CROSS_DOMAIN_TOOLKIT.map((item, idx) => (
          <GlassCard key={idx} blur={5} tint={isDark ? 0.64 : 0.78} className="space-y-3 rounded-[22px] p-5">
            <div className="flex items-center justify-between gap-2">
              <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${item.color}`}>
                {item.domain[lang]}
              </span>
              <span className="font-mono-tech text-[10px] text-slate-500">{item.ref}</span>
            </div>
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">{item.headline[lang]}</h3>
            <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {item.methods[lang].map((m, j) => (
                <li key={j} className="flex items-start gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-current opacity-50" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>

      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="space-y-5 rounded-[24px] p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {lang === 'zh'
                ? '交互式 Taylor 图：分离“数据实力”与“调参运气”（ref. 213）'
                : 'Interactive Taylor Diagram: Separating Signal from Tuning Luck (ref. 213)'}
            </h3>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              {lang === 'zh'
                ? '拖动三组超参/随机种子的相关系数 R 与归一化标准差 σ̂ = σ_model / σ_ref，实时观察聚类紧密度与中心化 RMSE（E′）。'
                : 'Move three HPO/seed runs across correlation R and normalized std σ̂ = σ_model/σ_ref to quantify spread and centered RMSD (E′).'}
            </p>
          </div>
          <div className="flex gap-1.5">
            <GlassButton
              size="sm"
              onClick={() => {
                setM1R(0.95); setM1S(1.02)
                setM2R(0.93); setM2S(0.98)
                setM3R(0.94); setM3S(1.06)
              }}
            >
              {lang === 'zh' ? '稳定收敛簇' : 'Stable Cluster'}
            </GlassButton>
            <GlassButton
              size="sm"
              onClick={() => {
                setM1R(0.96); setM1S(1.01)
                setM2R(0.72); setM2S(1.38)
                setM3R(0.55); setM3S(0.62)
              }}
            >
              {lang === 'zh' ? '调参敏感失稳' : 'Unstable Spread'}
            </GlassButton>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex items-center justify-center rounded-2xl border border-black/8 bg-white/55 p-3 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.03]">
            <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[290px]" role="img" aria-label="Interactive Taylor Diagram">
              {/* Quarter-circle std arcs */}
              {sigmaTicks.map((sr) => {
                const rad = sr * scale
                return (
                  <path
                    key={sr}
                    d={`M ${px(0)},${py(sr)} A ${rad},${rad} 0 0 1 ${px(sr)},${py(0)}`}
                    fill="none"
                    stroke={sr === 1.0 ? (isDark ? '#2dd4bf' : '#0f766e') : isDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)'}
                    strokeDasharray={sr === 1.0 ? '4 2' : 'none'}
                  />
                )
              })}
              {/* Centered RMSE arcs centered on Ref (1, 0) */}
              {crmsdTicks.map((d) => {
                const rad = d * scale
                const arcPts: string[] = []
                for (let deg = 0; deg <= 180; deg += 6) {
                  const th = (deg * Math.PI) / 180
                  const gx = 1 + d * Math.cos(th)
                  const gy = d * Math.sin(th)
                  if (gx >= 0 && gx <= maxSigma && gy >= 0 && gy <= maxSigma && Math.hypot(gx, gy) <= maxSigma) {
                    arcPts.push(`${arcPts.length === 0 ? 'M' : 'L'}${px(gx).toFixed(1)},${py(gy).toFixed(1)}`)
                  }
                }
                return arcPts.length > 1 ? (
                  <path
                    key={d}
                    d={arcPts.join(' ')}
                    fill="none"
                    stroke={isDark ? 'rgba(244,63,94,0.32)' : 'rgba(225,29,72,0.28)'}
                    strokeDasharray="2 3"
                  />
                ) : null
              })}
              {/* Correlation radial rays */}
              {corrTicks.map((r) => {
                const gx = maxSigma * r
                const gy = maxSigma * Math.sqrt(1 - r * r)
                return (
                  <g key={r}>
                    <line
                      x1={originX}
                      y1={originY}
                      x2={px(gx)}
                      y2={py(gy)}
                      stroke={isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)'}
                    />
                    <text
                      x={px(gx * 1.07)}
                      y={py(gy * 1.07) + 3}
                      textAnchor="middle"
                      className="font-mono-tech text-[8px]"
                      fill={isDark ? '#94a3b8' : '#64748b'}
                    >
                      {r}
                    </text>
                  </g>
                )
              })}
              {/* Axes */}
              <line x1={originX} y1={originY} x2={px(maxSigma)} y2={originY} stroke={isDark ? '#94a3b8' : '#475569'} />
              <line x1={originX} y1={originY} x2={originX} y2={py(maxSigma)} stroke={isDark ? '#94a3b8' : '#475569'} />
              {/* Reference point (1, 0) */}
              <circle cx={px(1)} cy={py(0)} r="5" fill="#e11d48" stroke="#fff" strokeWidth="1.5" />
              <text x={px(1)} y={originY + 18} textAnchor="middle" className="font-mono-tech text-[8.5px] font-bold" fill="#e11d48">
                REF (1,0)
              </text>
              {/* Candidate points */}
              {points.map((pt, i) => (
                <g key={pt.id}>
                  <circle
                    cx={px(pt.x)}
                    cy={py(pt.y)}
                    r="6"
                    fill={ptColors[i]}
                    stroke={isDark ? '#0f172a' : '#ffffff'}
                    strokeWidth="1.8"
                  />
                  <text
                    x={px(pt.x) + 8}
                    y={py(pt.y) - 6}
                    className="font-mono-tech text-[9px] font-bold"
                    fill={ptColors[i]}
                  >
                    {String.fromCharCode(65 + i)}
                  </text>
                </g>
              ))}
              <text x={px(0.8)} y={size - 4} textAnchor="middle" fontSize="9" fill={isDark ? '#94a3b8' : '#475569'}>
                σ_model / σ_ref (Correlation R on arc)
              </text>
            </svg>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            <div className="rounded-xl border border-black/8 bg-white/50 p-3 dark:border-white/10 dark:bg-white/[0.03]">
              <MathFormula display tex="(E'/\sigma_r)^2 = (\sigma_f/\sigma_r)^2 + 1 - 2(\sigma_f/\sigma_r) R" />
            </div>

            <div className="grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
              <RangeSlider label="Seed A · Corr R" value={m1R} onChange={setM1R} min={0.2} max={0.99} step={0.01} size="sm" theme={isDark ? 'dark' : 'light'} color="#0f766e" />
              <RangeSlider label="Seed A · σ̂ Ratio" value={m1S} onChange={setM1S} min={0.4} max={1.5} step={0.02} size="sm" theme={isDark ? 'dark' : 'light'} color="#0f766e" />
              <RangeSlider label="Seed B · Corr R" value={m2R} onChange={setM2R} min={0.2} max={0.99} step={0.01} size="sm" theme={isDark ? 'dark' : 'light'} color="#0284c7" />
              <RangeSlider label="Seed B · σ̂ Ratio" value={m2S} onChange={setM2S} min={0.4} max={1.5} step={0.02} size="sm" theme={isDark ? 'dark' : 'light'} color="#0284c7" />
              <RangeSlider label="Seed C · Corr R" value={m3R} onChange={setM3R} min={0.2} max={0.99} step={0.01} size="sm" theme={isDark ? 'dark' : 'light'} color="#7c3aed" />
              <RangeSlider label="Seed C · σ̂ Ratio" value={m3S} onChange={setM3S} min={0.4} max={1.5} step={0.02} size="sm" theme={isDark ? 'dark' : 'light'} color="#7c3aed" />
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono-tech text-xs sm:grid-cols-4">
              {points.map((pt, i) => (
                <div key={pt.id} className="rounded-xl bg-black/[0.03] p-2.5 dark:bg-white/[0.04]">
                  <div className="text-[10px]" style={{ color: ptColors[i] }}>{pt.label} E′</div>
                  <div className="text-base font-bold text-slate-950 dark:text-white">{pt.crmsd.toFixed(3)}</div>
                </div>
              ))}
              <div
                className={`rounded-xl p-2.5 ${
                  spread < 0.2
                    ? 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-200'
                    : 'bg-rose-500/15 text-rose-800 dark:text-rose-200'
                }`}
              >
                <div className="text-[10px] opacity-80">{lang === 'zh' ? '最大离散度' : 'Max Spread'}</div>
                <div className="text-base font-bold">{spread.toFixed(3)}</div>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      <GlassCard blur={5} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
            {lang === 'zh'
              ? '完整可复现实验所需的 7 类透明性产物（Semmelrock 等，ref. 151）'
              : 'Seven Completeness Artifacts for Full Transparency (ref. 151)'}
          </h3>
          <span className="font-mono-tech text-[10px] text-slate-500">
            + FAIR metrics (ref. 189) · FMTI 13 aspects (ref. 190)
          </span>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {TRANSPARENCY_SEVEN_ARTIFACTS.map((art) => (
            <div
              key={art.id}
              className="rounded-xl border border-black/8 bg-white/45 p-3 text-xs dark:border-white/10 dark:bg-white/[0.02]"
            >
              <div className="font-mono-tech text-[10px] font-bold text-teal-700 dark:text-teal-300">#{art.id}</div>
              <div className="font-semibold text-slate-950 dark:text-white">{art.name[lang]}</div>
              <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">{art.note[lang]}</div>
            </div>
          ))}
        </div>
      </GlassCard>
    </section>
  )
}

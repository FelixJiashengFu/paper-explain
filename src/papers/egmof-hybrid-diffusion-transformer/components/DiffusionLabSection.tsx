import { Activity } from 'lucide-react'
import { useMemo, useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { GlassCard } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import type { Lang } from '@/data/paperTypes'
import { buildDdpmSchedule, computeTrajectoryErrors } from '../engine/egmofEngine'

export function DiffusionLabSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [step, setStep] = useState(177)
  const [trajIdx, setTrajIdx] = useState(2) // defaults to t=177

  const schedule = useMemo(() => buildDdpmSchedule(1000, 1e-4, 0.02), [])
  const current = schedule[Math.min(1000, Math.max(0, Math.round(step)))]
  const traj = useMemo(() => computeTrajectoryErrors(30.0), [])
  const activeTraj = traj[trajIdx]

  const strokeAxis = isDark ? '#475569' : '#cbd5e1'
  const textMuted = isDark ? '#94a3b8' : '#64748b'
  const textMain = isDark ? '#f1f5f9' : '#0f172a'

  // Build SVG path for sqrt(alphaBar) and sqrt(1 - alphaBar)
  const W = 520
  const H = 190
  const padL = 44
  const padR = 18
  const padT = 18
  const padB = 34
  const innerW = W - padL - padR
  const innerH = H - padT - padB

  const xOfT = (t: number) => padL + (t / 1000) * innerW
  const yOfVal = (v: number) => padT + (1 - v) * innerH

  const signalPath = useMemo(() => {
    const pts: string[] = []
    for (let t = 0; t <= 1000; t += 20) {
      pts.push(`${t === 0 ? 'M' : 'L'} ${xOfT(t).toFixed(1)} ${yOfVal(schedule[t].signalScale).toFixed(1)}`)
    }
    return pts.join(' ')
  }, [schedule])

  const noisePath = useMemo(() => {
    const pts: string[] = []
    for (let t = 0; t <= 1000; t += 20) {
      pts.push(`${t === 0 ? 'M' : 'L'} ${xOfT(t).toFixed(1)} ${yOfVal(schedule[t].noiseScale).toFixed(1)}`)
    }
    return pts.join(' ')
  }, [schedule])

  // Trajectory VF-SA SVG coordinates
  const TW = 460
  const TH = 220
  const tpL = 52
  const tpR = 18
  const tpT = 16
  const tpB = 36
  const tx = (vf: number) => tpL + vf * (TW - tpL - tpR)
  const ty = (sa: number) => tpT + (1 - sa / 4000) * (TH - tpT - tpB)
  const trajLine = traj.map((p, i) => `${i === 0 ? 'M' : 'L'} ${tx(p.vfApprox).toFixed(1)} ${ty(p.saApprox).toFixed(1)}`).join(' ')

  return (
    <section id="egmof-diffusion" className="scroll-mt-24 space-y-5">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
          <Activity className="size-3.5" />
          <span>{lang === 'zh' ? '§3 · 一维扩散过程与去噪轨迹' : '§3 · 1D Diffusion Process & Denoising Trajectory'}</span>
        </div>
        <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {lang === 'zh'
            ? '从高斯噪声到 30 g/L 储氢孔道：Prop2Desc 动力学'
            : 'From Gaussian Noise to a 30 g/L H₂ Pore: Prop2Desc Dynamics'}
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {lang === 'zh'
            ? 'Prop2Desc 在 183 维描述符空间执行 T = 1,000 步标准 DDPM 加噪与去噪。下方左侧演示线性方差调度下信号权重与噪声强度的守恒关系（注：原文未给出 β₁、β_T 端点，此处按 Ho et al. 2020 默认 10⁻⁴→0.02 演示）；右侧逐帧复现 Fig. 7c–e（Target = 30.00 g/L）的实测去噪轨迹。'
            : 'Prop2Desc performs T = 1,000 DDPM steps in descriptor space. Left shows the illustrative Ho et al. (2020) linear variance schedule (exact β endpoints are omitted in the paper); right replays the Fig. 7c–e trajectory for Target = 30.00 g/L.'}
        </p>
      </div>

      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-3 rounded-2xl border border-black/8 bg-white/50 p-4 lg:grid-cols-2 dark:border-white/10 dark:bg-white/[0.03]">
          <MathFormula
            display
            tex="q(X_t \mid X_0) = \mathcal{N}\!\left(\sqrt{\bar{\alpha}_t}\,X_0,\; (1-\bar{\alpha}_t)\mathbf{I}\right),\quad \bar{\alpha}_t = \prod_{s=1}^{t}(1-\beta_s)"
          />
          <MathFormula
            display
            tex="p_\theta(X_{t-1}\mid X_t) = \mathcal{N}\!\left(\mu_\theta(X_t,t),\; \sigma_t^2 \mathbf{I}\right)"
          />
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Left: DDPM schedule */}
        <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {lang === 'zh' ? '交互实验台 2a · DDPM 方差调度' : 'Lab 2a · DDPM Variance Schedule'}
            </h3>
            <span className="rounded-full bg-blue-500/12 px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold text-blue-700 dark:text-blue-300">
              t = {current.t}
            </span>
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="DDPM signal and noise scaling">
            {[0, 0.5, 1].map((v) => (
              <g key={v}>
                <line x1={padL} y1={yOfVal(v)} x2={W - padR} y2={yOfVal(v)} stroke={strokeAxis} strokeDasharray="3 3" strokeOpacity="0.6" />
                <text x={padL - 8} y={yOfVal(v) + 4} textAnchor="end" fill={textMuted} fontSize="10">{v.toFixed(1)}</text>
              </g>
            ))}
            {[0, 250, 500, 750, 1000].map((t) => (
              <text key={t} x={xOfT(t)} y={H - 12} textAnchor="middle" fill={textMuted} fontSize="10">{t}</text>
            ))}
            <path d={signalPath} fill="none" stroke="#2563eb" strokeWidth="2.4" />
            <path d={noisePath} fill="none" stroke="#e11d48" strokeWidth="2.4" strokeDasharray="6 3" />
            <line x1={xOfT(current.t)} y1={padT} x2={xOfT(current.t)} y2={H - padB} stroke={textMain} strokeWidth="1.3" strokeOpacity="0.65" />
            <circle cx={xOfT(current.t)} cy={yOfVal(current.signalScale)} r="4.5" fill="#2563eb" stroke="#fff" strokeWidth="1.5" />
            <circle cx={xOfT(current.t)} cy={yOfVal(current.noiseScale)} r="4.5" fill="#e11d48" stroke="#fff" strokeWidth="1.5" />
            <text x={padL + 10} y={padT + 14} fill="#2563eb" fontSize="10.5" fontWeight="600">√ᾱₜ (signal)</text>
            <text x={W - padR - 95} y={padT + 14} fill="#e11d48" fontSize="10.5" fontWeight="600">√(1−ᾱₜ) (noise)</text>
          </svg>

          <RangeSlider
            label={lang === 'zh' ? '扩散时间步 t (0 = 干净, 1000 = 纯噪)' : 'Diffusion timestep t (0 = clean, 1000 = noise)'}
            value={step}
            onChange={setStep}
            min={0}
            max={1000}
            step={1}
            theme={isDark ? 'dark' : 'light'}
            size="sm"
          />

          <div className="grid grid-cols-3 gap-2 font-mono-tech text-xs">
            <div className="rounded-xl bg-black/[0.03] p-2.5 dark:bg-white/[0.04]">
              <div className="text-[10px] text-slate-500">√ᾱₜ (signal)</div>
              <div className="font-bold text-blue-700 dark:text-blue-400">{current.signalScale.toFixed(3)}</div>
            </div>
            <div className="rounded-xl bg-black/[0.03] p-2.5 dark:bg-white/[0.04]">
              <div className="text-[10px] text-slate-500">√(1−ᾱₜ) (noise)</div>
              <div className="font-bold text-rose-600 dark:text-rose-400">{current.noiseScale.toFixed(3)}</div>
            </div>
            <div className="rounded-xl bg-black/[0.03] p-2.5 dark:bg-white/[0.04]">
              <div className="text-[10px] text-slate-500">ᾱₜ + (1−ᾱₜ)</div>
              <div className="font-bold text-slate-900 dark:text-white">
                {(current.signalScale ** 2 + current.noiseScale ** 2).toFixed(4)}
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Right: Fig. 7c-e Trajectory replay */}
        <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {lang === 'zh' ? '交互实验台 2b · Fig. 7 去噪轨迹回放 (30 g/L)' : 'Lab 2b · Fig. 7 Denoising Replay (30 g/L)'}
            </h3>
            <span className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
              {lang === 'zh' ? 'VF/SA 图读 ~ · uptake 精确' : 'VF/SA ~ · uptake exact'}
            </span>
          </div>

          <svg viewBox={`0 0 ${TW} ${TH}`} className="w-full" role="img" aria-label="Fig 7 VF-SA denoising trajectory">
            {[0, 1000, 2000, 3000, 4000].map((sa) => (
              <g key={sa}>
                <line x1={tpL} y1={ty(sa)} x2={TW - tpR} y2={ty(sa)} stroke={strokeAxis} strokeDasharray="3 3" strokeOpacity="0.5" />
                <text x={tpL - 6} y={ty(sa) + 3} textAnchor="end" fill={textMuted} fontSize="10">{sa}</text>
              </g>
            ))}
            {[0, 0.25, 0.5, 0.75, 1.0].map((vf) => (
              <text key={vf} x={tx(vf)} y={TH - 14} textAnchor="middle" fill={textMuted} fontSize="10">{vf.toFixed(2)}</text>
            ))}
            {/* Target cluster halo (~VF 0.25-0.30, SA 2600-2850) */}
            <ellipse cx={tx(0.28)} cy={ty(2700)} rx="28" ry="22" fill="#0d9488" fillOpacity="0.16" stroke="#0d9488" strokeDasharray="3 2" />
            <text x={tx(0.28)} y={ty(3220)} textAnchor="middle" fill={isDark ? '#5eead4' : '#0f766e'} fontSize="10" fontWeight="600">
              {lang === 'zh' ? '目标区 (~30 g/L)' : 'Target zone'}
            </text>
            <path d={trajLine} fill="none" stroke="#2563eb" strokeWidth="2" strokeOpacity="0.85" />
            {traj.map((pt, i) => (
              <circle
                key={pt.step}
                cx={tx(pt.vfApprox)}
                cy={ty(pt.saApprox)}
                r={i === trajIdx ? 6.5 : 4}
                fill={i === trajIdx ? '#e11d48' : i === 0 ? '#16a34a' : '#2563eb'}
                stroke="#fff"
                strokeWidth="1.4"
                className="cursor-pointer"
                onClick={() => setTrajIdx(i)}
              />
            ))}
            <text x={tx(0.18) + 8} y={ty(950) + 12} fill="#16a34a" fontSize="10" fontWeight="600">Start (t=1000)</text>
          </svg>

          <div className="flex flex-wrap gap-1.5">
            {traj.map((pt, i) => (
              <button
                key={pt.step}
                type="button"
                onClick={() => setTrajIdx(i)}
                className={`rounded-lg border px-2 py-1 font-mono-tech text-[11px] font-semibold transition ${
                  i === trajIdx
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-black/10 bg-white/55 text-slate-700 hover:bg-white dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300'
                }`}
              >
                t={pt.step}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono-tech text-xs">
            <div className="rounded-xl bg-black/[0.03] p-2.5 dark:bg-white/[0.04]">
              <div className="text-[10px] text-slate-500">Uptake (Fig. 7c)</div>
              <div className="font-bold text-slate-950 dark:text-white">{activeTraj.uptake.toFixed(2)} g/L</div>
            </div>
            <div className="rounded-xl bg-black/[0.03] p-2.5 dark:bg-white/[0.04]">
              <div className="text-[10px] text-slate-500">|30.00 − ŷ| (7d)</div>
              <div className="font-bold text-rose-600 dark:text-rose-400">{activeTraj.absError.toFixed(2)} g/L</div>
            </div>
            <div className="rounded-xl bg-black/[0.03] p-2.5 dark:bg-white/[0.04]">
              <div className="text-[10px] text-slate-500">WMSE (~Fig. 7e)</div>
              <div className="font-bold text-teal-700 dark:text-teal-400">~{activeTraj.weightedDistApprox.toFixed(3)}</div>
            </div>
          </div>
          <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            {lang === 'zh'
              ? '审读注：原文把 Fig. 7d 称作 MAE，但柱高逐一等于面板 (c) 单条轨迹的绝对偏差 |30.00 − ŷₜ|（t=5, 2, 0 收敛至 28.65 g/L，偏差 1.35 g/L）。'
              : 'Audit note: Fig. 7d is labeled MAE in the paper, yet every bar matches the single-sample |30.00 − ŷₜ| from panel (c) (converging to 28.65 g/L, error 1.35 g/L).'}
          </p>
        </GlassCard>
      </div>
    </section>
  )
}

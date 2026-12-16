import { useMemo, useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import {
  DFT_AEM_OVERPOTENTIALS,
  DFT_LOM_OVERPOTENTIALS,
  DFT_SYSTEMS,
  TABLE1_CATALYSTS,
  type DftSystemKey,
} from '../data/mno2Data'
import {
  catalystRatios,
  illustrativeSteps,
  overpotentialFromSteps,
  tafelReading,
} from '../engine/mno2Engine'

type Mech = 'AEM' | 'LOM' | 'EXP'
type Phase = 'N' | 'NN'

const AEM_STEP_LABELS = ['* → *OH', '*OH → *O', '*O → *OOH', '*OOH → * + O₂']
const LOM_STEP_LABELS = ['* → *OH', '*OH → *O', '*O → *□ + O₂', '*□ → *H (+[H])', '*H → * + [H]']

function systemColor(phase: Phase, sub: string): string {
  if (sub === 'Co') return '#2563eb'
  if (sub === 'Ni') return '#d97706'
  return phase === 'N' ? '#e11d48' : '#059669'
}

function loadPreset(mech: 'AEM' | 'LOM', system: DftSystemKey): number[] {
  const eta = mech === 'AEM' ? DFT_AEM_OVERPOTENTIALS[system] : DFT_LOM_OVERPOTENTIALS[system]
  return mech === 'AEM' ? illustrativeSteps(eta, 4, 3) : illustrativeSteps(eta, 5, 2)
}

export function VolcanoLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [mech, setMech] = useState<Mech>('AEM')
  const [system, setSystem] = useState<DftSystemKey>('N')
  const [steps, setSteps] = useState<number[]>(() => loadPreset('AEM', 'N'))
  const [catalystId, setCatalystId] = useState('Co0.15')

  const result = useMemo(() => overpotentialFromSteps(steps), [steps])
  const stepLabels = mech === 'LOM' ? LOM_STEP_LABELS : AEM_STEP_LABELS
  const reportedEta =
    mech === 'AEM'
      ? DFT_AEM_OVERPOTENTIALS[system]
      : mech === 'LOM'
        ? DFT_LOM_OVERPOTENTIALS[system]
        : null

  const pickMech = (m: Mech) => {
    setMech(m)
    if (m === 'AEM') setSteps(loadPreset('AEM', system))
    if (m === 'LOM') setSteps(loadPreset('LOM', system))
  }
  const pickSystem = (s: DftSystemKey) => {
    setSystem(s)
    if (mech === 'AEM') setSteps(loadPreset('AEM', s))
    if (mech === 'LOM') setSteps(loadPreset('LOM', s))
  }
  const setStep = (i: number, v: number) => {
    setSteps((prev) => prev.map((s, j) => (j === i ? v : s)))
  }

  const catalyst = TABLE1_CATALYSTS.find((c) => c.id === catalystId) ?? TABLE1_CATALYSTS[0]
  const ratios = catalystRatios(catalyst.etaMv, catalyst.ecsaCm2, catalyst.specificActivity)
  const tafelKey = tafelReading(catalyst.tafelMvPerDec)

  const chartRows: Array<{ label: string; eta: number; color: string }> =
    mech === 'EXP'
      ? TABLE1_CATALYSTS.map((c) => ({
          label: c.label,
          eta: c.etaMv,
          color: c.kind === 'Co' ? '#2563eb' : c.kind === 'Ni' ? '#d97706' : '#e11d48',
        }))
      : DFT_SYSTEMS.map((s) => ({
          label: s.key,
          eta: mech === 'AEM' ? DFT_AEM_OVERPOTENTIALS[s.key] : DFT_LOM_OVERPOTENTIALS[s.key],
          color: systemColor(s.phase, s.substituent),
        }))
  const chartMax = 1000

  return (
    <section id="mno2-volcano" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '交互实验室 1 · 火山图与 CHE 阶梯' : 'Interactive Lab 1 · Volcano & CHE Ladder'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? 'AEM 说取代更差、LOM 说取代更好——实验站在哪边一目了然'
            : 'AEM says doping hurts, LOM says it helps — experiment picks a side at a glance'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '左侧三套柱：四步 AEM 与五步 LOM 的 DFT 理论过电位（§3.1.1 / Fig. 2–3），以及实验 η₁₀（Table 1）。注意 AEM 下 Ni 取代不降反升（N-Ni 933 mV），唯有 LOM 与“降 40–80 mV”同向；右侧阶梯可任意拖动四步（AEM）自由能，η 由最大步实时决定——把某步压到 1.23 eV 以下并不会继续降 η，除非同步抬高其余步，这正是标度律锁死的直观含义。用预设载入原文最大步（其余步均分示意）可逐一对回 Fig. 2 箭头（如 AEM-N 的 2.06 eV）。'
            : 'Three bar sets: DFT overpotentials for 4-step AEM and 5-step LOM (§3.1.1, Figs. 2–3) plus measured η₁₀ (Table 1). Under AEM, Ni substitution raises η (N-Ni 933 mV); only LOM moves with the measured 40–80 mV improvement. On the right, drag the four AEM step energies freely — η is set live by the largest step; pushing one step below 1.23 eV gains nothing unless the others stay low, which is exactly what scaling locks in. Presets load the paper’s maximum step (rest equalised, schematic), reproducing the Fig. 2 arrows one by one (e.g. 2.06 eV for AEM-N).'}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <GlassTabs<Mech>
            aria-label="Mechanism or experiment"
            size="sm"
            value={mech}
            onValueChange={pickMech}
            options={[
              { value: 'AEM', label: zh ? 'DFT · AEM' : 'DFT · AEM' },
              { value: 'LOM', label: zh ? 'DFT · LOM' : 'DFT · LOM' },
              { value: 'EXP', label: zh ? '实验 η₁₀（Table 1）' : 'Experiment η₁₀ (Table 1)' },
            ]}
          />
          {mech !== 'EXP' && (
            <div className="flex flex-wrap gap-1.5">
              {DFT_SYSTEMS.map((s) => (
                <GlassButton
                  key={s.key}
                  size="sm"
                  material={system === s.key ? 'tinted' : 'clear'}
                  className={system === s.key ? 'bg-blue-600 text-white' : undefined}
                  onClick={() => pickSystem(s.key)}
                >
                  {s.key}
                </GlassButton>
              ))}
            </div>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {mech === 'EXP'
                ? zh
                  ? '实验过电位 η₁₀（10 mA/cm²，1 M KOH）'
                  : 'Measured η₁₀ (10 mA/cm², 1 M KOH)'
                : zh
                  ? `DFT 理论过电位（${mech} 机理）`
                  : `DFT theoretical overpotential (${mech})`}
            </h3>
            <svg viewBox="0 0 460 300" className="mt-2 h-auto w-full" role="img" aria-label="Overpotential bars">
              {[0, 250, 500, 750, 1000].map((v) => {
                const y = 262 - (v / chartMax) * 220
                return (
                  <g key={v}>
                    <line x1={38} x2={452} y1={y} y2={y} stroke="currentColor" strokeOpacity={0.12} strokeWidth={0.8} />
                    <text x={33} y={y + 3} textAnchor="end" fontSize={9} fill="currentColor" opacity={0.6}>
                      {v}
                    </text>
                  </g>
                )
              })}
              {mech === 'EXP' && (
                <g>
                  <line x1={38} x2={452} y1={262 - (400 / chartMax) * 220} y2={262 - (400 / chartMax) * 220} stroke="#e11d48" strokeWidth={1} strokeDasharray="4 3" opacity={0.7} />
                  <text x={448} y={262 - (400 / chartMax) * 220 - 4} textAnchor="end" fontSize={9} fill="#e11d48">
                    {zh ? '原样 400 mV' : 'pristine 400 mV'}
                  </text>
                </g>
              )}
              {chartRows.map((r, i) => {
                const slotW = 414 / chartRows.length
                const bw = Math.min(44, slotW * 0.62)
                const x = 38 + i * slotW + (slotW - bw) / 2
                const h = (r.eta / chartMax) * 220
                const y = 262 - h
                const active = mech !== 'EXP' && r.label === system
                return (
                  <g key={r.label}>
                    <rect x={x} y={y} width={bw} height={h} rx={3} fill={r.color} opacity={active ? 1 : 0.55} stroke={active ? 'currentColor' : 'none'} strokeWidth={active ? 1.2 : 0} />
                    <text x={x + bw / 2} y={y - 5} textAnchor="middle" fontSize={10} fontWeight={700} fill="currentColor">
                      {r.eta}
                    </text>
                    <text x={x + bw / 2} y={277} textAnchor="middle" fontSize={mech === 'EXP' ? 8.5 : 10} fill="currentColor" opacity={0.75}>
                      {r.label}
                    </text>
                  </g>
                )
              })}
              <text x={38} y={294} fontSize={9} fill="currentColor" opacity={0.6}>
                {zh ? 'η (mV) · 越低越好' : 'η (mV) · lower is better'}
              </text>
            </svg>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {mech === 'AEM' &&
                (zh
                  ? 'AEM：N 833 → N-Ni 933（更差）、NN 328 → NN-Ni 719（更差）、NN-Co 446（更差）；只有 N-Co 493 同向改善。方向性全面落败。'
                  : 'AEM: N 833 → N-Ni 933 (worse), NN 328 → NN-Ni 719 (worse), NN-Co 446 (worse); only N-Co 493 improves. Directionally defeated across the board.')}
              {mech === 'LOM' &&
                (zh
                  ? 'LOM：NN-Co 298 最低，取代 NN 相三件套 298–345 mV 与实验 η₁₀ 320–350 mV 同区间；纯 N 相 LOM 992 mV 仍最差（空位在紧凑 N 相难形成）。'
                  : 'LOM: NN-Co lowest at 298 mV; substituted NN systems span 298–345 mV, bracketing the measured 320–350 mV; pure N remains worst at 992 mV (vacancies are hard to form in compact N).')}
              {mech === 'EXP' &&
                (zh
                  ? '实验：全部取代样 η₁₀ = 320–350 mV，比原样低 50–80 mV；15% 掺量最优（Ni 330 / Co 320 mV），20% 回落到 350 mV。'
                  : 'Measured: every substituted catalyst lands at η₁₀ = 320–350 mV, 50–80 mV below pristine; 15% is optimal (Ni 330 / Co 320 mV) and 20% slips back to 350 mV.')}
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh
                ? `CHE 阶梯模拟器（${mech === 'EXP' ? 'AEM' : mech}，${stepLabels.length} 步）`
                : `CHE ladder simulator (${mech === 'EXP' ? 'AEM' : mech}, ${stepLabels.length} steps)`}
            </h3>
            <div className="mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="text-xs text-slate-600 dark:text-slate-400">
                {zh ? '当前体系' : 'System'}: <strong className="text-slate-950 dark:text-white">{mech === 'EXP' ? 'N-MnO₂ (AEM preset)' : system}</strong>
                {reportedEta !== null && (
                  <>
                    {' · '}
                    {zh ? '原文 η' : 'paper η'} = <strong className="text-slate-950 dark:text-white">{reportedEta} mV</strong>
                  </>
                )}
              </span>
              <span className="font-mono-tech text-sm font-semibold text-slate-950 dark:text-white">
                η = {Math.round(result.etaMv)} mV
              </span>
              <span className="text-xs text-slate-600 dark:text-slate-400">
                PDS = <strong>{stepLabels[result.pdsIndex]}</strong> ({result.maxStepEv.toFixed(2)} eV)
              </span>
              <span
                className={`text-xs ${
                  Math.abs(result.sumEv - 4.92) > 0.02
                    ? 'font-semibold text-amber-700 dark:text-amber-400'
                    : 'text-emerald-700 dark:text-emerald-400'
                }`}
              >
                ΣΔG = {result.sumEv.toFixed(2)} eV{' '}
                {Math.abs(result.sumEv - 4.92) > 0.02
                  ? zh
                    ? '（偏离 4.92，物理上应守恒）'
                    : '(off 4.92 eV — should sum to 4.92)'
                  : ''}
              </span>
            </div>
            <div className="mt-3 flex flex-col gap-2.5">
              {steps.map((s, i) => (
                <RangeSlider
                  key={`${mech}-${i}`}
                  label={`${stepLabels[i]} · ${s.toFixed(2)} eV`}
                  value={s}
                  onChange={(v) => setStep(i, v)}
                  min={0.1}
                  max={2.6}
                  step={0.01}
                  size="sm"
                  color={i === result.pdsIndex ? '#e11d48' : '#3b82f6'}
                />
              ))}
            </div>
            <MathFormula
              display
              tex={String.raw`\eta = \max\{${steps.map((s) => s.toFixed(2)).join(', ')}\} - 1.23 = ${((result.maxStepEv - 1.23) * 1000).toFixed(0)}\ \mathrm{mV}`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '红色为当前最大步（PDS）。真实催化剂四步总和恒为 4.92 eV；标度律意味着压低一步必抬高另一步，最优情形是四步同为 1.23 eV（η = 0）。LOM 通过绕开 *OOH 把这道“守恒锁”换掉一条支路，所以能同时压低最难步。'
                : 'Red marks the current largest step (PDS). A real catalyst’s steps always sum to 4.92 eV; scaling means pushing one step down forces another up, optimum being four equal 1.23 eV steps (η = 0). LOM sidesteps *OOH, replacing that conservation lock with a side branch, so the hardest step can fall together with the others.'}
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
              {zh ? 'Table 1 催化剂浏览器：' : 'Table 1 catalyst browser:'}
            </span>
            {TABLE1_CATALYSTS.map((c) => (
              <GlassButton
                key={c.id}
                size="sm"
                material={catalystId === c.id ? 'tinted' : 'clear'}
                className={catalystId === c.id ? 'bg-blue-600 text-white' : undefined}
                onClick={() => setCatalystId(c.id)}
              >
                {c.label}
              </GlassButton>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5 text-center sm:grid-cols-5">
            {[
              { v: `${catalyst.etaMv} mV`, l: zh ? 'η₁₀（实验）' : 'η₁₀ (measured)' },
              { v: ratios.etaImprovementMv > 0 ? `−${ratios.etaImprovementMv} mV` : '—', l: zh ? '相对原样降幅' : 'vs pristine' },
              { v: `×${ratios.ecsaRatio.toFixed(2)}`, l: zh ? 'ECSA（1927 cm² 基准）' : 'ECSA (vs 1927 cm²)' },
              { v: `×${ratios.specificActivityRatio.toFixed(2)}`, l: zh ? '本征比活性（3.34 基准）' : 'Specific activity (vs 3.34)' },
              { v: `${catalyst.tafelMvPerDec} mV/dec`, l: zh ? 'Tafel 斜率' : 'Tafel slope' },
            ].map((m) => (
              <div key={m.l} className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-base font-semibold text-slate-950 dark:text-white">{m.v}</div>
                <div className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">{m.l}</div>
              </div>
            ))}
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {zh
              ? `面积涨了 1.2–1.6×、本征活性涨了最高 3.86×（正文舍入为 3.9×，Co₀.₁₅）——面积只是次因。当前样 Tafel 归属：${
                  tafelKey === 'mid_oh_formation'
                    ? '≈120 mV/dec，RDS 前 M–OH 生成步主导（原文口径）'
                    : tafelKey === 'oo_formation'
                      ? '63–96 mV/dec 区间，原文提示 O–O 形成（*OOH）可能成为 RDS'
                      : '不在原文讨论区间内'
                }。注意 PDS（热力学）≠ RDS（动力学）。`
              : `Area grows 1.2–1.6× but intrinsic specific activity grows up to 3.86× (paper: “3.9×”, Co₀.₁₅) — area is secondary. Tafel reading here: ${
                  tafelKey === 'mid_oh_formation'
                    ? '≈120 mV/dec, pre-RDS M–OH formation dominates (paper’s reading)'
                    : tafelKey === 'oo_formation'
                      ? 'in the 63–96 mV/dec band where the paper suggests O–O (*OOH) formation may be the RDS'
                      : 'outside the paper’s discussed bands'
                }. Note PDS (thermodynamic) ≠ RDS (kinetic).`}
          </p>
        </div>
      </GlassCard>
    </section>
  )
}

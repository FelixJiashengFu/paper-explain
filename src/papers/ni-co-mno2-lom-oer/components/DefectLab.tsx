import { useMemo, useState } from 'react'
import { GlassButton, GlassCard } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import { TABLE2_PHASES, TABLE3_FORMATION, TABLE4_AOS } from '../data/mno2Data'
import {
  IONIC_RADII_A,
  effectiveChargeSubstituent,
  formationEnthalpyPreferenceN,
  manganeseAOS,
  vacanciesPerFormulaUnit,
} from '../engine/mno2Engine'

export function DefectLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [catalystId, setCatalystId] = useState('Co0.15')
  const [deltaE, setDeltaE] = useState(5.2)
  const [x, setX] = useState(0.15)

  const row = TABLE4_AOS.find((r) => r.id === catalystId) ?? TABLE4_AOS[0]
  const phase = TABLE2_PHASES.find((p) => p.id === catalystId) ?? TABLE2_PHASES[0]
  const aos = useMemo(() => manganeseAOS(deltaE), [deltaE])
  const pristineAos = TABLE4_AOS[0].aos // paper truncates Eq. (2) to 2 dp: 3.89
  const gaugePct = Math.min(100, Math.max(0, ((4 - aos) / (4 - 3)) * 100))

  const pick = (id: string) => {
    setCatalystId(id)
    const r = TABLE4_AOS.find((v) => v.id === id)
    if (r) setDeltaE(r.deltaE3s)
  }

  const radii: Array<{ label: string; v: number; color: string }> = [
    { label: 'Mn⁴⁺', v: IONIC_RADII_A.Mn4, color: '#e11d48' },
    { label: 'Mn³⁺ (HS)', v: IONIC_RADII_A.Mn3HighSpin, color: '#f59e0b' },
    { label: 'Ni²⁺', v: IONIC_RADII_A.Ni2, color: '#d97706' },
    { label: 'Co²⁺ (HS)', v: IONIC_RADII_A.Co2HighSpin, color: '#2563eb' },
  ]

  return (
    <section id="mno2-defect" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '交互实验室 2 · AOS 与缺陷化学' : 'Interactive Lab 2 · AOS & Defect Chemistry'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '二价取代的“电荷账”：一个空位、一个被还原的 Mn，或两者分摊'
            : 'The charge ledger of divalent substitution: one vacancy, one reduced Mn, or a split'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? 'Ni²⁺/Co²⁺ 坐进 Mn⁴⁺ 的格位，有效电荷 −2，必须有人偿还：要么生成一个氧空位（拿走 O²⁻，+2），要么放出电子把邻近 Mn⁴⁺ 还原成 Mn³⁺（+1/个，两个 Mn 分摊一个取代位），原文证据链是两者并行（XPS 的 Mn 2p 峰整体低结合能移动、O 1s 的 531 eV 组分增强、Mn 3s 劈裂 ΔE₃ₛ 变大）。拖动 ΔE₃ₛ 滑杆用 Eq. (2) 实时复算 AOS；点下方催化剂按钮可回到 Table 4 的实测点。注意作者只让 AOS 读趋势——表面近区半定量，别把 3.07 当成体相精确氧化态。'
            : 'Ni²⁺/Co²⁺ on a Mn⁴⁺ site carries effective charge −2 that someone must repay: either one oxygen vacancy (removing O²⁻, +2) or electrons reducing neighbouring Mn⁴⁺ to Mn³⁺ (+1 each). The paper’s evidence chain runs both in parallel (Mn 2p shifts to lower binding energy, the O 1s 531 eV component grows, Mn 3s splitting ΔE₃ₛ widens). Drag ΔE₃ₛ to recompute AOS via Eq. (2); catalyst buttons snap back to the measured Table 4 points. Remember the authors read AOS as a trend only — a semi-quantitative near-surface value, not a precise bulk oxidation state.'}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-1.5">
          {TABLE4_AOS.map((r) => (
            <GlassButton
              key={r.id}
              size="sm"
              material={catalystId === r.id ? 'tinted' : 'clear'}
              className={catalystId === r.id ? 'bg-blue-600 text-white' : undefined}
              onClick={() => pick(r.id)}
            >
              {r.label}
            </GlassButton>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? 'Eq. (2) 滑杆：ΔE₃ₛ → Mn AOS（Table 4）' : 'Eq. (2) slider: ΔE₃ₛ → Mn AOS (Table 4)'}
            </h3>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-4">
              <span className="font-mono-tech text-2xl font-semibold text-slate-950 dark:text-white">
                AOS = {aos.toFixed(2)}
              </span>
              <span className="text-xs text-slate-600 dark:text-slate-400">
                {zh ? '当前催化剂（Table 4）' : 'Selected (Table 4)'}: {row.label} · ΔE₃ₛ = {row.deltaE3s} eV · AOS = {row.aos.toFixed(2)}
              </span>
              <span className={`text-xs font-semibold ${Math.abs(aos - row.aos) < 0.005 ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}`}>
                {Math.abs(aos - row.aos) < 0.005
                  ? zh
                    ? '✓ 与 Table 4 该行一致'
                    : '✓ matches that Table 4 row'
                  : zh
                    ? '滑杆已偏离实测点'
                    : 'slider off the measured point'}
              </span>
            </div>
            <div className="mt-3">
              <RangeSlider
                label={`ΔE₃ₛ = ${deltaE.toFixed(2)} eV`}
                value={deltaE}
                onChange={setDeltaE}
                min={4.0}
                max={5.6}
                step={0.01}
                size="sm"
                color="#2563eb"
              />
            </div>
            <div className="mt-3">
              <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-400">
                <span>Mn⁴⁺ (t₂g³e_g⁰)</span>
                <span>
                  {zh ? '原样 γ/N-NN MnO₂ AOS ≈ ' : 'pristine γ/N-NN MnO₂ AOS ≈ '}
                  {pristineAos.toFixed(2)}
                </span>
                <span>Mn³⁺ (t₂g³e_g¹)</span>
              </div>
              <div className="relative mt-1 h-3.5 overflow-hidden rounded-full bg-slate-300/50 dark:bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-rose-500 via-amber-500 to-blue-500 transition-[width] duration-150"
                  style={{ width: `${gaugePct}%` }}
                />
              </div>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                {zh
                  ? `相对原样 ΔAOS = ${(aos - pristineAos).toFixed(2)}。Co₀.₁₅ 的 AOS = 3.07 是全表最低、与它最高的本征比活性（×3.86）同行；Ni 系列随掺量单调下降，Co 系列在 15% 触底后回升——与相分数非单调同形。`
                  : `ΔAOS vs pristine = ${(aos - pristineAos).toFixed(2)}. Co₀.₁₅ bottoms out at 3.07 alongside the highest specific activity (×3.86); the Ni series falls monotonically, Co dips at 15% then rebounds — mirroring its non-monotonic phase fractions.`}
              </p>
            </div>
            <MathFormula display tex={String.raw`\mathrm{AOS} = 8.95 - 1.13 \times ${deltaE.toFixed(2)} = ${aos.toFixed(2)}`} />
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? 'Rietveld 相分数（Table 2）：N 相↑稳结构，NN 相↑冲活性' : 'Rietveld phase fractions (Table 2): more N = stability, more NN = activity'}
            </h3>
            <div className="mt-2 flex flex-col gap-1.5">
              {TABLE2_PHASES.map((p) => {
                const active = p.id === catalystId
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => pick(p.id)}
                    className={`rounded-lg px-2 py-1 text-left transition ${active ? 'bg-blue-600/10 ring-1 ring-blue-600/40' : 'hover:bg-black/[0.03] dark:hover:bg-white/[0.05]'}`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-36 shrink-0 text-[11px] font-medium text-slate-800 sm:w-44 dark:text-slate-200">{p.label}</span>
                      <span className="relative h-3.5 flex-1 overflow-hidden rounded-full bg-emerald-600/80" title={`NN ${p.nonNativePct}%`}>
                        <span className="absolute inset-y-0 left-0 bg-rose-500/90" style={{ width: `${p.nativePct}%` }} title={`N ${p.nativePct}%`} />
                      </span>
                      <span className="w-24 shrink-0 text-right font-mono-tech text-[11px] text-slate-700 dark:text-slate-300">
                        N {p.nativePct.toFixed(1)}% · Rwp {p.rwp.toFixed(2)}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? `当前 ${phase.label}：N ${phase.nativePct}% / NN ${phase.nonNativePct}%（Rwp = ${phase.rwp}，两相 MAUD 精修）。Ni 把 N 相从 18.9% 推到 48.4%（@15%）却保不住 NN 活性份额，Co 在 15% 只回到 24.0% 且 NN 仍占 76%——这正是“Co 活性更高、Ni 稳定取向”的结构根源。但 72 h 保持率（Ni 96% / Co 98%）说明单看相分数解释不了稳定性，晶格化学（空位、取代偏好体相）也在起作用。`
                : `Selected ${phase.label}: N ${phase.nativePct}% / NN ${phase.nonNativePct}% (Rwp = ${phase.rwp}, two-phase MAUD fit). Ni pushes N from 18.9% to 48.4% (at 15%) but surrenders NN share; Co returns only to 24.0% at 15% with NN still at 76% — the structural root of “Co more active, Ni more stability-leaning”. Yet 72 h retention (Ni 96% / Co 98%) shows phase fraction alone cannot explain stability; lattice chemistry (vacancies, bulk-preferring substituents) participates too.`}
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-4 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '电荷账本（理想化推导）' : 'Charge ledger (idealised derivation)'}
            </h3>
            <div className="mt-2 flex flex-col gap-1.5 text-sm text-slate-800 dark:text-slate-200">
              <div className="flex justify-between">
                <span>Ni²⁺ / Co²⁺ @ Mn⁴⁺ 位</span>
                <span className="font-mono-tech font-semibold">{effectiveChargeSubstituent(2, 4)} e</span>
              </div>
              <div className="flex justify-between">
                <span>{zh ? '每取代位所需 V_O（+2/个，纯空位代偿）' : 'V_O per substituent (+2 each, vacancy-only)'}</span>
                <span className="font-mono-tech font-semibold">1</span>
              </div>
              <div className="flex justify-between">
                <span>{zh ? '或所需 Mn⁴⁺→Mn³⁺（+1/个）' : 'or Mn⁴⁺→Mn³⁺ (+1 each)'}</span>
                <span className="font-mono-tech font-semibold">2</span>
              </div>
            </div>
            <div className="mt-3">
              <RangeSlider
                label={`${zh ? '取代分数 x' : 'Substituent fraction x'} = ${x.toFixed(2)}`}
                value={x}
                onChange={setX}
                min={0}
                max={0.2}
                step={0.01}
                size="sm"
                color="#d97706"
              />
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? `纯空位代偿上限：${vacanciesPerFormulaUnit(x).toFixed(2)} 个 V_O / 化学式单元（x = ${x.toFixed(2)}）。实物中代偿由空位与 Mn 还原分摊，XPS 只给趋势——此账本是教学上限，不是测得的空位浓度（原文无定量空位计数）。`
                : `Vacancy-only ceiling: ${vacanciesPerFormulaUnit(x).toFixed(2)} V_O per formula unit at x = ${x.toFixed(2)}. In the real material compensation is split between vacancies and Mn reduction, and XPS gives trends only — this ledger is a teaching ceiling, not a measured vacancy concentration (the paper reports none).`}
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-4 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '离子半径（Shannon，引文 37）' : 'Ionic radii (Shannon, ref. 37)'}
            </h3>
            <div className="mt-2 flex flex-col gap-1.5">
              {radii.map((r) => (
                <div key={r.label} className="flex items-center gap-2">
                  <span className="w-24 shrink-0 text-right text-[11px] font-medium text-slate-700 dark:text-slate-300">{r.label}</span>
                  <span className="h-3 flex-1 overflow-hidden rounded-full bg-slate-300/40 dark:bg-white/10">
                    <span className="block h-full rounded-full" style={{ width: `${(r.v / 0.8) * 100}%`, background: r.color }} />
                  </span>
                  <span className="w-14 shrink-0 font-mono-tech text-[11px] text-slate-700 dark:text-slate-300">{r.v.toFixed(3)} Å</span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '取代离子都比 Mn⁴⁺ 大（本想胀晶胞），但代偿空位反向收缩、并扭曲 MnO₆ 八面体：净体积变化小（−0.1…+2.5%）、15% 附近几乎为零——大离子效应与空位效应近乎抵消。DFT 无空位模型因此预测单调收缩，与实测背离正好点名了空位的角色。'
                : 'Every substituent ion is larger than Mn⁴⁺ (would expand the cell), yet compensating vacancies contract it and distort MnO₆ octahedra: net volume change stays small (−0.1…+2.5%), near zero at 15% — size and vacancy effects nearly cancel. Vacancy-free DFT therefore predicts monotonic contraction; the mismatch itself indicts the vacancies.'}
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-4 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '形成焓：取代偏爱 N 相（Table 3）' : 'Formation enthalpies: substitution favours N (Table 3)'}
            </h3>
            <table className="mt-2 w-full text-xs">
              <thead>
                <tr className="text-slate-500 dark:text-slate-400">
                  <th className="py-1 text-left font-medium">{zh ? '体系' : 'System'}</th>
                  <th className="py-1 text-right font-medium">ΔHf(N)</th>
                  <th className="py-1 text-right font-medium">ΔHf(NN)</th>
                  <th className="py-1 text-right font-medium">N−NN</th>
                </tr>
              </thead>
              <tbody className="font-mono-tech text-slate-800 dark:text-slate-200">
                {TABLE3_FORMATION.map((r) => (
                  <tr key={r.id} className="border-t border-black/8 dark:border-white/10">
                    <td className="py-1.5 text-left font-sans font-medium">{r.label}</td>
                    <td className="py-1.5 text-right">{r.dhfN.toFixed(2)}</td>
                    <td className="py-1.5 text-right">{r.dhfNN.toFixed(2)}</td>
                    <td className="py-1.5 text-right font-semibold">
                      {formationEnthalpyPreferenceN(r.dhfN, r.dhfNN).toFixed(2)} eV
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '单位：eV/化学式单元（28 单元归一化口径见 §2）。纯相已偏爱 N −0.15 eV，Ni₀.₂ 扩大到 −0.21 eV、Co₀.₂ 为 −0.16 eV——热力学上取代确实推向 N 相，与 Ni 的实测富集一致；Co 低掺量反向走的非单调行为只能用动力学陷阱假说解释（原文明说待验证）。'
                : 'Units: eV per formula unit (28-unit normalisation, §2). Pure phases already prefer N by −0.15 eV; Ni₀.₂ widens this to −0.21 eV and Co₀.₂ to −0.16 eV — thermodynamics does push toward N, matching Ni’s measured enrichment. Co’s low-loading reversal needs the kinetic-trapping hypothesis (explicitly left unverified by the authors).'}
            </p>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}

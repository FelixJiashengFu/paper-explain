import { useMemo, useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import type { Lang } from '@/data/paperTypes'
import {
  TABLE2_MD_WINDOW_B,
  TABLE3_MD_WINDOWS,
  TABLE4_ABLATIONS,
} from '../data/uniMacro2Data'
import {
  computeEinsteinDiffusion,
  computeLorentzLorenz,
  computeNematicOrderFromVectors,
  computeNeumannDielectric,
  verifyHeadlinePaperNumbers,
} from '../engine/uniMacro2Engine'

export function MdBenchmarkPhysicsSection({
  lang,
  isDark,
}: {
  lang: Lang
  isDark: boolean
}) {
  const [tableTab, setTableTab] = useState<'windowB' | 'windows' | 'ablation'>('windowB')
  const [physTab, setPhysTab] = useState<'ri' | 'eps' | 'diff' | 'nematic'>('ri')

  // Interactive MD Physics formula sliders (illustrative demo inputs clearly labeled)
  const [rhoScaled, setRhoScaled] = useState<number>(105) // 1.05 g/cm3
  const [molarMass, setMolarMass] = useState<number>(104) // g/mol (e.g., polystyrene repeat 104.15)
  const [alphaScaled, setAlphaScaled] = useState<number>(130) // 13.0 Å^3

  const [dipoleVar, setDipoleVar] = useState<number>(1200) // Debye^2 (realistic polymer box)
  const [tempK, setTempK] = useState<'300' | '600'>('300')
  const [volNm3, setVolNm3] = useState<number>(80) // nm^3

  const [msdSlopeExp, setMsdSlopeExp] = useState<number>(20) // 10^(-x/10) Å^2/ps => 10^-2.0 = 0.01

  const [tiltMaxDeg, setTiltMaxDeg] = useState<number>(28) // chain director cone angle 0..90 deg

  const headline = useMemo(() => verifyHeadlinePaperNumbers(), [])
  const llRes = useMemo(
    () => computeLorentzLorenz(rhoScaled / 100, molarMass, alphaScaled / 10),
    [rhoScaled, molarMass, alphaScaled],
  )
  const epsRes = useMemo(
    () => computeNeumannDielectric(dipoleVar, Number(tempK), volNm3),
    [dipoleVar, tempK, volNm3],
  )
  const msdSlope = Math.pow(10, -msdSlopeExp / 10)
  const diffRes = useMemo(() => computeEinsteinDiffusion(msdSlope), [msdSlope])

  // Construct 24 balanced 3D chain directors sampled uniformly on a spherical cap [0, tiltMaxDeg]
  const nematicRes = useMemo(() => {
    const radMax = (tiltMaxDeg * Math.PI) / 180
    const cosMin = Math.cos(radMax)
    const directors: [number, number, number][] = []
    const N = 24
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < N; i += 1) {
      const cosT = 1 - ((i + 0.5) / N) * (1 - cosMin)
      const sinT = Math.sqrt(Math.max(0, 1 - cosT * cosT))
      const phi = i * golden
      directors.push([sinT * Math.cos(phi), sinT * Math.sin(phi), cosT])
    }
    return computeNematicOrderFromVectors(directors)
  }, [tiltMaxDeg])

  return (
    <section id="um2-md-bench" className="flex scroll-mt-24 flex-col gap-6">
      {/* Card 1: MD Benchmark Tables 2, 3, and Ablation Table 4 */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              {lang === 'zh'
                ? '新建全原子 MD 基准与消融 · Tables 2, 3 & 4'
                : 'New All-Atom MD Benchmark & Ablations · Tables 2, 3 & 4'}
            </span>
            <h2 className="mt-1 font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {lang === 'zh'
                ? '1,640 条多拓扑全原子 MD 记录、三窗口稳定性和等深消融'
                : '1,640 Multi-Topology All-Atom MD Records, Window Stability & Depth-Matched Ablations'}
            </h2>
          </div>
          <GlassTabs
            aria-label="MD benchmark table selector"
            size="sm"
            value={tableTab}
            onValueChange={setTableTab}
            options={[
              { value: 'windowB', label: lang === 'zh' ? 'Table 2 窗口 B 7 性质' : 'Table 2 Window B' },
              { value: 'windows', label: lang === 'zh' ? 'Table 3 三窗口 NMSE' : 'Table 3 A/B/C' },
              { value: 'ablation', label: lang === 'zh' ? 'Table 4 消融对照' : 'Table 4 Ablations' },
            ]}
          />
        </div>

        {/* Construction Summary Strip (Figure 3 + Methods Page 14) */}
        <div className="mb-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="font-mono-tech text-sm font-bold text-slate-950 dark:text-white">
              1,640 / 1,524
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400">
              {lang === 'zh' ? '总记录数 / 按结构-温度分组' : 'Records / Struct-Temp Groups'}
            </div>
          </div>
          <div className="rounded-xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="font-mono-tech text-sm font-bold text-slate-950 dark:text-white">
              300 K NPT · 600 K NVT
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400">
              {lang === 'zh' ? 'OPLS-AA + BOSS CM1A-LBCC' : 'OPLS-AA + BOSS CM1A-LBCC'}
            </div>
          </div>
          <div className="rounded-xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="font-mono-tech text-sm font-bold text-teal-700 dark:text-teal-300">
              −11.3% ~ −15.1%
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400">
              {lang === 'zh' ? '三窗口 NMSE 相对 SA-GCN 降幅' : 'NMSE drop vs SA-GCN (A/B/C)'}
            </div>
          </div>
          <div className="rounded-xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="font-mono-tech text-sm font-bold text-blue-700 dark:text-blue-300">
              −30.6% ~ −33.5%
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400">
              {lang === 'zh' ? '相对协议捷径基线 Extra Trees' : 'vs Extra Trees protocol-shortcut'}
            </div>
          </div>
        </div>

        {/* Multi-Temperature NMSE Equation */}
        <div className="mb-5 rounded-2xl border border-black/8 bg-white/55 px-4 py-3 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
            <span>
              {lang === 'zh'
                ? '跨性质跨温度归一化均方误差（Page 12，P = 7 性质，T = 2 温度）'
                : 'Multi-Property, Multi-Temperature NMSE (Page 12, P = 7 properties, T = 2 temperatures)'}
            </span>
            <span className="font-mono-tech">
              300 K: A=(5,7.5], B=(7.5,10] ns · 600 K: A=(1,2], B=(2,3] ns · C=A∪B
            </span>
          </div>
          <MathFormula
            display
            tex="\mathrm{NMSE} = \frac{1}{PT} \sum_{t=1}^{T} \sum_{p=1}^{P} \frac{\sum_{i=1}^{N_t} (y_{itp} - \hat{y}_{itp})^2}{N_t\,\sigma_{tp,\mathrm{train}}^2}"
          />
        </div>

        {/* Tables */}
        {tableTab === 'windowB' && (
          <div className="overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
            <table className="w-full min-w-[780px] text-left text-xs">
              <thead className="bg-black/[0.04] font-mono-tech text-[10.5px] text-slate-600 uppercase dark:bg-white/[0.05] dark:text-slate-300">
                <tr>
                  <th className="px-3 py-2.5">{lang === 'zh' ? '模型' : 'Model'}</th>
                  <th className="px-2.5 py-2.5">Density (g/cm³)</th>
                  <th className="px-2.5 py-2.5">Rg (Å)</th>
                  <th className="px-2.5 py-2.5">log₁₀D</th>
                  <th className="px-2.5 py-2.5">S(q) peak</th>
                  <th className="px-2.5 py-2.5">N. order</th>
                  <th className="px-2.5 py-2.5">EPS</th>
                  <th className="px-2.5 py-2.5">RI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/6 font-mono-tech dark:divide-white/8">
                {TABLE2_MD_WINDOW_B.map((row) => (
                  <tr
                    key={row.model}
                    className={
                      row.highlight
                        ? 'bg-teal-500/12 font-bold text-slate-950 dark:bg-teal-400/15 dark:text-white'
                        : 'text-slate-700 dark:text-slate-300'
                    }
                  >
                    <td className="px-3 py-2.5 font-sans font-semibold">{row.model}</td>
                    <td className="px-2.5 py-2.5">{row.density}</td>
                    <td className="px-2.5 py-2.5">{row.rg}</td>
                    <td className="px-2.5 py-2.5">{row.log10D}</td>
                    <td className="px-2.5 py-2.5">{row.sqPeak}</td>
                    <td className="px-2.5 py-2.5">{row.nOrder}</td>
                    <td className="px-2.5 py-2.5">{row.eps}</td>
                    <td className="px-2.5 py-2.5">{row.ri}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tableTab === 'windows' && (
          <div className="space-y-3">
            <div className="overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
              <table className="w-full min-w-[600px] text-left text-xs">
                <thead className="bg-black/[0.04] font-mono-tech text-[10.5px] text-slate-600 uppercase dark:bg-white/[0.05] dark:text-slate-300">
                  <tr>
                    <th className="px-3.5 py-2.5">{lang === 'zh' ? '模型' : 'Model'}</th>
                    <th className="px-3 py-2.5">Window A NMSE ↓</th>
                    <th className="px-3 py-2.5">Window B NMSE ↓</th>
                    <th className="px-3 py-2.5">Window C NMSE ↓</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/6 font-mono-tech dark:divide-white/8">
                  {TABLE3_MD_WINDOWS.map((row) => (
                    <tr
                      key={row.model}
                      className={
                        row.highlight
                          ? 'bg-teal-500/12 font-bold text-slate-950 dark:bg-teal-400/15 dark:text-white'
                          : 'text-slate-700 dark:text-slate-300'
                      }
                    >
                      <td className="px-3.5 py-2.5 font-sans font-semibold">{row.model}</td>
                      <td className="px-3 py-2.5">
                        {row.winA.toFixed(4)}±{row.winASd.toFixed(4)}
                      </td>
                      <td className="px-3 py-2.5">
                        {row.winB.toFixed(4)}±{row.winBSd.toFixed(4)}
                      </td>
                      <td className="px-3 py-2.5">
                        {row.winC.toFixed(4)}±{row.winCSd.toFixed(4)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {lang === 'zh'
                ? `实时复算相对最强外部基线 SA-GCN 的 NMSE 降幅：窗口 A ${headline.mdVsSagcnPct[0].toFixed(2)}%、窗口 B ${headline.mdVsSagcnPct[1].toFixed(2)}%、窗口 C ${headline.mdVsSagcnPct[2].toFixed(2)}%（与原文 11.3–15.1% 完全一致），且在所有窗口中保持全部 7 项（窗口 B）或 6/7 项（窗口 A、C）最低 RMSE。`
                : `Live recomputed NMSE reduction vs SA-GCN: Window A ${headline.mdVsSagcnPct[0].toFixed(2)}%, Window B ${headline.mdVsSagcnPct[1].toFixed(2)}%, Window C ${headline.mdVsSagcnPct[2].toFixed(2)}% (matching the manuscript’s 11.3–15.1% range).`}
            </p>
          </div>
        )}

        {tableTab === 'ablation' && (
          <div className="space-y-4">
            <div className="overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
              <table className="w-full min-w-[780px] text-left text-xs">
                <thead className="bg-black/[0.04] font-mono-tech text-[10.5px] text-slate-600 uppercase dark:bg-white/[0.05] dark:text-slate-300">
                  <tr>
                    <th className="px-3 py-2.5">{lang === 'zh' ? '消融变体' : 'Variant'}</th>
                    <th className="px-2.5 py-2.5">VIPEA EA (meV)</th>
                    <th className="px-2.5 py-2.5">VIPEA IP (meV)</th>
                    <th className="px-2.5 py-2.5">MD Win A</th>
                    <th className="px-2.5 py-2.5">MD Win B</th>
                    <th className="px-2.5 py-2.5">MD Win C</th>
                    <th className="px-3 py-2.5">{lang === 'zh' ? '设计含义' : 'Design Role'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/6 font-mono-tech dark:divide-white/8">
                  {TABLE4_ABLATIONS.map((row) => (
                    <tr
                      key={row.model}
                      className={
                        row.highlight
                          ? 'bg-teal-500/12 font-bold text-slate-950 dark:bg-teal-400/15 dark:text-white'
                          : 'text-slate-700 dark:text-slate-300'
                      }
                    >
                      <td className="px-3 py-2.5 font-sans font-semibold">{row.model}</td>
                      <td className="px-2.5 py-2.5">
                        {row.ea.toFixed(2)}±{row.eaSd.toFixed(2)}
                      </td>
                      <td
                        className={`px-2.5 py-2.5 ${
                          row.model === 'Two-hop attention'
                            ? 'font-bold text-blue-700 dark:text-blue-300'
                            : row.ipSd > 100
                              ? 'text-rose-700 dark:text-rose-400'
                              : ''
                        }`}
                      >
                        {row.ip.toFixed(2)}±{row.ipSd.toFixed(2)}
                      </td>
                      <td className="px-2.5 py-2.5">
                        {row.mdA.toFixed(4)}±{row.mdASd.toFixed(4)}
                      </td>
                      <td className="px-2.5 py-2.5">
                        {row.mdB.toFixed(4)}±{row.mdBSd.toFixed(4)}
                      </td>
                      <td className="px-2.5 py-2.5">
                        {row.mdC.toFixed(4)}±{row.mdCSd.toFixed(4)}
                      </td>
                      <td className="px-3 py-2.5 font-sans text-[11px]">{row.role[lang]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-teal-500/25 bg-teal-500/8 p-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                <strong className="text-teal-800 dark:text-teal-300">
                  {lang === 'zh' ? '1. 等深 4L 控制验证跨尺度增益：' : '1. Depth-Matched 4L Control:'}
                </strong>{' '}
                {lang === 'zh'
                  ? '保持总深度同为 4 层 Transformer 时，2+2 跨尺度拆分（50.91 meV）远胜 4L 纯原子（87.04）与 4L 纯链（84.35），且在 MD 三窗口较二者分别降 NMSE 16.9–20.2% 与 3.6–5.2%。'
                  : 'At fixed depth = 4 layers, splitting 2+2 (50.91 meV) decisively beats 4L atom-only (87.04) and 4L chain-only (84.35), cutting MD NMSE by 16.9–20.2% and 3.6–5.2%.'}
              </div>
              <div className="rounded-xl border border-rose-500/25 bg-rose-500/8 p-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                <strong className="text-rose-800 dark:text-rose-300">
                  {lang === 'zh' ? '2. Stage-2 Only 的 IP 方差坍塌：' : '2. Stage-2 Only IP SD Collapse:'}
                </strong>{' '}
                {lang === 'zh'
                  ? '缺少原子编码时，留一 A 折中的未见单体只能回退为训练均值嵌入，导致 IP 折间标准差飙升至 ±105.66 / ±106.98 meV；换用固定 Morgan 指纹（FP）可压至 ±35.97，但仍不及端到端 Stage-1 (±24.97)。'
                  : 'Without Stage-1, unseen leave-A-out monomers fall back to the mean embedding, blowing IP SD up to ±105.7–107.0 meV; fixed Morgan FP helps (±35.97) but still trails learned Stage-1 (±24.97).'}
              </div>
              <div className="rounded-xl border border-blue-500/25 bg-blue-500/8 p-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                <strong className="text-blue-800 dark:text-blue-300">
                  {lang === 'zh' ? '3. 全局 vs 两跳的 EA/IP 非对称性：' : '3. Global vs Two-Hop Asymmetry:'}
                </strong>{' '}
                {lang === 'zh'
                  ? '两跳截断在 MD 三窗口均使 NMSE 恶化约 5.4%（5.37–5.44%）；在 VIPEA 上却呈现非对称：IP 单项微优 0.08 meV (47.68 vs 47.76)，而 EA 恶化高达 11.16 meV (65.23 vs 54.07)。'
                  : 'Two-hop raises MD NMSE by ~5.4% across all windows; on VIPEA it surprisingly edges IP by 0.08 meV (47.68 vs 47.76) while losing 11.16 meV on EA (65.23 vs 54.07).'}
              </div>
            </div>
          </div>
        )}
      </GlassCard>

      {/* Card 2: Interactive Lab 3 — All-Atom MD Property Physics Equations Verifier (Pages 14–15) */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
              {lang === 'zh'
                ? '交互实验室 3 · 全原子 MD 物理量实时求解器（Pages 14–15）'
                : 'Interactive Lab 3 · All-Atom MD Physics Equations Verifier (Pages 14–15)'}
            </span>
            <h3 className="mt-1 font-editorial text-xl text-slate-950 sm:text-2xl dark:text-white">
              {lang === 'zh'
                ? '从 LAMMPS 轨迹到七大高分子性质：实时公式验证台'
                : 'From LAMMPS Trajectories to Seven Polymer Properties: Live Formula Workbench'}
            </h3>
          </div>
          <GlassTabs
            aria-label="MD physics equation tab"
            size="sm"
            value={physTab}
            onValueChange={setPhysTab}
            options={[
              { value: 'ri', label: lang === 'zh' ? 'Lorentz–Lorenz 折射率' : 'Refractive Index n' },
              { value: 'eps', label: lang === 'zh' ? 'Neumann 介电常数' : 'Dielectric ε_r' },
              { value: 'diff', label: lang === 'zh' ? 'Einstein 扩散系数' : 'Diffusion log₁₀D' },
              { value: 'nematic', label: lang === 'zh' ? '向列序张量 Q/S' : 'Nematic Order S' },
            ]}
          />
        </div>

        <p className="mb-4 text-xs text-slate-600 dark:text-slate-400">
          {lang === 'zh'
            ? '注：下列交互器严格实现论文 Methods 第 14–15 页的全部解析物理公式；滑动条默认值为典型高分子教学示范输入（非单条特定 MD 记录），方便直观检验各物理量标度关系与量纲换算。'
            : 'Note: Solvers below implement the exact analytical equations on Methods pp. 14–15 using illustrative polymer slider ranges (not a single MD dataset row) to explore scaling & unit conversions.'}
        </p>

        {physTab === 'ri' && (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="space-y-3 rounded-2xl border border-black/8 bg-white/60 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.03]">
              <MathFormula
                display
                tex="\frac{n^2 - 1}{n^2 + 2} = \frac{4\pi}{3}\frac{N_A \rho}{M}\alpha \times 10^{-24} \equiv L \;\Longrightarrow\; n = \sqrt{\frac{1 + 2L}{1 - L}}"
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <div className="flex justify-between text-xs">
                    <span>ρ (g/cm³)</span>
                    <span className="font-mono-tech font-semibold">{(rhoScaled / 100).toFixed(2)}</span>
                  </div>
                  <RangeSlider
                    label=""
                    showValue={false}
                    min={70}
                    max={160}
                    step={1}
                    value={rhoScaled}
                    onChange={setRhoScaled}
                    size="sm"
                    color="#0f766e"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs">
                    <span>M (g/mol)</span>
                    <span className="font-mono-tech font-semibold">{molarMass}</span>
                  </div>
                  <RangeSlider
                    label=""
                    showValue={false}
                    min={28}
                    max={260}
                    step={2}
                    value={molarMass}
                    onChange={setMolarMass}
                    size="sm"
                    color="#2563eb"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs">
                    <span>α (Å³ · PBE0)</span>
                    <span className="font-mono-tech font-semibold">{(alphaScaled / 10).toFixed(1)}</span>
                  </div>
                  <RangeSlider
                    label=""
                    showValue={false}
                    min={25}
                    max={300}
                    step={5}
                    value={alphaScaled}
                    onChange={setAlphaScaled}
                    size="sm"
                    color="#7c3aed"
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-3 rounded-2xl border border-black/8 bg-white/60 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="font-mono-tech text-3xl font-bold text-teal-700 dark:text-teal-300">
                n = {Number.isFinite(llRes.refractiveIndex) ? llRes.refractiveIndex.toFixed(4) : 'L ≥ 1 (Unphysical)'}
              </div>
              <div className="font-mono-tech text-xs text-slate-600 dark:text-slate-400">
                L = {llRes.lorentzFactor.toFixed(4)} · (1 Å³ = 10⁻²⁴ cm³)
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {lang === 'zh'
                  ? '论文用 PySCF 在 PBE0/def2-SVP 有限场 DFT 下计算 H 封端节点极化率 α 并扣除封端氢贡献，再与 MD 密度 ρ 联立求得 RI；Uni-Macro2 在窗口 B 上将 RI 预测误差压至仅 0.0068±0.0007。'
                  : 'Node polarizabilities α are computed at finite-field PBE0/def2-SVP in PySCF (H-cap corrected) and combined with MD density ρ; Uni-Macro2 predicts RI to 0.0068±0.0007 RMSE in Window B.'}
              </p>
            </div>
          </div>
        )}

        {physTab === 'eps' && (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="space-y-3 rounded-2xl border border-black/8 bg-white/60 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.03]">
              <MathFormula
                display
                tex="\varepsilon_r = 1 + \frac{\langle \|\mathbf{M} - \langle \mathbf{M}\rangle_t\|^2 \rangle_t}{3 \varepsilon_0 k_B \langle T\rangle_t \langle V\rangle_t}"
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <div className="flex justify-between text-xs">
                    <span>⟨‖ΔM‖²⟩ (D²)</span>
                    <span className="font-mono-tech font-semibold">{dipoleVar}</span>
                  </div>
                  <RangeSlider
                    label=""
                    showValue={false}
                    min={0}
                    max={4000}
                    step={50}
                    value={dipoleVar}
                    onChange={setDipoleVar}
                    size="sm"
                    color="#0f766e"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs">
                    <span>⟨V⟩ (nm³)</span>
                    <span className="font-mono-tech font-semibold">{volNm3}</span>
                  </div>
                  <RangeSlider
                    label=""
                    showValue={false}
                    min={20}
                    max={250}
                    step={5}
                    value={volNm3}
                    onChange={setVolNm3}
                    size="sm"
                    color="#2563eb"
                  />
                </div>
                <div className="flex flex-col justify-center gap-1">
                  <span className="text-xs text-slate-600 dark:text-slate-400">
                    {lang === 'zh' ? '模拟温区 ⟨T⟩' : 'Regime ⟨T⟩'}
                  </span>
                  <GlassTabs
                    aria-label="Temperature regime"
                    size="sm"
                    value={tempK}
                    onValueChange={setTempK}
                    options={[
                      { value: '300', label: '300 K' },
                      { value: '600', label: '600 K' },
                    ]}
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-3 rounded-2xl border border-black/8 bg-white/60 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="font-mono-tech text-3xl font-bold text-blue-700 dark:text-blue-300">
                ε_r = {epsRes.toFixed(3)}
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {lang === 'zh'
                  ? '采用 Neumann 总偶极矩涨落公式（展开坐标相对体系质心），分母中的 3ε₀k_B⟨T⟩⟨V⟩ 表明相同偶极涨落在 600 K 下对应的静介电增量仅为 300 K 的一半。'
                  : 'Using Neumann’s total cell dipole fluctuation formula (unwrapped coordinates relative to COM), doubling temperature from 300 K to 600 K halves the dielectric susceptibility Δε_r at fixed fluctuation variance.'}
              </p>
            </div>
          </div>
        )}

        {physTab === 'diff' && (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="space-y-3 rounded-2xl border border-black/8 bg-white/60 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.03]">
              <MathFormula
                display
                tex="\mathrm{MSD}(\tau) = \langle \|\Delta \mathbf{R}_c(t, \tau)\|^2 \rangle_{c,t}, \qquad D = \frac{1}{6}\frac{\mathrm{d}\,\mathrm{MSD}(\tau)}{\mathrm{d}\tau}\;\;(\tau \in [100, 500]\;\mathrm{ps})"
              />
              <div>
                <div className="flex justify-between text-xs">
                  <span>{lang === 'zh' ? 'MSD 线性斜率 d(MSD)/dτ (Å²/ps)' : 'MSD Slope d(MSD)/dτ (Å²/ps)'}</span>
                  <span className="font-mono-tech font-semibold">{msdSlope.toExponential(2)} Å²/ps</span>
                </div>
                <RangeSlider
                  label=""
                  showValue={false}
                  min={5}
                  max={50}
                  step={1}
                  value={msdSlopeExp}
                  onChange={setMsdSlopeExp}
                  size="sm"
                  color="#0f766e"
                />
                <div className="flex justify-between font-mono-tech text-[10px] text-slate-500">
                  <span>{lang === 'zh' ? '快扩散 (600 K 熔体)' : 'Fast (600 K melt)'}</span>
                  <span>{lang === 'zh' ? '慢扩散 (300 K 玻璃态)' : 'Slow (300 K glassy)'}</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-2 rounded-2xl border border-black/8 bg-white/60 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="font-mono-tech text-2xl font-bold text-teal-700 dark:text-teal-300">
                log₁₀ D = {diffRes.log10D.toFixed(3)}
              </div>
              <div className="font-mono-tech text-xs text-slate-700 dark:text-slate-300">
                D = {diffRes.diffusionM2PerS.toExponential(3)} m² s⁻¹
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {lang === 'zh'
                  ? '先扣除体系质心漂移，在 100–500 ps 延迟区间带自由截距做线性拟合；因 D 跨越多数量级，统一以 log₁₀D 建模，Uni-Macro2 将窗口 B 误差降至 0.2053±0.0150。'
                  : 'After subtracting system COM drift, MSD is linearly fitted with a free intercept over 100–500 ps and modeled as log₁₀D (m² s⁻¹); Uni-Macro2 achieves 0.2053±0.0150 RMSE in Window B.'}
              </p>
            </div>
          </div>
        )}

        {physTab === 'nematic' && (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="space-y-3 rounded-2xl border border-black/8 bg-white/60 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.03]">
              <MathFormula
                display
                tex="Q(t) = \frac{3}{2N}\sum_{c=1}^{N} \mathbf{u}_c \mathbf{u}_c^T - \frac{I}{2}, \qquad S = \langle \lambda_{\max}(Q(t)) \rangle_t"
              />
              <div>
                <div className="flex justify-between text-xs">
                  <span>{lang === 'zh' ? '24 条链主轴取向锥半角 θ_max' : '24-Chain Director Cone Half-Angle θ_max'}</span>
                  <span className="font-mono-tech font-semibold">{tiltMaxDeg}°</span>
                </div>
                <RangeSlider
                  label=""
                  showValue={false}
                  min={0}
                  max={90}
                  step={1}
                  value={tiltMaxDeg}
                  onChange={setTiltMaxDeg}
                  size="sm"
                  color="#ea580c"
                />
                <div className="flex justify-between font-mono-tech text-[10px] text-slate-500">
                  <span>0° ({lang === 'zh' ? '完全平行取向 S=1' : 'Perfect nematic S=1'})</span>
                  <span>90° ({lang === 'zh' ? '各向同性无序 S≈0' : 'Isotropic melt S≈0'})</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-2 rounded-2xl border border-black/8 bg-white/60 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="font-mono-tech text-3xl font-bold text-orange-700 dark:text-orange-300">
                S = {nematicRes.orderParameterS.toFixed(4)}
              </div>
              <div className="font-mono-tech text-[11px] text-slate-600 dark:text-slate-400">
                tr(Q) = {nematicRes.traceQ.toFixed(6)} · diag(Q) = [
                {nematicRes.qMatrix[0][0].toFixed(2)}, {nematicRes.qMatrix[1][1].toFixed(2)},{' '}
                {nematicRes.qMatrix[2][2].toFixed(2)}]
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {lang === 'zh'
                  ? '每条链的主取向向量 u_c 取自其质心回转张量 G_c 的最大特征向量；无迹对称矩阵 Q 的最大特征值 S ∈ [0, 1] 度量体系液晶取向有序度。'
                  : 'Each chain director u_c is the principal eigenvector of its gyration tensor G_c; the largest eigenvalue S ∈ [0, 1] of traceless symmetric Q measures orientational order.'}
              </p>
            </div>
          </div>
        )}

        {/* Compact Reference for the Remaining 3 MD Formulas (Density, Rg, S(q)) */}
        <div className="mt-4 grid grid-cols-1 gap-3 border-t border-black/8 pt-4 md:grid-cols-3 dark:border-white/10">
          <div className="rounded-xl bg-black/[0.03] p-3 dark:bg-white/[0.04]">
            <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
              {lang === 'zh' ? '质量密度 ρ' : 'Mass Density ρ'}
            </div>
            <MathFormula tex="\rho = \left\langle \frac{M}{V(t)} \right\rangle_t" className="mt-1 text-xs" />
          </div>
          <div className="rounded-xl bg-black/[0.03] p-3 dark:bg-white/[0.04]">
            <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
              {lang === 'zh' ? '质量加权回转半径 R_g' : 'Radius of Gyration R_g'}
            </div>
            <MathFormula
              tex="G_c = \frac{\sum_{i\in c} m_i \Delta\mathbf{r}_i \Delta\mathbf{r}_i^T}{\sum_{i\in c} m_i},\; R_g = \langle \sqrt{\operatorname{tr}(G_c)}\rangle_{c,t}"
              className="mt-1 text-[11px]"
            />
          </div>
          <div className="rounded-xl bg-black/[0.03] p-3 dark:bg-white/[0.04]">
            <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
              {lang === 'zh' ? '静态结构因子峰 S(q) (q ≥ 0.6 Å⁻¹)' : 'Static Structure Factor S(q) (q ≥ 0.6 Å⁻¹)'}
            </div>
            <MathFormula
              tex="S(q) = \left\langle \frac{1}{N}\left\|\sum_{j=1}^N e^{i\mathbf{q}\cdot\mathbf{r}_j(t)}\right\|^2 \right\rangle_{t,\mathrm{dir}}"
              className="mt-1 text-[11px]"
            />
          </div>
        </div>
      </GlassCard>
    </section>
  )
}

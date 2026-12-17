import { useMemo, useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import { FUNCTIONAL_LADDER_DATA, UNIT_CONVERSIONS } from '../data/dftData'
import {
  analyzeArgonTable1,
  evaluateCoordinateScaling,
  evaluateHegPoint,
  evaluateOneElectronSie,
  evaluateSpinScaling,
  type EnergyUnit,
} from '../engine/dftEngine'

type LadderId = 'local' | 'semilocal' | 'nonlocal'
type ConstraintTabId = 'scaling' | 'sie' | 'spin'

export function FunctionalsLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [ladderTab, setLadderTab] = useState<LadderId>('local')
  const [constraintTab, setConstraintTab] = useState<ConstraintTabId>('scaling')
  const [lambda, setLambda] = useState<number>(2.0)
  const [rs, setRs] = useState<number>(2.0)
  const [sieZeta, setSieZeta] = useState<number>(1.0)
  const [spinXi, setSpinXi] = useState<number>(0.5)
  const [argonUnit, setArgonUnit] = useState<EnergyUnit>('a.u.')

  const activeLadder = FUNCTIONAL_LADDER_DATA.find((item) => item.id === ladderTab) ?? FUNCTIONAL_LADDER_DATA[0]
  const scaling = useMemo(() => evaluateCoordinateScaling(lambda, 1.0, 2), [lambda])
  const heg = useMemo(() => evaluateHegPoint(rs, 0), [rs])
  const sie = useMemo(() => evaluateOneElectronSie(sieZeta), [sieZeta])
  const spin = useMemo(() => evaluateSpinScaling(spinXi), [spinXi])
  const argonAnalysis = useMemo(() => analyzeArgonTable1(argonUnit), [argonUnit])

  // Spin scaling curve SVG points
  const spinW = 420
  const spinH = 160
  const sPad = { l: 44, r: 16, t: 16, b: 28 }
  const sInnerW = spinW - sPad.l - sPad.r
  const sInnerH = spinH - sPad.t - sPad.b
  const spinToX = (xi: number) => sPad.l + ((xi + 1) / 2) * sInnerW
  const gMax = Math.pow(2, 1 / 3)
  const spinToY = (g: number) => sPad.t + sInnerH - ((g - 0.98) / (gMax * 1.04 - 0.98)) * sInnerH
  const spinCurvePath = useMemo(() => {
    const pts: string[] = []
    for (let i = 0; i <= 40; i += 1) {
      const xi = -1 + (2 * i) / 40
      const res = evaluateSpinScaling(xi)
      pts.push(`${i === 0 ? 'M' : 'L'} ${spinToX(xi).toFixed(1)} ${spinToY(res.exchangeFactor).toFixed(1)}`)
    }
    return pts.join(' ')
  }, [])

  // Argon deviation bar chart scaling (omit Thomas-Fermi full overshoot via capped bar visual)
  const barMaxAbsHa = 3.5

  return (
    <section id="dft-functionals" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '第 4.1.3 & 5 章 · 交互实验室 2：泛函阶梯、精确约束与 Ar (Z=18) 核验' : 'Sections 4.1.3 & 5 · Interactive Lab 2: Functionals & Argon Table 1'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '从均匀电子液到非局域轨道泛函：近似怎样借助精确约束步步逼近真实能量？'
            : 'From Uniform Electron Liquid to Nonlocal Orbital Functionals & Exact Constraints'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '实际材料既“非均匀”（受原子核周期或局域势约束）又“相互作用”（电子间库仑关联）。Capelle 在 p. 45 精辟总结：实用 DFT 借由 LDA 将这个难题拆成两个可解问题——先解均匀相互作用电子液得 e_xc^hom(n)，再解非均匀无相互作用 KS 方程得密度 n(r)，用 v_xc^LDA(r) = ∂e_xc^hom/∂n 连接两者。'
            : 'Real materials are simultaneously inhomogeneous and interacting. Practical DFT splits this into solving a homogeneous interacting liquid (yielding e_xc^hom) and an inhomogeneous noninteracting KS system (yielding n(r)), bridged by v_xc^LDA(r) = ∂e_xc^hom/∂n (p. 45).'}
        </p>

        {/* Functional Ladder Tabs */}
        <div className="mt-5 rounded-2xl border border-black/8 bg-white/55 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '第五章泛函近似阶梯（Local → Semilocal → Nonlocal / Orbital）' : 'Section 5 Approximation Ladder'}
            </h3>
            <GlassTabs<LadderId>
              aria-label="Functional approximation family"
              size="sm"
              value={ladderTab}
              onValueChange={setLadderTab}
              options={FUNCTIONAL_LADDER_DATA.map((item) => ({
                value: item.id,
                label: item.tabLabel[lang],
              }))}
            />
          </div>

          <div className="mt-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-base font-semibold text-slate-950 dark:text-white">
                {activeLadder.title[lang]}
              </h4>
              <span className="font-mono-tech text-xs font-semibold text-blue-700 dark:text-blue-400">
                {activeLadder.eqRefs}
              </span>
            </div>
            <MathFormula display tex={activeLadder.tex} />
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {activeLadder.summary[lang]}
            </p>
            <div className="grid grid-cols-1 gap-3 pt-1 md:grid-cols-2">
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/8 p-3">
                <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                  {zh ? '核心机制与优势' : 'Strengths & Mechanism'}
                </div>
                <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeLadder.highlights[lang].map((h, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span>✓</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-amber-500/20 bg-amber-500/8 p-3">
                <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                  {zh ? '物理局限与代价' : 'Limitations & Trade-offs'}
                </div>
                <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeLadder.limitations[lang].map((l, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span>!</span>
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Exact Constraints & Scaling Interactive Lab */}
        <div className="mt-6 rounded-2xl border border-black/8 bg-white/55 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? '精确约束实时验证台（Sec. 4.1.3 & Sec. 5.3 / Sec. 6）' : 'Exact-Constraint Live Verifier (Sec. 4.1.3, 5.3 & 6)'}
              </h3>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                {zh
                  ? '直接调用 Perdew–Zunger 1981 QMC 参数化与精确氢样解析积分，实时核验各条约束不等式。'
                  : 'Evaluated live with the Perdew–Zunger 1981 QMC fit and exact hydrogenic quadrature.'}
              </p>
            </div>
            <GlassTabs<ConstraintTabId>
              aria-label="Exact constraint verification mode"
              size="sm"
              value={constraintTab}
              onValueChange={setConstraintTab}
              options={[
                { value: 'scaling', label: zh ? '坐标标度 & Lieb–Oxford' : 'Coordinate Scaling & Bound' },
                { value: 'sie', label: zh ? '单电子极限 & Eq. (90) 勘误' : '1-e Limit & Eq. (90) Audit' },
                { value: 'spin', label: zh ? '自旋标度 Eq. (99)' : 'Spin Scaling Eq. (99)' },
              ]}
            />
          </div>

          {constraintTab === 'scaling' && (
            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-6">
                <RangeSlider
                  label={`${zh ? '均匀坐标伸缩因子 λ' : 'Coordinate scale λ'} = ${lambda.toFixed(2)} (n_λ = λ³ n(λr))`}
                  value={lambda}
                  onChange={setLambda}
                  min={0.3}
                  max={3.0}
                  step={0.05}
                  size="sm"
                  color="#2563eb"
                  theme={isDark ? 'dark' : 'light'}
                />
                <RangeSlider
                  label={`${zh ? 'Wigner–Seitz 半径 r_s (检验 Lieb–Oxford)' : 'HEG parameter r_s'} = ${rs.toFixed(2)} a₀`}
                  value={rs}
                  onChange={setRs}
                  min={0.1}
                  max={30.0}
                  step={0.1}
                  size="sm"
                  color="#059669"
                  theme={isDark ? 'dark' : 'light'}
                />
                <div className="rounded-xl border border-black/8 bg-white/70 p-3 text-xs leading-relaxed text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300">
                  <div className="font-semibold text-slate-950 dark:text-white">
                    {zh ? 'Levy–Perdew 标度律 Eqs. (59)–(61)：' : 'Levy–Perdew Scaling Eqs. (59)–(61):'}
                  </div>
                  <div className="mt-1 font-mono-tech text-[11px]">
                    Ex[n_λ] = {scaling.exScaled.toFixed(6)} vs λ Ex[n] = {scaling.lambdaTimesEx.toFixed(6)} (≡!)
                  </div>
                  <div className="mt-1 font-mono-tech text-[11px]">
                    Ec[n_λ] = {scaling.ecScaled.toFixed(6)} vs λ Ec[n] = {scaling.lambdaTimesEc.toFixed(6)} (
                    {lambda > 1.0001 ? 'Ec[n_λ] > λEc' : lambda < 0.9999 ? 'Ec[n_λ] < λEc' : 'λ=1'} ·{' '}
                    {scaling.ecScalingRelationHolds ? '✓' : '×'})
                  </div>
                </div>
              </div>

              <div className="space-y-3 lg:col-span-6">
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl border border-black/8 bg-white/70 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                    <div className="text-slate-500 dark:text-slate-400">
                      {zh ? '动能标度 T_W[n_λ] = λ² T_W' : 'Kinetic T_W[n_λ] = λ² T_W'}
                    </div>
                    <div className="mt-0.5 font-mono-tech text-base font-semibold text-slate-950 dark:text-white">
                      {scaling.twScaled.toFixed(4)} Ha
                    </div>
                  </div>
                  <div className="rounded-xl border border-black/8 bg-white/70 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                    <div className="text-slate-500 dark:text-slate-400">
                      {zh ? 'Lieb–Oxford 下界 Eq. (64)' : 'Lieb–Oxford Bound Eq. (64)'}
                    </div>
                    <div className="mt-0.5 font-mono-tech text-base font-semibold text-emerald-700 dark:text-emerald-300">
                      {heg.liebOxfordLocalRatio.toFixed(4)} ≤ 1.68 ✓
                    </div>
                  </div>
                </div>
                <div className="rounded-xl border border-black/8 bg-white/70 p-3 text-xs dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="font-semibold text-slate-950 dark:text-white">
                    {zh ? `均匀电子液切片 (r_s = ${heg.rs.toFixed(2)}, n = ${heg.density.toExponential(3)}):` : `HEG Point (r_s = ${heg.rs.toFixed(2)}):`}
                  </div>
                  <div className="mt-1.5 grid grid-cols-3 gap-2 font-mono-tech text-[11px]">
                    <div>e_x^hom = {heg.exHom.toFixed(4)}</div>
                    <div>e_c^hom = {heg.ecHom.toFixed(4)}</div>
                    <div>v_xc^LDA = {heg.vxcLda.toFixed(4)}</div>
                  </div>
                  <div className="mt-1.5 text-[11px] text-slate-600 dark:text-slate-400">
                    {zh
                      ? `整体氢样标度密度的 Exc[n_λ] = ${scaling.excScaled.toFixed(4)} Ha ≥ 下界 ${scaling.liebOxfordLowerBound.toFixed(4)} Ha（${scaling.liebOxfordSatisfied ? '严格满足 Eq. 64' : '违背'}）`
                      : `Global Exc[n_λ] = ${scaling.excScaled.toFixed(4)} Ha ≥ lower bound ${scaling.liebOxfordLowerBound.toFixed(4)} Ha (${scaling.liebOxfordSatisfied ? 'passes Eq. 64' : 'fails'}).`}
                  </div>
                </div>
              </div>
            </div>
          )}

          {constraintTab === 'sie' && (
            <div className="mt-4 space-y-4">
              <RangeSlider
                label={`${zh ? '类氢单电子轨道指数 ζ' : '1-electron Slater exponent ζ'} = ${sieZeta.toFixed(2)} (N=1)`}
                value={sieZeta}
                onChange={setSieZeta}
                min={0.5}
                max={4.0}
                step={0.1}
                size="sm"
                color="#e11d48"
                theme={isDark ? 'dark' : 'light'}
              />

              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                <div className="rounded-xl border border-black/8 bg-white/75 p-3.5 text-xs dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="font-semibold text-amber-800 dark:text-amber-300">
                    {zh ? '标准 LSDA（存在伪自排斥）' : 'Standard LSDA (Has SIE)'}
                  </div>
                  <div className="mt-2 space-y-1 font-mono-tech text-[11px]">
                    <div>E_H[n^(1)] = +{sie.uHartreeExact.toFixed(5)} Ha</div>
                    <div>E_x^LSDA = {sie.exLdaSpinPolarized.toFixed(5)} Ha</div>
                    <div>E_c^LSDA = {sie.ecLdaSpinPolarized.toFixed(5)} Ha</div>
                    <div className="font-semibold text-amber-700 dark:text-amber-300">
                      {zh ? '残余自相互作用 = ' : 'Residual SIE = '}
                      {sie.residualSieLsda >= 0 ? '+' : ''}
                      {sie.residualSieLsda.toFixed(5)} Ha
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3.5 text-xs">
                  <div className="font-semibold text-emerald-800 dark:text-emerald-300">
                    {zh ? '修正后 PZ-SIC（括号内为 + 号）' : 'Corrected PZ-SIC (+ sign inside)'}
                  </div>
                  <div className="mt-2 space-y-1 font-mono-tech text-[11px]">
                    <div>E_x^exact = −E_H = {sie.exExact.toFixed(5)} Ha</div>
                    <div>E_c^exact = 0.00000 Ha (Eq. 62)</div>
                    <div>E_xc^SIC = {sie.excPzSicCorrected.toFixed(5)} Ha</div>
                    <div className="font-semibold text-emerald-700 dark:text-emerald-300">
                      {zh ? '残余 SIE = ' : 'Residual SIE = '}
                      {sie.residualSiePzSicCorrected.toFixed(6)} Ha ✓
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-rose-500/25 bg-rose-500/10 p-3.5 text-xs">
                  <div className="font-semibold text-rose-800 dark:text-rose-300">
                    {zh ? '原文 Eq. (90) 印刷号 (−) 代入后果' : 'Printed Eq. (90) Minus-Sign Typo'}
                  </div>
                  <div className="mt-2 space-y-1 font-mono-tech text-[11px]">
                    <div>2 E_xc^LSDA − E_H = {sie.excPrintedTypoEq90.toFixed(5)} Ha</div>
                    <div className="font-semibold text-rose-700 dark:text-rose-300">
                      {zh ? '错误残余 = ' : 'Spurious error = '}
                      {sie.residualSiePrintedTypoEq90.toFixed(5)} Ha ×
                    </div>
                    <p className="pt-1 font-sans text-[11px] leading-snug text-slate-700 dark:text-slate-300">
                      {zh
                        ? '证明 p. 50 Eq. (90) 括号内减号实为笔误，Perdew–Zunger [93] 应为加号。'
                        : 'Proves the minus sign inside Eq. (90) p. 50 is a typo; PZ [93] uses a plus sign.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {constraintTab === 'spin' && (
            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-5">
                <RangeSlider
                  label={`${zh ? '自旋极化度 ζ = (n↑−n↓)/n' : 'Spin polarization ζ'} = ${spinXi.toFixed(2)}`}
                  value={spinXi}
                  onChange={setSpinXi}
                  min={-1}
                  max={1}
                  step={0.05}
                  size="sm"
                  color="#7c3aed"
                  theme={isDark ? 'dark' : 'light'}
                />
                <MathFormula
                  display
                  tex={String.raw`\frac{E_x^{SDFT}[n_\uparrow,n_\downarrow]}{E_x^{DFT}[n]}=\frac{(1+\zeta)^{4/3}+(1-\zeta)^{4/3}}{2}`}
                />
                <div className="rounded-xl border border-black/8 bg-white/75 p-3 font-mono-tech text-xs dark:border-white/10 dark:bg-white/[0.03]">
                  <div>
                    {zh ? '交换标度增强因子：' : 'Exchange scaling factor: '}
                    <span className="font-semibold text-violet-700 dark:text-violet-300">
                      {spin.exchangeFactor.toFixed(5)}
                    </span>{' '}
                    (∈ [1, 2^{'{1/3}'} ≈ 1.25992])
                  </div>
                  <div className="mt-1">
                    {zh ? 'von Barth–Hedin 插值权重 f(ζ)：' : 'von Barth–Hedin f(ζ): '}
                    <span className="font-semibold">{spin.vbhInterpolation.toFixed(5)}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <svg
                  viewBox={`0 0 ${spinW} ${spinH}`}
                  className="w-full rounded-xl border border-black/8 bg-slate-50/70 dark:border-white/10 dark:bg-slate-950/50"
                >
                  <line
                    x1={sPad.l}
                    y1={sPad.t}
                    x2={sPad.l}
                    y2={spinH - sPad.b}
                    stroke={isDark ? '#94a3b8' : '#334155'}
                    strokeWidth="1.2"
                  />
                  <line
                    x1={sPad.l}
                    y1={spinH - sPad.b}
                    x2={spinW - sPad.r}
                    y2={spinH - sPad.b}
                    stroke={isDark ? '#94a3b8' : '#334155'}
                    strokeWidth="1.2"
                  />
                  <path d={spinCurvePath} fill="none" stroke="#7c3aed" strokeWidth="2.4" />
                  <circle cx={spinToX(spinXi)} cy={spinToY(spin.exchangeFactor)} r="4.5" fill="#7c3aed" />
                  <text
                    x={spinW / 2}
                    y={spinH - 6}
                    textAnchor="middle"
                    fontSize="10"
                    fill={isDark ? '#cbd5e1' : '#334155'}
                  >
                    {zh ? '自旋极化度 ζ ∈ [−1, +1]' : 'Spin Polarization ζ ∈ [−1, +1]'}
                  </text>
                </svg>
              </div>
            </div>
          )}
        </div>

        {/* Table 1 Argon Z=18 Full Verification Workbench */}
        <div className="mt-6 rounded-2xl border border-black/8 bg-white/55 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh
                  ? 'Table 1 全表核验：氩原子 (Z = 18) 基态能量与换算误差对比（p. 48）'
                  : 'Table 1 Verified: Ground-State Energy of the Argon Atom (Z = 18, p. 48)'}
              </h3>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                {zh
                  ? `原文换算基准：1 a.u. = 1 Ha = 2 Ry = ${UNIT_CONVERSIONS.HA_TO_EV} eV ≙ ${UNIT_CONVERSIONS.HA_TO_KCAL_MOL} kcal/mol（化学精度 1 kcal/mol = 0.04336 eV）`
                  : `Table 1 caption conversion: 1 a.u. = 1 Ha = 2 Ry = ${UNIT_CONVERSIONS.HA_TO_EV} eV ≙ ${UNIT_CONVERSIONS.HA_TO_KCAL_MOL} kcal/mol`}
              </p>
            </div>
            <GlassTabs<EnergyUnit>
              aria-label="Argon energy unit"
              size="sm"
              value={argonUnit}
              onValueChange={setArgonUnit}
              options={[
                { value: 'a.u.', label: 'Ha (a.u.)' },
                { value: 'Ry', label: 'Ry' },
                { value: 'eV', label: 'eV' },
                { value: 'kcal/mol', label: 'kcal/mol' },
              ]}
            />
          </div>

          {/* LDA Cancellation Insight Banner */}
          <div className="mt-3 rounded-xl border border-blue-500/20 bg-blue-500/10 px-3.5 py-2.5 text-xs leading-relaxed text-blue-950 dark:text-blue-200">
            {zh
              ? `Table 1 实证误差抵消：LDA (exchange only) 比精确交换 Hartree–Fock 高出 +${argonAnalysis.ldaExchangeVsExactHa.toFixed(3)} a.u.（−524.517 vs −526.818）；加入 QMC 关联后 LDA (VWN) 拉回 ${argonAnalysis.ldaCorrelationCompensationHa.toFixed(3)} a.u. 至 −525.946 a.u.，而 GGA (B88LYP) 进一步逼近实验 −527.6 a.u. 至仅差 +0.049 a.u.！`
              : `Table 1 cancellation check: LDA (exchange only) sits +${argonAnalysis.ldaExchangeVsExactHa.toFixed(3)} Ha above exact-exchange HF (−524.517 vs −526.818); adding QMC correlation pulls LDA (VWN) by ${argonAnalysis.ldaCorrelationCompensationHa.toFixed(3)} Ha to −525.946 Ha, while GGA (B88LYP) reaches −527.551 Ha (+0.049 Ha from expt −527.6).`}
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-black/10 text-slate-600 dark:border-white/10 dark:text-slate-400">
                  <th className="py-2 pr-3 font-semibold">{zh ? '方法 Method' : 'Method'}</th>
                  <th className="py-2 pr-3 font-mono-tech font-semibold">−E / a.u.</th>
                  <th className="py-2 pr-3 font-mono-tech font-semibold">
                    E ({argonUnit})
                  </th>
                  <th className="py-2 pr-3 font-mono-tech font-semibold">
                    {zh ? `相对实验误差 (${argonUnit})` : `Error vs Expt (${argonUnit})`}
                  </th>
                  <th className="py-2 pr-3 font-semibold">{zh ? '误差条 (a.u.)' : 'Deviation Bar'}</th>
                  <th className="py-2 font-semibold">{zh ? '说明' : 'Notes'}</th>
                </tr>
              </thead>
              <tbody>
                {argonAnalysis.rows.map((row) => {
                  const isExp = row.id === 'experiment'
                  const isBest = row.id === 'gga-b88lyp'
                  const barFraction = Math.min(1, Math.abs(row.errorHa) / barMaxAbsHa)
                  const barColor = isExp
                    ? 'bg-slate-400'
                    : isBest
                      ? 'bg-emerald-500'
                      : Math.abs(row.errorHa) > 10
                        ? 'bg-rose-500'
                        : row.errorHa < 0
                          ? 'bg-blue-500'
                          : 'bg-amber-500'

                  return (
                    <tr
                      key={row.id}
                      className={`border-b border-black/6 dark:border-white/8 ${
                        isBest ? 'bg-emerald-500/8' : isExp ? 'bg-slate-500/8 font-semibold' : ''
                      }`}
                    >
                      <td className="py-2 pr-3 font-medium text-slate-950 dark:text-white">
                        {row.method}
                      </td>
                      <td className="py-2 pr-3 font-mono-tech text-slate-800 dark:text-slate-200">
                        {row.negEnergyHa.toFixed(row.id === 'tf' || row.id === 'experiment' ? 1 : 3)}
                      </td>
                      <td className="py-2 pr-3 font-mono-tech text-slate-800 dark:text-slate-200">
                        {row.energyConverted.toFixed(argonUnit === 'a.u.' ? 3 : 1)}
                      </td>
                      <td className="py-2 pr-3 font-mono-tech text-slate-800 dark:text-slate-200">
                        {isExp
                          ? '0'
                          : `${row.errorConverted >= 0 ? '+' : ''}${row.errorConverted.toFixed(argonUnit === 'a.u.' ? 3 : 2)}`}
                      </td>
                      <td className="w-28 py-2 pr-3">
                        {!isExp && (
                          <div className="h-2 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                            <div
                              className={`h-full rounded-full ${barColor}`}
                              style={{ width: `${Math.max(4, barFraction * 100)}%` }}
                            />
                          </div>
                        )}
                      </td>
                      <td className="py-2 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                        {row.note[lang]}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}

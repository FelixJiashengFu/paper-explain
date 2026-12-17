import { RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/paperTypes'
import { TABLE_III_BANDGAPS_255 } from '../data/ciderData'
import {
  computeDatabaseNoiseWeight,
  evaluateAdditiveKernel,
  evaluateAuxiliaryKernelExpansion,
  evaluateToySurrogateFx,
  surrogateHybridEnergy,
  transformFeatureVector,
  type CiderModelType,
} from '../engine/ciderEngine'

export function SurrogateHybridAndGpLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'

  // Panel A: Auxiliary Gaussian basis kernel expansion (Eqs. 61-65)
  const [expA, setExpA] = useState(2.2)
  const [expB, setExpB] = useState(1.6)
  const [auxLambda, setAuxLambda] = useState(1.6)

  // Panel B: Additive GP kernel, noise weighting & surrogate hybrid mixing
  const [modelType, setModelType] = useState<CiderModelType>('NL-MGGA')
  const [reducedGradS, setReducedGradS] = useState(1.2)
  const [alphaTau, setAlphaTau] = useState(1.0)
  const [nonlocalG1, setNonlocalG1] = useState(2.0)
  const [madHybridDb, setMadHybridDb] = useState(1.5)
  const [mixingAlpha, setMixingAlpha] = useState(0.25)

  const auxResult = useMemo(
    () => evaluateAuxiliaryKernelExpansion(expA, expB, auxLambda, 0.05, 300),
    [expA, expB, auxLambda],
  )

  const auxChart = useMemo(() => {
    const samples = auxResult.samples
    const maxR = Math.max(1e-6, samples[samples.length - 1]?.r ?? 1)
    const toX = (r: number) => 42 + (r / maxR) * 320
    const toY = (val: number) => 146 - Math.max(-0.12, Math.min(1.12, val)) * 116
    const exactD = `M ${samples.map((pt) => `${toX(pt.r).toFixed(1)},${toY(pt.exact).toFixed(1)}`).join(' L ')}`
    const approxD = `M ${samples.map((pt) => `${toX(pt.r).toFixed(1)},${toY(pt.approx).toFixed(1)}`).join(' L ')}`
    return { exactD, approxD, maxR }
  }, [auxResult])

  const gpReadout = useMemo(() => {
    const xVec = transformFeatureVector(modelType, reducedGradS, alphaTau, [nonlocalG1, 2.0, 2.0])
    const xUeg = new Array<number>(xVec.length).fill(0)
    const ls = xVec.map(() => 0.42)
    const kVsUeg = evaluateAdditiveKernel(modelType, xVec, xUeg, 0.1, ls)
    const toyFx = evaluateToySurrogateFx(modelType, xVec, 1 + (0.804 * 0.2195 * reducedGradS * reducedGradS) / (1 + 0.2195 * reducedGradS * reducedGradS), 0.1)
    const noiseWeight = computeDatabaseNoiseWeight(madHybridDb, 3.0, 0.03)
    const hybridE = surrogateHybridEnergy('PBE0', mixingAlpha, -80.0, -82.4, -4.5)
    return { xVec, kVsUeg, toyFx, noiseWeight, hybridE }
  }, [modelType, reducedGradS, alphaTau, nonlocalG1, madHybridDb, mixingAlpha])

  const bgRowMae = TABLE_III_BANDGAPS_255.find((r) => r.metric === 'MAE (eV)')!
  const bgRowMe = TABLE_III_BANDGAPS_255.find((r) => r.metric === 'ME (eV)')!

  return (
    <section id="cider-gp-lab" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh ? '04 · 交互实验室 2 · 辅助高斯基展开、加性GP与代换杂化混合' : '04 · Interactive Lab 2 · Auxiliary Expansion, Additive GP & Surrogate Hybrids'}
            </p>
            <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {zh
                ? '真实矩阵求逆验证 Eqs. (61)–(65) 卷积分解，并交互检验噪声加权与代换杂化系数 α'
                : 'Live Linear Solve of Eqs. (61)–(65) Auxiliary Basis & Interactive GP Noise / Hybrid Mixing'}
            </h2>
          </div>

          <GlassButton
            size="sm"
            icon={<RotateCcw />}
            onClick={() => {
              setExpA(2.2)
              setExpB(1.6)
              setAuxLambda(1.6)
              setModelType('NL-MGGA')
              setReducedGradS(1.2)
              setAlphaTau(1.0)
              setNonlocalG1(2.0)
              setMadHybridDb(1.5)
              setMixingAlpha(0.25)
            }}
          >
            {zh ? '重置默认' : 'Reset'}
          </GlassButton>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Panel A: Auxiliary Basis Kernel Expansion */}
          <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? 'A. 偶调高斯基可分离展开 (Eqs. 61–65)' : 'A. Even-Tempered Auxiliary Expansion (Eqs. 61–65)'}
              </h3>
              <div className="flex items-center gap-2">
                <GlassButton size="sm" onClick={() => setAuxLambda(1.6)}>
                  PySCF (λ=1.6)
                </GlassButton>
                <GlassButton size="sm" onClick={() => setAuxLambda(1.8)}>
                  GPAW (λ=1.8)
                </GlassButton>
              </div>
            </div>

            <svg viewBox="0 0 385 170" className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.02]" role="img" aria-label="Exact vs auxiliary-expanded kernel">
              <line x1={42} y1={146} x2={362} y2={146} stroke={isDark ? '#64748b' : '#94a3b8'} />
              <line x1={42} y1={18} x2={42} y2={146} stroke={isDark ? '#64748b' : '#94a3b8'} />
              <path d={auxChart.exactD} fill="none" stroke={isDark ? '#60a5fa' : '#2563eb'} strokeWidth="2.6" />
              <path d={auxChart.approxD} fill="none" stroke="#e11d48" strokeWidth="1.8" strokeDasharray="5 3" />
              <text x={356} y={32} textAnchor="end" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10" fontFamily="var(--font-mono)">
                — Exact Φ(a,b,r) · -- Aux ∑p_α p_β Φ_αβ
              </text>
              <text x={42} y={160} fill={isDark ? '#94a3b8' : '#475569'} fontSize="10" fontFamily="var(--font-mono)">
                r = 0
              </text>
              <text x={362} y={160} textAnchor="end" fill={isDark ? '#94a3b8' : '#475569'} fontSize="10" fontFamily="var(--font-mono)">
                r = {auxChart.maxR.toFixed(2)} a₀
              </text>
            </svg>

            <div className="grid grid-cols-3 gap-2 rounded-xl border border-black/8 bg-white/60 p-2.5 text-center dark:border-white/10 dark:bg-white/[0.03]">
              <div>
                <div className="font-mono-tech text-sm font-bold text-slate-950 dark:text-white">
                  {auxResult.qGrid.length}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">N_α (q_max=300)</div>
              </div>
              <div>
                <div className="font-mono-tech text-sm font-bold text-emerald-700 dark:text-emerald-300">
                  {auxResult.rmseError.toExponential(2)}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">RMSE (Φ̂ − Φ)</div>
              </div>
              <div>
                <div className="font-mono-tech text-sm font-bold text-rose-700 dark:text-rose-300">
                  {auxResult.maxAbsError.toExponential(2)}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">Max |Φ̂ − Φ|</div>
              </div>
            </div>

            <RangeSlider
              label={`${zh ? '均匀等比基数 λ_aux' : 'Even-tempered ratio λ_aux'} = ${auxLambda.toFixed(2)} (q_α = q₀ λ^α)`}
              value={auxLambda}
              onChange={setAuxLambda}
              min={1.35}
              max={2.8}
              step={0.05}
              showValue={false}
              size="sm"
              color="#e11d48"
            />
            <div className="grid grid-cols-2 gap-3">
              <RangeSlider
                label={`a(r₂) = ${expA.toFixed(2)}`}
                value={expA}
                onChange={setExpA}
                min={0.2}
                max={12.0}
                step={0.2}
                showValue={false}
                size="sm"
                color="#2563eb"
              />
              <RangeSlider
                label={`b(r₁) = ${expB.toFixed(2)}`}
                value={expB}
                onChange={setExpB}
                min={0.2}
                max={12.0}
                step={0.2}
                showValue={false}
                size="sm"
                color="#059669"
              />
            </div>

            <MathFormula
              display
              tex={String.raw`\mathbf{p}^a(a) = \mathbf{S}_a^{-1}\mathbf{s}(a),\quad (S_a)_{\alpha\beta} = \left(\frac{\pi}{q_\alpha+q_\beta}\right)^{3/2},\quad s_\alpha(a) = \left(\frac{\pi}{a+q_\alpha}\right)^{3/2}`}
            />
          </div>

          {/* Panel B: Additive GP, Noise Regularization & Surrogate Hybrid Mixing */}
          <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? 'B. 加性 GP 核、子库噪声权重与代换杂化混合' : 'B. Additive GP Kernel, Noise Weights & Hybrid Mixing'}
              </h3>
              <GlassTabs<CiderModelType>
                aria-label="GP model type"
                size="sm"
                value={modelType}
                onValueChange={setModelType}
                options={[
                  { value: 'SL-GGA', label: 'SL-GGA' },
                  { value: 'NL-GGA', label: 'NL-GGA' },
                  { value: 'SL-MGGA', label: 'SL-MGGA' },
                  { value: 'NL-MGGA', label: 'NL-MGGA' },
                ]}
              />
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <RangeSlider
                label={`s = ${reducedGradS.toFixed(2)}`}
                value={reducedGradS}
                onChange={setReducedGradS}
                min={0}
                max={3.5}
                step={0.1}
                showValue={false}
                size="sm"
                color="#0284c7"
              />
              <RangeSlider
                label={`α_τ = ${alphaTau.toFixed(2)}`}
                value={alphaTau}
                onChange={setAlphaTau}
                min={0}
                max={3.0}
                step={0.1}
                showValue={false}
                size="sm"
                color="#7c3aed"
              />
              <RangeSlider
                label={`G₁ = ${nonlocalG1.toFixed(2)}`}
                value={nonlocalG1}
                onChange={setNonlocalG1}
                min={0}
                max={6.0}
                step={0.1}
                showValue={false}
                size="sm"
                color="#059669"
              />
            </div>

            <div className="rounded-xl border border-black/8 bg-white/60 p-3 font-mono-tech text-xs dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-slate-800 dark:text-slate-200">
                <span>
                  x({modelType}, dim={gpReadout.xVec.length}) = [{gpReadout.xVec.map((v) => v.toFixed(3)).join(', ')}]
                </span>
                <span>k(x, 0) = {gpReadout.kVsUeg.toFixed(4)}</span>
              </div>
              <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-400">
                <span>
                  {zh ? '示范增强因子' : 'Demo'} F_x = {gpReadout.toyFx.totalFx.toFixed(4)} (Δ={gpReadout.toyFx.deltaFx.toFixed(4)})
                </span>
                <span>
                  {gpReadout.toyFx.withinLocalLiebOxford
                    ? '≤ 1.804 (local LO ref ✓)'
                    : gpReadout.toyFx.withinUniversalLiebOxford
                      ? '≤ 2.273 (universal LO ref)'
                      : '> 2.273 (note: CIDER23X has no hard LO clamp)'}
                </span>
              </div>
            </div>

            <RangeSlider
              label={`${zh ? '子库杂化参考误差 MAD_DB^hybrid' : 'Subset hybrid MAD_DB^hybrid'} = ${madHybridDb.toFixed(2)} kcal/mol (vs W4-11 = 3.0)`}
              value={madHybridDb}
              onChange={setMadHybridDb}
              min={0.2}
              max={12.0}
              step={0.2}
              showValue={false}
              size="sm"
              color="#d97706"
            />

            <div className="grid grid-cols-3 gap-2 rounded-xl border border-black/8 bg-white/60 p-2.5 text-center dark:border-white/10 dark:bg-white/[0.03]">
              <div>
                <div className="font-mono-tech text-sm font-bold text-slate-950 dark:text-white">
                  {gpReadout.noiseWeight.sigmaTilde.toFixed(4)} E_h
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">σ̃_DB (Eq. A6)</div>
              </div>
              <div>
                <div className="font-mono-tech text-sm font-bold text-amber-700 dark:text-amber-300">
                  {gpReadout.noiseWeight.sigmaDb.toFixed(4)} E_h
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">σ_DB (Eq. A7)</div>
              </div>
              <div>
                <div className="font-mono-tech text-sm font-bold text-blue-700 dark:text-blue-300">
                  {gpReadout.noiseWeight.lossWeight.toFixed(0)}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">½(1/σ₀²+1/σ̃²)</div>
              </div>
            </div>

            <RangeSlider
              label={`${zh ? '代换杂化混合比例 α' : 'Surrogate hybrid mixing α'} = ${mixingAlpha.toFixed(2)} (${Math.abs(mixingAlpha - 0.25) < 0.01 ? 'PBE0' : Math.abs(mixingAlpha - 0.3) < 0.01 ? 'Si Defects' : Math.abs(mixingAlpha - 0.35) < 0.01 ? 'Band Gaps' : 'Custom PBE0(α)/CIDER'})`}
              value={mixingAlpha}
              onChange={setMixingAlpha}
              min={0.0}
              max={0.5}
              step={0.05}
              showValue={false}
              size="sm"
              color="#059669"
            />

            <div className="rounded-xl border border-emerald-600/25 bg-emerald-500/10 p-3 text-xs dark:border-emerald-400/25">
              <div className="font-semibold text-emerald-950 dark:text-emerald-200">
                {zh ? 'Table III 实测能隙统计参考 (255 固体 · PBE0(α)/NL-MGGA-DTR)' : 'Verified Table III 255-Solid Band Gap Benchmarks (PBE0(α)/NL-MGGA-DTR)'}
              </div>
              <div className="mt-1.5 grid grid-cols-3 gap-2 font-mono-tech text-[11px] text-slate-800 dark:text-slate-200">
                <div>α=0.00 (PBE): MAE {bgRowMae.PBE.toFixed(2)} (ME {bgRowMe.PBE.toFixed(2)})</div>
                <div>α=0.25 (PBE0): MAE {bgRowMae.NL_MGGA_DTR_025.toFixed(2)} (ME {bgRowMe.NL_MGGA_DTR_025.toFixed(2)})</div>
                <div>α=0.35: MAE {bgRowMae.NL_MGGA_DTR_035.toFixed(2)} (vs HSE06 {bgRowMae.HSE06.toFixed(2)})</div>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-700 dark:text-slate-300">
                {zh
                  ? '注释：不同于 Skala-1.1 在输出端用 2/(1+e^(-z/2)) 硬性截断 Lieb–Oxford 界，CIDER23X 的 GP 推理只硬嵌入均匀缩放、自旋对称与 F_x(0)=1，从而可通过 α 或基线灵活调节能隙，但也需 DTR 多样性训练防止过度外推震荡。'
                  : 'Note: unlike Skala-1.1’s bounded 2/(1+e^(-z/2)) output clamp, CIDER23X hard-enforces uniform scaling, spin scaling, and F_x(0)=1 without an explicit Lieb–Oxford clamp, relying on DTR diverse training for SCF smoothness.'}
              </p>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}

import { useMemo, useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/paperTypes'
import {
  SCALING_EXPONENTS,
  SCALING_SAMPLE_MOLECULES,
  SCF_ITERS_TABLE,
  SCF_RETRY_TABLE,
} from '../data/skalaData'
import { powerLawRelativeCost } from '../engine/skalaEngine'

export function ScalingAndScfSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [hwMode, setHwMode] = useState<'gpu' | 'cpu'>('gpu')
  const [nOrbitals, setNOrbitals] = useState(2228)

  // Anchored relative prefactor ratios from Section 5 text (p. 11) and Fig. 4a slopes:
  // GPU: Skala within +30% of r2SCAN; Hybrids ~3-6x more expensive than Skala.
  // CPU: Skala ~2x prefactor vs r2SCAN at smaller systems, approaching 1x at larger systems.
  const maxObs = hwMode === 'gpu' ? 19816 : 4500
  const clampedN = Math.min(nOrbitals, maxObs)

  const projectedSeries = useMemo(() => {
    return SCALING_EXPONENTS.map((f) => {
      const exp = hwMode === 'gpu' ? f.gpuExponent : f.cpuExponent
      const baseAnchor =
        hwMode === 'gpu'
          ? f.functional === 'r²SCAN'
            ? 1.0
            : f.functional === 'Skala-1.1'
              ? 1.25
              : f.functional === 'SVWN5'
                ? 0.92
                : f.functional === 'revPBE'
                  ? 0.98
                  : f.functional === 'B3LYP'
                    ? 4.2
                    : 4.5
          : f.functional === 'r²SCAN'
            ? 1.0
            : f.functional === 'Skala-1.1'
              ? 2.0
              : f.functional === 'SVWN5'
                ? 0.95
                : f.functional === 'revPBE'
                  ? 1.0
                  : f.functional === 'B3LYP'
                    ? 4.8
                    : 5.2

      const relAtN = powerLawRelativeCost(clampedN, 512, baseAnchor, exp)
      return { ...f, exp, baseAnchor, relAtN }
    })
  }, [hwMode, clampedN])

  const logMinX = Math.log10(512)
  const logMaxX = Math.log10(hwMode === 'gpu' ? 19816 : 4500)
  const xMap = (nOrb: number) => 56 + ((Math.log10(nOrb) - logMinX) / (logMaxX - logMinX)) * 370

  const logMinY = -0.2
  const logMaxY = 2.7
  const yMap = (relCost: number) => 176 - ((Math.log10(Math.max(0.5, relCost)) - logMinY) / (logMaxY - logMinY)) * 150

  const thCls = 'px-2.5 py-2 text-left text-[11px] font-semibold text-slate-500 uppercase dark:text-slate-400'
  const tdCls = 'px-2.5 py-1.5 font-mono-tech text-xs text-slate-800 dark:text-slate-100'

  return (
    <section id="skala-scaling" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '06 · 计算标度、GauXC 集成与 SCF 数值鲁棒性' : '06 · Computational Scaling, GauXC Integration & SCF Robustness'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? 'GPU 耗时逼近 r²SCAN、脱离 libXC 单点范式，并备齐 4 级 SCF 兜底'
            : 'Near-r²SCAN GPU Cost, GauXC Beyond libXC, and a 4-Stage SCF Fallback'}
        </h2>

        {/* Scaling Explorer */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? 'Fig. 4a 实测幂律指数 a·N_orbitals^n 标度推演' : 'Fig. 4a Fitted Power-Law Exponents a·N_orbitals^n'}
              </h3>
              <GlassTabs<'gpu' | 'cpu'>
                aria-label="Hardware platform"
                size="sm"
                value={hwMode}
                onValueChange={setHwMode}
                options={[
                  { value: 'gpu', label: 'GPU (A100)' },
                  { value: 'cpu', label: 'CPU (16 threads)' },
                ]}
              />
            </div>

            <svg viewBox="0 0 460 202" className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.02]" role="img" aria-label="Power law scaling exponents">
              {(hwMode === 'gpu' ? [512, 1024, 2048, 4096, 8192, 16384] : [512, 1024, 2048, 4096]).map((tick) => {
                const x = xMap(tick)
                return (
                  <g key={tick}>
                    <line x1={x} y1={20} x2={x} y2={176} stroke={isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)'} />
                    <text x={x} y={191} textAnchor="middle" fill={isDark ? '#94a3b8' : '#475569'} fontSize="9.5" fontFamily="var(--font-mono)">
                      {tick}
                    </text>
                  </g>
                )
              })}
              <line x1={56} y1={176} x2={426} y2={176} stroke={isDark ? '#64748b' : '#94a3b8'} />
              <line x1={56} y1={20} x2={56} y2={176} stroke={isDark ? '#64748b' : '#94a3b8'} />

              {/* Hybrid 2000-bf GauXC sn-LinK limit marker */}
              <line x1={xMap(2000)} y1={20} x2={xMap(2000)} y2={176} stroke="#10b981" strokeDasharray="3 3" strokeOpacity={0.6} />
              <text x={xMap(2000) + 4} y={32} fill="#10b981" fontSize="9" fontFamily="var(--font-mono)">
                sn-LinK ~2000 bf cap
              </text>

              {/* Current N_orbitals cursor */}
              <line x1={xMap(clampedN)} y1={20} x2={xMap(clampedN)} y2={176} stroke="#e11d48" strokeWidth="1.2" strokeDasharray="4 2" />

              {projectedSeries.map((s) => {
                const isHybrid = s.functional === 'B3LYP' || s.functional === 'M06-2X'
                const maxLineN = isHybrid ? 2000 : hwMode === 'gpu' ? 19816 : 4500
                const pts = [512, 1024, Math.min(2000, maxLineN), maxLineN]
                  .filter((v, i, arr) => v >= 512 && arr.indexOf(v) === i)
                  .map((nVal) => `${xMap(nVal).toFixed(1)},${yMap(powerLawRelativeCost(nVal, 512, s.baseAnchor, s.exp)).toFixed(1)}`)
                return (
                  <path
                    key={s.functional}
                    d={`M ${pts.join(' L ')}`}
                    fill="none"
                    stroke={s.color}
                    strokeWidth={s.functional === 'Skala-1.1' ? 2.6 : 1.5}
                    strokeDasharray={isHybrid ? '4 2' : undefined}
                  />
                )
              })}
            </svg>

            <RangeSlider
              label={`${zh ? '原子轨道基函数规模 N_orbitals' : 'Basis size N_orbitals'} = ${clampedN.toLocaleString()}`}
              value={clampedN}
              onChange={(v) => setNOrbitals(Math.round(v))}
              min={512}
              max={maxObs}
              step={64}
              size="sm"
              color="#e11d48"
            />

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {SCALING_SAMPLE_MOLECULES.map((m) => (
                <button
                  key={m.orbitals}
                  type="button"
                  onClick={() => setNOrbitals(m.orbitals)}
                  className="rounded-xl border border-black/8 bg-white/60 px-2.5 py-2 text-left text-[11px] transition hover:border-blue-500/40 dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <div className="font-mono-tech font-bold text-slate-950 dark:text-white">
                    {m.orbitals.toLocaleString()} orb
                  </div>
                  <div className="text-slate-600 dark:text-slate-400">
                    [{m.atoms} atoms] · {m.label[lang]}
                  </div>
                </button>
              ))}
            </div>

            <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '真实性注记：图曲线严格使用 Fig. 4a 打印的实测幂律指数 n 与第 5 节报告的相对比值（GPU 上 Skala 与 r²SCAN 相差 30% 以内，杂化贵 3–6×；CPU 小体系 ~2× 随体系增大趋近 1×）构建归一化相对耗时，不臆造未打印的原始秒数。'
                : 'Provenance note: plots use verbatim fitted exponents n from Fig. 4a and relative cost ratios reported in Sec. 5 (GPU within 30% of r²SCAN, hybrids 3–6× slower; CPU ~2× smaller systems → ~1× larger systems), without fabricating unprinted raw wall-clock seconds.'}
            </p>
          </div>

          {/* Right: Scaling Exponent Table + GauXC Architecture */}
          <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? 'Fig. 4a 实测幂律指数与生产代码集成路径' : 'Fig. 4a Fitted Exponents & Production Integration'}
            </h3>
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-black/8 dark:border-white/10">
                  <th className={thCls}>{zh ? '泛函' : 'Functional'}</th>
                  <th className={thCls}>GPU (A100)</th>
                  <th className={thCls}>CPU (16-thr)</th>
                </tr>
              </thead>
              <tbody>
                {SCALING_EXPONENTS.map((s) => (
                  <tr key={s.functional} className={`border-t border-black/8 dark:border-white/10 ${s.functional === 'Skala-1.1' ? 'bg-rose-500/10 font-semibold' : ''}`}>
                    <td className="px-2.5 py-1.5 text-slate-900 dark:text-white">
                      {s.functional} <span className="text-[10px] text-slate-500">({s.rung})</span>
                    </td>
                    <td className={tdCls}>n = {s.gpuExponent.toFixed(2)}</td>
                    <td className={tdCls}>n = {s.cpuExponent.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="rounded-xl border border-black/8 bg-white/60 p-3 text-xs leading-relaxed text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300">
              <div className="font-semibold text-slate-950 dark:text-white">
                {zh ? '为何无法用 libXC？两条生产集成路径（§5 & D.7）：' : 'Why libXC Does Not Work & Two Production Paths (§5 & D.7):'}
              </div>
              <ul className="mt-1.5 space-y-1">
                <li>
                  • <strong>libXC</strong> {zh ? '按单格点独立求值，不支持网格级非局域消息传递。' : 'evaluates grid points independently and cannot support grid-level non-locality.'}
                </li>
                <li>
                  • <strong>GauXC (C++ GPU/CPU)</strong>：{zh ? '从密度矩阵出发统一收集网格特征，传入 TorchScript 版 Skala 算 E_xc 与反向传播势能矩阵，正集成至 Psi4 与 CP2K（亦用于 Azure AI Foundry Accelerated DFT）。' : 'collects grid batches, evaluates TorchScript Skala for E_xc + backprop v_xc, and integrates into Psi4 & CP2K.'}
                </li>
                <li>
                  • <strong>{zh ? '开源直连' : 'Direct Checkpoint'}</strong>：{zh ? 'MIT 许可权重已支持 PySCF、GPU4PySCF 与 ASE（Python/C/C++/Fortran 接口）。' : 'MIT-licensed PyTorch checkpoint plugs into PySCF, GPU4PySCF, and ASE.'}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* SCF Retry + Grassmannian + Nuclear Gradients */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="overflow-x-auto rounded-2xl border border-black/8 lg:col-span-7 dark:border-white/10">
            <div className="bg-white/60 px-3 py-2 text-xs font-semibold text-slate-900 dark:bg-white/[0.04] dark:text-white">
              Table 3 & Table 4 · {zh ? '2,734 体系 SCF 四级重试统计与首轮迭代步数（W4-17 + GMTKN55 + Dipoles）' : 'SCF Retry Protocol Across 2,734 Structures & Mean Iterations'}
            </div>
            <table className="w-full text-xs">
              <thead>
                <tr className="border-t border-black/8 dark:border-white/10">
                  <th className={thCls}>{zh ? '泛函' : 'Functional'}</th>
                  <th className={thCls}>1st SCF</th>
                  <th className={thCls}>Damp+DIIS</th>
                  <th className={thCls}>Shift 0.1/0.3</th>
                  <th className={thCls}>Newton</th>
                  <th className={thCls}>Manual</th>
                </tr>
              </thead>
              <tbody>
                {SCF_RETRY_TABLE.map((r) => (
                  <tr key={r.functional} className={`border-t border-black/8 dark:border-white/10 ${r.functional.startsWith('Skala') ? 'bg-blue-500/[0.07] font-semibold' : ''}`}>
                    <td className="px-2.5 py-1.5 text-slate-900 dark:text-white">{r.functional}</td>
                    <td className={tdCls}>{r.firstScf.toFixed(2)}%</td>
                    <td className={tdCls}>{r.dampDiis.toFixed(2)}%</td>
                    <td className={tdCls}>{(r.shift01 + r.shift03).toFixed(2)}%</td>
                    <td className={tdCls}>{r.newton.toFixed(2)}%</td>
                    <td className={tdCls}>{r.manual.toFixed(2)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="border-t border-black/8 px-3 py-2 text-[11px] text-slate-600 dark:border-white/10 dark:text-slate-400">
              {zh
                ? `首轮平均 SCF 步数（Table 4 总计）：Skala-1.1 (def2-QZVP) = ${SCF_ITERS_TABLE[3].Skala_1_1} 步，Skala-1.1 (TZVP) = ${SCF_ITERS_TABLE[3].Skala_1_1_TZVP} 步，对比 r²SCAN ${SCF_ITERS_TABLE[3].r2SCAN} 步、ωB97M-V ${SCF_ITERS_TABLE[3].wB97M_V} 步。`
                : `Mean 1st-attempt SCF cycles (Table 4 Total): Skala-1.1 = ${SCF_ITERS_TABLE[3].Skala_1_1} (TZVP ${SCF_ITERS_TABLE[3].Skala_1_1_TZVP}) vs r²SCAN ${SCF_ITERS_TABLE[3].r2SCAN} and ωB97M-V ${SCF_ITERS_TABLE[3].wB97M_V}.`}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
            <div>
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? 'Stiefel 流形轨道梯度下降回退（Eqs. 37–38）与 4 项核梯度（§D.6）' : 'Grassmannian/Stiefel SCF Fallback (Eqs. 37–38) & 4 Nuclear Gradient Terms (§D.6)'}
              </h3>
              <MathFormula
                display
                tex={String.raw`\Delta_C^{\mathrm{hor}} = \left[(I-\Gamma)FC_{\mathrm{occ}},\, -\Gamma F C_{\mathrm{vir}}\right],\quad C' \leftarrow C\exp\!\left(-\alpha C^{\top}\Delta_C^{\mathrm{hor}}\right)`}
              />
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {zh
                  ? '当 60 步标准 DIIS/阻尼/能级移动/二阶 Newton 仍未收敛时（0.18% 病例），在双精度下沿 Stiefel 流形指数映射做满足 Armijo 线搜索（c₁=0.1）的直接能量极小化，确保全变分收敛。'
                  : 'For the 0.18% of cases where 60-step DIIS/damping/level-shift/Newton fails, double-precision exponential-map descent with Armijo line search (c₁=0.1) guarantees variational energy decrease.'}
              </p>
            </div>
            <div className="rounded-xl border border-black/8 bg-white/65 p-3 text-xs text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300">
              <div className="font-semibold text-slate-950 dark:text-white">
                {zh ? '几何优化总核力 ∂E/∂R 的 4 个贡献（geomeTRIC）：' : '4 Nuclear Force Terms for Geometry Optimization (§D.6):'}
              </div>
              <ol className="mt-1 list-inside list-decimal space-y-0.5 text-[11px]">
                <li>{zh ? 'Hellmann–Feynman 核吸引显式项' : 'Hellmann–Feynman explicit nuclear-potential term'}</li>
                <li>{zh ? '原子中心基组 Pulay 力' : 'Atom-centered basis set Pulay forces'}</li>
                <li>{zh ? '积分网格坐标及权重依赖（Skala 必须完整计入）' : 'Integration grid dependence (retained for down/upsampling)'}</li>
                <li>{zh ? 'E_xc 经由原子中心粗粒化点 R_j 的显式核坐标导数' : 'Explicit coarse-point nuclear-coordinate dependence in E_xc'}</li>
              </ol>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}

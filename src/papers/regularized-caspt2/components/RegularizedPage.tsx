import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Study, DataTable, Options, Slider, panel, labGrid, linkStyle } from '../../_shared/Study'
import { Plot, sample } from '../../_shared/Plot'
import { meta, sections, bibtex, fullText } from '../data/study'
import { benchmarks } from '../data/benchmarks'
import { channel, kernel, methods, type Method } from '../engine/regularization'

export default function RegularizedPage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  const [delta, setDelta] = useState(-0.103)
  const [eps, setEps] = useState(0.1)
  const [v, setV] = useState(0.02)
  const [variant, setVariant] = useState<keyof typeof benchmarks>('CASPT2')
  const names: Record<Method, string> = {
    bare: zh ? '未修正' : 'Bare',
    real: zh ? '实位移' : 'Real',
    imaginary: zh ? '虚位移' : 'Imaginary',
    'σ¹': 'σ¹',
    'σ²': 'σ²',
  }
  const dash = ['3 5', '8 4', undefined, '12 5', undefined]
  const jump = zh ? '左右极限不同' : 'Jump'
  const pole = zh ? '极点' : 'Pole'
  const entries = methods.map((m) => {
    const c = channel(m, delta, eps, v)
    return c
      ? [
          names[m],
          c.t.toFixed(5),
          c.weight.toFixed(5),
          (1000 * c.projected).toFixed(4),
          (1000 * c.variational).toFixed(4),
        ]
      : [names[m], m === 'σ¹' ? jump : pole, '—', '—', '—']
  })
  const diagonal = variant === 'CASPT2D'
  return (
    <Study
      {...props}
      {...{ meta, sections, bibtex, fullText }}
      related={[
        ['schur-caspt2-io', zh ? 'Schur 补与磁盘 I/O' : 'Schur complement and I/O'],
        ['fractional-spins-static-correlation', zh ? '分数自旋与静态相关' : 'Fractional spins'],
      ]}
      content={{
        kernel: (
          <>
            <p>
              {zh
                ? '把零阶能量差写成 Δ，把参考态与一个外部组态的耦合写成 V。式 (5) 给出 T = −V/Δ。即使 V 很小，只要两态足够接近，微扰修正就可能压过参考态。下图画出乘在 −V 上的因子 f。'
                : 'Let Δ be the zeroth-order energy difference and V the coupling to one perturber. In Eq. (5), T = −V/Δ, so a near degeneracy can make a weak perturbation dominate the reference. The curves show the factor f multiplying −V.'}
            </p>
            <MathFormula
              display
              tex={
                'f_{\\rm real}=\\frac{1}{\\Delta+\\varepsilon},\\qquad f_{\\rm imag}=\\frac{\\Delta}{\\Delta^2+\\varepsilon^2}'
              }
            />
            <MathFormula
              display
              tex={'f_{\\sigma^p}=\\frac{1-\\exp[-(|\\Delta|/\\varepsilon)^p]}{\\Delta},\\quad p=1,2'}
            />
            <div className={labGrid}>
              <div className={panel}>
                <Slider
                  label={zh ? '能量分母 Δ / Eₕ' : 'Denominator Δ / Eₕ'}
                  value={delta}
                  min={-0.8}
                  max={0.8}
                  step={0.001}
                  digits={3}
                  onChange={setDelta}
                />
                <Slider
                  label={zh ? '位移 ε / Eₕ' : 'Shift ε / Eₕ'}
                  value={eps}
                  min={0.05}
                  max={0.3}
                  step={0.01}
                  digits={2}
                  onChange={setEps}
                />
                <Options
                  label={zh ? '检查特殊点' : 'Probe a special point'}
                  choices={[
                    [String(-eps), 'Δ = −ε'],
                    ['0', 'Δ = 0'],
                    ['-0.103', '−0.103 Eₕ'],
                  ]}
                  value={String(delta)}
                  onChange={(x) => setDelta(Number(x))}
                />
                <p className="text-sm">
                  {zh ? '实位移的极点在' : 'The real shift has a pole at'}{' '}
                  <strong>Δ = −{eps.toFixed(2)} Eₕ</strong>
                  {zh ? '。σ¹ 的左右极限为' : '. σ¹ approaches'} ∓{(1 / eps).toFixed(2)} Eₕ⁻¹{' '}
                  {zh ? '（左负右正）。' : '(negative on the left).'}
                </p>
              </div>
              <Plot
                title={zh ? '分母因子 f / Eₕ⁻¹ · 式 (15)–(22)' : 'Kernel f / Eₕ⁻¹ · Eqs. (15)–(22)'}
                xLabel="Δ / Eₕ"
                xTicks={[-0.8, -0.4, 0, 0.4, 0.8]}
                yTicks={[-20, -10, 0, 10, 20]}
                cursor={delta}
                curves={methods.map((m, i) => ({
                  name: names[m],
                  dash: dash[i],
                  points: sample(-0.8, 0.8, 800, (x) => kernel(m, x, eps)),
                }))}
              />
            </div>
            <p>
              {zh
                ? '把 ε 设为 0.20 Eₕ 可对照原图 1–3。纵轴仅显示 ±20 Eₕ⁻¹。虚位移和 σ² 在原点附近都近似 Δ/ε²，远离原点时 σ² 更快回到 1/Δ。σ¹ 的振幅有界，但跨过零点会跳变。'
                : 'Set ε to 0.20 Eₕ for Figs. 1–3. The plot clips at ±20 Eₕ⁻¹. Both the imaginary shift and σ² behave as Δ/ε² near zero. Farther away, σ² returns to 1/Δ faster. The σ¹ amplitude stays bounded but jumps across zero.'}
            </p>
          </>
        ),
        energy: (
          <>
            <p>
              {zh
                ? '沿用上面的 Δ 和 ε，只保留一个对角通道。参考态系数取 1，归一化后它的权重为 1/(1+T²)。式 (6) 的投影能与式 (7) 的 Hylleraas 变分能之差取决于残差 ΔT+V。'
                : 'Keep Δ and ε from the plot and retain one diagonal channel. A unit reference coefficient gives a normalized weight of 1/(1+T²). The residual ΔT+V controls the difference between the projected and Hylleraas energies in Eqs. (6) and (7).'}
            </p>
            <MathFormula display tex={'E_{\\rm proj}=VT,\\qquad E_{\\rm var}-E_{\\rm proj}=T(\\Delta T+V)'} />
            <Slider
              label={zh ? '示例耦合 V / Eₕ' : 'Example coupling V / Eₕ'}
              value={v}
              min={0.001}
              max={0.05}
              step={0.001}
              digits={3}
              onChange={setV}
            />
            <DataTable
              caption={
                (zh ? '单通道演示' : 'One-channel model') +
                ' · Δ = ' +
                delta.toFixed(3) +
                ' Eₕ · ε = ' +
                eps.toFixed(2) +
                ' Eₕ'
              }
              head={[zh ? '处理' : 'Treatment', 'T', 'w(ref)', 'Eproj / mEₕ', 'Evar / mEₕ']}
              rows={entries}
            />
            <p>
              {zh
                ? '试试苯醌的一个分母 −0.103 Eₕ，配上 0.10 Eₕ 实位移后只剩 −0.003 Eₕ。原文还报告了 −0.096 Eₕ 的另一个分母。这里的耦合由你指定，单通道能量不能当作苯醌的激发能。'
                : 'Try a benzoquinone denominator of −0.103 Eₕ. A real shift of 0.10 Eₕ leaves only −0.003 Eₕ. The paper also reports −0.096 Eₕ for another perturber. The coupling here is illustrative, so these single-channel energies cannot be read as benzoquinone excitation energies.'}
            </p>
          </>
        ),
        benchmark: (
          <>
            <p>
              {zh
                ? '在 Thiel 集合的 28 个分子、311 个激发态中，作者以参考权重相对基态偏离超过 10% 作为筛选标准。对角版本剔除 109 态，完整版本剔除 117 态。下表比较这些原本表现正常的激发能在加位移后改变了多少。'
                : 'For 311 excited states across 28 molecules in the Thiel set, the authors flagged reference weights differing by more than 10% from the ground state. They excluded 109 states for the diagonal and 117 for the full Hamiltonian. How much does each treatment change the remaining, well-behaved excitation energies?'}
            </p>
            <Options
              label={zh ? '零阶哈密顿量' : 'Zeroth-order Hamiltonian'}
              choices={[
                ['CASPT2D', 'CASPT2D · 202'],
                ['CASPT2', 'CASPT2 · 194'],
              ]}
              value={variant}
              onChange={setVariant}
            />
            <DataTable
              caption={
                (diagonal ? 'Table 1' : 'Table 2') +
                ' · ' +
                variant +
                ' · NOISP · ' +
                (zh ? '均方根偏差（最大绝对偏差），单位 eV' : 'RMSD (maximum absolute deviation) in eV')
              }
              head={[zh ? '方法' : 'Method', 'ε = 0.1 Eₕ', 'ε = 0.2 Eₕ', 'ε = 0.3 Eₕ']}
              rows={Object.entries(benchmarks[variant]).map(([method, row]) => [
                names[method as Method],
                ...row.map(
                  ([r, m]: readonly [number, number]) =>
                    r.toFixed(3) + ' (' + m.toFixed(m >= 10 ? 1 : 2) + ')',
                ),
              ])}
            />
            <p>
              {zh
                ? '这里的参照值是未加位移的计算结果，偏差小表示对参数不敏感。要评估消除入侵态的能力，还得回到全部 311 态，检查图 8 和补充图 S19–S22 中参考权重偏差的累积分布。10% 是经验阈值。'
                : 'The baseline is the unshifted calculation. Small deviations indicate low parameter sensitivity. To assess intruder removal, return to all 311 states and inspect the cumulative weight deviations in Fig. 8 and Figs. S19–S22. The 10% cutoff is empirical.'}
            </p>
          </>
        ),
        limits: (
          <>
            <p>
              {zh
                ? '在 Cr₂ 的 (12e,12o) 扫描中，两个分母在 1.66 至 1.68 Å 之间变号。σ¹ 在 ε = 0.1 Eₕ 时仍出现约 0.04 eV 的相关能跳变（图 7）。固定构型可考虑 σ¹ 较低的参数敏感性，扫描势能面时连续的 σ² 或虚位移更合适。'
                : 'In the Cr₂ (12e,12o) scan, two denominators change sign between 1.66 and 1.68 Å. Even at ε = 0.1 Eₕ, σ¹ exhibits a roughly 0.04 eV correlation-energy jump (Fig. 7). Its low sensitivity is useful at fixed geometry, while σ² or an imaginary shift better preserves continuity along a scan.'}
            </p>
            <p>
              {zh
                ? '严格的无入侵态保证依赖对角形式。完整 CASPT2 使用对角元近似分母，非对角耦合仍可产生异常，嘧啶的例子见补充图 S16–S18。IPEA 位移另有目的，见第 2.5 节。'
                : 'The strict guarantee requires a diagonal Hamiltonian. Full CASPT2 approximates denominators with diagonal entries, so couplings can still produce intruders, as in pyrimidine (Figs. S16–S18). Section 2.5 distinguishes the purpose of the IPEA shift.'}
            </p>
            <p className="text-sm">
              {zh ? '据 Battaglia 等正文与' : 'Adapted from Battaglia et al. and their'}{' '}
              <a
                className={linkStyle}
                href="https://doi.org/10.1021/acs.jctc.2c00368.s001"
                target="_blank"
                rel="noreferrer"
              >
                {zh ? '补充材料' : 'Supporting Information'}
              </a>{' '}
              ·{' '}
              <a className={linkStyle} href="https://creativecommons.org/licenses/by/4.0/">
                CC BY 4.0
              </a>{' '}
              ·{' '}
              {zh
                ? '曲线按公式重绘，原表重新排版。未运行 OpenMolcas。'
                : 'Analytic curves redrawn and tables reformatted. No OpenMolcas run.'}
            </p>
          </>
        ),
      }}
    />
  )
}

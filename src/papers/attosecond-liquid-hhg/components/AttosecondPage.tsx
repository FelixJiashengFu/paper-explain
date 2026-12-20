import { useState } from 'react'
import type { PaperPageProps } from '@/data/paperTypes'
import { MathFormula } from '@/components/MathFormula'
import { DataTable, Options, Readings, Slider, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { Plot, sample } from '../../_shared/Plot'
import { meta, sections, fullText, bibtex, peerReview } from '../data/study'
import { energyPerOrder, fittedContrast, harmonic, transitSlope } from '../engine/interference'

function Interference({ zh }: { zh: boolean }) {
  const [mode, setMode] = useState('fit')
  const [ratio, setRatio] = useState(18)
  const c = mode === 'fit' ? fittedContrast : Number(mode)
  const model = harmonic(c)
  const scale = c < 0 ? [0, 0.25, 0.5, 0.75, 1, 1.25] : c === 0 ? [0, 1, 2, 3, 4] : [0, 2, 4, 6, 8]
  return (
    <>
      <div className={labGrid}>
        <div className={panel}>
          <Options
            label={zh ? '干涉项 c = p cos φ' : 'Interference term c = p cos φ'}
            value={mode}
            onChange={setMode}
            choices={[
              ['fit', zh ? '论文拟合' : 'Paper fit'],
              ['-1', zh ? '完全反相' : 'Opposite'],
              ['0', zh ? '无交叉项' : 'No cross term'],
              ['1', zh ? '完全同相' : 'In phase'],
            ]}
          />
          <Slider
            label={zh ? '千分摩尔比 1000x' : 'Mole ratio × 1000'}
            min={0}
            max={27}
            step={0.1}
            digits={1}
            value={ratio}
            onChange={setRatio}
          />
          <p className="text-sm">
            {zh
              ? '将 1000x 设为 18.5，切换相位。两路振幅几乎相等时，总强度能从接近零变为约 4 倍。'
              : 'Set 1000x to 18.5 and change the phase. At nearly equal amplitudes the total intensity ranges from almost zero to about four times the reference.'}
          </p>
        </div>
        <Plot
          title={zh ? 'H17 相对纯水的产额 · 解析曲线' : 'H17 yield relative to water · analytic curve'}
          xLabel={zh ? 'NaCl / H₂O 摩尔比 × 1000' : 'NaCl / H₂O mole ratio × 1000'}
          xTicks={[0, 5, 10, 15, 20, 27]}
          yTicks={scale}
          cursor={ratio}
          curves={[
            { name: 'H17', points: sample(0, 27, 270, (v) => model.yieldAt(v / 1000)) },
            {
              name: zh ? '纯水基线' : 'Pure water',
              points: [
                [0, 1],
                [27, 1],
              ],
              dash: '4 5',
            },
          ]}
        />
      </div>
      <Readings
        items={[
          [zh ? '有符号对比度 c' : 'Signed contrast c', c.toFixed(3)],
          [zh ? '当前位置的产额' : 'Current yield', model.yieldAt(ratio / 1000).toFixed(4)],
          [zh ? '最低点摩尔比 x*' : 'Mole ratio at minimum', model.minimumAt.toFixed(5)],
          [zh ? '最低产额' : 'Minimum yield', model.floor.toFixed(4)],
        ]}
      />
      <p>
        {zh
          ? '扩展数据图 1 给出 C₁ = −106 ± 14、C₂ = 54 ± 6。令 A = C₂，c = C₁/(2C₂)，得到约 −0.981。对 x 求导并要求 x 非负，就能确定最低点。'
          : 'Extended Data Fig. 1 gives C₁ = −106 ± 14 and C₂ = 54 ± 6. Setting A = C₂ and c = C₁/(2C₂) gives about −0.981. Differentiate with respect to x and restrict the minimum to nonnegative ratios.'}
      </p>
      <MathFormula display tex={String.raw`x_* = \max(0,-c/A),\qquad y_{\min}=1-[\min(c,0)]^2`} />
      <p>
        {zh
          ? '用图中舍入后的系数得到最低产额约为纯水的 3.7%。这是曲线最低点的估计。图 3a 展示的是 0.8 mol/L 实验谱，横轴 x 是摩尔比，两者单位不同。其余三个按钮改变 c，保留同一 A，作为对照假设。'
          : 'The rounded coefficients put the fitted minimum near 3.7% of the water yield. Figure 3a shows an experimental spectrum at 0.8 mol/L, whereas the plot here uses a dimensionless mole ratio. The other three controls vary c at fixed A as hypothetical comparisons.'}
      </p>
    </>
  )
}

export default function AttosecondPage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  const [phase, setPhase] = useState(0.25)
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      related={[
        ['polarizable-multipoles', zh ? '水的极化与振动谱' : 'Polarization and water spectra'],
        ['nmrpeak-elucidation', zh ? '从核磁峰读结构' : 'From NMR to structure'],
      ]}
      content={{
        paths: (
          <>
            <p>
              {zh
                ? '强激光把电子从原来的束缚态拉出，交变电场再驱动电子返回。电子复合时发出高次谐波。想知道哪一束光发得更晚，可以利用干涉把极短的时间差变成可测的强度变化。1 阿秒（as）等于 10⁻¹⁸ 秒。'
                : 'A strong laser field liberates an electron and drives it back. Recombination emits high harmonics. Interference converts tiny timing differences into measurable intensity changes. One attosecond (as) is 10⁻¹⁸ seconds.'}
            </p>
            <p>
              {zh
                ? '主动法给基频光叠加微弱的倍频光，扫描两种颜色之间的延迟，寻找每个偶次谐波最亮的时刻。被动法让水和溶质同时发光，改变浓度，观察同一谐波何时变暗。前者追踪发射时刻的变化，后者在相位假设下给出电子从电离到返回所需时间的变化。'
                : 'The active experiment scans the delay between a fundamental field and its weak second harmonic, looking for the brightest even harmonics. The passive experiment varies salt concentration and looks for a dim harmonic. The first tracks changes in emission time. Under a phase assumption, the second tracks changes in the interval from ionization to return.'}
            </p>
            <DataTable
              caption={
                zh
                  ? '图 2b–d、3d · 每增加 1 eV 光子能量，时间改变多少'
                  : 'Figs. 2b–d and 3d · timing change per eV of photon energy'
              }
              head={[
                zh ? '体系' : 'System',
                zh ? '观测量' : 'Observable',
                zh ? '斜率 / as eV⁻¹' : 'Slope / as eV⁻¹',
              ]}
              rows={[
                [
                  zh ? '液态乙醇' : 'Liquid ethanol',
                  zh ? '双色最优延迟' : 'Optimum two-color delay',
                  '208 ± 55',
                ],
                [zh ? '液态水' : 'Liquid water', zh ? '双色最优延迟' : 'Optimum two-color delay', '124 ± 42'],
                [
                  zh ? '水团簇 · TDDFT' : 'Water cluster · TDDFT',
                  zh ? '模拟双色延迟' : 'Simulated delay',
                  '125 ± 48',
                ],
                [
                  zh ? 'NaCl 水溶液' : 'Aqueous NaCl',
                  zh ? '相对飞行时间' : 'Relative transit time',
                  '113 ± 32',
                ],
              ]}
            />
            <p className="text-sm">
              {zh
                ? '图 2 的误差为拟合斜率的 95% 置信区间。图 3d 的斜率不确定度由加权拟合协方差矩阵估算。'
                : 'Figure 2 gives 95% confidence intervals for the fitted slopes. Figure 3d estimates slope uncertainty from the weighted-fit covariance matrix.'}
            </p>
          </>
        ),
        interference: (
          <>
            <p>
              {zh
                ? '看第 17 次谐波 H17。水和 Cl⁻ 的发射振幅先相加，再取模平方。按式 (2) 及其部分相干推广，x 是 NaCl 与水的摩尔比，A 是相对发射振幅因子，p 是相干程度，φ 是相位差。'
                : 'Consider harmonic 17. Fields from water and chloride add before squaring the magnitude. In Eq. (2) and its partial-coherence extension, x is the NaCl-to-water mole ratio, A the relative emission amplitude factor, p the coherence factor and φ the phase difference.'}
            </p>
            <MathFormula display tex={String.raw`y=1+(Ax)^2+2Ax\,\underbrace{p\cos\varphi}_{c}`} />
            <Interference zh={zh} />
          </>
        ),
        timing: (
          <>
            <p>
              {zh
                ? '单个干涉谷只能约束 p cos φ。作者再比较不同谐波的相位变化。若复合偶极相位差随能量变化很小，图 3d 的相位斜率就能换算为飞行时间斜率。用 n 表示谐波阶数，Ω 表示光子能量，恢复单位中的 ℏ。'
                : 'One minimum constrains only p cos φ. The authors compare phase changes across harmonics. If the dipole phase difference varies little with photon energy, the phase slope in Fig. 3d can be converted into a transit-time slope. Here n is harmonic order and Ω is photon energy, with ℏ restored.'}
            </p>
            <MathFormula
              display
              tex={String.raw`\frac{d\tau}{d\Omega}\approx\frac{\hbar}{\Delta E_b}\frac{d\varphi/dn}{hc/\lambda}`}
            />
            <p>
              {zh
                ? '水与氯离子的束缚能之差为 11.67 − 9.55 = 2.12 eV。驱动波长 1,800 nm，每阶能量相差约 0.689 eV。调整图 3d 的拟合斜率，观察时间换算对输入的敏感性。'
                : 'The binding-energy gap is 11.67 − 9.55 = 2.12 eV. At 1,800 nm each order adds about 0.689 eV. Vary the fitted phase slope to see how sensitive the timing conversion is.'}
            </p>
            <div className={panel}>
              <Slider
                label={zh ? '相位斜率 / rad 每阶' : 'Phase slope / rad per order'}
                min={0.1}
                max={0.4}
                step={0.01}
                digits={2}
                value={phase}
                onChange={setPhase}
              />
              <Readings
                items={[
                  [zh ? '每阶能量' : 'Energy per order', energyPerOrder.toFixed(4) + ' eV'],
                  [zh ? 'H17 能量' : 'H17 energy', (17 * energyPerOrder).toFixed(2) + ' eV'],
                  [zh ? '相位斜率 / rad eV⁻¹' : 'Phase / rad eV⁻¹', (phase / energyPerOrder).toFixed(3)],
                  [zh ? '飞行时间斜率 / as eV⁻¹' : 'Transit slope / as eV⁻¹', transitSlope(phase).toFixed(1)],
                ]}
              />
            </div>
            <p>
              {zh
                ? '代入报告值 0.25 ± 0.07 rad/阶，按相同比例传播误差，结果为 113 ± 32 as/eV。绝对相位偏置未知，斜率只告诉我们光子能量改变时飞行时间如何变化。'
                : 'At the reported 0.25 ± 0.07 rad per order, applying the same conversion to the uncertainty yields 113 ± 32 as/eV. An unknown phase offset prevents recovery of absolute transit times.'}
            </p>
          </>
        ),
        limits: (
          <>
            <p>
              {zh
                ? '更换阴离子会移动暗谷，更换阳离子影响较小。扩展数据图 9 还在 0.6–0.9 mol/L 附近看到相位突变。超过约 1.5 mol/L 时，测得的产额低于简单模型，作者提出电子散射和溶液电子结构改变可能参与其中。'
                : 'Switching anions shifts the minimum, while changing cations has little effect. Extended Data Fig. 9 shows phase jumps around 0.6–0.9 mol/L. Above roughly 1.5 mol/L the data fall below the model. The authors suggest scattering and changes in electronic structure may contribute.'}
            </p>
            <p>
              {zh
                ? '本页复算论文拟合式与单位换算，未重拟合原始光谱或重跑 TDDFT。2026 年 12 月 19 日，期刊页显示超过 2 万次访问、Altmetric 关注度分数 134。这些指标只反映关注度。'
                : 'This page evaluates the reported fits and unit conversions without refitting raw spectra or rerunning TDDFT. On 19 December 2026 the publisher displayed over 20,000 accesses and an Altmetric attention score of 134. These measure attention only.'}
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <a className={linkStyle} href="https://doi.org/10.3929/ethz-c-000807811">
                {zh ? 'ETH 数据存档' : 'ETH data archive'}
              </a>
              <a className={linkStyle} href={peerReview}>
                {zh ? '公开评审记录' : 'Peer review file'}
              </a>
              <a className={linkStyle} href="https://www.nature.com/articles/s41586-026-11387-6/metrics">
                {zh ? '期刊关注数据' : 'Journal metrics'}
              </a>
            </div>
          </>
        ),
      }}
    />
  )
}

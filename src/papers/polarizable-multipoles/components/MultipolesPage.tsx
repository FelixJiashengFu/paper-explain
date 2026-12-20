import { useState } from 'react'
import type { PaperPageProps } from '@/data/paperTypes'
import { MathFormula } from '@/components/MathFormula'
import { DataTable, Options, Slider, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { Plot, sample } from '../../_shared/Plot'
import { meta, sections, fullText, bibtex, supplement } from '../data/study'
import { forces, systems, variants, type Architecture } from '../data/forces'
import { benchmark, response } from '../engine/response'

function Dipole({ zh }: { zh: boolean }) {
  const [field, setField] = useState(0.75)
  const [alpha, setAlpha] = useState(1.2)
  const r = response(field, alpha)
  const x = Number(r.dipole.toFixed(4))
  const points = sample(-2.25, 2.25, 180, r.energy)
  if (!points.some(([v]) => v === x)) {
    points.push([x, r.minimum])
    points.sort(([a], [b]) => a - b)
  }
  return (
    <>
      <div className={labGrid + ' [&_figure_svg[role=img]_text[y="250"]]:translate-y-[5px]'}>
        <div className={panel}>
          <Slider
            label={zh ? '固定多极矩产生的场 E' : 'Field E from fixed multipoles'}
            value={field}
            min={-1}
            max={1}
            step={0.05}
            digits={2}
            onChange={setField}
          />
          <Slider
            label={zh ? '极化率 α' : 'Polarizability α'}
            value={alpha}
            min={0.5}
            max={2}
            step={0.1}
            digits={1}
            onChange={setAlpha}
          />
          <div className="rounded-xl bg-blue-500/10 px-3 py-2 font-mono-tech text-sm" aria-live="polite">
            <p>Δu* = {x.toFixed(3)}</p>
            <p>U* = {r.minimum.toFixed(4)}</p>
          </div>
        </div>
        <Plot
          title={
            zh ? '单轴极化能 U · 约化单位，纵轴局部放大' : 'Single-axis U · reduced units, cropped y-axis'
          }
          xLabel={zh ? '试探诱导偶极 Δu' : 'Trial induced dipole Δu'}
          xTicks={[-2.25, -1.5, -0.75, 0, 0.75, 1.5, 2.25]}
          yTicks={[-1, 0, 1, 2, 3]}
          cursor={x}
          curves={[
            { name: zh ? '总能量' : 'Total energy', points },
            {
              name: zh ? '零场参考' : 'Zero field',
              points: sample(-2.25, 2.25, 180, response(0, alpha).energy),
              dash: '5 5',
            },
          ]}
        />
      </div>
      <p>
        {zh
          ? '把场方向反转，最低点移到另一边，深度不变。把极化率加倍，抛物线变平，平衡偶极加倍。这里演示单个自由度的解析解，未拟合任何材料参数。'
          : 'Reverse the field. The minimum moves to the other side without changing depth. Doubling the polarizability flattens the curve and doubles the equilibrium dipole. This analytic single-coordinate example uses no fitted material parameters.'}
      </p>
    </>
  )
}

function Benchmarks({ zh }: { zh: boolean }) {
  const [arch, setArch] = useState<Architecture>('MACE')
  const [system, setSystem] = useState('0')
  const { rows, best } = benchmark(arch, Number(system))
  const labels = [
    '—',
    'q',
    'q + u',
    'q + u + Δq',
    'q + u + Δu',
    'q + u + Δq + Δu',
    'q + u + Q',
    'q + u + Q + Δq + Δu',
  ]
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <Options
          label={zh ? '短程架构' : 'Short-range architecture'}
          choices={(Object.keys(forces) as Architecture[]).map((a) => [a, a] as const)}
          value={arch}
          onChange={setArch}
        />
        <Options
          label={zh ? '体系' : 'System'}
          choices={systems.map((s, i) => [String(i), s] as const)}
          value={system}
          onChange={setSystem}
        />
      </div>
      <DataTable
        caption={
          zh
            ? '补充表 1 · 力的 RMSE，三次独立训练的均值 ± 样本标准差。高亮最低均值。'
            : 'Supplementary Table 1 · force RMSE, mean ± sample SD over three runs. Lowest mean highlighted.'
        }
        active={best}
        head={[
          zh ? '方案' : 'Model',
          zh ? '长程项' : 'Long-range terms',
          'RMSE / meV Å⁻¹',
          zh ? '相对基线降幅' : 'Reduction vs baseline',
        ]}
        rows={rows.map(({ mean, sd, reduction }, i) => [
          variants[i],
          labels[i],
          mean.toFixed(2) + ' ± ' + sd.toFixed(2),
          <div className="flex items-center gap-2 whitespace-nowrap">
            <span className="w-14">{reduction.toFixed(1)}%</span>
            <span className="h-2 w-24 rounded-full bg-slate-400/20">
              <span
                className="block h-full rounded-full bg-teal-600 dark:bg-teal-400"
                style={{ width: reduction + '%' }}
              />
            </span>
          </div>,
        ])}
      />
      <p>
        {zh
          ? '降幅按 1 − 新误差 / 原误差计算。切到 CACE 的 Au₂–MgO，加入偶极后误差由 7.85 增至 7.98 meV/Å。含诱导电荷的 -uiq 最低。各方案仅有三个随机种子，微小差别需要对照标准差。'
          : 'Reduction is one minus the ratio of new to baseline error. Choose CACE on Au₂–MgO. Adding dipoles raises the mean from 7.85 to 7.98 meV/Å. The -uiq variant with induced charges has the lowest mean. With just three seeds, read small differences alongside the standard deviations.'}
      </p>
      <p className="text-sm">
        {zh
          ? '原文图 1 附近写水体系最大降幅 69%。按补充表中 MACE 的 27.57 和 8.40 复算得 69.5%，本表保留一位小数。'
          : 'The text near Fig. 1 reports a maximum reduction of 69% for water. The tabulated MACE means 27.57 and 8.40 give 69.5% to one decimal place, as shown here.'}
      </p>
    </>
  )
}

export default function MultipolesPage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      related={[
        ['genice3-ice-generator', zh ? '冰晶结构与模拟' : 'Ice structures and simulations'],
        ['nmrpeak-elucidation', zh ? '核磁谱与分子结构' : 'NMR and molecular structure'],
      ]}
      content={{
        hierarchy: (
          <>
            <p>
              {zh
                ? '金二聚体吸附在氧化镁表面。若铝掺杂藏在表面下约 10 Å，短程模型可能看见几乎相同的局部结构，却要解释不同的吸附能。作者用局部描述符预测潜在电荷 q、偶极矩 u 和无迹四极矩 Q，再把各原子产生的电势相加。'
                : 'Consider a gold dimer on MgO. Aluminum dopants about 10 Å below the surface can change adsorption while leaving a short-range model with nearly identical local environments. Local descriptors predict latent charges q, dipoles u and traceless quadrupoles Q. Their potentials add across the system.'}
            </p>
            <MathFormula
              display
              tex={String.raw`\Phi_i\propto q_i\varphi-\mathbf u_i\!\cdot\!\nabla\varphi+\tfrac12 Q_i:\nabla\nabla\varphi`}
            />
            <p>
              {zh
                ? '式 (2)–(3) 用高斯平滑核 φ 分离短程贡献。远处三项分别按 1/r、1/r² 和 1/r³ 衰减。周期体系用倒空间求和。固定多极矩产生电势和场，再一次性算出诱导电荷 Δq 和诱导偶极 Δu，两者之间不反复迭代。'
                : 'Equations (2)–(3) use a Gaussian-smoothed kernel φ to separate short-range contributions. The far-field terms decay as 1/r, 1/r² and 1/r³. Periodic systems use a reciprocal-space sum. The fixed moments supply a potential and field for one update of induced charges Δq and dipoles Δu, without mutual iteration.'}
            </p>
          </>
        ),
        dipole: (
          <>
            <p>
              {zh
                ? '沿电场方向取一维截面。偶极与场对齐带来能量收益，极化本身需要能量。把式 (19) 中的极化率张量换成正标量 α，对 Δu 求导并令其为零。'
                : 'Take one axis along the field. Aligning a dipole lowers the energy, while polarizing it costs energy. Replace the polarizability tensor in Eq. (19) by a positive scalar α and set the derivative with respect to Δu to zero.'}
            </p>
            <MathFormula
              display
              tex={String.raw`U=-E\Delta u+\frac{(\Delta u)^2}{2\alpha},\qquad \partial_{\Delta u}U=-E+\frac{\Delta u}{\alpha}`}
            />
            <MathFormula display tex={String.raw`\Delta u^*=\alpha E,\qquad U^*=-\tfrac12\alpha E^2`} />
            <Dipole zh={zh} />
          </>
        ),
        benchmark: <Benchmarks zh={zh} />,
        limits: (
          <>
            <p>
              {zh
                ? '水、MAPbI₃ 和 HfO₂ 提供了超出力误差的检验。作者用偶极随原子位移的变化估算玻恩有效电荷，再考察红外响应。加入诱导偶极后，还能通过极化率变化估算拉曼谱。论文将拉曼结果定位为半定量，绝对强度仍需谨慎解释。'
                : 'Water, MAPbI₃ and HfO₂ provide tests beyond forces. The change in dipole with atomic displacement gives access to Born effective charges and infrared response. Induced dipoles also allow polarizability fluctuations for Raman predictions, which the authors describe as semi-quantitative.'}
            </p>
            <p>
              {zh
                ? '强电荷转移可能需要自洽迭代。把体相介质的均匀屏蔽近似用于界面也有局限。选读这篇 12 月新工作的原因在于，它把能量和力训练同可测的光谱联系起来。页面只重算解析响应和基准差值，未训练原子势或生成光谱。'
                : 'Strong charge transfer may require self-consistency, and homogeneous screening may break down at interfaces. This December study connects energy and force training to measurable spectra. The page recalculates analytic response and benchmark differences only. No potentials were trained or spectra generated.'}
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <a className={linkStyle} href={supplement}>
                {zh ? '补充材料 · 表 1' : 'Supplement · Table 1'}
              </a>
              <a className={linkStyle} href="https://github.com/ChengUCB/les">
                {zh ? '作者 LES 实现' : 'LES code'}
              </a>
              <a className={linkStyle} href="https://creativecommons.org/licenses/by/4.0/">
                CC BY 4.0
              </a>
            </div>
          </>
        ),
      }}
    />
  )
}

import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Study, Readings, DataTable, Options, Slider, panel, labGrid } from '../../_shared/Study'
import { Plot, sample } from '../../_shared/Plot'
import { meta, sections, bibtex, fullText } from '../data/study'
import { fragments, I, A, type Mode } from '../engine/fragments'

export default function BandGapPage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  const [m, setM] = useState(4)
  const [c, setC] = useState(1)
  const [q, setQ] = useState(1)
  const [mode, setMode] = useState<Mode>('minimum')
  const system = fragments(m, c, mode)
  const { k, integerGap, derivativeGap, curvature } = system
  const monomer = fragments(1, c, mode)
  const difference = fragments(m, c, 'uniform').energy(q) - monomer.energy(q)
  const fmt = (n: number) => n.toFixed(3)
  const caseNote =
    c === 0 || q === 0 || m === 1
      ? zh
        ? '两种分配的能量相同。'
        : 'Both allocations have equal energy.'
      : difference < 0
        ? zh
          ? '均分降低能量，凸曲线偏好离域。'
          : 'Sharing lowers the energy. Convexity favors delocalization.'
        : zh
          ? '局域能量更低。强制均分会抬高能量。'
          : 'Localization costs less. Enforcing equal sharing raises the energy.'
  return (
    <Study
      {...props}
      {...{ meta, sections, bibtex, fullText }}
      related={[
        ['quadratic-delocalization', zh ? '测量二次曲率' : 'Measuring curvature'],
        ['flat-plane-dft', zh ? '分数自旋与能隙' : 'Fractional spins and gaps'],
        ['capelle-birds-eye-dft', zh ? '密度泛函理论鸟瞰' : 'A bird’s-eye view of DFT'],
      ]}
      content={{
        charge: (
          <>
            <p>
              {zh
                ? '先把 M 个相同的分子片段放到无限远，忽略片段间相互作用。给整个体系加 q 个电子，负值表示移走电子。将 q 均分到 k 个片段，每个获得 q/k，剩下的 M−k 个保持中性。'
                : 'Start with M identical fragments at infinite separation. Add q electrons to the whole system, with negative q denoting removal. Distribute q over k fragments, leaving the remaining M−k neutral.'}
            </p>
            <MathFormula display tex={'F_k(q)=k\\,[E(N+q/k)-E(N)]'} />
            <p>
              {zh
                ? '为隔离曲率的作用，我们给单体指定示例电离能 I = 8 eV、电子亲和能 A = 2 eV，固定整数端点。令 u = |q|，加电子时 B = −A，移走时 B = I。在直线 Bu 上加二次项，可从原文式 (9)–(10) 推出下式。'
                : 'To isolate curvature, give every monomer the same illustrative I = 8 eV and A = 2 eV. Write u = |q| and choose B = −A for addition or I for removal. Adding a quadratic term to the straight line Bu gives this model based on Eqs. (9)–(10).'}
            </p>
            <MathFormula display tex={'F_k(q)=Bu-cu(1-u/k),\\qquad F_M-F_1=-cu^2(1-1/M)'} />
            <div className={labGrid}>
              <div className={panel}>
                <Slider label={zh ? '单元数 M' : 'Fragments M'} value={m} min={1} max={16} onChange={setM} />
                <Slider
                  label={zh ? '加入的电子数 q' : 'Added electrons q'}
                  value={q}
                  min={-1}
                  max={1}
                  step={0.05}
                  digits={2}
                  onChange={setQ}
                />
                <Slider
                  label={zh ? '二次项系数 c / eV' : 'Coefficient c / eV'}
                  value={c}
                  min={-2}
                  max={2}
                  step={0.1}
                  digits={1}
                  onChange={setC}
                />
                <Options
                  label={zh ? '分配规则' : 'Allocation'}
                  value={mode}
                  onChange={setMode}
                  choices={[
                    ['minimum', zh ? '最低能' : 'Minimum'],
                    ['uniform', zh ? '强制均分' : 'Force equal'],
                    ['localized', zh ? '局域' : 'Localize'],
                  ]}
                />
              </div>
              <div className="min-w-0 space-y-3">
                <Plot
                  title={zh ? '总能量变化 Fₖ / eV' : 'Energy change Fₖ / eV'}
                  xLabel={zh ? '移走 ← q → 加入' : 'Remove ← q → Add'}
                  xTicks={[-1, -0.5, 0, 0.5, 1]}
                  yTicks={[-4, 0, 4, 8, 10]}
                  cursor={q}
                  curves={[
                    { name: 'k = ' + k, points: sample(-1, 1, 200, system.energy) },
                    {
                      name: zh ? '孤立单元' : 'Monomer',
                      points: sample(-1, 1, 200, monomer.energy),
                      dash: '7 5',
                    },
                    {
                      name: zh ? '整数连线' : 'Linear reference',
                      points: [
                        [-1, I],
                        [0, 0],
                        [1, -A],
                      ],
                      dash: '2 5',
                    },
                  ]}
                />
                <figure>
                  <svg
                    viewBox="0 0 480 62"
                    role="img"
                    aria-label={zh ? '分配到各片段的电子数' : 'Electron change by fragment'}
                    className="w-full"
                  >
                    {Array.from({ length: m }, (_, i) => {
                      const amount = i < k ? q / k : 0
                      const width = 470 / m
                      return (
                        <g key={i} transform={'translate(' + (5 + i * width) + ',0)'}>
                          <rect
                            width={width - 3}
                            height={58}
                            y={2}
                            rx={6}
                            fill="currentColor"
                            opacity=".06"
                          />
                          <rect
                            width={width - 3}
                            height={Math.abs(amount) * 27}
                            y={31 - Math.max(0, amount) * 27}
                            rx={2}
                            className={amount < 0 ? 'fill-amber-500' : 'fill-blue-500'}
                          />
                        </g>
                      )
                    })}
                    <path d="M4 31H474" stroke="currentColor" strokeOpacity=".5" />
                  </svg>
                  <figcaption className="text-center text-xs">
                    {zh
                      ? '各片段的变化量（上正下负），分配到的每个片段为'
                      : 'Change per participating fragment (positive above, negative below)'}{' '}
                    {fmt(q / k)} e
                  </figcaption>
                </figure>
              </div>
            </div>
            <Readings
              items={[
                [zh ? '参与分配 k' : 'Participating k', String(k)],
                ['Fₖ / eV', fmt(system.energy(q))],
                ['F₁ / eV', fmt(monomer.energy(q))],
                ['F(M) − F(1) / eV', fmt(difference)],
              ]}
            />
            <p>
              {caseNote}{' '}
              {zh
                ? '最低能模式在 c = 0 时以均分为例。局域态可选任意一个片段，图中用第一个表示。'
                : 'At c = 0 the minimum mode illustrates equal sharing. Any one fragment can host the localized state. The diagram chooses the first.'}
            </p>
          </>
        ),
        size: (
          <>
            <p>
              {zh
                ? '把加入和移走一个电子的能量代入式 (1)，再用式 (2) 取 q = 0 点的两侧斜率差。这个模型中，两种能隙只相差 2c/k。均分时随着 M 增大，差值趋于零，极限值仍可能偏离输入的 6 eV。'
                : 'Evaluate Eq. (1) at q = ±1 and Eq. (2) from the two slopes at q = 0. The gaps differ by 2c/k in this model. Under equal sharing, the difference shrinks with M, yet the limiting gap can miss the input value of 6 eV.'}
            </p>
            <MathFormula display tex={'G_{\\rm int}=I-A-2c(1-1/k),\\quad G_{\\rm deriv}=I-A-2c'} />
            <div className={labGrid}>
              <div className={panel}>
                <Slider label={zh ? '单元数 M' : 'Fragments M'} value={m} min={1} max={16} onChange={setM} />
                <Options
                  label={zh ? '曲率预设' : 'Curvature presets'}
                  choices={[
                    ['1', zh ? '凸' : 'Convex'],
                    ['0', zh ? '线性' : 'Linear'],
                    ['-1', zh ? '凹' : 'Concave'],
                  ]}
                  value={String(c)}
                  onChange={(x) => setC(Number(x))}
                />
                <p className="text-sm">
                  {zh
                    ? '固定 c，实线按上方规则计算。将 c 调为负值，再比较最低能与强制均分。'
                    : 'The solid curve uses the allocation selected above. Try negative c and compare minimum energy with forced sharing.'}
                </p>
              </div>
              <Plot
                title={zh ? '基本能隙随尺寸变化 / eV' : 'Fundamental gap by size / eV'}
                xLabel="M"
                xTicks={[1, 4, 8, 12, 16]}
                yTicks={[2, 4, 6, 8, 10]}
                cursor={m}
                curves={[
                  {
                    name: zh ? '整数差分' : 'Integer',
                    points: sample(1, 16, 15, (j) => fragments(j, c, mode).integerGap),
                    markers: true,
                  },
                  {
                    name: zh ? '导数' : 'Derivative',
                    points: [
                      [1, derivativeGap],
                      [16, derivativeGap],
                    ],
                    dash: '7 4',
                  },
                  {
                    name: 'I − A',
                    points: [
                      [1, I - A],
                      [16, I - A],
                    ],
                    dash: '2 5',
                  },
                ]}
              />
            </div>
            <Readings
              items={[
                [zh ? '整数差分 / eV' : 'Integer / eV', fmt(integerGap)],
                [zh ? '导数能隙 / eV' : 'Derivative / eV', fmt(derivativeGap)],
                ['Δstraight / eV', fmt(integerGap - derivativeGap)],
                ['2c/k / eV', fmt(curvature)],
              ]}
            />
            <p>
              {zh
                ? '例如 c = 1 eV，均分到 4 个片段时，整数差分给出 4.5 eV，导数给出 4 eV。继续增加片段，曲率不断减小，但整数差分会趋近 4 eV。错误的初始斜率保留了下来。'
                : 'For c = 1 eV and four equally charged fragments, the integer gap is 4.5 eV and the derivative gap 4 eV. Increasing the fragment count flattens the curvature while driving the integer gap toward 4 eV. The initial slope error survives.'}
            </p>
          </>
        ),
        evidence: (
          <>
            <DataTable
              caption={
                zh
                  ? '原文图 3–4 · (H₁₆)ₘ 的定性观察'
                  : 'Figs. 3–4 · Qualitative observations for repeated H₁₆ units'
              }
              head={[zh ? '原图' : 'Figure', 'LDA', 'HF']}
              rows={[
                [
                  'Fig. 3 · M = 1–4',
                  zh
                    ? '曲线随 M 增大逐渐拉直，带电端点降低。'
                    : 'Increasing M straightens the curve and lowers charged endpoints.',
                  zh ? '不同 M 的曲线几乎重合。' : 'Curves for different M nearly coincide.',
                ],
                [
                  'Fig. 4 · M = 1–3',
                  zh ? '额外电子分布到多个单元。' : 'The added electron spreads over multiple units.',
                  zh ? '密度变化主要集中于一个单元。' : 'Density change is concentrated on one unit.',
                ],
              ]}
            />
            <p>
              {zh
                ? '作者将 16 个氢原子组成的链单元间隔 15 a.u. 排列，缩短至 5 a.u. 后图 3 的趋势仍保持。图 4 画的是空间差分密度。本页条形图只表示模型中的片段电荷。'
                : 'The authors placed chains of 16 hydrogen atoms 15 a.u. apart and reported no change in Fig. 3 on reducing that spacing to 5 a.u. Figure 4 shows a spatial density difference. The bars here represent only model fragment populations.'}
            </p>
          </>
        ),
        limits: (
          <>
            <p>
              {zh
                ? '原文式 (6)–(8) 区分非线性带来的 Δstraight 和交换关联导数不连续的贡献。此处没有计算 Kohn–Sham 轨道，无法从曲率直接读出轨道能隙。凹模型在自由分配时局域，若强制平移对称性，则也会走向表观线性。'
                : 'Equations (6)–(8) distinguish Δstraight from the exchange-correlation derivative discontinuity. No Kohn–Sham orbitals are computed here, so this curvature cannot supply the orbital gap. A concave model localizes when free but can also appear linear under imposed translational symmetry.'}
            </p>
            <p>
              {zh
                ? '编号沿用 arXiv:0708.3688v1。片段能量和带隙来自本页的对称二次模型，I、A 和 c 均为教学参数。原文没有给出这些拟合系数，页面也未重跑氢链计算。'
                : 'Numbering follows arXiv:0708.3688v1. Fragment energies and gaps use a symmetric quadratic illustration. I, A and c are teaching inputs. The paper supplies no such fitted coefficients and the hydrogen-chain calculations were not repeated.'}
            </p>
          </>
        ),
      }}
    />
  )
}

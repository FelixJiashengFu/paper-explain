import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { GlassButton } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import type { PaperPageProps } from '@/data/paperTypes'
import { density, fractionInBand, QZ_FITS, reweightW4, W4 } from '../engine/tae'

function ErrorLab({ lang, isDark }: PaperPageProps) {
  const zh = lang === 'zh'
  const [tolerance, setTolerance] = useState(1)
  const [center, setCenter] = useState(false)
  const colors = isDark ? ['#fbbf24', '#c4b5fd', '#5eead4'] : ['#a14f02', '#7041b6', '#08796b']
  const fits = QZ_FITS.map(fit => ({ ...fit, mu: center ? 0 : fit.mu }))
  const x = (error: number) => 218 + 6 * error
  const y = (p: number) => 150 - 800 * p

  return (
    <div className="sk-lab">
      <h3>{zh ? '减去平均偏差，预测能准多少？' : 'How much does removing the mean error help?'}</h3>
      <p>{zh
        ? '图 6 给出三种泛函在 def2-QZVP 基组下相对 W1-F12 的误差拟合。调节容差，看每条曲线有多少面积落在色带内。打开开关会从各自的误差中减去均值 μ，同时保留标准差 σ。'
        : 'Figure 6 fits errors relative to W1-F12 for three functionals with def2-QZVP. Adjust the tolerance to measure the area inside the band. The switch subtracts each mean μ while keeping its standard deviation σ fixed.'}</p>
      <div className="sk-pair">
        <div className="flex min-w-0 flex-col justify-center gap-2">
          <RangeSlider
            theme={isDark ? 'dark' : 'light'} label={(zh ? '容差' : 'Tolerance') + ' ±' + tolerance.toFixed(1) + ' kcal/mol'}
            min={0} max={10} step={0.5} value={tolerance} onChange={setTolerance} showValue={false}
          />
          <Switch
            theme={isDark ? 'dark' : 'light'} checked={center} onChange={setCenter}
            label={zh ? '减去各自的均值' : 'Subtract each mean'}
          />
          <div className="sk-table">
            <table className="tabular-nums">
              <thead>
                <tr>
                  <th>{zh ? '泛函' : 'Functional'}</th>
                  <th>{zh ? '原 μ' : 'Fit μ'}</th>
                  <th>σ</th>
                  <th>{zh ? '带内估计' : 'In band'}</th>
                </tr>
              </thead>
              <tbody>
                {fits.map((fit, i) => (
                  <tr key={fit.method}>
                    <td className="whitespace-nowrap">
                      <svg width="18" height="8" className="mr-1 inline-block" aria-hidden="true">
                        <path d="M0 4H18" stroke={colors[i]} strokeWidth={2.5} strokeDasharray={['5 3', '2 2', 'none'][i]} />
                      </svg>
                      {fit.method}
                    </td>
                    <td>{QZ_FITS[i].mu > 0 ? '+' : ''}{QZ_FITS[i].mu}</td>
                    <td>{fit.sigma}</td>
                    <td><strong>{(100 * fractionInBand(fit, tolerance)).toFixed(1)}%</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <svg className="sk-chart" viewBox="0 0 358 194" role="img"
            aria-label={zh ? '三种泛函的正态误差密度。色带表示所选容差，表中为积分结果。' : 'Normal error densities for three functionals. Shading shows the interval integrated in the table.'}
          >
            <rect x={x(-tolerance)} y={23} width={12 * tolerance} height={127} fill="var(--sk-accent)" opacity={0.16} />
            <g fill="var(--sk-muted)" fontSize="12">
              <text x="38" y="14">{zh ? '概率密度 (mol/kcal)' : 'Probability density (mol/kcal)'}</text>
              {[0, 0.05, 0.1, 0.15].map(p => (
                <g key={p}>
                  <path d={'M38 ' + y(p) + 'H338'} stroke="var(--sk-line)" />
                  <text x="31" y={y(p) + 4} textAnchor="end">{p.toFixed(2)}</text>
                </g>
              ))}
              <path d="M218 23V150" stroke="var(--sk-muted)" strokeDasharray="3 4" />
              {[-30, -20, -10, 0, 10, 20].map(e =>
                <text key={e} x={x(e)} y="168" textAnchor="middle">{e}</text>,
              )}
              <text x="188" y="189" textAnchor="middle">{zh ? '原子化能误差 (kcal/mol)' : 'TAE error (kcal/mol)'}</text>
            </g>
            {fits.map((fit, i) => (
              <polyline key={fit.method} fill="none" stroke={colors[i]} strokeWidth="2.4"
                strokeDasharray={['5 3', '2 2', 'none'][i]}
                points={Array.from({ length: 201 }, (_, j) => {
                  const e = -30 + j / 4
                  return x(e) + ',' + y(density(e, fit)).toFixed(2)
                }).join(' ')}
              />
            ))}
          </svg>
        </div>
      </div>
      <p>{zh
        ? '试试 ±1 kcal/mol。B97M-V 的带内比例估计从 3.9% 升到 12.6%。平移能修正系统偏差，却无法缩小 6.3 kcal/mol 的离散程度。'
        : 'Try ±1 kcal/mol. B97M-V’s estimated coverage rises from 3.9% to 12.6%. A shift corrects systematic bias but leaves the spread of 6.3 kcal/mol unchanged.'}</p>
      <p className="sk-source">{zh
        ? '原文 · 图 6，p. 9，μ、σ 的单位为 kcal/mol。推导 · 对正态拟合在 ±容差内积分，纵轴改用线性概率密度。没有逐条统计原始记录，曲线也未刻画远端离群点。'
        : 'Source · Fig. 6, p. 9. Both μ and σ are in kcal/mol. Derived · We integrate each fitted normal within the tolerance and plot linear probability density. These estimates use no individual records and omit the observed extreme outliers.'}</p>
    </div>
  )
}

function MixtureLab({ lang, isDark }: PaperPageProps) {
  const zh = lang === 'zh'
  const [multi, setMulti] = useState<number>(W4.multi)
  const mix = reweightW4(multi)
  const cases = multi / W4.count
  const percent = (v: number) => (100 * v).toFixed(1) + '%'

  return (
    <div className="sk-lab">
      <h3>{zh ? '换一批分子，Skala 的平均误差会变多少？' : 'How sensitive is Skala’s error to the test mix?'}</h3>
      <p>{zh
        ? '外部基准 W4-17 以三激发占比低于 10% 划为单参考组。这里的分组标准与 TAE25 的 6% 入选门槛不同。Skala-1.1 在 183 个单参考体系上的平均绝对误差（MAE）为 0.92，在另外 17 个多参考体系上为 4.61 kcal/mol。'
        : 'The external W4-17 benchmark defines the single-reference group by a triples share below 10%. This differs from the 6% TAE25 selection cutoff. Skala-1.1 gives a mean absolute error (MAE) of 0.92 kcal/mol for the 183 single-reference systems and 4.61 for the 17 multireference systems.'}</p>
      <MathFormula display tex="\mathrm{MAE}(n)=\frac{(200-n)\,0.92+n\,4.61}{200}" />
      <div className="sk-pair">
        <div>
          <RangeSlider
            theme={isDark ? 'dark' : 'light'} min={0} max={W4.count} step={1} value={multi} onChange={setMulti}
            label={zh ? '多参考体系数 n' : 'Multireference count n'}
          />
          <div className="sk-controls">
            <GlassButton size="sm" onClick={() => setMulti(W4.multi)}>{zh ? '恢复原分组' : 'Reset mix'}</GlassButton>
            <GlassButton size="sm" onClick={() => setMulti(4)}>{zh ? '试试 4 个' : 'Try 4'}</GlassButton>
          </div>
        </div>
        <div>
          <div className="sk-result" aria-live="polite">{mix.mae.toFixed(2)} kcal/mol</div>
          <p>{zh
            ? '多参考体系占样本的 ' + percent(cases) + '，贡献了总绝对误差的 ' + percent(mix.multiShare) + '。'
            : 'Multireference systems make up ' + percent(cases) + ' of the cases and contribute ' + percent(mix.multiShare) + ' of the total absolute error.'}</p>
        </div>
      </div>
      <p className="sk-source">{zh
        ? '原文 · Skala 扩展数据图 8a，p. 25。推导 · 固定两组已四舍五入的 MAE，只改变占比。原分组算得约 1.23 kcal/mol，其他比例是假设情景，没有重新训练或计算分子能量。'
        : 'Source · Skala, Extended Data Fig. 8a, p. 25. Derived · We hold the rounded subgroup MAEs fixed. The original mix recovers about 1.23 kcal/mol. Other mixes are hypothetical, with no retraining or molecular energy calculations.'}</p>
    </div>
  )
}

export function Tae({ lang, isDark }: PaperPageProps) {
  const zh = lang === 'zh'
  return (
    <>
      <div className="sk-block">
        <h3>{zh ? '把所有键都拆开，误差还会抵消吗？' : 'What happens to error cancellation when every bond breaks?'}</h3>
        <p>{zh
          ? '以水为例，把一个气相水分子拆成两个氢原子和一个氧原子，所需的电子能量就是这里的总原子化能（TAE）。原子与分子的成键环境相差很大，近似方法在两端的误差很难相互抵消。Skala 学习的目标之一，就是复现这种能量差。'
          : 'Take a gas-phase water molecule apart into two H atoms and one O atom. The electronic energy required is its total atomization energy (TAE). Isolated atoms share little chemical environment with the molecule, so approximate methods get little help from error cancellation. This difference is one of Skala’s learning targets.'}</p>
        <MathFormula display tex="\mathrm{TAE}(\mathrm{H_2O})=2E(\mathrm H)+E(\mathrm O)-E(\mathrm{H_2O})" />
        <div className="sk-pair">
          <div>
            <h4>{zh ? '从分子图到稳定结构' : 'From graphs to stable structures'}</h4>
            <p>{zh
              ? '作者枚举至多含 4 个非氢原子的分子图，对含 5 个非氢原子的分子补充采样。UFF 放置原子后，经 GFN2-xTB、r²SCAN-3c 和 B3LYP-D3(BJ)/def2-TZVPP 逐级优化、去重。只保留中性闭壳层、无虚频、单个共价片段的平衡结构，排除三重态能量更低的候选。'
              : 'The authors enumerated graphs up to four non-hydrogen atoms and sampled graphs with five. UFF placement preceded optimization and deduplication with GFN2-xTB, r²SCAN-3c and B3LYP-D3(BJ)/def2-TZVPP. Candidates had to be neutral, closed-shell, single covalent fragments with real vibrational frequencies. Lower-energy triplets were excluded.'}</p>
          </div>
          <div>
            <h4>{zh ? '为什么有氟，却没有 F₂？' : 'Why include fluorine but exclude F₂?'}</h4>
            <p>{zh
              ? '微扰三激发对 F₂ 原子化能的贡献超过 6%，提示 CCSD(T) 可能不够可靠。作者先用 6-31G(d) 小基组筛选，再用 W1-F12 复查，因为小基组往往低估这个比例。图 4a 中分布在约 2% 达峰，到 6% 截止。'
              : 'Perturbative triples account for over 6% of the TAE of F₂, warning that CCSD(T) may be unreliable. The authors screened with the small 6-31G(d) basis and checked again with W1-F12 because the smaller basis tends to underestimate this fraction. Figure 4a peaks near 2% and cuts off at 6%.'}</p>
            <MathFormula display tex="f_{(T)}=1-\frac{\mathrm{TAE}_{\rm CCSD}}{\mathrm{TAE}_{\rm CCSD(T)}}\leq 0.06" />
          </div>
        </div>
        <p className="sk-source">{zh
          ? '原文 · pp. 1–8，图 1–5、表 1。推导 · 水分子只作定义示例。图 5b 横轴为 B3LYP 能隙，纵轴为 W1w，多数点在对角线上方。这与正文所说的 B3LYP 倾向低估一致，图注却写成了高估。'
          : 'Source · pp. 1–8, Figs. 1–5 and Table 1. Derived · Water illustrates the definition. In Fig. 5b the W1w gaps (vertical) mostly lie above the B3LYP gaps (horizontal). This supports the text’s account of underestimation by B3LYP, contrary to the caption.'}</p>
      </div>
      <div className="sk-block">
        <h3>{zh ? '给合格结构标上参考能量' : 'Assigning a reference energy'}</h3>
        <p>{zh
          ? 'W1-F12 分别外推 Hartree–Fock、价电子 CCSD-F12b 相关能和微扰三激发，再加核芯–价电子相关修正 ΔCV。把双 ζ 和三 ζ 的结果代入下式，消去 A，就得到各自的完备基组极限。三项按顺序使用 α = 5、3.67、3.22。'
          : 'W1-F12 extrapolates Hartree–Fock, valence CCSD-F12b correlation and perturbative triples separately, then adds the core–valence correction ΔCV. Substituting double- and triple-zeta results eliminates A and gives each complete-basis limit. The corresponding exponents α are 5, 3.67 and 3.22.'}</p>
        <div className="sk-pair">
          <div><MathFormula display tex="E_L=E_\infty+A/L^\alpha" /></div>
          <div><MathFormula display tex="E_\infty=\frac{3^\alpha E_3-2^\alpha E_2}{3^\alpha-2^\alpha}" /></div>
        </div>
        <p>{zh
          ? '论文引用了 W4-11 上 137 项的独立检验。W1-F12 相对 W4 的平均绝对偏差为 0.51 kcal/mol，去掉 W4 中超出 CCSD(T) 的贡献后降至 0.32。这两个数描述该基准的平均表现，无法保证每条标注都在 1 kcal/mol 以内。'
          : 'The paper cites a separate test on 137 W4-11 energies. W1-F12’s mean absolute deviation from W4 was 0.51 kcal/mol, falling to 0.32 after removing contributions beyond CCSD(T) from W4. Neither average guarantees that each label lies within 1 kcal/mol.'}</p>
        <p className="sk-source">{zh
          ? '原文 · pp. 4–5、9。第二式由第一式推导。QCSchema 中 tae@w1-f12 的单位为 hartree。与实验值比较还需考虑相对论、自旋–轨道、对角 Born–Oppenheimer 和零点振动修正。'
          : 'Source · pp. 4–5, 9. The second equation follows from the first. QCSchema stores tae@w1-f12 in hartree. Experimental comparison requires relativistic, spin–orbit, diagonal Born–Oppenheimer and zero-point vibrational corrections.'}</p>
      </div>
      <ErrorLab lang={lang} isDark={isDark} />
      <div className="sk-block">
        <h3>{zh ? '73,040 个公开标签怎样进入 Skala？' : 'Where do the 73,040 public labels fit into Skala?'}</h3>
        <p>{zh
          ? '公开的 TAE25 有 54.9% 的分子不含碳。作者去掉与 W4-17、GMTKN55 重叠的原子化反应，再按 99% 和 1% 划分训练与验证集。Skala 还使用多片段结构和源自 GDB9 的较大分子。它的完整 TAE 数据有 121,321 条，排除测试重叠和留出数据后有 118,485 条参与训练。'
          : 'In public TAE25, 54.9% of molecules contain no carbon. After removing atomization reactions shared with W4-17 and GMTKN55, the authors split the data into 99% training and 1% validation. Skala also uses multi-fragment structures and larger GDB9-derived molecules. Its broader TAE set contains 121,321 labels, of which 118,485 enter training after test overlap and holdouts are removed.'}</p>
        <p className="sk-note">{zh
          ? 'Skala-1.1 在 730 条 TAE25 留出数据上的 MAE 为 0.36 kcal/mol。要判断它遇到训练筛选之外的分子会怎样，还得看外部基准。'
          : 'Skala-1.1 achieves a MAE of 0.36 kcal/mol on 730 held-out TAE25 examples. An external benchmark can probe molecules outside those selection criteria.'}</p>
        <p className="sk-source">{zh ? '原文 · TAE25 p. 5，Skala pp. 17–18、23–24、38，扩展数据图 6–7、附录 C.1。' : 'Sources · TAE25 p. 5. Skala pp. 17–18, 23–24, 38, Extended Data Figs. 6–7 and Appendix C.1.'}</p>
      </div>
      <MixtureLab lang={lang} isDark={isDark} />
    </>
  )
}

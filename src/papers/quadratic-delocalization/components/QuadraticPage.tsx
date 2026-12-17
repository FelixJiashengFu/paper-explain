import { useState } from 'react'
import type { PaperPageProps } from '@/data/paperTypes'
import { MathFormula } from '@/components/MathFormula'
import { Study, DataTable, Readings, Options, Slider, labGrid, panel, linkStyle } from '../../_shared/Study'
import { Plot, sample } from '../../_shared/Plot'
import { meta, sections, bibtex, fullText } from '../data/study'
import {
  series,
  fit,
  halfElectron,
  methods,
  molecules,
  grid,
  type Method,
  type Species,
} from '../engine/curvature'

function scale(values: number[]) {
  const lo = Math.min(...values),
    hi = Math.max(...values)
  const step = 10 ** Math.floor(Math.log10(hi - lo) - 1)
  const start = Math.floor(lo / step - 1) * step
  const interval = Math.ceil((hi + step - start) / (4 * step)) * step
  return Array.from({ length: 5 }, (_, i) => Number((start + i * interval).toFixed(5)))
}

export default function QuadraticPage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  const [species, setSpecies] = useState<Species>('H₂O')
  const [method, setMethod] = useState<Method>('PBE')
  const [probe, setProbe] = useState(10)
  const row = series(species, method)
  const { slope, intercept, r2 } = fit(row.f)
  const model = halfElectron(row.ip, row.f)
  const x = probe / 20
  const ticks = [0, 0.25, 0.5, 0.75, 1]
  const xLabel = zh ? '移走的电子数 x' : 'Electrons removed x'
  const label = species + ' · ' + method
  const decimal = (n: number) => n.toFixed(5)
  const residual = model.residuals[probe - 1]
  return (
    <Study
      {...props}
      {...{ meta, sections, bibtex, fullText }}
      related={[
        ['band-gap-localization', zh ? '局域误差与带隙' : 'Localization and gaps'],
        ['flat-plane-dft', zh ? '氢原子的双平面' : 'Hydrogen flat plane'],
        ['dm21-fractional-electron-functional', 'DM21'],
      ]}
      content={{
        fit: (
          <>
            <p>
              {zh
                ? '从 N 电子体系移走 x 个电子。以同一方法计算的两个整数端点作直线，记它们的能量差为 I。作者在式 (4) 中把实际能量变化除以 xI，得到无量纲离域函数 f(x)。如果能量严格沿直线变化，f(x) 处处等于 1。'
                : 'Remove x electrons from an N-electron system. Draw the line joining integer energies from the same method, with energy difference I. In Eq. (4) the actual energy change divided by xI defines f(x). Exact linear interpolation would give f(x) = 1 throughout.'}
            </p>
            <MathFormula display tex={'I=E(N-1)-E(N),\\qquad f(x)=\\frac{E(N-x)-E(N)}{xI}'} />
            <div className={labGrid}>
              <div className={panel}>
                <Options
                  label={zh ? '分子' : 'Molecule'}
                  choices={molecules.map((m) => [m, m] as const)}
                  value={species}
                  onChange={setSpecies}
                />
                <label className="block text-sm">
                  {zh ? '电子结构方法' : 'Electronic structure method'}
                  <select
                    className="mt-1 block w-full rounded-xl border border-slate-400/60 bg-white px-3 py-2 dark:bg-slate-900"
                    value={method}
                    onChange={(e) => setMethod(e.target.value as Method)}
                  >
                    {methods.map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </label>
                <Options
                  label={zh ? '快速对照' : 'Quick comparison'}
                  choices={[
                    ['PBE', 'PBE'],
                    ['HF', 'HF'],
                    ['rCAM-B3LYP', 'rCAM-B3LYP'],
                  ]}
                  value={method}
                  onChange={setMethod}
                />
              </div>
              <Plot
                title={label + ' · f(x)'}
                xLabel={xLabel}
                xTicks={ticks}
                yTicks={scale([...row.f, 1, intercept, intercept + slope])}
                cursor={x}
                curves={[
                  {
                    name: zh ? '补充数据' : 'SI samples',
                    points: grid.map((t, i) => [t, row.f[i]]),
                    markers: true,
                  },
                  {
                    name: 'ax + b',
                    points: [
                      [0, intercept],
                      [1, intercept + slope],
                    ],
                    dash: '8 4',
                  },
                  {
                    name: 'f = 1',
                    points: [
                      [0, 1],
                      [1, 1],
                    ],
                    dash: '3 4',
                  },
                ]}
              />
            </div>
            <Readings
              items={[
                [zh ? '斜率 a' : 'Slope a', decimal(slope)],
                [zh ? '截距 b' : 'Intercept b', decimal(intercept)],
                ['R²', r2?.toFixed(6) ?? '—'],
                ['I / eV', decimal(row.ip)],
              ]}
            />
            <p>
              {zh
                ? '蓝点来自补充材料的 19 个分数占据数。橙线用这些点自由拟合，不强制穿过 (1,1)。x = 0 时原式为 0/0，图中只有拟合外推。斜率的绝对值衡量主要的曲率贡献，R² 只衡量点有多接近拟合线。'
                : 'The blue points come from 19 fractional occupations in the SI. The orange fit leaves the intercept free and need not pass through (1,1). At x = 0 the definition gives 0/0, so only the fit is extrapolated there. The slope magnitude measures the leading curvature contribution. R² measures how closely the samples follow a line.'}
            </p>
            <DataTable
              caption={zh ? '原始工作表 V–X 列与浏览器复算' : 'Workbook columns V–X and browser fit'}
              head={[zh ? '来源' : 'Source', 'a', 'b', 'R²']}
              rows={[
                [zh ? '原表' : 'SI', ...[row.slope, row.intercept, row.r2].map((v) => v.toFixed(8))],
                [zh ? '复算' : 'Refit', slope.toFixed(8), intercept.toFixed(8), r2?.toFixed(8)],
              ]}
            />
          </>
        ),
        half: (
          <>
            <p>
              {zh
                ? '如果只允许增加一次分数电荷计算，就选 x = ½。把 f(1) = 1 作为约束，直线变成 1 + a(x−1)。代回式 (4) 并减去 xI，就得到下面的二次误差。此处的 a 只由中点决定，与上面的自由拟合不同。'
                : 'With one extra calculation, choose x = ½. Constrain the line to f(1) = 1 so it takes the form 1 + a(x−1). Substitute into Eq. (4) and subtract xI to obtain the quadratic error below. This a comes from the midpoint alone, independently of the fit above.'}
            </p>
            <MathFormula display tex={'a_{1/2}=2[1-f(1/2)],\\qquad \\delta E_{1/2}(x)=I a_{1/2}x(x-1)'} />
            <div className={labGrid}>
              <div className={panel}>
                <p className="font-medium">
                  {label} · x = {x.toFixed(2)}
                </p>
                <Slider
                  label={zh ? '采样点序号' : 'Sample number'}
                  value={probe}
                  min={1}
                  max={19}
                  onChange={setProbe}
                />
                <p className="font-mono-tech text-sm">
                  f(x) = {row.f[probe - 1].toFixed(6)}
                  <br />
                  a½ = {decimal(model.a)}
                </p>
                <p className="text-sm">
                  {zh
                    ? '蓝点为 xI[f(x)−1]。中点必然重合，移动到两侧检验未参与估算的点。'
                    : 'Blue points show xI[f(x)−1]. The midpoint must match. Move to either side to test held-out points.'}
                </p>
              </div>
              <Plot
                title={zh ? '相对整数连线的偏差 / eV' : 'Deviation from the integer chord / eV'}
                xLabel={xLabel}
                xTicks={ticks}
                yTicks={scale([0, ...model.measured])}
                cursor={x}
                curves={[
                  {
                    name: zh ? '由原始 f(x) 换算' : 'From SI f(x)',
                    points: grid.map((t, i) => [t, model.measured[i]]),
                    markers: true,
                  },
                  {
                    name: zh ? '半电子估算' : 'Midpoint estimate',
                    points: sample(0, 1, 100, model.predict),
                    dash: '7 4',
                  },
                ]}
              />
            </div>
            <Readings
              items={[
                [zh ? '原始偏差 / eV' : 'SI error / eV', decimal(model.measured[probe - 1])],
                [zh ? '二次估算 / eV' : 'Quadratic / eV', decimal(model.predict(x))],
                [zh ? '残差 / meV' : 'Residual / meV', (residual * 1000).toFixed(3)],
                [zh ? '最大绝对残差 / meV' : 'Max |residual| / meV', (model.maxError * 1000).toFixed(3)],
              ]}
            />
            <p>
              {zh
                ? '以水为例，移走半个电子后，PBE 的能量比自身整数连线低约 1.403 eV，HF 高约 0.615 eV。前者偏好分摊电荷，后者偏好局域。参照线也由所选方法计算，所以曲率小并不能保证电离能准确。'
                : 'For water at half ionization, PBE lies about 1.403 eV below its integer chord and HF about 0.615 eV above. The former favors sharing charge, the latter localization. Because each method supplies its own reference endpoints, small curvature alone cannot establish an accurate ionization energy.'}
            </p>
          </>
        ),
        chain: (
          <>
            <p>
              {zh
                ? '下表固定当前方法，沿反式共轭多烯序列逐行复算。原图 5 以乙烯为基准，这里同时列出带符号的斜率，便于发现变号。点击分子名可切换上方两张图。'
                : 'Keep the method fixed and refit each trans-polyene. Figure 5 normalizes to ethene. The signed slopes below also reveal sign changes. Select a molecule to update both plots above.'}
            </p>
            <DataTable
              caption={method + ' · pc-2 · ' + (zh ? '六种多烯' : 'Six polyenes')}
              head={[zh ? '分子' : 'Molecule', 'a', 'a / a(C₂H₄)', 'f(½)', 'I / eV']}
              active={molecules.indexOf(species) - 1}
              rows={molecules.slice(1).map((m) => {
                const r = series(m, method)
                const a = fit(r.f).slope
                return [
                  <button
                    className={linkStyle + ' cursor-pointer'}
                    onClick={() => {
                      setSpecies(m)
                      document.getElementById('fit')?.scrollIntoView()
                    }}
                  >
                    {m}
                  </button>,
                  decimal(a),
                  (a / series('C₂H₄', method).slope).toFixed(3),
                  decimal(r.f[9]),
                  decimal(r.ip),
                ]
              })}
            />
            <p>
              {zh
                ? 'PBE 的 a 从 0.3665 降至 0.2797。HF 则从 −0.1500 降至 −0.3530，绝对值反而增大。作者讨论了电荷分散和强相关这两种可能的影响，没有从有限链直接外推无限长极限。'
                : 'PBE falls from 0.3665 to 0.2797. HF moves from −0.1500 to −0.3530, increasing in magnitude. The authors discuss both charge spreading and strong correlation and leave the infinite-chain limit open.'}
            </p>
          </>
        ),
        limits: (
          <>
            <p>
              {zh
                ? '水使用 aug-pc-4，多烯使用 pc-2。对阴离子要额外检查弥散函数。原图 4 中 PBE 对 F⁻ 使用 t-aug-pc-4 时，在 x 约 0.2 以前出现 f(x) 约为零的平台，单条直线会漏掉这一段。'
                : 'Water uses aug-pc-4 and the polyenes use pc-2. Anions need an additional check for diffuse functions. In Fig. 4, PBE with t-aug-pc-4 on F⁻ yields a plateau near f(x) = 0 up to x ≈ 0.2. A single line misses it.'}
            </p>
            <p>
              {zh
                ? '公式与图号取自 arXiv:1808.02770v2。Hait 与 Head-Gordon 的'
                : 'Equation and figure numbering follows arXiv:1808.02770v2. Hait and Head-Gordon’s'}{' '}
              <a
                className={linkStyle}
                href="https://doi.org/10.1021/acs.jpclett.8b02417.s001"
                target="_blank"
                rel="noreferrer"
              >
                {zh ? '补充数据表' : 'supporting workbook'}
              </a>{' '}
              ·{' '}
              <a className={linkStyle} href="https://creativecommons.org/licenses/by-nc/4.0/">
                CC BY-NC 4.0
              </a>{' '}
              ·{' '}
              {zh
                ? '选取七张表的 A–X 列并转为 JSON，重新拟合、绘图及计算残差。未重跑 Q-Chem。'
                : 'Columns A–X of seven sheets were converted to JSON for refitting, plotting and residual analysis. Q-Chem was not rerun.'}
            </p>
          </>
        ),
      }}
    />
  )
}

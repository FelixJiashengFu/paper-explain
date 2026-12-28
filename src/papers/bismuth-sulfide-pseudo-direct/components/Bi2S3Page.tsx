import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Plot, sample } from '../../_shared/Plot'
import { DataTable, Readings, Slider, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { bibtex, fullText, meta, sections } from '../data/study'
import {
  effectiveRateAt,
  lifetimeFromRate,
  lifetimeGain,
  lossRateFromReduction,
  reservoirFraction,
} from '../engine/pseudoDirect'

// Illustrative assumptions used on this page only. They are not fitted or
// measured values from the paper.
const K_BRIGHT = 1e8 // s⁻¹, bright-state loss rate
const T_REF = 300 // K
const T_MIN = 80
const T_MAX = 400

function formatLifetime(seconds: number) {
  if (seconds >= 1) return seconds.toPrecision(3) + ' s'
  if (seconds >= 1e-3) return (seconds * 1e3).toPrecision(3) + ' ms'
  if (seconds >= 1e-6) return (seconds * 1e6).toPrecision(3) + ' µs'
  return (seconds * 1e9).toPrecision(3) + ' ns'
}

function Paths({ zh }: { zh: boolean }) {
  const [deltaEv, setDeltaEv] = useState(0.05)
  const [temperature, setTemperature] = useState(T_REF)
  const [logRatio, setLogRatio] = useState(4)
  const lifetimeRatio = 10 ** logRatio
  const kReservoir = K_BRIGHT / lifetimeRatio
  const fraction = reservoirFraction(deltaEv, temperature)
  const rate = effectiveRateAt(deltaEv, temperature, K_BRIGHT, kReservoir)
  const rateRef = effectiveRateAt(deltaEv, T_REF, K_BRIGHT, kReservoir)
  const lifetime = lifetimeFromRate(rate)
  const lifetimeRef = lifetimeFromRate(rateRef)
  const curve = sample(T_MIN, T_MAX, 64, (t) =>
    Math.log10(lifetimeFromRate(effectiveRateAt(deltaEv, t, K_BRIGHT, kReservoir))),
  )
  const ceiling = Math.log10(1 / kReservoir)
  return (
    <>
      <p>
        {zh
          ? '许多半导体存在一个此消彼长（trade-off）：吸光越强的材料，激发态电荷往往也复合得越快。硫化铋（bismuth sulfide, Bi₂S₃）薄膜被作者称为“伪直接半导体（pseudo-direct semiconductor）”：材料里有两条能量非常接近的电子路径。主路径吸收光很强；能量略低的第二条路径吸收较弱，却允许电荷以更慢的速率复合。'
          : 'Many semiconductors face a trade-off: the more strongly a material absorbs light, the faster its excited charges tend to recombine. The authors describe bismuth sulfide (Bi₂S₃) thin films as a pseudo-direct semiconductor: two electronic paths lie very close in energy. The main path absorbs light strongly, while the slightly lower-energy second path absorbs more weakly but lets charges recombine more slowly.'}
      </p>
      <MathFormula
        display
        tex={String.raw`\frac{N_{\mathrm R}}{N_{\mathrm B}}=g\,\exp\!\left(\frac{\Delta E}{k_{\mathrm B}T}\right),\qquad f_{\mathrm R}=\frac{r}{1+r}`}
      />
      <p>
        {zh
          ? '把两条路径简化为亮态 B 与储库态 R：设两者能量差为 ΔE，储库态相对亮态的多重度之比为 g，热平衡时布居比 r = g exp(ΔE / k_B T)，储库占比 f_R = r/(1+r)。下方滑块的区间、默认值以及 k_Bright = 10⁸ s⁻¹ 都是本页的说明性假设（illustrative assumptions used here），不是论文的实测参数；论文与新闻稿没有给出本页所用的具体 ΔE、k_Bright 和 k_Reservoir。'
          : 'Treat the two paths as a bright state B and a reservoir state R: with energy gap ΔE and degeneracy ratio g, the thermal population ratio is r = g exp(ΔE / k_B T) and the reservoir fraction is f_R = r/(1+r). The slider ranges, default values and k_Bright = 10⁸ s⁻¹ are illustrative assumptions used here, not parameters measured in the paper; the paper and news release do not report these specific values.'}
      </p>
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '两条路径的能量差 ΔE (eV)' : 'Energy gap between the paths ΔE (eV)'}
            value={deltaEv}
            min={0.02}
            max={0.2}
            step={0.005}
            digits={3}
            onChange={setDeltaEv}
          />
          <Slider
            label={zh ? '温度 T (K)' : 'Temperature T (K)'}
            value={temperature}
            min={T_MIN}
            max={T_MAX}
            step={5}
            digits={0}
            onChange={setTemperature}
          />
          <Slider
            label={zh ? 'log₁₀(储库态／亮态寿命比)' : 'log₁₀(reservoir / bright lifetime ratio)'}
            value={logRatio}
            min={2}
            max={5}
            step={0.1}
            digits={1}
            onChange={setLogRatio}
          />
        </div>
        <Plot
          title={zh ? '有效寿命随温度的变化（log₁₀ 标度）' : 'Effective lifetime versus temperature (log₁₀ scale)'}
          xLabel={zh ? '温度 T (K)' : 'Temperature T (K)'}
          xTicks={[80, 160, 240, 320, 400]}
          yTicks={[-8, -7, -6, -5, -4, -3]}
          cursor={temperature}
          curves={[
            {
              name: zh ? '有效寿命 τ_eff' : 'Effective lifetime τ_eff',
              points: curve,
            },
            {
              name: zh ? '储库态寿命上限 1/k_R' : 'Reservoir ceiling 1/k_R',
              points: [
                [T_MIN, ceiling],
                [T_MAX, ceiling],
              ],
              dash: '2 5',
            },
          ]}
        />
      </div>
      <div aria-live="polite">
        <Readings
          items={[
            [zh ? '储库占比 f_R' : 'Reservoir fraction f_R', (fraction * 100).toFixed(1) + '%'],
            [zh ? '有效寿命 τ_eff' : 'Effective lifetime τ_eff', formatLifetime(lifetime)],
            [zh ? '相对 300 K 的速率' : 'Rate vs 300 K', (rate / rateRef).toFixed(2) + ' ×'],
            [zh ? '300 K 的有效寿命' : 'Lifetime at 300 K', formatLifetime(lifetimeRef)],
          ]}
        />
      </div>
      <p>
        {zh
          ? '在示范取值 ΔE = 0.05 eV、寿命比 τ_R/τ_B = 10⁴（即 k_Bright/k_Reservoir = 10⁴）下：300 K 时 f_R ≈ 87.4%，有效寿命约 79 ns；冷到 100 K 时 f_R ≈ 99.7%，有效寿命约 3.2 µs。图中虚线是储库态寿命上限 1/k_Reservoir：温度越低，r 指数增大，有效寿命越贴近这条上限。这些数字全部来自说明性假设，只用来演示两能级模型的行为。'
          : 'With the illustrative values ΔE = 0.05 eV and lifetime ratio τ_R/τ_B = 10⁴ (that is, k_Bright/k_Reservoir = 10⁴): at 300 K, f_R ≈ 87.4% and the effective lifetime is about 79 ns; at 100 K, f_R ≈ 99.7% and the effective lifetime is about 3.2 µs. The dashed line marks the reservoir ceiling 1/k_Reservoir: the colder the sample, the larger r grows exponentially and the closer the effective lifetime sits to that ceiling. All these numbers come from the illustrative assumptions and only demonstrate how the two-level model behaves.'}
      </p>
    </>
  )
}

function Reservoir({ zh }: { zh: boolean }) {
  return (
    <>
      <p>
        {zh
          ? '为什么低能态能保护电荷？作者给出的图像是“储库（reservoir）”：电荷大量停留在能量略低的第二条路径对应的状态中，只有很小一部分回到能够快速复合的亮态，因此复合被拖慢。'
          : 'Why does the low-energy state protect charges? The picture the authors give is a reservoir: most charges sit in the state that belongs to the slightly lower-energy second path, and only a small fraction returns to the bright state that recombines quickly, so recombination is slowed down.'}
      </p>
      <p>
        {zh
          ? '若亮态与储库态的损失速率分别为 k_Bright 与 k_Reservoir，两态布居由 r 决定，观测到的有效损失速率就是两者的加权平均：'
          : 'If the bright and reservoir states lose charge at rates k_Bright and k_Reservoir, and their populations are set by r, the observed effective loss rate is their weighted average:'}
      </p>
      <MathFormula
        display
        tex={String.raw`k_{\mathrm{eff}}=(1-f_{\mathrm R})\,k_{\mathrm B}+f_{\mathrm R}\,k_{\mathrm R}=\frac{k_{\mathrm B}+k_{\mathrm R}\,r}{1+r}`}
      />
      <p>
        {zh
          ? '因为 k_Reservoir 远小于 k_Bright，降温使 r 增大、f_R 上升，k_eff 就由接近 k_Bright 被压向 k_Reservoir。多数半导体降温时电荷损失加速；Bi₂S₃ 的实验结果相反——降温时更多电荷进入储库，损失变慢。作者用超快太赫兹光谱（ultrafast terahertz spectroscopy）从室温一直测到接近绝对零度，追踪电荷损失随时间的变化。'
          : 'Because k_Reservoir is much smaller than k_Bright, cooling raises r and f_R, pushing k_eff from near k_Bright towards k_Reservoir. Most semiconductors lose charge faster when cooled; Bi₂S₃ behaves the other way round: on cooling more charge enters the reservoir and the loss slows down. The authors used ultrafast terahertz spectroscopy from room temperature down to near absolute zero to track how the charge loss evolves in time.'}
      </p>
      <DataTable
        caption={
          zh
            ? '牛津大学新闻稿（2026-12-02）与 Crossref 记录的要点'
            : 'Key points from the Oxford news release (2 December 2026) and Crossref'
        }
        head={[zh ? '观察' : 'Observation', zh ? '含义' : 'Implication']}
        rows={
          zh
            ? [
                ['两条能量非常接近的电子路径', '主路径强吸光，第二条路径允许更慢的复合'],
                ['电荷大量停留在低能态', '低能态像“储库”，保护电荷免于快速复合'],
                ['降温时更多电荷进入储库', '损失变慢，与多数半导体降温加速损失相反'],
                ['室温下损失速率降低约 75%', '相对同等强吸光的传统半导体，寿命约 ×4'],
              ]
            : [
                ['Two electronic paths very close in energy', 'The main path absorbs strongly; the second path allows slower recombination'],
                ['Charges accumulate in the low-energy state', 'The low-energy state acts as a reservoir that protects charges'],
                ['Cooling moves more charge into the reservoir', 'Loss slows down, opposite to most semiconductors'],
                ['Room-temperature loss rate about 75% lower', 'About 4× longer lifetime than equally strong absorbers'],
              ]
        }
      />
    </>
  )
}

function Compare({ zh }: { zh: boolean }) {
  const [reduction, setReduction] = useState(0.75)
  const pct = Math.round(reduction * 100)
  const rateRatio = lossRateFromReduction(reduction)
  const gain = lifetimeGain(reduction)
  const atReported = Math.abs(reduction - 0.75) < 0.005
  return (
    <>
      <p>
        {zh
          ? '新闻稿给出的核心数字是：室温下，与同等强吸光的传统半导体相比，Bi₂S₃ 的电荷损失速率降低约 75%。把降幅记作 x，速率比就是 1 − x；若损失近似一阶过程，等效载流子寿命 τ = 1/k，寿命倍数恰好是 1/(1 − x)。x = 0.75 给出速率 0.25 倍、寿命 4 倍。'
          : 'The headline number in the news release is that, at room temperature, Bi₂S₃ loses charge about 75% more slowly than conventional semiconductors with equally strong absorption. Writing the reduction as x, the rate ratio is 1 − x; if the loss is roughly first order, the effective carrier lifetime τ = 1/k, so the lifetime gain is exactly 1/(1 − x). A cut of x = 0.75 gives a rate ratio of 0.25 and a lifetime four times longer.'}
      </p>
      <MathFormula
        display
        tex={String.raw`x=0.75\ \Rightarrow\ \frac{k'}{k}=1-x=0.25,\qquad \frac{\tau'}{\tau}=\frac{1}{1-x}=4`}
      />
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '电荷损失降幅 x (%)' : 'Charge-loss reduction x (%)'}
            value={pct}
            min={0}
            max={95}
            step={1}
            digits={0}
            onChange={(value) => setReduction(value / 100)}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '电荷损失降幅 x' : 'Loss reduction x', pct + '%'],
                [zh ? '速率比 k′/k' : 'Rate ratio k′/k', rateRatio.toFixed(2)],
                [zh ? '寿命倍数 τ′/τ' : 'Lifetime gain τ′/τ', gain.toFixed(2) + ' ×'],
                [zh ? '报道值' : 'Reported point', '75% → 4.00 ×'],
              ]}
            />
          </div>
        </div>
        <DataTable
          caption={
            zh
              ? '降温时的电荷损失：Bi₂S₃ 与常规半导体（第三行为说明性对照）'
              : 'Charge loss on cooling: Bi₂S₃ versus a conventional semiconductor (third row is a schematic contrast)'
          }
          head={[
            zh ? '情形' : 'Case',
            zh ? '降温时电荷损失' : 'Loss on cooling',
            zh ? '速率比 k′/k' : 'Rate ratio k′/k',
            zh ? '寿命变化 τ′/τ' : 'Lifetime τ′/τ',
          ]}
          rows={[
            [
              zh ? 'Bi₂S₃ · 报道值（室温，降幅 75%）' : 'Bi₂S₃ · reported (room T, 75% cut)',
              zh ? '更慢' : 'Slower',
              '0.25',
              '4.00 ×',
            ],
            [
              zh ? `Bi₂S₃ · 当前滑块（${pct}%）` : `Bi₂S₃ · current slider (${pct}%)`,
              rateRatio < 1 ? (zh ? '更慢' : 'Slower') : zh ? '不变' : 'Unchanged',
              rateRatio.toFixed(2),
              gain.toFixed(2) + ' ×',
            ],
            [
              zh ? '常规半导体（示意，非本文数据）' : 'Conventional semiconductor (schematic, not data here)',
              zh ? '更快' : 'Faster',
              '> 1',
              '< 1 ×',
            ],
          ]}
          active={atReported ? 0 : 1}
        />
      </div>
      <p>
        {zh
          ? '把滑块拖到 75% 时，读数给出速率 0.25 倍、寿命 4 倍，与报道值一致；再往上拖，寿命倍数增长得越来越快（95% 已对应 20 倍）。需要注意，这是“损失速率”的对比，不是电池效率的对比：原文没有报告器件效率，本页也没有做这种换算。'
          : 'At 75% the readings return a rate ratio of 0.25 and a lifetime gain of 4, matching the reported point; pushing higher makes the lifetime gain grow quickly (95% already corresponds to 20×). Note that this compares loss rates, not solar-cell efficiencies: the paper reports no device efficiency, and no such conversion is made here.'}
      </p>
    </>
  )
}

function Limits({ zh }: { zh: boolean }) {
  return (
    <>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          {zh
            ? '这只是机理演示，不是做好的太阳能电池。新闻稿明确说明，此项工作展示的是材料与光物理机制，而不是一个可用的光伏器件。'
            : 'This is a mechanism demonstration, not a finished solar cell. The news release states explicitly that the work demonstrates a material and photophysical mechanism rather than a working photovoltaic device.'}
        </li>
        <li>
          {zh
            ? '“损失速率降低约 75%”是与同等强吸光的传统半导体相比的室温结果；它不是光电转换效率的提升，也不能直接读成“电池效率 ×4”。'
            : 'The “about 75% lower loss rate” is a room-temperature comparison with conventional semiconductors of equally strong absorption. It is not a gain in power conversion efficiency and should not be read as “4× better cells”.'}
        </li>
        <li>
          {zh
            ? '除光伏外，作者指出这类长寿命电荷还可用于太阳能燃料（solar fuels），但同样需要界面与器件层面的验证；本页的新闻依据没有给出具体燃料或效率数据。'
            : 'Beyond photovoltaics, the authors note that such long-lived charges could also serve solar fuels, but that also needs validation at the interface and device level; the news-based material used here gives no specific fuel or efficiency data.'}
        </li>
        <li>
          {zh
            ? '本页的模型与取值：两能级模型假设电荷在亮态与储库态之间按玻尔兹曼因子分配，忽略了真实能带结构、态密度细节和可能的中间态。k_Bright = 10⁸ s⁻¹、寿命比 10²–10⁵、ΔE = 0.02–0.20 eV 与 80–400 K 的扫描范围均为本页的说明性假设（illustrative assumptions used here），不是论文的拟合结果。'
            : 'Model and values on this page: the two-level model assumes charges partition between bright and reservoir states by a Boltzmann factor and ignores the real band structure, density-of-states details and possible intermediate states. k_Bright = 10⁸ s⁻¹, lifetime ratios 10²–10⁵, ΔE = 0.02–0.20 eV and the 80–400 K scan are illustrative assumptions used here, not fits from the paper.'}
        </li>
        <li>
          {zh
            ? '这项工作由牛津大学与武汉大学合作完成（新闻稿 2026-12-02）；论文发表于 Nature 659, 76–82（2026-10-28），采用 CC BY 4.0 许可。本页只做模型复算，没有重做太赫兹实验或拟合原始数据。'
            : 'The work is a collaboration between the University of Oxford and Wuhan University (news release, 2 December 2026); the paper appeared in Nature 659, 76–82 (28 October 2026) under CC BY 4.0. This page only recomputes the model; it does not repeat the terahertz experiments or fit raw data.'}
        </li>
      </ul>
      <p>
        {zh ? '原文与新闻稿见 ' : 'Original article and news release: '}
        <a className={linkStyle} href={fullText} target="_blank" rel="noreferrer">
          Nature
        </a>
        {zh ? '。' : '.'}
      </p>
    </>
  )
}

export default function Bi2S3Page(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      related={[
        ['graphene-magnetophotoelectric', zh ? '石墨烯的磁光电效应' : 'Magnetophotoelectric effect in graphene'],
        ['dielectric-capacitor-decoupling', zh ? '介电电容的去耦合' : 'Dielectric capacitor decoupling'],
      ]}
      content={{
        paths: <Paths zh={zh} />,
        reservoir: <Reservoir zh={zh} />,
        compare: <Compare zh={zh} />,
        limits: <Limits zh={zh} />,
      }}
    />
  )
}

import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Plot, sample } from '../../_shared/Plot'
import { DataTable, Options, Readings, Slider, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { bibtex, fullText, meta, sections } from '../data/study'
import {
  hermansOrder,
  hotspotReduction,
  strengthFromEfficiency,
  strengthGain,
} from '../engine/cellulose'

// Reported tensile strengths, MPa.
const ALIGNED = 436
const HYBRID = 553
// Krenchel in-plane random efficiency <cos^4 theta> = 3/8.
const RANDOM_ETA = 3 / 8
const RANDOM_STRENGTH = strengthFromEfficiency(ALIGNED, RANDOM_ETA)
const ETA_CURVE = sample(RANDOM_ETA, 1, 50, (e) => strengthFromEfficiency(ALIGNED, e))
const HOTSPOT_CURVE = sample(1, 5, 80, (r) => hotspotReduction(r))
const RELATIVE_GAIN = strengthGain(ALIGNED, HYBRID)

function Alignment({ zh }: { zh: boolean }) {
  const [eta, setEta] = useState(RANDOM_ETA)
  const [cos2, setCos2] = useState(1 / 3)
  const strength = strengthFromEfficiency(ALIGNED, eta)
  const f = hermansOrder(cos2)
  const preset: 'random' | 'aligned' | 'custom' =
    eta === RANDOM_ETA ? 'random' : eta === 1 ? 'aligned' : 'custom'
  const rows = [
    [
      zh ? '随机取向（面内随机）' : 'Random in-plane',
      RANDOM_ETA.toFixed(3),
      RANDOM_STRENGTH.toFixed(1),
      zh ? '本页按 436 × 3/8 估算' : 'Estimated here as 436 × 3/8',
    ],
    [
      zh ? '取向细菌纤维素（未添加）' : 'Aligned bacterial cellulose',
      '1.000',
      ALIGNED.toFixed(0),
      zh ? '报道实测，最高值' : 'Reported measurement, highest',
    ],
    [
      zh ? '+ 氮化硼纳米片（杂化）' : '+ boron nitride nanosheets',
      '—',
      HYBRID.toFixed(0),
      zh ? '报道实测，约 +27%' : 'Reported measurement, ≈ +27%',
    ],
    [
      zh ? '本页设定（η = ' + eta.toFixed(3) + '）' : 'This page (η = ' + eta.toFixed(3) + ')',
      eta.toFixed(3),
      strength.toFixed(1),
      zh ? '按 436 × η 估算' : 'Estimated here as 436 × η',
    ],
  ]
  return (
    <>
      <p>
        {zh
          ? '细菌纤维素（bacterial cellulose）在普通培养里是随机交织的纳米纤丝网络。论文用“动态生物合成（dynamic biosynthesis）”：在旋转生物反应器（rotating bioreactor）中控制流体运动，引导产纤维素细菌的游动方向，使纤维素纳米纤丝沿流向排列，得到取向的细菌纤维素片。取向片的拉伸强度最高 436 MPa。'
          : 'Bacterial cellulose normally grows as a random mesh of nanofibrils. This work uses dynamic biosynthesis: a rotating bioreactor controls the fluid motion and steers the swimming of cellulose-producing bacteria, so the nanofibrils line up along the flow and form an aligned bacterial cellulose sheet. The aligned sheet reaches a tensile strength of up to 436 MPa.'}
      </p>
      <p>
        {zh
          ? '取向为什么能变强？把纤丝想成受力方向上的“纤维”：完全沿受力方向时效率为 1；面内随机时，Krenchel 取向效率 η = ⟨cos⁴θ⟩ = 3/8 = 0.375，强度按同一比例打折。436 MPa × 3/8 ≈ 163.5 MPa，这就是取向与面内随机之间约 2.67 倍差距的来源。另一个常用指标是 Hermans 取向因子 f：三维完全随机时 ⟨cos²θ⟩ = 1/3、f = 0，完全取向时 f = 1。'
          : 'Why does alignment add strength? Treat each fibril as a fibre loaded along its axis: perfect alignment gives efficiency 1, while in-plane random fibrils give the Krenchel efficiency η = ⟨cos⁴θ⟩ = 3/8 = 0.375, discounting strength by the same factor. 436 MPa × 3/8 ≈ 163.5 MPa is where the factor of about 2.67 between aligned and random in-plane comes from. The other common metric is the Hermans orientation factor f: three-dimensional random gives ⟨cos²θ⟩ = 1/3 and f = 0, perfect alignment gives f = 1.'}
      </p>
      <MathFormula
        display
        tex={String.raw`\begin{aligned}\eta &= \langle\cos^{4}\theta\rangle, \qquad \eta_{\text{rand}} = \tfrac{3}{8}\\[4pt]E(\eta) &= \eta\,E_{\text{aligned}}, \qquad E(1) = 436\ \mathrm{MPa}\\[4pt]f &= \frac{3\langle\cos^{2}\theta\rangle - 1}{2}\end{aligned}`}
      />
      <div className={labGrid}>
        <div className={panel}>
          <Options
            label={zh ? '快捷取向状态' : 'Quick alignment state'}
            value={preset}
            onChange={(v) => {
              if (v === 'random') setEta(RANDOM_ETA)
              else if (v === 'aligned') setEta(1)
              else setEta(0.7)
            }}
            choices={[
              ['random', zh ? '随机面内 η = 3/8' : 'Random in-plane η = 3/8'],
              ['aligned', zh ? '完全取向 η = 1' : 'Aligned η = 1'],
              ['custom', zh ? '自定义 η = 0.70' : 'Custom η = 0.70'],
            ]}
          />
          <Slider
            label={zh ? '取向效率 η = ⟨cos⁴θ⟩' : 'Alignment efficiency η = ⟨cos⁴θ⟩'}
            value={eta}
            min={RANDOM_ETA}
            max={1}
            step={0.005}
            digits={3}
            onChange={setEta}
          />
          <Slider
            label={zh ? '⟨cos²θ⟩（Hermans 因子用）' : '⟨cos²θ⟩ (for the Hermans factor)'}
            value={cos2}
            min={0}
            max={1}
            step={0.01}
            digits={2}
            onChange={setCos2}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '有效强度 436 × η' : 'Effective strength 436 × η', strength.toFixed(1) + ' MPa'],
                [zh ? '相对随机面内' : 'vs random in-plane', (eta / RANDOM_ETA).toFixed(2) + ' ×'],
                [zh ? 'Hermans 取向因子 f' : 'Hermans orientation factor f', f.toFixed(2)],
                [zh ? '距 +BN 杂化' : 'Gap to +BN hybrid', (HYBRID - strength).toFixed(1) + ' MPa'],
              ]}
            />
          </div>
        </div>
        <Plot
          title={zh ? '有效拉伸强度 436 × η (MPa)' : 'Effective tensile strength 436 × η (MPa)'}
          xLabel={zh ? '取向效率 η = ⟨cos⁴θ⟩' : 'Alignment efficiency η = ⟨cos⁴θ⟩'}
          xTicks={[0.375, 0.5, 0.625, 0.75, 0.875, 1]}
          yTicks={[0, 100, 200, 300, 400, 500, 600]}
          cursor={eta}
          curves={[
            { name: zh ? '436 × η' : '436 × η', points: ETA_CURVE },
            {
              name: zh ? '随机面内 163.5 MPa' : 'Random in-plane 163.5 MPa',
              points: [
                [RANDOM_ETA, RANDOM_STRENGTH],
                [1, RANDOM_STRENGTH],
              ],
              dash: '2 5',
            },
            {
              name: zh ? '+BN 杂化 553 MPa' : '+BN hybrid 553 MPa',
              points: [
                [RANDOM_ETA, HYBRID],
                [1, HYBRID],
              ],
              dash: '9 5',
            },
          ]}
        />
      </div>
      <DataTable
        caption={
          zh
            ? '取向与杂化的强度对照：随机取向与本页设定两行是按 Krenchel 模型估算的说明性数值，其余两行是报道的实测强度'
            : 'Strength comparison: the random and “this page” rows are illustrative Krenchel estimates; the other two rows are reported measurements'
        }
        head={
          zh
            ? ['状态', 'η = ⟨cos⁴θ⟩', '强度 (MPa)', '来源']
            : ['State', 'η = ⟨cos⁴θ⟩', 'Strength (MPa)', 'Source']
        }
        rows={rows}
        active={preset === 'random' ? 0 : preset === 'aligned' ? 1 : 3}
      />
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '本页的说明性模型：用 Krenchel 效率 η = ⟨cos⁴θ⟩ 把取向度换算成强度折扣，并假设强度与 η 成正比。给定公开事实只报告取向样品最高 436 MPa，没有给出随机取向样品的实测强度；163.5 MPa 只是 436 × 3/8 的说明性数值，不是论文数据。'
          : 'Illustrative model used here: the Krenchel efficiency η = ⟨cos⁴θ⟩ converts alignment into a strength discount, assuming strength scales linearly with η. The public facts given here report only the 436 MPa maximum for aligned samples and no measured strength for random samples; 163.5 MPa is simply 436 × 3/8, an illustrative number, not data from the paper.'}
      </p>
    </>
  )
}

function Hybrid({ zh }: { zh: boolean }) {
  return (
    <>
      <p>
        {zh
          ? '第二个提升来自“长的时候加料”：论文在细菌生长过程中引入二维的氮化硼（boron nitride）纳米片，得到纳米片插层的取向细菌纤维素杂化材料，拉伸强度约 553 MPa。对照最强的未添加样品（取向细菌纤维素，436 MPa），强度提高约 27%。'
          : 'The second boost comes from adding a guest during growth: boron nitride nanosheets are introduced while the bacteria grow, producing a hybrid in which two-dimensional sheets are intercalated into the aligned bacterial cellulose. Its tensile strength is about 553 MPa, roughly 27% above the strongest unmodified sample (aligned bacterial cellulose, 436 MPa).'}
      </p>
      <MathFormula
        display
        tex={String.raw`\begin{aligned}\Delta\sigma_{\text{rel}} &= \frac{\sigma_{\text{hybrid}} - \sigma_{\text{aligned}}}{\sigma_{\text{aligned}}}\\[4pt]&= \frac{553 - 436}{436} = \frac{117}{436} \approx 0.268 = 26.8\%\end{aligned}`}
      />
      <DataTable
        caption={zh ? '436 MPa 到 553 MPa 的加法（数值来自公开事实）' : 'The arithmetic from 436 MPa to 553 MPa (numbers from the public facts)'}
        head={
          zh
            ? ['项目', '强度 (MPa)', '相对 436 MPa']
            : ['Quantity', 'Strength (MPa)', 'Relative to 436 MPa']
        }
        rows={[
          [
            zh ? '取向细菌纤维素（未添加）' : 'Aligned bacterial cellulose, unmodified',
            ALIGNED.toFixed(0),
            '1.000',
          ],
          [
            zh ? '掺氮化硼纳米片杂化' : 'Hybrid with boron nitride nanosheets',
            '≈ ' + HYBRID.toFixed(0),
            (HYBRID / ALIGNED).toFixed(3) + ' ×',
          ],
          [
            zh ? '绝对增量' : 'Absolute gain',
            '+' + (HYBRID - ALIGNED).toFixed(0),
            '—',
          ],
          [
            zh ? '相对增量（本页复算）' : 'Relative gain (recomputed here)',
            '—',
            '+' + (RELATIVE_GAIN * 100).toFixed(1) + '%',
          ],
        ]}
      />
      <p>
        {zh
          ? '本页复算 (553 − 436)/436 = 117/436 ≈ 26.8%，四舍五入就是新闻里说的“约 27%”，与报道一致。注意这个 27% 是“掺氮化硼的杂化样品”相对“最强的未添加样品”的差距，不是相对随机取向样品的差距。'
          : 'The recomputation gives (553 − 436)/436 = 117/436 ≈ 26.8%, which rounds to the “nearly 27%” quoted in the news. Note that this 27% compares the boron-nitride hybrid with the strongest unmodified sample, not with a random sample.'}
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '本页的说明：给定公开事实没有给出氮化硼的添加量、片径、界面结合表征，也没有说明加入纳米片后取向度是否改变。因此这里不把 436 → 553 MPa 拆成“取向贡献”和“纳米片贡献”，27% 只整体记为添加纳米片带来的提升。'
          : 'Note on scope: the public facts given here do not report the boron nitride loading, sheet size, interfacial characterisation, or whether adding the sheets changes the alignment. The 436 → 553 MPa step is therefore not split into an alignment part and a nanosheet part; 27% is recorded simply as the gain from adding the sheets.'}
      </p>
    </>
  )
}

function Heat({ zh }: { zh: boolean }) {
  const [ratio, setRatio] = useState(3)
  const [baseRise, setBaseRise] = useState(30)
  const fraction = hotspotReduction(ratio)
  const rise = baseRise * fraction
  return (
    <>
      <p>
        {zh
          ? '第三个数字是热：掺杂后的杂化材料散热速率是对照样品的 3 倍。稳态一维热流满足 q = −k∇T；若器件发热功率相同，把有效热导率 k 提高到 r 倍，热点相对环境的温升 ΔT 就降为 1/r。3 倍对应温升降到三分之一，降幅 66.7%。'
          : 'The third number is heat: the hybrid dissipates heat three times faster than the control. In steady one-dimensional conduction q = −k∇T; for the same heat load, raising the effective conductivity k by a factor r cuts the hotspot temperature rise ΔT to 1/r. Three times the conductivity means one third of the rise, a 66.7% reduction.'}
      </p>
      <MathFormula
        display
        tex={String.raw`q=-k\,\nabla T,\qquad \Delta T_{\text{hotspot}}\propto\frac{1}{k},\qquad \frac{\Delta T(r)}{\Delta T_0}=\frac{1}{r}`}
      />
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '导热提升倍数 r = k / k₀' : 'Conductivity boost r = k / k₀'}
            value={ratio}
            min={1}
            max={5}
            step={0.05}
            digits={2}
            onChange={setRatio}
          />
          <Slider
            label={zh ? '对照热点温升 ΔT₀ (K)' : 'Control hotspot rise ΔT₀ (K)'}
            value={baseRise}
            min={5}
            max={60}
            step={1}
            digits={0}
            onChange={setBaseRise}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '导热倍数 r' : 'Conductivity boost r', ratio.toFixed(2) + ' ×'],
                [zh ? '热点温升 ΔT = ΔT₀ / r' : 'Hotspot rise ΔT = ΔT₀ / r', rise.toFixed(1) + ' K'],
                [zh ? '温升占对照' : 'Rise vs control', (fraction * 100).toFixed(1) + '%'],
                [zh ? '相对对照降幅' : 'Reduction vs control', ((1 - fraction) * 100).toFixed(1) + '%'],
              ]}
            />
          </div>
        </div>
        <Plot
          title={zh ? '热点温升 ÷ 对照温升 = 1 / r' : 'Hotspot rise ÷ control rise = 1 / r'}
          xLabel={zh ? '导热提升倍数 r = k / k₀' : 'Conductivity boost r = k / k₀'}
          xTicks={[1, 2, 3, 4, 5]}
          yTicks={[0, 0.25, 0.5, 0.75, 1]}
          cursor={ratio}
          curves={[
            { name: zh ? 'ΔT / ΔT₀ = 1 / r' : 'ΔT / ΔT₀ = 1 / r', points: HOTSPOT_CURVE },
            {
              name: zh ? '报道值 3× → 1/3' : 'Reported 3× → 1/3',
              points: [
                [1, 1 / 3],
                [5, 1 / 3],
              ],
              dash: '9 5',
            },
          ]}
        />
      </div>
      <p>
        {zh
          ? '收益是递减的：r 从 1 提到 2，温升砍半（100% → 50%）；从 2 提到 3，只再降 16.7 个百分点（50% → 33.3%）；从 3 提到 5 也只到 20%。把 ΔT₀ 从 30 K 调到 60 K，比例不变，只是绝对温差翻倍。'
          : 'The returns diminish: going from r = 1 to 2 halves the rise (100% → 50%); going from 2 to 3 removes only another 16.7 percentage points (50% → 33.3%); going from 3 to 5 reaches just 20%. Changing ΔT₀ from 30 K to 60 K leaves the fractions unchanged and only doubles the absolute temperature difference.'}
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '本页的说明性模型：报道用“散热速率是对照的 3 倍”来表述，这里近似为“等效热导率 ×3、热流不变、只走一维稳态导热”，才得到温升按 1/r 缩放。给定公开事实没有给出热导率的具体数值（W/(m·K)）、样品厚度或测试方法；ΔT₀ 也是本页的说明性假设。'
          : 'Illustrative model used here: the report says heat dissipation is three times faster than the control, approximated here as three times the effective conductivity, with unchanged heat load and one-dimensional steady conduction, which is what yields the 1/r scaling. The public facts given here give no conductivity value in W/(m·K), no sample thickness and no measurement method; ΔT₀ is also an illustrative assumption.'}
      </p>
    </>
  )
}

function Limits({ zh }: { zh: boolean }) {
  return (
    <>
      <DataTable
        caption={zh ? '时间线与本页定位' : 'Timeline and the role of this page'}
        head={zh ? ['时间', '事件'] : ['Date', 'Event']}
        rows={[
          [
            '2025-07-01',
            zh
              ? '论文正式发表于 Nature Communications 16, 5825（期刊正式发表日期）'
              : 'Paper formally published in Nature Communications 16, 5825',
          ],
          [
            '2026-12-17',
            zh
              ? 'ScienceDaily 等媒体报道，重新进入公众视野'
              : 'Covered by ScienceDaily and others, bringing it back into the news',
          ],
          [
            '2026-12-27',
            zh
              ? '本页以材料专题补充的形式加入：复算强度提升与 1/k 散热模型'
              : 'This page adds it as a materials-topic supplement and recomputes the strength gain and the 1/k heat model',
          ],
        ]}
      />
      <ul className="list-disc space-y-2 pl-5">
        <li>
          {zh
            ? '公开事实给出的硬数字是：取向细菌纤维素片 436 MPa、掺氮化硼纳米片杂化约 553 MPa（较最强未添加样品高约 27%）、散热速率 3 倍，以及柔韧、可折叠、透明、可生物降解。膜厚、密度、取向分布、氮化硼含量与批次一致性都没有给出。'
            : 'The hard numbers in the public facts are 436 MPa for aligned bacterial cellulose, about 553 MPa for the boron nitride hybrid (roughly 27% over the strongest unmodified sample), threefold faster heat dissipation, and a flexible, foldable, transparent, biodegradable film. Thickness, density, orientation distribution, boron nitride loading and batch consistency are not given.'}
        </li>
        <li>
          {zh
            ? '报道列出的潜在用途包括包装、纺织、结构件、电子、储能与热管理；这些目前都是展望，公开事实没有给出相应器件的演示数据。'
            : 'Potential uses listed in the reports are packaging, textiles, structural parts, electronics, energy storage and thermal management. All are outlooks; the public facts give no device demonstrations.'}
        </li>
        <li>
          {zh
            ? '可被追问的点：氮化硼纳米片本身通常不可生物降解，“可生物降解”指的是纤维素基体还是含纳米片的整体？纳米片会不会拖慢降解、或影响回收？报道没有回答。'
            : 'A question worth asking: boron nitride nanosheets are not normally biodegradable themselves. Does “biodegradable” refer to the cellulose matrix or to the whole sheet-containing material? Could the sheets slow degradation or complicate recycling? The reports do not say.'}
        </li>
        <li>
          {zh
            ? '放大问题：旋转生物反应器里有剪切与供氧梯度，培养体积放大后取向度和 436/553 MPa 能否保持，公开事实没有说明；作为结构件还需要刚度、耐湿、抗疲劳等数据。'
            : 'Scale-up: a rotating bioreactor has shear and oxygen gradients. Whether alignment and the 436/553 MPa strengths survive in larger volumes is not stated in the public facts, and stiffness, moisture stability and fatigue data would be needed for structural use.'}
        </li>
        <li>
          {zh
            ? '“散热速率 3 倍”不等于“热导率一定 3 倍”，更不等于“器件温度降到三分之一”。本页的 1/k 缩放是说明性模型，真实的散热还取决于几何、对流与界面热阻。'
            : '“Three times faster heat dissipation” does not prove the conductivity is exactly threefold, and certainly does not mean device temperature drops to one third. The 1/k scaling here is illustrative; real heat spreading depends on geometry, convection and interfacial resistance.'}
        </li>
        <li>
          {zh
            ? '另一条路线对照：'
            : 'Compare another route: '}
          <a className={linkStyle} href="#/paper/transparent-densified-wood">
            {zh ? '透明致密化木材' : 'transparent densified wood'}
          </a>
          {zh
            ? ' 对木材做“减法”再自致密化，本页让细菌在流动中“加法”长出取向纤丝；两篇都指向透明、柔韧、高比强度的纤维素薄膜，但一条是化学处理，一条是生物合成，成熟度也不同。'
            : ' thins wood chemically and lets it self-densify, whereas this paper grows aligned fibrils by biosynthesis under flow. Both target transparent, flexible, strong cellulose films, but one is chemical processing and the other biological growth, with different maturity.'}
        </li>
      </ul>
      <p>
        {zh ? '论文原文见 ' : 'The paper is at '}
        <a className={linkStyle} href="https://www.nature.com/articles/s41467-025-60242-1" target="_blank" rel="noreferrer">
          Nature Communications 16, 5825
        </a>
        {zh
          ? '（CC BY-NC-ND 4.0）。本页没有重做培养、取向表征或热测试，只对公开数字做算术与量级模型复算。'
          : ' (CC BY-NC-ND 4.0). This page repeats neither the growth experiments, the alignment characterisation nor the thermal tests; it only recomputes the public numbers with arithmetic and order-of-magnitude models.'}
      </p>
    </>
  )
}

export default function CellulosePage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      related={[
        ['transparent-densified-wood', zh ? '透明致密化木材' : 'Transparent densified wood'],
        ['gifters-trustworthy-materials-ai', zh ? '可信材料 AI 与自主实验室' : 'Trustworthy materials AI'],
      ]}
      content={{
        alignment: <Alignment zh={zh} />,
        hybrid: <Hybrid zh={zh} />,
        heat: <Heat zh={zh} />,
        limits: <Limits zh={zh} />,
      }}
    />
  )
}

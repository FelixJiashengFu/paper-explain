import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Plot, sample } from '../../_shared/Plot'
import { DataTable, Options, Readings, Slider, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { bibtex, fullText, meta, sections } from '../data/study'
import {
  SUCCINYL_GROUP,
  dsFromGain,
  porosity,
  specificStrength,
  succinylationMassGain,
  transmittance,
} from '../engine/wood'

// Illustrative comparison values (typical literature figures, not measurements from the paper).
const REFS = {
  al: { label: { zh: '铝', en: 'Aluminium' }, strength: 310, density: 2.7 },
  nylon: { label: { zh: '尼龙', en: 'Nylon' }, strength: 80, density: 1.14 },
  pp: { label: { zh: '聚丙烯', en: 'Polypropylene' }, strength: 35, density: 0.9 },
} as const
type RefKey = keyof typeof REFS
const REF_ORDER: RefKey[] = ['al', 'nylon', 'pp']

// Beer-Lambert scattering model, illustrative per-um scattering coefficients.
const GAIN_CURVE = sample(0, 3, 60, (x) => succinylationMassGain(x) * 100)

function Chemistry({ zh }: { zh: boolean }) {
  const [ds, setDs] = useState(1)
  const gain = succinylationMassGain(ds)
  return (
    <>
      <p>
        {zh
          ? '轻木（balsa）由纤维素、半纤维素（hemicellulose）和木质素（lignin）组成。论文用一系列化学浴选择性去除木质素与半纤维素，保留纤维素骨架；再用琥珀酰化（succinylation）把琥珀酰基接到骨架的羟基上，经丙酮和水冲洗后在空气中自然干燥。得到的薄膜透明、柔韧，全程没有机械压缩。'
          : 'Balsa wood is built from cellulose, hemicellulose and lignin. The paper uses a sequence of chemical baths to remove lignin and hemicellulose selectively and keep the cellulose scaffold. Succinylation then attaches succinyl groups to the hydroxyls of that scaffold, and after rinsing with acetone and water the sample dries in air. The resulting film is transparent and flexible, and no mechanical pressing is used at any stage.'}
      </p>
      <p>
        {zh
          ? '琥珀酰化会改变纤维素的化学计量：每接上一个琥珀酰基（按 C₄H₄O₃ 计，100.07 g/mol），相对一个脱水葡萄糖单元（C₆H₁₀O₅，162.14 g/mol）的质量增益就是 100.07/162.14 ≈ 0.617。按理想化学计量，DS = 1 时质量增益为 0.617（61.7%）。'
          : 'Succinylation changes the stoichiometry of cellulose. Each attached succinyl group (counted as C₄H₄O₃, 100.07 g/mol) adds 100.07/162.14 ≈ 0.617 of the mass of one anhydroglucose unit (C₆H₁₀O₅, 162.14 g/mol). Under ideal stoichiometry, DS = 1 gives a mass gain of 0.617, or 61.7%.'}
      </p>
      <MathFormula
        display
        tex={String.raw`\Delta m(\mathrm{DS})=\mathrm{DS}\cdot\frac{M(\mathrm{C_4H_4O_3})}{M(\mathrm{C_6H_{10}O_5})}=\mathrm{DS}\cdot\frac{100.07}{162.14}\approx 0.617\,\mathrm{DS}`}
      />
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '琥珀酰化度 DS' : 'Succinylation degree DS'}
            value={ds}
            min={0}
            max={3}
            step={0.05}
            digits={2}
            onChange={setDs}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '取代度 DS' : 'Substitution DS', ds.toFixed(2)],
                [zh ? '质量增益' : 'Mass gain', (gain * 100).toFixed(1) + '%'],
                [zh ? '每个 AGU 增重' : 'Gain per AGU', (ds * SUCCINYL_GROUP).toFixed(1) + ' g/mol'],
                [zh ? '由增益反算 DS' : 'DS from gain', dsFromGain(gain).toFixed(2)],
              ]}
            />
          </div>
        </div>
        <Plot
          title={zh ? '每 100 g 纤维素的质量增益 (%)' : 'Mass gain per 100 g of cellulose (%)'}
          xLabel={zh ? '琥珀酰化度 DS' : 'Succinylation degree DS'}
          xTicks={[0, 0.5, 1, 1.5, 2, 2.5, 3]}
          yTicks={[0, 50, 100, 150, 200]}
          cursor={ds}
          curves={[{ name: zh ? '质量增益' : 'Mass gain', points: GAIN_CURVE }]}
        />
      </div>
      <p>
        {zh
          ? '把滑块拖到 DS = 1，读数为 61.7%；拉到 DS = 3 时增益约 185%。反过来，知道增重也能反算取代度（右下的“由增益反算 DS”与滑块值一致，用来核对换算）。'
          : 'At DS = 1 the reading is 61.7%; at DS = 3 the gain is about 185%. The conversion also runs backwards: the “DS from gain” reading returns the slider value and checks the arithmetic.'}
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '本页的说明性假设：把每个脱水葡萄糖单元按最多 3 个羟基可被取代来估算，所以滑块上限取 DS = 3；这里算的是理想化学计量的质量增益，不含清洗与干燥的损失，也不代表论文的实际取代度——给定公开事实没有给出这一数值。'
          : 'Illustrative assumptions used here: each anhydroglucose unit is allowed up to 3 substituted hydroxyls, which sets the slider ceiling at DS = 3. The calculation is an ideal stoichiometric mass gain; it ignores losses during rinsing and drying and is not the paper’s measured degree of substitution, which the public facts given here do not report.'}
      </p>
    </>
  )
}

function Density({ zh }: { zh: boolean }) {
  const [thickness, setThickness] = useState(60)
  const [mu, setMu] = useState(0.01)
  const T = transmittance(mu, thickness)
  const curve = sample(0, 200, 80, (d) => transmittance(mu, d))
  return (
    <>
      <p>
        {zh
          ? '普通木材细胞壁之间充满空气。论文标题里的“self-densification（自致密化）”指的是：去除木质素和半纤维素、再经琥珀酰化与干燥之后，纤维素骨架自己塌缩贴合，不需要热压机。给定公开事实只说明“纯化学致密化、无需机械压缩”，具体的塌缩机制以原文为准。'
          : 'Ordinary wood cell walls are separated by air. The “self-densification” in the paper’s title means that after lignin and hemicellulose are removed and the scaffold is succinylated and dried, the cellulose framework collapses and closes its own gaps without a hot press. The public facts given here state only that densification is purely chemical and needs no mechanical compression; the detailed collapse mechanism should be read from the paper.'}
      </p>
      <p>
        {zh
          ? '把这件事写成一本密度账：孔隙率 φ 由薄膜密度 ρ 与纤维素骨架密度 ρ_cellulose 决定。按 ρ_cellulose = 1.5 g/cm³ 的理想化（本页的说明性假设），绝干轻木的常见密度 0.16 g/cm³（文献典型值）对应 φ = 0.893，即近九成是空隙；若薄膜密度升到 1.45 g/cm³，φ 只剩 3.3%。'
          : 'The bookkeeping is simple: porosity φ follows from the film density ρ and the cellulose skeleton density ρ_cellulose. With ρ_cellulose = 1.5 g/cm³ (an illustrative assumption used here), a typical oven-dry balsa density of 0.16 g/cm³ (a typical literature value) gives φ = 0.893, so nearly nine tenths of the volume is void. A film at 1.45 g/cm³ would keep only 3.3% porosity.'}
      </p>
      <MathFormula
        display
        tex={String.raw`\begin{aligned}\phi &= 1-\frac{\rho}{\rho_{\text{cellulose}}}\\[4pt]T(d) &= \exp(-\mu d)\end{aligned}`}
      />
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '薄膜厚度 d (µm)' : 'Film thickness d (µm)'}
            value={thickness}
            min={5}
            max={200}
            step={5}
            digits={0}
            onChange={setThickness}
          />
          <Slider
            label={zh ? '散射系数 μ (µm⁻¹)' : 'Scattering coefficient μ (µm⁻¹)'}
            value={mu}
            min={0.005}
            max={0.05}
            step={0.005}
            digits={3}
            onChange={setMu}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '厚度 d' : 'Thickness d', thickness.toFixed(0) + ' µm'],
                [zh ? '散射系数 μ' : 'Scattering μ', mu.toFixed(3) + ' µm⁻¹'],
                [zh ? '光学厚度 μd' : 'Optical depth μd', (mu * thickness).toFixed(2)],
                [zh ? '透光率 T' : 'Transmittance T', (T * 100).toFixed(1) + '%'],
              ]}
            />
          </div>
        </div>
        <Plot
          title={zh ? '透光率 T = exp(−μd)' : 'Transmittance T = exp(−μd)'}
          xLabel={zh ? '厚度 d (µm)' : 'Thickness d (µm)'}
          xTicks={[0, 40, 80, 120, 160, 200]}
          yTicks={[0, 0.25, 0.5, 0.75, 1]}
          cursor={thickness}
          curves={[{ name: 'T = exp(−μd)', points: curve }]}
        />
      </div>
      <p>
        {zh
          ? '厚度每增加一倍，透光率就平方一次：μ = 0.01 µm⁻¹ 时，60 µm 薄膜的透光率为 54.9%，120 µm 降到 30.1%，200 µm 只剩 13.5%。所以“透明”不是材料的固有标签，而是厚度与散射共同决定的数字。'
          : 'Doubling the thickness squares the transmittance: at μ = 0.01 µm⁻¹ a 60 µm film transmits 54.9%, 120 µm drops to 30.1%, and 200 µm keeps only 13.5%. “Transparent” is therefore not an intrinsic label but a number set jointly by thickness and scattering.'}
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '本页的说明性模型：把薄膜的雾度（haze）来源简化为单一的散射系数 μ，用 Beer–Lambert 形式 T = exp(−μd) 估算透光率。给定公开事实只说薄膜“透明、柔韧”，没有给出透光率、雾度或厚度数值；滑块里的 μ 与 d 都是说明性假设。'
          : 'Illustrative model used here: haze is reduced to a single scattering coefficient μ and transmittance is estimated with the Beer–Lambert form T = exp(−μd). The public facts given here say the film is transparent and flexible but give no transmittance, haze or thickness values; both μ and d on the sliders are illustrative assumptions.'}
      </p>
    </>
  )
}

function Strength({ zh }: { zh: boolean }) {
  const [density, setDensity] = useState(1.45)
  const [strength, setStrength] = useState(220)
  const [ref, setRef] = useState<RefKey>('al')
  const phi = porosity(density)
  const ss = specificStrength(strength, density)
  const refSpec = specificStrength(REFS[ref].strength, REFS[ref].density)
  const gap = ss - refSpec
  const rows = [
    ...REF_ORDER.map((key) => {
      const r = REFS[key]
      return [
        r.label[zh ? 'zh' : 'en'] + (zh ? '（典型值）' : ' (typical)'),
        String(r.strength),
        String(r.density),
        specificStrength(r.strength, r.density).toFixed(1),
      ]
    }),
    [
      zh ? '薄膜示例（本页设定）' : 'Film example (this page)',
      strength.toFixed(0),
      density.toFixed(2),
      ss.toFixed(1),
    ],
  ]
  return (
    <>
      <p>
        {zh
          ? '论文的核心性能主张是：按密度归一后的比强度（specific strength）与铝相当，是尼龙和聚丙烯的数倍。比强度把强度除以密度，量纲上 1 MPa/(g/cm³) 正好等于 1 kN·m/kg，常用作轻量化材料的比较尺度。'
          : 'The central performance claim is that density-normalised specific strength rivals aluminium and is several times that of nylon and polypropylene. Specific strength divides strength by density; 1 MPa/(g/cm³) is exactly 1 kN·m/kg, the usual scale for comparing lightweight materials.'}
      </p>
      <MathFormula
        display
        tex={String.raw`\sigma_{\mathrm{sp}}=\frac{\sigma}{\rho},\qquad 1\ \mathrm{MPa/(g\,cm^{-3})}=1\ \mathrm{kN\,m\,kg^{-1}}`}
      />
      <div className={labGrid}>
        <div className={panel}>
          <Options
            label={zh ? '对照基准' : 'Reference material'}
            value={ref}
            onChange={setRef}
            choices={REF_ORDER.map((key) => [key, REFS[key].label[zh ? 'zh' : 'en']] as const)}
          />
          <Slider
            label={zh ? '薄膜密度 ρ (g/cm³)' : 'Film density ρ (g/cm³)'}
            value={density}
            min={0.1}
            max={1.5}
            step={0.01}
            digits={2}
            onChange={setDensity}
          />
          <Slider
            label={zh ? '拉伸强度 σ (MPa)' : 'Tensile strength σ (MPa)'}
            value={strength}
            min={50}
            max={400}
            step={5}
            digits={0}
            onChange={setStrength}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '孔隙率 φ' : 'Porosity φ', (phi * 100).toFixed(1) + '%'],
                [zh ? '比强度' : 'Specific strength', ss.toFixed(1) + ' kN·m/kg'],
                [
                  (zh ? '÷ ' : '÷ ') + REFS[ref].label[zh ? 'zh' : 'en'],
                  (ss / refSpec).toFixed(2) + ' ×',
                ],
                [
                  zh ? '与基准之差' : 'Gap to reference',
                  (gap >= 0 ? '+' : '') + gap.toFixed(1) + ' kN·m/kg',
                ],
              ]}
            />
          </div>
        </div>
        <DataTable
          caption={
            zh
              ? '比强度对照：前三行是文献典型值，末行是本页的说明性示例，均非论文实测值'
              : 'Specific strength: the first three rows are typical literature values, the last row is this page’s illustrative example — none are measured values from the paper'
          }
          head={
            zh
              ? ['材料', '拉伸强度 σ (MPa)', '密度 ρ (g/cm³)', '比强度 σ/ρ (kN·m/kg)']
              : ['Material', 'Tensile strength σ (MPa)', 'Density ρ (g/cm³)', 'Specific strength σ/ρ (kN·m/kg)']
          }
          rows={rows}
          active={REF_ORDER.indexOf(ref)}
        />
      </div>
      <p>
        {zh
          ? '在本页示例的默认设定（220 MPa、1.45 g/cm³）下，比强度为 151.7 kN·m/kg：高于铝的 114.8，约为尼龙的 2.2 倍、聚丙烯的 3.9 倍。这组示例数字只是把论文那句话换算成可比较的量级，并不是论文的实测值。'
          : 'At this page’s default example (220 MPa, 1.45 g/cm³) the specific strength is 151.7 kN·m/kg: above aluminium’s 114.8 and about 2.2 times nylon and 3.9 times polypropylene. These example numbers only turn the paper’s statement into a comparable scale; they are not measurements from the paper.'}
      </p>
      <p>
        {zh
          ? '把强度固定在 220 MPa，再把密度从 1.0 调到 1.45 g/cm³：孔隙率从 33.3% 降到 3.3%，比强度却从 220 降到 151.7 kN·m/kg。可见致密化本身不会自动提高比强度，关键是强度涨得比密度快；这也是本页把“密度”和“强度”做成两个独立滑块的原因。'
          : 'Hold strength at 220 MPa and raise density from 1.0 to 1.45 g/cm³: porosity falls from 33.3% to 3.3%, yet specific strength drops from 220 to 151.7 kN·m/kg. Densification alone does not raise specific strength; strength has to grow faster than density. That is why density and strength are two independent sliders here.'}
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '本页的说明性假设：铝（310 MPa、2.7 g/cm³）、尼龙（80 MPa、1.14 g/cm³）、聚丙烯（35 MPa、0.9 g/cm³）取常见文献典型值；薄膜一行（220 MPa、1.45 g/cm³）是为让对照表可操作而设的示例。给定公开事实没有给出薄膜的实测强度与密度，也没有说明比强度是按何种密度定义计算的。'
          : 'Illustrative assumptions used here: aluminium (310 MPa, 2.7 g/cm³), nylon (80 MPa, 1.14 g/cm³) and polypropylene (35 MPa, 0.9 g/cm³) use common literature values; the film row (220 MPa, 1.45 g/cm³) is an example chosen to make the comparison table operable. The public facts given here give no measured film strength or density, nor which density definition the paper’s specific strength uses.'}
      </p>
    </>
  )
}

function Limits({ zh }: { zh: boolean }) {
  return (
    <>
      <DataTable
        caption={zh ? '公开事实里的现状与仍待回答的问题' : 'What the public facts establish and what remains open'}
        head={zh ? ['维度', '已做到', '仍待回答'] : ['Aspect', 'Established', 'Still open']}
        rows={[
          [
            zh ? '工艺' : 'Process',
            zh
              ? '化学浴去木质素与半纤维素、琥珀酰化、丙酮/水冲洗、空气干燥，全程无机械压缩'
              : 'Chemical baths remove lignin and hemicellulose, then succinylation, acetone/water rinsing and air drying, with no mechanical pressing',
            zh ? '能否减少步骤、缩短时间？' : 'Can the sequence be shortened?',
          ],
          [
            zh ? '性能' : 'Properties',
            zh
              ? '透明、柔韧；比强度与铝相当，是尼龙和聚丙烯的数倍'
              : 'Transparent and flexible; specific strength on par with aluminium and several times nylon and polypropylene',
            zh ? '大面积均匀性、耐湿与耐候性如何？' : 'Large-area uniformity, moisture and weathering resistance?',
          ],
          [
            zh ? '原料' : 'Feedstock',
            zh ? '轻木（balsa）' : 'Balsa wood',
            zh ? '其他木材或速生材是否同样适用？' : 'Do other woods or fast-growing species work?',
          ],
          [
            zh ? '阶段' : 'Stage',
            zh ? '仍是基础研究' : 'Basic research',
            zh ? '如何简化工艺、放大生产、转向更绿色的流程？' : 'Simpler, scalable and greener processing?',
          ],
        ]}
      />
      <ul className="list-disc space-y-2 pl-5">
        <li>
          {zh
            ? '论文目前仍是基础研究阶段。据林雪平大学的新闻稿，下一步需要简化工艺、放大制备，并转向更绿色的化学流程。'
            : 'The work is still basic research. According to the Linköping University press release, the next steps are to simplify the process, scale it up and move to greener chemistry.'}
        </li>
        <li>
          {zh
            ? '“无需机械压缩”不等于“无需化学消耗”：多步化学浴、琥珀酰化试剂以及丙酮冲洗都会带来溶剂回收与成本问题，这些在公开事实里没有量化。'
            : '“No mechanical pressing” does not mean “no chemical consumption”: multi-step baths, the succinylation reagent and acetone rinsing all raise questions of solvent recovery and cost that the public facts do not quantify.'}
        </li>
        <li>
          {zh
            ? '本页的孔隙率模型假设骨架密度为 1.5 g/cm³；真实薄膜可能残留半纤维素、结合水或少量空气，算出的 φ 只能当作量级估计。'
            : 'The porosity model here assumes a skeleton density of 1.5 g/cm³. A real film may retain hemicellulose, bound water or a little air, so the computed φ is only an order-of-magnitude estimate.'}
        </li>
        <li>
          {zh
            ? '比强度只衡量“单位质量的拉伸强度”。刚度、抗蠕变、耐热和耐湿等工程指标，给定公开事实没有给出，不能从“比强度与铝相当”外推。'
            : 'Specific strength measures only tensile strength per unit mass. Stiffness, creep resistance, heat resistance and moisture stability are not in the public facts given here and cannot be inferred from “specific strength on par with aluminium”.'}
        </li>
        <li>
          {zh
            ? '可以和另一条技术路线对照：'
            : 'One contrasts two routes: '}
          <a className={linkStyle} href="#/paper/bacterial-cellulose-supermaterial">
            {zh ? '细菌“长出”的高强纤维素' : 'bacterial cellulose grown in flow'}
          </a>
          {zh
            ? '——那篇是从木浆之外“加法”生长取向纤维素，这篇是对木材做“减法”再致密化。'
            : ', which grows aligned cellulose by addition rather than thinning wood by subtraction.'}
        </li>
      </ul>
      <p>
        {zh ? '论文与出版信息见 ' : 'Paper and publication details: '}
        <a className={linkStyle} href="https://doi.org/10.1002/adfm.79780" target="_blank" rel="noreferrer">
          Advanced Functional Materials e79780
        </a>
        {zh
          ? '（CC BY 4.0）。本页没有重做论文的实验，只对公开事实里的化学计量与性能主张做了量级复算。'
          : ' (CC BY 4.0). This page does not repeat the experiments; it only recomputes the stoichiometry and performance claims in the public facts at order-of-magnitude level.'}
      </p>
    </>
  )
}

export default function WoodPage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      related={[
        ['bacterial-cellulose-supermaterial', zh ? '细菌“长出”的高强纤维素' : 'Bacterial cellulose supermaterial'],
        ['gifters-trustworthy-materials-ai', zh ? '可信材料 AI 与自主实验室' : 'Trustworthy materials AI'],
      ]}
      content={{
        chemistry: <Chemistry zh={zh} />,
        density: <Density zh={zh} />,
        strength: <Strength zh={zh} />,
        limits: <Limits zh={zh} />,
      }}
    />
  )
}

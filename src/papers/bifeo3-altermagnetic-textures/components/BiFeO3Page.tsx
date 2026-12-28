import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Plot, sample } from '../../_shared/Plot'
import { DataTable, Options, Readings, Slider, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { bibtex, fullText, meta, sections } from '../data/study'
import {
  bitCapacitanceF,
  deadLayerPolarization,
  engineeredPolarization,
  pseudocubicStrain,
  switchingEnergyJ,
  switchingVoltage,
  unitCells,
} from '../engine/biferro'

// Illustrative geometric constants (bulk pseudocubic lattice constant is a typical literature value).
const A_BULK = 3.965 // Å
const A_SUB = 3.94 // Å, DyScO3-like substrate
const DEAD_CRIT = 20 // Å
const DEAD_LAMBDA = 8 // Å
const FIELD = 1 // MV/cm, illustrative switching field

function niceStep(x: number) {
  if (!(x > 0)) return 1
  const base = 10 ** Math.floor(Math.log10(x))
  const m = [1, 2, 2.5, 5, 10].find((c) => c * base >= x) ?? 10
  return m * base
}

type StackMode = 'plain' | 'engineered'

function deadCurve(d: number) {
  return deadLayerPolarization(d, DEAD_CRIT, DEAD_LAMBDA)
}
function engineeredCurve(d: number) {
  return engineeredPolarization(d)
}

function DeadLayer({ zh }: { zh: boolean }) {
  const [mode, setMode] = useState<StackMode>('engineered')
  const [thickness, setThickness] = useState(20)
  const plain = deadCurve(thickness)
  const engineered = engineeredCurve(thickness)
  const shown = mode === 'plain' ? plain : engineered
  const thicknessNm = thickness / 10
  return (
    <>
      <p>
        {zh
          ? 'BiFeO₃（铁酸铋）是典型的多铁性（multiferroic）材料，同时具有电极化与磁性，理论上可以用很小的电压翻转极化来实现低功耗存储。难题是“死层（dead layer）”效应：薄膜变薄后，界面附近的原子结构发生畸变，加上内建的去极化场，电极化被破坏，铁电性与磁性一起消失。下面的唯象模型把这件事写成：低于临界厚度 d_c，极化直接归零。'
          : 'BiFeO₃ is a classic multiferroic: it carries both electric polarization and magnetism, so in principle a tiny voltage could switch the polarization for low-power memory. The obstacle is the “dead layer” effect: as the film thins, distorted atomic structure near the interface and a built-in depolarizing field destroy the polarization, taking ferroelectricity and magnetism with it. The phenomenological model below writes this as a critical thickness d_c below which the polarization collapses to zero.'}
      </p>
      <MathFormula
        display
        tex={String.raw`\frac{P}{P_0}=\operatorname{clamp}\!\left(\tanh\frac{d-d_c}{\lambda},\ 0,\ 1\right),\qquad d_c=20\ \text{\AA},\ \lambda=8\ \text{\AA}`}
      />
      <div className={labGrid}>
        <div className={panel}>
          <Options
            label={zh ? '衬底 / 叠层' : 'Substrate / stack'}
            value={mode}
            onChange={setMode}
            choices={[
              ['plain', zh ? '普通衬底（有死层）' : 'Plain substrate (dead layer)'],
              ['engineered', zh ? '工程化（DyScO₃ + 金属层）' : 'Engineered (DyScO₃ + metal layer)'],
            ]}
          />
          <Slider
            label={zh ? '薄膜厚度 d (Å)' : 'Film thickness d (Å)'}
            value={thickness}
            min={3}
            max={60}
            step={0.5}
            digits={1}
            onChange={setThickness}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '当前 P/P₀' : 'Current P/P₀', shown.toFixed(3)],
                [zh ? '普通衬底 P/P₀' : 'Plain-substrate P/P₀', plain.toFixed(3)],
                [zh ? '对应单胞数 d/a' : 'Unit cells d/a', unitCells(thickness, A_BULK).toFixed(2)],
                [zh ? '1 MV/cm 下翻转电压' : 'Voltage at 1 MV/cm', switchingVoltage(FIELD, thicknessNm).toFixed(2) + ' V'],
              ]}
            />
          </div>
        </div>
        <Plot
          title={zh ? '剩余极化 P/P₀ 随薄膜厚度的变化' : 'Remanent polarization P/P₀ versus film thickness'}
          xLabel={zh ? '薄膜厚度 d (Å)' : 'Film thickness d (Å)'}
          xTicks={[0, 10, 20, 30, 40, 50, 60]}
          yTicks={[0, 0.25, 0.5, 0.75, 1]}
          cursor={thickness}
          curves={[
            { name: zh ? '普通衬底（有死层）' : 'Plain substrate (dead layer)', points: sample(3, 60, 114, deadCurve) },
            {
              name: zh ? '工程化（DyScO₃ + 金属层）' : 'Engineered (DyScO₃ + metal layer)',
              points: sample(3, 60, 114, engineeredCurve),
              dash: '9 5',
            },
          ]}
        />
      </div>
      <p>
        {zh
          ? '普通衬底上，20 Å 以下 P/P₀ 被钉在 0，要到 40 Å 才恢复到约 0.987；工程化叠层把临界厚度拉到约 3 Å，在 3–60 Å 全程保持 P/P₀ = 1。这正是布朗团队报告的结论：加入 DyScO₃ 衬底与第二层金属层后，薄膜薄到几 Å 仍保持铁电与磁性，“死层”被消除。'
          : 'On a plain substrate P/P₀ is pinned at 0 below 20 Å and only recovers to about 0.987 at 40 Å; the engineered stack lowers the threshold to about 3 Å and keeps P/P₀ = 1 across the whole 3–60 Å range. That is the Brown team’s claim: with a DyScO₃ substrate and a second metal layer, films stay ferroelectric and magnetic down to a few ångströms, with the dead layer eliminated.'}
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '本页的说明性假设：d_c = 20 Å、λ = 8 Å 是为演示“死层”形状而设的唯象参数，不是论文拟合值；真实厚度依赖请以原文的测量为准。'
          : 'Illustrative assumptions used here: d_c = 20 Å and λ = 8 Å are phenomenological parameters chosen to show the shape of a dead layer, not fitted values from the paper; see the original for the measured thickness dependence.'}
      </p>
    </>
  )
}

function Strain({ zh }: { zh: boolean }) {
  const [aSub, setASub] = useState(A_SUB)
  const strain = pseudocubicStrain(aSub, A_BULK)
  const kind =
    strain < -1e-9
      ? zh
        ? '压应变 compressive'
        : 'Compressive'
      : strain > 1e-9
        ? zh
          ? '拉应变 tensile'
          : 'Tensile'
        : zh
          ? '无应变'
          : 'Unstrained'
  return (
    <>
      <p>
        {zh
          ? '布朗团队的解法有两层。第一，把 BiFeO₃ 薄膜沉积在 DyScO₃（钪酸镝）衬底上：衬底的晶格常数略小，薄膜被迫在面内压缩，即承受压应变（compressive strain），原子结构反而更稳，不容易畸变出死层。第二，再加入第二层金属层，用它抵消内建的去极化场。二者叠加，才让几 Å 厚的膜仍保持铁电与磁性。'
          : 'The Brown team’s fix has two parts. First, the BiFeO₃ film is grown on a DyScO₃ substrate: the substrate lattice is slightly smaller, so the film is compressed in plane — compressive strain — which keeps the atomic structure from distorting into a dead layer. Second, a second metal layer is added to cancel the built-in depolarizing field. Together they let films only a few ångströms thick remain ferroelectric and magnetic.'}
      </p>
      <MathFormula
        display
        tex={String.raw`\varepsilon=\frac{a_{\mathrm{sub}}-a_{\mathrm{bulk}}}{a_{\mathrm{bulk}}}=\frac{3.94-3.965}{3.965}\approx-0.63\%`}
      />
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '衬底赝立方晶格常数 a_sub (Å)' : 'Substrate pseudocubic lattice constant a_sub (Å)'}
            value={aSub}
            min={3.9}
            max={4.02}
            step={0.005}
            digits={3}
            onChange={setASub}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '衬底 a_sub' : 'Substrate a_sub', aSub.toFixed(3) + ' Å'],
                [zh ? '块体 a_bulk' : 'Bulk a_bulk', A_BULK.toFixed(3) + ' Å'],
                [zh ? '应变 ε' : 'Strain ε', (strain * 100).toFixed(2) + '%'],
                [zh ? '应变类型' : 'Strain type', kind],
              ]}
            />
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {zh
              ? '把 a_sub 滑到 3.965 Å 以上，应变变号成拉应变；滑回 3.94 Å 得到约 −0.63% 的压应变。'
              : 'Slide a_sub above 3.965 Å and the strain turns tensile; back at 3.94 Å it is about −0.63%, compressive.'}
          </p>
        </div>
        <DataTable
          caption={zh ? '晶格失配的算例（本页按公式复算）' : 'Mismatch worked example (computed here)'}
          head={zh ? ['量', '数值'] : ['Quantity', 'Value']}
          rows={[
            [zh ? '块体晶格常数 a_bulk（文献典型值）' : 'Bulk lattice constant a_bulk (typical literature value)', A_BULK.toFixed(3) + ' Å'],
            [zh ? 'DyScO₃ 侧 a_sub（本页取值）' : 'DyScO₃-side a_sub (used here)', A_SUB.toFixed(3) + ' Å'],
            [zh ? '失配应变 ε' : 'Mismatch strain ε', (pseudocubicStrain(A_SUB, A_BULK) * 100).toFixed(2) + '%'],
            [zh ? '5 Å 薄膜的单胞数' : 'Unit cells in a 5 Å film', unitCells(5, A_BULK).toFixed(2)],
          ]}
        />
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '本页的说明性假设：a_bulk = 3.965 Å 与 a_sub = 3.94 Å 是文献中常见的赝立方晶格常数取整值，只为演示应变的量级与符号；论文中的具体衬底与薄膜晶格常数请查原文。'
          : 'Illustrative assumptions used here: a_bulk = 3.965 Å and a_sub = 3.94 Å are rounded typical literature pseudocubic lattice constants, used only to show the size and sign of the strain; check the paper for its actual substrate and film constants.'}
      </p>
    </>
  )
}

function Switching({ zh }: { zh: boolean }) {
  const [side, setSide] = useState(20)
  const [thicknessA, setThicknessA] = useState(10)
  const [epsr, setEpsr] = useState(50)
  const area = side * side
  const thicknessNm = thicknessA / 10
  const capacitance = bitCapacitanceF(area, thicknessNm, epsr)
  const voltage = switchingVoltage(FIELD, thicknessNm)
  const energy = switchingEnergyJ(capacitance, voltage)
  const energyAt = (dA: number) => {
    const tNm = dA / 10
    return switchingEnergyJ(bitCapacitanceF(area, tNm, epsr), switchingVoltage(FIELD, tNm)) * 1e18
  }
  const step = niceStep(energyAt(20) / 4)
  const yTicks = [0, 1, 2, 3, 4].map((i) => Number((i * step).toFixed(6)))
  const exC = bitCapacitanceF(400, 5, 50)
  const exV = switchingVoltage(1, 5)
  const exE = switchingEnergyJ(exC, exV)
  return (
    <>
      <p>
        {zh
          ? '多铁性材料受关注，是因为极化可以用电压翻转：薄膜越薄，同样电场下所需的电压越低。翻转一比特需要的能量，可以粗估为给一个平行板电容器充电的能量：先算电容 C = ε₀ε_r A/d，再算电压 V = E·d（1 MV/cm = 10⁸ V/m），最后 E_bit = ½CV²。下面把这三个量做成可调实验台。'
          : 'Multiferroics attract attention because a voltage can switch the polarization: the thinner the film, the lower the voltage needed for a given field. The energy per switched bit can be estimated as the energy of charging a parallel-plate capacitor: first C = ε₀ε_r A/d, then V = E·d (1 MV/cm = 10⁸ V/m), and finally E_bit = ½CV². The bench below makes all three adjustable.'}
      </p>
      <MathFormula
        display
        tex={String.raw`V=\mathcal{E}\,d,\qquad C=\varepsilon_0\varepsilon_r\,\frac{A}{d},\qquad E_{\mathrm{bit}}=\frac{1}{2}CV^{2}`}
      />
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '存储单元边长 (nm)' : 'Cell side (nm)'}
            value={side}
            min={5}
            max={50}
            step={1}
            digits={0}
            onChange={setSide}
          />
          <Slider
            label={zh ? '薄膜厚度 d (Å)' : 'Film thickness d (Å)'}
            value={thicknessA}
            min={3}
            max={20}
            step={0.5}
            digits={1}
            onChange={setThicknessA}
          />
          <Slider
            label={zh ? '相对介电常数 ε_r' : 'Relative permittivity ε_r'}
            value={epsr}
            min={20}
            max={100}
            step={5}
            digits={0}
            onChange={setEpsr}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '单元面积 A' : 'Cell area A', area.toLocaleString('en-US') + ' nm²'],
                [zh ? '电容 C' : 'Capacitance C', (capacitance * 1e18).toFixed(2) + ' aF'],
                [zh ? '翻转电压 V（1 MV/cm）' : 'Switching voltage V (1 MV/cm)', voltage.toFixed(3) + ' V'],
                [zh ? '每比特能量 E_bit' : 'Energy per bit E_bit', (energy * 1e18).toFixed(3) + ' aJ'],
              ]}
            />
          </div>
        </div>
        <Plot
          title={zh ? '每比特翻转能量随厚度的变化 (aJ)（固定 1 MV/cm）' : 'Energy per switched bit versus thickness (aJ), at 1 MV/cm'}
          xLabel={zh ? '薄膜厚度 d (Å)' : 'Film thickness d (Å)'}
          xTicks={[0, 5, 10, 15, 20]}
          yTicks={yTicks}
          cursor={thicknessA}
          curves={[
            {
              name: zh ? 'E_bit(d) · 面积与 ε_r 取自左侧滑块' : 'E_bit(d) · area and ε_r from the sliders',
              points: sample(3, 20, 68, energyAt),
            },
          ]}
        />
      </div>
      <p>
        {zh
          ? '固定电场时，V 正比于 d、C 反比于 d，所以 E_bit = ½CV² 正比于 d：膜越薄，每比特能量越低，曲线是一条过原点的直线。1 MV/cm 的场强是这里的说明性设定，真实器件的矫顽场由材料与叠层决定。'
          : 'At fixed field, V scales with d while C scales as 1/d, so E_bit = ½CV² scales with d: thinner films cost less energy per bit and the curve is a straight line through the origin. The 1 MV/cm field is an illustrative choice here; a real device’s switching field is set by the material and stack.'}
      </p>
      <DataTable
        caption={
          zh
            ? '算例：20×20 nm² 单元、5 nm 厚、ε_r = 50、1 MV/cm（本页按公式复算）'
            : 'Worked example: 20×20 nm² cell, 5 nm thick, ε_r = 50, 1 MV/cm (computed here)'
        }
        head={zh ? ['量', '公式', '数值'] : ['Quantity', 'Formula', 'Value']}
        rows={[
          [zh ? '翻转电压 V' : 'Switching voltage V', 'V = 0.1 × 1 × 5', exV.toFixed(2) + ' V'],
          [zh ? '电容 C' : 'Capacitance C', 'C = ε₀ε_r A / d', exC.toExponential(2) + ' F (' + (exC * 1e18).toFixed(1) + ' aF)'],
          [
            zh ? '每比特能量 ½CV²' : 'Energy per bit ½CV²',
            'E = ½ C V²',
            exE.toExponential(2) + ' J (' + (exE * 1e18).toFixed(2) + ' aJ)',
          ],
        ]}
      />
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '本页的说明性假设：这是一块极简的平行板电容估算，忽略了引线电容、漏电、畴壁运动与动力学损耗；ε_r、单元面积与厚度滑块只用于比较量级，不代表任何已做出的器件。'
          : 'Illustrative assumptions used here: this is a minimal parallel-plate estimate that ignores lead capacitance, leakage, domain-wall motion and dynamical losses; the ε_r, cell-area and thickness sliders compare orders of magnitude and do not describe any fabricated device.'}
      </p>
    </>
  )
}

function Limits({ zh }: { zh: boolean }) {
  return (
    <>
      <p>
        {zh
          ? '把这篇工作放到存储器材料的坐标系里：铁磁体有杂散场、翻转慢；反铁磁体翻转快，但磁化难读出；交替磁体被认为兼具速度、密度与可读出的电信号。布朗团队的结果是：通过 DyScO₃ 衬底的压应变与第二层金属层消除死层后，几 Å 厚的 BiFeO₃ 仍保持铁电与磁性，并且工程层诱导出了交替磁性（altermagnetism）特征与拓扑织构（topological textures）。'
          : 'Put the work in the map of memory materials: ferromagnets carry stray fields and switch slowly; antiferromagnets switch fast but are hard to read out; altermagnets are expected to combine speed, density and a readable electrical signal. The Brown result is that, once the dead layer is removed by compressive strain from the DyScO₃ substrate plus a second metal layer, BiFeO₃ only a few ångströms thick stays ferroelectric and magnetic, and the engineered stack induces altermagnetic signatures and topological textures.'}
      </p>
      <DataTable
        caption={zh ? '三类磁性做存储的取舍（据布朗大学新闻稿）' : 'Memory trade-offs across the three kinds of magnetism (per the Brown release)'}
        head={zh ? ['类型', '特点', '局限'] : ['Kind', 'Strength', 'Limitation']}
        rows={[
          [
            zh ? '铁磁 ferromagnet' : 'Ferromagnet',
            zh ? '磁化明确，容易读出' : 'Clear magnetization, easy to read',
            zh ? '有杂散场、翻转慢' : 'Stray fields, slow switching',
          ],
          [
            zh ? '反铁磁 antiferromagnet' : 'Antiferromagnet',
            zh ? '翻转快' : 'Fast switching',
            zh ? '难读出' : 'Hard to read out',
          ],
          [
            zh ? '交替磁 altermagnet（本文工程层）' : 'Altermagnet (engineered stack here)',
            zh ? '兼具速度、密度与可读出电信号' : 'Speed, density and a readable electrical signal',
            zh ? '仍远离商用芯片' : 'Still far from a commercial chip',
          ],
        ]}
      />
      <ul className="list-disc space-y-2 pl-5">
        <li>
          {zh
            ? '论文标题用的是“交替磁特征（altermagnetic signatures）与拓扑织构”，不是“交替磁器件”。新闻稿也明确说，这项结果仍远离商用芯片。'
            : 'The paper title speaks of “altermagnetic signatures and topological textures”, not an altermagnetic device. The release states plainly that the result is still far from a commercial chip.'}
        </li>
        <li>
          {zh
            ? '本页只依据布朗大学新闻稿与论文元数据整理，没有重做薄膜生长、结构表征或磁性测量；死层曲线、应变数值与电容估算都是本页的说明性模型。'
            : 'This page follows the Brown release and the paper metadata only and does not repeat the growth, structural characterization or magnetic measurements; the dead-layer curve, strain values and capacitance estimate are illustrative models made here.'}
        </li>
        <li>
          {zh
            ? '薄膜能薄到几 Å 仍工作，靠的是衬底压应变与金属层两件事同时到位；单独用普通衬底时，死层效应仍会让极化与磁性消失。'
            : 'Films survive down to a few ångströms only when the compressive substrate strain and the metal layer are both in place; on a plain substrate the dead layer still wipes out polarization and magnetism.'}
        </li>
        <li>
          {zh
            ? '原文见 '
            : 'The original paper is at '}
          <a className={linkStyle} href={fullText} target="_blank" rel="noreferrer">
            Nature Materials
          </a>
          {' '}(DOI: {meta.doi}){zh ? '。' : '.'}
        </li>
      </ul>
    </>
  )
}

export default function BiFeO3Page(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      related={[
        ['mnte-chiral-altermagnon', zh ? 'MnTe 的手性交替磁振子' : 'Chiral altermagnon in MnTe'],
        ['eusi-p-wave-magnetism', zh ? 'EuSi 中的 p 波磁性' : 'p-wave magnetism in EuSi'],
      ]}
      content={{
        deadlayer: <DeadLayer zh={zh} />,
        strain: <Strain zh={zh} />,
        switching: <Switching zh={zh} />,
        limits: <Limits zh={zh} />,
      }}
    />
  )
}

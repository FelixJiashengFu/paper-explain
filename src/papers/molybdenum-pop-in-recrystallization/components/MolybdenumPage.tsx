import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Plot, sample } from '../../_shared/Plot'
import { DataTable, Options, Readings, Slider, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { bibtex, fullText, meta, sections } from '../data/study'
import {
  arrheniusAcceleration,
  celsiusToFahrenheit,
  hallPetch,
  hertzContact,
  reducedModulusGPa,
} from '../engine/molybdenum'

// Illustrative / literature-typical values used throughout this page.
const SIGMA0 = 100
const K_HP = 0.35

function axisTicks(max: number, target = 4) {
  const raw = max / target
  const magnitude = 10 ** Math.floor(Math.log10(raw))
  const norm = raw / magnitude
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10) * magnitude
  const top = Math.ceil(max / step - 1e-9) * step
  const ticks: number[] = []
  for (let v = 0; v <= top + step / 2; v += step) ticks.push(Number(v.toFixed(6)))
  return ticks
}

function sci(value: number, digits = 1) {
  const [mantissa, exponent] = value.toExponential(digits).split('e')
  return mantissa + ' × 10^' + Number(exponent)
}

function ContactLab({ zh }: { zh: boolean }) {
  const [load, setLoad] = useState(1000)
  const [radius, setRadius] = useState(200)
  const contact = hertzContact(load, radius)
  const eStar = reducedModulusGPa()
  const curve = sample(10, 2000, 199, (f) => hertzContact(f, radius).maxPressureGPa)
  const yTicks = axisTicks(hertzContact(2000, radius).maxPressureGPa)
  return (
    <>
      <p>
        {zh
          ? '研究用的是纳米压痕仪（nanoindentation）的金刚石针尖（diamond tip）：针尖压入钼表面只有几纳米，在室温下记录到突然的压入位移事件，也就是 pop-in。要理解这么小的压头为什么能改变局部晶体结构，先估算针尖下的接触应力。'
          : 'The experiment uses a diamond tip on a nanoindenter, pressed only a few nanometres into the molybdenum surface at room temperature while recording sudden displacement events called pop-ins. To understand how such a small tip can alter the local crystal structure, first estimate the contact stress under it.'}
      </p>
      <p>
        {zh
          ? '把针尖近似成半径 R 的球、样品近似成平面，弹性 Hertz 接触（Hertz contact）给出的折合模量 E*、接触半径 a、平均压力 p_mean 与最大压力 p_max 为：'
          : 'Approximating the tip as a sphere of radius R on a flat sample, elastic Hertz contact gives the reduced modulus E*, contact radius a, mean pressure p_mean and peak pressure p_max:'}
      </p>
      <MathFormula
        display
        tex={String.raw`\frac{1}{E^*}=\frac{1-\nu_{\mathrm{tip}}^2}{E_{\mathrm{tip}}}+\frac{1-\nu_{\mathrm{Mo}}^2}{E_{\mathrm{Mo}}}`}
      />
      <MathFormula
        display
        tex={String.raw`a=\left(\frac{3FR}{4E^*}\right)^{1/3},\qquad p_{\mathrm{mean}}=\frac{F}{\pi a^2},\qquad p_{\max}=\frac{3}{2}\,p_{\mathrm{mean}}`}
      />
      <p>
        {zh
          ? `基准点：F = 1000 µN、R = 200 nm 时，Hertz 估算给出 a ≈ ${hertzContact(1000, 200).contactRadiusNm.toFixed(1)} nm、p_mean ≈ ${hertzContact(1000, 200).meanPressureGPa.toFixed(1)} GPa、p_max ≈ ${hertzContact(1000, 200).maxPressureGPa.toFixed(1)} GPa，并且恒有 p_max = 1.5 p_mean。由公式还能看出 a ∝ (FR)^{1/3}、p_max ∝ F^{1/3} R^{-2/3}：针尖越尖（R 越小）或载荷越大，峰值压力越高，但随载荷只按三次方根缓慢上升。`
          : `Benchmark: at F = 1000 µN and R = 200 nm, Hertz gives a ≈ ${hertzContact(1000, 200).contactRadiusNm.toFixed(1)} nm, p_mean ≈ ${hertzContact(1000, 200).meanPressureGPa.toFixed(1)} GPa and p_max ≈ ${hertzContact(1000, 200).maxPressureGPa.toFixed(1)} GPa, with p_max = 1.5 p_mean. The formulas also show a ∝ (FR)^{1/3} and p_max ∝ F^{1/3} R^{-2/3}: a sharper tip (smaller R) or a larger load raises the peak pressure, which grows only as the cube root of load.`}
      </p>
      <p>
        {zh
          ? '必须强调：这是纯弹性 Hertz 估算，不是压痕实验的实测应力——真实压痕在 pop-in 时已经进入塑性形变与缺陷形核，针尖也不是理想球面。弹性常数取文献典型值（金刚石 E = 1140 GPa、ν = 0.07；钼 E = 329 GPa、ν = 0.31，得 E* ≈ 276.2 GPa），这些取值与下面的滑块范围 F = 10–2000 µN、R = 50–500 nm 都是本页的说明性假设（illustrative assumptions used here）；新闻事实只给出了压入深度“几纳米”，没有给出载荷与应力数值。'
          : 'Important: this is a purely elastic Hertz estimate, not a measured stress. A real indent at pop-in has already entered plastic deformation and defect nucleation, and the tip is not an ideal sphere. The elastic constants are literature-typical values (diamond E = 1140 GPa, nu = 0.07; Mo E = 329 GPa, nu = 0.31, giving E* ≈ 276.2 GPa). Those constants and the slider ranges F = 10–2000 µN and R = 50–500 nm are illustrative assumptions used here; the news facts give only the “few nanometres” indentation depth, not loads or stresses.'}
      </p>
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '载荷 F (µN)' : 'Load F (µN)'}
            value={load}
            min={10}
            max={2000}
            step={10}
            onChange={setLoad}
          />
          <Slider
            label={zh ? '针尖半径 R (nm)' : 'Tip radius R (nm)'}
            value={radius}
            min={50}
            max={500}
            step={10}
            onChange={setRadius}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '接触半径 a' : 'Contact radius a', contact.contactRadiusNm.toFixed(1) + ' nm'],
                [zh ? '平均压力 p_mean' : 'Mean pressure p_mean', contact.meanPressureGPa.toFixed(1) + ' GPa'],
                [zh ? '最大压力 p_max' : 'Peak pressure p_max', contact.maxPressureGPa.toFixed(1) + ' GPa'],
                [zh ? '折合模量 E*（典型值）' : 'Reduced modulus E* (typical)', eStar.toFixed(1) + ' GPa'],
              ]}
            />
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {zh
              ? `当前 p_max / p_mean = ${(contact.maxPressureGPa / contact.meanPressureGPa).toFixed(2)}。在 F = ${load} µN、R = ${radius} nm 下，Hertz 峰值压力约为 ${contact.maxPressureGPa.toFixed(1)} GPa。`
              : `Current p_max / p_mean = ${(contact.maxPressureGPa / contact.meanPressureGPa).toFixed(2)}. At F = ${load} µN and R = ${radius} nm, the Hertz peak pressure is about ${contact.maxPressureGPa.toFixed(1)} GPa.`}
          </p>
        </div>
        <Plot
          title={zh ? `最大接触压力 p_max 随载荷 F 的变化（R = ${radius} nm）` : `Peak contact pressure p_max versus load F (R = ${radius} nm)`}
          xLabel={zh ? '载荷 F (µN)' : 'Load F (µN)'}
          xTicks={[10, 500, 1000, 1500, 2000]}
          yTicks={yTicks}
          cursor={load}
          curves={[{ name: `p_max (R = ${radius} nm)`, points: curve }]}
        />
      </div>
      <p>
        {zh
          ? '拖动滑块可以看到：把 R 从 500 nm 减到 50 nm，曲线整体抬高；把 F 从 10 µN 推到 2000 µN，峰值压力只增加约 5.8 倍（2000/10 的立方根）。这解释了为什么“压入几纳米”也能在针尖下方产生数十 GPa 量级的接触压力——但同样要记住，这是弹性标度估算，不是 pop-in 临界应力的测量。'
          : 'Drag the sliders: shrinking R from 500 nm to 50 nm lifts the whole curve, while pushing F from 10 µN to 2000 µN raises the peak pressure by only about 5.8 times (the cube root of 2000/10). That is how indenting “a few nanometres” can generate tens-of-GPa contact pressures beneath the tip — but again, this is an elastic scaling estimate, not a measurement of the pop-in critical stress.'}
      </p>
    </>
  )
}

const QS = ['1.5', '2.0', '2.5'] as const
type QChoice = (typeof QS)[number]
const Q_CHOICES = [
  ['1.5', 'Q = 1.5 eV'],
  ['2.0', 'Q = 2.0 eV'],
  ['2.5', 'Q = 2.5 eV'],
] as const

function ThermalLab({ zh }: { zh: boolean }) {
  const [qChoice, setQChoice] = useState<QChoice>('2.0')
  const qEv = Number(qChoice)
  const acceleration = arrheniusAcceleration(300, 1273, qEv)
  const rows: string[][] = QS.map((id) => {
    const acc = arrheniusAcceleration(300, 1273, Number(id))
    return [id + ' eV', sci(acc), Math.log10(acc).toFixed(1)]
  })
  return (
    <>
      <p>
        {zh
          ? '钼（Mo, molybdenum）的熔点超过 2600 °C（4712 °F），而传统再结晶（recrystallization）需要把材料加热到约 1000 °C（1800 °F 以上）。再结晶是热激活（thermally activated）过程：原子需要热振动帮助越过能垒、重新排列成无缺陷的新晶粒。这项研究却在室温下用 pop-in 触发了新晶粒形成。'
          : 'Molybdenum (Mo) melts above 2600 °C (4712 °F), while conventional recrystallization requires heating it to about 1000 °C (above 1800 °F). Recrystallization is thermally activated: thermal vibrations help atoms cross barriers and rearrange into new defect-free grains. This study instead triggers new grains at room temperature via pop-in.'}
      </p>
      <DataTable
        caption={zh ? '温度对照：事实与换算（°F = °C × 9/5 + 32）' : 'Temperatures: stated facts and conversion (°F = °C × 9/5 + 32)'}
        head={zh ? ['项目', '°C', '°F'] : ['Item', '°C', '°F']}
        rows={[
          [
            zh ? '钼的熔点（报道：超过）' : 'Mo melting point (reported: above)',
            '2600',
            celsiusToFahrenheit(2600).toFixed(0),
          ],
          [
            zh ? '传统再结晶温度（报道：约）' : 'Conventional recrystallization (reported: about)',
            '1000',
            celsiusToFahrenheit(1000).toFixed(0) + (zh ? '（报道称 1800 °F 以上）' : ' (release: above 1800 °F)'),
          ],
          [zh ? '本研究的压入实验' : 'This study’s indentation', zh ? '室温' : 'Room temperature', '—'],
        ]}
      />
      <p>
        {zh
          ? '为了直观展示“加热到 1000 °C”与“室温机械驱动”之间的量级差，可以用 Arrhenius 因子估算：若某个热激活过程的能垒为 Q，把温度从 300 K 升到 1273 K（约 1000 °C）会把速率提高'
          : 'To show the order-of-magnitude gap between heating to 1000 °C and room-temperature mechanical driving, estimate the Arrhenius factor: for a thermally activated process with barrier Q, raising the temperature from 300 K to 1273 K (about 1000 °C) multiplies its rate by'}
      </p>
      <MathFormula
        display
        tex={String.raw`\frac{k(1273\ \mathrm{K})}{k(300\ \mathrm{K})}=\exp\!\left[\frac{Q}{k_B}\left(\frac{1}{300\ \mathrm{K}}-\frac{1}{1273\ \mathrm{K}}\right)\right]`}
      />
      <p>
        {zh
          ? '下面的按钮切换激活能 Q（1.5 / 2.0 / 2.5 eV），读数和表格会同步更新。Q 的三个取值是本页的说明性假设（illustrative assumptions used here），只用于展示量级差，不是钼的实测激活能。'
          : 'The buttons switch the activation energy Q (1.5, 2.0 or 2.5 eV) and update the readings and table. The three Q values are illustrative assumptions used here, chosen only to show the magnitude gap; they are not measured activation energies of molybdenum.'}
      </p>
      <div className={labGrid}>
        <div className={panel}>
          <Options
            label={zh ? '激活能 Q' : 'Activation energy Q'}
            value={qChoice}
            onChange={setQChoice}
            choices={Q_CHOICES}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '激活能 Q' : 'Activation energy Q', qEv.toFixed(1) + ' eV'],
                [zh ? 'k(1273 K) ÷ k(300 K)' : 'k(1273 K) ÷ k(300 K)', '≈ ' + sci(acceleration)],
                [zh ? 'log₁₀(加速倍数)' : 'log₁₀(acceleration)', Math.log10(acceleration).toFixed(1)],
                [zh ? '温度比 1273 K / 300 K' : 'Temperature ratio 1273 K / 300 K', (1273 / 300).toFixed(2) + ' ×'],
              ]}
            />
          </div>
        </div>
        <DataTable
          caption={zh ? '三个激活能下的热激活加速倍数（300 K → 1273 K，说明性取值）' : 'Thermal acceleration for three activation energies (300 K → 1273 K, illustrative values)'}
          head={zh ? ['Q', 'k(1273 K) ÷ k(300 K)', 'log₁₀'] : ['Q', 'k(1273 K) ÷ k(300 K)', 'log₁₀']}
          rows={rows}
          active={QS.indexOf(qChoice)}
        />
      </div>
      <p>
        {zh
          ? '在 Q = 2.0 eV 时，1273 K 相对 300 K 的加速倍数约为 4.8 × 10²⁵；Q = 1.5 eV 时约 1.8 × 10¹⁹，Q = 2.5 eV 时约 1.3 × 10³²。这个巨大的数字说明：若只靠加热，从室温获得同等原子迁移能力需要极高的温度；而 pop-in 是在室温下通过机械应力实现的。但请注意，这只是量级示意——它不代表 pop-in 与 1000 °C 退火在微观机制上等价，也不能用来推算再结晶所需时间。'
          : 'At Q = 2.0 eV the 1273 K / 300 K acceleration is about 4.8 × 10²⁵; at 1.5 eV it is about 1.8 × 10¹⁹ and at 2.5 eV about 1.3 × 10³². The huge numbers show that heating alone must reach very high temperatures to give atoms comparable mobility, whereas pop-in achieves grain formation at room temperature through mechanical stress. Still, this is only an order-of-magnitude illustration: it does not mean pop-in and 1000 °C annealing are microscopically equivalent, nor does it give a recrystallization time.'}
      </p>
    </>
  )
}

const TABLE_GRAINS = [1000, 100, 20] as const

function GrainsLab({ zh }: { zh: boolean }) {
  const [grain, setGrain] = useState(100)
  const strength = hallPetch(grain, SIGMA0, K_HP)
  const coarse = hallPetch(1000, SIGMA0, K_HP)
  const curve = sample(20, 2000, 198, (d) => hallPetch(d, SIGMA0, K_HP))
  const rows: string[][] = TABLE_GRAINS.map((d) => {
    const value = hallPetch(d, SIGMA0, K_HP)
    const gain = value - coarse
    return [
      d === 1000 ? '1 µm (1000 nm)' : d + ' nm',
      value.toFixed(0),
      gain > 0.5 ? '+' + gain.toFixed(0) : '0',
    ]
  })
  return (
    <>
      <p>
        {zh
          ? 'pop-in 在压痕周围形成新晶粒，属于晶粒细化（grain refinement）。晶粒越细，强度通常越高，这一经验规律由 Hall–Petch 关系描述：'
          : 'The new grains formed around the indent during pop-in are an example of grain refinement. Finer grains usually mean higher strength, an empirical trend captured by the Hall–Petch relation:'}
      </p>
      <MathFormula
        display
        tex={String.raw`\sigma_y(d)=\sigma_0+\frac{k}{\sqrt{d}},\qquad d\,[\mathrm{m}]=d\,[\mathrm{nm}]\times10^{-9}`}
      />
      <p>
        {zh
          ? '这里取 σ₀ = 100 MPa、k = 0.35 MPa·m^½ 作为钼的文献典型值，也是本页的说明性假设（illustrative assumptions used here）。拖动晶粒尺寸滑块（20–2000 nm），可以看强度如何随 d 缩小而上升。'
          : 'We take sigma_0 = 100 MPa and k = 0.35 MPa·m^½ as literature-typical values that are also illustrative assumptions used here. Move the grain-size slider (20–2000 nm) to see strength rise as d shrinks.'}
      </p>
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '晶粒尺寸 d (nm)' : 'Grain size d (nm)'}
            value={grain}
            min={20}
            max={2000}
            step={10}
            digits={0}
            onChange={setGrain}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '晶粒尺寸 d' : 'Grain size d', grain.toFixed(0) + ' nm'],
                [zh ? 'Hall–Petch 强度 σ_y' : 'Hall–Petch strength σ_y', strength.toFixed(0) + ' MPa'],
                [zh ? '比 1 µm 粗晶高' : 'Above 1 µm coarse grain', (strength - coarse).toFixed(0) + ' MPa'],
                [zh ? '细晶强化项 k/√d' : 'Grain-size term k/√d', (strength - SIGMA0).toFixed(0) + ' MPa'],
              ]}
            />
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {zh
              ? `d = ${grain.toFixed(0)} nm 时，σ_y = 100 + 0.35 / √(d) ≈ ${strength.toFixed(0)} MPa。`
              : `At d = ${grain.toFixed(0)} nm, σ_y = 100 + 0.35 / √d ≈ ${strength.toFixed(0)} MPa.`}
          </p>
        </div>
        <Plot
          title={zh ? 'Hall–Petch 强度随晶粒尺寸的变化' : 'Hall–Petch strength versus grain size'}
          xLabel={zh ? '晶粒尺寸 d (nm)' : 'Grain size d (nm)'}
          xTicks={[20, 500, 1000, 1500, 2000]}
          yTicks={[0, 500, 1000, 1500, 2000, 2500, 3000]}
          cursor={grain}
          curves={[{ name: zh ? 'σ_y（σ₀ = 100 MPa，k = 0.35）' : 'σ_y (σ₀ = 100 MPa, k = 0.35)', points: curve }]}
        />
      </div>
      <DataTable
        caption={zh ? '三个参考晶粒尺寸的 Hall–Petch 对照（说明性典型参数）' : 'Hall–Petch at three reference grain sizes (illustrative typical parameters)'}
        head={zh ? ['晶粒尺寸 d', 'σ_y (MPa)', '比 1 µm 高 (MPa)'] : ['Grain size d', 'σ_y (MPa)', 'Above 1 µm (MPa)']}
        rows={rows}
        active={TABLE_GRAINS.findIndex((d) => d === grain)}
      />
      <p>
        {zh
          ? `按这组说明性参数，1 µm 晶粒对应 ${hallPetch(1000, SIGMA0, K_HP).toFixed(0)} MPa，100 nm 对应 ${hallPetch(100, SIGMA0, K_HP).toFixed(0)} MPa，20 nm 对应 ${hallPetch(20, SIGMA0, K_HP).toFixed(0)} MPa；从 1 µm 细化到 20 nm，强度约提高 ${(hallPetch(20, SIGMA0, K_HP) / hallPetch(1000, SIGMA0, K_HP)).toFixed(1)} 倍。`
          : `With these illustrative parameters, a 1 µm grain gives ${hallPetch(1000, SIGMA0, K_HP).toFixed(0)} MPa, 100 nm gives ${hallPetch(100, SIGMA0, K_HP).toFixed(0)} MPa and 20 nm gives ${hallPetch(20, SIGMA0, K_HP).toFixed(0)} MPa; refining from 1 µm to 20 nm raises the strength by about ${(hallPetch(20, SIGMA0, K_HP) / hallPetch(1000, SIGMA0, K_HP)).toFixed(1)} times.`}
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '外推提醒：Hall–Petch 是经验关系，晶粒小到约 20 nm 以下可能失效甚至出现反 Hall–Petch；本页滑块只覆盖 20–2000 nm，且新闻事实没有给出新晶粒的具体尺寸或强度数值，所以这些数字只用于理解“细化晶粒如何影响强度”的趋势。'
          : 'Extrapolation warning: Hall–Petch is empirical and can fail or even reverse (inverse Hall–Petch) below roughly 20 nm. The slider covers only 20–2000 nm, and the news facts give neither the size of the new grains nor measured strengths, so these numbers only illustrate how refinement trends affect strength.'}
      </p>
    </>
  )
}

function Limits({ zh }: { zh: boolean }) {
  return (
    <>
      <DataTable
        caption={zh ? '观察、含义与边界' : 'Observations, meaning and limits'}
        head={zh ? ['观察', '含义', '边界 / 待追问'] : ['Observation', 'Meaning', 'Limit / to check']}
        rows={[
          [
            zh ? '室温压入几纳米出现 pop-in，压痕周围形成新晶粒' : 'A few-nm room-temperature indent produces pop-ins and new grains around the indent',
            zh ? '机械驱动晶粒细化（grain refinement）' : 'Mechanically driven grain refinement',
            zh ? '只发生在压痕周围的局部区域；压入深度仅几纳米' : 'Local to the indent neighbourhood; indentation only a few nanometres deep',
          ],
          [
            zh ? '越过临界点后新晶粒消失' : 'Push past a critical point and the new grains vanish',
            zh ? '瞬态失稳（transient instability）：再结晶区是瞬态的' : 'Transient instability: the recrystallized zone is transient',
            zh ? '必须在 pop-in 后立即停止加载才能保留再结晶区' : 'Loading must stop right after the pop-in to preserve the recrystallized zone',
          ],
          [
            zh ? '实验与模拟结合' : 'Experiments combined with simulations',
            zh ? '现象与机制的相互支持' : 'Mutual support between observation and mechanism',
            zh ? '从单次压痕到可编程、可重复的局部加工仍有距离' : 'From single indents to programmable, repeatable local processing is still far',
          ],
          [
            zh ? '可局部修复缺陷、调控局部性能' : 'Potential for local defect repair and property tuning',
            zh ? '应用前景' : 'Application outlook',
            zh ? '钼室温下脆；大面积加工与产线集成尚未验证' : 'Mo is brittle at room temperature; large-area processing and integration are unverified',
          ],
        ]}
      />
      <ul className="list-disc space-y-2 pl-5">
        <li>
          {zh
            ? '为什么钼值得这样折腾？在芯片互连里，铜在纳米尺度电阻率会上升，而钼是铜互连的候选替代材料——钼的电阻率不会随尺度上升；但钼在室温下很脆，加工和可靠性是难题。若能用局部再结晶/晶粒细化修复缺陷、调控局部性能，才可能把这一材料推近互连应用。'
            : 'Why bother with molybdenum? In chip interconnects copper’s resistivity rises at the nanoscale, and Mo is a candidate replacement whose resistivity does not rise with scaling. But Mo is brittle at room temperature, which complicates processing and reliability. If local recrystallization or grain refinement could repair defects and tune local properties, the material might move closer to interconnect use.'}
        </li>
        <li>
          {zh
            ? '最关键的限制是“瞬态失稳（transient instability）”：新晶粒在 pop-in 时出现，但继续压入超过临界点就会消失。只有 pop-in 后立即停止加载才能保留再结晶区。这意味着工艺窗口很窄，也从侧面说明该现象离“随意局部退火”还很远。'
            : 'The key limitation is transient instability: new grains appear at a pop-in, but pushing past a critical point makes them disappear. Only stopping immediately after the pop-in preserves the recrystallized zone. That narrow process window shows how far the effect is from arbitrary local annealing.'}
        </li>
        <li>
          {zh
            ? '证据结构是“实验 + 模拟”，新闻事实没有给出新晶粒尺寸、保留温度/时间稳定性、临界载荷或可重复性数据；这些都需要回到 PNAS 论文核对。'
            : 'The evidence combines experiments and simulations. The news facts give no grain sizes, retention/stability data, critical loads or reproducibility statistics; those must be checked against the PNAS paper.'}
        </li>
        <li>
          {zh
            ? '本页的 Hertz 接触、Arrhenius 加速倍数与 Hall–Petch 曲线都是说明性估算：弹性常数、激活能 Q、σ₀ 与 k 均为文献典型值或本页设定（illustrative assumptions used here），不是论文的测量结果。研究由美国国家科学基金会（NSF）资助。论文原文见 '
            : 'The Hertz contact, Arrhenius factors and Hall–Petch curves here are illustrative estimates: elastic constants, activation energy Q, sigma_0 and k are literature-typical values or page assumptions (illustrative assumptions used here), not measurements from the paper. The work was funded by the US National Science Foundation (NSF). The paper is at '}
          <a className={linkStyle} href={fullText} target="_blank" rel="noreferrer">
            pnas.org
          </a>
          {zh ? '。' : '.'}
        </li>
      </ul>
    </>
  )
}

export default function MolybdenumPage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      related={[
        ['nbp-semimetal-nanoribbons', zh ? 'NbP 纳米带：越窄越导电' : 'NbP nanoribbons: narrower, more conductive'],
        ['lasch-near-room-superconductivity', zh ? '接近 270 K 的超导转变' : 'A superconducting transition near 270 K'],
      ]}
      content={{
        contact: <ContactLab zh={zh} />,
        thermal: <ThermalLab zh={zh} />,
        grains: <GrainsLab zh={zh} />,
        limits: <Limits zh={zh} />,
      }}
    />
  )
}

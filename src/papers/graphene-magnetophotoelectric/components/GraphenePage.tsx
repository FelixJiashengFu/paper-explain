import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Plot, sample } from '../../_shared/Plot'
import { DataTable, Readings, Slider, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { bibtex, fullText, meta, sections } from '../data/study'
import {
  blackbodyBelowGapFraction,
  cyclotronRadiusUm,
  orbitDiameterUm,
  orbitFrequencyGHz,
  orbitPeriodPs,
  photonWavelengthNm,
  siliconCutoffWavelengthNm,
} from '../engine/graphene'

// Illustrative Fermi velocity used throughout the page; not a measured input to the paper.
const VF = 1e6
const BLACKBODY_T = 5778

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

function OrbitLab({ zh }: { zh: boolean }) {
  const [energy, setEnergy] = useState(0.1)
  const [field, setField] = useState(0.1)
  const rc = cyclotronRadiusUm(energy, field, VF)
  const diameter = orbitDiameterUm(energy, field, VF)
  const period = orbitPeriodPs(energy, field, VF)
  const frequency = orbitFrequencyGHz(energy, field, VF)
  const wavelength = photonWavelengthNm(energy)
  const curve = sample(0.02, 1, 98, (b) => cyclotronRadiusUm(energy, b, VF))
  const yTicks = axisTicks(cyclotronRadiusUm(energy, 0.02, VF))
  const isExample = Math.abs(energy - 0.1) < 1e-9 && Math.abs(field - 0.1) < 1e-9
  return (
    <>
      <p>
        {zh
          ? '石墨烯中的低能载流子是无质量的狄拉克费米子（massless Dirac fermion），色散关系是线性的，所以回旋半径只由能量和磁场决定：'
          : 'Low-energy carriers in graphene are massless Dirac fermions with a linear dispersion, so the cyclotron radius is set by energy and magnetic field alone:'}
      </p>
      <MathFormula
        display
        tex={String.raw`r_c=\frac{E}{e\,v_F B}\qquad\Rightarrow\qquad r_c\,[\mu\mathrm{m}]=\frac{E\,[\mathrm{eV}]}{(v_F/10^6)\,B\,[\mathrm{T}]}`}
      />
      <p>
        {zh
          ? '电子和空穴带相反电荷，因此在同一个垂直磁场里沿相反方向回旋。相邻电极的间距要与轨道尺寸匹配；在本页的几何示意里，取间距 d 约为轨道直径 2r_c（这不是论文给出的精确判据）。轨道周期与回旋频率则为：'
          : 'Electrons and holes carry opposite charge, so they orbit in opposite directions in the same perpendicular field. The spacing between electrodes must match the orbit size; in the schematic geometry used here, d is taken as roughly the orbit diameter 2r_c (not an exact criterion from the paper). The orbit period and cyclotron frequency are'}
      </p>
      <MathFormula
        display
        tex={String.raw`d\simeq 2r_c,\qquad T=\frac{2\pi r_c}{v_F},\qquad f_c=\frac{1}{T}`}
      />
      <p>
        {zh
          ? '下面取 v_F = 1.0×10⁶ m/s 作为本页的说明性假设（illustrative assumptions used here）：它是石墨烯费米速度的一个典型量级，没有出现在新闻事实中，只影响数值标度（r_c ∝ 1/v_F，T ∝ 1/v_F²）。拖动两个滑块，看回旋半径与轨道周期怎样随光子能量和磁场变化。'
          : 'We take v_F = 1.0×10⁶ m/s as an illustrative assumption used here: it is a typical magnitude for graphene’s Fermi velocity, is not part of the news facts, and only sets the scale (r_c scales as 1/v_F, T as 1/v_F²). Move the two sliders to see how the orbit radius and period respond to photon energy and magnetic field.'}
      </p>
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '光子能量 E (eV)' : 'Photon energy E (eV)'}
            value={energy}
            min={0.02}
            max={0.5}
            step={0.01}
            digits={2}
            onChange={setEnergy}
          />
          <Slider
            label={zh ? '磁场 B (T)' : 'Magnetic field B (T)'}
            value={field}
            min={0.02}
            max={1}
            step={0.01}
            digits={2}
            onChange={setField}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '回旋半径 r_c' : 'Cyclotron radius r_c', rc.toFixed(2) + ' µm'],
                [zh ? '轨道直径 2r_c' : 'Orbit diameter 2r_c', diameter.toFixed(2) + ' µm'],
                [zh ? '轨道周期 T' : 'Orbit period T', period.toFixed(2) + ' ps'],
                [zh ? '回旋频率 f_c' : 'Cyclotron frequency f_c', frequency.toFixed(1) + ' GHz'],
              ]}
            />
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {zh
              ? `当前光子波长 λ = hc/E ≈ ${(wavelength / 1000).toFixed(2)} µm；若按电极间距 d ≈ 2r_c，则 d ≈ ${diameter.toFixed(2)} µm。`
              : `Current photon wavelength lambda = hc/E is about ${(wavelength / 1000).toFixed(2)} µm; with d ≈ 2r_c the electrode spacing would be about ${diameter.toFixed(2)} µm.`}
          </p>
        </div>
        <Plot
          title={zh ? `回旋半径 r_c 随磁场 B 的变化（E = ${energy.toFixed(2)} eV）` : `Cyclotron radius r_c versus field B (E = ${energy.toFixed(2)} eV)`}
          xLabel={zh ? '磁场 B (T)' : 'Magnetic field B (T)'}
          xTicks={[0.02, 0.25, 0.5, 0.75, 1]}
          yTicks={yTicks}
          cursor={field}
          curves={[{ name: `r_c (${energy.toFixed(2)} eV)`, points: curve }]}
        />
      </div>
      <p>
        {zh
          ? `取默认的 E = 0.1 eV、B = 0.1 T：r_c = ${cyclotronRadiusUm(0.1, 0.1, VF).toFixed(2)} µm、轨道直径 ${orbitDiameterUm(0.1, 0.1, VF).toFixed(2)} µm、周期 ${orbitPeriodPs(0.1, 0.1, VF).toFixed(2)} ps、频率 ${orbitFrequencyGHz(0.1, 0.1, VF).toFixed(1)} GHz；光子波长约 ${(photonWavelengthNm(0.1) / 1000).toFixed(1)} µm，属于红外。新闻事实指出，对红外光，电极间距为微米量级、磁场约 0.1 T（可用永磁体）即可；这个默认点正好给出“轨道直径 2 µm ⇒ 电极间距微米量级”的量级示例，但 2 µm 是本页按公式算出的示例值，不是新闻稿给出的器件参数。`
          : `At the default E = 0.1 eV and B = 0.1 T: r_c = ${cyclotronRadiusUm(0.1, 0.1, VF).toFixed(2)} µm, orbit diameter ${orbitDiameterUm(0.1, 0.1, VF).toFixed(2)} µm, period ${orbitPeriodPs(0.1, 0.1, VF).toFixed(2)} ps and frequency ${orbitFrequencyGHz(0.1, 0.1, VF).toFixed(1)} GHz, with a photon wavelength near ${(photonWavelengthNm(0.1) / 1000).toFixed(1)} µm in the infrared. The news facts say that for infrared light the electrode spacing is micrometre-scale, the field about 0.1 T (a permanent magnet can supply it) and the voltage a few volts. This default point illustrates the “2 µm orbit diameter implies micrometre-scale spacing” estimate, but 2 µm is calculated here from the formula, not a device parameter quoted in the release.`}
      </p>
      {isExample && (
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {zh
            ? '你正停在新闻事实里的基准量级：E = 0.1 eV、B = 0.1 T ⇒ 回旋半径 1 µm、轨道直径 2 µm。'
            : 'You are at the benchmark point from the news facts: E = 0.1 eV and B = 0.1 T give a 1 µm radius and a 2 µm orbit diameter.'}
        </p>
      )}
    </>
  )
}

function Guardrail({ zh }: { zh: boolean }) {
  return (
    <>
      <p>
        {zh
          ? '石墨烯没有带隙（bandgap），光生电子和空穴很容易混合，难以直接产生可用的光电流。这篇论文的出发点是：垂直磁场对两种载流子的洛伦兹力方向相反，让电子和空穴朝相反方向做圆周运动：'
          : 'Graphene has no bandgap, so photogenerated electrons and holes mix easily and a usable photocurrent is hard to extract. The paper starts from the fact that a perpendicular magnetic field bends the two carrier types in opposite directions:'}
      </p>
      <MathFormula display tex={String.raw`\mathbf{F}=\pm e\,(\mathbf{v}\times\mathbf{B})`} />
      <p>
        {zh
          ? '接着在绝缘层（insulator）上方制作一排窄金属电极并施加电压，在石墨烯中形成势垒（potential barrier），当作“电护栏”（guardrail）。负势垒排斥电子、放行空穴，正势垒则相反；载流子在势垒上反复反弹、沿着护栏前进，最终被导向不同的触点。这样一来，无需切割或折叠石墨烯边缘，就能把两类载流子分开。'
          : 'A row of narrow metal electrodes on top of an insulator is then voltage-biased to create potential barriers in graphene that act as guardrails. A negative barrier repels electrons and lets holes through; a positive barrier does the opposite. Carriers bounce repeatedly off the barriers, travel along them and are steered to different contacts. No cut or folded graphene edge is needed to separate the two carrier types.'}
      </p>
      <DataTable
        caption={zh ? '电护栏的选通规则（定性）' : 'Which carrier each guardrail admits (qualitative)'}
        head={zh ? ['势垒极性', '电子', '空穴'] : ['Barrier polarity', 'Electrons', 'Holes']}
        rows={[
          [zh ? '负势垒（负电压）' : 'Negative barrier (negative voltage)', zh ? '被排斥' : 'Repelled', zh ? '被放行' : 'Admitted'],
          [zh ? '正势垒（正电压）' : 'Positive barrier (positive voltage)', zh ? '被放行' : 'Admitted', zh ? '被排斥' : 'Repelled'],
        ]}
      />
      <p>
        {zh
          ? '护栏要起作用，势垒必须足够宽、足够高，而且相邻电极的间距要与载流子的回旋轨道尺寸匹配。作为几何匹配的示意（定性条件），可以写成：'
          : 'For the guardrails to work, the barriers must be wide and high enough, and adjacent electrodes must be spaced to match the cyclotron orbit. A schematic geometric condition is'}
      </p>
      <MathFormula
        display
        tex={String.raw`w_{\mathrm{barrier}}\gtrsim 2r_c,\qquad d\simeq 2r_c=\frac{2E}{e\,v_F B}`}
      />
      <p>
        {zh
          ? '这里的两条不等式是示意性的判据，不是论文给出的精确阈值。新闻事实给出的器件级参数是：对红外光，电极间距为微米量级，磁场约 0.1 T（可用永磁体）即可，电极电压几伏；电压可调，电极阵列可扩展到大面积，还可以堆叠多层石墨烯并加反射镜（mirror）增强吸收。'
          : 'These two relations are schematic criteria, not exact thresholds from the paper. The device-level figures in the news facts are: for infrared light, micrometre-scale electrode spacing, a field of about 0.1 T (available from a permanent magnet) and electrode voltages of a few volts. Voltages are tunable, the electrode array can scale to large areas, and multiple graphene layers plus a mirror can be stacked to boost absorption.'}
      </p>
      <p>
        {zh
          ? '回到上一节的默认点 E = 0.1 eV、B = 0.1 T：2r_c = 2 µm，与“间距微米量级”相符；把磁场调低到 0.02 T，轨道直径会放大到 10 µm，说明间距与磁场是一对相互牵制的设计参数（数值为本页按 r_c = E/(e v_F B) 的计算）。'
          : 'Back at the default E = 0.1 eV and B = 0.1 T: 2r_c = 2 µm, consistent with micrometre-scale spacing. Lowering the field to 0.02 T enlarges the orbit diameter to 10 µm, showing that spacing and field are coupled design parameters (values computed here from r_c = E/(e v_F B)).'}
      </p>
    </>
  )
}

function SiliconLab({ zh }: { zh: boolean }) {
  const [eg, setEg] = useState(1.12)
  const cutoff = siliconCutoffWavelengthNm(eg)
  const fraction = blackbodyBelowGapFraction(eg, BLACKBODY_T)
  const curve = sample(0.5, 2, 150, (e) => blackbodyBelowGapFraction(e, BLACKBODY_T))
  const siliconFraction = blackbodyBelowGapFraction(1.12, BLACKBODY_T)
  return (
    <>
      <p>
        {zh
          ? '硅太阳能电池（silicon solar cell）的带隙约为 1.12 eV，能量低于带隙的光子（波长长于截止波长）无法被硅有效吸收。石墨烯没有带隙，原则上可以吸收这些低能红外光；论文的磁光电方案瞄准的正是硅利用不了的那部分太阳光谱。'
          : 'Silicon solar cells have a bandgap of about 1.12 eV, so photons below the gap (wavelengths longer than the cutoff) cannot be absorbed efficiently. Gapless graphene can in principle absorb this low-energy infrared light, and the magnetophotoelectric scheme targets exactly the part of the solar spectrum that silicon cannot use.'}
      </p>
      <p>
        {zh ? '带隙与截止波长的换算关系为：' : 'The bandgap-to-cutoff conversion is'}
      </p>
      <MathFormula display tex={String.raw`\lambda_g=\frac{hc}{E_g}\approx\frac{1239.84\ \mathrm{eV\cdot nm}}{E_g}`} />
      <p>
        {zh
          ? '要判断“硅错过的能量有多少”，可以用黑体谱估算落在带隙以下的辐射功率占比。令 x = E/(k_B T)，x_g = E_g/(k_B T)，则带隙以下（E < E_g）的功率占比为：'
          : 'To estimate how much energy silicon misses, integrate the blackbody spectrum below the gap. With x = E/(k_B T) and x_g = E_g/(k_B T), the power fraction below the gap (E < E_g) is'}
      </p>
      <MathFormula
        display
        tex={String.raw`f_{\mathrm{BB}}(E_g,T)=\frac{1}{\pi^4/15}\int_0^{x_g}\frac{x^3}{e^x-1}\,dx,\qquad x_g=\frac{E_g}{k_B T}`}
      />
      <p>
        {zh
          ? `把 E_g = 1.12 eV、T = 5778 K 代入，本页数值积分得到 f_BB ≈ ${siliconFraction.toFixed(3)}，即约 ${(siliconFraction * 100).toFixed(0)}%（接近四分之一）的辐射功率落在硅带隙以下。请注意：这是 5778 K 黑体估算，不是 AM1.5G 实测光谱，也没有计入大气吸收和电池结构；实际可被硅错过的太阳光比例会随光谱与器件而变。`
          : `Substituting E_g = 1.12 eV and T = 5778 K, the numerical integral here gives f_BB ≈ ${siliconFraction.toFixed(3)}, or about ${(siliconFraction * 100).toFixed(0)}% (close to a quarter) of the radiated power below silicon’s gap. Note that this is a 5778 K blackbody estimate, not the measured AM1.5G spectrum, and it ignores atmospheric absorption and cell structure; the real fraction of sunlight missed by silicon varies with spectrum and device.`}
      </p>
      <p>
        {zh
          ? '下面拖动带隙滑块（0.5–2.0 eV），同时看截止波长与 5778 K 黑体带隙以下功率占比怎样变化。滑块范围是本页的探索设定；1.12 eV 来自新闻事实，5778 K 则是太阳表面温度的黑体近似，这些都属于本页的说明性假设（illustrative assumptions used here）。'
          : 'Drag the bandgap slider (0.5–2.0 eV) to see the cutoff wavelength and the 5778 K blackbody fraction below the gap change together. The slider range is an exploration setting here; 1.12 eV comes from the news facts and 5778 K is a blackbody approximation to the solar surface, both illustrative assumptions used here.'}
      </p>
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '带隙 E_g (eV)' : 'Bandgap E_g (eV)'}
            value={eg}
            min={0.5}
            max={2}
            step={0.01}
            digits={2}
            onChange={setEg}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '带隙 E_g' : 'Bandgap E_g', eg.toFixed(2) + ' eV'],
                [zh ? '截止波长 λ_g' : 'Cutoff wavelength λ_g', cutoff.toFixed(0) + ' nm'],
                [zh ? '带隙以下黑体功率占比（5778 K）' : 'Blackbody power below gap (5778 K)', (fraction * 100).toFixed(1) + '%'],
                [zh ? '硅参考（1.12 eV）' : 'Silicon reference (1.12 eV)', siliconCutoffWavelengthNm(1.12).toFixed(0) + ' nm'],
              ]}
            />
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {zh
              ? `E_g = ${eg.toFixed(2)} eV ⇒ λ_g = ${cutoff.toFixed(0)} nm，对应 f_BB（5778 K）≈ ${(fraction * 100).toFixed(1)}%。`
              : `E_g = ${eg.toFixed(2)} eV gives λ_g = ${cutoff.toFixed(0)} nm and f_BB (5778 K) ≈ ${(fraction * 100).toFixed(1)}%.`}
          </p>
        </div>
        <Plot
          title={zh ? '5778 K 黑体：带隙以下功率占比' : '5778 K blackbody: power fraction below the gap'}
          xLabel={zh ? '带隙 E_g (eV)' : 'Bandgap E_g (eV)'}
          xTicks={[0.5, 0.75, 1, 1.25, 1.5, 1.75, 2]}
          yTicks={[0, 0.25, 0.5, 0.75, 1]}
          cursor={eg}
          curves={[{ name: zh ? '带隙以下功率占比' : 'Power fraction below gap', points: curve }]}
        />
      </div>
      <p>
        {zh
          ? `带隙越大，截止波长越短，落在带隙以下的黑体功率占比越高：E_g = 0.5 eV 时约 ${(blackbodyBelowGapFraction(0.5, BLACKBODY_T) * 100).toFixed(1)}%，E_g = 2.0 eV 时约 ${(blackbodyBelowGapFraction(2.0, BLACKBODY_T) * 100).toFixed(1)}%。这些曲线只是 5778 K 黑体谱的数学结果，不代表具体电池的效率。`
          : `A larger bandgap means a shorter cutoff and a larger share of blackbody power below the gap: about ${(blackbodyBelowGapFraction(0.5, BLACKBODY_T) * 100).toFixed(1)}% at E_g = 0.5 eV and about ${(blackbodyBelowGapFraction(2.0, BLACKBODY_T) * 100).toFixed(1)}% at E_g = 2.0 eV. These curves are pure mathematics of the 5778 K blackbody spectrum and say nothing about a real cell’s efficiency.`}
      </p>
    </>
  )
}

function Limits({ zh }: { zh: boolean }) {
  return (
    <>
      <DataTable
        caption={zh ? '方案要点、已报道状态与本页提醒' : 'Proposal ingredients, reported status and caveats'}
        head={zh ? ['方案要点', '新闻给出的状态', '本页提醒'] : ['Ingredient', 'Status in the news', 'Caveat here']}
        rows={[
          [
            zh ? '用电压护栏分开电子和空穴' : 'Separating electrons and holes with voltage guardrails',
            zh ? '计算物理条件、尚未做实验' : 'Calculated conditions; no experiment yet',
            zh ? '真实势垒形状、无序与界面态都没有进入本页模型' : 'Real barrier shapes, disorder and interface states are absent from the model here',
          ],
          [
            zh ? '红外波段：间距 µm、磁场约 0.1 T、电压几伏' : 'Infrared: micrometre spacing, about 0.1 T, a few volts',
            zh ? '0.1 T 可用永磁体；电压可调' : '0.1 T is within reach of a permanent magnet; voltage is tunable',
            zh ? '仍需要外加磁场；无磁场方案不在本文范围' : 'An external field is still required; field-free operation is outside the paper',
          ],
          [
            zh ? '无需切割/折叠石墨烯边缘；阵列可扩展' : 'No cut or folded edge; scalable electrode array',
            zh ? '方案优势；可扩展到大面积' : 'Presented as advantages; scalable to large areas',
            zh ? '对石墨烯质量和电极加工精度的要求待评估' : 'Graphene quality and fabrication tolerances remain to be assessed',
          ],
          [
            zh ? '堆叠多层石墨烯并加反射镜增强吸收' : 'Stacked graphene layers plus a mirror to boost absorption',
            zh ? '文中提出的增强吸收手段' : 'Proposed absorption enhancement',
            zh ? '吸收增强与势垒均匀性、载流子分流的权衡待研究' : 'Trade-offs with barrier uniformity and carrier separation remain open',
          ],
        ]}
      />
      <ul className="list-disc space-y-2 pl-5">
        <li>
          {zh
            ? '最重要的一条：这是理论方案。新闻事实明确说“计算物理条件、尚未做实验”，所以本页的所有公式与滑块都是对提议机制的量级估算，不是器件性能。'
            : 'Most importantly, this is a theoretical proposal. The news facts explicitly say that only physical conditions were calculated and no experiment has been done, so every formula and slider here is an order-of-magnitude estimate of the proposed mechanism, not device performance.'}
        </li>
        <li>
          {zh
            ? '论文的思路是用磁场让电子和空穴反向回旋，再用电压护栏分选，从而利用硅太阳能电池无法利用的低能红外光。但新闻事实没有给出效率、响应度或工作带宽等指标，不能把 0.1 T、微米间距、几伏当成已经实现的器件参数。'
            : 'The idea is to make electrons and holes orbit in opposite directions and sort them with voltage guardrails, harvesting low-energy infrared light that silicon solar cells cannot use. The news facts give no efficiency, responsivity or bandwidth, so 0.1 T, micrometre spacing and a few volts must not be read as demonstrated device parameters.'}
        </li>
        <li>
          {zh
            ? '值得继续追问的点：势垒“足够宽、足够高”具体是多少？室温下的热展宽会不会削弱势垒？势垒边缘的电场不均匀时，回旋轨道还会被整齐分流吗？多层堆叠加反射镜后，势垒与载流子路径是否仍可控？这些问题的答案不在新闻稿里。'
            : 'Questions worth pushing on: how wide and high must the barriers be? Would thermal broadening at room temperature wash them out? If the field near the barrier edges is non-uniform, do orbits still split cleanly? With stacked layers and a mirror, are barriers and carrier paths still controllable? The release does not answer these.'}
        </li>
        <li>
          {zh
            ? '本页只复算标准公式（回旋半径、轨道周期、波长换算与 5778 K 黑体积分），其中 v_F = 1×10⁶ m/s 是说明性假设。论文原文见 '
            : 'This page recomputes only standard formulas (cyclotron radius, orbit period, wavelength conversion and the 5778 K blackbody integral), with v_F = 1×10⁶ m/s as an illustrative assumption. The paper is at '}
          <a className={linkStyle} href={fullText} target="_blank" rel="noreferrer">
            journals.aps.org
          </a>
          {zh ? '；相关报道来自 HZDR 2026-12-16 的新闻稿。' : '; the accompanying release is HZDR’s news item of 2026-12-16.'}
        </li>
      </ul>
    </>
  )
}

export default function GraphenePage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      related={[
        ['nbp-semimetal-nanoribbons', zh ? 'NbP 纳米带：越窄越导电' : 'NbP nanoribbons: narrower, more conductive'],
        ['bismuth-sulfide-pseudo-direct', zh ? '硫化铋的准直接带隙' : 'Pseudo-direct bandgap in bismuth sulfide'],
      ]}
      content={{
        orbit: <OrbitLab zh={zh} />,
        guardrail: <Guardrail zh={zh} />,
        silicon: <SiliconLab zh={zh} />,
        limits: <Limits zh={zh} />,
      }}
    />
  )
}

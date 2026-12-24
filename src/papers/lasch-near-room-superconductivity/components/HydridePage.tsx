import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Plot, sample } from '../../_shared/Plot'
import { DataTable, Options, Readings, Slider, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { bibtex, fullText, meta, sections } from '../data/study'
import {
  glField,
  loopFromPeriod,
  periodFromDiameter,
  ucfMeanFreePath,
  whhReduced,
  zeroResistance,
} from '../engine/hydride'

// Sample S1. Tc = 264 K at zero field is the printed onset, used here as the curve's end point.
const TC = 264
const GL0 = 179
const WHH0 = 237
const MEASURED = 14
const glCurve = sample(0, TC, 2 * TC, (t) => glField(t, TC, GL0))
const whhCurve = sample(0, TC, 2 * TC, (t) => WHH0 * whhReduced(t / TC))

function Evidence({ zh }: { zh: boolean }) {
  const [exponent, setExponent] = useState(Number(Math.log10(27274).toFixed(2)))
  const full = exponent >= 4.44
  const n = full ? 27274 : Math.round(10 ** exponent)
  const { standardError, bound95 } = zeroResistance(-0.0128, 40.2, n)
  return (
    <>
      <p>
        {zh
          ? '作者先用聚焦离子束把 LaSc₂ 前驱体切成微结构，再和 NH₃BH₃ 一起封进金刚石压砧，加压后用激光加热合成。S1 切成带孔的十字，S2 是不带孔的方块，S5 按常规方法手工装样作对照。'
          : 'LaSc₂ precursors are cut with a focused ion beam, sealed with NH₃BH₃ in a diamond anvil cell, pressurized and laser heated. S1 starts as a cross with a central hole, S2 as a plain square. S5 is loaded by hand as a reference.'}
      </p>
      <DataTable
        caption={zh ? '样品与转变温度（正文与图 2）' : 'Samples and transition temperatures (main text and Fig. 2)'}
        head={zh ? ['样品', '压力', '起始温度', '零电阻温度'] : ['Sample', 'Pressure', 'Onset', 'Zero resistance']}
        rows={[
          ['S1', '246 GPa', '≈ 264 K', '≈ 237 K'],
          ['S2', '253 GPa', '≈ 260 K', '≈ 216 K'],
          ['S3–S5', '240–260 GPa', '262–267 K', '—'],
          [
            'S6–S9 · LaH₁₀',
            '—',
            zh ? '250 K 以上未见转变' : 'No transition above 250 K',
            '—',
          ],
        ]}
      />
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? 'S2 的压力在正文中是 253 GPa，图 2d 图注中是 260 GPa，可能对应不同的测量时间。'
          : 'The text gives 253 GPa for S2, while the Fig. 2d caption gives 260 GPa. The two values may refer to different runs.'}
      </p>
      <p>
        {zh
          ? '图 2f 统计了 S1 在 230 K 以下的 27,274 个电阻值，均值为 −12.8 nΩ，均方根涨落为 40.2 µΩ。负的均值没有物理含义，要看它离零有几个标准误差。若各点相互独立，'
          : 'Figure 2f collects 27,274 resistance readings of S1 below 230 K, with a mean of −12.8 nΩ and an r.m.s. fluctuation of 40.2 µΩ. The negative sign has no physical meaning. What matters is the distance from zero in standard errors. For independent readings,'}
      </p>
      <MathFormula display tex={String.raw`\mathrm{SE}=\frac{\sigma}{\sqrt N}=\frac{40.2\ \mu\Omega}{\sqrt{27274}}\approx 0.24\ \mu\Omega`} />
      <div className={panel}>
        <Slider
          label={zh ? 'log₁₀(平均点数)' : 'log₁₀(readings averaged)'}
          value={exponent}
          min={1}
          max={4.44}
          step={0.01}
          digits={2}
          onChange={setExponent}
        />
        <div aria-live="polite">
          <Readings
            items={[
              [zh ? '平均点数' : 'Readings', n.toLocaleString('en-US')],
              [zh ? '标准误差' : 'Standard error', standardError.toFixed(2) + ' µΩ'],
              [zh ? '|R| 的 95% 上限' : '95% bound on |R|', bound95.toFixed(2) + ' µΩ'],
              [zh ? '单点涨落' : 'Single-reading r.m.s.', '40.2 µΩ'],
            ]}
          />
        </div>
      </div>
      <p>
        {zh
          ? '用全部数据时，均值离零只有 0.05 个标准误差，与零电阻一致，95% 上限约 0.5 µΩ。这是本页按独立读数估算的。若相邻读数相关，或仪器有固定偏移，真实上限会更宽。原文只说电阻低于检测极限。'
          : 'With all readings, the mean lies 0.05 standard errors from zero, consistent with zero resistance, and the 95% bound is about 0.5 µΩ. This is our estimate for independent readings. Correlated readings or a fixed instrument offset would widen it. The paper itself states only that the resistance is below its detection limit.'}
      </p>
    </>
  )
}

function Critical({ zh }: { zh: boolean }) {
  const [temperature, setTemperature] = useState(200)
  const [view, setView] = useState<'full' | 'near'>('full')
  const near = view === 'near'
  const gl = glField(temperature, TC, GL0)
  const whh = WHH0 * whhReduced(temperature / TC)
  const visible = (points: typeof glCurve) => (near ? points.filter(([t]) => t >= 250) : points)
  return (
    <>
      <p>
        {zh
          ? '磁场越强，转变温度越低。作者以电阻降到正常态 90% 的位置定义 S1 的上临界场，最高测到 14 T，再用两种模型外推到绝对零度。Ginzburg–Landau 形式得到 179 T，脏极限 WHH 模型得到 237 T。由此估计的相干长度约为 1.36 和 1.18 nm。'
          : 'A stronger field lowers the transition. The upper critical field of S1 is read where the resistance drops to 90% of its normal value, in fields up to 14 T, and extrapolated to zero temperature with two models. The Ginzburg–Landau form gives 179 T and the dirty-limit WHH model 237 T, or coherence lengths of about 1.36 and 1.18 nm.'}
      </p>
      <MathFormula
        display
        tex={String.raw`\begin{aligned}\text{GL}\quad & H_{c2}(T)=H_{c2}(0)\,\bigl[1-(T/T_c)^2\bigr]\\[4pt]\text{WHH}\quad & \ln\frac{T_c}{T}=\psi\!\left(\tfrac12+\tfrac{h}{2t}\right)-\psi\!\left(\tfrac12\right)\\[4pt]& \xi(0)=\sqrt{\frac{\Phi_0}{2\pi\mu_0H_{c2}(0)}}\end{aligned}`}
      />
      <div className={labGrid}>
        <div className={panel}>
          <Options
            label={zh ? '显示范围' : 'Range'}
            value={view}
            onChange={setView}
            choices={[
              ['full', zh ? '0–264 K · 含外推' : '0–264 K · extrapolated'],
              ['near', zh ? '250 K 以上 · 实测附近' : 'Above 250 K · near the data'],
            ]}
          />
          <Slider
            label={zh ? '温度 (K)' : 'Temperature (K)'}
            value={temperature}
            min={0}
            max={TC}
            step={0.5}
            digits={1}
            onChange={setTemperature}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                ['GL', gl.toFixed(1) + ' T'],
                ['WHH', whh.toFixed(1) + ' T'],
                [zh ? '两者之差' : 'Difference', Math.abs(whh - gl).toFixed(1) + ' T'],
                [zh ? '实测上限' : 'Highest field', MEASURED + ' T'],
              ]}
            />
          </div>
        </div>
        <Plot
          title={zh ? 'S1 的上临界场 (T)' : 'Upper critical field of S1 (T)'}
          xLabel={zh ? '温度 T (K)' : 'Temperature T (K)'}
          xTicks={near ? [250, 254, 258, 262, 266] : [0, 50, 100, 150, 200, 250, 300]}
          yTicks={near ? [0, 5, 10, 15, 20] : [0, 50, 100, 150, 200, 250]}
          cursor={near && temperature < 250 ? undefined : temperature}
          curves={[
            { name: 'GL', points: visible(glCurve) },
            { name: 'WHH', points: visible(whhCurve), dash: '9 5' },
            {
              name: zh ? '14 T · 实测上限' : '14 T · highest field',
              points: [
                [near ? 250 : 0, MEASURED],
                [near ? 266 : 300, MEASURED],
              ],
              dash: '2 5',
            },
          ]}
        />
      </div>
      <p>
        {zh
          ? '把范围切到 250 K 以上，两条曲线几乎重合。转变点附近的斜率分别约为 1.36 和 1.30 T/K，14 T 只能把转变压低约 11 K。零温数值相差 58 T，主要来自模型的形状，数据本身无法区分。'
          : 'Above 250 K the two curves nearly coincide. Their slopes at the transition are about 1.36 and 1.30 T/K, so 14 T moves the transition by only about 11 K. The 58 T gap at zero temperature comes mainly from the shape of the models. The data cannot tell them apart.'}
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '曲线由两个外推值反算，取 Tc = 264 K，GL 采用 1 − (T/Tc)² 形式。原文没有印出拟合所用的 Tc 和 GL 公式，这两项是本页的假设。'
          : 'The curves are rebuilt from the two extrapolated values with Tc = 264 K and the 1 − (T/Tc)² form for GL. The paper does not print the fitted Tc or its GL expression, so both are assumptions made here.'}
      </p>
    </>
  )
}

function LoopDrawing({ zh, diameterNm }: { zh: boolean; diameterNm: number }) {
  // 1 µm is 88 units.
  const scale = 88
  const r = (diameterNm / 2000) * scale
  return (
    <figure className="min-w-0 rounded-2xl border border-black/10 bg-white/50 p-3 dark:border-white/10 dark:bg-slate-950/40">
      <figcaption className="px-1 text-sm font-semibold">
        {zh ? '同一比例下的孔、磁通环与 XRD 步长' : 'Hole, flux loop and XRD step on one scale'}
      </figcaption>
      <svg
        viewBox="0 0 440 236"
        role="img"
        className="mx-auto block w-full max-w-xl text-[14px]"
        fill="currentColor"
        aria-label={
          zh
            ? '左边是直径 2 微米的孔，中间是由磁阻周期换算的等面积圆环，右边是 1 微米的 X 射线扫描步长'
            : 'A 2 µm hole on the left, the equal-area loop from the oscillation period in the middle and the 1 µm X-ray step on the right'
        }
      >
        <circle cx="104" cy="112" r={scale} fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 5" />
        <text x="104" y="117" textAnchor="middle">
          2 µm
        </text>
        <text x="104" y="224" textAnchor="middle">
          {zh ? '前驱体的孔' : 'Precursor hole'}
        </text>
        <g className="text-blue-700 dark:text-blue-300">
          <circle cx="256" cy="112" r={r} fill="currentColor" fillOpacity=".2" stroke="currentColor" strokeWidth="2.4" />
          <text x="256" y={112 + r + 20} textAnchor="middle">
            {diameterNm.toFixed(0)} nm
          </text>
          <text x="256" y="224" textAnchor="middle">
            {zh ? '等效磁通环' : 'Equal-area loop'}
          </text>
        </g>
        <g className="text-amber-700 dark:text-amber-300">
          <rect x="332" y="68" width={scale} height={scale} fill="currentColor" fillOpacity=".12" stroke="currentColor" strokeWidth="2" />
          <text x="376" y="117" textAnchor="middle">
            1 µm
          </text>
          <text x="376" y="224" textAnchor="middle">
            {zh ? 'XRD 步长' : 'XRD step'}
          </text>
        </g>
      </svg>
    </figure>
  )
}

function Loops({ zh }: { zh: boolean }) {
  const [period, setPeriod] = useState(0.12)
  const { area, diameterNm } = loopFromPeriod(period)
  return (
    <>
      <p>
        {zh
          ? '转变刚开始时，S1 的磁阻随磁场振荡，主周期约 0.12 T，在零场附近最明显，正常态中则完全消失。降温后出现更多周期。作者认为，一种自然的来源是由约瑟夫森结连接的超导网络，电流绕行的环每多穿过一个磁通量子，电阻就重复一次。'
          : 'Just below the onset, the resistance of S1 oscillates with field. The main period is about 0.12 T, the signal is strongest near zero field, and it vanishes in the normal state. More periods appear on cooling. The authors see a network of Josephson-coupled superconducting islands as a natural origin. Each extra flux quantum through a current loop repeats the resistance.'}
      </p>
      <MathFormula display tex={String.raw`\Delta B\cdot A=\Phi_0=\frac{h}{2e}\qquad\Rightarrow\qquad d=2\sqrt{\frac{\Phi_0}{\pi\,\Delta B}}`} />
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '振荡周期 ΔB (T)' : 'Period ΔB (T)'}
            value={period}
            min={0.01}
            max={0.3}
            step={0.005}
            digits={3}
            onChange={setPeriod}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '环的面积' : 'Loop area', (area * 1e12).toFixed(4) + ' µm²'],
                [zh ? '等效直径' : 'Equivalent diameter', diameterNm.toFixed(0) + ' nm'],
                [zh ? '孔径 ÷ 环径' : 'Hole ÷ loop', (2000 / diameterNm).toFixed(1) + ' ×'],
                [zh ? '2 µm 孔的周期' : 'Period of a 2 µm hole', (periodFromDiameter(2e-6) * 1e3).toFixed(2) + ' mT'],
              ]}
            />
          </div>
        </div>
        <LoopDrawing zh={zh} diameterNm={diameterNm} />
      </div>
      <p>
        {zh
          ? '0.12 T 对应直径约 148 nm 的圆。2 µm 的孔应给出约 0.66 mT 的周期，相差约 180 倍，所以主周期不会来自预先切出的孔。148 nm 也远小于 XRD 约 1 µm 的扫描步长，现有结构图看不到这种环。'
          : 'A period of 0.12 T corresponds to a circle about 148 nm across. The 2 µm hole would give about 0.66 mT, some 180 times less, so the main period cannot come from the hole cut in advance. At 148 nm the loop is also far below the 1 µm step of the XRD maps, which could not reveal it.'}
      </p>
      <p>
        {zh
          ? `作者排除了两种其他来源。普适电导涨落若要在 260 K、约 1 µm 的器件中出现，平均自由程须超过 200 µm，本页按式 (1) 复算约为 ${(ucfMeanFreePath(260, 1e-6, 5e5) * 1e6).toFixed(0)} µm，明显不合理。隧穿结应有很强的非线性电流–电压关系，实验中没有看到。`
          : `Two other origins are excluded. Universal conductance fluctuations at 260 K in a device of about 1 µm would need a mean free path above 200 µm. Equation (1) gives about ${(ucfMeanFreePath(260, 1e-6, 5e5) * 1e6).toFixed(0)} µm here, which is unrealistic. A tunnel junction should show a strongly nonlinear current–voltage curve, and none is seen.`}
      </p>
    </>
  )
}

function Limits({ zh }: { zh: boolean }) {
  return (
    <>
      <DataTable
        caption={zh ? '四类证据分别支持什么' : 'What each line of evidence supports'}
        head={zh ? ['观察', '支持', '仍未回答'] : ['Observation', 'Supports', 'Still open']}
        rows={[
          [
            zh ? '电阻降到零' : 'Zero resistance',
            zh ? '存在贯通的超导通路' : 'A continuous superconducting path',
            zh ? '超导体积占多少' : 'The superconducting volume',
          ],
          [
            zh ? '磁场压低 Tc' : 'Tc falls with field',
            zh ? '转变与超导有关' : 'A superconducting transition',
            zh ? '零温上临界场' : 'The zero-temperature field',
          ],
          [
            zh ? '磁阻回滞' : 'Hysteresis',
            zh ? '第二类超导体的磁通钉扎' : 'Flux pinning in a type-II superconductor',
            zh ? '钉扎发生在哪里' : 'Where the flux is pinned',
          ],
          [
            zh ? '低场振荡' : 'Low-field oscillations',
            zh ? '相位相干的环状网络' : 'Phase-coherent loops',
            zh ? '网络的实际形貌' : 'The real shape of the network',
          ],
        ]}
      />
      <ul className="list-disc space-y-2 pl-5">
        <li>
          {zh
            ? '没有磁化率和超导能隙数据。作者明确写道，这两项测量仍然很有必要。'
            : 'There are no susceptibility or gap measurements. The authors write that both would be highly desirable.'}
        </li>
        <li>
          {zh
            ? '主相为 P6/mmm LaSc₂H₂₄，另有少量 Fm-3m LaH₁₀ 和几个未识别的衍射峰。作者认为目前不能把高 Tc 明确归给某一个相。'
            : 'P6/mmm LaSc₂H₂₄ dominates, with a minority Fm-3m LaH₁₀ phase and several unidentified peaks. The authors state that the high Tc cannot yet be assigned to one phase.'}
        </li>
        <li>
          {zh
            ? '此前两个团队报告了约 270 K 的转变，第三个团队在 250 K 以上没有看到转变。本文的温度略低于前两者。'
            : 'Two groups had reported transitions at about 270 K, while a third saw none above 250 K. The temperatures here are slightly below the first two.'}
        </li>
        <li>
          {zh
            ? '合成需要约 250 GPa，约为大气压的 250 万倍。结果检验的是物理机制，离常压应用还很远。'
            : 'Synthesis needs about 250 GPa, roughly 2.5 million atmospheres. The result tests a mechanism and is far from an ambient-pressure material.'}
        </li>
      </ul>
      <p>
        {zh ? '本页没有重做电阻拟合、Rietveld 精修或网络模拟。原始数据见 ' : 'This page does not repeat the resistance fits, Rietveld refinement or network simulation. The raw data are at '}
        <a className={linkStyle} href="https://doi.org/10.5281/zenodo.23506208" target="_blank" rel="noreferrer">
          Zenodo 23506208
        </a>
        {zh ? '。' : '.'}
      </p>
    </>
  )
}

export default function HydridePage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      related={[
        ['neural-superfluid-2024', zh ? '神经网络超流体波函数' : 'Neural superfluid wavefunctions'],
        ['millimeter-qubit-readout', zh ? '毫米波量子比特读出' : 'Millimetre-wave qubit readout'],
      ]}
      content={{
        evidence: <Evidence zh={zh} />,
        critical: <Critical zh={zh} />,
        loops: <Loops zh={zh} />,
        limits: <Limits zh={zh} />,
      }}
    />
  )
}


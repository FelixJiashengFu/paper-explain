import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Plot, sample } from '../../_shared/Plot'
import { DataTable, Options, Readings, Slider, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { bibtex, fullText, meta, sections } from '../data/study'
import {
  domainRatio,
  evenParityPolarization,
  helixMoments,
  kelvinToFahrenheit,
  meVToKelvin,
  oddParityPolarization,
} from '../engine/eusi'

const HELIX_SITES = 12
const T_LOW = 33 // K, lower edge of the helical window
const T_HIGH = 62 // K, upper edge
const KF = 1.6 // illustrative Fermi wavevector
const K0 = 2 // illustrative d-wave scale
const K_PROBE = 0.8 // wavevector used for the readouts

function HelixDrawing({ moments, zh }: { moments: [number, number][]; zh: boolean }) {
  const n = moments.length
  const x = (i: number) => 34 + (i * 372) / (n - 1)
  const y = 96
  const L = 30
  return (
    <figure className="min-w-0 rounded-2xl border border-black/10 bg-white/50 p-3 dark:border-white/10 dark:bg-slate-950/40">
      <figcaption className="px-1 text-sm font-semibold">
        {zh ? 'Eu 磁矩沿链的螺旋排列（侧视示意）' : 'Eu moments winding along the chain (schematic side view)'}
      </figcaption>
      <svg
        viewBox="0 0 440 190"
        role="img"
        className="mx-auto block w-full max-w-xl text-[13px]"
        fill="currentColor"
        aria-label={
          zh
            ? '十二个 Eu 位点上的磁矩箭头依次转过一个角度，颜色表示方位角'
            : 'Moment arrows on twelve Eu sites turn by a fixed angle from site to site, coloured by azimuth'
        }
      >
        <line x1="20" y1={y} x2="420" y2={y} stroke="currentColor" strokeOpacity=".3" strokeWidth="1.5" />
        {moments.map(([mx, my], i) => {
          const cx = x(i)
          const ex = cx + L * mx
          const ey = y - L * my
          const hue = Math.round((((Math.atan2(my, mx) * 180) / Math.PI) + 360) % 360)
          const color = `hsl(${hue} 72% 46%)`
          return (
            <g key={i}>
              <line x1={cx} y1={y} x2={ex} y2={ey} stroke={color} strokeWidth="3.2" strokeLinecap="round" />
              <circle cx={ex} cy={ey} r="4" fill={color} />
              <circle cx={cx} cy={y} r="5.5" fill="currentColor" fillOpacity=".16" stroke="currentColor" strokeWidth="1.5" />
            </g>
          )
        })}
        <text x="220" y="176" textAnchor="middle">
          {zh ? '箭头方向 = 该位点的 Eu 磁矩；颜色 = 方位角' : 'Arrow = local Eu moment; colour = azimuth'}
        </text>
      </svg>
    </figure>
  )
}

function TemperatureStrip({ temperature, zh }: { temperature: number; zh: boolean }) {
  const x = (t: number) => 34 + ((t - 20) / 60) * 372
  const xLow = x(T_LOW)
  const xHigh = x(T_HIGH)
  const labelX = Math.min(392, Math.max(48, x(temperature)))
  return (
    <figure className="min-w-0 rounded-2xl border border-black/10 bg-white/50 p-3 dark:border-white/10 dark:bg-slate-950/40">
      <figcaption className="px-1 text-sm font-semibold">
        {zh ? '温度标尺：33–62 K 为螺旋磁序温区' : 'Temperature scale: the helical window is 33–62 K'}
      </figcaption>
      <svg
        viewBox="0 0 440 112"
        role="img"
        className="mx-auto block w-full max-w-xl font-mono-tech text-[13px] tabular-nums"
        fill="currentColor"
        aria-label={
          zh
            ? '20 到 80 K 的温度条，中间 33 到 62 K 高亮为螺旋相，指针标出当前温度'
            : 'Temperature bar from 20 to 80 K, with 33 to 62 K highlighted as the helical phase and a marker at the current temperature'
        }
      >
        <rect x="34" y="40" width={xLow - 34} height="22" rx="6" fill="currentColor" opacity=".12" />
        <rect
          x={xLow}
          y="40"
          width={xHigh - xLow}
          height="22"
          rx="6"
          className="text-blue-700 dark:text-blue-300"
          fill="currentColor"
          fillOpacity=".35"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <rect x={xHigh} y="40" width={406 - xHigh} height="22" rx="6" fill="currentColor" opacity=".12" />
        <line x1={x(temperature)} x2={x(temperature)} y1="28" y2="74" stroke="currentColor" strokeWidth="2.4" strokeDasharray="4 3" />
        <circle cx={x(temperature)} cy="51" r="6" fill="currentColor" />
        <text x="34" y="88" textAnchor="start">
          20 K
        </text>
        <text x={xLow} y="88" textAnchor="middle">
          33 K
        </text>
        <text x={xHigh} y="88" textAnchor="middle">
          62 K
        </text>
        <text x="406" y="88" textAnchor="end">
          80 K
        </text>
        <text x={labelX} y="22" textAnchor="middle">
          {temperature.toFixed(1)} K
        </text>
      </svg>
    </figure>
  )
}

function Spiral({ zh }: { zh: boolean }) {
  const [turns, setTurns] = useState(2)
  const [phi0, setPhi0] = useState(0)
  const [temperature, setTemperature] = useState(48)
  const { moments, netMagnetization } = helixMoments(HELIX_SITES, turns, phi0)
  const closes = Math.abs(turns - Math.round(turns)) < 1e-9
  const adjacent = (360 * turns) / HELIX_SITES
  const zone =
    temperature < T_LOW
      ? zh
        ? '< 33 K · 低于螺旋相'
        : '< 33 K · below the helix phase'
      : temperature <= T_HIGH
        ? zh
          ? '33–62 K · 螺旋相'
          : '33–62 K · helical phase'
        : zh
          ? '> 62 K · 顺磁'
          : '> 62 K · paramagnetic'
  return (
    <>
      <p>
        {zh
          ? 'EuSi（硅化铕）是化学组成简单的金属间化合物。Eu 磁矩在约 33 K 到 62 K 之间（约 −400 °F 到 −348 °F）排列成螺旋（helical / spiral）结构，净磁化强度为零；磁螺旋可以在两种相反的手性方向之间扭转，形成尺寸约 10 µm 的手性磁畴（约人类头发直径的十分之一），在圆偏振光下响应不同。研究由 38 位科学家、19 家机构合作完成。'
          : 'EuSi is a simple intermetallic compound. Between about 33 and 62 K (about −400 °F to −348 °F) its Eu moments wind into a helical (spiral) structure with zero net magnetization. The helix can twist in either of two opposite chiral senses, forming chiral domains about 10 µm across (roughly one tenth of a human hair) that respond differently to circularly polarized light. The work involved 38 scientists from 19 institutions.'}
      </p>
      <MathFormula
        display
        tex={String.raw`\mathbf{S}_i=\bigl(\cos(2\pi\,T\,i/N+\varphi_0),\ \sin(2\pi\,T\,i/N+\varphi_0)\bigr),\qquad \left|\frac{1}{N}\sum_{i=0}^{N-1}\mathbf{S}_i\right|=0`}
      />
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? `螺旋匝数 turns（沿 ${HELIX_SITES} 个 Eu 位点）` : `Turns along ${HELIX_SITES} Eu sites`}
            value={turns}
            min={0.5}
            max={3}
            step={0.25}
            digits={2}
            onChange={setTurns}
          />
          <Slider
            label={zh ? '初相位 φ₀（度）' : 'Initial phase φ₀ (degrees)'}
            value={phi0}
            min={0}
            max={360}
            step={5}
            digits={0}
            onChange={setPhi0}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '净磁化 |M|（单自旋为 1）' : 'Net magnetization |M| (unit spins)', netMagnetization.toFixed(3)],
                [zh ? '相邻交角' : 'Adjacent angle', adjacent.toFixed(1) + '°'],
                [zh ? '每匝原子数' : 'Sites per turn', (HELIX_SITES / turns).toFixed(1)],
                [
                  zh ? '链是否闭合' : 'Chain closes?',
                  closes ? (zh ? '整数匝 · 严格为零' : 'Integer turns · exactly zero') : zh ? '未闭合 · 有残余' : 'Open · residual',
                ],
              ]}
            />
          </div>
        </div>
        <HelixDrawing moments={moments} zh={zh} />
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '读法：有限链上只有整数匝（1、2、3 圈）首尾正好接上，矢量和严格为零；半整数匝（如 0.5、1.5）表示链没有绕满一圈，会留下明显的残余矩（0.5 匝、12 个位点约 0.64）。真实晶体中螺旋延伸到很多个晶胞之外，平均到每个位点后净磁化为零。初相位 φ₀ 只让整条链整体旋转，不改变 |M|。'
          : 'How to read it: on a finite chain only integer windings (1, 2, 3 turns) close exactly, so the vector sum vanishes; a half-integer winding (0.5, 1.5) leaves the chain open and a clear residual remains (about 0.64 for 0.5 turns over 12 sites). In a real crystal the helix extends over many unit cells, so the moment per site averages to zero. The initial phase φ₀ only rotates the whole chain and leaves |M| unchanged.'}
      </p>
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '温度 T (K)' : 'Temperature T (K)'}
            value={temperature}
            min={20}
            max={80}
            step={0.5}
            digits={1}
            onChange={setTemperature}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '温度' : 'Temperature', temperature.toFixed(1) + ' K'],
                [zh ? '华氏度' : 'Fahrenheit', kelvinToFahrenheit(temperature).toFixed(1) + ' °F'],
                [zh ? '所处温区' : 'Region', zone],
                [
                  zh ? '33 K / 62 K 的 °F' : '°F at 33 K / 62 K',
                  `${kelvinToFahrenheit(33).toFixed(2)} / ${kelvinToFahrenheit(62).toFixed(2)}`,
                ],
              ]}
            />
          </div>
        </div>
        <TemperatureStrip temperature={temperature} zh={zh} />
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '新闻稿把温区写成约 −400 °F 到 −348 °F；按 T[°F] = T[K] × 9/5 − 459.67 换算，33 K = −400.27 °F、62 K = −348.07 °F，与原文一致。10 µm 的磁畴与约 80 µm 的头发直径之比为 0.125，即“约十分之一”。'
          : 'The release quotes roughly −400 °F to −348 °F; converting with T[°F] = T[K] × 9/5 − 459.67 gives 33 K = −400.27 °F and 62 K = −348.07 °F, consistent with the text. A 10 µm domain against an 80 µm hair gives a ratio of 0.125, i.e. “about one tenth”.'}
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '本页的说明性假设：12 个 Eu 位点只是便于画图的有限链；螺旋匝数、初相位与温度滑块用来演示几何关系，不是 EuSi 的实测中子衍射数据。'
          : 'Illustrative assumptions used here: the 12 Eu sites are only a finite chain chosen for drawing; the turns, phase and temperature sliders illustrate the geometry and are not measured neutron data for EuSi.'}
      </p>
    </>
  )
}

type ParityKind = 'pwave' | 'dwave' | 'none'

function Parity({ zh }: { zh: boolean }) {
  const [kind, setKind] = useState<ParityKind>('pwave')
  const [p0, setP0] = useState(0.6)
  const polarization = (k: number) =>
    kind === 'pwave'
      ? oddParityPolarization(k, p0, KF)
      : kind === 'dwave'
        ? evenParityPolarization(k, p0, K0)
        : 0
  const pPlus = polarization(K_PROBE)
  const pMinus = polarization(-K_PROBE)
  const opposite = Math.abs(pPlus + pMinus) < 1e-9 && Math.abs(pPlus - pMinus) > 1e-9
  const maxAbs = kind === 'none' ? 0 : p0
  return (
    <>
      <p>
        {zh
          ? 'p 波磁性（p-wave magnetism）的核心是奇数宇称的自旋织构：电子动量相反时，自旋极化也相反，即 P(k) = −P(−k)。这与传统的共线反铁磁（两套自旋能带处处简并、没有净极化）不同，也不同于偶宇称的 d 波自旋劈裂（P(k) = P(−k)）。马克斯·普朗克固体化学物理研究所等团队用角分辨光电子能谱（ARPES）与自旋分辨 ARPES 在金属 EuSi 中检验这一关系。'
          : 'At the heart of p-wave magnetism is an odd-parity spin texture: electrons with opposite momentum carry opposite spin polarization, P(k) = −P(−k). That differs from a conventional collinear antiferromagnet, whose two spin bands stay degenerate with no net polarization, and from an even-parity d-wave splitting where P(k) = P(−k). The Max Planck Institute for Chemical Physics of Solids and collaborators tested this relation in metallic EuSi with angle-resolved photoemission (ARPES) and spin-resolved ARPES.'}
      </p>
      <MathFormula
        display
        tex={String.raw`\text{p-wave (odd):}\ \ P(\mathbf{k})=-P(-\mathbf{k}),\qquad \text{d-wave (even):}\ \ P(\mathbf{k})=P(-\mathbf{k})`}
      />
      <MathFormula
        display
        tex={String.raw`P_p(k)=p_0\,\operatorname{sgn}(k)\quad(|k|\le k_F),\qquad P_d(k)=p_0\cos\!\left(\frac{\pi k}{k_0}\right)`}
      />
      <div className={labGrid}>
        <div className={panel}>
          <Options
            label={zh ? '自旋极化模型' : 'Spin-polarization model'}
            value={kind}
            onChange={setKind}
            choices={[
              ['pwave', zh ? 'p 波 · 奇数宇称' : 'p-wave · odd parity'],
              ['dwave', zh ? 'd 波 · 偶宇称' : 'd-wave · even parity'],
              ['none', zh ? '无极化 · 共线反铁磁' : 'No polarization · collinear AFM'],
            ]}
          />
          <Slider
            label={zh ? '极化幅度 p₀' : 'Polarization amplitude p₀'}
            value={p0}
            min={0}
            max={1}
            step={0.05}
            digits={2}
            onChange={setP0}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [`P(+${K_PROBE})`, pPlus.toFixed(3)],
                [`P(−${K_PROBE})`, pMinus.toFixed(3)],
                [zh ? 'P(k) 与 P(−k) 反号？' : 'Do P(k) and P(−k) flip sign?', opposite ? (zh ? '是' : 'Yes') : zh ? '否' : 'No'],
                [zh ? '最大 |P|' : 'Maximum |P|', maxAbs.toFixed(2)],
              ]}
            />
          </div>
        </div>
        <Plot
          title={zh ? '自旋极化 P(k) 随动量 k 的变化' : 'Spin polarization P(k) versus momentum k'}
          xLabel={zh ? '动量 k（任意单位，±2 为两个磁布里渊区）' : 'Momentum k (arb. units; ±2 spans the magnetic Brillouin zones)'}
          xTicks={[-2, -1, 0, 1, 2]}
          yTicks={[-1, -0.5, 0, 0.5, 1]}
          curves={[
            {
              name:
                kind === 'pwave'
                  ? zh
                    ? 'p 波：p₀·sgn(k)（|k| ≤ 1.6）'
                    : 'p-wave: p₀·sgn(k) (|k| ≤ 1.6)'
                  : kind === 'dwave'
                    ? zh
                      ? 'd 波：p₀·cos(πk/2)'
                      : 'd-wave: p₀·cos(πk/2)'
                    : zh
                      ? '无极化：P = 0'
                      : 'No polarization: P = 0',
              points: sample(-K0, K0, 160, polarization),
            },
          ]}
        />
      </div>
      <p>
        {zh
          ? '切到 p 波：曲线在 k = 0 两侧从 −p₀ 跳到 +p₀，P(+k) 与 P(−k) 处处反号，k = 0 处为零；切到 d 波：曲线关于 k = 0 对称，同号；切到无极化：整条曲线压在零线上。EuSi 的实验结论支持第一种：磁致能带劈裂超过 100 meV，自旋极化符号在相邻磁布里渊区之间交替。'
          : 'Switch to p-wave: the curve jumps from −p₀ to +p₀ across k = 0, so P(+k) and P(−k) always have opposite signs and P(0) = 0. Switch to d-wave: the curve is symmetric about k = 0 with equal signs. Switch to no polarization: it lies flat on zero. The EuSi data support the first case: the magnetic band splitting exceeds 100 meV and the sign of the spin polarization alternates between adjacent magnetic Brillouin zones.'}
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '本页的说明性假设：k_F = 1.6、k₀ = 2 与极化幅度 p₀ 都是教学参数；阶跃与余弦是奇、偶宇称最简单的玩具模型，不是 ARPES 测得的真实能带。'
          : 'Illustrative assumptions used here: k_F = 1.6, k₀ = 2 and the amplitude p₀ are teaching parameters; the step and cosine are the simplest toy models of odd and even parity, not the measured ARPES bands.'}
      </p>
    </>
  )
}

function ZoneDrawing({ zh }: { zh: boolean }) {
  const zones = [
    { x: 16, sign: 1, label: 'BZ₁' },
    { x: 152, sign: -1, label: 'BZ₂' },
    { x: 288, sign: 1, label: 'BZ₃' },
  ]
  return (
    <figure className="min-w-0 rounded-2xl border border-black/10 bg-white/50 p-3 dark:border-white/10 dark:bg-slate-950/40">
      <figcaption className="px-1 text-sm font-semibold">
        {zh ? '相邻磁布里渊区自旋极化符号交替（示意）' : 'Spin polarization alternates between adjacent magnetic Brillouin zones (schematic)'}
      </figcaption>
      <svg
        viewBox="0 0 404 146"
        role="img"
        className="mx-auto block w-full max-w-xl font-mono-tech text-[13px]"
        fill="currentColor"
        aria-label={
          zh
            ? '三个相邻的磁布里渊区，自旋极化依次为正、负、正'
            : 'Three adjacent magnetic Brillouin zones with spin polarization positive, negative, positive'
        }
      >
        {zones.map(({ x, sign, label }) => {
          const cx = x + 50
          const cy = 72
          return (
            <g key={label}>
              <rect
                x={x}
                y="20"
                width="100"
                height="84"
                rx="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray={sign > 0 ? undefined : '6 4'}
              />
              <text x={cx} y="42" textAnchor="middle">
                {label}
              </text>
              <g className={sign > 0 ? 'text-blue-700 dark:text-blue-300' : 'text-amber-700 dark:text-amber-300'}>
                <line
                  x1={cx}
                  y1={sign > 0 ? cy + 14 : cy - 14}
                  x2={cx}
                  y2={sign > 0 ? cy - 4 : cy + 4}
                  stroke="currentColor"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                />
                <polygon
                  points={
                    sign > 0
                      ? `${cx - 7},${cy - 2} ${cx + 7},${cy - 2} ${cx},${cy - 16}`
                      : `${cx - 7},${cy + 2} ${cx + 7},${cy + 2} ${cx},${cy + 16}`
                  }
                  fill="currentColor"
                />
              </g>
              <text x={cx} y="126" textAnchor="middle" className={sign > 0 ? 'text-blue-700 dark:text-blue-300' : 'text-amber-700 dark:text-amber-300'}>
                {sign > 0 ? 'P > 0' : 'P < 0'}
              </text>
            </g>
          )
        })}
      </svg>
    </figure>
  )
}

function Zones({ zh }: { zh: boolean }) {
  return (
    <>
      <p>
        {zh
          ? '在 EuSi 里，磁致能带劈裂的观测量级超过 100 meV；更关键的是，自旋极化的符号在相邻磁布里渊区之间交替，而在 p 波自旋织构消失的地方，极化随之变弱。作者用中子衍射确定磁结构，用 ARPES 看能带色散，用自旋分辨 ARPES 读出自旋极化，三条线索拼出同一幅奇宇称自旋织构的图像。'
          : 'In EuSi the magnetic band splitting is observed above 100 meV, and, more tellingly, the sign of the spin polarization alternates between adjacent magnetic Brillouin zones while weakening wherever the p-wave spin texture dies out. Neutron diffraction fixes the magnetic structure, ARPES maps the band dispersion and spin-resolved ARPES reads out the spin polarization, so three lines of evidence assemble one odd-parity spin texture.'}
      </p>
      <MathFormula
        display
        tex={String.raw`\Delta E>100\ \mathrm{meV}\quad\Longrightarrow\quad \frac{\Delta E}{k_B}=100\times 11.6045\ \mathrm{K}\approx 1160\ \mathrm{K}`}
      />
      <div className={labGrid}>
        <div className={panel}>
          <Readings
            items={[
              ['ΔE', '> 100 meV'],
              [zh ? '换算温度 ΔE / k_B' : 'Equivalent ΔE / k_B', meVToKelvin(100).toFixed(1) + ' K'],
              [zh ? '手性磁畴' : 'Chiral domains', '≈ 10 µm'],
              [zh ? '磁畴 ÷ 头发（80 µm）' : 'Domain ÷ hair (80 µm)', domainRatio(10, 80).toFixed(3)],
            ]}
          />
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {zh
              ? '100 meV 与 1160 K 的换算是本页按 1 meV = 11.6045 K（e/k_B）做的，不是论文给出的温度值；新闻稿只给出“超过 100 meV”这一量级。'
              : 'The step from 100 meV to 1160 K is our conversion with 1 meV = 11.6045 K (e/k_B), not a temperature quoted in the paper; the release gives only the scale “above 100 meV”.'}
          </p>
        </div>
        <ZoneDrawing zh={zh} />
      </div>
      <DataTable
        caption={zh ? '三种实验手段与观测量（据研究所新闻稿）' : 'Three probes and what they measure (per the institute release)'}
        head={zh ? ['手段', '看什么', '在本文中的角色'] : ['Probe', 'What it measures', 'Role in this work']}
        rows={[
          [
            zh ? '中子衍射 neutron diffraction' : 'Neutron diffraction',
            zh ? '磁矩的空间排列' : 'Spatial arrangement of magnetic moments',
            zh ? '确定 33–62 K 的螺旋磁序' : 'Establishes the helical order in 33–62 K',
          ],
          [
            'ARPES',
            zh ? '电子能带随动量的色散' : 'Band dispersion versus momentum',
            zh ? '看到超过 100 meV 的磁致能带劈裂' : 'Sees the magnetic band splitting above 100 meV',
          ],
          [
            zh ? '自旋分辨 ARPES spin-resolved ARPES' : 'Spin-resolved ARPES',
            zh ? '能带的自旋极化方向' : 'Spin polarization of the bands',
            zh ? '读出相邻磁布里渊区的符号交替' : 'Reads the sign alternation between magnetic Brillouin zones',
          ],
        ]}
      />
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '上表的分工是常规理解，新闻稿只列出三种手段与相应观测量；右侧布里渊区示意图为本页手绘，不按真实晶体结构比例。'
          : 'The division of labour in the table is the conventional reading; the release lists the three probes and the observables without spelling out each mapping. The Brillouin-zone sketch is drawn by us and is not to the scale of the real crystal structure.'}
      </p>
    </>
  )
}

function Limits({ zh }: { zh: boolean }) {
  return (
    <>
      <DataTable
        caption={zh ? '已经看到什么，还没看到什么' : 'What is seen and what is not yet seen'}
        head={zh ? ['项目', 'EuSi 中的状态', '说明'] : ['Item', 'Status in EuSi', 'Note']}
        rows={[
          [
            zh ? 'p 波自旋织构' : 'p-wave spin texture',
            zh ? '已观察到' : 'Observed',
            zh ? '奇宇称 P(k) = −P(−k)；> 100 meV 劈裂' : 'Odd parity P(k) = −P(−k); > 100 meV splitting',
          ],
          [
            zh ? '螺旋磁序' : 'Helical order',
            zh ? '已观察到' : 'Observed',
            zh ? '约 33–62 K，净磁化为零' : 'About 33–62 K, zero net magnetization',
          ],
          [
            zh ? '手性磁畴' : 'Chiral domains',
            zh ? '已观察到' : 'Observed',
            zh ? '约 10 µm，圆偏振光下响应不同' : 'About 10 µm, different response to circularly polarized light',
          ],
          [
            zh ? '无外场自旋流' : 'Field-free spin current',
            zh ? '尚未演示' : 'Not yet demonstrated',
            zh ? '理论预言的金属 p 波磁体效应' : 'A predicted effect of metallic p-wave magnets',
          ],
          [
            zh ? '非常规超导' : 'Unconventional superconductivity',
            zh ? '尚未演示' : 'Not yet demonstrated',
            zh ? '理论预言的金属 p 波磁体效应' : 'A predicted effect of metallic p-wave magnets',
          ],
        ]}
      />
      <ul className="list-disc space-y-2 pl-5">
        <li>
          {zh
            ? '新闻稿明确指出：理论预言的金属 p 波磁体效应（无外场自旋流、非常规超导）尚未在 EuSi 中演示。本文建立的是“电子能带里存在奇宇称自旋织构”这一证据链，不是器件或超导实验。'
            : 'The release states plainly that the predicted effects of metallic p-wave magnets — a spin current without an external field and unconventional superconductivity — have not yet been demonstrated in EuSi. What this paper establishes is the evidence chain for an odd-parity spin texture in the electronic band structure, not a device or a superconductivity experiment.'}
        </li>
        <li>
          {zh
            ? '螺旋磁序只出现在约 33–62 K 的温区内（约 −400 °F 到 −348 °F），离开这个窗口就不是螺旋相。把 p 波效应做成可用的自旋电子学功能，要先面对这个温区限制。'
            : 'The helical order exists only inside the window from about 33 K to 62 K (about −400 °F to −348 °F); outside it the spiral phase is gone. Any spintronic use of the p-wave effects has to reckon with that temperature window first.'}
        </li>
        <li>
          {zh
            ? '这是一个 38 位作者、19 家机构的合作项目，数据来自中子衍射、ARPES 与自旋分辨 ARPES 三类测量；本页只依据新闻稿与论文元数据整理，没有重做能带或自旋极化分析。'
            : 'The work is a collaboration of 38 authors from 19 institutions, drawing on neutron diffraction, ARPES and spin-resolved ARPES. This page follows the release and paper metadata only and does not repeat the band or spin-polarization analysis.'}
        </li>
        <li>
          {zh
            ? '本页所有模型参数（k_F、k₀、p₀、12 个 Eu 位点、温标滑块）都是说明性假设。原始论文见 '
            : 'All model parameters on this page (k_F, k₀, p₀, the 12 Eu sites, the temperature slider) are illustrative assumptions. The original paper is at '}
          <a className={linkStyle} href={fullText} target="_blank" rel="noreferrer">
            Nature 659, 947
          </a>
          {' '}(DOI: {meta.doi}){zh ? '。' : '.'}
        </li>
      </ul>
    </>
  )
}

export default function EuSiPage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      related={[
        ['mnte-chiral-altermagnon', zh ? 'MnTe 的手性交替磁振子' : 'Chiral altermagnon in MnTe'],
        ['bifeo3-altermagnetic-textures', zh ? '超薄 BiFeO₃ 的交替磁织构' : 'Altermagnetic textures in ultrathin BiFeO₃'],
      ]}
      content={{
        spiral: <Spiral zh={zh} />,
        parity: <Parity zh={zh} />,
        zones: <Zones zh={zh} />,
        limits: <Limits zh={zh} />,
      }}
    />
  )
}

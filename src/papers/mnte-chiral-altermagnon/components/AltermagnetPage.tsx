import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Plot, sample } from '../../_shared/Plot'
import { DataTable, Options, Readings, Slider, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { bibtex, fullText, meta, sections } from '../data/study'
import {
  asymmetryError,
  chiralAsymmetry,
  dWaveSplitting,
  magnonBranches,
  netMagnetization,
} from '../engine/altermagnet'

type MagneticKind = 'ferro' | 'antiferro' | 'altermagnet'

// Illustrative amplitudes used only on this page.
const DELTA0 = 0.2 // eV
const OMEGA0 = 2 // meV
const STIFFNESS = 1.2 // meV·Å²
const MAX_K = 1.5 // Å⁻¹

const KIND_SPINS: Record<MagneticKind, number[]> = {
  ferro: [1, 1, 1, 1],
  antiferro: [1, -1, -1, 1],
  altermagnet: [1, -1, -1, 1],
}
const KIND_TILT: Record<MagneticKind, number[]> = {
  ferro: [0, 0, 0, 0],
  antiferro: [0, 0, 0, 0],
  altermagnet: [45, -45, -45, 45],
}
const SITES = [
  [150, 52],
  [290, 52],
  [150, 118],
  [290, 118],
] as const

function deltaAt(kind: MagneticKind, deg: number) {
  const phi = (deg * Math.PI) / 180
  if (kind === 'ferro') return DELTA0
  if (kind === 'antiferro') return 0
  // d_xy-wave splitting evaluated on a circle: Delta0 * sin(2 phi).
  return dWaveSplitting(Math.SQRT2 * Math.cos(phi), Math.SQRT2 * Math.sin(phi), DELTA0, 1)
}

function SpinArrangement({ kind, zh }: { kind: MagneticKind; zh: boolean }) {
  const spins = KIND_SPINS[kind]
  const tilts = KIND_TILT[kind]
  const caption =
    kind === 'ferro'
      ? zh
        ? '四个自旋全部同向，净磁化不为零'
        : 'All four spins point the same way; net magnetization is non-zero'
      : kind === 'antiferro'
        ? zh
          ? '自旋上下交替，净磁化为零；两种自旋看到的晶格环境相同'
          : 'Spins alternate up and down with net zero; both sublattices see the same environment'
        : zh
          ? '自旋上下交替，净磁化为零；相反自旋周围的局域晶格互相旋转了 90°（虚线框）'
          : 'Spins alternate with net zero, but the local lattices around opposite spins are rotated by 90° (dashed boxes)'
  return (
    <figure className="min-w-0 rounded-2xl border border-black/10 bg-white/50 p-3 dark:border-white/10 dark:bg-slate-950/40">
      <figcaption className="px-1 text-sm font-semibold">
        {zh ? '三种磁性的自旋排列示意' : 'Spin arrangements in the three kinds of magnetism'}
      </figcaption>
      <svg
        viewBox="0 0 440 196"
        role="img"
        className="mx-auto block w-full max-w-xl text-[13px]"
        fill="currentColor"
        aria-label={caption}
      >
        {SITES.map(([x, y], i) => {
          const spin = spins[i]
          return (
            <g key={i}>
              <g transform={`rotate(${tilts[i]} ${x} ${y})`}>
                <rect
                  x={x - 27}
                  y={y - 27}
                  width="54"
                  height="54"
                  rx="6"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity=".28"
                  strokeDasharray="4 4"
                />
              </g>
              <circle cx={x} cy={y} r="21" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <g className={spin > 0 ? 'text-blue-700 dark:text-blue-300' : 'text-amber-700 dark:text-amber-300'}>
                <line
                  x1={x}
                  y1={y + 10 * spin}
                  x2={x}
                  y2={y - 6 * spin}
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <polygon
                  points={
                    spin > 0
                      ? `${x - 6},${y - 3} ${x + 6},${y - 3} ${x},${y - 13}`
                      : `${x - 6},${y + 3} ${x + 6},${y + 3} ${x},${y + 13}`
                  }
                  fill="currentColor"
                />
              </g>
            </g>
          )
        })}
        <text x="220" y="172" textAnchor="middle">
          {kind === 'ferro'
            ? zh
              ? '铁磁 · 全部同向'
              : 'Ferromagnet · all parallel'
            : kind === 'antiferro'
              ? zh
                ? '反铁磁 · 交替，环境相同'
                : 'Antiferromagnet · alternating, same environment'
              : zh
                ? '交替磁 · 交替，晶格旋转 90°'
                : 'Altermagnet · alternating, lattice rotated 90°'}
        </text>
        <text x="220" y="190" textAnchor="middle" opacity=".7">
          {zh ? '蓝 = 自旋向上，橙 = 自旋向下' : 'Blue = spin up, amber = spin down'}
        </text>
      </svg>
    </figure>
  )
}

function Triad({ zh }: { zh: boolean }) {
  const [kind, setKind] = useState<MagneticKind>('altermagnet')
  const net = netMagnetization(KIND_SPINS[kind])
  const maxSplit = kind === 'antiferro' ? 0 : DELTA0
  const dependent = kind === 'altermagnet'
  const flips = kind === 'altermagnet'
  return (
    <>
      <p>
        {zh
          ? '近 90 年来，磁性被分成铁磁与反铁磁两类：铁磁体自旋同向、有净磁化；反铁磁体自旋交替、净磁化为零，后者在 1933 年被实验确认。交替磁性（altermagnetism）是第三类，2022 年才被命名为 “altermagnets”：自旋同样上下交替、净磁化为零，但相反自旋周围的晶体环境相互旋转，打破了常规反铁磁的对称性，因此可以产生自旋极化电流。'
          : 'For nearly 90 years magnetism was sorted into two kinds. In a ferromagnet the spins are parallel and a net magnetization survives; in an antiferromagnet they alternate and the net magnetization is zero, confirmed experimentally in 1933. Altermagnetism is a third kind, named "altermagnets" only in 2022: the spins still alternate up and down with zero net magnetization, but the crystal environments around opposite spins are rotated relative to each other, breaking the symmetry of a conventional antiferromagnet and allowing a spin-polarized current.'}
      </p>
      <MathFormula
        display
        tex={String.raw`\Delta_{\mathrm{alt}}(k_x,k_y)=\Delta_0\,\frac{k_x k_y}{k_0^2},\qquad M=\frac{1}{N}\sum_{i=1}^{N}S_i`}
      />
      <div className={labGrid}>
        <div className={panel}>
          <Options
            label={zh ? '选择磁性类型' : 'Kind of magnetism'}
            value={kind}
            onChange={setKind}
            choices={[
              ['ferro', zh ? '铁磁 ferro' : 'Ferromagnet'],
              ['antiferro', zh ? '反铁磁 antiferro' : 'Antiferromagnet'],
              ['altermagnet', zh ? '交替磁 altermagnet' : 'Altermagnet'],
            ]}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '净磁化 M（单自旋 ±1 计）' : 'Net magnetization M (±1 spins)', net.toFixed(2)],
                [zh ? '最大劈裂 |Δ|' : 'Maximum splitting |Δ|', maxSplit.toFixed(2) + ' eV'],
                [zh ? '随动量方向变化？' : 'Depends on momentum?', dependent ? (zh ? '是' : 'Yes') : zh ? '否' : 'No'],
                [zh ? '旋转 90° 反号？' : 'Flips at 90°?', flips ? (zh ? '是' : 'Yes') : zh ? '否' : 'No'],
              ]}
            />
          </div>
        </div>
        <SpinArrangement kind={kind} zh={zh} />
      </div>
      <Plot
        title={zh ? '自旋劈裂随动量方向 φ 的变化 (eV)' : 'Spin splitting versus momentum direction φ (eV)'}
        xLabel={zh ? '动量方向 φ（度）' : 'Momentum direction φ (degrees)'}
        xTicks={[0, 90, 180, 270, 360]}
        yTicks={[-0.2, -0.1, 0, 0.1, 0.2]}
        curves={[
          {
            name:
              kind === 'ferro'
                ? zh
                  ? '铁磁：常数'
                  : 'Ferromagnet: constant'
                : kind === 'antiferro'
                  ? zh
                    ? '反铁磁：零'
                    : 'Antiferromagnet: zero'
                  : zh
                    ? '交替磁：Δ₀·sin 2φ'
                    : 'Altermagnet: Δ₀·sin 2φ',
            points: sample(0, 360, 360, (deg) => deltaAt(kind, deg)),
          },
        ]}
      />
      <p>
        {zh
          ? '铁磁体沿任何动量方向都有同样的交换劈裂；反铁磁体两支自旋能带处处简并；交替磁体的劈裂随动量方向呈 sin 2φ 变化，在 φ = 0°、90°、180°、270° 四个节点为零，旋转 90° 就反号。MnTe 长期被视为普通反铁磁体，本文要检验的正是这种动量依赖的交替磁特征。'
          : 'A ferromagnet has the same exchange splitting along every momentum direction; an antiferromagnet keeps the two spin bands degenerate everywhere; an altermagnet varies as sin 2φ, with nodes at φ = 0°, 90°, 180° and 270°, and changes sign under a 90° rotation. MnTe was long treated as an ordinary antiferromagnet, and this momentum-dependent altermagnetic character is exactly what the paper sets out to test.'}
      </p>
      <DataTable
        caption={zh ? '三类磁性的对照（示意）' : 'The three kinds of magnetism side by side (schematic)'}
        head={
          zh
            ? ['类型', '自旋排列', '净磁化', '自旋劈裂随动量']
            : ['Kind', 'Spin order', 'Net magnetization', 'Splitting vs momentum']
        }
        rows={[
          [
            zh ? '铁磁 ferromagnetism' : 'Ferromagnetism',
            zh ? '同向' : 'Parallel',
            'M ≠ 0',
            zh ? '常数，无节点' : 'Constant, no nodes',
          ],
          [
            zh ? '反铁磁 antiferromagnetism（1933 年确认）' : 'Antiferromagnetism (confirmed 1933)',
            zh ? '交替' : 'Alternating',
            'M = 0',
            zh ? '处处为零' : 'Zero everywhere',
          ],
          [
            zh ? '交替磁 altermagnetism（2022 年命名）' : 'Altermagnetism (named 2022)',
            zh ? '交替，相反自旋环境互相旋转' : 'Alternating, rotated environments',
            'M = 0',
            zh ? '动量依赖，节点与反号' : 'Momentum-dependent, nodes and sign changes',
          ],
        ]}
      />
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '本页的说明性假设：曲线幅度 Δ₀ = 0.2 eV 与 d_xy 型公式都是为教学绘图的简化模型，不是论文给出的拟合值；MnTe 的真实参数请看原文。'
          : 'Illustrative assumptions used here: the plotted amplitude Δ₀ = 0.2 eV and the d_xy form are simplified teaching models, not fitted values from the paper; see the original for MnTe-specific numbers.'}
      </p>
    </>
  )
}

function Chiral({ zh }: { zh: boolean }) {
  const [contrast, setContrast] = useState(4) // percent
  const [sigma, setSigma] = useState(0.5) // percent
  const [logN, setLogN] = useState(2)
  const n = Math.round(10 ** logN)
  const a = chiralAsymmetry(1 + contrast / 100, 1 - contrast / 100)
  const sigmaA = asymmetryError(sigma / 100, n)
  const snr = a / sigmaA
  const resolved = snr >= 2
  return (
    <>
      <p>
        {zh
          ? '在法国 ESRF 的 ID32 光束线上，实验用圆偏振 X 射线（circularly polarized X-rays）测量 MnTe：左手偏振与右手偏振照到样品上，散射结果不同，这就是手性信号（chiral signature）。非手性材料对两种偏振的散射相同，因此左右差异本身就是对称性破缺的直接读数。研究组 2024 年完成首次实验，2025 年初又重复测量并复现了同一信号。论文标题 “Chiral altermagnon in MnTe” 指的就是这一手性响应。'
          : 'At beamline ID32 of the ESRF in France, the experiment shines circularly polarized X-rays on MnTe: left-handed and right-handed polarization scatter differently off the sample. That difference is the chiral signature. A non-chiral material scatters both polarizations identically, so the left-right contrast is a direct readout of broken symmetry. The team ran the first experiment in 2024 and repeated the measurement in early 2025, reproducing the same signal. The paper title, "Chiral altermagnon in MnTe", points at this chiral response.'}
      </p>
      <MathFormula
        display
        tex={String.raw`A=\frac{I_L-I_R}{I_L+I_R},\qquad \sigma_A=\frac{\sigma}{\sqrt{N}},\qquad \mathrm{SNR}=\frac{A}{\sigma_A}`}
      />
      <p>
        {zh
          ? '要把强弱不同的左右散射变成一个可比较的数，最常用的是不对称度 A：用左右强度之差除以强度之和。单点测量的误差为 σ，平均 N 个独立读数后误差缩为 σ/√N；A 至少要超过约 2σ_A，才谈得上“分辨”。'
          : 'To turn two different scattered intensities into one comparable number, use the asymmetry A: the difference divided by the sum. With a single-point error σ, averaging N independent readings shrinks the error to σ/√N, and A has to clear roughly 2σ_A before the contrast counts as resolved.'}
      </p>
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '手性不对称 ΔI/I (%)' : 'Chiral asymmetry ΔI/I (%)'}
            value={contrast}
            min={0}
            max={10}
            step={0.1}
            digits={1}
            onChange={setContrast}
          />
          <Slider
            label={zh ? '单点误差 σ (%)' : 'Single-point error σ (%)'}
            value={sigma}
            min={0.1}
            max={2}
            step={0.05}
            digits={2}
            onChange={setSigma}
          />
          <Slider
            label={zh ? '平均点数 log₁₀N' : 'Averaged points log₁₀N'}
            value={logN}
            min={1}
            max={4}
            step={0.05}
            digits={2}
            onChange={setLogN}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '手性不对称 A' : 'Chiral asymmetry A', (a * 100).toFixed(2) + '%'],
                [zh ? '平均误差 σ_A' : 'Averaged error σ_A', (sigmaA * 100).toFixed(3) + '%'],
                [zh ? '信噪比 A / σ_A' : 'Signal-to-noise A / σ_A', snr.toFixed(1)],
                [zh ? '平均点数 N' : 'Averaged points N', n.toLocaleString('en-US')],
              ]}
            />
          </div>
          <p className="text-sm font-medium" aria-live="polite">
            {resolved
              ? zh
                ? 'A 超过 2σ_A：在当前假设下左右偏振的差异可以分辨。'
                : 'A clears 2σ_A: under these assumptions the left-right contrast is resolved.'
              : zh
                ? 'A 未超过 2σ_A：在当前假设下信号会被噪声淹没。'
                : 'A does not clear 2σ_A: under these assumptions the signal is buried in noise.'}
          </p>
        </div>
        <DataTable
          caption={zh ? '两次独立的圆偏振 X 射线测量（据新闻稿与论文）' : 'Two independent circularly polarized X-ray runs (per release and paper)'}
          head={zh ? ['运行', '地点', '做法', '结果'] : ['Run', 'Site', 'Method', 'Outcome']}
          rows={[
            [
              '2024',
              'ESRF ID32',
              zh ? '左手与右手圆偏振 X 射线散射对比' : 'Left- vs right-handed circular X-ray scattering',
              zh ? '首次测到手性信号' : 'Chiral signature first observed',
            ],
            [
              zh ? '2025 年初' : 'Early 2025',
              'ESRF ID32',
              zh ? '重复测量' : 'Repeat measurement',
              zh ? '复现同一手性信号' : 'Same chiral signature reproduced',
            ],
          ]}
        />
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '本页的说明性假设：滑块里的不对称度、单点误差与平均点数不是论文给出的实测值，只用来演示 A、σ/√N 与信噪比的关系；表格也只记录新闻稿说到的两次运行。'
          : 'Illustrative assumptions used here: the asymmetry, single-point error and number of averages on the sliders are not measured values from the paper; they only show how A, σ/√N and the signal-to-noise ratio relate. The table records only the two runs described in the release.'}
      </p>
    </>
  )
}

function Splitting({ zh }: { zh: boolean }) {
  const [k, setK] = useState(0.8)
  const [c, setC] = useState(0.4)
  const params = { omega0: OMEGA0, D: STIFFNESS, c }
  const atK = magnonBranches(k, params)
  const curve = (branch: 'omegaPlus' | 'omegaMinus') =>
    sample(0, MAX_K, 120, (x) => magnonBranches(x, { omega0: OMEGA0, D: STIFFNESS, c })[branch])
  return (
    <>
      <p>
        {zh
          ? '交替磁体中的自旋波激发称为交替磁振子（altermagnon）。当手性参与进来，原本简并的两支磁振子色散会沿着动量 k 线性劈裂：上支加 c|k|，下支减 c|k|，两支之差为 2c|k|，在 k = 0 处重新简并。论文标题里的“手性交替磁振子”正是把 X 射线看到的手性信号与这种劈裂联系起来。'
          : 'Spin-wave excitations in an altermagnet are called altermagnons. Once chirality enters, the two otherwise degenerate magnon branches split linearly in |k|: the upper branch gains c|k| and the lower loses c|k|, so their difference is 2c|k| and they meet again at k = 0. The "chiral altermagnon" of the title links the X-ray chiral signal to this kind of splitting.'}
      </p>
      <MathFormula
        display
        tex={String.raw`\omega_\pm(k)=\omega_0+Dk^2\pm c\,|k|,\qquad \Delta\omega(k)=\omega_+(k)-\omega_-(k)=2c\,|k|`}
      />
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '波矢 k (Å⁻¹)' : 'Wavevector k (Å⁻¹)'}
            value={k}
            min={0}
            max={MAX_K}
            step={0.01}
            digits={2}
            onChange={setK}
          />
          <Slider
            label={zh ? '手性劈裂系数 c (meV·Å)' : 'Chiral splitting coefficient c (meV·Å)'}
            value={c}
            min={0}
            max={0.5}
            step={0.01}
            digits={2}
            onChange={setC}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '上支 ω₊' : 'Upper branch ω₊', atK.omegaPlus.toFixed(2) + ' meV'],
                [zh ? '下支 ω₋' : 'Lower branch ω₋', atK.omegaMinus.toFixed(2) + ' meV'],
                [zh ? '劈裂 Δω' : 'Splitting Δω', atK.split.toFixed(2) + ' meV'],
                [zh ? '起始斜率 Δω/k' : 'Initial slope Δω/k', (2 * c).toFixed(2) + ' meV·Å'],
              ]}
            />
          </div>
        </div>
        <Plot
          title={zh ? '两支磁振子色散 (meV)' : 'Two magnon branches (meV)'}
          xLabel={zh ? '波矢 k (Å⁻¹)' : 'Wavevector k (Å⁻¹)'}
          xTicks={[0, 0.5, 1, 1.5]}
          yTicks={[0, 1, 2, 3, 4, 5, 6]}
          cursor={k}
          curves={[
            { name: 'ω₊', points: curve('omegaPlus') },
            { name: 'ω₋', points: curve('omegaMinus'), dash: '9 5' },
          ]}
        />
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? `本页的说明性假设：取 ω₀ = ${OMEGA0} meV、D = ${STIFFNESS} meV·Å²，c 可在 0–0.5 meV·Å 之间调；这些参数只为展示公式的形状，不代表 MnTe 的实测磁振子谱。c = 0 时两支完全重合。`
          : `Illustrative assumptions used here: ω₀ = ${OMEGA0} meV, D = ${STIFFNESS} meV·Å², and c is tunable between 0 and 0.5 meV·Å; these values only show the shape of the formula and are not the measured magnon spectrum of MnTe. At c = 0 the two branches coincide.`}
      </p>
    </>
  )
}

function Limits({ zh }: { zh: boolean }) {
  return (
    <>
      <DataTable
        caption={zh ? '证据链梳理（据 SLAC 新闻稿与论文信息）' : 'The chain of evidence (per the SLAC release and paper metadata)'}
        head={zh ? ['环节', '内容', '读者可追问'] : ['Link', 'What it says', 'What a reader can ask']}
        rows={[
          [
            zh ? '概念' : 'Concept',
            zh ? '交替磁性是铁磁、反铁磁之外的第三类；2022 年提出 “altermagnets”' : 'Altermagnetism is a third class beyond ferro- and antiferromagnets; the term "altermagnets" appeared in 2022',
            zh ? '教科书框架需要怎样改写？' : 'How much of the textbook picture has to be rewritten?',
          ],
          [
            zh ? '样品' : 'Sample',
            zh ? 'MnTe，长期被视为普通反铁磁体' : 'MnTe, long regarded as an ordinary antiferromagnet',
            zh ? '手性信号能否在别的交替磁体里复现？' : 'Does the chiral signal appear in other altermagnets?',
          ],
          [
            zh ? '测量' : 'Measurement',
            zh ? 'ESRF ID32 的圆偏振 X 射线：左右偏振散射不同' : 'Circularly polarized X-rays at ESRF ID32: left and right polarizations scatter differently',
            zh ? '信号大小与微观来源怎样定量对应？' : 'How does the signal size map onto a microscopic origin?',
          ],
          [
            zh ? '复现' : 'Reproduction',
            zh ? '2024 年首次实验，2025 年初重复测量复现' : 'First run in 2024, repeated in early 2025 with the same result',
            zh ? '是否已有其他探测手段交叉验证？' : 'Has any independent probe confirmed it?',
          ],
        ]}
      />
      <ul className="list-disc space-y-2 pl-5">
        <li>
          {zh
            ? '本页只依据 SLAC 新闻稿与论文元数据整理，没有重做 X 射线数据分析，也没有核对补充材料里的原始谱线。'
            : 'This page is built from the SLAC release and the paper metadata only. It does not redo the X-ray analysis or check the raw spectra in the supplementary material.'}
        </li>
        <li>
          {zh
            ? '新闻稿强调的应用方向——自旋电子学（spintronics）、存储器、数据中心能效——是长期前景，不是这篇论文演示的器件。'
            : 'The applications highlighted in the release — spintronics, memory and data-centre energy efficiency — are long-term prospects, not devices demonstrated in this paper.'}
        </li>
        <li>
          {zh
            ? '“第三类磁性”的说法有 90 年的二分法作背景：铁磁与反铁磁（1933 年确认）。交替磁性 2022 年才被命名，因此这项结果的意义在于把 MnTe 这类老材料放进新框架，而非发现一种新元素或新晶体。'
            : 'The "third kind" claim rests on a 90-year dichotomy between ferromagnetism and antiferromagnetism, the latter confirmed in 1933. Altermagnetism was only named in 2022, so the point is to move an old material such as MnTe into a new framework, not to discover a new element or crystal.'}
        </li>
        <li>
          {zh
            ? '页面里所有可调参数（Δ₀ = 0.2 eV、误差预算、磁振子参数）都是说明性假设，请勿当作论文的实测数值引用。原文见 '
            : 'Every tunable number on this page (Δ₀ = 0.2 eV, the error budget, the magnon parameters) is an illustrative assumption; do not quote it as a measured value. The original is at '}
          <a className={linkStyle} href={fullText} target="_blank" rel="noreferrer">
            Science 394, 541
          </a>
          {' '}(DOI: {meta.doi}){zh ? '。' : '.'}
        </li>
      </ul>
    </>
  )
}

export default function AltermagnetPage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      related={[
        ['eusi-p-wave-magnetism', zh ? 'EuSi 中的 p 波磁性' : 'p-wave magnetism in EuSi'],
        ['bifeo3-altermagnetic-textures', zh ? '超薄 BiFeO₃ 的交替磁织构' : 'Altermagnetic textures in ultrathin BiFeO₃'],
      ]}
      content={{
        compare: <Triad zh={zh} />,
        chiral: <Chiral zh={zh} />,
        splitting: <Splitting zh={zh} />,
        limits: <Limits zh={zh} />,
      }}
    />
  )
}

import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Plot, sample } from '../../_shared/Plot'
import { DataTable, Readings, Slider, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { bibtex, fullText, meta, sections } from '../data/study'
import {
  K_B_EV,
  afterglowBrightness,
  detrappingRate,
  persistenceHours,
  quantumYield,
  riscRate,
  trapLifetimeSeconds,
} from '../engine/olpl'

// Illustrative assumptions used on this page only.
const T_REF = 300 // K
const K_OTHER = 1e6 // s⁻¹, illustrative non-RISC loss of the CT state
const GEN = 0.9 // illustrative charge-generation yield
const STORAGE = 0.8 // illustrative charge-storage yield

const SUPERSCRIPT: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
  '-': '⁻',
  '+': '',
}

function sci(value: number, digits = 2) {
  const [mantissa, exponent] = value.toExponential(digits).split('e')
  return mantissa + ' × 10' + [...exponent].map((c) => SUPERSCRIPT[c]).join('')
}

function formatDuration(seconds: number) {
  if (seconds >= 3600) return (seconds / 3600).toPrecision(3) + ' h'
  if (seconds >= 60) return (seconds / 60).toPrecision(3) + ' min'
  if (seconds >= 1) return seconds.toPrecision(3) + ' s'
  if (seconds >= 1e-3) return (seconds * 1e3).toPrecision(3) + ' ms'
  if (seconds >= 1e-6) return (seconds * 1e6).toPrecision(3) + ' µs'
  return (seconds * 1e9).toPrecision(3) + ' ns'
}

function TrapLab({ zh }: { zh: boolean }) {
  const [trapDepth, setTrapDepth] = useState(0.8)
  const rate = detrappingRate(trapDepth, T_REF)
  const tau = trapLifetimeSeconds(trapDepth, T_REF)
  const curve = sample(0.4, 1.0, 60, (e) => Math.log10(trapLifetimeSeconds(e, T_REF)))
  return (
    <>
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '陷阱深度 E_t (eV)' : 'Trap depth E_t (eV)'}
            value={trapDepth}
            min={0.4}
            max={1.0}
            step={0.01}
            digits={2}
            onChange={setTrapDepth}
          />
        </div>
        <Plot
          title={zh ? '陷阱寿命随陷阱深度的变化（log₁₀ 标度，300 K）' : 'Trap lifetime versus trap depth (log₁₀ scale, 300 K)'}
          xLabel={zh ? '陷阱深度 E_t (eV)' : 'Trap depth E_t (eV)'}
          xTicks={[0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0]}
          yTicks={[-6, -3, 0, 3, 6]}
          cursor={trapDepth}
          curves={[{ name: zh ? '陷阱寿命 τ' : 'Trap lifetime τ', points: curve }]}
        />
      </div>
      <div aria-live="polite">
        <Readings
          items={[
            [zh ? '脱陷速率 k_t' : 'Detrapping rate k_t', sci(rate) + ' s⁻¹'],
            [zh ? '陷阱寿命 τ' : 'Trap lifetime τ', formatDuration(tau)],
            [zh ? '陷阱寿命（分钟）' : 'Trap lifetime (minutes)', (tau / 60).toPrecision(3) + ' min'],
            [zh ? 'E_t / k_BT（300 K）' : 'E_t / k_BT (300 K)', (trapDepth / (K_B_EV * T_REF)).toFixed(1)],
          ]}
        />
      </div>
    </>
  )
}

function DecayLab({ zh }: { zh: boolean }) {
  const [initialMcd, setInitialMcd] = useState(1000)
  const [tauHours, setTauHours] = useState(1)
  const tauSeconds = tauHours * 3600
  const hours = persistenceHours(tauSeconds, initialMcd, 0.32)
  const curve = sample(0, 50, 150, (t) => {
    const brightness = afterglowBrightness(t * 3600, tauSeconds, initialMcd)
    return brightness > 0 ? Math.log10(brightness) : null
  })
  return (
    <>
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '初始亮度 I₀ (mcd m⁻²)' : 'Initial brightness I₀ (mcd m⁻²)'}
            value={initialMcd}
            min={100}
            max={5000}
            step={50}
            digits={0}
            onChange={setInitialMcd}
          />
          <Slider
            label={zh ? '衰减时间常数 τ (h)' : 'Decay time constant τ (h)'}
            value={tauHours}
            min={0.1}
            max={5}
            step={0.05}
            digits={2}
            onChange={setTauHours}
          />
        </div>
        <Plot
          title={zh ? '余辉亮度随时间衰减（log₁₀ 标度）' : 'Afterglow brightness versus time (log₁₀ scale)'}
          xLabel={zh ? '时间 t (h)' : 'Time t (h)'}
          xTicks={[0, 10, 20, 30, 40, 50]}
          yTicks={[-1, 0, 1, 2, 3, 4]}
          cursor={hours}
          curves={[
            {
              name: zh ? `当前衰减（τ = ${tauHours.toFixed(2)} h）` : `Current decay (τ = ${tauHours.toFixed(2)} h)`,
              points: curve,
            },
            {
              name: zh ? '阈值 0.32 mcd m⁻²' : 'Threshold 0.32 mcd m⁻²',
              points: [
                [0, Math.log10(0.32)],
                [50, Math.log10(0.32)],
              ],
              dash: '2 5',
            },
          ]}
        />
      </div>
      <div aria-live="polite">
        <Readings
          items={[
            [zh ? '可见余辉时长' : 'Visible afterglow', hours.toFixed(2) + ' h'],
            [zh ? '折合天数' : 'In days', (hours / 24).toFixed(2) + ' d'],
            [zh ? '初始亮度 I₀' : 'Initial brightness I₀', initialMcd.toFixed(0) + ' mcd m⁻²'],
            [zh ? '降到阈值时的亮度' : 'Brightness at threshold', '0.32 mcd m⁻²'],
          ]}
        />
      </div>
    </>
  )
}

function TadfLab({ zh }: { zh: boolean }) {
  const [deltaEst, setDeltaEst] = useState(0.05)
  const rate = riscRate(deltaEst, T_REF, 1e8)
  const emit = rate / (rate + K_OTHER)
  const total = quantumYield(GEN, STORAGE, emit)
  return (
    <>
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '单重态–三重态能隙 ΔE_ST (eV)' : 'Singlet–triplet gap ΔE_ST (eV)'}
            value={deltaEst}
            min={0.01}
            max={0.3}
            step={0.005}
            digits={3}
            onChange={setDeltaEst}
          />
        </div>
        <DataTable
          caption={
            zh
              ? '量子产率的三项分解（产生与存储取本页说明性假设）'
              : 'Three-factor breakdown of the quantum yield (generation and storage are illustrative assumptions here)'
          }
          head={[zh ? '步骤' : 'Step', zh ? '符号' : 'Factor', zh ? '取值' : 'Value', zh ? '说明' : 'Note']}
          rows={[
            [
              zh ? '电荷产生' : 'Charge generation',
              'Φ_gen',
              GEN.toFixed(2),
              zh ? '说明性假设' : 'Illustrative assumption',
            ],
            [
              zh ? '电荷存储' : 'Charge storage',
              'Φ_storage',
              STORAGE.toFixed(2),
              zh ? '说明性假设' : 'Illustrative assumption',
            ],
            [
              zh ? '转化为光' : 'Conversion to light',
              'Φ_emit',
              emit.toFixed(3),
              'k_RISC / (k_RISC + 10⁶ s⁻¹)',
            ],
            [
              zh ? '总产率' : 'Overall yield',
              'Φ',
              total.toFixed(3),
              zh ? '三项相乘' : 'Product of the three factors',
            ],
          ]}
          active={2}
        />
      </div>
      <div aria-live="polite">
        <Readings
          items={[
            [zh ? 'RISC 速率 k_RISC' : 'RISC rate k_RISC', sci(rate) + ' s⁻¹'],
            [zh ? 'ΔE_ST / k_BT（300 K）' : 'ΔE_ST / k_BT (300 K)', (deltaEst / (K_B_EV * T_REF)).toFixed(2)],
            [zh ? '发光因子 Φ_emit' : 'Emission factor Φ_emit', emit.toFixed(3)],
            [zh ? '总产率 Φ' : 'Overall yield Φ', total.toFixed(3)],
          ]}
        />
      </div>
    </>
  )
}

export default function OlplPage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      related={[
        ['bismuth-sulfide-pseudo-direct', zh ? '伪直接半导体 Bi₂S₃' : 'Pseudo-direct Bi₂S₃'],
        ['graphene-magnetophotoelectric', zh ? '石墨烯的磁光电效应' : 'Magnetophotoelectric effect in graphene'],
      ]}
      content={{
        trap: (
          <>
            <p>
              {zh
                ? '有机长余辉发光（organic long-persistent luminescence, OLPL）材料不需要稀土元素。它的机制可以拆成几步：给体（donor）、受体（acceptor）与陷阱（trap）分子混合吸光后形成电荷转移态（charge-transfer, CT）；电荷分离并被陷阱捕获；之后缓慢释放、复合，回到激发态并发光。'
                : 'Organic long-persistent luminescence (OLPL) materials need no rare-earth elements. Their mechanism can be broken down into steps: a blend of donor, acceptor and trap molecules absorbs light and forms a charge-transfer (CT) state; charges separate and are captured by traps; they are then released slowly, recombine and return to an emitting excited state.'}
            </p>
            <p>
              {zh
                ? '新闻稿把决定效率的因素归为三个过程：电荷产生、电荷存储（决定余辉能持续多久）以及把电荷转化为光；这三步都可以通过匹配分子能级来调控。另外，让空穴（hole）而不是电子（electron）来输运电荷，可以提高材料对空气（氧气）的稳定性。'
                : 'The news release groups the efficiency into three processes: charge generation, charge storage (which sets how long the afterglow lasts) and conversion of charges into light; all three can be tuned by matching molecular energy levels. In addition, letting holes rather than electrons carry the charge can improve stability in air (oxygen).'}
            </p>
            <p>
              {zh
                ? '把陷阱近似成单一能级：电荷以尝试频率 ν 撞击势垒，越过深度 E_t 的概率由玻尔兹曼因子给出，于是脱陷速率与陷阱寿命为'
                : 'Approximate the trap as a single level: charges hit the barrier with an attempt frequency ν, and the probability of escaping a depth E_t is set by a Boltzmann factor, so the detrapping rate and trap lifetime are'}
            </p>
            <MathFormula
              display
              tex={String.raw`k_t=\nu\exp\!\left(-\frac{E_t}{k_{\mathrm B}T}\right),\qquad \tau_{\mathrm{trap}}=\frac{1}{k_t}`}
            />
            <TrapLab zh={zh} />
            <p>
              {zh
                ? '滑块范围 E_t = 0.4–1.0 eV、尝试频率 ν = 10¹² s⁻¹ 与 T = 300 K 都是本页的说明性假设（illustrative assumptions used here）。在默认 E_t = 0.8 eV 时 k_t ≈ 3.64 × 10⁻² s⁻¹、τ ≈ 27.5 s；把陷阱加深到 1.0 eV，τ 跳到约 6.3 × 10⁴ s（约 17.5 h）。深度每增加 0.1 eV，寿命在 300 K 下约乘以 48。陷阱太浅，电荷很快放完；太深，室温下几乎放不出来。真实材料中的陷阱深度通常有一个分布，而不是单一数值。'
                : 'The slider range E_t = 0.4–1.0 eV, the attempt frequency ν = 10¹² s⁻¹ and T = 300 K are illustrative assumptions used here. At the default E_t = 0.8 eV, k_t ≈ 3.64 × 10⁻² s⁻¹ and τ ≈ 27.5 s; deepening the trap to 1.0 eV raises τ to about 6.3 × 10⁴ s (about 17.5 h). Every extra 0.1 eV of depth multiplies the lifetime by about 48 at 300 K. Too shallow and charges empty quickly; too deep and almost none escape at room temperature. Real materials usually have a distribution of trap depths rather than a single value.'}
            </p>
          </>
        ),
        decay: (
          <>
            <p>
              {zh
                ? '电荷缓慢释放后，发光强度随时间衰减。若只看单一时间常数，余辉可近似为指数衰减。工程和检测上常把“暗适应人眼还能看见”定义为亮度降到 0.32 mcd/m²，于是可见余辉时长为：'
                : 'Once charges are released slowly, the emission intensity decays with time. With a single time constant the afterglow is approximately exponential. A common practical definition of “still visible to a dark-adapted eye” is a brightness of 0.32 mcd m⁻², which gives the visible afterglow duration:'}
            </p>
            <MathFormula
              display
              tex={String.raw`I(t)=I_0\,e^{-t/\tau},\qquad t_{0.32}=\tau\ln\frac{I_0}{0.32\ \mathrm{mcd\,m^{-2}}}`}
            />
            <DecayLab zh={zh} />
            <p>
              {zh
                ? '0.32 mcd/m² 是暗适应人眼常用的余辉检测阈值；初始亮度 I₀ 与时间常数 τ 的滑块范围、默认值（I₀ = 1000 mcd/m²、τ = 1 h）以及单指数衰减模型都是本页的说明性假设（illustrative assumptions used here），不是论文实测的器件数据。默认值给出 t₀.₃₂ ≈ 8.05 h。把 τ 从 0.1 h 拉到 5 h，可见时长按比例放大；增大 I₀ 只能让时长按对数缓慢增长，从 100 提到 5000 mcd/m² 只多出 ln(50) ≈ 3.9 个 τ。'
                : 'The value 0.32 mcd m⁻² is a common afterglow detection threshold for the dark-adapted eye; the slider ranges, defaults (I₀ = 1000 mcd m⁻², τ = 1 h) and the single-exponential decay model are illustrative assumptions used here, not measured device data from the paper. The defaults give t₀.₃₂ ≈ 8.05 h. Changing τ from 0.1 h to 5 h scales the visible duration in proportion; raising I₀ only lengthens it logarithmically, from 100 to 5000 mcd m⁻² adding just ln(50) ≈ 3.9 time constants.'}
            </p>
            <p>
              {zh
                ? '余辉颜色同样可以设计：把能量传递给不同的发光分子（emitter），就能调节余辉颜色。这一步发生在激子层面，不改变上面的时长公式。'
                : 'The afterglow colour can be designed too: transferring energy to different emitter molecules tunes the colour. That step happens at the exciton level and leaves the duration formula above unchanged.'}
            </p>
          </>
        ),
        tadf: (
          <>
            <p>
              {zh
                ? 'CT 态本身发光很差。一个解决办法是引入热活化延迟荧光（thermally activated delayed fluorescence, TADF）分子：它把 CT 态转化为局域激发（locally excited, LE）态，再从 LE 态发光，从而提高发光效率。TADF 的关键步骤是反向系间窜越（reverse intersystem crossing, RISC），需要越过单重态–三重态能隙 ΔE_ST：'
                : 'The CT state itself emits poorly. One remedy is to introduce thermally activated delayed fluorescence (TADF) molecules, which convert the CT state into a locally excited (LE) state that emits more efficiently. The key step is reverse intersystem crossing (RISC), which has to overcome the singlet–triplet gap ΔE_ST:'}
            </p>
            <MathFormula
              display
              tex={String.raw`k_{\mathrm{RISC}}=A\exp\!\left(-\frac{\Delta E_{ST}}{k_{\mathrm B}T}\right),\qquad \Phi=\Phi_{\mathrm{gen}}\,\Phi_{\mathrm{storage}}\,\Phi_{\mathrm{emit}}`}
            />
            <TadfLab zh={zh} />
            <p>
              {zh
                ? 'ΔE_ST 越小，k_RISC 指数上升，CT 态越容易在非辐射损失之前转为 LE 态。这里取 Φ_gen = 0.90、Φ_storage = 0.80 与竞争损失速率 k_other = 10⁶ s⁻¹ 作为本页的说明性假设（illustrative assumptions used here），于是 Φ_emit = k_RISC/(k_RISC + k_other)，总产率 Φ = Φ_gen × Φ_storage × Φ_emit。作为乘法演示，若三项分别为 0.90、0.80、0.90，则 Φ = 0.648。把 ΔE_ST 从 0.05 eV 拉到 0.15 eV，k_RISC 掉到约 1/48，发光因子随之明显下降；这就是为什么 TADF 设计要尽量缩小 ΔE_ST。'
                : 'The smaller ΔE_ST, the faster k_RISC grows exponentially and the more likely the CT state converts to LE before non-radiative loss. Here Φ_gen = 0.90, Φ_storage = 0.80 and a competing loss rate k_other = 10⁶ s⁻¹ are illustrative assumptions used here, so Φ_emit = k_RISC/(k_RISC + k_other) and the overall yield is Φ = Φ_gen × Φ_storage × Φ_emit. As a multiplication example, factors of 0.90, 0.80 and 0.90 give Φ = 0.648. Raising ΔE_ST from 0.05 eV to 0.15 eV lowers k_RISC by about a factor of 48 and clearly reduces the emission factor; that is why TADF design aims for a small ΔE_ST.'}
            </p>
          </>
        ),
        limits: (
          <>
            <DataTable
              caption={zh ? '新闻稿（OIST，2026-12-20）与 Crossref 记录的要点' : 'Key points from the OIST news release (20 December 2026) and Crossref'}
              head={[zh ? '主题' : 'Topic', zh ? '要点' : 'Point']}
              rows={
                zh
                  ? [
                      ['材料', '全有机分子，不需要稀土元素'],
                      ['三步过程', '电荷产生、电荷存储、转化为光；用分子能级匹配调控'],
                      ['稳定性', '让空穴而非电子输运，可提高耐空气（氧气）稳定性'],
                      ['发光效率', '引入 TADF 分子，把发光差的 CT 态转为 LE 态'],
                      ['颜色', '通过能量传递给发光分子来调节余辉颜色'],
                      ['历史', '团队 2017 年首次报道 OLPL 材料，2021 年提升 10 倍'],
                      ['市场与用途', '长余辉材料市场每年数亿美元；应急安全标识、防伪、光学传感'],
                    ]
                  : [
                      ['Material', 'All-organic molecules; no rare-earth elements needed'],
                      ['Three steps', 'Charge generation, charge storage and conversion to light, tuned by molecular energy levels'],
                      ['Stability', 'Hole (rather than electron) transport can improve stability in air (oxygen)'],
                      ['Emission', 'TADF molecules convert the poorly emitting CT state into an LE state'],
                      ['Colour', 'Energy transfer to emitter molecules tunes the afterglow colour'],
                      ['History', 'The team first reported OLPL materials in 2017 and improved them 10-fold in 2021'],
                      ['Market and uses', 'Persistent-luminescence materials form a market of several hundred million USD per year; emergency safety signage, anti-counterfeiting, optical sensing'],
                    ]
              }
            />
            <ul className="list-disc space-y-2 pl-5">
              <li>
                {zh
                  ? '本页没有复现论文的器件数据。阿伦尼乌斯模型假设单一陷阱深度、固定尝试频率 ν = 10¹² s⁻¹、T = 300 K、单指数衰减与 0.32 mcd/m² 阈值；Φ_gen = 0.90、Φ_storage = 0.80 与 k_other = 10⁶ s⁻¹ 同样是说明性假设（illustrative assumptions used here）。真实材料中的陷阱分布、氧气或水淬灭、浓度效应都会改变数值。'
                  : 'This page does not reproduce the device data of the paper. The Arrhenius models assume a single trap depth, a fixed attempt frequency ν = 10¹² s⁻¹, T = 300 K, single-exponential decay and a 0.32 mcd m⁻² threshold; Φ_gen = 0.90, Φ_storage = 0.80 and k_other = 10⁶ s⁻¹ are illustrative assumptions used here as well. Trap distributions, oxygen or water quenching and concentration effects would all change the real numbers.'}
              </li>
              <li>
                {zh
                  ? '“2017 年首次报道、2021 年提升 10 倍”来自新闻稿；本页引用的材料没有说明这 10 倍对应哪一项指标，因此这里只作为团队进展的时间线，不把它当作某个具体数值。'
                  : 'The “first reported in 2017, improved 10-fold in 2021” timeline comes from the news release; the material used here does not say which metric improved 10-fold, so it is quoted only as background on the team’s progress.'}
              </li>
              <li>
                {zh
                  ? '论文发表于 Nature Communications 17, 12204（2026-12-17），采用 CC BY 4.0 许可；本页只做模型复算，没有重做器件制备或光谱测量。'
                  : 'The paper appeared in Nature Communications 17, 12204 (17 December 2026) under CC BY 4.0; this page only recomputes the models and does not repeat device fabrication or spectroscopic measurements.'}
              </li>
            </ul>
            <p>
              {zh ? '原文见 ' : 'Original article: '}
              <a className={linkStyle} href={fullText} target="_blank" rel="noreferrer">
                Nature Communications
              </a>
              {zh ? '。' : '.'}
            </p>
          </>
        ),
      }}
    />
  )
}

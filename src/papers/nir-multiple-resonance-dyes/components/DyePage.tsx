import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Plot, sample } from '../../_shared/Plot'
import { DataTable, Options, Readings, Slider, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { boosters, isomers, sulfone } from '../data/dyes'
import { bibtex, fullText, meta, sections } from '../data/study'
import { brightness, gapFromWavelength, impliedRatio, relativeRate, yieldGain } from '../engine/brightness'

type Role = (typeof isomers)[number]['role']
const int = (v: number) => Math.round(v).toLocaleString('en-US')

/** One aromatic ring of the xanthene core: bridge, amine and the position of the alkoxy oxygen. */
function RingSketch({ zh, role }: { zh: boolean; role: Role }) {
  const R = 62
  const vertex = (k: number, r = R) => {
    const a = (Math.PI / 180) * (60 * k - 90)
    return [r * Math.cos(a), r * Math.sin(a)] as const
  }
  // Vertex 0 carries the bridge A. Vertex 1 is ortho, 2 is meta (amine) and 3 is para.
  const groups: [number, string, string][] = [
    [0, 'A', 'text-rose-700 dark:text-rose-300'],
    [2, 'N', 'text-blue-700 dark:text-blue-300'],
  ]
  if (role !== 'parent') groups.push([role === 'ortho' ? 1 : 3, 'O', 'text-blue-700 dark:text-blue-300'])
  const caption =
    role === 'parent'
      ? zh
        ? '母体：没有烷氧基'
        : 'Parent: no alkoxy group'
      : role === 'ortho'
        ? zh
          ? '邻位：氧与桥基 A 相邻'
          : 'Ortho: oxygen next to bridge A'
        : zh
          ? '对位：氧在桥基 A 的正对面'
          : 'Para: oxygen opposite bridge A'
  return (
    <figure className="min-w-0 rounded-2xl border border-black/10 bg-white/50 p-3 dark:border-white/10 dark:bg-slate-950/40">
      <svg viewBox="-150 -122 300 244" role="img" className="mx-auto block w-full max-w-sm text-[17px]" fill="currentColor" aria-label={caption}>
        <polygon
          points={[0, 1, 2, 3, 4, 5].map((k) => vertex(k).map((v) => v.toFixed(1)).join(',')).join(' ')}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle r="38" fill="none" stroke="currentColor" strokeOpacity=".45" strokeWidth="1.8" />
        {role !== 'parent' && (
          // The six-membered ring that ties O to N.
          <path
            d={role === 'ortho' ? 'M97 -60Q146 0 97 60' : 'M18 104Q92 116 94 66'}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
        )}
        {groups.map(([k, label, tone]) => {
          const [x1, y1] = vertex(k)
          const [x2, y2] = vertex(k, 96)
          const [ex, ey] = vertex(k, 96 - 17)
          return (
            <g key={label + k} className={tone}>
              <path d={`M${x1} ${y1}L${ex} ${ey}`} stroke="currentColor" strokeWidth="2.4" />
              <circle cx={x2} cy={y2} r="17" fill="currentColor" fillOpacity=".16" stroke="currentColor" strokeWidth="1.8" />
              <text x={x2} y={y2 + 6} textAnchor="middle" fontWeight="700">
                {label}
              </text>
            </g>
          )
        })}
      </svg>
      <figcaption className="text-center text-xs text-slate-600 dark:text-slate-300">
        {caption}
        {zh ? '。A 吸电子，N 和 O 供电子，虚线为连接两者的六元环。' : '. A withdraws electrons, N and O donate. The dashed line is the ring that ties N to O.'}
      </figcaption>
    </figure>
  )
}

function Design({ zh }: { zh: boolean }) {
  const [role, setRole] = useState<Role>('ortho')
  const index = isomers.findIndex((d) => d.role === role)
  const dye = isomers[index]
  const bright = brightness(dye.epsilon, dye.phi)
  const parent = brightness(isomers[0].epsilon, isomers[0].phi)
  return (
    <>
      <p>
        {zh
          ? '荧光亮度等于吸光能力 ε 乘以量子产率 Φ。把罗丹明中央的氧换成吸电子基团 A，发射就进入近红外，但通常会变暗。作者再加一个烷氧基，并把它与氮连成六元环，限制 C–N 键转动。'
          : 'Fluorescence brightness is the absorption coefficient ε times the quantum yield Φ. Replacing the central oxygen of a rhodamine with an electron-withdrawing group A shifts emission into the near-infrared, usually at a cost in brightness. The authors add an alkoxy oxygen, tied to the nitrogen in a six-membered ring that restricts C–N rotation.'}
      </p>
      <p>
        {zh
          ? '氧在邻位时，供电子和吸电子的位置在环上交错，前线轨道更多停留在原子上，这就是多重共振。氧移到对位，C–N 键同样被锁住，多重共振却减弱。因此这对异构体可以区分两种解释：若亮度只来自限制转动，两者应当一样亮。'
          : 'With oxygen in the ortho position, donors and acceptors are arranged so that the frontier orbitals sit more on individual atoms. This is the multiple-resonance effect. Moving the oxygen to the para position locks the C–N bond just as well but weakens the resonance. The pair therefore separates two explanations. If restricted rotation were enough, both would be equally bright.'}
      </p>
      <div className={labGrid}>
        <div className={panel}>
          <Options
            label={zh ? '次膦酸酯桥的三种染料' : 'Three phosphinate-ester dyes'}
            value={role}
            onChange={setRole}
            choices={[
              ['parent', zh ? '母体 TMR' : 'Parent TMR'],
              ['ortho', zh ? '邻位 oO6R' : 'Ortho oO6R'],
              ['para', zh ? '对位 pO6R' : 'Para pO6R'],
            ]}
          />
          <RingSketch zh={zh} role={role} />
        </div>
        <div className="min-w-0 space-y-4">
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                ['ε (M⁻¹ cm⁻¹)', int(dye.epsilon)],
                ['Φ', (100 * dye.phi).toFixed(1) + '%'],
                ['ε × Φ', int(bright)],
                [zh ? '相对母体' : 'Relative to parent', (bright / parent).toFixed(2) + ' ×'],
              ]}
            />
          </div>
          <DataTable
            caption={zh ? '正文数值，亮度由本页计算' : 'Values from the main text, brightness computed here'}
            head={['', 'ε', 'Φ', 'ε × Φ']}
            active={index}
            rows={isomers.map((d) => [d.name, int(d.epsilon), (100 * d.phi).toFixed(1) + '%', int(brightness(d.epsilon, d.phi))])}
          />
        </div>
      </div>
      <p>
        {zh
          ? '邻位染料比母体亮 3.7 倍，对位染料反而暗 26 倍，两者相差 94 倍。这说明起主要作用的是氧的位置，而不是 C–N 键被锁住。'
          : 'The ortho dye is 3.7 times brighter than the parent, while the para dye is 26 times dimmer, a 94-fold difference between isomers. The position of the oxygen matters far more than locking the C–N bond.'}
      </p>
    </>
  )
}

function Gap({ zh }: { zh: boolean }) {
  const [nm, setNm] = useState(720)
  const [s, setS] = useState(0.35)
  const mode = 1550
  const reference = { gap: gapFromWavelength(600), mode, huangRhys: 0.4 }
  const rate = (wavelength: number, huangRhys: number) =>
    relativeRate({ gap: gapFromWavelength(wavelength), mode, huangRhys }, reference)
  const fold = (x: number) => (x >= 1000 ? int(Number(x.toPrecision(3))) : x.toPrecision(3)) + ' ×'
  return (
    <>
      <p>
        {zh
          ? '受激分子可以发光，速率为 kr；也可以把能量变成振动，速率为 knr。量子产率由两者竞争决定。能隙定律指出，能隙 Eg 越小，激发态与基态的振动波函数重叠越多，knr 就越大。'
          : 'An excited molecule can emit light at rate kr or turn its energy into vibration at rate knr. Their competition sets the quantum yield. The energy gap law says that a smaller gap Eg increases the overlap between the vibrational states of the two electronic levels, so knr grows.'}
      </p>
      <MathFormula
        display
        tex={String.raw`\Phi=\frac{k_{\mathrm r}}{k_{\mathrm r}+k_{\mathrm{nr}}},\qquad k_{\mathrm{nr}}\propto\frac{1}{\sqrt{E_{\mathrm M}E_{\mathrm g}}}\exp\!\left[-\frac{E_{\mathrm g}}{E_{\mathrm M}}\left(\ln\frac{2E_{\mathrm g}}{S\,E_{\mathrm M}}-1\right)\right]`}
      />
      <div className={labGrid}>
        <div className={panel}>
          <Slider label={zh ? '能隙对应波长 (nm)' : 'Gap as wavelength (nm)'} value={nm} min={600} max={800} step={5} onChange={setNm} />
          <Slider label={zh ? 'Huang–Rhys 因子 S' : 'Huang–Rhys factor S'} value={s} min={0.2} max={0.6} step={0.05} digits={2} onChange={setS} />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '能隙 Eg' : 'Gap Eg', int(gapFromWavelength(nm)) + ' cm⁻¹'],
                ['Eg ÷ EM', (gapFromWavelength(nm) / mode).toFixed(2)],
                [zh ? 'knr，S = 0.40' : 'knr at S = 0.40', fold(rate(nm, 0.4))],
                [zh ? 'knr，当前 S' : 'knr at chosen S', fold(rate(nm, s))],
              ]}
            />
          </div>
        </div>
        <Plot
          title={zh ? 'log₁₀ knr，以 600 nm、S = 0.4 为零点' : 'log₁₀ knr relative to 600 nm at S = 0.4'}
          xLabel={zh ? '能隙对应波长 (nm)' : 'Gap as wavelength (nm)'}
          xTicks={[600, 650, 700, 750, 800]}
          yTicks={[-4, -2, 0, 2, 4, 6]}
          cursor={nm}
          curves={[
            { name: zh ? '参考 S = 0.40' : 'Reference S = 0.40', points: sample(600, 800, 40, (w) => Math.log10(rate(w, 0.4))), dash: '9 5' },
            { name: (zh ? '当前 S = ' : 'Chosen S = ') + s.toFixed(2), points: sample(600, 800, 40, (w) => Math.log10(rate(w, s))) },
          ]}
        />
      </div>
      <p>
        {zh
          ? '传统 TMR 染料的 ln knr 与能隙呈直线关系，r² = 0.987。换成邻位染料后 r² 只有 0.552，说明它们部分摆脱了能隙的限制。S 衡量激发时分子形变的大小，减小 S 就能压低 knr。'
          : 'For the classic TMR dyes, ln knr is linear in the gap with r² = 0.987. For the ortho dyes r² falls to 0.552, so they partly escape the constraint. S measures how much the molecule distorts on excitation, and lowering it suppresses knr.'}
      </p>
      <p>
        {zh
          ? '泵浦–探测光谱支持这个方向。在 1,520–1,580 cm⁻¹ 处，邻位染料的振动信号比母体弱 6.9 倍，比对位弱 6.7 倍。作者提醒，单靠这些振动模式大概不能解释 knr 的全部下降。'
          : 'Pump–probe spectra point the same way. Around 1,520–1,580 cm⁻¹ the vibrational signal of the ortho dye is 6.9 times weaker than that of the parent and 6.7 times weaker than that of the para dye. The authors caution that these modes probably do not explain the whole drop in knr.'}
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '曲线是式 (2) 的单模示例，EM 固定为 1,550 cm⁻¹，S 为假设值，耦合项 C 视为相同。knr 按 S 的 Eg/EM 次方变化，所以曲线对 S 极为敏感，变化幅度远大于实测的 1.1–11.1 倍，不能用来预测真实染料。'
          : 'The curves are a single-mode illustration of Eq. (2) with EM fixed at 1,550 cm⁻¹, assumed values of S and the same coupling C. knr varies as S to the power Eg/EM, so the curve is extremely sensitive to S. It changes far more than the measured 1.1–11.1-fold and cannot predict a real dye.'}
      </p>
    </>
  )
}

function Boost({ zh }: { zh: boolean }) {
  const [phi, setPhi] = useState(5)
  const [ratio, setRatio] = useState(10)
  const start = phi / 100
  const { gain, phi: after } = yieldGain(start, ratio)
  return (
    <>
      <p>
        {zh
          ? '作者对七对染料计算亮度增强因子 BBF，即邻位染料的亮度除以同桥基的 TMR。桥基吸电子能力越强，TMR 的发射波长越长，提升也越大。拟合线在 643 nm 处穿过 1，更短波长的染料改造后反而变暗。'
          : 'For seven dye pairs the authors compute a brightness booster factor (BBF), the brightness of the ortho dye over the TMR with the same bridge. The more strongly the bridge withdraws electrons, the longer the TMR wavelength and the larger the gain. The fitted line crosses 1 at 643 nm, and dyes below that wavelength become dimmer.'}
      </p>
      <DataTable
        caption={zh ? '正文列出的增强因子（水溶液）' : 'Booster factors given in the text (aqueous)'}
        head={zh ? ['桥基', 'BBF', '结果'] : ['Bridge', 'BBF', 'Outcome']}
        rows={boosters.map(({ bridge, factor }) => [
          bridge,
          String(factor),
          factor < 1
            ? zh
              ? `变暗约 ${(1 / factor).toFixed(0)} 倍`
              : `about ${(1 / factor).toFixed(0)} × dimmer`
            : zh
              ? `变亮 ${factor} 倍`
              : `${factor} × brighter`,
        ])}
      />
      <p>
        {zh
          ? '为什么暗染料更受益？设 kr 增大 a 倍、knr 减小 b 倍，只有乘积 R = ab 起作用。'
          : 'Why do dim dyes benefit more? If kr grows a-fold and knr falls b-fold, only the product R = ab matters.'}
      </p>
      <MathFormula display tex={String.raw`\frac{\Phi'}{\Phi}=\frac{R}{1+(R-1)\,\Phi}\;\le\;\frac1\Phi`} />
      <div className={labGrid}>
        <div className={panel}>
          <Slider label={zh ? '改造前的 Φ (%)' : 'Φ before (%)'} value={phi} min={0.5} max={60} step={0.5} digits={1} onChange={setPhi} />
          <Slider label={zh ? '速率总变化 R = ab' : 'Total rate change R = ab'} value={ratio} min={1} max={60} step={0.5} digits={1} onChange={setRatio} />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '改造后的 Φ' : 'Φ after', (100 * after).toFixed(1) + '%'],
                [zh ? 'Φ 提升' : 'Gain in Φ', gain.toFixed(2) + ' ×'],
                [zh ? '理论上限 1/Φ' : 'Ceiling 1/Φ', (1 / start).toFixed(1) + ' ×'],
                [zh ? '达到上限的' : 'Share of the ceiling', (100 * gain * start).toFixed(0) + '%'],
              ]}
            />
          </div>
        </div>
        <Plot
          title={zh ? 'Φ 的提升倍数' : 'Gain in Φ'}
          xLabel={zh ? '改造前的 Φ (%)' : 'Φ before (%)'}
          xTicks={[0, 10, 20, 30, 40, 50, 60]}
          yTicks={[0, 5, 10, 15, 20]}
          cursor={phi}
          curves={[
            { name: 'R = ' + ratio, points: sample(0.5, 60, 119, (p) => yieldGain(p / 100, ratio).gain) },
            { name: zh ? '上限 1/Φ' : 'Ceiling 1/Φ', points: sample(0.5, 60, 119, (p) => 100 / p), dash: '9 5' },
          ]}
        />
      </div>
      <p>
        {zh
          ? `以次膦酸酯染料为例，Φ 从 20.7% 升到 36.9%，对应 R ≈ ${impliedRatio(0.207, 0.369).toFixed(1)}，Φ 最多只能再提升 4.8 倍。近红外染料的 Φ 往往只有几个百分点，同样的速率变化就能带来大得多的提升。BBF 还包含 ε 的变化，所以可以超过这里的上限。`
          : `For the phosphinate-ester pair, Φ rises from 20.7% to 36.9%, which means R ≈ ${impliedRatio(0.207, 0.369).toFixed(1)} against a ceiling of 4.8 ×. Near-infrared dyes often start at a few per cent, so the same rate change gains far more. The BBF also includes the change in ε and can exceed this ceiling.`}
      </p>
    </>
  )
}

function Limits({ zh }: { zh: boolean }) {
  const { parent, predicted, measured } = sulfone
  const range = (v: number, e: number) => int(v) + ' ± ' + int(e)
  return (
    <>
      <p>
        {zh
          ? '作者用趋势线预测了一种尚未合成的砜桥染料，再把它做出来测量。三项结果都落在 95% 置信区间内。'
          : 'The authors used the trend lines to predict a sulfone-bridged dye before making it. All three measured values fall within the 95% confidence intervals.'}
      </p>
      <DataTable
        caption={zh ? '砜桥染料 SO₂oO6R：先预测，后测量' : 'Sulfone dye SO₂oO6R, predicted and then measured'}
        head={zh ? ['', '母体 TMR', '预测', '实测'] : ['', 'Parent TMR', 'Predicted', 'Measured']}
        rows={[
          [
            zh ? '亮度 ε × Φ' : 'Brightness ε × Φ',
            int(brightness(parent.epsilon, parent.phi)),
            range(predicted.brightness, predicted.brightnessError),
            int(measured.brightness),
          ],
          ['Φ', (100 * parent.phi).toFixed(1) + '%', '20 ± 10%', (100 * measured.phi).toFixed(1) + '%'],
          [
            zh ? '发射峰' : 'Emission peak',
            parent.emission + ' nm',
            range(predicted.emission, predicted.emissionError) + ' nm',
            measured.emission + ' nm',
          ],
        ]}
      />
      <p>
        {zh
          ? '同一思路也用于噁嗪染料。NR746 的亮度是母体的 4.9 倍、已有染料 NR751-Az 的 2.6 倍，在三只小鼠的成像中比后者亮 3.4 倍。'
          : 'The idea carries over to oxazine dyes. NR746 is 4.9 times brighter than its parent and 2.6 times brighter than the existing dye NR751-Az, and 3.4 times brighter than the latter when imaged in three mice.'}
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          {zh
            ? '拟合只有七对染料。砜染料是一次成功的外部检验，预测区间仍然很宽，亮度误差约为 ±67%。'
            : 'The fits rest on seven dye pairs. The sulfone is one successful external test, and the interval is wide, about ±67% in brightness.'}
        </li>
        <li>
          {zh
            ? '发射波长也会移动：母体在 700 nm 以上时蓝移，以下时红移。砜染料从 742 nm 移到 716 nm，换来亮度的同时，会损失一些组织穿透的优势。'
            : 'Emission also moves, to the blue for parents above 700 nm and to the red below. The sulfone goes from 742 to 716 nm, so the added brightness costs some of the advantage in tissue penetration.'}
        </li>
        <li>
          {zh
            ? '膦氧化物一例中，正文给出的 77,100 与 22,400 相除约为 3.4，同一句中的 BBF 却是 2.6，可能是用了不同条件下的母体数据。'
            : 'For the phosphine oxide, the text gives 77,100 and 22,400, a ratio of about 3.4, but a BBF of 2.6 in the same sentence. The two may use parent values from different conditions.'}
        </li>
        <li>
          {zh ? '三位作者是相关专利申请的发明人，论文已作披露。' : 'Three authors are inventors on a related patent application, as the paper discloses.'}
        </li>
      </ul>
      <p>
        {zh ? '本页只使用正文印出的数值，没有转录表 1，也没有重做量子化学计算。完整数据见 ' : 'This page uses only values printed in the main text. It does not transcribe Table 1 or repeat the quantum-chemical calculations. The full data are in the '}
        <a className={linkStyle} href={meta.doiUrl} target="_blank" rel="noreferrer">
          {zh ? '原文与补充材料' : 'article and its supplement'}
        </a>
        {zh ? '。' : '.'}
      </p>
    </>
  )
}

export default function DyePage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      related={[
        ['alkyl-thianthrenium-coupling', zh ? '烷基噻蒽鎓盐偶联' : 'Alkyl thianthrenium coupling'],
        ['attosecond-liquid-hhg', zh ? '液体中的阿秒光谱' : 'Attosecond spectroscopy in liquids'],
      ]}
      content={{
        design: <Design zh={zh} />,
        gap: <Gap zh={zh} />,
        boost: <Boost zh={zh} />,
        limits: <Limits zh={zh} />,
      }}
    />
  )
}

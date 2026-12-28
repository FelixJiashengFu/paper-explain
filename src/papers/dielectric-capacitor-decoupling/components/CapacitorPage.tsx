import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Plot, sample } from '../../_shared/Plot'
import { DataTable, Options, Readings, Slider, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { bibtex, fullText, meta, sections } from '../data/study'
import {
  dischargedFraction,
  energyDensity,
  fieldForDensity,
  figureOfMerit,
  lossDensity,
  temperatureWindow,
  timeForFraction,
} from '../engine/capacitor'

// Reported values from the HFIPS release and Crossref record.
const U_REC = 181.3 // J/cm3, recoverable energy density
const ETA_REPORTED = 0.912 // 91.2%
const FOM_REPORTED = 2060
// Illustrative example permittivity used to back out an equivalent breakdown field.
const EPSR_EXAMPLE = 100
const FIELD_AT_EXAMPLE = fieldForDensity(EPSR_EXAMPLE, U_REC)
const LOSS_AT_REPORTED = lossDensity(U_REC, ETA_REPORTED)

const FOM_CURVE = sample(80, 99.5, 100, (pct) => figureOfMerit(U_REC, pct / 100) / 1000)
const FIELD_CURVE = sample(20, 300, 140, (e) => fieldForDensity(e, U_REC))

function Loop({ zh }: { zh: boolean }) {
  const [epsr, setEpsr] = useState(EPSR_EXAMPLE)
  const field = fieldForDensity(epsr, U_REC)
  const at64 = energyDensity(epsr, 6.4)
  return (
    <>
      <p>
        {zh
          ? '电介质电容器储能靠的是极化：充放电时极化强度 P 随电场 E 走出一条回线（P–E loop）。放电分支下方的面积是可恢复储能密度 U_rec，回线包围的面积是损耗 U_loss，储能效率 η = U_rec/(U_rec + U_loss)。'
          : 'Capacitive energy storage relies on polarisation: on charging and discharging, the polarisation P traces a loop against the field E (a P–E loop). The area under the discharge branch is the recoverable energy density U_rec, the area enclosed by the loop is the loss U_loss, and the efficiency is η = U_rec/(U_rec + U_loss).'}
      </p>
      <p>
        {zh
          ? '论文材料是铋层状 Aurivillius 相（bismuth-layer Aurivillius phases, BLAPs）。作者把这种设计称为织构工程（texture engineering）：通过混合堆垛（mixed stackings）调控层状电介质的织构。设计上有两步：一是利用层状堆叠中高绝缘的类萤石（fluorite-like）层抑制载流子输运，从而提高击穿强度；二是用混合堆垛层错与多元素掺杂诱导局域晶格畸变，增强面外极化。前者让材料“耐得住高场”，后者让材料“极化得更多”，合起来就是标题里的电极化强度与击穿强度解耦。薄膜用全化学溶液沉积法制备，属 BaBi₄Ti₄O₁₅ 系列。'
          : 'The material is a bismuth-layer Aurivillius phase (BLAP). The authors call the design texture engineering: mixed stackings tune the texture of the layered dielectric. Two moves stand out: first, highly insulating fluorite-like layers inside the layered stack suppress carrier transport and thereby raise the breakdown strength; second, mixed stacking faults together with multi-element doping induce local lattice distortion and strengthen out-of-plane polarisation. The first lets the film survive high fields, the second lets it hold more polarisation; together they are the decoupling of polarisation from breakdown strength named in the title. The films, in the BaBi₄Ti₄O₁₅ family, are made by all-chemical solution deposition.'}
      </p>
      <p>
        {zh
          ? '报道给出的结果是可恢复储能密度 181.3 J/cm³、储能效率 91.2%。在线性电介质近似下，储能密度与相对介电常数 εᵣ、电场 E 的关系为：'
          : 'The reported result is a recoverable energy density of 181.3 J/cm³ at 91.2% efficiency. For a linear dielectric the energy density follows from the relative permittivity εᵣ and the field E:'}
      </p>
      <MathFormula
        display
        tex={String.raw`U_{\text{rec}}=\tfrac{1}{2}\,\varepsilon_0\,\varepsilon_r\,E^2,\qquad U\,[\mathrm{J\,cm^{-3}}]=0.04427\,\varepsilon_r\,\bigl[E\,(\mathrm{MV\,cm^{-1}})\bigr]^2`}
      />
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '相对介电常数 εᵣ' : 'Relative permittivity εᵣ'}
            value={epsr}
            min={20}
            max={300}
            step={1}
            digits={0}
            onChange={setEpsr}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '相对介电常数 εᵣ' : 'Relative permittivity εᵣ', epsr.toFixed(0)],
                [zh ? '所需等效场强 E' : 'Required equivalent field E', field.toFixed(2) + ' MV/cm'],
                [
                  zh ? '相对 εᵣ = 100 的场强' : 'Field vs εᵣ = 100',
                  (field / FIELD_AT_EXAMPLE).toFixed(2) + ' ×',
                ],
                [
                  zh ? '若 E = 6.4 MV/cm' : 'If E = 6.4 MV/cm',
                  at64.toFixed(1) + ' J/cm³',
                ],
              ]}
            />
          </div>
        </div>
        <Plot
          title={zh ? '达到 181.3 J/cm³ 所需等效场强 (MV/cm)' : 'Equivalent field needed for 181.3 J/cm³ (MV/cm)'}
          xLabel={zh ? '相对介电常数 εᵣ' : 'Relative permittivity εᵣ'}
          xTicks={[20, 60, 100, 140, 180, 220, 260, 300]}
          yTicks={[0, 4, 8, 12, 16]}
          cursor={epsr}
          curves={[
            {
              name: zh ? 'E = √(181.3 / 0.04427 εᵣ)' : 'E = √(181.3 / 0.04427 εᵣ)',
              points: FIELD_CURVE,
            },
            {
              name: zh ? 'εᵣ = 100 → 6.40 MV/cm' : 'εᵣ = 100 → 6.40 MV/cm',
              points: [[EPSR_EXAMPLE, FIELD_AT_EXAMPLE]],
              markers: true,
              dash: '2 5',
            },
            {
              name: zh ? '6.40 MV/cm 参考线' : '6.40 MV/cm reference',
              points: [
                [20, FIELD_AT_EXAMPLE],
                [300, FIELD_AT_EXAMPLE],
              ],
              dash: '9 5',
            },
          ]}
        />
      </div>
      <p>
        {zh
          ? `场强随 εᵣ 按 1/√εᵣ 下降：εᵣ 从 20 增到 100 再到 300，达到同样的 181.3 J/cm³ 分别需要约 ${fieldForDensity(20, U_REC).toFixed(2)}、${FIELD_AT_EXAMPLE.toFixed(2)}、${fieldForDensity(300, U_REC).toFixed(2)} MV/cm。这也说明为什么“提高介电常数”和“提高击穿场强”两条路线要一起看：储能密度对 εᵣ 是线性的，对 E 是平方的。`
          : `The field falls as 1/√εᵣ: for εᵣ of 20, 100 and 300 the same 181.3 J/cm³ needs about ${fieldForDensity(20, U_REC).toFixed(2)}, ${FIELD_AT_EXAMPLE.toFixed(2)} and ${fieldForDensity(300, U_REC).toFixed(2)} MV/cm. That is why raising permittivity and raising breakdown strength must be read together: energy density is linear in εᵣ but quadratic in E.`}
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '本页的说明性模型：以上换算假设理想线性电介质，忽略迟滞与介电常数随场的变化。给定公开事实没有给出论文的 εᵣ 或击穿场强数值；εᵣ = 100 是本页为了展示量级而设的说明性假设（它给出约 6.40 MV/cm 的等效场强，而不是论文测得的击穿场强）。'
          : 'Illustrative model used here: the conversion assumes an ideal linear dielectric and ignores hysteresis and field-dependent permittivity. The public facts given here give neither the paper’s εᵣ nor its breakdown field; εᵣ = 100 is an illustrative assumption used to show the scale (it yields an equivalent field of about 6.40 MV/cm, not a measured breakdown field).'}
      </p>
    </>
  )
}

function Fom({ zh }: { zh: boolean }) {
  const [etaPct, setEtaPct] = useState(91.2)
  const eff = etaPct / 100
  const fom = figureOfMerit(U_REC, eff)
  const loss = lossDensity(U_REC, eff)
  const preset: 'low' | 'reported' | 'high' | 'custom' =
    etaPct === 91.2 ? 'reported' : etaPct === 85 ? 'low' : etaPct === 98 ? 'high' : 'custom'
  return (
    <>
      <p>
        {zh
          ? '综合储能优值（figure of merit, FOM）把储能密度与效率压成一个数，方便横向比较。报道给出 181.3 J/cm³、91.2% 与综合储能优值 2060。本页按 FOM = U_rec/(1 − η) 复算：181.3/(1 − 0.912) = 181.3/0.088 ≈ 2060.2，与报道的 2060 吻合，因此本页采用这一定义。'
          : 'A figure of merit (FOM) compresses energy density and efficiency into one number for side-by-side comparison. The report gives 181.3 J/cm³, 91.2% and a figure of merit of 2060. This page recomputes it as FOM = U_rec/(1 − η): 181.3/(1 − 0.912) = 181.3/0.088 ≈ 2060.2, which matches the reported 2060, so that is the definition used here.'}
      </p>
      <MathFormula
        display
        tex={String.raw`\begin{aligned}\eta &= \frac{U_{\text{rec}}}{U_{\text{rec}}+U_{\text{loss}}}, \qquad U_{\text{loss}}=U_{\text{rec}}\left(\frac{1}{\eta}-1\right)\\[4pt]\mathrm{FOM} &= \frac{U_{\text{rec}}}{1-\eta}=\frac{181.3}{1-0.912}=\frac{181.3}{0.088}\approx 2060.2\end{aligned}`}
      />
      <div className={labGrid}>
        <div className={panel}>
          <Options
            label={zh ? '快捷效率' : 'Quick efficiency'}
            value={preset}
            onChange={(v) => setEtaPct(v === 'reported' ? 91.2 : v === 'low' ? 85 : v === 'high' ? 98 : 95)}
            choices={[
              ['low', '85%'],
              ['reported', zh ? '报道 91.2%' : 'Reported 91.2%'],
              ['high', '98%'],
              ['custom', zh ? '自定义 95%' : 'Custom 95%'],
            ]}
          />
          <Slider
            label={zh ? '储能效率 η (%)' : 'Energy efficiency η (%)'}
            value={etaPct}
            min={80}
            max={99.5}
            step={0.1}
            digits={1}
            onChange={setEtaPct}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '储能效率 η' : 'Energy efficiency η', etaPct.toFixed(1) + '%'],
                ['FOM', fom.toFixed(0)],
                [zh ? '损耗密度 U_loss' : 'Loss density U_loss', loss.toFixed(1) + ' J/cm³'],
                [
                  zh ? '相对报道值 2060' : 'vs reported 2060',
                  (fom / FOM_REPORTED).toFixed(2) + ' ×',
                ],
              ]}
            />
          </div>
        </div>
        <Plot
          title={zh ? '储能优值 FOM = 181.3/(1 − η)（×10³）' : 'Figure of merit FOM = 181.3/(1 − η) (×10³)'}
          xLabel={zh ? '储能效率 η (%)' : 'Energy efficiency η (%)'}
          xTicks={[80, 84, 88, 92, 96, 99.5]}
          yTicks={[0, 5, 10, 15, 20, 25, 30, 35, 40]}
          cursor={etaPct}
          curves={[
            { name: zh ? 'FOM（×10³）' : 'FOM (×10³)', points: FOM_CURVE },
            {
              name: zh ? '报道点 91.2% → 2060' : 'Reported 91.2% → 2060',
              points: [[91.2, figureOfMerit(U_REC, ETA_REPORTED) / 1000]],
              markers: true,
              dash: '2 5',
            },
          ]}
        />
      </div>
      <p>
        {zh
          ? `默认的 91.2% 给出 FOM ≈ ${figureOfMerit(U_REC, ETA_REPORTED).toFixed(0)}、损耗密度 ${LOSS_AT_REPORTED.toFixed(1)} J/cm³（相当于 U_rec 的 ${((1 / ETA_REPORTED - 1) * 100).toFixed(1)}%）。效率越接近 100%，分母 1 − η 越小，FOM 上升得越快：85% 时约 ${figureOfMerit(U_REC, 0.85).toFixed(0)}，95% 时约 ${figureOfMerit(U_REC, 0.95).toFixed(0)}，98% 时约 ${figureOfMerit(U_REC, 0.98).toFixed(0)}。把效率从 91.2% 提到 95.6%，1 − η 从 8.8% 减半到 4.4%，FOM 就翻倍到约 ${figureOfMerit(U_REC, 0.956).toFixed(0)}。`
          : `The default 91.2% gives FOM ≈ ${figureOfMerit(U_REC, ETA_REPORTED).toFixed(0)} and a loss density of ${LOSS_AT_REPORTED.toFixed(1)} J/cm³ (${((1 / ETA_REPORTED - 1) * 100).toFixed(1)}% of U_rec). The closer η gets to 100%, the smaller the denominator 1 − η and the faster FOM climbs: about ${figureOfMerit(U_REC, 0.85).toFixed(0)} at 85%, ${figureOfMerit(U_REC, 0.95).toFixed(0)} at 95% and ${figureOfMerit(U_REC, 0.98).toFixed(0)} at 98%. Raising η from 91.2% to 95.6% halves 1 − η from 8.8% to 4.4% and doubles FOM to about ${figureOfMerit(U_REC, 0.956).toFixed(0)}.`}
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '说明：FOM = U_rec/(1 − η) 是本页根据 181.3 J/cm³、91.2% 与 2060 三个报道值反推出来的定义，只有它能同时对上这三个数；论文原文是否使用同一公式，应以原文为准。'
          : 'Note: FOM = U_rec/(1 − η) is the definition reconstructed here from the three reported numbers 181.3 J/cm³, 91.2% and 2060; it is the one that fits all three, but whether the paper uses the same formula should be checked against the paper.'}
      </p>
    </>
  )
}

function Stability({ zh }: { zh: boolean }) {
  const [rc, setRc] = useState(1)
  const [t, setT] = useState(1)
  const released = dischargedFraction(rc, t)
  const curve = sample(0, 10, 100, (x) => dischargedFraction(rc, x))
  const t90 = timeForFraction(rc, 0.9)
  const windowK = temperatureWindow()
  return (
    <>
      <p>
        {zh
          ? `稳定性是电介质储能绕不开的另一半天花板。报道称薄膜在 173–573 K（跨度 ${windowK} K）、0.5–50 kHz 以及 10⁷ 次充放电后仍保持稳定。频率两端的 0.5 kHz 与 50 kHz 相差 100 倍；这里的“稳定”是定性结论，给定公开事实没有给出循环后储能密度或效率具体衰减了多少。`
          : `Stability is the other half of the ceiling for dielectric storage. The film is reported to stay stable from 173 to 573 K (a ${windowK} K span), from 0.5 to 50 kHz and after 10⁷ charge–discharge cycles. The two frequency extremes, 0.5 kHz and 50 kHz, differ by a factor of 100. “Stable” here is a qualitative statement; the public facts given here do not say how much energy density or efficiency is lost after cycling.`}
      </p>
      <DataTable
        caption={zh ? '报道的稳定窗口（数值来自公开事实）' : 'Reported stability window (values from the public facts)'}
        head={zh ? ['条件', '范围', '本页注记'] : ['Condition', 'Range', 'Note here']}
        rows={[
          [zh ? '温度' : 'Temperature', '173–573 K', zh ? `跨度 ${windowK} K` : `${windowK} K span`],
          [zh ? '频率' : 'Frequency', '0.5–50 kHz', zh ? '两端相差 100 倍' : '100× between the two ends'],
          [zh ? '充放电循环' : 'Charge–discharge cycling', zh ? '10⁷ 次' : '10⁷ cycles', zh ? '报道称仍稳定' : 'Reported stable'],
        ]}
      />
      <p>
        {zh
          ? '放电速度可以用一个理想 RC 回路来估算：电容电压按 exp(−t/RC) 衰减，能量按电压的平方衰减，即 exp(−2t/RC)，所以释放分数为 1 − exp(−2t/RC)。要释放 90% 的能量，需要 t₉₀ = RC·ln10/2 ≈ 1.151 RC。'
          : 'Discharge speed can be estimated with an ideal RC circuit: the capacitor voltage decays as exp(−t/RC) and the energy as the square of voltage, exp(−2t/RC), so the released fraction is 1 − exp(−2t/RC). Releasing 90% of the energy takes t₉₀ = RC·ln10/2 ≈ 1.151 RC.'}
      </p>
      <MathFormula
        display
        tex={String.raw`\begin{aligned}f_{\text{out}}(t) &= 1-\exp\!\left(-\frac{2t}{RC}\right), \qquad t_{90}=\frac{RC}{2}\ln 10 \approx 1.151\,RC\\[4pt]\Delta T &= 573\ \mathrm{K}-173\ \mathrm{K}=400\ \mathrm{K}\end{aligned}`}
      />
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '时间常数 RC (µs)' : 'Time constant RC (µs)'}
            value={rc}
            min={0.2}
            max={3}
            step={0.05}
            digits={2}
            onChange={setRc}
          />
          <Slider
            label={zh ? '放电时间 t (µs)' : 'Discharge time t (µs)'}
            value={t}
            min={0}
            max={10}
            step={0.05}
            digits={2}
            onChange={setT}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '时间常数 RC' : 'Time constant RC', rc.toFixed(2) + ' µs'],
                [zh ? '放电时间 t' : 'Discharge time t', t.toFixed(2) + ' µs'],
                [zh ? '能量释放分数' : 'Energy released', (released * 100).toFixed(1) + '%'],
                [zh ? '释放 90% 所需 t₉₀' : 't₉₀ for 90% release', t90.toFixed(2) + ' µs'],
              ]}
            />
          </div>
        </div>
        <Plot
          title={zh ? 'RC 放电：能量释放分数 1 − exp(−2t/RC)' : 'RC discharge: energy released 1 − exp(−2t/RC)'}
          xLabel={zh ? '时间 t (µs)' : 'Time t (µs)'}
          xTicks={[0, 2, 4, 6, 8, 10]}
          yTicks={[0, 0.25, 0.5, 0.75, 1]}
          cursor={t}
          curves={[
            { name: '1 − exp(−2t/RC)', points: curve },
            {
              name: zh ? '释放 90%' : '90% released',
              points: [
                [0, 0.9],
                [10, 0.9],
              ],
              dash: '9 5',
            },
          ]}
        />
      </div>
      <p>
        {zh
          ? '把 RC 设为 1 µs：t = 0.35 µs 时释放一半，t = 1 µs 时已释放 86.5%，t = 1.15 µs 时达到 90%。这说明脉冲功率应用关心的不只是“存了多少”，还包括“多快能放出来”。'
          : 'With RC set to 1 µs: half the energy is out by t = 0.35 µs, 86.5% by t = 1 µs and 90% by t = 1.15 µs. Pulsed-power applications therefore care not only how much is stored but how fast it can be delivered.'}
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '本页的说明性模型：把放电近似成理想 RC 回路，忽略串联电阻随温度的变化、漏电流与介电弛豫。给定公开事实没有给出器件的 RC 时间常数或放电测试条件；滑块里的 RC 与 t（µs 量级）都是说明性假设。'
          : 'Illustrative model used here: discharge is approximated as an ideal RC circuit, ignoring temperature-dependent series resistance, leakage and dielectric relaxation. The public facts given here give no RC time constant or discharge-test conditions; both RC and t on the slider (on a µs scale) are illustrative assumptions.'}
      </p>
    </>
  )
}

function Limits({ zh }: { zh: boolean }) {
  return (
    <>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          {zh
            ? '公开事实给出的核心数字是：可恢复储能密度 181.3 J/cm³、储能效率 91.2%、综合储能优值 2060，以及在 173–573 K、0.5–50 kHz、10⁷ 次充放电后仍稳定。薄膜厚度、实际 εᵣ、击穿场强数值、漏电流与小面积电极尺寸都没有给出。'
            : 'The core numbers in the public facts are 181.3 J/cm³ recoverable energy density, 91.2% efficiency, a figure of merit of 2060, and stability from 173 to 573 K, from 0.5 to 50 kHz and after 10⁷ cycles. Film thickness, actual εᵣ, breakdown field, leakage current and electrode area are not given.'}
        </li>
        <li>
          {zh
            ? '本页按 FOM = U_rec/(1 − η) 复算得到 2060.2，与报道的 2060 吻合；这是本页识别出的定义，原文是否采用同一公式还需核对原文。若换用其他优值定义（例如 U_rec 与 η 的其他组合），2060 的含义会改变。'
            : 'This page recomputes FOM = U_rec/(1 − η) = 2060.2, matching the reported 2060; this is the definition identified here, and whether the paper uses the same formula should be checked against the paper. Under a different definition of the figure of merit, the meaning of 2060 would change.'}
        </li>
        <li>
          {zh
            ? '温度、频率与循环三项是分别测试还是耦合测试（例如 573 K 下循环 10⁷ 次、或 50 kHz 高温高场长期工作），公开事实没有说明；实用电容器往往需要在高温、高场与高频同时作用下长期可靠。'
            : 'The public facts do not say whether temperature, frequency and cycling were tested separately or together (for example 10⁷ cycles at 573 K, or long-term operation at 50 kHz under high field and high temperature). Practical capacitors usually have to survive high temperature, high field and high frequency at the same time.'}
        </li>
        <li>
          {zh
            ? '181.3 J/cm³ 与 91.2% 是实验室薄膜的结果。放大到器件还要面对电极、封装、缺陷控制、大面积均匀性与良率；另外“© Springer Nature”意味着原文并非开放获取，本页的复算只依据公开新闻稿与 Crossref 元数据。'
            : '181.3 J/cm³ and 91.2% are lab-film results. Scaling to devices raises electrodes, packaging, defect control, large-area uniformity and yield; in addition, “© Springer Nature” means the paper is not open access, and the recomputation here relies only on the public release and Crossref metadata.'}
        </li>
        <li>
          {zh
            ? '与新能源器件一样，综合优值把多个指标压成一个数，比较容易掩盖测试条件。做横向比较时，至少要同时看 U_rec、η、测试场强与温度四项原始条件。'
            : 'As with new-energy devices, a single figure of merit can hide test conditions. Any like-for-like comparison should keep four raw conditions in view: U_rec, η, test field and temperature.'}
        </li>
        <li>
          {zh
            ? '署名信息：中国科学院合肥物质科学研究院固体物理研究所为第一署名单位，巩成转（Chengzhuan Gong）博士生为共同第一作者，朱雪斌、杨兵兵、清华大学林元华、于荣为共同通讯作者。论文 2026-12-02 在线发表于 Nature Energy，固体所 2026-12-16 发布新闻稿。'
            : 'Authorship: the Institute of Solid State Physics, HFIPS, Chinese Academy of Sciences is the first affiliation; Chengzhuan Gong, a PhD student, is co-first author; Xuebin Zhu, Bingbing Yang, Yuan-Hua Lin (Tsinghua) and Rong Yu are co-corresponding authors. The paper appeared online in Nature Energy on 2026-12-02, and HFIPS issued a release on 2026-12-16.'}
        </li>
      </ul>
      <p>
        {zh ? '论文与出版信息见 ' : 'Paper and publication details: '}
        <a className={linkStyle} href="https://doi.org/10.1038/s41560-026-02165-9" target="_blank" rel="noreferrer">
          Nature Energy, DOI 10.1038/s41560-026-02165-9
        </a>
        {zh ? '。延伸对照：' : '. Cross-read: '}
        <a className={linkStyle} href="#/paper/tandem-vehicle-pv">
          {zh ? '钙钛矿叠层电池与整车发电' : 'perovskite–silicon tandems on a car roof'}
        </a>
        {zh ? '、' : ' and '}
        <a className={linkStyle} href="#/paper/bismuth-sulfide-pseudo-direct">
          {zh ? '硫化铋的准直接带隙' : 'pseudo-direct bismuth sulfide'}
        </a>
        {zh ? '——同属“用一个综合指标讲清材料性能”的材料精讲。' : ' — other materials walkthroughs that hinge on a single figure of merit.'}
      </p>
    </>
  )
}

export default function CapacitorPage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      related={[
        ['tandem-vehicle-pv', zh ? '钙钛矿叠层电池与整车发电' : 'Perovskite tandems on a car roof'],
        ['bismuth-sulfide-pseudo-direct', zh ? '硫化铋的准直接带隙' : 'Pseudo-direct bismuth sulfide'],
      ]}
      content={{
        loop: <Loop zh={zh} />,
        fom: <Fom zh={zh} />,
        stability: <Stability zh={zh} />,
        limits: <Limits zh={zh} />,
      }}
    />
  )
}

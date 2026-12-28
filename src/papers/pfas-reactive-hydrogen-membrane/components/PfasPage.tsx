import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Plot, sample } from '../../_shared/Plot'
import { DataTable, Options, Readings, Slider, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { bibtex, fullText, meta, sections } from '../data/study'
import {
  bondBreakWavelengthNm,
  firstOrderRateForRemoval,
  halfLifeDays,
  hfStoichiometry,
  molarMass,
  palladiumCostUsdPerM2,
  photonEnergyEv,
  remainingFraction,
} from '../engine/pfas'

// Illustrative literature bond energies (kJ/mol) used on this page.
const BONDS = [
  { id: 'CF', label: 'C–F', kj: 485 },
  { id: 'CH', label: 'C–H', kj: 413 },
  { id: 'CC', label: 'C–C', kj: 347 },
  { id: 'CCl', label: 'C–Cl', kj: 328 },
  { id: 'HH', label: 'H–H', kj: 436 },
] as const
type BondId = (typeof BONDS)[number]['id']

// PFOA (C₈HF₁₅O₂) is used as the illustrative stoichiometry model on this page.
const PFOA = { C: 8, H: 1, F: 15, O: 2 } as const
const PFOA_MASS = molarMass(PFOA)

function BondLab({ zh }: { zh: boolean }) {
  const [bondId, setBondId] = useState<BondId>('CF')
  const index = BONDS.findIndex((b) => b.id === bondId)
  const bond = BONDS[index]
  return (
    <div className={labGrid}>
      <div className={panel}>
        <Options
          label={zh ? '选择键型（键能为说明性文献典型值）' : 'Choose a bond (energies are illustrative literature values)'}
          value={bondId}
          onChange={setBondId}
          choices={BONDS.map((b) => [b.id, b.label] as const)}
        />
        <div aria-live="polite" className="[&>dl]:grid-cols-2!">
          <Readings
            items={[
              [zh ? '键能 E_bond' : 'Bond energy E_bond', bond.kj + ' kJ mol⁻¹'],
              [zh ? '所需光子能量' : 'Photon energy', photonEnergyEv(bond.kj).toFixed(3) + ' eV'],
              [zh ? '所需波长 λ' : 'Wavelength λ', bondBreakWavelengthNm(bond.kj).toFixed(1) + ' nm'],
              [zh ? '相对 C–F 的键能' : 'Energy vs C–F', (bond.kj / 485).toFixed(2) + ' ×'],
            ]}
          />
        </div>
      </div>
      <DataTable
        caption={
          zh
            ? '常见键的键能（说明性文献典型值）与断键所需波长'
            : 'Common bond energies (illustrative literature values) and matching break wavelengths'
        }
        head={[zh ? '键' : 'Bond', 'kJ mol⁻¹', 'eV', 'nm']}
        rows={BONDS.map((b) => [
          b.label,
          String(b.kj),
          photonEnergyEv(b.kj).toFixed(2),
          bondBreakWavelengthNm(b.kj).toFixed(1),
        ])}
        active={index}
      />
    </div>
  )
}

function BalanceLab({ zh }: { zh: boolean }) {
  const [releasePct, setReleasePct] = useState(83)
  const stoich = hfStoichiometry(15, releasePct / 100, PFOA_MASS)
  const rows = [50, 83, 100].map((pct) => {
    const s = hfStoichiometry(15, pct / 100, PFOA_MASS)
    return [
      pct + '%',
      s.releasedFAtoms.toFixed(2),
      s.h2MolPerMolPfas.toFixed(3),
      (s.h2MassFraction * 100).toFixed(2) + '%',
    ]
  })
  return (
    <>
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '脱氟率（释放的结合氟比例，%）' : 'Defluorination (bound F released, %)'}
            value={releasePct}
            min={50}
            max={100}
            step={1}
            digits={0}
            onChange={setReleasePct}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '每分子释放的 F 数' : 'F released per molecule', stoich.releasedFAtoms.toFixed(2)],
                [
                  zh ? '释放 F 占 PFOA 质量' : 'Released F mass fraction',
                  (stoich.releasedFMassFraction * 100).toFixed(1) + '%',
                ],
                [zh ? '所需 H₂' : 'H₂ required', stoich.h2MolPerMolPfas.toFixed(3) + ' mol/mol'],
                [zh ? 'H₂ 质量占比' : 'H₂ mass fraction', (stoich.h2MassFraction * 100).toFixed(2) + '%'],
              ]}
            />
          </div>
        </div>
        <DataTable
          caption={
            zh
              ? '以 PFOA（C₈HF₁₅O₂，M ≈ 414.06 g/mol）为模型的脱氟计量'
              : 'Defluorination stoichiometry modelled on PFOA (C₈HF₁₅O₂, M ≈ 414.06 g/mol)'
          }
          head={[
            zh ? '脱氟率' : 'Defluorination',
            zh ? '释放 F 数/分子' : 'F released / molecule',
            zh ? 'H₂ (mol/mol PFOA)' : 'H₂ (mol/mol PFOA)',
            zh ? 'H₂ 质量占比' : 'H₂ mass fraction',
          ]}
          rows={rows}
          active={1}
        />
      </div>
    </>
  )
}

function KineticsLab({ zh }: { zh: boolean }) {
  const [days, setDays] = useState(58)
  // Lower-bound basis: the paper reports >90% removal after 58 days.
  const k = firstOrderRateForRemoval(0.9, 58)
  const remaining = remainingFraction(k, days)
  const halfLife = halfLifeDays(k)
  const curve = sample(0, 120, 120, (t) => remainingFraction(k, t))
  return (
    <>
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '运行天数 t (d)' : 'Operating days t (d)'}
            value={days}
            min={0}
            max={120}
            step={1}
            digits={0}
            onChange={setDays}
          />
        </div>
        <Plot
          title={zh ? '一级动力学：剩余比例随运行天数衰减' : 'First-order removal: remaining fraction versus days'}
          xLabel={zh ? '运行天数 t (d)' : 'Operating days t (d)'}
          xTicks={[0, 20, 40, 60, 80, 100, 120]}
          yTicks={[0, 0.25, 0.5, 0.75, 1]}
          cursor={days}
          curves={[
            { name: zh ? 'C/C₀ = exp(−k t)' : 'C/C₀ = exp(−k t)', points: curve },
            {
              name: zh ? '90% 去除线（C/C₀ = 0.10）' : '90% removal line (C/C₀ = 0.10)',
              points: [
                [0, 0.1],
                [120, 0.1],
              ],
              dash: '2 5',
            },
          ]}
        />
      </div>
      <div aria-live="polite">
        <Readings
          items={[
            [zh ? '剩余比例 C/C₀' : 'Remaining C/C₀', (remaining * 100).toFixed(1) + '%'],
            [zh ? '已去除比例' : 'Removed fraction', ((1 - remaining) * 100).toFixed(1) + '%'],
            [zh ? '速率常数 k' : 'Rate constant k', k.toFixed(4) + ' d⁻¹'],
            [zh ? '半衰期 t½' : 'Half-life t½', halfLife.toFixed(1) + ' d'],
          ]}
        />
      </div>
    </>
  )
}

function CostLab({ zh }: { zh: boolean }) {
  const [loading, setLoading] = useState(1)
  const cost = palladiumCostUsdPerM2(loading, 50000)
  return (
    <div className={panel}>
      <Slider
        label={zh ? '钯负载量（说明性假设）(g m⁻²)' : 'Palladium loading (illustrative assumption) (g m⁻²)'}
        value={loading}
        min={0.1}
        max={5}
        step={0.1}
        digits={1}
        onChange={setLoading}
      />
      <div aria-live="polite">
        <Readings
          items={[
            [zh ? '每平方米钯成本' : 'Pd cost per m²', '$' + cost.toFixed(2)],
            [zh ? '钯单价' : 'Pd price', '$50,000 kg⁻¹'],
            [zh ? '负载量 1 g m⁻²' : 'At 1 g m⁻²', '$' + palladiumCostUsdPerM2(1, 50000).toFixed(2) + ' m⁻²'],
            [zh ? '负载量 0.1 g m⁻²' : 'At 0.1 g m⁻²', '$' + palladiumCostUsdPerM2(0.1, 50000).toFixed(2) + ' m⁻²'],
          ]}
        />
      </div>
    </div>
  )
}

export default function PfasPage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      related={[
        ['bacterial-cellulose-supermaterial', zh ? '细菌纤维素超材料' : 'Bacterial-cellulose supermaterial'],
        ['transparent-densified-wood', zh ? '透明致密化木材' : 'Transparent densified wood'],
      ]}
      content={{
        bond: (
          <>
            <p>
              {zh
                ? 'PFAS（全氟/多氟烷基物质，per- and polyfluoroalkyl substances）被称为“永久化学品（forever chemicals）”，原因是其中的 C–F 键极难打断——新闻稿称它为“有机化学中最强的键”。活性炭吸附、离子交换和膜过滤等常规水处理只是把 PFAS 转移或浓缩，并没有破坏分子；本工作要做的则是直接化学拆解。'
                : 'PFAS (per- and polyfluoroalkyl substances) are known as forever chemicals because their C–F bonds are extremely hard to break; the news release calls C–F the strongest bond in organic chemistry. Conventional treatment such as activated carbon, ion exchange and membrane filtration only moves or concentrates PFAS without destroying it; this work sets out to break the molecules chemically.'}
            </p>
            <p>
              {zh
                ? '从能量上看，打断一条键所需的光子能量与波长满足：'
                : 'Energetically, the photon needed to break a bond has an energy and wavelength given by:'}
            </p>
            <MathFormula
              display
              tex={String.raw`E_\gamma=\frac{E_{\mathrm{bond}}}{96.485}\ \mathrm{eV},\qquad \lambda=\frac{1239.84}{E_\gamma}\ \mathrm{nm}`}
            />
            <p>
              {zh
                ? '按说明性文献典型值，C–F 键能约 485 kJ/mol，对应 5.03 eV、约 247 nm 的紫外光。下方交互台可以切换键型，比较 C–F 与其他常见键的差别：键能越高，所需波长越短。'
                : 'With illustrative literature values, a C–F bond of about 485 kJ mol⁻¹ needs 5.03 eV, or roughly 247 nm in the ultraviolet. The bench below lets you switch bond types and compare C–F with other common bonds: the stronger the bond, the shorter the wavelength required.'}
            </p>
            <BondLab zh={zh} />
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {zh
                ? '说明：键能（C–F 485、C–H 413、C–C 347、C–Cl 328、H–H 436 kJ/mol）、换算关系 E[eV] = E_bond / 96.485 与 λ[nm] = 1239.84 / E[eV] 都是本页的说明性文献典型值（illustrative literature values），不是论文给出的测量结果。'
                : 'Note: the bond energies (C–F 485, C–H 413, C–C 347, C–Cl 328, H–H 436 kJ mol⁻¹) and conversions E[eV] = E_bond / 96.485 and λ[nm] = 1239.84 / E[eV] are illustrative literature values used here, not measurements reported in the paper.'}
            </p>
            <p>
              {zh
                ? '本工作的方法不是用光直接解离，而是用催化产生的活性氢。作者把钯（Pd）纳米颗粒涂在膜纤维上，让氢气（H₂）从纤维内部通到 Pd 涂层下方；Pd 把 H₂ 裂解成高活性的原子氢，与吸附在 Pd 表面上的 PFAS 反应，通过加氢脱氟（hydrodefluorination）打断 C–F 键。'
                : 'Rather than breaking bonds with light, the work uses catalytically generated reactive hydrogen. Palladium (Pd) nanoparticles are coated on membrane fibres, and hydrogen gas (H₂) is fed through the fibre interior to beneath the Pd coating. Pd splits H₂ into highly reactive atomic hydrogen, which reacts with PFAS adsorbed on the Pd surface and breaks C–F bonds by hydrodefluorination.'}
            </p>
          </>
        ),
        balance: (
          <>
            <p>
              {zh
                ? '如果 PFAS 只是吸附在钯表面而没有分解，那么从氟的质量平衡看，它仍然留在有机物里。作者因此追踪了“原先结合的氟”：六种受监管 PFAS 连续运行 58 天，每种去除率都超过 90%，而且原先结合的氟约有 83% 被释放出来。新闻稿强调，这一数字说明发生的是分解（脱氟），而不只是吸附。'
                : 'If PFAS merely adsorbed on the palladium surface without decomposing, mass balance would still find its fluorine bound in organic molecules. The authors therefore tracked the originally bound fluorine: across 58 days of continuous operation with six PFAS of regulatory concern, each was removed by more than 90%, and about 83% of the originally bound fluorine was released. The news release stresses that this shows decomposition (defluorination), not just adsorption.'}
            </p>
            <p>
              {zh
                ? '以 PFOA（C₈HF₁₅O₂，15 个 F，M ≈ 414.06 g/mol）为化学计量示例，按理想化反应 R–F + H₂ → R–H + HF 计：每释放 1 个 F 消耗 0.5 mol H₂。于是：'
                : 'Using PFOA (C₈HF₁₅O₂, 15 F, M ≈ 414.06 g mol⁻¹) as a stoichiometry example and the idealised reaction R–F + H₂ → R–H + HF, each released F consumes 0.5 mol H₂. Hence:'}
            </p>
            <MathFormula
              display
              tex={String.raw`n_{\mathrm{F,rel}}=15\,x,\qquad n_{\mathrm{H}_2}=\frac{n_{\mathrm{F,rel}}}{2},\qquad w_{\mathrm{H}_2}=\frac{n_{\mathrm{H}_2}M_{\mathrm{H}_2}}{M_{\mathrm{PFOA}}}`}
            />
            <BalanceLab zh={zh} />
            <p>
              {zh
                ? '滑块停在报道的 83% 时，每分子 PFOA 释放 15 × 0.83 = 12.45 个 F，占 PFOA 质量的 57.1%（15 个 F 的总质量为 15 × 18.998 = 284.97，占 414.06 的 68.8%）；所需 H₂ 为 12.45 ÷ 2 = 6.225 mol/mol PFOA，H₂ 质量约为 PFOA 的 3.03%（(6.225 × 2.016) / 414.06）。表格中 50% 与 100% 两行只是线性换算的参照。'
                : 'At the reported 83%, each PFOA molecule releases 15 × 0.83 = 12.45 F, or 57.1% of the PFOA mass (the 15 F atoms weigh 15 × 18.998 = 284.97, which is 68.8% of 414.06); the H₂ demand is 12.45 ÷ 2 = 6.225 mol per mol PFOA, and its mass is about 3.03% of the PFOA mass ((6.225 × 2.016) / 414.06). The 50% and 100% rows in the table are linear-scaling references only.'}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {zh
                ? '说明：PFOA 化学式与原子量（C 12.011、H 1.008、O 15.999、F 18.998、S 32.06）、把 83% 的有机氟脱除率套用到 PFOA 的 15 个 F，以及理想化学计量都是本页的说明性假设（illustrative assumptions used here）。新闻稿没有列出六种 PFAS 的名称，也没有给出实际氢气投加量。'
                : 'Note: the PFOA formula and atomic weights (C 12.011, H 1.008, O 15.999, F 18.998, S 32.06), applying the 83% organic-fluorine release to the 15 F atoms of PFOA, and the idealised stoichiometry are illustrative assumptions used here. The news release does not list the six PFAS or give the actual hydrogen dose.'}
            </p>
          </>
        ),
        kinetics: (
          <>
            <p>
              {zh
                ? '运行数据给出两个关键数字：连续运行 58 天，六种受监管 PFAS 的去除率都大于 90%。为了把这两个数字变成可比较的速率与半衰期，本页采用准一级动力学（pseudo-first-order kinetics）：'
                : 'The operating data give two key numbers: 58 days of continuous operation and more than 90% removal for each of six PFAS of regulatory concern. To turn these into a comparable rate constant and half-life, this page uses pseudo-first-order kinetics:'}
            </p>
            <MathFormula
              display
              tex={String.raw`C(t)=C_0\,e^{-kt},\qquad k=\frac{-\ln(1-f)}{t},\qquad t_{1/2}=\frac{\ln 2}{k}`}
            />
            <KineticsLab zh={zh} />
            <p>
              {zh
                ? '以 90% 作为下限基准（原文是“> 90%”），k = −ln(0.1)/58 = 0.0397 d⁻¹，对应半衰期 t½ = ln2/k ≈ 17.5 天；58 天时剩余 10.0%。若实际去除率是 95%，同样的 58 天给出 k = 0.0517 d⁻¹，曲线更低；滑块拉到 120 天时，按 90% 基准剩余约 0.85%。'
                : 'Taking 90% as the lower-bound basis (the paper reports >90%), k = −ln(0.1)/58 = 0.0397 d⁻¹ and the half-life is t½ = ln2/k ≈ 17.5 days; after 58 days 10.0% remains. If the actual removal were 95%, the same 58 days would give k = 0.0517 d⁻¹ and a lower curve; at 120 days the 90% basis leaves about 0.85%.'}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {zh
                ? '说明：准一级动力学模型、以 90% 作为下限反算 k，以及“速率常数在 120 天内保持不变”都是本页的说明性假设（illustrative assumptions used here）。实际过程可能包含吸附与反应两步，本页只用一个表观速率描述；本页没有拟合原始浓度–时间数据。'
                : 'Note: the pseudo-first-order model, using 90% as a lower bound to back-calculate k, and assuming a constant rate constant over 120 days are illustrative assumptions used here. The real process may combine adsorption and reaction; only one apparent rate is used here, and no raw concentration–time data were fitted.'}
            </p>
          </>
        ),
        limits: (
          <>
            <p>
              {zh
                ? '钯很贵：新闻稿给出的价格约为 $50,000/kg，因此降低钯用量是走向应用的关键。下面的换算只用来说明成本量级：'
                : 'Palladium is expensive: the news release quotes about $50,000 kg⁻¹, so reducing the palladium loading is key to practical use. The conversion below only illustrates the order of magnitude:'}
            </p>
            <CostLab zh={zh} />
            <p>
              {zh
                ? '在 1 g/m² 的负载量下，每平方米膜的钯成本是 $50；负载量降到 0.1 g/m²，成本线性降到 $5/m²。滑块区间 0.1–5 g/m² 与默认值都是本页的说明性假设（illustrative assumptions used here），论文与新闻稿没有给出本页所用的具体负载量。'
                : 'At a loading of 1 g m⁻², the palladium in one square metre of membrane costs $50; lowering the loading to 0.1 g m⁻² cuts that linearly to $5 m⁻². The 0.1–5 g m⁻² slider range and default are illustrative assumptions used here; the paper and news release do not report the specific loading used on this page.'}
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                {zh
                  ? '成本与用量：钯约 $50,000/kg，是规模化水处理的主要成本项之一；新闻稿明确说需要降低钯的用量。'
                  : 'Cost and loading: palladium at about $50,000 kg⁻¹ is a major cost item for scale-up, and the news release states that less palladium is needed.'}
              </li>
              <li>
                {zh
                  ? '系统设想：作者设想把这种催化膜与常规浓缩工艺联用——先用活性炭、离子交换或膜过滤把 PFAS 浓缩，再用催化膜拆解，而不是让催化膜直接处理全部原水。'
                  : 'System concept: the authors envisage pairing the catalytic membrane with conventional concentration steps, using activated carbon, ion exchange or filtration to concentrate PFAS before destruction rather than treating all raw water in the catalytic step.'}
              </li>
              <li>
                {zh
                  ? '证据范围：六种受监管 PFAS、连续运行 58 天、每种去除率 > 90%、约 83% 的结合氟释放。这些说明该原理在连续运行中有效，但仍是研究规模的结果；新闻稿没有给出完整实际水基质、全尺寸设备或长期运行数据。'
                  : 'Evidence scope: six PFAS of regulatory concern, 58 days of continuous operation, >90% removal of each and about 83% of bound fluorine released. These show the principle works in continuous operation, but remain research-scale results; the news release gives no full real-water matrix, full-scale equipment or long-term operating data.'}
              </li>
              <li>
                {zh
                  ? '合作与定位：工作由亚利桑那州立大学、莱斯大学、同济大学、南京大学与新加坡国立大学合作完成，通讯/负责人为 Bruce Rittmann（新闻稿 2026-12-07）；论文发表于 PNAS 123, e2613985123（2026-10-19），采用 CC BY-NC-ND 4.0 许可。本页只复算化学计量与动力学，没有重做实验。'
                  : 'Collaboration and scope: the work is a collaboration of Arizona State University, Rice University, Tongji University, Nanjing University and the National University of Singapore, led by Bruce Rittmann (news release, 7 December 2026); the paper appeared in PNAS 123, e2613985123 (19 October 2026) under CC BY-NC-ND 4.0. This page only recomputes stoichiometry and kinetics; it does not repeat experiments.'}
              </li>
            </ul>
            <p>
              {zh ? '原文见 ' : 'Original article: '}
              <a className={linkStyle} href={fullText} target="_blank" rel="noreferrer">
                PNAS
              </a>
              {zh ? '。' : '.'}
            </p>
          </>
        ),
      }}
    />
  )
}

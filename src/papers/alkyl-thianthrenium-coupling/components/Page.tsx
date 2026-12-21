import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { Lang, PaperPageProps } from '@/data/paperTypes'
import { DataTable, Options, Study, linkStyle, panel } from '../../_shared/Study'
import { bibtex, couplings, meta, sections } from '../data/study'
import { Molecules } from './Molecules'
import { PolarityLab } from './PolarityLab'

function CouplingScope({ lang }: { lang: Lang }) {
  const zh = lang === 'zh'
  const [bond, setBond] = useState('C–C')
  const details: Record<string, string> = {
    'C–C': zh
      ? '看 rac-36 和 rac-36a。环丙烷上反应的碳原本已有三个碳邻居，两个在环内，一个来自 CN 或 CF₃。接上吡咯烷的碳后，它有了第四个碳邻居，形成全碳季碳。rac 表示外消旋。'
      : 'In rac-36 and rac-36a the reactive cyclopropane carbon already has three carbon neighbours, two in the ring and one in CN or CF₃. Adding the pyrrolidine carbon gives a fourth, forming an all-carbon quaternary centre. The rac prefix denotes a racemate.',
    'C–N': zh
      ? '37 和 38 分别把带甲基和带氟的环丙基接到氮上。再看 39 和 40，新键直接连到氧杂双环的桥头碳。笼状骨架挡住了常规双分子亲核取代需要的背面进攻。'
      : 'Products 37 and 38 attach methyl- and fluoro-substituted cyclopropyl groups to nitrogen. In 39 and 40 the new bond reaches a bridgehead carbon in an oxygen-containing bicyclic ring. The cage obstructs the backside approach required for a conventional bimolecular substitution.',
    'C–O': zh
      ? '43 让仲醇与立方烷的顶点成键。44 则考察两个羟基如何竞争。在包含较弱有机碱 DIPEA 的条件下，香草醇的酚羟基形成醚，苄醇羟基仍可继续反应。'
      : 'Product 43 connects a secondary alcohol to a vertex of cubane. Product 44 tests competition between two OH groups. With conditions including the weaker organic base DIPEA, vanillyl alcohol forms a phenolic ether while its benzylic OH remains available for further chemistry.',
  }
  return (
    <>
      <p>
        {zh
          ? '图 3a–c 把接收烷基的搭档分为三组。溴代芳烃或溴代烷提供碳，含 N–H 的分子提供氮，醇或酚提供氧。各组使用不同的光催化剂、金属和碱。'
          : 'Fig. 3a–c groups coupling partners by the atom that receives the alkyl fragment. Aryl or alkyl bromides provide carbon, N–H partners provide nitrogen, and alcohols or phenols provide oxygen. Photocatalysts, metals and bases vary across the examples.'}
      </p>
      <Options label={zh ? '选择新形成的键' : 'Choose the new bond'} value={bond} onChange={setBond}
        choices={[['C–C', 'C–C'], ['C–N', 'C–N'], ['C–O', 'C–O']]} />
      <div className="max-sm:[&_th]:px-2 max-sm:[&_td]:px-2 max-sm:[&_td]:leading-5 max-sm:[&_td]:[overflow-wrap:anywhere]">
        <DataTable
          caption={zh ? '原文图 3 · 偶联步骤的产率' : 'Fig. 3 · Yield of the coupling step'}
          head={[zh ? '产物' : 'Product', zh ? '成键位置' : 'Bond formation', zh ? '产率' : 'Yield']}
          rows={couplings.filter((r) => r.bond === bond).map((r) => [r.id, r[lang], r.yield + '%'])}
        />
      </div>
      <p aria-live="polite">{details[bond]}</p>
      <div className={panel}>
        <h3 className="font-semibold">{zh ? '图 3d · 把普仑司特的苯环换成立方烷' : 'Fig. 3d · Replacing a benzene ring in pranlukast with cubane'}</h3>
        <p>
          {zh
            ? '对位二取代苯的两个取代基指向相反方向，立方烷相对顶点上的取代基也可以如此排列。作者从盐 29 出发，经醚化、水解和酰胺缩合得到类似物 45。'
            : 'Two groups on a para-disubstituted benzene point in opposite directions. Substituents at opposite cubane vertices can do the same. The authors converted salt 29 to analogue 45 by etherification, hydrolysis and amide coupling.'}
        </p>
        <MathFormula display tex="0.35\times0.98\times0.70=0.2401" />
        <p className="text-sm leading-6">
          {zh
            ? '步收率连乘 · 按图中约数，从盐 29 起算的三步总收率约 24%，不含制盐。这个结果说明该骨架可以合成，论文没有比较两者的药效。'
            : 'Derived yield · Multiplying the rounded step yields gives about 24% over three steps from 29, excluding salt preparation. This establishes access to the scaffold. The study did not compare pharmacological activity.'}
        </p>
      </div>
    </>
  )
}

export default function Page(props: PaperPageProps) {
  const { lang } = props
  const zh = lang === 'zh'
  return (
    <Study {...props} meta={meta} bibtex={bibtex} sections={sections}
      fullText="https://www.nature.com/articles/s41557-026-02323-2"
      related={[
        ['chiral-lactam-oxidation', zh ? '手性内酰胺的氧化合成' : 'Oxidative synthesis of chiral lactams'],
        ['nmrpeak-elucidation', zh ? '核磁峰与结构筛选' : 'NMR peaks and structure ranking'],
      ]}
      content={{
        mechanism: (
          <>
            <p>
              {zh
                ? '把羧酸写作 R–CO₂H，想要转移的是 R。下面的例子里，R 是一个带氟的三元环。要在带氟的同一个碳上接入氧，常规取代反应会受到空间和环结构限制。作者让这个碳先形成自由基，绕开了背面进攻。'
                : 'Write a carboxylic acid as R–CO₂H. The fragment to transfer is R, here a three-membered ring bearing fluorine. Installing oxygen on the same carbon as fluorine is difficult by ordinary substitution because of steric and ring constraints. A radical at that carbon bypasses the need for backside attack.'}
            </p>
            <Molecules lang={lang} />
            <p>
              {zh
                ? '图 1、2 · 中性噻蒽 TT 是弱亲核试剂，直接取代很难制得复杂的烷基盐。两条新路线都让活化羧酸在光照下生成羧基自由基 RCO₂•，再脱羧得到 R•。下面两式概括作者提出的两种捕获方式。'
                : 'Figs. 1 and 2 · Neutral thianthrene (TT) is a weak nucleophile, which limits direct substitution. In both new routes an activated acid generates an acyloxy radical RCO₂• under light. Loss of CO₂ gives R•. The authors propose two ways to capture it.'}
            </p>
            <div className="grid gap-3 lg:grid-cols-2">
              <div className={panel}>
                <h3 className="font-semibold text-blue-700 dark:text-blue-300">{zh ? '高价碘路线 · 自由基结合' : 'Hypervalent iodine · Radical combination'}</h3>
                <MathFormula display tex="\mathrm{R}^{\bullet}+\mathrm{TT}^{\bullet +}\to[\mathrm{R{-}TT}]^+" />
                <p>
                  {zh
                    ? '图 2a 用 PIDA 活化羧酸。较持久的噻蒽自由基阳离子 TT•⁺ 能与 R• 结合成盐。遇到富电子的 R•，作者推测 TT•⁺ 可能优先夺取一个电子，使成盐产率降低。'
                    : 'In Fig. 2a, PIDA activates the acid. The persistent TT•⁺ radical cation can combine with R•. For electron-rich radicals, the authors suggest competing electron transfer to TT•⁺ may reduce the yield.'}
                </p>
              </div>
              <div className={panel}>
                <h3 className="font-semibold text-amber-800 dark:text-amber-300">{zh ? 'Barton 酯路线 · 基团转移' : 'Barton ester · Group transfer'}</h3>
                <MathFormula display className="text-xs min-[350px]:text-sm sm:text-[15px]" tex="\mathrm{R}^{\bullet}+[\mathrm{CF_3{-}TT}]^+\to[\mathrm{R{-}TT}]^++\mathrm{CF_3}^{\bullet}" />
                <p>
                  {zh
                    ? '图 2b 中，R• 从三氟甲基噻蒽鎓盐取走 TT 基团。释放的 CF₃• 能进攻下一分子 Barton 酯的硫羰基，促使它产生新的 R•，让自由基链继续。'
                    : 'In Fig. 2b, R• takes the TT group from a trifluoromethylthianthrenium salt. The released CF₃• can attack the thiocarbonyl of another Barton ester and generate a fresh R•, propagating the chain.'}
                </p>
              </div>
            </div>
            <p>
              <strong>{zh ? '先制盐的好处 · ' : 'Why isolate a salt? '}</strong>
              {zh
                ? '短寿命的自由基很难直接留到下一步使用。形成盐后就能把制备和偶联分开，分别选择反应条件。偶联时，盐接受一个电子，碳硫键迅速断裂，再次释放 R•。'
                : 'Short-lived radicals are difficult to carry between steps. An isolable salt lets the chemist choose preparation and coupling conditions separately. During coupling, the salt accepts one electron and its C–S bond rapidly cleaves to release R• again.'}
            </p>
            <MathFormula display tex="[\mathrm{R{-}TT}]^+ + e^-\to\mathrm{R}^{\bullet}+\mathrm{TT}" />
            <p>
              {zh
                ? '作者提出，铜可以快速捕获自由基，再由高价铜中间体还原消除形成新键。第 6 页给出了选择金属的线索。镍体系能得到 35，却没有检测到相应的 1-氟和 1-氰基环丙基偶联产物。改用铜体系后，33 和 34 的产率分别为 41% 和 33%。'
                : 'The authors propose rapid radical capture by copper followed by reductive elimination from a high-valent copper species. Page 6 explains the metal choice. Nickel produced 35, yet gave no detectable coupling products for 1-fluoro- or 1-cyanocyclopropyl groups. Copper protocols delivered 33 and 34 in 41% and 33% yield, respectively.'}
            </p>
          </>
        ),
        polarity: <PolarityLab lang={lang} />,
        scope: <CouplingScope lang={lang} />,
        limits: (
          <>
            <p>
              <strong>{zh ? '机理证据 · ' : 'Mechanistic evidence · '}</strong>
              {zh
                ? '第 2 页报告了 Barton 路线的量子产率 Φ = 12.4，说明平均每个吸收的光子对应多次产物形成。作者还分离到副产物 2a。两条证据都支持链传递，但无法单独确定所有基元反应。'
                : 'Page 2 reports Φ = 12.4 for the Barton route, implying multiple product molecules per absorbed photon on average. The authors also isolated byproduct 2a. Both findings support chain propagation, though they do not establish every elementary step.'}
            </p>
            <p>
              <strong>{zh ? '两类失败 · ' : 'Two failure modes · '}</strong>
              {zh
                ? '表 1 的叔丁基盐 14 未检出，作者将其归因于富电子叔烷基盐易电离。另一类限制出现在制盐之后。即使能分离 9、rac-11 和 13，N-烷基化使用的强碱 BTMG 也会促使它们发生竞争性 β 消除。'
                : 'Table 1 records no detectable tert-butyl salt 14. The authors attribute this to facile ionization of electron-rich tertiary salts. A second limit arises after isolation. Salts 9, rac-11 and 13 undergo competing β-elimination with BTMG, the strong base used for N-alkylation.'}
            </p>
            <p className="text-sm leading-6">
              {zh
                ? '来源 · 据 Xie、C M 和 Ritter 的论文正文及方法（第 1–10 页）整理并重绘。未独立核验补充材料中的量子产率测定、原始谱图或重复实验。'
                : 'Sources · Adapted from the article and methods by Xie, C M and Ritter (pp. 1–10). The supplementary quantum yield measurement, raw spectra and replicate data were not independently verified.'}{' '}
              <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer" className={linkStyle}>CC BY 4.0 ↗</a>
            </p>
          </>
        ),
      }}
    />
  )
}

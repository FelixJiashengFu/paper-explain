import type { ComponentProps } from 'react'
import type { PaperPageProps } from '@/data/paperTypes'
import { Study, DataTable, linkStyle } from '../../_shared/Study'
import { bibtex, meta, scope, sections } from '../data/study'
import { Symmetry } from './Symmetry'
import { Isotope } from './Isotope'
import { Barriers } from './Barriers'

function StudyTable(props: ComponentProps<typeof DataTable>) {
  return (
    <div className="max-sm:[&_td]:px-1.5 max-sm:[&_th]:px-1.5 max-sm:[&_table]:text-xs max-sm:[&_table]:leading-5">
      <DataTable {...props} />
    </div>
  )
}

function Catalyst({ zh }: { zh: boolean }) {
  return (
    <>
      <p>
        {zh
          ? '图 1d 中，手性氧铵离子（R₂N⁺=O）从与氮相邻的碳接收一个氢和一对电子，形式上转移的是 H⁻。底物形成 N-酰基亚胺鎓离子，随后在同一位置继续氧化成内酰胺，即环状酰胺。吡咯烷给五元 γ-内酰胺，哌啶给六元 δ-内酰胺。'
          : 'In Fig. 1d a chiral oxoammonium ion (R₂N⁺=O) accepts hydrogen with an electron pair, formally H⁻, from a carbon next to nitrogen. This yields an N-acyliminium ion. Further oxidation at the same site produces a lactam, a cyclic amide. Pyrrolidines give five-membered γ-lactams and piperidines give six-membered δ-lactams.'}
      </p>
      <p>
        {zh
          ? '图 2 的设计难题在于，Boc 保护的环胺缺少能帮助定位的氢键供体。团队把原有的多肽催化剂简化为一个氧化还原活性骨架和一个手性胺片段。间氯过氧苯甲酸（mCPBA）作为最终氧化剂，使胺前催化剂原位转化为活性物种。'
          : 'Boc-protected amines lack hydrogen-bond donors that could help orient the substrate. In Fig. 2 the team simplified their peptide catalysts to a redox-active core and a single chiral amine unit. The terminal oxidant, meta-chloroperbenzoic acid (mCPBA), generates the active species from an amine precatalyst in situ.'}
      </p>
      <StudyTable
        caption={zh ? '原文图 2a、d · 在同一模型底物 S1 上筛选' : 'Fig. 2a,d · screening on the same substrate S1'}
        head={[zh ? '催化剂' : 'Catalyst', zh ? '结构特征' : 'Structural feature', 'e.r.']}
        rows={[
          [zh ? '初筛最佳' : 'Initial best', zh ? '肽型催化剂' : 'Peptide catalyst', '66:34'],
          ['C2', zh ? '苯基' : 'Phenyl', '77:23'],
          ['C12', zh ? '2,4,6-三甲基苯基' : '2,4,6-Trimethylphenyl', '94:6'],
          ['C10', zh ? '两个邻位异丙基' : 'Two ortho isopropyl groups', '82:18'],
          ['C13', zh ? '两个邻位甲基、对位接 9-蒽基' : 'Two ortho methyls and para 9-anthracenyl', '97:3'],
        ]}
      />
      <p>
        {zh
          ? 'C10 的邻位比 C12 更拥挤，选择性反而下降。取代基如何约束构象、让底物靠近芳环，比一味增大位阻更值得关注。C12 的手性胺原料更易获得，因而成为常规选择。团队把 C13 留给更难反应的底物。'
          : 'The bulkier ortho groups of C10 give lower selectivity than C12. This points to the importance of how substituents restrict conformation and allow contact with the aromatic ring. Greater availability of the chiral amine made C12 the routine choice. The team reserved C13 for harder substrates.'}
      </p>
    </>
  )
}

function Scope({ zh }: { zh: boolean }) {
  return (
    <>
      <p>
        {zh
          ? '收率回答“得到多少”，对映体比回答“得到的两种镜像各占多少”。若只有一对对映体，对映体过量（ee）就是两者所占百分比的差。比较 7 和 28，前者收率更高，后者更偏向一种镜像。'
          : 'Yield measures how much material was obtained. The enantiomeric ratio tells you how the product splits between mirror images. Enantiomeric excess (ee) is the difference between those two percentages. Compare 7 and 28. Compound 7 has the higher yield, while 28 has the greater enantiomeric excess.'}
      </p>
      <StudyTable
        caption={zh ? '原文表 2 选例 · 最后一列为换算值' : 'Selected entries from Table 2 · last column calculated'}
        head={[zh ? '产物' : 'Product', zh ? '收率' : 'Yield', 'e.r.', 'ee']}
        rows={scope.map(([id, cn, en, yieldPct, major]) => [
          <span className="block min-w-28 max-w-48 whitespace-normal">{id} · {zh ? cn : en}</span>,
          yieldPct + '%', major + ':' + (100 - major), (2 * major - 100) + '%',
        ])}
      />
      <p>
        {zh
          ? '表 2 的五元环标准条件为 C12 2.5 mol%、HNTf₂ 1.25 mol%、mCPBA 2.5 当量，二氯乙烷与乙腈体积比 5∶1，4 °C 反应 16 小时。六元环反应较慢，28、33 和 36 都改用 10 mol% C13 和 20 mol% NaSbF₆。部分底物会脱去 Boc，33、36 还需重新保护。'
          : 'The standard five-membered-ring conditions in Table 2 use 2.5 mol% C12, 1.25 mol% HNTf₂ and 2.5 equivalents of mCPBA in 5:1 dichloroethane/acetonitrile for 16 h at 4 °C. Six-membered rings react more slowly. Entries 28, 33 and 36 use 10 mol% C13 and 20 mol% NaSbF₆. Boc loss required reprotection for 33 and 36.'}
      </p>
      <StudyTable
        caption={zh ? '表 2 · 奈玛特韦中间体 4 的 100 mmol 放大实验' : 'Table 2 · nirmatrelvir building block 4 at 100 mmol'}
        head={[zh ? '测量阶段' : 'Stage', zh ? '收率' : 'Yield', 'e.r.']}
        rows={[
          [zh ? '反应液核磁定量' : 'NMR assay', '80%', '93:7'],
          [zh ? '重结晶后' : 'After recrystallization', '64%', '99:1'],
        ]}
      />
      <p>
        {zh
          ? '这次实验用了约 22 g 起始底物。重结晶提高了对映体纯度，也损失了部分产物。图 3b 中，制备奈玛特韦双环氨基酸酯中间体 42 的四步路线总收率为 43%，包含重结晶时为 37%。这些数据止于中间体 42。'
          : 'The experiment started with about 22 g of substrate. Recrystallization increased enantiopurity at the cost of material. In Fig. 3b, the four-step route to nirmatrelvir’s bicyclic amino ester intermediate 42 gives 43% overall, or 37% with recrystallization. These yields end at intermediate 42.'}
      </p>
    </>
  )
}

export default function Page(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study {...props} meta={meta} bibtex={bibtex} sections={sections}
      fullText="https://www.nature.com/articles/s41557-026-02296-2"
      related={[
        ['alkyl-thianthrenium-coupling', zh ? '烷基噻蒽鎓盐与烷基化' : 'Alkylthianthrenium salts for alkylation'],
        ['capelle-birds-eye-dft', zh ? '密度泛函理论入门' : 'A guide to density functional theory'],
      ]}
      content={{
        symmetry: <Symmetry zh={zh} />,
        catalyst: <Catalyst zh={zh} />,
        isotope: <Isotope zh={zh} />,
        barriers: <Barriers zh={zh} />,
        scope: <Scope zh={zh} />,
        limits: (
          <>
            <p>
              {zh
                ? '非对称外消旋底物还有另一种用法。两种对映体反应快慢不同，可以优先消耗其中一种，让剩余底物富集另一种。这是动力学拆分。表 2 中，用 1.25 当量氧化剂得到内酰胺 38，收率 41%、e.r. 92∶8。改用 1.5 当量则回收底物 39，回收率 32%、e.r. 99∶1。两个结果来自不同条件。'
                : 'With unsymmetrical racemic substrates, one enantiomer can react faster, enriching the other in the recovered material. This is kinetic resolution. In Table 2, 1.25 equivalents of oxidant gave lactam 38 in 41% yield and 92:8 e.r. A separate experiment with 1.5 equivalents recovered 32% of starting material 39 at 99:1 e.r.'}
            </p>
            <p>
              {zh
                ? '图 4f 还问了另一个问题。能否只看催化剂的手性胺片段，就预测选择性？作者用随机森林预测反应的活化自由能差。测试集 R² 为 0.79，平均绝对误差为 0.16 kcal/mol。位阻和色散相关的特征有助于预测，但特征重要性本身不能证明某一种相互作用决定了反应。'
                : 'Fig. 4f asks whether the chiral amine fragment alone can help predict selectivity. A random forest predicting activation free-energy differences reached a test R² of 0.79 and a mean absolute error of 0.16 kcal/mol. Steric and dispersion descriptors helped the prediction. Feature importance alone cannot identify a causal interaction.'}
            </p>
            <p>
              {zh
                ? '本页依据 Le 等的 12 页论文，结构图为教学示意。图 4a 的标记实验与图 4d、e 的计算使用不同底物。第 9 页提到另有多公斤级制药应用，具体数据待公布。本页未独立核验补充材料、原始谱图或预测模型代码。'
                : 'This walkthrough uses the 12-page article by Le et al. and original teaching diagrams. Fig. 4a and Fig. 4d,e use different substrates. Page 9 mentions a further multi-kilogram application with details to follow. Supplementary materials, raw spectra and prediction code were not independently verified here.'}
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <a href="https://doi.org/10.25740/jm694bw0673" className={linkStyle} target="_blank" rel="noreferrer">
                {zh ? '作者公开的表征数据' : 'Characterization data'} ↗
              </a>
              <a href="https://github.com/doyle-lab-ucla/AbbVie-Lin-aminoxyl-collaboration" className={linkStyle} target="_blank" rel="noreferrer">
                {zh ? '作者的预测模型代码' : 'Prediction code'} ↗
              </a>
            </div>
          </>
        ),
      }}
    />
  )
}

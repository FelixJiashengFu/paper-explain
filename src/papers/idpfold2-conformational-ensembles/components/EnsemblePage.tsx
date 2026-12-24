import { useMemo, useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Plot } from '../../_shared/Plot'
import { DataTable, Options, Readings, Slider, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { bibtex, fullText, meta, sections } from '../data/study'
import { density, mean, rareState, reweight, route, syntheticEnsemble, wilson } from '../engine/ensemble'

// Invented router scores. The trained router is not reproduced here.
const SCORES = {
  folded: [1.6, 0.9, -0.3, -0.8, 0.1],
  linker: [0.4, 0.2, 0.7, 0.1, 0.5],
  disordered: [-0.9, -0.2, 1.4, 1.1, 0.2],
} as const
type Residue = keyof typeof SCORES

function Routing({ zh }: { zh: boolean }) {
  const [residue, setResidue] = useState<Residue>('disordered')
  const [k, setK] = useState(2)
  const { softmax, weights, mass } = route(SCORES[residue], k)
  return (
    <>
      <p>
        {zh
          ? '折叠结构域形状稳定，无序区几乎没有固定形状。让同一个网络同时学好两者很难。IDPFold2 在每一层放了一个共享专家和五个可选专家，由路由器给每个残基打分，只保留得分最高的两个，再把权重归一。'
          : 'Folded domains keep a stable shape, while disordered regions have almost none. One network struggles to learn both. Each IDPFold2 layer holds one shared expert and five routed ones. A router scores the experts for every residue, keeps the best two and renormalizes their weights.'}
      </p>
      <MathFormula
        display
        tex={String.raw`p=\mathrm{softmax}\bigl(\mathrm{Linear}(r)\bigr),\qquad \tilde p_i=\frac{\mathrm{topk}(p)_i}{\sum_j\mathrm{topk}(p)_j}`}
      />
      <div className={labGrid}>
        <div className={panel}>
          <Options<Residue>
            label={zh ? '残基所在区域' : 'Where the residue sits'}
            value={residue}
            onChange={setResidue}
            choices={[
              ['folded', zh ? '折叠结构域' : 'Folded domain'],
              ['linker', zh ? '连接段' : 'Linker'],
              ['disordered', zh ? '无序区' : 'Disordered'],
            ]}
          />
          <Slider label={zh ? '保留的专家数 k（论文为 2）' : 'Experts kept k (paper uses 2)'} value={k} min={1} max={5} onChange={setK} />
          <p className="text-sm" aria-live="polite">
            {zh ? '保留部分占原概率的 ' : 'The kept experts hold '}
            <strong className="tabular-nums">{(100 * mass).toFixed(0)}%</strong>
            {zh ? '。' : ' of the original probability.'}
          </p>
        </div>
        <div className="min-w-0 space-y-3 rounded-2xl border border-black/10 bg-white/50 p-4 dark:border-white/10 dark:bg-slate-950/40">
          <div className="text-sm font-semibold">{zh ? '五个可选专家的权重' : 'Weights of the five routed experts'}</div>
          {weights.map((w, i) => (
            <div key={i} className="grid grid-cols-[2.2rem_minmax(0,1fr)_7.5rem] items-center gap-3 text-sm tabular-nums">
              <span className="font-mono-tech font-semibold">E{i + 1}</span>
              <span className="relative block h-5 overflow-hidden rounded-md bg-slate-500/15">
                <span className="absolute inset-y-0 left-0 rounded-md bg-blue-600 dark:bg-blue-400" style={{ width: 100 * w + '%' }} />
                <span className="absolute inset-y-0 w-0.5 bg-amber-600 dark:bg-amber-300" style={{ left: `calc(${100 * softmax[i]}% - 1px)` }} />
              </span>
              <span className="text-right">
                {(100 * softmax[i]).toFixed(0)}% → {(100 * w).toFixed(0)}%
              </span>
            </div>
          ))}
          <p className="text-xs text-slate-600 dark:text-slate-300">
            {zh ? '竖线为 softmax 概率，横条为保留并归一后的权重。' : 'Tick: softmax probability. Bar: weight after selection and renormalization.'}
          </p>
        </div>
      </div>
      <p>
        {zh
          ? '图 1d 比较了无序肽 Hst5 与 TRF1 的 DNA 结合域，两者偏好的专家确实不同。作者还训练了不含专家模块的对照模型。'
          : 'Figure 1d compares the disordered peptide Hst5 with the DNA-binding domain of TRF1, and the two do recruit different experts. The authors also trained a control without the expert module.'}
      </p>
      <DataTable
        caption={zh ? '完整模型与去掉专家模块的对照，配对 t 检验' : 'Full model against the control without experts, paired t-tests'}
        head={zh ? ['数据', '直接输出', '重新加权后'] : ['Data', 'Raw output', 'After reweighting']}
        rows={[
          ['SAXS', zh ? 'P = 0.48，无显著差异' : 'P = 0.48, no clear difference', zh ? 'P < 0.0001，完整模型更好' : 'P < 0.0001, full model better'],
          [zh ? '化学位移' : 'Chemical shifts', zh ? 'P = 0.01，完整模型更好' : 'P = 0.01, full model better', zh ? 'P < 0.0001，完整模型更好' : 'P < 0.0001, full model better'],
        ]}
      />
      <p>
        {zh
          ? 'SAXS 的差别只在重新加权之后才出现。作者的解释是，对照模型生成的构象过于重复，平均值看似不差，却缺少可供数据挑选的状态。下一节演示这一点。'
          : 'For SAXS the difference appears only after reweighting. The authors’ explanation is that the control generates redundant conformations. Its averages look acceptable, but it lacks the states that the data would select. The next section shows how that happens.'}
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh ? '打分为本页虚构，只演示式 (5) 和 (6) 的计算。' : 'The scores are invented to illustrate Eqs. (5) and (6) and do not come from the trained router.'}
      </p>
    </>
  )
}

function Reweight({ zh }: { zh: boolean }) {
  const [extended, setExtended] = useState(20)
  const [target, setTarget] = useState(3)
  const { values, result, before, after, yTicks } = useMemo(() => {
    const values = syntheticEnsemble(extended)
    const result = reweight(values, target)
    const before = density(values, undefined, 1.4, 5, 36)
    const after = result ? density(values, result.weights, 1.4, 5, 36) : []
    const top = Math.max(...before.map(([, y]) => y), ...after.map(([, y]) => y))
    const yTicks = top <= 3 ? [0, 1, 2, 3] : top <= 6 ? [0, 2, 4, 6] : [0, 5, 10]
    return { values, result, before, after, yTicks }
  }, [extended, target])
  return (
    <>
      <p>
        {zh
          ? 'SAXS 和核磁测到的是大量分子的平均值。同一个平均值可以来自许多不同的构象组合，所以只比较平均值还不够。常用的办法是重新加权：保留模型生成的所有构象，尽量少改动权重，使加权平均与实验一致。若只有一个观测量，最小改动的解是'
          : 'SAXS and NMR measure averages over many molecules. Many different sets of conformations share the same average, so matching it is not enough. A common remedy is reweighting: keep every generated conformation and change the weights as little as possible until the average agrees with experiment. For a single observable the least change is'}
      </p>
      <MathFormula display tex={String.raw`w_i\propto e^{-\lambda R_{g,i}},\qquad \sum_i w_iR_{g,i}=R_g^{\text{exp}},\qquad N_{\text{eff}}=\frac{1}{\sum_i w_i^2}`} />
      <p>
        {zh
          ? '下面有 400 个虚构构象，分为紧凑和伸展两群。先固定实验值，再把伸展构象减到零，看重新加权还能不能成功。'
          : 'Below are 400 invented conformations in a compact and an extended group. Fix the experimental value, then reduce the extended group to zero and see whether reweighting still works.'}
      </p>
      <div className={labGrid}>
        <div className={panel}>
          <Slider label={zh ? '模型生成的伸展构象 (%)' : 'Extended conformations generated (%)'} value={extended} min={0} max={60} step={5} onChange={setExtended} />
          <Slider label={zh ? '实验平均 Rg (nm)' : 'Experimental mean Rg (nm)'} value={target} min={2.1} max={3.8} step={0.05} digits={2} onChange={setTarget} />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '模型平均 Rg' : 'Model mean Rg', mean(values).toFixed(2) + ' nm'],
                [zh ? '加权后平均' : 'Reweighted mean', result ? mean(values, result.weights).toFixed(2) + ' nm' : '—'],
                [zh ? '有效构象数' : 'Effective number', result ? result.effective.toFixed(0) + ' / 400' : '0 / 400'],
                [zh ? '有效比例' : 'Effective share', result ? (100 * result.fraction).toFixed(0) + '%' : '0%'],
              ]}
            />
          </div>
        </div>
        <div className="min-w-0 space-y-3">
          <Plot
            title={zh ? 'Rg 的概率密度 (nm⁻¹)' : 'Probability density of Rg (nm⁻¹)'}
            xLabel="Rg (nm)"
            xTicks={[1.4, 2, 2.6, 3.2, 3.8, 4.4, 5]}
            yTicks={yTicks}
            cursor={target}
            curves={[
              { name: zh ? '模型输出' : 'Model output', points: before, dash: '9 5' },
              { name: zh ? '重新加权后' : 'Reweighted', points: after },
            ]}
          />
          {!result && (
            <p className="rounded-2xl border border-amber-600/40 bg-amber-500/10 p-3 text-sm" role="status">
              {zh ? '无解。实验值超出了所有构象的范围，权重再怎么调也凑不出这个平均值。' : 'No solution. The experimental value lies outside every conformation, so no set of weights can reproduce it.'}
            </p>
          )}
        </div>
      </div>
      <p>
        {zh
          ? '重新加权只能挑选已有的构象，不能创造新构象。有效构象数越少，结论就越依赖少数几个样本。因此，一个覆盖面广、平均值略偏的系综，往往比平均值准确却单调的系综更有用。'
          : 'Reweighting can select conformations but cannot create them. The smaller the effective number, the more the result depends on a few samples. A broad ensemble with a slightly wrong average is therefore often more useful than a narrow one with the right average.'}
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '数据为虚构，不对应任何蛋白质。这里只约束一个平均值，也不考虑实验误差。论文使用 PeptoneBench 的重新加权流程，拟合整条 SAXS 曲线或全部化学位移。'
          : 'The data are invented and describe no real protein. Only one average is constrained and experimental error is ignored. The paper uses the PeptoneBench procedure with full SAXS profiles or all chemical shifts.'}
      </p>
    </>
  )
}

function Scorecard({ zh }: { zh: boolean }) {
  const [energy, setEnergy] = useState(4)
  const [samples, setSamples] = useState(1000)
  const { population, expected, seen } = rareState(energy, samples)
  const counts: [string, number, number][] = [
    [zh ? '局部去折叠：命中天然态' : 'Local unfolding, native state found', 16, 18],
    [zh ? '结构域运动：两态均命中' : 'Domain motion, both states found', 10, 16],
    [zh ? 'CASP16 系综目标' : 'CASP16 ensemble targets', 3, 8],
    [zh ? '含无序区复合物：多数天然接触' : 'Complexes, most native contacts', 48, 86],
    [zh ? '含无序区复合物：整体误差 < 5 Å' : 'Complexes, assembly within 5 Å', 7, 86],
  ]
  return (
    <>
      <p>
        {zh
          ? '论文报告的命中数来自规模差别很大的测试。下表为每个比例补上 95% Wilson 区间。样本越少，区间越宽。'
          : 'The hit counts in the paper come from tests of very different size. The table adds a 95% Wilson interval to each proportion. Fewer systems give a wider interval.'}
      </p>
      <DataTable
        caption={zh ? '命中数来自论文，区间由本页计算' : 'Counts from the paper, intervals computed here'}
        head={zh ? ['测试', '命中', '比例', '95% 区间'] : ['Test', 'Hits', 'Rate', '95% interval']}
        rows={counts.map(([name, k, n]) => {
          const w = wilson(k, n)
          return [name, `${k} / ${n}`, (100 * w.rate).toFixed(0) + '%', `${(100 * w.low).toFixed(0)}–${(100 * w.high).toFixed(0)}%`]
        })}
      />
      <p>
        {zh
          ? '最后两行要放在一起看。模型能在 86 个复合物中的 48 个里找回多数界面接触，但只有 7 个的整体排布准确。作者认为原因是动态复合物的训练数据太少，难以判断界面有多稳定。'
          : 'Read the last two rows together. The model recovers most interface contacts in 48 of 86 complexes, yet only 7 have the right overall arrangement. The authors attribute this to scarce data on dynamic complexes, which makes interface stability hard to estimate.'}
      </p>
      <p>
        {zh
          ? '样本量也影响单个蛋白质。论文评估自由能面时，只统计参考自由能低于 4 kcal/mol 的格点。这样的状态有多少机会被采到？'
          : 'Sample size also matters within one protein. When the paper scores free-energy surfaces, it counts grid cells below 4 kcal/mol. How likely is such a state to be sampled at all?'}
      </p>
      <MathFormula display tex={String.raw`p=e^{-\Delta G/k_{\mathrm B}T},\qquad P(\text{seen})=1-(1-p)^N`} />
      <div className={panel}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Slider label="ΔG (kcal/mol)" value={energy} min={0.5} max={6} step={0.1} digits={1} onChange={setEnergy} />
          <Slider label={zh ? '生成的构象数 N' : 'Conformations N'} value={samples} min={100} max={10000} step={100} onChange={setSamples} />
        </div>
        <div aria-live="polite">
          <Readings
            items={[
              [zh ? '占比（300 K）' : 'Population at 300 K', '1 / ' + (1 / population).toLocaleString('en-US', { maximumSignificantDigits: 3 })],
              [zh ? '预期出现次数' : 'Expected count', expected.toPrecision(3)],
              [zh ? '至少采到一次' : 'Seen at least once', (100 * seen).toFixed(1) + '%'],
              [zh ? '完全漏掉' : 'Missed entirely', (100 * (1 - seen)).toFixed(1) + '%'],
            ]}
          />
        </div>
      </div>
      <p>
        {zh
          ? '4 kcal/mol 约对应 820 个构象中的 1 个。论文每个体系生成 1,000 个，即使模型完全正确，也有约三成的机会看不到它。因此稀有状态没有出现，不等于模型认为它不存在。'
          : 'At 4 kcal/mol the state is about 1 in 820 conformations. With the 1,000 generated per system, even a perfect model would miss it about 30% of the time. A missing rare state does not mean that the model rules it out.'}
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '计算假设各构象独立，且 ΔG 相对占比为 1 的参考态。Wilson 区间把各体系视为独立随机样本，只反映样本量，不反映选题偏差。'
          : 'The calculation assumes independent conformations and measures ΔG from a reference of unit probability. The Wilson intervals treat systems as independent random draws. They reflect sample size and not selection bias.'}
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
            ? '没有时间信息。模型输出相互独立的平衡快照，不能给出转变路径或速率。作者建议用它找到亚稳态，再用分子动力学计算动力学。'
            : 'There is no time axis. The output is a set of independent equilibrium snapshots without pathways or rates. The authors suggest using it to find metastable states and molecular dynamics to study the kinetics.'}
        </li>
        <li>
          {zh
            ? '疏水和芳香残基较多的无序区误差更大，预测往往过于紧凑。'
            : 'Errors are larger for disordered regions rich in hydrophobic and aromatic residues, which come out too compact.'}
        </li>
        <li>
          {zh
            ? '并非每项都领先。快速折叠蛋白的柔性相关系数为 0.72，BioEmu 为 0.77，差异不显著（P = 0.16）。对形成明确结构的复合物，AlphaFold3 和 Protenix 更好；只有在 Fuzzy 子集上，IDPFold2 才超过两者。'
            : 'It does not lead everywhere. For fast-folding proteins its flexibility correlation is 0.72 against 0.77 for BioEmu, a difference that is not significant (P = 0.16). AlphaFold3 and Protenix are better on complexes with well-defined structures, and IDPFold2 exceeds both only on the Fuzzy subset.'}
        </li>
        <li>
          {zh
            ? '模型只生成 Cα 骨架，全原子结构要靠后续重建。'
            : 'The model generates Cα traces only. All-atom structures need a separate reconstruction step.'}
        </li>
        <li>
          {zh
            ? '参数量的口径不清楚。论文给出总数 3.3 亿、每个残基激活约 9,000 万。若五个可选专家大小相同，少用三个就省下 2.4 亿，每个约 8,000 万，两个加起来已超过 9,000 万。两个数字可能采用了不同的统计口径。'
            : 'The parameter counts are hard to reconcile. The paper gives 330 million in total and about 90 million active per residue. If the five routed experts were equal, skipping three would save 240 million, or 80 million each, and two of them would already exceed 90 million. The two figures may use different definitions.'}
        </li>
      </ul>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '利益披露：K. Lindorff-Larsen 持有 Peptone 的股票期权并接受其资助，而本文的主要测试集 PeptoneBench 与该公司同名。论文已作声明。'
          : 'Disclosure in the paper: K. Lindorff-Larsen holds stock options in Peptone and receives research funding from it. The main benchmark here, PeptoneBench, shares the company’s name.'}
      </p>
      <p>
        {zh ? '本页没有运行模型，也没有生成任何蛋白质构象。代码见 ' : 'This page does not run the model or generate protein conformations. The code is on '}
        <a className={linkStyle} href="https://github.com/Junjie-Zhu/IDPFold2" target="_blank" rel="noreferrer">
          GitHub
        </a>
        {zh ? '，数据与权重见 ' : ', with data and weights at '}
        <a className={linkStyle} href="https://doi.org/10.5281/zenodo.18239595" target="_blank" rel="noreferrer">
          Zenodo 18239595
        </a>
        {zh ? '。' : '.'}
      </p>
    </>
  )
}

export default function EnsemblePage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      related={[
        ['ligninpage-generative-ensembles', zh ? '木质素构象生成' : 'Generative lignin ensembles'],
        ['polarizable-multipoles', zh ? '可极化原子势' : 'Polarizable multipoles'],
      ]}
      content={{
        routing: <Routing zh={zh} />,
        reweight: <Reweight zh={zh} />,
        scorecard: <Scorecard zh={zh} />,
        limits: <Limits zh={zh} />,
      }}
    />
  )
}

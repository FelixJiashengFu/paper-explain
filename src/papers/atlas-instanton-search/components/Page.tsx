import { useState } from 'react'
import type { PaperPageProps } from '@/data/paperTypes'
import { MathFormula } from '@/components/MathFormula'
import { Study, DataTable, Readings, Slider, panel, labGrid, linkStyle } from '../../_shared/Study'
import { bibtex, meta, sections } from '../data/study'
import { abcd, visibleMicrobarns } from '../engine/abcd'

function Background({ zh }: { zh: boolean }) {
  const [b, setB] = useState(800)
  const [c, setC] = useState(300)
  const [d, setD] = useState(2000)
  const [delta, setDelta] = useState(10)
  const { prediction, background, excess, weight } = abcd(b, c, d, delta / 100)
  const cells: [string, number, number, number][] = [
    ['D', d, 42, 184],
    ['B', b, 218, 184],
    ['C', c, 42, 36],
    ['A', background, 218, 36],
  ]
  return (
    <>
      <p>
        {zh
          ? '若背景中 X 与 Y 独立，在 X 高、低两侧，Y 高与 Y 低的比值相同。因此从左列 C/D 乘以右下角 B 就能预测右上角 A。'
          : 'If X and Y are independent in the background, the ratio of high to low Y is the same in both X columns. Multiply C/D in the left column by B in the bottom right to predict A.'}
      </p>
      <MathFormula
        display
        tex="\frac{\widehat A_{ij}}{B_i}=\frac{C_j}{D}\quad\Rightarrow\quad\widehat A_{ij}=\frac{B_i C_j}{D}"
      />
      <p>
        {zh
          ? '下面用一个格子演示图 3。所有输入都是教学假设，模拟中没有瞬子。把实际背景设成预测值的 1 + δ 倍，用 δ 表示偏离独立性的程度。先把 δ 归零，再试试 10%。'
          : 'This single-bin version of Fig. 3 uses hypothetical counts with no instantons. The simulated background is 1 + δ times the prediction, where δ quantifies a departure from independence. Compare zero with 10%.'}
      </p>
      <div className={labGrid}>
        <div className={panel}>
          <Slider label="B" value={b} min={100} max={1200} step={50} onChange={setB} />
          <Slider label="C" value={c} min={100} max={1200} step={50} onChange={setC} />
          <Slider label="D" value={d} min={1000} max={5000} step={100} onChange={setD} />
          <Slider label="δ (%)" value={delta} min={-20} max={20} onChange={setDelta} />
          <button className={linkStyle} onClick={() => setDelta(0)}>
            {zh ? '令背景独立' : 'Restore independence'}
          </button>
        </div>
        <figure className={panel}>
          <svg
            viewBox="0 0 408 370"
            className="mx-auto w-full max-w-md"
            role="img"
            aria-label={
              zh
                ? '分类器 X、Y 的四格背景计数，圆面积正比于计数'
                : 'ABCD background counts by classifier. Disc area represents yield.'
            }
          >
            <path
              d="M30 22V334H402M24 30L30 22 36 30M394 328L402 334 394 340"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <text x="10" y="22" fill="currentColor">
              Y
            </text>
            <text x="390" y="360" fill="currentColor">
              X
            </text>
            {cells.map(([name, n, x, y]) => (
              <g
                key={name}
                transform={'translate(' + x + ',' + y + ')'}
                className={
                  name === 'A' ? 'text-amber-700 dark:text-amber-300' : 'text-blue-700 dark:text-blue-300'
                }
              >
                <rect width="170" height="142" rx="13" fill="currentColor" opacity=".06" />
                <circle cx="85" cy="54" r={Math.sqrt(n / 5000) * 47} fill="currentColor" opacity=".19" />
                {name === 'A' && (
                  <circle
                    cx="85"
                    cy="54"
                    r={Math.sqrt(prediction / 5000) * 47}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                  />
                )}
                <text x="12" y="24" fontWeight="700" fill="currentColor">
                  {name}
                </text>
                <text x="85" y="128" textAnchor="middle" fill="currentColor" fontWeight="600" fontSize="21">
                  {name === 'A' ? n.toFixed(1) : n}
                </text>
              </g>
            ))}
            <text x="130" y="360" textAnchor="middle" fill="currentColor">
              {zh ? '低 X' : 'Low X'}
            </text>
            <text x="301" y="360" textAnchor="middle" fill="currentColor">
              {zh ? '高 X' : 'High X'}
            </text>
          </svg>
          <figcaption className="text-xs">
            {zh
              ? '圆面积代表模拟背景数，虚线圈代表独立假设给出的预测。'
              : 'Disc area shows simulated background. The dashed circle shows the independence prediction.'}
          </figcaption>
        </figure>
      </div>
      <Readings
        items={[
          [zh ? '独立预测' : 'Predicted A', prediction.toFixed(1)],
          [zh ? '模拟背景' : 'Simulated A', background.toFixed(1)],
          [zh ? '表观超额' : 'Apparent excess', excess.toFixed(1)],
          [zh ? '修正权重 w' : 'Weight w', weight.toFixed(3)],
        ]}
      />
      <MathFormula display tex="w_{ij}=\frac{\widehat A^{\rm MC}_{ij}}{A^{\rm MC}_{ij}}=\frac{1}{1+\delta}" />
      <p>
        {zh
          ? 'δ 为正时，即使只有背景，A 也比预测多。这里用已知模拟真值计算权重，能把该模型的 A 拉回预测。真实数据的背景未知，ATLAS 以三种蒙特卡洛模型的平均预测定权，单个模型仍可能偏离。'
          : 'Positive δ creates an excess even for pure background. A weight computed from known simulated counts closes this model by construction. In data, the true background is unknown. ATLAS sets the weights using a mean over three Monte Carlo models, so individual models may still fail to close.'}
      </p>
    </>
  )
}

export default function Page(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      meta={meta}
      bibtex={bibtex}
      fullText="https://arxiv.org/pdf/2611.22092v2"
      sections={sections}
      related={[
        ['gwtc6-gravitational-waves', zh ? '引力波误报率' : 'Gravitational-wave false alarms'],
        ['millimeter-qubit-readout', zh ? '超导量子比特读出' : 'Superconducting qubit readout'],
      ]}
      content={{
        shape: (
          <>
            <p>
              {zh
                ? 'QCD 瞬子描述强相互作用场在拓扑不同的真空之间隧穿。它没有偏好的空间方向，所以研究者寻找静止系里粒子近似向四面八方飞出的碰撞。但一次普通质子碰撞里的多次部分子相互作用也能产生相似的图样。'
                : 'A QCD instanton describes tunneling between topologically distinct vacua of the strong field. With no preferred direction, its final particles might spread nearly isotropically in the rest frame. Multiple parton interactions in an ordinary proton collision can produce similar patterns.'}
            </p>
            <p>
              {zh
                ? '团队在 2015 年低堆积数据中选出径迹横动量标量和在 10 至 20 GeV 之间的事例。图 1 的五个输入为径迹数、横动量标量和、平均赝快度、成对赝快度差绝对值的平均和方位角差的标准差。网络给出两个分数 X、Y。'
                : 'The team took low-pileup data from 2015 and selected events with a scalar sum of track transverse momenta between 10 and 20 GeV. The five inputs in Fig. 1 are track count, that scalar sum, mean pseudorapidity, mean absolute pairwise pseudorapidity difference and the spread of pairwise azimuthal differences. The network outputs two scores, X and Y.'}
            </p>
            <MathFormula
              display
              tex="\mathcal L=\mathcal L_{\mathrm{BCE}}(X)+\mathcal L_{\mathrm{BCE}}(Y)+15\,\mathrm{DisCo}_{\mathrm{bkg}}(X,Y)"
            />
            <p>
              {zh
                ? '前两项鼓励两个分数都能识别信号。最后一项只惩罚背景样本里的距离相关性，使一个分数尽量不透露另一个分数。附录 A 报告两者 ROC 曲线下面积分别为 0.82、0.85。'
                : 'The two binary cross-entropies reward signal discrimination. The last term penalizes distance correlation only in background, so each score reveals less about the other. Appendix A reports ROC areas of 0.82 and 0.85.'}
            </p>
          </>
        ),
        lab: <Background zh={zh} />,
        fit: (
          <>
            <DataTable
              caption={
                zh
                  ? '正文第 5 页与附录 B · 二维分箱剖面似然拟合'
                  : 'Page 5 and Appendix B · Binned two-dimensional profile likelihood'
              }
              head={[
                zh ? '闭合修正依据' : 'Closure target',
                zh ? '信号强度 μ' : 'Signal strength μ',
                zh ? '观测显著性' : 'Observed significance',
              ]}
              rows={[
                [
                  zh ? 'Epos、Pythia 8、Sherpa 3 的均值' : 'Mean of Epos, Pythia 8 and Sherpa 3',
                  '2.3 ± 0.6',
                  '3.5σ',
                ],
                [zh ? '仅 Epos' : 'Epos only', '1.9 ± 0.8', '3.0σ'],
              ]}
            />
            <p>
              {zh
                ? '信号区有 32,789 个数据事例。拟合给出约 28,800 ± 1,100 个背景和 3,900 ± 1,100 个信号事例。两项均经舍入。将信号产额除以积分亮度，核对可见截面的数量级。'
                : 'There are 32,789 data events in the signal region. The fit gives approximately 28,800 ± 1,100 background and 3,900 ± 1,100 signal events. Both are rounded. Divide the fitted yield by the integrated luminosity to check the visible cross section.'}
            </p>
            <MathFormula
              display
              tex="\sigma_{\rm vis}=\frac{N_{\rm sig}}{\mathcal{L}_{\rm int}}\simeq\frac{3900}{1.6\,\mathrm{nb}^{-1}}\simeq 2.4\,\mu\mathrm b"
            />
            <p>
              {zh ? '用公布的舍入值计算为 ' : 'The rounded inputs give '}
              {visibleMicrobarns(3900, 1.6).toFixed(4)} μb
              {zh
                ? '，与论文的 2.4 ± 0.7 μb 一致。显著性来自包含系统不确定度的联合拟合，不能直接从总计数相减得到。'
                : ', consistent with the reported 2.4 ± 0.7 μb. The significance comes from a joint fit including systematics. Subtracting the totals cannot reproduce it.'}
            </p>
          </>
        ),
        limits: (
          <>
            <p>
              {zh
                ? '这是 LHC 首次直接搜索 QCD 瞬子。3.5σ 衡量在所用背景模型下超额有多反常。低能 QCD 背景建模是主要限制，还需要重味特征、质量谱等独立检验才能判断瞬子解释。图 2 的球形度 D 是拟合后的检查，未用来训练网络。'
                : 'This is the first direct QCD instanton search at the LHC. The 3.5σ excess quantifies tension with the chosen background model. Low-energy QCD modeling limits interpretation. Heavy-flavor signatures and the mass spectrum remain important independent tests. Sphericity D in Fig. 2 is a post-fit check outside the network inputs.'}
            </p>
            <p>
              {zh
                ? '按 11 月 17 日首发日期收录，数值核对 12 月 1 日 v2 预印本。实验台复算图 3 的单格关系，未重训网络或重做全拟合。'
                : 'Dated by the 17 November submission and checked against the 1 December v2 preprint. The lab implements one bin of Fig. 3 without retraining the network or repeating the full fit.'}{' '}
              <a
                className={linkStyle}
                href="https://home.cern/atlas-sees-possible-hint-of-instantons"
                target="_blank"
                rel="noreferrer"
              >
                {zh ? 'CERN 12 月 15 日专题' : 'CERN feature · 15 December'} ↗
              </a>
            </p>
          </>
        ),
      }}
    />
  )
}

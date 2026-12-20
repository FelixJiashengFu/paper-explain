import { useState } from 'react'
import type { PaperPageProps } from '@/data/paperTypes'
import { MathFormula } from '@/components/MathFormula'
import { DataTable, Options, Readings, Slider, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { meta, sections, fullText, bibtex, supplement } from '../data/study'
import { matchCarbon } from '../engine/carbon'

const reference = [14, 21, 60, 171]

function Matcher({ zh }: { zh: boolean }) {
  const [shift, setShift] = useState(4)
  const [mode, setMode] = useState('extra')
  const candidate = [14, 21, 60 + shift, 171]
  if (mode === 'extra') candidate.push(67)
  if (mode === 'missing') candidate.splice(1, 1)
  const result = matchCarbon(reference, candidate)
  const x = (ppm: number) => 493 - ppm * 2.45
  const title = zh
    ? '蓝色实线为首轮，橙色虚线为补配，红色点线为超限'
    : 'First pass in blue, greedy in dashed orange, out of range in dotted red'
  return (
    <>
      <div className={labGrid}>
        <div className={panel}>
          <Options
            label={zh ? '预测峰表' : 'Predicted peak list'}
            choices={[
              ['same', zh ? '等峰数' : 'Equal count'],
              ['extra', zh ? '多一峰 67' : 'Add 67'],
              ['missing', zh ? '缺一峰 21' : 'Omit 21'],
            ]}
            value={mode}
            onChange={setMode}
          />
          <Slider
            label={zh ? '60 ppm 峰的偏移 / ppm' : 'Offset from 60 ppm'}
            min={-30}
            max={30}
            value={shift}
            onChange={setShift}
          />
          <p className="text-sm">
            {zh
              ? '选“等峰数”并把偏移从 20 推到 21 ppm。距离只变了 1 ppm，为什么结构项也突然降低？'
              : 'Choose equal counts and move the offset from 20 to 21 ppm. Why does the structural term drop as well?'}
          </p>
        </div>
        <figure className={panel}>
          <svg viewBox="0 0 530 243" className="w-full" role="img" aria-label={title}>
            {result.pairs.map((p) => (
              <line
                key={p.a + '-' + p.b}
                x1={x(reference[p.a])}
                y1={72}
                x2={x(candidate[p.b])}
                y2={140}
                className={
                  !p.valid
                    ? 'text-rose-600 dark:text-rose-300'
                    : p.greedy
                      ? 'text-amber-600 dark:text-amber-300'
                      : 'text-blue-600 dark:text-blue-300'
                }
                stroke="currentColor"
                strokeWidth="2.5"
                strokeDasharray={!p.valid ? '2 4' : p.greedy ? '7 4' : undefined}
              />
            ))}
            {[reference, candidate].map((list, i) => (
              <g key={i} fill="currentColor">
                <text x="16" y={i ? 201 : 21} fontSize="17">
                  {i ? (zh ? '候选' : 'Candidate') : zh ? '参照' : 'Reference'}
                </text>
                <line
                  x1="16"
                  x2="507"
                  y1={i ? 140 : 72}
                  y2={i ? 140 : 72}
                  stroke="currentColor"
                  opacity=".4"
                />
                {list.map((ppm, j) => (
                  <line
                    key={j}
                    x1={x(ppm)}
                    x2={x(ppm)}
                    y1={i ? 140 : 72}
                    y2={i ? 168 : 44}
                    stroke="currentColor"
                    strokeWidth="3"
                  />
                ))}
              </g>
            ))}
            {[180, 140, 100, 60, 20].map((ppm) => (
              <text key={ppm} x={x(ppm)} y={230} textAnchor="middle" fontSize="16" className="fill-current">
                {ppm}
              </text>
            ))}
            <text x="507" y="230" textAnchor="end" fontSize="15" fill="currentColor">
              ppm
            </text>
            <text x="507" y="201" fontSize="17" textAnchor="end" fill="currentColor">
              δ = {60 + shift} ppm
            </text>
          </svg>
          <figcaption className="text-xs">{title}</figcaption>
        </figure>
      </div>
      <Readings
        items={[
          [zh ? '首轮有效配对' : 'Valid in pass I', String(result.validFirst)],
          [zh ? '峰相似度均值' : 'Mean peak credit', result.mean.toFixed(4)],
          [zh ? '结构项' : 'Structural term', result.penalty.toFixed(4)],
          [zh ? '总相似度 S' : 'Similarity S', result.score.toFixed(4)],
        ]}
      />
      <DataTable
        caption={
          zh
            ? '教学峰表 · 两谱均为合成示例，横轴向右递减'
            : 'Illustrative peak lists · synthetic spectra, decreasing ppm to the right'
        }
        head={[
          zh ? '参照 δ' : 'Reference δ',
          zh ? '候选 δ' : 'Candidate δ',
          '|Δδ| / ppm',
          zh ? '轮次' : 'Pass',
          zh ? '计分' : 'Credit',
        ]}
        rows={result.pairs.map((p) => [
          reference[p.a],
          candidate[p.b],
          p.distance,
          (p.greedy ? 'II' : 'I') + (p.valid ? '' : zh ? ' 超限' : ' invalid'),
          p.credit.toFixed(4),
        ])}
      />
    </>
  )
}

export default function NmrPeakPage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      related={[
        [
          'polarizable-multipoles',
          zh ? '从电场响应到振动光谱' : 'Electrical response and vibrational spectra',
        ],
        ['rax-dt-docking', zh ? '分子对接中的候选搜索' : 'Candidate search in docking'],
      ]}
      content={{
        loop: (
          <>
            <p>
              {zh
                ? '一份实验峰表可能只列出碳的化学位移，没有标出每个峰属于哪个碳。NMRPeak 直接学习峰表。化学位移密集的区域划分得更细，稀疏区域划分得更粗，让相近的信号保留差别，同时控制词表大小。'
                : 'A peak list may give chemical shifts without identifying the carbon behind each peak. NMRPeak tokenizes the list directly. Narrow bins in dense regions preserve nearby signals, while wider bins in sparse regions limit vocabulary size.'}
            </p>
            <DataTable
              caption={
                zh
                  ? '图 1 与图 4 · 一组候选如何产生和复核'
                  : 'Figs. 1 and 4 · proposing and checking candidates'
              }
              head={[
                zh ? '模块' : 'Module',
                zh ? '输入与输出' : 'Input and output',
                zh ? '需要留意' : 'What to watch',
              ]}
              rows={
                zh
                  ? [
                      ['R · 检索', '谱 → 库内候选', '相似结构越多，单靠嵌入向量越难区分。'],
                      ['G · 生成', '谱 → SMILES 候选', '可提出库外结构，正确答案仍可能不在候选中。'],
                      ['P · 预测', '候选 → 预测谱', '预测谱和查询谱的峰匹配为重排提供一项证据。'],
                    ]
                  : [
                      [
                        'R · Retrieval',
                        'Spectrum → database hits',
                        'Similar neighbors complicate embedding-only ranking.',
                      ],
                      [
                        'G · Generation',
                        'Spectrum → candidate SMILES',
                        'Can go beyond the library but may miss the correct structure.',
                      ],
                      [
                        'P · Prediction',
                        'Candidate → predicted spectrum',
                        'Peak agreement with the query contributes to reranking.',
                      ],
                    ]
              }
            />
            <p>
              {zh
                ? '图 4c 中，组合方法在大型库上检索的 Top-1 超过 95%。这个问题假定库里有目标。换成直接生成结构，得分的分母和候选空间都要重新看。'
                : 'In Fig. 4c, combined top-1 retrieval exceeds 95% in a large library that contains the target. Generating structures changes the candidate space and the evaluation task.'}
            </p>
          </>
        ),
        matching: (
          <>
            <p>
              {zh
                ? '按式 (1)–(3)、(5)–(6)，先让较短峰表的每个峰独占另一表的一个峰，让总成本最低。作者用匈牙利算法。下面的小例子穷举配对，优化同一目标。多出的峰在第二轮各找最近邻，允许重复使用。'
                : 'In Eqs. (1)–(3), (5) and (6), each peak in the shorter list first gets a distinct partner at minimum total cost. The paper uses the Hungarian algorithm. This small example enumerates assignments for the same objective. Extra peaks then reuse their nearest neighbors.'}
            </p>
            <MathFormula
              display
              tex={String.raw`d=|\delta_i-\delta_j|,\quad C_{ij}=1-e^{-d/5},\quad d\text{ in ppm}`}
            />
            <p>
              {zh
                ? '按式 (8)–(12)，超过 20 ppm 的配对得零分，其余按指数相似度计分，第二轮再打八折。设长表有 N 个峰，短表有 n 个，首轮有效配对数为 v。平均峰分和结构项按 8∶2 加权。'
                : 'In Eqs. (8)–(12), distances above 20 ppm earn zero. Other pairs earn exponential similarity, discounted by 20% for pass II. Let N and n be the longer and shorter counts and v the valid pass-I count. The structural term contributes one fifth of the score.'}
            </p>
            <MathFormula display tex={String.raw`S=0.8\,\bar{s}+0.2\,\frac{N}{N+(N-n)+(N-v)}`} />
            <Matcher zh={zh} />
            <p>
              {zh
                ? '越过阈值会同时降低峰分和 v。即便额外的峰完全重合，它也只贡献 0.8 分，且不能增加 v。这里仅计算碳谱相似度，未运行模型或完整的综合重排。'
                : 'Crossing the threshold lowers both peak credit and v. Even an exact extra peak earns only 0.8 and cannot increase v. This exercise computes carbon similarity only. It runs neither the neural model nor combined reranking.'}
            </p>
          </>
        ),
        benchmark: (
          <>
            <DataTable
              caption={
                zh
                  ? '图 6b、补充表 19 · 输入 ¹³C + ¹H + 分子式，首位命中要求立体化学一致'
                  : 'Fig. 6b and Supplementary Table 19 · stereochemistry-aware top-1 with ¹³C + ¹H + formula'
              }
              head={[
                zh ? '测试集' : 'Test set',
                zh ? '对照' : 'Comparator',
                'NMRPeak-G-Raw',
                'Rerank-Combine',
                zh ? '重排增益' : 'Reranking gain',
              ]}
              rows={[
                ['NMRexp', 'MST 60.93%', '71.29%', '75.22%', zh ? '3.93 个百分点' : '3.93 pp'],
                ['Test500', 'SpecXMaster 68.60%', '67.60%', '72.00%', zh ? '4.40 个百分点' : '4.40 pp'],
              ]}
            />
            <p>
              {zh
                ? 'Test500 从同一 NMRexp 测试划分中抽出。重排前后分别有 338 和 360 个首位命中，净增 22 个。这个差值不能告诉我们，有多少原本正确的答案在重排时跌出了第一位。'
                : 'Test500 comes from the same NMRexp test split. Reranking moves the count from 338 to 360 correct first choices, a net gain of 22. These totals cannot tell us how often a previously correct first choice was displaced.'}
            </p>
          </>
        ),
        limits: (
          <>
            <p>
              {zh
                ? '训练数据以 CDCl₃ 为主，模型没有显式编码溶剂、磁场强度、温度或 pH。混合物可能产生多个分子的峰，超出了单分子评测的范围。相似度也不能证明立体构型唯一。'
                : 'CDCl₃ dominates the training set. The system does not explicitly encode solvent, field strength, temperature or pH. Mixtures may contain peaks from multiple compounds, outside this single-molecule evaluation. Spectral similarity alone cannot establish unique stereochemistry.'}
            </p>
            <p className="text-sm">
              {zh
                ? '这篇 12 月发表的实验核磁研究在 2026 年 12 月 19 日的期刊页面上已有 1,750 次访问。访问量只反映关注度。此处按在线先行版解读，未重新训练模型。'
                : 'The journal page displayed 1,750 accesses on 19 December 2026, a measure of attention only. This walkthrough uses the in-press article and does not retrain the models.'}
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <a className={linkStyle} href={supplement}>
                {zh ? '补充材料 · 表 19' : 'Supplement · Table 19'}
              </a>
              <a className={linkStyle} href="https://www.nature.com/articles/s41467-026-79806-w/metrics">
                {zh ? '期刊关注数据' : 'Journal metrics'}
              </a>
              <a className={linkStyle} href="https://github.com/Colin-Jay/NMRPeak">
                {zh ? '作者代码' : 'Author code'}
              </a>
            </div>
          </>
        ),
      }}
    />
  )
}

import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { DataTable, Options, Readings, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { meta, sections, fullText, bibtex, community } from '../data/study'
import { compare, models, suites, type Filter, type Weight } from '../engine/comparison'

const signed = (v: number) => (v > 0 ? '+' : '') + v.toFixed(1)
const usd = (v: number) => '$' + v.toFixed(2)

function CostAudit({ zh }: { zh: boolean }) {
  const [filter, select] = useState<Filter>('all')
  const [weight, setWeight] = useState<Weight>('macro')
  const result = compare(filter, weight)
  const { rows, baseCost, newCost, points, minutes, reduction, perRow } = result
  const title = zh ? '平均每任务费用（美元）' : 'Mean cost per task (USD)'
  return (
    <>
      <div className={labGrid}>
        <div className={panel}>
          <Options<Filter>
            label={zh ? '比较范围' : 'Subset'}
            choices={[
              ['all', zh ? '全部' : 'All'],
              ['Astra', 'Astra'],
              ['Opus', 'Opus'],
              ['Carbon', 'Carbon'],
              ['TB4', 'TB4'],
              ['Science', 'Science'],
              ['ALE', 'ALE'],
              ['OSWorld', 'OSWorld'],
              ['Automation', 'Automation'],
            ]}
            value={filter}
            onChange={select}
          />
          <Options<Weight>
            label={zh ? '每行的权重' : 'Row weight'}
            choices={[
              ['macro', zh ? '每行等权' : 'Equal'],
              ['micro', zh ? '按任务数' : 'Task count'],
            ]}
            value={weight}
            onChange={setWeight}
          />
        </div>
        <figure className={panel}>
          <figcaption className="text-sm font-semibold">{title}</figcaption>
          <svg role="img" aria-label={title} viewBox="0 0 460 118" className="w-full">
            {[baseCost, newCost].map((cost, i) => (
              <g key={i} transform={'translate(0 ' + i * 60 + ')'}>
                <text x="2" y="18" fontSize="17" fill="currentColor">
                  {i ? 'Freehand' : zh ? '原厂框架' : 'First-party'}
                </text>
                <rect x="2" y="28" width="452" height="20" fill="currentColor" opacity=".08" rx="5" />
                <rect
                  x="2"
                  y="28"
                  width={(452 * cost) / baseCost}
                  height="20"
                  fill="currentColor"
                  rx="5"
                  className={i ? 'text-blue-700 dark:text-blue-300' : 'text-slate-500 dark:text-slate-400'}
                />
                <text x="454" y="18" textAnchor="end" fontSize="17" fill="currentColor">
                  {usd(cost)}
                </text>
              </g>
            ))}
          </svg>
          <p className="text-xs">
            {zh
              ? '每次都以选中范围的原厂费用为 100%。'
              : 'Each chart normalizes first-party spend in the selected subset to 100%.'}
          </p>
        </figure>
      </div>
      <Readings
        items={[
          [zh ? '模型与基准配对数' : 'Pairs', String(rows.length)],
          [zh ? '得分差' : 'Score change', signed(points) + ' pp'],
          [zh ? '均价降幅' : 'Mean cost reduction', reduction.toFixed(1) + '%'],
          [zh ? '归一化时间差' : 'Normalized time change', signed(minutes) + ' min'],
        ]}
      />
      <p aria-live="polite">
        {zh
          ? '先算各行费用降幅再取加权平均，得到 ' +
            perRow.toFixed(1) +
            '%。上面的 ' +
            reduction.toFixed(1) +
            '% 先汇总费用再算比例，因此原价高的任务影响更大。'
          : 'Averaging the individual percentage savings gives ' +
            perRow.toFixed(1) +
            '%. The ' +
            reduction.toFixed(1) +
            '% above aggregates costs first, giving expensive tasks more influence.'}
      </p>
      <DataTable
        caption={zh ? '表 2 节选 · 各组依次为原厂框架 → Freehand' : 'Table 2 subset · first-party → Freehand'}
        head={
          zh
            ? ['基准', '任务数', '模型 / 原厂', '得分 (%)', '每任务费用', '时间 (min)']
            : ['Benchmark', 'Tasks', 'Model / harness', 'Score (%)', 'Cost per task', 'Time (min)']
        }
        rows={rows.map((r) => [
          ...suites[r.suite],
          models[r.model].join(' / '),
          ...[0, 1, 2].map((i) => (
            <span className="whitespace-nowrap">
              {[r.baseline[i], r.freehand[i]].map((v) => (i === 1 ? usd(v) : v.toFixed(1))).join(' → ')}
            </span>
          )),
        ])}
      />
      <p>
        {zh
          ? '试选 Science。Astra 的成本下降了，但归一化时间从 35.3 分钟增加到 58.8 分钟。模型少花了推理费用，任务仍可能更晚完成。'
          : 'Select Science. Astra costs less, yet normalized runtime rises from 35.3 to 58.8 minutes. A smaller model bill can still mean a longer wait.'}
      </p>
    </>
  )
}

export default function FreehandPage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      content={{
        design: (
          <>
            <p>
              {zh
                ? '同一个模型，换了外面的执行程序，成绩还能变多少？这个程序叫 harness，负责把任务、工具输出和历史记录交给模型。它可以预先决定何时压缩上下文，也可以让模型看到剩余资源，自己选择删掉哪些记录。'
                : 'How much can the same model change when we replace the program around it? This program, the harness, presents the task, tool outputs and history. It can compress context at a fixed threshold or show a resource meter and let the model decide what to keep.'}
            </p>
            <p>
              {zh
                ? 'Freehand 保留简短说明、一个命令行接口、可编辑的对话记录和每轮用量反馈。作者在隔离容器中固定任务与评分器，再为同一模型更换框架。比如表 7 的 Astra 在 ALE 上关闭记忆自管后，得分从 67.5 变为 67.7，但平均输入从 59 万增至 92 万词元。这项消融更支持节省输入的解释。'
                : 'Freehand supplies short instructions, one shell interface, editable history and a per-turn meter. The authors swap harnesses in isolated containers, holding the model, tasks and verifier fixed. In Table 7, disabling self-management for Astra on ALE moves the score from 67.5 to 67.7 while mean input grows from 0.59M to 0.92M tokens. The clearer effect here is on input volume.'}
            </p>
            <MathFormula
              display
              tex="\Delta s = \frac{\sum_i w_i(s_{F,i}-s_{B,i})}{\sum_i w_i},\quad R = 1-\frac{\sum_i w_i c_{F,i}}{\sum_i w_i c_{B,i}}"
            />
            <p>
              {zh
                ? '每行 i 固定一个模型和基准。F 和 B 分别代表 Freehand 与原厂框架。得分 s 用百分数表示，两者相减得到百分点。费用 c 是论文按统一价格计算的每任务均价。令权重 w 为 1 或该行任务数，即可比较两种汇总口径。'
                : 'Row i fixes a model and benchmark. F denotes Freehand and B the first-party harness. Subtract scores s in percent to get percentage points. Cost c uses the paper’s common price schedule per task. Set w to one or to the task count to change the population represented.'}
            </p>
          </>
        ),
        audit: <CostAudit zh={zh} />,
        reversal: (
          <>
            <DataTable
              caption={
                zh
                  ? '表 8 · Terminal-Bench 4，63 题，5 轮，平均得分 (%)'
                  : 'Table 8 · Terminal-Bench 4, 63 tasks, five rounds, mean score (%)'
              }
              head={
                zh
                  ? ['模型', '原厂框架', '原厂得分', 'Freehand', '差值 (pp)']
                  : ['Model', 'First-party', 'Baseline', 'Freehand', 'Gain (pp)']
              }
              rows={[
                ['GPT-6 Sol', 'Codex', '34.9', '29.2', '−5.7'],
                ['Claude Sonnet 5.5', 'Claude Code', '41.6', '34.9', '−6.7'],
                ['DeepSeek V4.1 Flash', 'DeepSeek Harness', '28.9', '23.8', '−5.1'],
              ]}
            />
            <p>
              {zh
                ? '同一系列里，换模型后框架效果改变多少？先算两种模型各自的框架分差，再相减。表 14 的 Claude 系列从 Sonnet 的 −6.7 到 Opus 的 +7.0，方向反转。'
                : 'Does the effect of a harness change across tiers of the same family? Subtract the two within-model gains. In Table 14 the Claude family flips sign between Sonnet and Opus.'}
            </p>
            <MathFormula
              display
              tex="\Delta_{\mathrm{Opus}}-\Delta_{\mathrm{Sonnet}}=7.0-(-6.7)=13.7\ \mathrm{pp}"
            />
            <p>
              {zh
                ? 'Claude 系列差中差的 95% 置信区间为 [4.1, 23.5]，GPT-6 系列为 [−1.6, 18.1]。后者包含零，不能据此认定每个系列的反转都同样可靠。'
                : 'The reported 95% interval for this difference-in-differences is [4.1, 23.5] for Claude and [−1.6, 18.1] for GPT-6. The latter includes zero. Evidence for a reversal varies by family.'}
            </p>
          </>
        ),
        limits: (
          <>
            <p>
              {zh
                ? '表 10 报告 11 组等权得分差为 +5.1 个百分点，95% 置信区间 [3.3, 7.0]。平均归一化用时差为 −1.2 分钟，p = 0.380。这组比较无法确认速度优势。上面的筛选器只复算表 2 的舍入值，没有重跑任务或统计检验，也不能用于估算今天的实际账单。'
                : 'Table 10 reports a macro gain of 5.1 points across 11 settings, with a 95% interval of [3.3, 7.0]. The mean normalized time difference is −1.2 minutes with p = 0.380, leaving the speed advantage uncertain in this comparison. Filters recompute rounded Table 2 values. They do not rerun tasks or statistical tests or estimate current bills.'}
            </p>
            <p>
              {zh
                ? '预印本 v2，重点核对第 3–5 节与表 2、7、8、10、14。社区关注依据为 '
                : 'Preprint v2. Sources include §§3–5 and Tables 2, 7, 8, 10 and 14. Community signal from '}
              <a className={linkStyle} href={community} target="_blank" rel="noreferrer">
                Hugging Face · #2 Paper of the day ↗
              </a>
            </p>
          </>
        ),
      }}
      related={[
        ['model-specializer-agentic-finetuning', 'Model Specializer'],
        ['recurloop-transformer', 'Recurloop Transformer'],
      ]}
    />
  )
}

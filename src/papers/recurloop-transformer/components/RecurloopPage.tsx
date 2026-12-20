import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { DataTable, Options, Readings, Slider, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { meta, sections, fullText, bibtex, community } from '../data/study'
import { chooseMode, previousState, scales, type Scale } from '../engine/decode'

function Diagonal({ zh }: { zh: boolean }) {
  const [count, setCount] = useState('3')
  const [position, setPosition] = useState(4)
  const tokens = [1, 2, 3, 4, 5, 6]
  const passes = [1, 2, 3].slice(0, Number(count))
  const title = zh ? '全前缀解码中的跨词元反馈' : 'Cross-token feedback in full-prefix decoding'
  const x = (t: number) => 16 + 76 * t
  const y = (k: number) => 60 * k - 28
  return (
    <>
      <div className={labGrid}>
        <div className={panel}>
          <Options
            label={zh ? '全前缀遍数 K' : 'Full-prefix passes K'}
            choices={[
              ['2', '2'],
              ['3', '3'],
            ]}
            value={count}
            onChange={setCount}
          />
          <Slider
            label={zh ? '当前词元位置 t' : 'Current position t'}
            value={position}
            min={1}
            max={6}
            onChange={setPosition}
          />
        </div>
        <figure className={panel}>
          <svg viewBox="0 0 514 210" role="img" aria-label={title} className="w-full">
            <rect
              x={x(position) - 28}
              y="5"
              width="56"
              height="175"
              rx="13"
              className="text-blue-600 dark:text-blue-300"
              fill="currentColor"
              opacity=".16"
            />
            {tokens.map((t) => (
              <text key={t} x={x(t)} y="201" textAnchor="middle" fontSize="17" fill="currentColor">
                t={t}
              </text>
            ))}
            {passes.map((k) => (
              <g key={k}>
                <text x="3" y={y(k) + 5} fontSize="17" fill="currentColor">
                  k={k}
                </text>
                {tokens.map((t) => {
                  const prev = previousState(t, k)
                  const active = t === position
                  return (
                    <g key={t} opacity={t > position ? 0.15 : 1}>
                      {prev && (
                        <line
                          x1={x(prev.token)}
                          y1={y(prev.pass)}
                          x2={x(t)}
                          y2={y(k)}
                          stroke="currentColor"
                          strokeWidth={active ? 4 : 2}
                          className={active ? 'text-amber-700 dark:text-amber-300' : 'text-slate-400'}
                        />
                      )}
                      <circle
                        cx={x(t)}
                        cy={y(k)}
                        r="12"
                        fill="currentColor"
                        className={
                          active ? 'text-blue-700 dark:text-blue-300' : 'text-slate-500 dark:text-slate-400'
                        }
                      />
                    </g>
                  )
                })}
              </g>
            ))}
          </svg>
          <figcaption className="text-xs leading-5">
            {zh
              ? '从左上读向右下。蓝色列可并行计算，只画反馈路径，省略自注意力。'
              : 'Read down and to the right. The blue column runs in parallel. Only feedback edges are shown, omitting self-attention.'}
          </figcaption>
        </figure>
      </div>
      <p aria-live="polite">
        {position === 1
          ? zh
            ? '文档开头的所有遍都接收零反馈。'
            : 'At the start of a document every pass receives zero feedback.'
          : zh
            ? '位置 ' +
              position +
              ' 的第 1 遍接收零反馈。后续各遍只读取位置 ' +
              (position - 1) +
              ' 已完成的状态，所以这一列的 ' +
              count +
              ' 遍可以一起算。'
            : 'Position ' +
              position +
              ' starts with zero feedback on pass 1. Later passes read completed states at position ' +
              (position - 1) +
              ', allowing all ' +
              count +
              ' passes in the column to run together.'}
      </p>
    </>
  )
}

function Budget({ zh }: { zh: boolean }) {
  const [scale, setScale] = useState<Scale>('1.3B')
  const [limit, setLimit] = useState('2')
  const [maxDelay, setDelay] = useState(250)
  const { rows, best } = chooseMode(scale, Number(limit), maxDelay)
  return (
    <>
      <p>
        {zh
          ? '如果等首个词元最多能等 250 毫秒，KV 缓存最多能放两份，哪种解码方式的四任务均分最高？试着把缓存减半，再把首词上限调高到 330 毫秒。'
          : 'With 250 ms to the first token and room for two KV caches, which mode has the highest four-task mean? Halve the cache budget, then raise the time limit to 330 ms.'}
      </p>
      <div className={panel}>
        <Options<Scale>
          label={zh ? '模型参数量' : 'Parameters'}
          choices={scales.map((s) => [s, s])}
          value={scale}
          onChange={setScale}
        />
        <Options
          label={zh ? 'KV 缓存上限' : 'KV budget'}
          choices={[
            ['1', '1×'],
            ['2', '2×'],
            ['3', '3×'],
          ]}
          value={limit}
          onChange={setLimit}
        />
        <Slider
          label={zh ? '首词时间上限 (ms)' : 'Time to first token limit (ms)'}
          value={maxDelay}
          min={20}
          max={350}
          step={5}
          onChange={setDelay}
        />
      </div>
      <div aria-live="polite">
        {best ? (
          <Readings
            items={[
              [zh ? '约束内最高分' : 'Best feasible', best.name],
              [zh ? '四任务均分' : 'Four-task mean', best.score.toFixed(2) + '%'],
              [zh ? '相对单遍分差' : 'Gain over Standard', '+' + best.gain.toFixed(2) + ' pp'],
              [zh ? '保留的吞吐量' : 'Rate retained', best.retained.toFixed(1) + '%'],
            ]}
          />
        ) : (
          <p>
            {zh ? '没有方案满足约束。最低首词时间为 ' : 'No feasible mode. Minimum first-token latency is '}
            {rows[0].ttft} ms.
          </p>
        )}
      </div>
      <DataTable
        caption={
          zh
            ? '表 5 与附表 F.1 · 选中规模的实测结果'
            : 'Table 5 and Appendix F.1 · reported measurements for this scale'
        }
        head={
          zh
            ? ['方式', 'KV', '首词 (ms)', '词元/秒', '均分 (%)', '满足约束']
            : ['Mode', 'KV', 'TTFT (ms)', 'tok/s', 'Mean (%)', 'Feasible']
        }
        rows={rows.map((r) => [
          r.name,
          r.cache + '×',
          r.ttft.toFixed(1),
          r.rate.toFixed(1),
          r.score.toFixed(2),
          r.eligible ? (zh ? '是' : 'Yes') : zh ? '否' : 'No',
        ])}
        active={rows.indexOf(best)}
      />
      <p>
        {zh
          ? '均分给 GSM8K、MATH-500、HumanEval+、MBPP+ 各四分之一权重。延迟与速度来自单张 H100、BF16、批量 1、核心循环 8 次、生成 128 个词元的计时。筛选器比较原表中的实测方式，时间上限只约束首词。'
          : 'The mean gives equal weight to GSM8K, MATH-500, HumanEval+ and MBPP+. Timing used one H100, BF16, batch size 1, eight Core iterations and 128 generated tokens. The selector compares measured modes with a constraint on the first token alone.'}
      </p>
    </>
  )
}

export default function RecurloopPage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      content={{
        streams: (
          <>
            <p>
              {zh
                ? '阅读一句话需要同时知道当前位置写的是什么、前文已经发生了什么。纵向循环将一组核心层重复应用 T 次。横向循环再把前一个词元的输出送到下一位置。直接把历史加到唯一的输入流里，当前词元信号可能会被覆盖。'
                : 'Reading a sentence requires the identity of the current token and a record of what came before. A depth loop applies the same Core layers T times. A token loop feeds an output to the next position. Directly adding history to the only input stream can obscure the current token.'}
            </p>
            <MathFormula
              display
              tex="b_t=[e_t,\;e_t+0.3a_t],\qquad a_t=s(e_t)\,\mathrm{RMSNorm}((U h_{t-1})\odot g_t)"
            />
            <p>
              {zh
                ? '式 (2) 中，第一路保留原始嵌入 e，第二路用当前词元生成的门 g 选择前一状态的分量，再把反馈的均方根尺度调到嵌入的量级。系数 0.3 控制注入强度。两路在注意力和前馈子层附近交换信息。'
                : 'In Eq. 2 one stream preserves embedding e. The other gates the previous state with g derived from the current token, rescales the feedback to the embedding’s RMS scale and injects it with coefficient 0.3. The two streams exchange information around attention and feedforward sublayers.'}
            </p>
          </>
        ),
        feedback: (
          <>
            <MathFormula
              display
              tex="h_t^{[k]}=F_{\theta,T}(E_{\le t}, Z_{\le t}^{[k]})_t,\quad Z_t^{[k]}=\begin{cases}0 & k=1\ \text{or}\ t=1\\ h_{t-1}^{[k-1]} & \text{otherwise}\end{cases}"
            />
            <p>
              {zh
                ? '把式 (4) 写成推理时的形式，省去训练噪声，并以文档首词为 t = 1。T 表示每一遍中核心层循环的次数，K 表示反馈遍数。Cached (2) 只在处理提示词时走两遍，之后每个新词元只走一遍。Full prefix (2) 给每一遍都保留键值缓存，生成时仍跑两遍。'
                : 'Here Eq. 4 is written for inference, dropping training noise and indexing each document from 1. T counts Core iterations inside one pass. K counts feedback passes. Cached (2) processes the prompt twice, then runs one pass per new token. Full prefix (2) keeps a key–value cache for each pass and runs both throughout generation.'}
            </p>
            <Diagonal zh={zh} />
          </>
        ),
        budget: <Budget zh={zh} />,
        limits: (
          <>
            <p>
              {zh
                ? '表 1 中，固定训练计算量后，1.3B 的 Recurloop 与纯纵向循环模型的验证交叉熵都约为 1.30，GSM8K 得分却分别为 73.24% 和 59.67%。与此同时，表 4 的单卡训练吞吐量分别只有 8.2 和 24.0 千词元每秒。每个词元更耗时，仍可能用更少的训练词元达到某个目标。'
                : 'With training FLOPs matched in Table 1, both 1.3B Recurloop and the depth-only Looped model round to 1.30 validation cross-entropy, yet reach 73.24% and 59.67% on GSM8K. Their single-GPU training rates in Table 4 are 8.2 and 24.0 thousand tokens per second. Slower processing per token can coexist with fewer tokens needed to reach a target.'}
            </p>
            <p>
              {zh
                ? '本页依据预印本 v1 第 4–5 节与附录 F。图中只推演依赖关系，没有训练模型或复测 GPU。KV 倍数针对缓存，整机显存还有权重等开销。社区记录见 '
                : 'Based on preprint v1, §§4–5 and Appendix F. The diagram traces dependencies without training models or rerunning GPU benchmarks. KV multiples apply to caches alone, excluding weights and other memory. See '}
              <a className={linkStyle} href={community} rel="noreferrer" target="_blank">
                Hugging Face · #1 Paper of the day ↗
              </a>
            </p>
          </>
        ),
      }}
      related={[
        ['freehand-agent-harness', 'Freehand'],
        ['model-specializer-agentic-finetuning', 'Model Specializer'],
      ]}
    />
  )
}

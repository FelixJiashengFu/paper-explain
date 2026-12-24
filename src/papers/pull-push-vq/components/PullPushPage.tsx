import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { DataTable, Options, Readings, Slider, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { alignment, joint, reconstruction, temperatures } from '../data/results'
import { bibtex, fullText, meta, sections } from '../data/study'
import { pullPush, reduction, type CodeUpdate } from '../engine/ppvq'

const CODES = [-2.2, -1, 0.3, 1.1, 2.4] as const

function Gradient({ zh }: { zh: boolean }) {
  return (
    <>
      <p>
        {zh
          ? '常规做法把解码器的梯度直接抄给编码特征，码本自己收不到重建梯度。于是要加两项损失：码本损失把被选中的码拉向特征，承诺损失把特征拉向被选中的码。两者缩短的都是特征空间里的距离，与图像重建得好不好没有直接关系。'
          : 'Usually the decoder gradient is copied straight to the encoder feature, and the codebook receives no reconstruction gradient. Two extra losses fill the gap. The codebook loss moves each selected code toward its features, and the commitment loss moves each feature toward its code. Both shorten a distance in feature space, which need not improve the image.'}
      </p>
      <MathFormula
        display
        tex={String.raw`\min\;\underbrace{\mathcal L_{\text{rec}}}_{\text{encoder, decoder}}+\underbrace{\lVert\mathrm{sg}[z]-z_q\rVert^2}_{\text{codebook}}+\underbrace{\beta\,\lVert z-\mathrm{sg}[z_q]\rVert^2}_{\text{encoder}}`}
      />
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh ? '式 (2)。花括号下标出每一项更新的对象，sg 表示不传梯度。' : 'Equation (2). The label under each term shows what it updates, and sg stops the gradient.'}
      </p>
      <p>
        {zh
          ? '作者比较了这两项损失与重建损失的梯度方向。余弦为正表示方向一致，为负表示互相抵消。最后两列是单独加上该项更新后，重建损失反而变大的图像比例。'
          : 'The authors compare the direction of each auxiliary gradient with the reconstruction gradient. A positive cosine means that they agree, a negative one that they oppose. The last two columns give the share of images whose reconstruction loss rises when that update is applied.'}
      </p>
      <DataTable
        caption={zh ? '表 6 · 辅助损失与重建损失的关系' : 'Table 6 · Auxiliary losses against reconstruction'}
        head={
          zh
            ? ['分词器', '码本损失余弦', '承诺损失余弦', '码本更新变差', '编码器更新变差']
            : ['Tokenizer', 'Codebook cosine', 'Commitment cosine', 'Worse, codebook', 'Worse, encoder']
        }
        rows={alignment.map((r) => [
          r.model,
          '+' + r.codebook.toFixed(2),
          r.commit.toFixed(2).replace('-', '−'),
          r.worseCodebook.toFixed(1) + '%',
          r.worseEncoder.toFixed(1) + '%',
        ])}
      />
      <p>
        {zh
          ? '直接删掉也不行。IBQ 去掉辅助损失后，训练到 10 万步时只有 19.8% 的码还在使用。同样条件下，PPVQ 在 2 万步左右就恢复到几乎全部可用，10 万步时为 100%。'
          : 'Deleting the losses is not enough. Without them, IBQ still uses only 19.8% of its codes after 100,000 steps. Under the same conditions PPVQ recovers almost all codes by about 20,000 steps and uses every code at 100,000.'}
      </p>
    </>
  )
}

function NumberLine({
  zh,
  z,
  target,
  updates,
}: {
  zh: boolean
  z: number
  target: number
  updates: CodeUpdate[]
}) {
  const x = (v: number) => 220 + v * 66
  const strongest = Math.max(...updates.map((u) => Math.abs(u.pullPush)))
  const markers: [string, number, number, string][] = [
    [zh ? '特征 z' : 'Feature z', z, 124, 'text-teal-700 dark:text-teal-300'],
    [zh ? '重建目标' : 'Target', target, 146, 'text-violet-700 dark:text-violet-300'],
  ]
  return (
    <figure className="min-w-0 rounded-2xl border border-black/10 bg-white/50 p-3 dark:border-white/10 dark:bg-slate-950/40">
      <figcaption className="flex flex-wrap gap-x-4 gap-y-1 px-1 text-sm font-semibold">
        <span>{zh ? '五个码的一次更新' : 'One update of five codes'}</span>
        <span className="text-blue-700 dark:text-blue-300">{zh ? '→ 拉近' : '→ pull'}</span>
        <span className="text-amber-700 dark:text-amber-300">{zh ? '→ 推远' : '→ push'}</span>
      </figcaption>
      <svg
        viewBox="0 0 440 192"
        role="img"
        className="mx-auto block w-full max-w-2xl text-[14px]"
        fill="currentColor"
        aria-label={
          zh
            ? '数轴上的五个码、特征与重建目标。圆的大小表示分配概率，箭头表示更新方向和相对大小'
            : 'Five codes, the feature and the target on a line. Circle size shows assignment probability and arrows show update direction and relative size'
        }
      >
        {markers.map(([label, v, y, tone]) => (
          <g key={label} className={tone}>
            <path d={`M${x(v)} 78V166`} stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
            <text x={x(v) + (v > 1.2 ? -7 : 7)} y={y} textAnchor={v > 1.2 ? 'end' : 'start'}>
              {label}
            </text>
          </g>
        ))}
        <path d="M15 166H425" stroke="currentColor" strokeOpacity=".5" />
        {[-3, -2, -1, 0, 1, 2, 3].map((t) => (
          <g key={t}>
            <path d={`M${x(t)} 162v8`} stroke="currentColor" strokeOpacity=".5" />
            <text x={x(t)} y="186" textAnchor="middle" fontSize="12">
              {String(t).replace('-', '−')}
            </text>
          </g>
        ))}
        {updates.map((u, k) => {
          const share = strongest ? Math.abs(u.pullPush) / strongest : 0
          const step = -Math.sign(u.pullPush)
          const length = 6 + 34 * share
          const tip = x(u.code) + step * length
          return (
            <g key={k}>
              <text x={x(u.code)} y="18" textAnchor="middle" fontWeight={u.selected ? 700 : 400}>
                C{k + 1}
              </text>
              {share > 0.01 && (
                <g className={u.s < 0 ? 'text-blue-700 dark:text-blue-300' : 'text-amber-700 dark:text-amber-300'}>
                  <path d={`M${x(u.code)} 38H${tip}`} stroke="currentColor" strokeWidth="3" />
                  <path d={`M${tip + step * 7} 38l${-step * 9} -6v12z`} />
                </g>
              )}
              <circle
                cx={x(u.code)}
                cy="78"
                r={4 + 14 * Math.sqrt(u.p)}
                fillOpacity={u.selected ? 0.75 : 0.25}
                stroke="currentColor"
                strokeWidth={u.selected ? 2.5 : 1}
              />
            </g>
          )
        })}
      </svg>
    </figure>
  )
}

const signed = (v: number, digits = 3) =>
  Math.abs(v) < 0.5 * 10 ** -digits ? '0' : (v > 0 ? '+' : '−') + Math.abs(v).toFixed(digits)

function Lab({ zh }: { zh: boolean }) {
  const [z, setZ] = useState(0.6)
  const [target, setTarget] = useState(2)
  const [tau, setTau] = useState<'0.5' | '1' | '4' | '16'>('1')
  const { updates, selected, loss, encoderGradient } = pullPush(z, CODES, Number(tau), target)
  const strongest = Math.max(...updates.map((u) => Math.abs(u.pullPush)))
  const reached = updates.filter((u) => strongest > 0 && Math.abs(u.pullPush) > 0.01 * strongest).length
  return (
    <>
      <p>
        {zh
          ? '前向传播不变，仍选最近的码。反向传播时，把对 one-hot 选择的梯度抄给高斯核概率 p，于是所有码都有梯度。对第 k 个码，'
          : 'The forward pass still selects the nearest code. In the backward pass, the gradient of the one-hot choice is copied to the Gaussian-kernel probabilities p, so every code receives a gradient. For code k,'}
      </p>
      <MathFormula
        display
        tex={String.raw`\begin{aligned}\frac{\partial\mathcal L}{\partial C_k}&=r_k\frac{\partial\mathcal L}{\partial z_q}+\tau\,p_k\,s_k\,(z-C_k)\\[4pt]s_k&=\frac{\partial\mathcal L}{\partial r_k}-\sum_j p_j\frac{\partial\mathcal L}{\partial r_j}\end{aligned}`}
      />
      <p>
        {zh
          ? 's 比较的是「改选这个码」与平均情况相比对损失的影响。s < 0 表示它更有利，沿负梯度走一步就会靠近 z；s > 0 则远离。'
          : 's compares how switching to this code would change the loss with the average over all codes. If s < 0 the code is better than average, and a step down the gradient moves it toward z. If s > 0 it moves away.'}
      </p>
      <div className={labGrid}>
        <div className={panel}>
          <Slider label={zh ? '编码特征 z' : 'Encoder feature z'} value={z} min={-3} max={3} step={0.05} digits={2} onChange={setZ} />
          <Slider label={zh ? '重建目标' : 'Reconstruction target'} value={target} min={-3} max={3} step={0.05} digits={2} onChange={setTarget} />
          <Options
            label={zh ? '核的锐度 τ（论文默认 1）' : 'Kernel sharpness τ (default 1)'}
            value={tau}
            onChange={setTau}
            choices={[
              ['0.5', '0.5'],
              ['1', '1'],
              ['4', '4'],
              ['16', '16'],
            ]}
          />
        </div>
        <NumberLine zh={zh} z={z} target={target} updates={updates} />
      </div>
      <div aria-live="polite">
        <Readings
          items={[
            [zh ? '选中的码' : 'Selected code', 'C' + (selected + 1)],
            [zh ? '重建损失' : 'Reconstruction loss', loss.toFixed(3)],
            [zh ? 'z 的梯度 · 式 (12)' : 'Gradient of z, Eq. (12)', signed(encoderGradient)],
            [zh ? '收到明显更新的码' : 'Codes clearly updated', reached + ' / 5'],
          ]}
        />
      </div>
      <DataTable
        caption={zh ? '式 (11) 的拉推项 · 高亮为选中的码' : 'Pull-push term of Eq. (11) · selected code highlighted'}
        head={zh ? ['码', '位置', 'p', 's', '位移方向', '−τ p s (z − C)'] : ['Code', 'Position', 'p', 's', 'Effect', '−τ p s (z − C)']}
        active={selected}
        rows={updates.map((u, k) => [
          'C' + (k + 1),
          u.code.toFixed(1).replace('-', '−'),
          u.p < 0.0005 ? '< 0.001' : u.p.toFixed(3),
          signed(u.s, 2),
          Math.abs(u.pullPush) < 0.0005 ? (zh ? '几乎不动' : 'Almost none') : u.s < 0 ? (zh ? '拉近' : 'Pull') : zh ? '推远' : 'Push',
          signed(-u.pullPush),
        ])}
      />
      <p>
        {zh
          ? '把 τ 调到 16，核变得很尖，只有离 z 最近的一两个码还有更新。论文也看到同样的趋势，τ = 16 时 87% 的码闲置。再把目标移到选中的码上，损失为零，所有更新随之停止。'
          : 'Set τ to 16. The kernel becomes so sharp that only the one or two codes nearest to z still move. The paper sees the same trend, with 87% of codes unused at τ = 16. Move the target onto the selected code and the loss is zero, so every update stops.'}
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '教学示例：特征和码都是一维数字，损失取 ½(z_q − 目标)²，代替解码器与图像损失。论文使用 256 维特征。箭头长度按本次最强的更新归一化，未画出选中码额外收到的直接梯度。'
          : 'Teaching example. The feature and codes are single numbers, and ½(z_q − target)² replaces the decoder and image loss. The paper uses 256-dimensional features. Arrows are scaled to the strongest update and omit the extra direct gradient of the selected code.'}
      </p>
    </>
  )
}

function Results({ zh }: { zh: boolean }) {
  const [guidance, setGuidance] = useState<'free' | 'guided'>('free')
  return (
    <>
      <p>
        {zh
          ? '单看重建，提升不大。只换量化器，三种设置的 rFID 都下降 2–3%。真正拉开差距的是分词器与自回归生成器联合训练，但结果取决于是否使用无分类器引导。'
          : 'For reconstruction alone the gain is small. Swapping only the quantizer lowers rFID by 2–3% in all three settings. The gap opens when the tokenizer and the autoregressive generator are trained together, and its size depends on classifier-free guidance.'}
      </p>
      <Options
        label={zh ? 'gFID 的评估方式' : 'How gFID is evaluated'}
        value={guidance}
        onChange={setGuidance}
        choices={[
          ['free', zh ? '无引导' : 'No guidance'],
          ['guided', zh ? '有引导' : 'With guidance'],
        ]}
      />
      <DataTable
        caption={zh ? '表 4 · GEAR 联合训练，越低越好' : 'Table 4 · Joint training with GEAR, lower is better'}
        head={zh ? ['模型', '阶段', 'IBQ', 'PPVQ', '降幅'] : ['Model', 'Stage', 'IBQ', 'PPVQ', 'Reduction']}
        rows={joint.map((r) => {
          const [before, after] = r[guidance]
          return [r.model, String(r.stage), String(before), String(after), reduction(before, after).toFixed(1) + '%']
        })}
      />
      <p>
        {zh
          ? '摘要中的 18–30% 对应第一阶段、无引导的结果。加上引导后，第一阶段的降幅约为 11–18%，GEAR-L 第二阶段从 30.6% 缩小到 5.7%。引导本身能补回一部分生成质量，所以两种数字要分开看。'
          : 'The 18–30% in the abstract refers to stage 1 without guidance. With guidance the stage-1 reduction is about 11–18%, and for GEAR-L stage 2 it shrinks from 30.6% to 5.7%. Guidance recovers part of the quality by itself, so the two sets of numbers should be read separately.'}
      </p>
      <div className="grid gap-5 lg:grid-cols-2">
        <DataTable
          caption={zh ? '表 1 · 重建 rFID' : 'Table 1 · Reconstruction rFID'}
          head={zh ? ['骨干 · 码数', '原方法', 'PPVQ', '降幅'] : ['Backbone · codes', 'Original', 'PPVQ', 'Reduction']}
          rows={reconstruction.map((r) => [
            r.backbone + ' · ' + r.codes.toLocaleString('en-US'),
            r.before.toFixed(3),
            r.after.toFixed(3),
            reduction(r.before, r.after).toFixed(1) + '%',
          ])}
        />
        <DataTable
          caption={zh ? '表 5 · 核锐度的影响，FVQ 16K' : 'Table 5 · Kernel sharpness, FVQ 16K'}
          head={['τ', 'rFID']}
          active={1}
          rows={temperatures.map((r) => [String(r.tau), r.rfid.toFixed(3)])}
        />
      </div>
      <p>
        {zh
          ? '表 7 的消融检验了核心设计。只给选中的码传梯度，GEAR-L 训练 15 万步的 gFID 是 16.3，传给全部码则为 14.1。未选中的码确实贡献了一部分提升。'
          : 'Table 7 tests the central idea. Sending the gradient only to the selected code gives a gFID of 16.3 after 150,000 steps of GEAR-L. Sending it to every code gives 14.1. The unselected codes do account for part of the gain.'}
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
            ? '全部实验都在 ImageNet 256 × 256 上，生成任务只有类别条件。作者说明尚未研究更高分辨率、更大的数据集和文本生成。'
            : 'All experiments use ImageNet at 256 × 256 with class-conditional generation. The authors have not yet studied higher resolution, larger datasets or text conditioning.'}
        </li>
        <li>
          {zh
            ? '指标并非全部同向。FVQ-L 的 gFID 从 2.958 降到 2.825，Inception Score 却从 279.9 降到 276.7，后者是越高越好。'
            : 'The metrics do not all agree. For FVQ-L, gFID improves from 2.958 to 2.825, while the Inception Score, where higher is better, falls from 279.9 to 276.7.'}
        </li>
        <li>
          {zh
            ? '26.2 万码的 FVQ 使用率从 78.9% 升到 90.1%，仍有约一成的码没有用上。100% 的结果来自 1.6 万码的设置。'
            : 'With 262K codes, FVQ usage rises from 78.9% to 90.1%, so about a tenth stay idle. The 100% results are for 16K codes.'}
        </li>
        <li>
          {zh
            ? 's 是一阶估计。它判断改选某个码的方向是否有利，不会检查改选之后是否越过目标。在上面的示例中，最远的 C5 也可能被判为最有利。'
            : 's is a first-order estimate. It judges whether switching to a code points the right way, without checking for overshoot. In the example above, distant C5 can still rank as the most favourable.'}
        </li>
      </ul>
      <p>
        {zh
          ? '这是一篇尚未经过同行评审的预印本。本页没有训练分词器，FID 均转录自论文，百分比由本页重算。全文见 '
          : 'This is a preprint without peer review. No tokenizer is trained here. The FID values are transcribed from the paper and the percentages are recomputed. Full text at '}
        <a className={linkStyle} href={meta.doiUrl} target="_blank" rel="noreferrer">
          arXiv:2612.21769v2
        </a>
        {zh ? '。' : '.'}
      </p>
    </>
  )
}

export default function PullPushPage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      related={[
        ['360-jepa', zh ? '360°-JEPA 全景表征' : '360°-JEPA panoramic representation'],
        ['recurloop-transformer', zh ? 'Recurloop 循环 Transformer' : 'Recurloop Transformer'],
      ]}
      content={{
        gradient: <Gradient zh={zh} />,
        lab: <Lab zh={zh} />,
        results: <Results zh={zh} />,
        limits: <Limits zh={zh} />,
      }}
    />
  )
}

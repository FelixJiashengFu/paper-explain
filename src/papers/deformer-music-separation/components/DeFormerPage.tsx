import { useState, useEffect, useRef } from 'react'
import type { PaperPageProps } from '@/data/paperTypes'
import { MathFormula } from '@/components/MathFormula'
import { Study, Slider, Options, DataTable, Readings, linkStyle, panel, labGrid } from '../../_shared/Study'
import { Plot, sample } from '../../_shared/Plot'
import { meta, sections, bibtex, fullText, community } from '../data/study'
import {
  compare,
  audioFrame,
  residual,
  toneSample,
  sampleRate,
  type Dataset,
  type Signal,
} from '../engine/mix'

function Listen({ zh }: { zh: boolean }) {
  const [kept, setKept] = useState(90)
  const [leak, setLeak] = useState(30)
  const [error, setError] = useState(false)
  const ctx = useRef<AudioContext | null>(null)
  const source = useRef<AudioBufferSourceNode | null>(null)
  useEffect(
    () => () => {
      void ctx.current?.close()
      ctx.current = null
    },
    [],
  )
  const keep = kept / 100,
    bleed = leak / 100
  const score = residual(keep, bleed)
  const signals: [Signal, string][] = [
    ['mix', zh ? '混音' : 'Mixture'],
    ['ref', zh ? '目标' : 'Target'],
    ['output', zh ? '估计' : 'Estimate'],
    ['error', zh ? '残差' : 'Residual'],
  ]
  async function play(signal: Signal) {
    try {
      const audio = (ctx.current ??= new AudioContext())
      await audio.resume()
      if (audio !== ctx.current) return
      source.current?.stop()
      const buffer = audio.createBuffer(1, sampleRate, sampleRate)
      buffer.getChannelData(0).set(audioFrame(signal, keep, bleed))
      const player = audio.createBufferSource()
      player.buffer = buffer
      player.connect(audio.destination)
      player.start()
      source.current = player
      setError(false)
    } catch {
      setError(true)
    }
  }
  return (
    <>
      <p>
        {zh
          ? '用两个纯音模拟分轨。目标为 220 Hz，邻轨为 330 Hz。把串音降到零，再把目标保留量降到一半。串音消失了，残差里为什么还有声音？'
          : 'Try two pure tones. The target is 220 Hz and its neighbor is 330 Hz. Remove all leakage and then halve the target amplitude. Why can you still hear the residual?'}
      </p>
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '目标振幅保留 (%)' : 'Target amplitude kept (%)'}
            value={kept}
            min={0}
            max={100}
            onChange={setKept}
          />
          <Slider
            label={zh ? '邻轨串音振幅 (%)' : 'Neighbor amplitude (%)'}
            value={leak}
            min={0}
            max={100}
            onChange={setLeak}
          />
          <p className="text-xs">
            {zh
              ? '点击试听 1 秒合成音，先调低播放音量。'
              : 'Play one second of synthetic audio. Start at low volume.'}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {signals.map(([id, label]) => (
              <button
                key={id}
                type="button"
                className="cursor-pointer rounded-xl bg-blue-700 px-2 py-2 text-xs text-white hover:bg-blue-800"
                onClick={() => void play(id)}
              >
                ▶ {label}
              </button>
            ))}
          </div>
          {error && (
            <p role="status">
              {zh ? '浏览器未能播放音频，仍可查看波形。' : 'Playback unavailable. Waveforms remain active.'}
            </p>
          )}
        </div>
        <Plot
          title={zh ? '瞬时振幅 · 前 20 毫秒' : 'Amplitude · first 20 ms'}
          xLabel={zh ? '时间 (ms)' : 'Time (ms)'}
          xTicks={[0, 5, 10, 15, 20]}
          yTicks={[-2, -1, 0, 1, 2]}
          curves={signals
            .slice(1)
            .map(([id, name]) => ({
              name,
              points: sample(0, 20, 320, (t) => toneSample(t / 1000, keep, bleed)[id]),
              dash: id === 'error' ? '4 4' : undefined,
            }))}
        />
      </div>
      <Readings
        items={[
          [zh ? '保留系数 a' : 'Retention a', keep.toFixed(2)],
          [zh ? '串音系数 b' : 'Bleed b', bleed.toFixed(2)],
          [zh ? '残差 / 目标能量' : 'Error / target energy', score.ratio.toFixed(4)],
          [zh ? '示例信号失真比' : 'Demo SDR', (Number.isFinite(score.db) ? score.db.toFixed(2) : '∞') + ' dB'],
        ]}
      />
      <MathFormula
        display
        tex="\hat{s}=as+bn,\quad \frac{\|\hat{s}-s\|^2}{\|s\|^2}=(1-a)^2+b^2,\quad \mathrm{SDR}=10\log_{10}\frac{\|s\|^2}{\|\hat{s}-s\|^2}"
      />
      <p>
        {zh
          ? '一整秒里，两个正弦波恰好正交且能量相等。残差是漏掉的目标和多出来的邻轨之和，展开平方后交叉项为零。图和计算使用原始合成波形，试听时加了衰减和淡入淡出。这里演示能量比原理，没有运行 DeFormer 或 museval。'
          : 'Over a full second, these sinusoids have equal energy and zero inner product. The residual combines missing target and unwanted neighbor, so the cross term vanishes when squaring. The plot and ratio use raw tones. Playback adds gain reduction and fades. This illustrates an energy ratio without running DeFormer or museval.'}
      </p>
    </>
  )
}

function Scores({ zh }: { zh: boolean }) {
  const [dataset, setDataset] = useState<Dataset>('internal')
  const [scope, setScope] = useState('all')
  const { rows, baseline, mean, gain } = compare(dataset, scope === 'rare')
  return (
    <>
      <p>
        {zh
          ? '表 1 用 museval 评估一秒窗口，再按片段与声部分层取中位数，最后对各声部等权平均。内部测试有 2,640 个四秒片段。外部 MoisesDB 子集有 304 个片段，缺少西塔琴，因此只计 11 组。'
          : 'Table 1 scores one-second windows with museval, takes medians within clips and across items per stem, then averages stems equally. The internal test has 2,640 four-second clips. The 304-clip MoisesDB subset lacks sitar and contributes 11 stems.'}
      </p>
      <div className={panel}>
        <Options<Dataset>
          label={zh ? '测试集' : 'Test set'}
          choices={[
            ['internal', zh ? '内部留出集' : 'Internal'],
            ['moises', 'MoisesDB'],
          ]}
          value={dataset}
          onChange={setDataset}
        />
        <Options
          label={zh ? '计入的声部' : 'Stem subset'}
          choices={[
            ['all', zh ? '全部' : 'All'],
            ['rare', zh ? '去掉贝斯、鼓和人声' : 'Exclude bass, drums and vocals'],
          ]}
          value={scope}
          onChange={setScope}
        />
      </div>
      <Readings
        items={[
          [zh ? '组数' : 'Groups', String(rows.length)],
          ['BS-RoFormer', baseline.toFixed(2) + ' dB'],
          ['DeFormer', mean.toFixed(2) + ' dB'],
          [zh ? '平均增益' : 'Mean gain', '+' + gain.toFixed(2) + ' dB'],
        ]}
      />
      <DataTable
        caption={
          zh
            ? '表 1 选列 · 对抗微调前的 cSDR (dB)'
            : 'Table 1 subset · cSDR before adversarial refinement (dB)'
        }
        head={[zh ? '声部' : 'Stem', 'BS-RoFormer', 'DeFormer', 'Δ (dB)']}
        rows={rows.map((r) => [
          r.name[zh ? 0 : 1],
          r.base.toFixed(2),
          r.value.toFixed(2),
          (r.gain > 0 ? '+' : '') + r.gain.toFixed(2),
        ])}
      />
      <p>
        {zh
          ? '两组平均分都上升，个别乐器却更难分离。内部有音高打击乐从 0.23 降到 0.10 dB。外部键盘和管乐也落后于对照。对 11 个声部整体，作者按歌曲分组自助抽样，估计增益的 95% 置信区间为 [0.09, 0.97] dB。'
          : 'Both dataset means improve, yet internal pitched percussion falls from 0.23 to 0.10 dB. Keys and winds also trail the baseline on MoisesDB. Over its full 11 stems, the authors’ song-clustered bootstrap gives a 95% interval of [0.09, 0.97] dB for the gain.'}
      </p>
    </>
  )
}

export default function DeFormerPage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, bibtex, fullText }}
      content={{
        separate: (
          <>
            <p>
              {zh
                ? '传统四轨系统把贝斯、鼓、人声以外的声音都放进“其他”。要把这组再拆开，光看音高并不够。电吉他和小号可能同时弹奏同一个音，分离器还要参考音色、起音方式和前后乐句。'
                : 'A four-stem separator groups everything beyond bass, drums and vocals into “other”. Splitting that group requires more than pitch. An electric guitar and a trumpet can strike the same note together. Timbre, onset and surrounding phrases provide further clues.'}
            </p>
            <MathFormula
              display
              tex="\omega=\sum_{i=1}^{12}s_i,\qquad f_\theta(\omega)=(\hat{s}_1,\dots,\hat{s}_{12})"
            />
            <p>
              {zh
                ? '式 (1–2) 中，每个声部是一组乐器的波形。训练时，作者先等概率抽取一个声部类别，从它有声音的地方截取四秒，再叠加同一时段的其他声部。这样，少见的乐器也有机会成为训练样本的中心。'
                : 'In Eqs. 1–2 each stem is the waveform of an instrument group. During training, the team samples an anchor category uniformly, takes four active seconds from it and adds other stems playing in that interval. This gives rare instruments a chance to anchor a training example.'}
            </p>
            <p>
              {zh
                ? '图 3–4 中，编码器压缩频谱后，De-Mix 将它展开为 12 路。各路先沿时间，再沿频率交换信息。FIS-RoPE 同时记录拼接后的全局位置与每路重新计数的局部位置，让模型区分声部又能对齐同一时刻。解码器共享主干，每路保留自己的输出层。'
                : 'In Figs. 3–4, De-Mix expands the compressed spectrogram into 12 streams. Joint attention operates along time and then frequency. FIS-RoPE tracks a flat index and an index reset per stream to distinguish sources while aligning simultaneous events. Each stream gets its own output layer on a shared decoder trunk.'}
            </p>
          </>
        ),
        listen: <Listen zh={zh} />,
        stems: <Scores zh={zh} />,
        limits: (
          <>
            <p>
              {zh
                ? '参考声部若完全静音，能量比就失去了意义。表 8 中，MoisesDB 的静音帧误激活率为 DeFormer 14.2%、BS-RoFormer 12.5%。但 80 名专业听评人在五分制盲听中给两者的串音控制分别打了 4.08 和 3.64 分，分数越高越好。静音时偶尔漏出一点声音，与乐器演奏时人耳能否分辨串音，是两个不同的问题。'
                : 'A silent reference makes the energy ratio undefined. In Table 8, false activations on silent MoisesDB frames reach 14.2% for DeFormer and 12.5% for BS-RoFormer. Yet 80 professional listeners gave them 4.08 and 3.64 for bleed control in a blind test, with five best. Occasional activity during silence and audible interference during performance address different questions.'}
            </p>
            <p>
              {zh
                ? '依据预印本 v1 第 3–5 节及附录 M。没有独立复测录音或听评结果。可试听'
                : 'Based on preprint v1, §§3–5 and Appendix M. We did not repeat the listening study or benchmark. Hear the '}
              <a
                href="https://facebookresearch.github.io/DeFormer/"
                target="_blank"
                rel="noreferrer"
                className={linkStyle}
              >
                {zh ? '作者的分轨样例' : 'authors’ separated stems'}
              </a>{' '}
              ·{' '}
              <a href={community} target="_blank" rel="noreferrer" className={linkStyle}>
                Hugging Face Papers
              </a>{' '}
              ·{' '}
              <a
                href="https://huggingface.co/papers/trending"
                target="_blank"
                rel="noreferrer"
                className={linkStyle}
              >
                {zh ? '热门列表（2026-12-19 查阅）' : 'Trending list (seen 2026-12-19)'}
              </a>
            </p>
          </>
        ),
      }}
      related={[
        ['360-jepa', '360°-JEPA'],
        ['recurloop-transformer', 'Recurloop Transformer'],
      ]}
    />
  )
}

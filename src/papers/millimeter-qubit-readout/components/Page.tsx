import { useState } from 'react'
import type { PaperPageProps } from '@/data/paperTypes'
import { MathFormula } from '@/components/MathFormula'
import { Study, DataTable, Readings, Slider, Options, panel, labGrid, linkStyle } from '../../_shared/Study'
import { Plot, sample } from '../../_shared/Plot'
import { bibtex, meta, sections } from '../data/study'
import { decayNs, readOne, settings } from '../engine/readout'

function percent(p: number) {
  return (100 * p).toFixed(1) + '%'
}

function ReadoutLab({ zh }: { zh: boolean }) {
  const [photons, setPhotons] = useState('109')
  const [prior, setPrior] = useState(1)
  const index = settings.findIndex((s) => s.photons === +photons)
  const setting = settings[index]
  const result = readOne(prior / 100, setting)
  return (
    <>
      <p>
        {zh
          ? '在 780 ns 内读取反射信号的两个正交分量。落在基态分布中心附近圆内的点判为 0，圆外判为 1。半径越大，越多基态判对，也越多激发态被错判为 0。图 S6 展示了如何平衡两类错误。'
          : 'The experiment integrates two quadratures of the reflected signal over 780 ns. Points inside a circle around the ground-state cluster are labeled 0, the rest 1. A larger circle catches more true zeros but also mislabels more ones. Fig. S6 shows the trade-off.'}
      </p>
      <DataTable
        caption={
          zh
            ? '图 4 各子图内标注的条件保真度 · 高亮为选中档'
            : 'Conditional fidelities printed inside Fig. 4 panels · current selection highlighted'
        }
        head={[zh ? '平均光子数' : 'Mean photons', 'F₀ · |0⟩', 'F₁ · |1⟩']}
        rows={settings.map((s) => [s.photons, percent(s.f0), percent(s.f1)])}
        active={index}
      />
      <p>
        {zh
          ? '设事先制备激发态的概率为 p。读数 1 有两种来源，激发态判对的概率为 pF₁，基态误报的概率为 (1−p)(1−F₀)。只在读数为 1 的实验中求比例，就得到补充材料式 S4 前的贝叶斯关系。'
          : 'Let p be the probability of preparing the excited state. A 1 can come from correctly reading an excited state, with joint probability pF₁, or misreading a ground state, with probability (1−p)(1−F₀). Conditioning on a 1 gives the Bayes identity preceding Eq. S4.'}
      </p>
      <MathFormula display tex="P(\lvert 1\rangle\mid 1)=\frac{p F_1}{p F_1+(1-p)(1-F_0)}" />
      <div className={labGrid}>
        <div className={panel}>
          <Options
            label={zh ? '平均光子数' : 'Mean photons'}
            choices={settings.map((s) => [String(s.photons), String(s.photons)] as const)}
            value={photons}
            onChange={setPhotons}
          />
          <Slider
            label={zh ? '制备激发态的概率 (%)' : 'Excited-state prior (%)'}
            min={0}
            max={100}
            value={prior}
            onChange={setPrior}
          />
          <div className="flex flex-wrap gap-4 text-sm">
            <button className={linkStyle} onClick={() => setPrior(1)}>
              {zh ? '稀有激发 · 1%' : 'Rare · 1%'}
            </button>
            <button className={linkStyle} onClick={() => setPrior(50)}>
              {zh ? '等概率 · 50%' : 'Balanced · 50%'}
            </button>
          </div>
        </div>
        <Plot
          title={
            zh ? '读数为 1 时，初态为激发态的概率 (%)' : 'Probability of an excited preparation given a 1 (%)'
          }
          xLabel={zh ? '激发态先验 (%)' : 'Excited-state prior (%)'}
          xTicks={[0, 20, 40, 60, 80, 100]}
          yTicks={[0, 25, 50, 75, 100]}
          cursor={prior}
          curves={[
            {
              name: zh ? '后验概率' : 'Posterior',
              points: sample(0, 100, 500, (x) => 100 * readOne(x / 100, setting).posterior),
            },
            {
              name: zh ? '先验概率' : 'Prior',
              points: [
                [0, 0],
                [100, 100],
              ],
              dash: '5 4',
            },
          ]}
        />
      </div>
      <Readings
        items={[
          [zh ? '每万次真阳性期望' : 'True 1s per 10k', (result.correct * 10000).toFixed(1)],
          [zh ? '每万次误报期望' : 'False 1s per 10k', (result.spurious * 10000).toFixed(1)],
          [zh ? '后验概率' : 'Posterior', percent(result.posterior)],
          ['F₁', percent(setting.f1)],
        ]}
      />
      <p>
        {zh
          ? '用 109 个光子、1% 先验时，每万次期望有 99.2 个正确的 1 和 79.2 个误报。读到 1 后只有约 55.6% 的概率确实制备了激发态。改回等概率，后验才回到 99.2%。这些是二分类模型的期望值。'
          : 'With 109 photons and a 1% prior, expect 99.2 true and 79.2 false ones per 10,000 trials. A 1 then implies only about 55.6% probability of an excited preparation. Equal priors restore 99.2%. These are expectations from the binary model.'}
      </p>
    </>
  )
}

function RingDown({ zh }: { zh: boolean }) {
  const [linewidth, setLinewidth] = useState(1.997)
  return (
    <>
      <p>
        {zh
          ? '读出结束后，腔内仍有光子。沿用图 4 图注的指数衰减模型，令平均光子数降到表 S1 的残余占据数中心值 0.00106，取对数即可算出等待时间。'
          : 'Photons remain in the cavity after readout. Following the exponential decay model in the Fig. 4 caption, set the population equal to the central residual value of 0.00106 from Table S1 and take the logarithm.'}
      </p>
      <MathFormula
        display
        tex="\bar n(t)=\bar n_r e^{-\kappa t}\quad\Rightarrow\quad T=\frac{\ln(\bar n_r/\bar n_0)}{\kappa}"
      />
      <div className={panel}>
        <Slider
          label="κ / 2π (MHz)"
          min={1}
          max={3}
          digits={3}
          step={0.001}
          value={linewidth}
          onChange={setLinewidth}
        />
        <button className={linkStyle} onClick={() => setLinewidth(1.997)}>
          {zh ? '恢复实测线宽 1.997 MHz' : 'Restore measured linewidth of 1.997 MHz'}
        </button>
      </div>
      <DataTable
        caption={zh ? '图 4 · 等待时间，单位 ns' : 'Fig. 4 · Wait times in ns'}
        head={[
          zh ? '平均光子数' : 'Photons',
          zh ? '论文' : 'Reported',
          zh ? '当前模型' : 'Current model',
          zh ? '含读出时长' : 'With readout',
        ]}
        rows={settings.map((s) => [
          s.photons,
          s.reportedNs,
          Math.round(decayNs(s.photons, linewidth)),
          Math.round(780 + decayNs(s.photons, linewidth)),
        ])}
      />
      <p>
        {zh
          ? '增大线宽会缩短这个理想模型的等待时间。只有 1.997 MHz 是论文中这台设备的实测值。这里固定了读出时长，没有推断另一台设备的保真度。'
          : 'Larger linewidths shorten this idealized wait. Only 1.997 MHz was measured on this device. The calculation holds readout duration fixed and makes no fidelity prediction for other devices.'}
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
      fullText="https://arxiv.org/pdf/2603.13837v2"
      sections={sections}
      related={[
        ['gwtc6-gravitational-waves', zh ? '引力波候选筛选' : 'GW candidate selection'],
        ['atlas-instanton-search', zh ? 'ATLAS 背景估计' : 'ATLAS background estimation'],
      ]}
      content={{
        detuning: (
          <>
            <p>
              {zh
                ? '测量时把探测波送进谐振腔。量子比特处于不同能级时，腔的共振频率略有不同，因此反射波携带了量子态信息。这种色散读出依靠交叉克尔相互作用。'
                : 'Send a probe into a resonator. The resonance changes slightly with the qubit level, so the reflected signal carries information about the state. A cross-Kerr interaction enables this dispersive readout.'}
            </p>
            <MathFormula
              display
              tex="H_{\rm int}/\hbar \supset \chi\,\hat n_q\hat n_r,\quad \frac{\chi}{2\pi}=-1.515\,\mathrm{MHz}"
            />
            <p>
              {zh
                ? '从基态到第一激发态，腔共振下移约 1.515 MHz。团队把读出频率提高到量子比特频率的约 11.25 倍，使探测光子较难激发势阱内额外的共振跃迁，同时用强耦合保持可测的频移。图 2 展示弗洛凯模拟，图 3 用驱动前后两次测量检查跃迁。'
                : 'Going from ground to first excited state shifts the cavity down by about 1.515 MHz. Raising the readout frequency to about 11.25 times the qubit frequency suppresses unwanted resonant transitions within the potential well. Strong coupling maintains a measurable shift. Fig. 2 presents Floquet simulations and Fig. 3 checks states before and after a drive.'}
            </p>
          </>
        ),
        lab: <ReadoutLab zh={zh} />,
        decay: <RingDown zh={zh} />,
        limits: (
          <>
            <p>
              {zh
                ? '图 3 的驱动测试与图 4 的读出实验使用不同脉冲。前者在驱动光子数到 100 时未分辨出共振泄漏，更强驱动仍会使系统逃离势阱。后者测的是初态判别准确率，无法单独证明测量后状态保持不变。'
                : 'The drive test in Fig. 3 and readout in Fig. 4 use different pulses. The first resolves no resonant leakage up to 100 drive photons, but stronger drives still cause escape from the well. The second measures initial-state assignment and cannot by itself establish preservation of the post-measurement state.'}
            </p>
            <p>
              {zh
                ? '依据开放稿 v2 和同文件补充材料。图 4 图注将两种初态的保真度写成相同值，前两档的图内标签略有差异，本页按图内逐态数字计算。未重新拟合原始信号。'
                : 'Based on open version 2 and its supplement. The Fig. 4 caption gives equal fidelities, while its first two panels show slightly different state-specific values. We use the panel labels without refitting the raw signals.'}{' '}
              <a
                href="https://physics.aps.org/articles/v19/s140"
                className={linkStyle}
                target="_blank"
                rel="noreferrer"
              >
                {zh ? '美国物理学会 Physics 专题' : 'APS Physics feature'} ↗
              </a>
            </p>
          </>
        ),
      }}
    />
  )
}

import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { labGrid, linkStyle, Options, panel, Readings, Slider } from '../../_shared/Study'
import { analyze, type Matrix, type Source } from '../engine/optics'

const basis = ['LH', 'LV', 'RH', 'RV']
function Heatmap({ matrix, imaginary, title }: { matrix: Matrix; imaginary: boolean; title: string }) {
  return (
    <figure className="mx-auto w-full max-w-[25rem]">
      <figcaption className="text-center text-sm font-semibold">{title}</figcaption>
      <svg
        className="w-full font-mono-tech text-sm tabular-nums"
        viewBox="0 0 332 230"
        role="img"
        aria-label={title}
      >
        {basis.map((b, i) => (
          <g key={b} fill="currentColor" textAnchor="middle" fontWeight="bold">
            <text x={76 + i * 72} y="21">
              {b}
            </text>
            <text x="18" y={60 + i * 48}>
              {b}
            </text>
          </g>
        ))}
        {matrix.map((row, i) =>
          row.map((z, j) => {
            const v = z[imaginary ? 1 : 0]
            return (
              <g key={4 * i + j} transform={'translate(' + (41 + 72 * j) + ' ' + (32 + 48 * i) + ')'}>
                <rect
                  width="70"
                  height="46"
                  rx="6"
                  fill={v < 0 ? '#f97316' : '#0284c7'}
                  fillOpacity={0.04 + Math.min(0.38, Math.abs(v) * 0.95)}
                />
                <text x="35" y="28" fill="currentColor" textAnchor="middle">
                  {(Math.abs(v) < 0.0005 ? 0 : v).toFixed(3)}
                </text>
              </g>
            )
          }),
        )}
      </svg>
    </figure>
  )
}

export function StateLab({ zh }: { zh: boolean }) {
  const [source, set] = useState<Source>('mean')
  const [part, changePart] = useState('pt')
  const [component, choose] = useState('re')
  const [noise, mix] = useState(0)
  const { rho, pt, eigen, fidelity, entangled, witness } = analyze(source, noise / 100)
  const experiment = source === 'mean' && noise === 0
  const imaginary = component === 'im'
  const title =
    (part === 'pt' ? (zh ? '部分转置' : 'Partial transpose') : zh ? '原矩阵' : 'Original matrix') +
    (imaginary ? (zh ? ' · 虚部' : ' · Imaginary') : zh ? ' · 实部' : ' · Real')
  return (
    <>
      <p>
        {zh
          ? '图 2 给出路径与偏振的对应关系，图 3 补上两条路径叠加时的相位信息。作者通过贝叶斯量子态层析，把这些测量合成一个 4 × 4 密度矩阵 ρ。它的对角线是四种组合的概率，非对角项记录相干性。这里用 H、V 表示图 4 旋转后的两种正交偏振。'
          : 'Fig. 2 measures the path–polarization association. Fig. 3 adds phase information for path superpositions. Bayesian state tomography combines these measurements into a 4 × 4 density matrix ρ. Its diagonal gives the probabilities of four outcomes. Off-diagonal entries encode coherence. H and V denote the rotated photon basis of Fig. 4.'}
      </p>
      <p>
        {zh
          ? 'Peres–Horodecki 判据检验部分转置后矩阵的半正定性（PPT）。这里的部分转置只交换光子的行、列指标，相当于把矩阵分成四个 2 × 2 小块，再分别转置。若整体是若干独立乘积态的概率混合，每个乘积态经此操作仍为半正定，混合后也不会出现负本征值。'
          : 'The Peres–Horodecki test checks for a positive partial transpose (PPT). Here partial transposition swaps only the photon row and column indices. Transpose each of the four 2 × 2 blocks separately. For a probabilistic mixture of product states, every transformed term remains positive semidefinite, so their sum cannot have a negative eigenvalue.'}
      </p>
      <MathFormula display tex="(\rho^{T_\gamma})_{i\alpha,j\beta}=\rho_{i\beta,j\alpha}" />
      <div className={labGrid}>
        <div className={panel}>
          <Options<Source>
            label={zh ? '输入态' : 'Input state'}
            choices={[
              ['mean', zh ? '图 4 均值' : 'Fig. 4 mean'],
              ['bell', zh ? '贝尔态' : 'Bell state'],
              ['mixture', zh ? '经典混合' : 'Mixture'],
            ]}
            value={source}
            onChange={(s) => {
              set(s)
              mix(0)
            }}
          />
          <Options
            label={zh ? '矩阵' : 'Matrix'}
            value={part}
            onChange={changePart}
            choices={[
              ['rho', zh ? '原矩阵' : 'Original'],
              ['pt', zh ? '部分转置' : 'Partial transpose'],
            ]}
          />
          <Options
            label={zh ? '分量' : 'Component'}
            value={component}
            onChange={choose}
            choices={[
              ['re', zh ? '实部' : 'Real'],
              ['im', zh ? '虚部' : 'Imaginary'],
            ]}
          />
          <Slider
            label={zh ? '混入白噪声 (%)' : 'Added white noise (%)'}
            value={noise}
            onChange={mix}
            min={0}
            max={100}
          />
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <button
              type="button"
              className={linkStyle}
              onClick={() => {
                set('mean')
                mix(17)
                changePart('pt')
                choose('re')
              }}
            >
              {zh ? '试加 17% 噪声' : 'Try 17% noise'}
            </button>
            <button
              type="button"
              className={linkStyle}
              onClick={() => {
                set('mean')
                mix(0)
                changePart('pt')
                choose('re')
              }}
            >
              {zh ? '恢复图 4 均值' : 'Reset to Fig. 4'}
            </button>
          </div>
        </div>
        <div className="min-w-0">
          <Heatmap matrix={part === 'pt' ? pt : rho} imaginary={imaginary} title={title} />
          <p className="text-center text-xs">
            {zh
              ? '蓝色为正，橙色为负。颜色越深，绝对值越大。'
              : 'Blue indicates positive entries, orange negative. Darker means larger magnitude.'}
          </p>
          <div className="mt-4 rounded-xl bg-slate-500/10 p-3 text-center text-sm">
            {zh ? '部分转置后的四个本征值' : 'Four eigenvalues after partial transpose'}
            <div className="mt-1 grid grid-cols-2 gap-2 font-mono-tech font-semibold min-[380px]:grid-cols-4">
              {eigen.map((v, i) => (
                <span key={i} className={v < -1e-10 ? 'text-orange-800 dark:text-orange-300' : ''}>
                  {(Math.abs(v) < 1e-8 ? 0 : v).toFixed(4)}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div aria-live="polite">
        <Readings
          items={[
            [zh ? '部分转置最小本征值' : 'Minimum PT eigenvalue', eigen[0].toFixed(5)],
            [
              zh ? '两比特 PPT 判据' : 'Two-qubit PPT test',
              entangled ? (zh ? '纠缠' : 'Entangled') : zh ? '可分' : 'Separable',
            ],
            [zh ? '对目标贝尔态的保真度' : 'Fidelity to target Bell state', fidelity.toFixed(5)],
            [
              zh ? 'F > 0.5 能否证实纠缠？' : 'Does F > 0.5 certify it?',
              witness ? (zh ? '能' : 'Yes') : zh ? '无法判定' : 'Inconclusive',
            ],
          ]}
        />
      </div>
      <p>
        <strong>
          {experiment
            ? zh
              ? '公开矩阵复算 · '
              : 'Deposited matrix · '
            : zh
              ? '教学模拟 · '
              : 'Simulation · '}
        </strong>
        {experiment
          ? zh
            ? '表中的实部和虚部来自作者公开的平均态。部分转置的最小本征值为负。切换原矩阵和部分转置，观察右上角的 0.186 移到了哪里。'
            : 'Real and imaginary parts come from the authors’ mean state. Its partial transpose has a negative eigenvalue. Toggle the matrix view and follow the 0.186 in the top right of the original matrix.'
          : source === 'mean'
            ? zh
              ? '向作者的平均态混入等概率白噪声。17% 时，F 已降到 0.5 以下，而部分转置仍有负本征值。此时保真度判据漏掉了仍然存在的纠缠。'
              : 'Mix white noise into the deposited state. At 17%, F has dropped below 0.5 while the partial transpose still has a negative eigenvalue. The fidelity test misses the remaining entanglement.'
            : zh
              ? '在噪声为零时对比贝尔态和经典混合。两者都有一半 LH、一半 RV。只有贝尔态在两个角上保留相干项，部分转置后出现负本征值。'
              : 'Compare the Bell state and the mixture at zero noise. Both give LH and RV half the time. Only the Bell state retains coherence in the corners and gives a negative eigenvalue after partial transposition.'}
      </p>
      <MathFormula display tex="\rho_p=(1-p)\rho+p\,I_4/4" />
      <MathFormula display tex="F=\frac{\rho_{11}+\rho_{44}+2\operatorname{Re}\rho_{14}}{2}" />
      <p>
        {zh
          ? '这里 p 是额外混入的噪声比例，矩阵下标从 1 开始。目标态是 (|LH⟩ + |RV⟩)/√2。任何乘积态与它的重叠平方至多为 1/2，概率混合也一样。F 大于 1/2 就足以确认纠缠。对两个量子比特，部分转置判据还能给出反方向的判断。'
          : 'Here p is the added noise fraction and indices start at 1. The target is (|LH⟩ + |RV⟩)/√2. The squared overlap of a product state with it is at most 1/2. A mixture obeys the same bound. Exceeding it certifies entanglement. For two qubits the partial-transpose criterion works in both directions.'}
      </p>
    </>
  )
}

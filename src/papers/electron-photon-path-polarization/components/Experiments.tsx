import { MathFormula } from '@/components/MathFormula'
import { DataTable, panel } from '../../_shared/Study'
import { posterior } from '../data/measurements'
import { analyze } from '../engine/optics'

export function Paths({ zh }: { zh: boolean }) {
  return (
    <>
      <div className="grid items-center gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <figure className={panel}>
          <svg
            viewBox="0 0 350 225"
            className="w-full text-[15px]"
            textAnchor="middle"
            role="img"
            aria-label={
              zh
                ? '分束的电子沿棱镜两侧传播，激发不同偏振的光子'
                : 'Two electron paths on opposite prism faces produce distinct photon polarizations'
            }
          >
            <path
              d="M175 15 V34 L107 73 V185 L175 211 L243 185 V73 L175 34"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              className="text-teal-700 dark:text-teal-300"
            />
            <g fill="currentColor" className="font-semibold">
              <text x="216" y="21">
                e⁻
              </text>
              <text x="89" y="88">
                L
              </text>
              <text x="261" y="88">
                R
              </text>
              <text x="175" y="145">
                {zh ? '棱镜' : 'Prism'}
              </text>
              <text x="39" y="160">
                φ
                <tspan dy="4" fontSize="11">
                  L
                </tspan>
              </text>
              <text x="311" y="160">
                φ
                <tspan dy="4" fontSize="11">
                  R
                </tspan>
              </text>
            </g>
            <path
              d="M175 67 L67 175 H283 Z"
              stroke="#d97706"
              fill="#fbbf24"
              fillOpacity=".16"
              strokeWidth="2"
            />
            {[1, -1].map((d) => (
              <g key={d} transform={d === 1 ? '' : 'translate(350 0) scale(-1 1)'}>
                <path
                  d="M101 106l6 11 6-11Z"
                  fill="currentColor"
                  className="text-teal-700 dark:text-teal-300"
                />
                <g
                  className="text-rose-700 dark:text-rose-300"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2.5"
                >
                  <path d="M107 135 q-7 -20 -14 -6 t-14 -6 t-14 -6 t-14 -6" />
                  <ellipse cx="33" cy="99" rx="6" ry="24" transform="rotate(-29 33 99)" />
                </g>
                <circle cx="107" cy="135" r="5" fill="#e8794d" />
              </g>
            ))}
            <path d="M159 206h32v10h-32Z" fill="currentColor" />
          </svg>
          <figcaption className="text-xs leading-5">
            {zh
              ? '图 1 的原理示意。绿色表示电子路径，红色椭圆表示两种偏振。实际光子由光纤收集。'
              : 'Schematic after Fig. 1. Green marks electron paths, red ellipses the photon polarizations. A fibre collects the photons in the experiment.'}
          </figcaption>
        </figure>
        <div className="space-y-3">
          <p>
            {zh
              ? '在透射电子显微镜里，一片光栅让同一个电子处在左、右两条路径的相干叠加中。光纤端部的镀铝玻璃棱镜有两个朝向不同的斜面。电子经过界面可以发出渡越辐射，两侧产生的光子具有不同的偏振。'
              : 'In a transmission electron microscope a grating puts one electron into a coherent superposition of left and right paths. An aluminium-coated glass prism at a fibre tip has oppositely tilted faces. Electrons passing the interfaces can emit transition radiation with different polarizations on the two sides.'}
          </p>
          <p>
            {zh
              ? '只看发射一个光子的事件，式 (1) 写出理想的等权叠加。若两种偏振相同，可以把光子态提出来，电子与光子可分。若两种偏振正交，且两路等强、相干，则得到最大纠缠的贝尔态。'
              : 'For single-photon emission, Eq. (1) gives the ideal equal superposition. Identical photon states factor out, leaving a separable state. Orthogonal polarizations with balanced, coherent paths produce a maximally entangled Bell state.'}
          </p>
        </div>
      </div>
      <MathFormula
        display
        className="max-sm:text-[13px]"
        tex="|\psi\rangle=\frac{|L\rangle|\phi_L\rangle+|R\rangle|\phi_R\rangle}{\sqrt{2}}"
      />
      <p>
        {zh
          ? '先单独扫描一束电子。图 2d 的半波片设为 95° 时，右路发光主要进入探测器 1，左路主要进入探测器 2。改成 28°，两个探测器都能收到两边的信号。图 2c 的 121° 是两个偏振态在布洛赫球上的夹角。理想正交态在球的两极，相隔 180°。'
          : 'First scan a single beam. At a half-wave plate setting of 95° in Fig. 2d, light from the right mainly reaches detector 1 and light from the left mainly reaches detector 2. At 28° both detectors collect from both sides. The 121° in Fig. 2c measures the angle between polarization vectors on the Bloch sphere. Orthogonal states would be 180° apart.'}
      </p>
    </>
  )
}

export function Evidence({ zh }: { zh: boolean }) {
  const { mean, sd, min, max, counts } = posterior
  const x = (v: number) => 40 + (v + 0.1) * 4000
  const total = counts.reduce((a, b) => a + b, 0)
  const bin = (max - min) / counts.length
  const measured = analyze('mean', 0)
  return (
    <>
      <p>
        {zh
          ? '每次测量都有计数涨落，所以许多略有不同的密度矩阵都能解释数据。作者按这些矩阵与数据的相容程度进行贝叶斯抽样。对每个样本做部分转置，再记录最小本征值，就得到图 4c 的分布。'
          : 'Counting fluctuations leave a range of density matrices consistent with the data. Bayesian sampling assigns them posterior weights. Partially transpose each sampled matrix and collect its smallest eigenvalue to obtain the distribution in Fig. 4c.'}
      </p>
      <figure className={panel}>
        <figcaption className="text-sm font-semibold">
          {zh
            ? '图 4c · 后验概率密度，按公开样本重绘'
            : 'Fig. 4c · Posterior density from the archived samples'}
        </figcaption>
        <svg
          viewBox="0 0 536 208"
          className="mx-auto w-full max-w-2xl text-[17px] tabular-nums"
          role="img"
          aria-label={
            zh
              ? '后验分布集中于负值，零以上为可分区'
              : 'The posterior lies below zero, outside the separable region'
          }
        >
          <rect x={x(0)} y="16" width="80" height="156" fill="#f97316" opacity=".16" />
          {[-0.1, -0.08, -0.06, -0.04, -0.02, 0, 0.02].map((t) => (
            <text key={t} x={x(t)} y="194" textAnchor="middle" fill="currentColor">
              {t}
            </text>
          ))}
          {[0, 20, 40, 60].map((d) => (
            <g key={d}>
              <text x="31" y={177 - 2.5 * d} textAnchor="end" fill="currentColor">
                {d}
              </text>
              <line
                x1="40"
                x2="520"
                y1={172 - 2.5 * d}
                y2={172 - 2.5 * d}
                stroke="currentColor"
                opacity=".13"
              />
            </g>
          ))}
          {counts.map((n, i) => {
            const h = (2.5 * n) / (total * bin)
            return (
              <rect
                key={i}
                x={x(min + i * bin)}
                y={172 - h}
                width={4000 * bin}
                height={h}
                fill="currentColor"
                className="text-blue-600 dark:text-blue-300"
              />
            )
          })}
          <line x1={x(0)} x2={x(0)} y1="16" y2="172" stroke="currentColor" strokeDasharray="4 4" />
          <text x="480" y="98" fontSize="15" textAnchor="middle" fill="currentColor">
            {zh ? '可分' : 'Separable'}
          </text>
        </svg>
        <p className="text-center text-xs">
          {zh
            ? '横轴为部分转置后的最小本征值。橙色范围从零开始。'
            : 'Minimum eigenvalue after partial transpose. Orange begins at zero.'}
        </p>
      </figure>
      <DataTable
        caption={zh ? '图 4 的三种读数 · 最小本征值' : 'Fig. 4 · Three readings of the minimum eigenvalue'}
        head={[zh ? '来源' : 'Source', zh ? '数值' : 'Value', zh ? '计算方式' : 'Calculation']}
        rows={[
          [
            zh ? '论文第 4 页' : 'Paper p. 4',
            '−0.059 ± 0.008',
            zh
              ? '作者报告值，低于零超过 7 个标准差。'
              : 'Reported more than 7 standard deviations below zero.',
          ],
          [
            zh ? '图 4c 样本' : 'Fig. 4c chain',
            mean.toFixed(5) + ' ± ' + sd.toFixed(5),
            zh
              ? '逐个样本求值，均值到零的距离为 ' + (-mean / sd).toFixed(2) + ' 倍标准差。'
              : 'Average after testing each sample. The mean is ' +
                (-mean / sd).toFixed(2) +
                ' standard deviations below zero.',
          ],
          [
            zh ? '图 4a、b' : 'Fig. 4a,b',
            measured.eigen[0].toFixed(5),
            zh
              ? '对作者公布的平均矩阵求一次本征值。'
              : 'One eigenvalue calculation on the published mean matrix.',
          ],
        ]}
      />
      <p>
        {zh
          ? '最小本征值是矩阵的非线性函数，所以先平均再求值和先求值再平均可以不同。这里沿用作者绘图脚本的第 1 条链，去掉开头 10 万个样本，把剩余 90 万个样本分成 100 组显示。未经分组的均值与论文中心值略有出入，公开的绘图脚本没有说明这一小差异的来源。三种读法给出相同的纠缠判断。'
          : 'The smallest eigenvalue is nonlinear, so averaging first can change the answer. Following the plotting notebook, we discard the first 100,000 draws of chain 1 and show the remaining 900,000 in 100 bins. The unbinned mean differs slightly from the reported central value. The notebook does not resolve this small discrepancy. All three readings support entanglement.'}
      </p>
    </>
  )
}

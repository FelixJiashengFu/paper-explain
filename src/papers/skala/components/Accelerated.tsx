import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import type { Lang, PaperPageProps } from '@/data/paperTypes'
import { comparison } from '../data/accelerated'
import { chooseKernel, strongScaling, type TimeMetric } from '../engine/accelerated'

const kernels = {
  skip: { zh: '略去这一组积分', en: 'Skip this quartet' },
  single: { zh: '单精度队列', en: 'Single precision' },
  double: { zh: '双精度队列', en: 'Double precision' },
  unspecified: { zh: '恰在边界，原文未规定', en: 'Tie left unspecified' },
}

function IntegralLab({ lang, isDark }: PaperPageProps) {
  const zh = lang === 'zh'
  const [exponent, setExponent] = useState(-9)

  return (
    <div className="sk-lab">
      <h3>{zh ? '把一组积分交给哪条 GPU 队列？' : 'Which GPU queue gets the quartet?'}</h3>
      <div className="sk-pair">
        <div>
          <p>{zh
            ? 'CPU 先按角动量把递推路径相同的任务分组，再用柯西–施瓦茨不等式估算四个基函数壳层对应的积分上界 S。上界已经很小，就能省去昂贵的实际求值。'
            : 'CPU workers group shells by angular momentum so their recurrences follow the same path. A Cauchy–Schwarz bound S on each shell quartet can rule out tiny integrals before evaluation.'}</p>
          <p>{zh
            ? '默认阈值是 10⁻¹²。低于它就跳过，在 10⁻¹² 与 10⁻⁷ 之间用单精度，高于 10⁻⁷ 用双精度。试试两个端点，论文只写了严格不等式。'
            : 'Skip below 10⁻¹², use single precision between 10⁻¹² and 10⁻⁷, and use double precision above 10⁻⁷. Try both boundaries. The paper specifies strict inequalities only.'}</p>
        </div>
        <div className="flex flex-col justify-center gap-3">
          <RangeSlider
            label={zh ? '积分上界的指数 log₁₀ S' : 'Bound exponent log₁₀ S'}
            min={-15} max={-4} step={1} value={exponent} onChange={setExponent}
            size="sm" theme={isDark ? 'dark' : 'light'}
          />
          <div aria-live="polite" className="flex flex-wrap items-baseline gap-2">
            <MathFormula tex={`S=10^{${exponent}}`} />
            <strong style={{ color: 'var(--sk-accent)' }}>{kernels[chooseKernel(exponent)][lang]}</strong>
          </div>
          <p className="sk-source">{zh
            ? '图 1，pp. 7–9 · 用示例上界演示调度规则，未计算真实积分。'
            : 'Fig. 1, pp. 7–9 · A rule demonstration with a sample bound. No integrals are evaluated.'}</p>
        </div>
      </div>
    </div>
  )
}

function ScalingLab({ lang, isDark }: PaperPageProps) {
  const zh = lang === 'zh'
  const [metric, setMetric] = useState<TimeMetric>('total')
  const [gpu, setGpu] = useState('128')
  const rows = strongScaling(metric)
  const active = rows.find(row => String(row.gpu) === gpu)!
  const metricNames = {
    total: zh ? '整项任务' : 'Full job',
    scf: zh ? '单步 SCF' : 'SCF step',
    fock: zh ? '构建 Fock' : 'Fock build',
  }
  const x = (idx: number) => 38 + idx * 71
  const y = (seconds: number) => 147 - 116 * seconds / rows[0].time
  const chartLabel = zh
    ? `${metricNames[metric]}，各 GPU 数对应的实测用时（秒）`
    : `${metricNames[metric]}, reported seconds by GPU count`

  return (
    <div className="sk-lab">
      <h3>{zh ? 'GPU 增至 16 倍，能快 16 倍吗？' : 'Can 16 times as many GPUs finish 16 times faster?'}</h3>
      <p>{zh
        ? '固定泛素分子（1,231 个原子、11,577 个球谐基函数），仅改变节点数。每个节点有 8 张 A100。五次计算都用 M06-2X/def2-SVP，经过 18 步 SCF 得到相同的能量。切换计时范围，比较哪一部分最接近理想加速。'
        : 'Keep ubiquitin fixed at 1,231 atoms and 11,577 spherical basis functions. Vary the number of nodes, each with eight A100s. All five M06-2X/def2-SVP runs reached the same energy in 18 SCF steps. Switch timing scopes to see which part scales best.'}</p>
      <div className="sk-pair">
        <div>
          <h4>{chartLabel}</h4>
          <svg className="sk-chart" role="img" viewBox="0 0 360 181" aria-label={chartLabel}
            fontSize="12" textAnchor="middle" fill="var(--sk-ink)">
            <line x1="4" x2="356" y1="147" y2="147" stroke="var(--sk-line)" />
            {rows.map(({ time, gpu: count }, idx) => {
              const selected = count === active.gpu
              return (
                <g key={count}>
                  <rect x={x(idx) - 19} y={y(time)} width="38" height={147 - y(time)}
                    rx="3" fill="var(--sk-accent)" fillOpacity={selected ? 0.86 : 0.24} />
                  <text x={x(idx)} y={y(time) - 15} fontWeight={selected ? 750 : 500}>{time.toFixed(1)}</text>
                  <text x={x(idx)} y="166" fill={selected ? 'var(--sk-accent)' : 'var(--sk-muted)'}
                    fontWeight={selected ? 750 : 500}>{count}</text>
                </g>
              )
            })}
            <polyline points={rows.map((row, i) => `${x(i)},${y(row.ideal)}`).join(' ')}
              fill="none" stroke={isDark ? '#fbbf24' : '#b45309'} strokeWidth="2" strokeDasharray="5 4" />
          </svg>
          <p className="sk-source">{zh
            ? '表 4（p. 27）重绘 · 横轴为 GPU 数，柱高为耗时。虚线假设 GPU 数翻倍时耗时减半，以 8 卡为基准。'
            : 'Redrawn from Table 4 (p. 27). Bars show time against GPU count. The dashed ideal halves the 8-GPU time with each doubling.'}</p>
        </div>
        <div className="flex min-w-0 flex-col justify-center gap-3">
          <div className="sk-controls overflow-x-auto">
            <GlassTabs<TimeMetric>
              aria-label={zh ? '计时范围' : 'Timing scope'} size="sm"
              value={metric} onValueChange={setMetric}
              options={(['total', 'scf', 'fock'] as const).map(value => ({ value, label: metricNames[value] }))}
            />
          </div>
          <div className="sk-controls overflow-x-auto">
            <GlassTabs
              aria-label={zh ? 'A100 数量' : 'A100 count'} size="sm" value={gpu} onValueChange={setGpu}
              options={rows.map(row => ({ value: String(row.gpu), label: String(row.gpu) }))}
            />
          </div>
          <div aria-live="polite" className="tabular-nums">
            <div className="sk-result">{active.speedup.toFixed(2)}× · {(100 * active.efficiency).toFixed(1)}%</div>
            <p>{zh
              ? `相对于 8 卡的加速比与并行效率。用 ${gpu} 卡时，${metricNames[metric]}的实测用时为 ${active.time.toFixed(1)} s，理想值为 ${active.ideal.toFixed(2)} s。`
              : `Speedup and efficiency relative to 8 GPUs. ${metricNames[metric]} on ${gpu} GPUs took ${active.time.toFixed(1)} s against an ideal ${active.ideal.toFixed(2)} s.`}</p>
          </div>
        </div>
      </div>
      <MathFormula display tex={String.raw`S_N=\frac{T_8}{T_N},\qquad \eta_N=\frac{S_N}{N/8}`} />
      <p>{zh
        ? `据表 4 推算，${gpu} 卡时每步两项矩阵归约和一次密度矩阵广播合计 ${active.communication.toFixed(3)} s，占单步 SCF 的 ${(100 * active.scfShare).toFixed(1)}%。增加 GPU 可以分摊积分计算，但在 128 卡时，对角化与 DIIS 仍集中在主进程的单张卡上，分别耗时 3.9 和 2.5 s。`
        : `From Table 4, the two matrix reductions and density broadcast on ${gpu} GPUs take ${active.communication.toFixed(3)} s per step, or ${(100 * active.scfShare).toFixed(1)}% of SCF step time. More GPUs share the integral work. At 128 GPUs, diagonalization and DIIS still take 3.9 and 2.5 s on a single GPU at rank zero.`}</p>
      <p className="sk-source">{zh
        ? '图 3b（p. 26）与 p. 28 · 128 卡时 ERI 和 XC 积分效率为 71.3% 和 85.8%，已扣除矩阵归约通信。这里用表 4 的舍入值计算整步 SCF 效率，得到 30.9%。'
        : 'Fig. 3b (p. 26) and p. 28 · At 128 GPUs, ERI and XC efficiencies of 71.3% and 85.8% exclude matrix reduction traffic. The rounded Table 4 times give 30.9% for the full SCF step.'}</p>
    </div>
  )
}

function Benchmark({ lang }: { lang: Lang }) {
  const zh = lang === 'zh'
  const [xc, setXc] = useState<keyof typeof comparison>('M06-2X')
  return (
    <div className="sk-block">
      <h3>{zh ? '读懂单节点比较中的平均加速比' : 'What does the single-node mean speedup measure?'}</h3>
      <p>{zh
        ? '作者又取 329 个分子，用 def2-TZVPP 基组、解析 J/K 和 10⁻⁸ 的 SCF 收敛阈值比较不同软件。Accelerated DFT 在两种泛函下都全部收敛。逐对比较时，只保留双方都收敛且总能量相差小于 0.001 Hartree 的分子。'
        : 'A separate 329-molecule test used def2-TZVPP, analytic J/K and an SCF threshold of 10⁻⁸. Accelerated DFT converged in every case with both functionals. Each pair retained only shared converged results whose total energies agreed within 0.001 Hartree.'}</p>
      <div className="sk-controls">
        <GlassTabs<keyof typeof comparison> aria-label={zh ? '单节点对比泛函' : 'Single-node functional'}
          size="sm" value={xc} onValueChange={setXc}
          options={[{ value: 'M06-2X', label: 'M06-2X' }, { value: 'ωB97x', label: 'ωB97x' }]} />
      </div>
      <div className="sk-table">
        <table>
          <thead><tr>
            <th scope="col">{zh ? '参照程序' : 'Reference'}</th>
            <th scope="col">{zh ? '保留数' : 'Retained'}</th>
            <th scope="col">{zh ? '平均加速比' : 'Mean speedup'}</th>
            <th scope="col">{zh ? '最小–最大' : 'Min–max'}</th>
          </tr></thead>
          <tbody>
            {comparison[xc].map(row => (
              <tr key={row.code}>
                <th scope="row">{row.code}</th>
                <td>{row.converged} − {row.excluded} = {row.converged - row.excluded}</td>
                <td>{row.mean.toFixed(2)}×</td>
                <td>{row.low.toFixed(2)}–{row.high.toFixed(2)}×</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="sk-source">{zh
        ? '原文 pp. 21–25，表 2 与附图 S1–S2 · 保留数按收敛数减去能量筛除数推算。倍数表示 Accelerated DFT 相对参照程序的加速，附图的橙线标中位数，表 2 报均值。'
        : 'pp. 21–25, Table 2 and Figs. S1–S2 · Counts subtract energy exclusions from converged runs. Speedups are for Accelerated DFT over each reference. Orange lines in the box plots mark medians. Table 2 reports means.'}</p>
      <p>{zh
        ? '硬件配额也影响这个倍数。Accelerated DFT 使用 4 张 A100 和 96 个 CPU 核，GPU4PySCF v0.6.17 使用 1 张 A100 和 24 个 CPU 核，其余程序用 120 个 CPU 核。使用 M06-2X 时，Accelerated DFT 与 PySCF 的总能量平均绝对差为 0.028 mHartree（表 1），衡量的是两套程序的一致性。'
        : 'Resource allocations affect the ratios. Accelerated DFT used four A100s and 96 CPU cores, GPU4PySCF v0.6.17 used one A100 and 24 cores, and the CPU codes used 120 cores. The M06-2X mean absolute total-energy difference of 0.028 mHartree against PySCF in Table 1 measures agreement between implementations.'}</p>
      <p className="sk-note">{zh
        ? '与 Skala 的联系见其论文 p. 19 的代码说明。Azure 上的 Skala 自洽计算使用 Accelerated DFT 与 GauXC。这里的两组计时都早于 Skala，无法据此估计 Skala 的加速比或化学误差。'
        : 'Skala’s code statement (p. 19) identifies Accelerated DFT and GauXC as components of its Azure SCF implementation. Both timing experiments here predate Skala and cannot establish its speedup or chemical accuracy.'}</p>
    </div>
  )
}

export function Accelerated({ lang, isDark }: PaperPageProps) {
  const zh = lang === 'zh'
  return (
    <>
      <div className="sk-block">
        <h3>{zh ? '一次自洽迭代，时间花在哪里？' : 'Where does the time go in one self-consistent step?'}</h3>
        <p>{zh
          ? '自洽场（SCF）计算从一份猜测的电子密度出发。先构建 Fock 矩阵 F，对角化求出轨道，再由占据轨道更新密度，循环到前后自洽。初猜和迭代子空间直接反演法（DIIS）影响要走多少步，Ju 等人重点缩短每一步的用时。'
          : 'A self-consistent field (SCF) calculation starts with a density guess. Build the Fock matrix F, diagonalize it for orbitals, then update the density from occupied orbitals. Repeat until self-consistent. The initial guess and direct inversion in the iterative subspace (DIIS) influence the step count. Ju and colleagues target the cost of each step.'}</p>
        <MathFormula display tex={String.raw`F=H+J-c_x K+V_{\mathrm{xc}}`} />
        <p className="sk-source">{zh
          ? '据 pp. 4–6 式 (1) 简写 · H 为单电子项。这里把精确交换的负号显式写出，cₓ 为混合系数。'
          : 'Condensed from pp. 4–6, Eq. (1) · H is the one-electron term. The minus sign for exact exchange is explicit, with mixing coefficient cₓ.'}</p>
        <div className="sk-pair">
          <div>
            <h4>{zh ? '解析积分形成 J 和 K' : 'Analytic integrals build J and K'}</h4>
            <p>{zh
              ? '库仑矩阵 J 和交换矩阵 K 都要收缩电子排斥积分（ERI）。有 n 个基函数时，约 n² 个矩阵元各自要对另外两个指标求和，直接计算的工作量可达 n⁴ 量级。先筛去可忽略的积分，再分批交给 GPU。'
              : 'The Coulomb J and exchange K matrices contract electron repulsion integrals (ERIs). Each of roughly n² entries sums over two more indices for n basis functions. A direct build can require order n⁴ work. Screening before GPU batching cuts this workload.'}</p>
          </div>
          <div>
            <h4>{zh ? '网格积分形成交换关联势' : 'Grid quadrature builds the XC potential'}</h4>
            <p>{zh
              ? '图 2 用水分子展示另一种稀疏性。离原子中心很远时，高斯基函数迅速衰减。先按距离筛掉可忽略的基函数值，再分成 32 × 32 的矩阵块。整块都在阈值以下就跳过，其余按稠密块计算密度和交换关联势。'
              : 'Fig. 2 illustrates a different sparsity pattern in water. Gaussian functions decay away from their centers. A distance test prunes negligible values. Matrix products skip entire 32 × 32 tiles below threshold and use dense operations on retained tiles for the density and XC potential.'}</p>
          </div>
        </div>
        <p>{zh
          ? '论文把求解器做成云服务。以单点能为例，用户通过 Python 接口提交 QCSchema，或提交 XYZ 坐标和 JSON 参数。云端完成计算后，用户可用返回的轨道等数据在 PySCF 中重建 SCF 对象，继续分析偶极矩。'
          : 'The solver runs as a cloud service. For a single-point energy, the Python client submits either QCSchema or XYZ coordinates with JSON settings. After the run, the returned orbitals and related data can reconstruct a PySCF SCF object for dipole analysis.'}</p>
        <p className="sk-source">{zh
          ? '原文 pp. 7–18 · 电子排斥积分和网格积分见图 1–2，提交计算与后处理见代码 1–2。'
          : 'pp. 7–18 · Figs. 1–2 show the ERI and grid workflows. Listings 1–2 cover job submission and analysis.'}</p>
      </div>
      <IntegralLab lang={lang} isDark={isDark} />
      <ScalingLab lang={lang} isDark={isDark} />
      <Benchmark lang={lang} />
    </>
  )
}

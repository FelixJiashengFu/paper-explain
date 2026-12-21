import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import type { PaperPageProps } from '@/data/papers'
import { firstSmallGap, waterBenchmark, type GPU, type WaterTask } from '../engine/pyscf'

function WaterLab({ lang, isDark }: PaperPageProps) {
  const zh = lang === 'zh'
  const [device, setDevice] = useState<GPU>('H100')
  const [task, setTask] = useState<WaterTask>('scf')
  const [cycles, setCycles] = useState(10)
  const rows = waterBenchmark(device, task, cycles)
  const best = rows.reduce((a, b) => a.speedup >= b.speedup ? a : b)
  const peak = best.speedup.toFixed(2)
  const taskName = task === 'scf' ? (zh ? '平均一次 SCF 迭代' : 'One average SCF iteration')
    : task === 'gradient' ? (zh ? '一次核梯度' : 'One nuclear gradient')
    : (zh ? cycles + ' 次 SCF 迭代与一次核梯度' : cycles + ' SCF iterations and one nuclear gradient')
  const tableLabel = task === 'combined'
    ? (zh ? '推算合计耗时' : 'Estimated total time')
    : (zh ? '原表耗时' : 'Reported times')

  return (
    <div className="sk-lab">
      <h3>{zh ? '水分子越多，GPU 加速比就越高吗？' : 'Does a larger water cluster always mean a larger GPU speedup?'}</h3>
      <p>{zh
        ? '选一块显卡，再切换计算任务。表 I 给出每次自洽场（SCF）迭代的平均耗时和核梯度耗时。前者更新电子状态，后者描述原子核移动时能量如何变化。'
        : 'Choose a GPU and a task. Table I times an average self-consistent field (SCF) iteration, which updates the electronic state, and a nuclear gradient, which measures how the energy changes as nuclei move.'}</p>
      <div className="sk-controls">
        <GlassTabs<GPU>
          aria-label={zh ? '水簇计算显卡' : 'Water cluster GPU'}
          size="sm" value={device} onValueChange={setDevice}
          options={[{ value: 'H100', label: 'H100' }, { value: 'A100', label: 'A100' }]}
        />
        <GlassTabs<WaterTask>
          aria-label={zh ? '水簇计算任务' : 'Water cluster task'}
          size="sm" value={task} onValueChange={setTask}
          options={[
            { value: 'scf', label: 'SCF' },
            { value: 'gradient', label: '∇E', 'aria-label': zh ? '核梯度' : 'Nuclear gradient' },
            { value: 'combined', label: zh ? '合计' : 'Sum' },
          ]}
        />
      </div>
      {task === 'combined' && (
        <div>
          <RangeSlider size="sm" min={1} max={30} step={1} value={cycles} onChange={setCycles} theme={isDark ? 'dark' : 'light'}
            label={zh ? '假设的 SCF 迭代次数 n' : 'Assumed SCF iterations n'} />
          <MathFormula tex="T(n)=n\\,t_{\\rm SCF}+t_{\\nabla E}" display />
          <p className="sk-source">{zh
            ? '审读推导 · 假设两端迭代次数相同。各自先加总再相除，未另计初始化、传输与重试开销。'
            : 'Derived estimate · Assume equal iteration counts. Sum times on each device before dividing. No extra setup, transfer or retry time is included.'}</p>
        </div>
      )}
      <div className="sk-pair">
        <div>
          <h4>{zh ? '加速比 · CPU 耗时 ÷ GPU 耗时' : 'Speedup · CPU time ÷ GPU time'}</h4>
          <svg className="sk-chart" viewBox="0 0 334 182" role="img" aria-label={taskName + ' · ' + device + ' · ' + rows.map(r => r.water + ' H₂O ' + r.speedup.toFixed(2) + '×').join(', ')}>
            <g fontSize="12" fill="var(--sk-muted)" textAnchor="middle">
              <text x="22" y="15">H₂O</text>
              {[0, 10, 20, 30].map(tick => (
                <g key={tick}>
                  <text x={48 + tick * 7} y="15">{tick}×</text>
                  <path d={'M' + (48 + tick * 7) + ' 23v151'} stroke="var(--sk-line)" />
                </g>
              ))}
            </g>
            {rows.map((r, i) => (
              <g key={r.water} transform={'translate(0 ' + (39 + i * 30) + ')'} fill="var(--sk-ink)" fontSize="13">
                <text x="35" y="4" textAnchor="end">{r.water}</text>
                <rect x="48" y="-6" width={r.speedup * 7} height="12" rx="4" fill="var(--sk-accent)" opacity={r === best ? 1 : 0.58} />
                <text x="329" y="4" textAnchor="end" fontWeight={r === best ? 750 : 500}>{r.speedup.toFixed(2)}×</text>
              </g>
            ))}
          </svg>
        </div>
        <div>
          <h4>{tableLabel} · {taskName}</h4>
          <div className="sk-table">
            <table className="tabular-nums" aria-label={tableLabel + ' · ' + taskName}>
              <thead>
                <tr><th>H₂O</th><th>{zh ? '基函数个数' : 'Basis size'}</th><th>CPU (s)</th><th>{device} (s)</th></tr>
              </thead>
              <tbody>
                {rows.map(r => (
                  <tr key={r.water} style={r === best ? { color: 'var(--sk-accent)', fontWeight: 700 } : undefined}>
                    <th scope="row">{r.water}</th><td>{r.basis}</td><td>{r.cpu.toFixed(2)}</td><td>{r.gpu.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <p aria-live="polite">
        <strong>{zh ? '五组中加速比最高的是 ' : 'Peak speedup among these five sizes occurs at '}{best.water} H₂O</strong>
        {' · '}{best.cpu.toFixed(2)} s ÷ {best.gpu.toFixed(2)} s ≈ <strong>{peak}×</strong>{zh ? '。' : '.'}
        {' '}{zh
          ? '在 512 个水分子时，GPU 耗时的相对增幅超过了 CPU，加速比随之回落。'
          : 'At 512 waters, GPU time increases proportionally more than CPU time from the preceding size, so the ratio falls.'}
      </p>
      <p className="sk-source">{zh
        ? '原文 · 表 I，第 9 页。多重网格 FFTDF、限制性 KS、PBE、GTH-TZV2P 基组、GTH-PADE 赝势，截断能 140 a.u.。PySCF 用 Intel Cascade Lake 8276 的 28 核，GPU4PySCF 用 80 GB 显卡。'
        : 'Source · Table I, p. 9. Multigrid FFTDF, restricted KS, PBE, GTH-TZV2P basis, GTH-PADE pseudopotential, 140 a.u. cutoff. PySCF used 28 Intel Cascade Lake 8276 cores and GPU4PySCF used an 80 GB GPU.'}</p>
      <p className="sk-note">{zh
        ? '表 IV（第 28 页）列出的密度拟合 DFT 超过 1,000 倍，是作者对 A100 的概略估计。表 I 有具体基组、体系和 CPU 基线。两表都没有给出 Skala 的加速比。'
        : 'Table IV (p. 28) gives a broad A100 estimate above 1,000× for density-fitted DFT. Table I specifies the basis, systems and CPU baseline. Neither table measures Skala speedups.'}</p>
    </div>
  )
}

function RetryLab({ lang, isDark }: PaperPageProps) {
  const zh = lang === 'zh'
  const [beta, setBeta] = useState(110)
  const steps = [[120, 70], [80, beta]] as const
  const trigger = firstSmallGap(steps)
  return (
    <div className="sk-lab">
      <h3>{zh ? 'Skala 的 SCF 失败后，何时尝试能级平移？' : 'When does a failed Skala SCF attempt trigger a level shift?'}</h3>
      <p>{zh
        ? '在 Skala 的 PySCF 评测中，若常规迭代和阻尼加 DIIS 都未收敛，程序会回看上次尝试的 HOMO–LUMO 能隙。必须在同一步里，两个自旋通道的能隙都小于 0.1 Eₕ（100 mEₕ）。'
        : 'In the Skala evaluation with PySCF, if the initial run and damped DIIS fail, the solver checks the HOMO–LUMO gaps in the preceding attempt. Both spin channels must fall below 0.1 Eₕ (100 mEₕ) in the same iteration.'}</p>
      <div className="sk-pair">
        <div>
          <h4>{zh ? '示例能隙 · 其余步均未达条件' : 'Example gaps · no other step qualifies'}</h4>
          <div className="sk-table">
            <table aria-label={zh ? '两次迭代的自旋能隙示例' : 'Example spin gaps in two iterations'}>
              <thead><tr><th>{zh ? '迭代' : 'Step'}</th><th>α (mEₕ)</th><th>β (mEₕ)</th></tr></thead>
              <tbody>{steps.map(([a, b], i) => (
                <tr key={i} style={trigger === i ? { color: 'var(--sk-accent)', fontWeight: 700 } : undefined}>
                  <th scope="row">{i + 1}</th><td>{a}</td><td>{b}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        </div>
        <div>
          <RangeSlider label={zh ? '第 2 步 β 能隙（mEₕ）' : 'Step 2 · β gap (mEₕ)'}
            size="sm" min={40} max={160} step={1} theme={isDark ? 'dark' : 'light'} value={beta} onChange={setBeta} />
          <p aria-live="polite"><strong>{trigger >= 0
            ? (zh ? '第 2 步满足条件，尝试平移 0.1 Eₕ。' : 'Step 2 qualifies. Try a 0.1 Eₕ level shift.')
            : (zh ? '跳过能级平移，尝试二阶求解器。' : 'Skip level shifting and try the second-order solver.')}</strong>
            {' '}{trigger >= 0
              ? (zh ? '若仍失败，再检查条件，依次考虑 0.3 和 0.5 Eₕ。' : 'After each failure, check the condition again before trying 0.3 then 0.5 Eₕ.')
              : beta === 100
                ? (zh ? '按原文的“小于”判断，恰好 100 mEₕ 时不触发。' : 'The paper says “below”, so a gap of exactly 100 mEₕ does not qualify here.')
                : (zh ? '两个通道在不同迭代步出现小能隙，仍不满足条件。试把滑块拖到 99。' : 'Small gaps in different iterations do not qualify. Try moving the slider to 99.')}</p>
        </div>
      </div>
      <p className="sk-source">{zh
        ? '跨篇推导 · Skala 附录 D.4，表 3，第 40–41 页。示例只重演一次决策，未运行量子化学计算。原文 2,734 个结构中，Skala-1.1 首轮收敛率为 98.87%，仍有 0.18% 需人工处理。'
        : 'Cross-paper exercise · Skala Appendix D.4, Table 3, pp. 40–41. The example traces one decision without running quantum chemistry. Across 2,734 structures, Skala-1.1 converged on the first attempt in 98.87% of cases and required manual intervention in 0.18%.'}</p>
    </div>
  )
}

export function PySCF({ lang, isDark }: PaperPageProps) {
  const zh = lang === 'zh'
  return (
    <>
      <div className="sk-block">
        <h3>{zh ? '一套自洽场程序怎样接入新泛函？' : 'How can an SCF program use a new functional?'}</h3>
        <p>{zh
          ? '从 2015 年的 1.0 到综述撰写时的 2.12，PySCF 将计算拆成可组合的 Python 函数，用 C 加速耗时环节。常用方法留在核心库，实验功能在 pyscf-forge 中开发。GPU4PySCF 优化部分计算，PySCFAD 则让一部分方法可以自动求导。'
          : 'From its first stable release in 2015 to version 2.12 at the time of the review, PySCF grew around small Python functions with performance-critical work in C. Common methods live in the core, experiments in pyscf-forge. GPU4PySCF accelerates selected computations and PySCFAD makes a subset differentiable.'}</p>
        <p>{zh
          ? 'Skala 的非局域运算要让多个网格点交换信息。作者在 PySCF 中直接接入已训练的模型权重。由占据轨道构造密度矩阵 Γ，再用它生成网格特征。Skala 给出交换关联能，把它与其他能量项相加，对 Γ 求导便得到更新轨道所需的 Fock 矩阵。'
          : 'Skala needs information from multiple grid points at once. Its authors connected the trained checkpoint directly to PySCF. Occupied orbitals define the density matrix Γ, which supplies grid features. Add Skala’s exchange–correlation energy to the other energy terms, then differentiate the total with respect to Γ to obtain the Fock matrix for the orbital update.'}</p>
        <MathFormula tex="\\Gamma=C_{\\rm occ}C_{\\rm occ}^{\\mathsf T},\\qquad F=\\frac{\\partial E_{\\rm tot}}{\\partial\\Gamma}" display />
        <p className="sk-source">{zh
          ? '原文 · 综述第 7–8、26–31 页介绍框架。接入方式与上式的简化自旋记法见 Skala 第 11、19、42 页。综述未直接讨论 Skala。'
          : 'Sources · The review describes the framework on pp. 7–8 and 26–31. The integration and spin-suppressed notation come from Skala, pp. 11, 19 and 42. The review itself does not discuss Skala.'}</p>
        <p className="sk-note">{zh
          ? '与第二篇的联系 · PySCF 支持 QCSchema 输入（综述第 31 页）。读入 TAE25 分子时，要保留以 bohr 表示的坐标、电荷和自旋多重度。数据集中的 W1-F12 参考值由 Molpro 2024.1 计算（TAE25 第 5 页）。'
          : 'Link to chapter 2 · PySCF accepts QCSchema inputs (review, p. 31). Preserve the coordinates in bohr, charge and spin multiplicity when reading TAE25 molecules. Molpro 2024.1 produced the W1-F12 reference values (TAE25, p. 5).'}</p>
      </div>
      <WaterLab lang={lang} isDark={isDark} />
      <div className="sk-block">
        <h3>{zh ? '从原图看，换计算方法还会改变什么？' : 'What else changes when the method changes?'}</h3>
        <div className="sk-pair">
          <div>
            <h4>{zh ? '从局域轨道到红外光谱' : 'From local orbitals to IR spectra'}</h4>
            <p>{zh
              ? '局域自然轨道法把大体系分成重叠片段，截去贡献小的轨道，逐片求解耦合簇方程。图 3 用 LNO-CCSD(T) 区分质子化水六聚体的两种构型。看峰高前要留意，计算谱在 2,000 cm⁻¹ 以下的强度放大了三倍。'
              : 'Local natural orbitals split a system into overlapping fragments. Truncating each orbital space reduces the coupled-cluster problem. Figure 3 compares two protonated water hexamer conformers with LNO-CCSD(T). The calculated intensities below 2,000 cm⁻¹ are tripled for display.'}</p>
            <p className="sk-source">{zh ? '原文 · 第 13–15 页，图 3' : 'Source · pp. 13–15, Fig. 3'}</p>
          </div>
          <div>
            <h4>{zh ? '从能量到分子运动' : 'From energies to nuclear motion'}</h4>
            <p>{zh
              ? '当两个电子态相遇时，要描述原子如何运动，还需知道能量对核坐标的导数和态间耦合。图 5 展示呋喃的两张激发态势能面。另看表 III 的多参考方法，L-PDFT 能量支持到 meta-GGA，梯度只到 GGA，未提供非绝热耦合。'
              : 'Near a crossing, nuclear dynamics can require both energy derivatives and couplings between states. Figure 5 shows two excited-state surfaces of furan. For a separate multireference example, Table III lists L-PDFT energies through meta-GGA, gradients through GGA and no nonadiabatic couplings.'}</p>
            <p className="sk-source">{zh ? '原文 · 第 19 页图 5，第 24 页表 III' : 'Source · p. 19, Fig. 5 and p. 24, Table III'}</p>
          </div>
        </div>
      </div>
      <RetryLab lang={lang} isDark={isDark} />
    </>
  )
}

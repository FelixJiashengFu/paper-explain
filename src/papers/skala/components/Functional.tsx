import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { GlassButton } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import type { Lang, PaperPageProps } from '@/data/paperTypes'
import { subsets } from '../data/benchmarks'
import { benchmark, probe, probeRadius, radialShape } from '../engine/functional'

function GridLab({ lang, isDark }: PaperPageProps) {
  const zh = lang === 'zh'
  const [channel, setChannel] = useState(6)
  const [r, setR] = useState(2.2)
  const [rho, setRho] = useState(0.25)
  const { down, up, gate, response, peak, scale } = probe(channel, r, rho)
  const theme = isDark ? 'dark' : 'light'
  const x = (radius: number) => 31 + 50 * radius
  const y = (value: number) => 155 - 116 * value
  const line = Array.from({ length: 201 }, (_, i) => {
    const r = i * 0.03
    return x(r) + ',' + y(radialShape(r, scale)).toFixed(2)
  }).join(' ')
  const gold = isDark ? '#fbbf24' : '#ab5100'
  return (
    <div className="sk-lab">
      <h3>{zh ? '移动一个网格点，另一个点能感受到吗？' : 'Can one grid point sense a change at another?'}</h3>
      <p>{zh
        ? '在同一原子的子网格上，给源点 k 加一个单位扰动。只做逐点运算时，另一个点 i 的响应为零。现在让信号经过原子中心再传回半径为 1.4 a₀ 的探测点。试着把源点推向原子核，或提高探测点处的电子密度。'
        : 'Perturb a source point k by one unit. Pointwise processing gives no response at a distinct point i. Route the signal through their shared atomic center to a probe at 1.4 a₀. Move the source toward the nucleus or raise the density at the probe.'}</p>
      <div className="sk-pair">
        <div>
          <RangeSlider theme={theme} label={zh ? '径向通道 c' : 'Radial channel c'} min={1} max={16} value={channel} onChange={setChannel} />
          <RangeSlider theme={theme} label={(zh ? '源点半径' : 'Source radius') + ' · ' + r.toFixed(2) + ' a₀'} min={0} max={6} step={0.05} value={r} onChange={setR} showValue={false} />
          <RangeSlider theme={theme} label={(zh ? '探测点密度' : 'Probe density') + ' · ' + rho.toFixed(2) + ' a₀⁻³'} min={0} max={5} step={0.05} value={rho} onChange={setRho} showValue={false} />
          <div className="sk-controls">
            <GlassButton size="sm" onClick={() => { setChannel(6); setR(2.2); setRho(0.25) }}>{zh ? '复位' : 'Reset'}</GlassButton>
            <GlassButton size="sm" onClick={() => setR(0)}>{zh ? '移到原子核' : 'At the nucleus'}</GlassButton>
          </div>
        </div>
        <div>
          <svg viewBox="0 0 352 190" className="sk-chart" role="img" aria-label={zh ? '归一化径向基函数，圆点为源点，菱形为探测点' : 'Normalized radial basis with circular source and diamond probe'}>
            <g fontSize="12" fill="var(--sk-muted)">
              <text x="31" y="17" fill="var(--sk-accent)">● {zh ? '源点 k' : 'Source k'}</text>
              <text x="151" y="17" fill={gold}>◆ {zh ? '探测点 i' : 'Probe i'}</text>
              {[0, 0.5, 1].map(v => <g key={v}>
                <path d={'M31 ' + y(v) + 'H331'} stroke="var(--sk-line)" />
                <text x="23" y={y(v)+4} textAnchor="end">{v}</text>
              </g>)}
              {[0,1,2,3,4,5,6].map(v => <text key={v} x={x(v)} y="174" textAnchor="middle">{v}</text>)}
              <text x="183" y="188" textAnchor="middle">r / a₀</text>
            </g>
            <polygon points={'31,155 ' + line + ' 331,155'} fill="var(--sk-accent)" opacity=".09" />
            <polyline points={line} fill="none" stroke="var(--sk-accent)" strokeWidth="2.6" />
            <path d={'M' + x(r) + ' 155 V' + y(down)} stroke="var(--sk-accent)" strokeDasharray="3 3" />
            <circle cx={x(r)} cy={y(down)} r="5" fill="var(--sk-accent)" />
            <path d={'M' + x(probeRadius) + ' ' + (y(up)-6) + 'l6 6 -6 6 -6 -6Z'} stroke={gold} strokeWidth="2" fill="none" />
          </svg>
          <p className="sk-source">{zh ? '归一化径向权重' : 'Normalized radial weight'} · s = {scale.toFixed(3)} a₀ · {zh ? '峰值位置' : 'peak at'} {peak.toFixed(3)} a₀</p>
        </div>
      </div>
      <div className="sk-note" aria-live="polite">
        <strong>{zh ? '相对响应' : 'Relative response'}</strong>　<span className="sk-result">{(100 * response).toFixed(2)}%</span>
        <p>{zh ? '源点投影 × 探测点回投 × 密度抑制' : 'Source projection × probe projection × density gate'} ≈ {down.toFixed(3)} × {up.toFixed(3)} × {gate.toFixed(3)}</p>
      </div>
      <MathFormula display tex="u=\frac{r^2}{2s_c^2},\quad b_c(r)=u\,e^{1-u}" />
      <MathFormula display tex="R=b_c(r_k)\,b_c(r_i)\,e^{-\rho_i}" />
      <p>{zh
        ? '式 (18) 中的 r² 在核处为零，高斯项在远处衰减。对 u e⁻ᵘ 求导，峰值出现在 u = 1，即 r = √2 s。每个通道除以自己的峰值后得到 b。式 (17) 还会在高密度区压低回传信号。'
        : 'The r² factor in Eq. (18) vanishes at the nucleus. The Gaussian decays at long range. Differentiating u exp(−u) gives a peak at u = 1, or r = √2 s. Divide by each channel’s own maximum to obtain b. Equation (17) further attenuates the returning signal in dense regions.'}</p>
      <p className="sk-source">{zh
        ? '教学推导 · pp. 31–32，式 (13)、(15)、(17)、(18)。16 个尺度在 0.3023 到 2.192 a₀ 等距分布。演示仅保留一个标量通道，省略角向、求积权重与学习参数。百分数表示归一化响应，不能当作能量或模型输出。'
        : 'Teaching derivation · pp. 31–32, Eqs. (13), (15), (17), (18). The 16 scales span 0.3023 to 2.192 a₀ uniformly. This scalar example omits angular terms, quadrature weights and learned parameters. The percentage represents a normalized response only.'}</p>
    </div>
  )
}

const families = {
  zh: ['基本性质', '反应能', '势垒', '分子间作用', '分子内作用'],
  en: ['Properties', 'Reactions', 'Barriers', 'Intermolecular', 'Intramolecular'],
}

function BenchmarkLab({ lang }: { lang: Lang }) {
  const zh = lang === 'zh'
  const [id, setId] = useState('all')
  const { ranking, difference, rank, worst } = benchmark(id)
  const metric = id === 'all' ? 'WTMAD-2' : 'MAE'
  const options = [
    { value: 'all', label: 'GMTKN55 · WTMAD-2' },
    ...subsets.map(row => ({ value: row.id, label: row.id + ' · ' + families[lang][row.group] })),
  ]
  return (
    <div className="sk-lab">
      <h3>{zh ? '总分最低，哪些题仍然会失手？' : 'Where does the overall winner struggle?'}</h3>
      <div className="sk-pair">
        <div className="dark:[&_[data-glass-popup]]:text-white">
          <GlassSelect label={zh ? '表 1 · 选择总分或子集' : 'Table 1 · Total or subset'} className="w-full" value={id} options={options} onValueChange={v => setId(v ?? 'all')} />
          <div className="sk-controls">
            {['all', 'MB16-43', 'BH76', 'SIE4x4'].map(value =>
              <GlassButton key={value} size="sm" onClick={() => setId(value)} aria-pressed={value === id}>{value === 'all' ? (zh ? '总分' : 'Overall') : value}</GlassButton>)}
          </div>
          <p aria-live="polite"><strong>Skala-1.1 · {zh ? '排名' : 'Rank'} {rank}/8</strong><br />
            {zh ? '与 ωB97M-V 相比，误差' : 'Error vs ωB97M-V is '}
            {difference === 0 ? (zh ? '相同。' : 'equal.') : (zh ? (difference > 0 ? '低 ' : '高 ') : (difference > 0 ? 'lower by ' : 'higher by ')) + Math.abs(difference).toFixed(2) + ' kcal/mol.'}
          </p>
          <p>{zh
            ? '表中八种泛函里，Skala 在 32 个子集上排第一。试试人工分子分解能 MB16-43，再看势垒 BH76 和自相互作用误差 SIE4x4。后两组都是 M06-2X 的误差更低。'
            : 'Skala leads on 32 of 55 subsets among the eight methods. Try artificial molecule decomposition (MB16-43), barriers (BH76) and self-interaction error (SIE4x4). M06-2X beats Skala in both of the latter cases.'}</p>
        </div>
        <div>
          <h4>{id === 'all' ? 'GMTKN55' : id} · {metric} (kcal/mol) ↓</h4>
          <svg className="sk-chart" viewBox="0 0 350 240" role="img" aria-label={metric + ' · ' + ranking.map(row => row.name + ' ' + row.error.toFixed(2)).join(', ')}>
            {ranking.map(({name, error}, i) => {
              const ours = name === 'Skala-1.1'
              return <g key={name} transform={'translate(0 ' + (17 + i * 29.5) + ')'} fontSize="13" fontWeight={ours ? 750 : 500} fill="var(--sk-ink)">
                <text x="0" y="4">{name}</text>
                <rect x="85" y="-6" width={201 * error / worst} height="12" rx="4" fill={ours ? 'var(--sk-accent)' : 'var(--sk-muted)'} opacity={ours ? 1 : .54} />
                <text x="348" y="4" textAnchor="end">{error.toFixed(2)}</text>
              </g>
            })}
          </svg>
        </div>
      </div>
      <p className="sk-source">{zh
        ? '原文 · p. 6 表 1。总分取原表 WTMAD-2，子集列出未加权 MAE，直接平均各行无法还原总分。条长按当前最大值缩放，同分按两位小数并列。Skala 使用 B3LYP 参数的 D3(BJ)，M06-2X 用 D3(0)，带 -V 的方法用 VV10（p. 40）。'
        : 'Source · Table 1, p. 6. The total is the published WTMAD-2. Subset MAEs are unweighted and cannot simply be averaged to recover it. Bars rescale to the displayed maximum. Ties use rounded values. Skala uses D3(BJ) with B3LYP parameters, M06-2X uses D3(0), and -V methods use VV10 (p. 40).'}
      </p>
      <p className="sk-note">{zh
        ? '读表核查 · 第 46 页表 6 的 C₂ 行把 Skala 和 ωB97M-V 的误差分别列为 9.60、31.39。按表头 |b| − |a| 应得 +21.79，印刷值是 −21.79。两列原始误差仍表明 Skala 更准，两者都偏离参照值超过 9 kcal/mol。'
        : 'Table check · In the C₂ row of Table 6 (p. 46), the two errors are 9.60 and 31.39. The heading |b| − |a| gives +21.79 while the table prints −21.79. The raw errors still favor Skala, though both miss the reference by more than 9 kcal/mol.'}</p>
    </div>
  )
}

export function Functional({ lang, isDark }: PaperPageProps) {
  const zh = lang === 'zh'
  return <>
    <div className="sk-block">
      <h3>{zh ? '模型到底学了总能量中的哪一项？' : 'Which part of the energy does Skala learn?'}</h3>
      <p>{zh
        ? '在固定核位置下，电子总能量包括外势能、经典库仑排斥、非相互作用动能和交换关联能。Skala 学的是最后一项。把积分换成网格求和，每个点的局域交换能密度乘以网络给出的增强因子 f，再乘以体积权重 w。'
        : 'At fixed nuclei, electronic energy combines the external potential term, classical Coulomb repulsion, noninteracting kinetic energy and exchange-correlation energy. Skala learns the last term. On a grid, multiply the local exchange energy density by the network’s enhancement factor f and quadrature weight w.'}</p>
      <MathFormula display tex="E_{\rm el}=V_{\rm ext}+E_{\rm H}+T_s+E_{\rm xc}^{\theta}" />
      <MathFormula display tex="E_{\rm xc}^{\theta}\approx -\frac34\!\left(\frac6\pi\right)^{1/3}\sum_i w_i f_i\!\sum_{\sigma=\uparrow,\downarrow}\rho_{i\sigma}^{4/3}" />
      <div className="sk-pair">
        <div>
          <h4>{zh ? '从 7 个输入到 256 维' : 'From 7 inputs to 256 features'}</h4>
          <p>{zh
            ? '两个自旋通道各提供密度、梯度范数和动能密度 τ，再加总密度梯度的范数。先对每个分量取 log(x + 10⁻⁵)，再把自旋次序对调，用同一个网络算两次再平均，这样交换 ↑ 和 ↓ 不会改变结果。'
            : 'Each spin contributes a density, a gradient norm and a kinetic energy density τ. The seventh input is the norm of the total density gradient. Apply log(x + 10⁻⁵) to each input. Average two evaluations of the same network with reversed spin order, so swapping ↑ and ↓ gives the same result.'}</p>
        </div>
        <div>
          <h4>{zh ? '同一个原子中心，往返三层' : 'Three passes through atomic centers'}</h4>
          <p>{zh
            ? '每一层压到 16 个通道，用径向基和 ℓ = 0–3 球谐函数把网格信息汇入所属原子中心。混合和对称缩并后传回该原子的网格。跨原子信息来自全分子电子密度。'
            : 'Each layer projects to 16 channels. Radial functions and ℓ = 0–3 spherical harmonics collect information at the parent atom. Mixing and symmetric contraction send it back to that atom’s grid. Density features carry information about the full molecule.'}</p>
        </div>
      </div>
      <p>{zh
        ? '最后将每个点的输出 z 映射到 0 与 2 之间。若 z = 0，则 f = 1，式子退化为局域密度近似的交换能。训练和测试中另加固定的 D3 色散修正。'
        : 'Each final logit z maps to a factor between 0 and 2. At z = 0, f = 1 and the expression reduces to LDA exchange. A separate fixed D3 dispersion correction enters training and evaluation.'}</p>
      <MathFormula display tex="f_i=\frac{2}{1+\exp(-z_i/2)}" />
      <p className="sk-source">{zh ? '原文 · 图 1（p. 2）、扩展图 5（p. 22）、附录 A.1–A.5（pp. 29–33），式 (2)–(22)。' : 'Source · Fig. 1 (p. 2), Extended Data Fig. 5 (p. 22), Appendix A.1–A.5 (pp. 29–33), Eqs. (2)–(22).'}</p>
    </div>
    <GridLab lang={lang} isDark={isDark} />
    <div className="sk-block">
      <h3>{zh ? '预训练学能量，微调时让密度也跟着变' : 'Learning energies, then letting the density respond'}</h3>
      <p>{zh
        ? '预训练先固定 B3LYP 密度，保留其余能量项，用网络替换 XC。对每个反应按化学计量数 c 求能量差，用波函数方法的参照值监督。分母让相同的绝对误差在小能量差反应中得到更高权重，并避免在零点发散。'
        : 'Pretraining fixes B3LYP densities and replaces the XC term while preserving the other contributions. Stoichiometric coefficients c turn total energies into reaction energies. Wavefunction calculations supply the reference values. The denominator gives the same absolute error more weight for smaller reference energies and stays finite at zero.'}</p>
      <MathFormula display tex="\Delta E=\sum_M c_M E_M,\quad L=\mathbb E\!\left[\frac{(\Delta E-\Delta E_{\rm ref})^2}{10^{-4} E_h+|\Delta E_{\rm ref}|}\right]" />
      <p>{zh
        ? '微调用 Skala 自己生成的自洽密度再训练 20,000 步。若占据轨道 C* 已在约束下达到可微的能量最小值，轨道沿允许方向的一阶变化对能量没有贡献，因此对模型参数 θ 求导时可固定 C*。未收敛时，这个论证不能直接套用。'
        : 'Fine-tuning uses self-consistent densities for 20,000 steps. At a differentiable constrained minimum C* of the occupied orbitals, their allowed first-order variations contribute zero to the energy change. The parameter derivative can therefore hold C* fixed. This argument requires stationarity.'}</p>
      <MathFormula display tex="\frac{d}{d\theta}\min_C E^\theta(C)=\left.\partial_\theta E^\theta(C)\right|_{C=C^*}" />
      <p className="sk-source">{zh
        ? '原文 · pp. 35–38，式 (29)–(31)、(35)–(36)。扩展图 6 的 475,165 条记录经测试集去重和验证集留出后，409,424 条参与训练。部分内部数据未公开（p. 18，§7.3）。'
        : 'Source · pp. 35–38, Eqs. (29)–(31), (35)–(36). Extended Data Fig. 6 reports 475,165 entries and 409,424 training labels after overlap removal and validation splits. Several internal datasets remain private (§7.3, p. 18).'}</p>
    </div>
    <BenchmarkLab lang={lang} />
    <div className="sk-block">
      <h3>{zh ? '能量、密度和计算成本，要分开检验' : 'Three different checks on the model'}</h3>
      <div className="sk-table">
        <table>
          <thead><tr><th>{zh ? '原图' : 'Figure'}</th><th>{zh ? '看到什么' : 'Observation'}</th><th>{zh ? '解读边界' : 'Scope'}</th></tr></thead>
          <tbody>
            <tr><th>2a · p. 7</th><td>{zh ? '保留非局域分支，平均 WTMAD-2 约减半。' : 'Nonlocal layers roughly halve mean WTMAD-2.'}</td><td>{zh ? '5 个种子，Diet GMTKN55 的 100 个反应。' : 'Five seeds on 100 Diet GMTKN55 reactions.'}</td></tr>
            <tr><th>3 · p. 9</th><td>{zh ? '151 个结构的偶极矩正则化 RMSE 为 4.43%。' : 'Regularized dipole RMSE is 4.43% on 151 structures.'}</td><td>{zh ? '偶极矩只检验密度的一个矩。前约 2,000 步仅统计收敛者。' : 'Dipoles probe one moment of the density. Early results through about 2,000 steps include only converged cases.'}</td></tr>
            <tr><th>4 · p. 10</th><td>{zh ? 'A100 上 Skala 与 r²SCAN 的 XC 耗时相差在 30% 以内。' : 'On A100, Skala XC time is within 30% of r²SCAN.'}</td><td>{zh ? 'GauXC，def2-TZVP，GM3。预热 3 次后取 5 次最短耗时，不计库仑矩阵和对角化。' : 'GauXC, def2-TZVP, GM3. Minimum of five runs after three warmups. Excludes Coulomb build and diagonalization.'}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="sk-note">{zh
        ? '把图 2b 与图 14 对读。仅用 TAE25 训练时，多种原子的相关动能为负。用完整数据训练后，其值接近纯 KS 参照。附录 E.4 说明广义 KS 对动能与 XC 的划分有自由度，因此这个观察不能证明对任意体系都满足正性。'
        : 'Compare Figs. 2b and 14. Training only on TAE25 gives negative kinetic correlation energies for many atoms. With the full data the values approach pure KS references. Appendix E.4 explains the freedom to partition kinetic and XC energies in generalized KS, so the observation does not establish universal positivity.'}</p>
    </div>
  </>
}

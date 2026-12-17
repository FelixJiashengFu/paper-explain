import { useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/paperTypes'
import { JACOB_LADDER_RUNGS, ML_INTEGRATION_LEVELS } from '../data/mldftData'

type FoundationTab = 'dft-classical' | 'ml-paradigms'

export function FoundationsAndMlPathsSection({
  lang,
  isDark,
}: {
  lang: Lang
  isDark: boolean
}) {
  const zh = lang === 'zh'
  const [tab, setTab] = useState<FoundationTab>('dft-classical')

  return (
    <section id="burke-foundations" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh
                ? '02 · 理论奠基与方法谱系（Secs. 2–4.2）'
                : '02 · Foundations & Method Taxonomy (Secs. 2–4.2)'}
            </p>
            <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {zh
                ? '从百年人类泛函构造到机器学习三层级接入范式'
                : 'From a Century of Analytical Functionals to Three Levels of ML Integration'}
            </h2>
          </div>

          <GlassTabs<FoundationTab>
            aria-label={zh ? '理论与机器学习标签页' : 'Theory and ML tabs'}
            value={tab}
            onValueChange={setTab}
            size="sm"
            options={[
              {
                value: 'dft-classical',
                label: zh ? 'DFT 与经典解析泛函' : 'DFT & Analytical Rungs',
              },
              {
                value: 'ml-paradigms',
                label: zh ? 'ML 三层级与回归架构' : '3 ML Levels & Regressors',
              },
            ]}
          />
        </div>

        {tab === 'dft-classical' ? (
          <div className="mt-6 flex flex-col gap-5">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh
                    ? '1. Hohenberg–Kohn 变分与 Levy–Lieb 泛函（Eqs. 3–7）'
                    : '1. Hohenberg–Kohn Variational Principle & Levy–Lieb F[n] (Eqs. 3–7)'}
                </h3>
                <MathFormula
                  display
                  tex={String.raw`E[n, V_{\text{ion}}] \equiv F[n] + \int d\mathbf{r}\, n(\mathbf{r}) V_{\text{ion}}(\mathbf{r}) \ge E_{\text{GS}}[V_{\text{ion}}], \qquad F[n] \equiv \min_{\Psi \to n} \langle \Psi | \hat{T}_e + \hat{U}_{ee} | \Psi \rangle`}
                />
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {zh
                    ? 'DFT 将 4M 维多体波函数压缩为三维标量密度 n(r)。通用泛函 F[n] 完全不依赖于离子外势 V_ion(r)，其欧拉方程 δF/δn(r) + V_ion(r) = 0 在固定粒子数下给出基态密度——输入空间标量场 V_ion(r)，输出空间标量场 n(r)。'
                    : 'DFT replaces the 4M-variable wavefunction Ψ with the 3D charge density n(r). The universal functional F[n] is independent of V_ion(r); fixing particle number yields the Euler equation δF/δn(r) + V_ion(r) = 0—scalar field V_ion(r) in, scalar field n(r) out.'}
                </p>
              </div>

              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh
                    ? '2. Kohn–Sham 参考系统与广义 KS（Eqs. 8–17）'
                    : '2. Kohn–Sham Reference System & Generalized KS (Eqs. 8–17)'}
                </h3>
                <MathFormula
                  display
                  tex={String.raw`\left(-\frac{\nabla^2}{2} + V_{\text{eff}}[n](\mathbf{r})\right)\varphi_a(\mathbf{r}) = \varepsilon_a \varphi_a(\mathbf{r}), \qquad E_{\text{xc}}[n] = F[n] - T_s[n] - E_{\text{H}}[n]`}
                />
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {zh
                    ? '通过单粒子辅助轨道 {φ_a} 精确捕捉绝大部分动能 T_s[n]，将全部量子多体效应浓缩于 E_xc[n]；而广义 KS（Eqs. 15–17）允许将 Fock 交换等非局域单体算子直接并入参考哈密顿量，在不损失总能量精度下显著改善轨道本征值谱。'
                    : 'Auxiliary orbitals {φ_a} capture the bulk kinetic energy T_s[n] (leaving quantum remainder in E_xc[n]). Generalized KS (Eqs. 15–17) incorporates orbital-dependent operators like Fock exchange into the one-body Hamiltonian, keeping ground-state energies accurate while improving eigenvalue spectra.'}
                </p>
              </div>

              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh
                    ? '3. 非经验物理约束范例：Dirac LDA 与 PBE（Eqs. 22–25）'
                    : '3. Non-Empirical Design: Dirac LDA & PBE Constraints (Eqs. 22–25)'}
                </h3>
                <MathFormula
                  display
                  tex={String.raw`\varepsilon_{\text{x}}^{\text{unif}}(n) = -\frac{3}{4}\left(\frac{3}{\pi}\right)^{1/3} n^{1/3}, \qquad \varepsilon_{\text{x}}^{\text{PBE}}[n](\mathbf{r}) = \varepsilon_{\text{x}}^{\text{unif}}(n)\, F_{\text{x}}(s(\mathbf{r})), \qquad \varepsilon_{\text{c}}^{\text{PBE}} = \varepsilon_{\text{c}}^{\text{unif}}(r_s,\zeta) + H(r_s,\zeta,t)`}
                />
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {zh
                    ? 'PBE 的 4 个参数全部由精确物理条件确定（小梯度展开 H ~ βt² 且 β≃0.066725 抵消交换梯度以保线性响应、快变极限相关消失、均匀标度极限与 Lieb–Oxford 不等式）；唯独人为之处在于选取人类易于计算的简单解析函数 H 与增强因子 F_x。'
                    : 'PBE fixes all four parameters purely from exact conditions (small-t H ~ βt² with β ≃ 0.066725 cancelling exchange gradient for LDA linear response, rapid-variation correlation vanishing, uniform scaling, and the Lieb–Oxford bound)—leaving only the simple algebraic ansatz of H and F_x human-chosen.'}
                </p>
              </div>

              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh
                    ? '4. 物理拟合混合泛函：B3PW91 / B3LYP（Eq. 26）'
                    : '4. Physically Fitted Hybrid Functionals: B3PW91 / B3LYP (Eq. 26)'}
                </h3>
                <MathFormula
                  display
                  tex={String.raw`E_{\text{xc}}^{\text{B3PW91}} = E_{\text{xc}}^{\text{LSDA}} + a_0(E_{\text{x}} - E_{\text{x}}^{\text{LSDA}}) + a_{\text{x}}(E_{\text{x}}^{\text{B88}} - E_{\text{x}}^{\text{LSDA}}) + a_{\text{c}}(E_{\text{c}}^{\text{PW91}} - E_{\text{c}}^{\text{LSDA}})`}
                />
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {zh
                    ? 'Becke 基于绝热连接直观在 B88 渐近精确交换与 LSDA 间引入 3 个物理混合参数（约 100 个反应热化学拟合），衍生出化学界最常用的 B3LYP。作者指出：后续诸多“数据调优泛函”虽未自称 ML，但底层策略已与现代 ML-DFT 相同——只是常背离 Becke 对物理洞察的坚持。'
                    : 'Motivated by adiabatic connection curves, Becke mixed exact exchange with B88 and PW91/LYP correlation via 3 parameters fitted to ~100 reactions—spawning B3LYP. Many later data-tuned functionals shared modern ML’s statistical mechanics while drifting away from Becke’s physical-first philosophy.'}
                </p>
              </div>
            </div>

            {/* Jacob's Ladder Table */}
            <div className="overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
              <table className="w-full min-w-[700px] text-xs">
                <thead className="bg-white/60 dark:bg-white/[0.04]">
                  <tr>
                    <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-500 uppercase dark:text-slate-400">
                      {zh ? '阶梯层级' : 'Jacob Rung'}
                    </th>
                    <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-500 uppercase dark:text-slate-400">
                      {zh ? '输入物理量' : 'Variables'}
                    </th>
                    <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-500 uppercase dark:text-slate-400">
                      {zh ? '经典代表' : 'Canonical Forms'}
                    </th>
                    <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-500 uppercase dark:text-slate-400">
                      {zh ? '计算标度' : 'Cost'}
                    </th>
                    <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-500 uppercase dark:text-slate-400">
                      {zh ? 'ML 在该阶梯的角色' : 'ML Role & Forks'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {JACOB_LADDER_RUNGS.map((row) => (
                    <tr key={row.rung} className="border-t border-black/8 dark:border-white/10">
                      <td className="px-3 py-2 font-semibold text-slate-950 dark:text-white">
                        {row.name[lang]}
                      </td>
                      <td className="px-3 py-2 font-mono-tech text-[11px] text-blue-700 dark:text-blue-300">
                        {row.ingredients}
                      </td>
                      <td className="px-3 py-2 text-slate-700 dark:text-slate-300">{row.examples}</td>
                      <td className="px-3 py-2 font-mono-tech text-slate-700 dark:text-slate-300">
                        {row.scaling}
                      </td>
                      <td className="px-3 py-2 text-slate-600 dark:text-slate-400">
                        {row.mlRole[lang]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="mt-6 flex flex-col gap-5">
            {/* Three Levels of ML Usage (Sec 4.1.3) */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              {ML_INTEGRATION_LEVELS.map((lvl) => (
                <div
                  key={lvl.level}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <div className="space-y-2">
                    <span className="inline-flex rounded-full border border-blue-600/30 bg-blue-500/10 px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold text-blue-800 dark:border-blue-400/30 dark:text-blue-300">
                      {lvl.level}
                    </span>
                    <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                      {lvl.title[lang]}
                    </h3>
                    <div className="rounded-lg bg-black/[0.04] px-2.5 py-1.5 font-mono-tech text-[11px] text-slate-800 dark:bg-white/[0.05] dark:text-slate-200">
                      {lvl.inputs}
                    </div>
                    <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {lvl.framework[lang]}
                    </p>
                  </div>

                  <div className="space-y-1.5 border-t border-black/8 pt-2.5 text-[11px] leading-snug dark:border-white/10">
                    <div className="text-emerald-700 dark:text-emerald-300">
                      <strong>+</strong> {lvl.pros[lang]}
                    </div>
                    <div className="text-amber-700 dark:text-amber-300">
                      <strong>−</strong> {lvl.cons[lang]}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Key ML Equations: Loss, KRR vs NN, Weighted Density, Hellmann-Feynman */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh
                    ? '通用回归器：KRR 确定性解 vs. NN 随机优化（Eqs. 27–29）'
                    : 'Universal Regressors: Deterministic KRR vs. Stochastic NN (Eqs. 27–29)'}
                </h3>
                <MathFormula
                  display
                  tex={String.raw`f(\mathbf{v}^*) = \sum_{j=1}^{N_{\text{data}}} \alpha_j\, k(\mathbf{v}_j, \mathbf{v}^*), \qquad \mathbf{v}' = \phi(W\mathbf{v} + \mathbf{b})`}
                />
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {zh
                    ? '虽然无限宽极限下 KRR 与 NN 在数学上等价 [52]，但工程差异显著：KRR 需保留训练集，却能由矩阵求逆严格唯一地确定权重 {α_j}；NN 仅在训练期显式接触数据，但受随机批次与 dropout 影响，相同架构与数据下具体参数权重往往不可复现——这对强调严格确定性的传统量子化学尤为困扰。'
                    : 'Though mathematically linked in infinite-width limits [52], KRR and NN differ sharply in practice: KRR stores training vectors and yields unique closed-form weights {α_j}, whereas NN weights obtained via stochastic batching and dropout are not strictly reproducible even for fixed data—a tension for traditional quantum chemistry.'}
                </p>
              </div>

              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh
                    ? '非局域卷积描述符与 Hellmann–Feynman 力（Eqs. 30, 32）'
                    : 'Non-Local Convolution Descriptors & Hellmann–Feynman Forces (Eqs. 30, 32)'}
                </h3>
                <MathFormula
                  display
                  tex={String.raw`\varrho(\mathbf{r}) = \int d\mathbf{r}'\, w(\mathbf{r}-\mathbf{r}')\, n(\mathbf{r}'), \qquad \mathbf{F}_I = -\int d\mathbf{r}\, n(\mathbf{r}) \frac{Z_I e^2}{|\mathbf{R}_I - \mathbf{r}|^3}(\mathbf{R}_I - \mathbf{r}) + \sum_{I' \neq I} \frac{Z_I Z_{I'} e^2}{|\mathbf{R}_I - \mathbf{R}_{I'}|^3}(\mathbf{R}_I - \mathbf{R}_{I'})`}
                />
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {zh
                    ? '在动力学与力学应用（Sec. 4.2.4）中，仅能算准能量远远不够：若直接拟合能量而忽略导数噪声，δF_model/δn(r) 会在变分或 SCF 中剧烈震荡；而当模型能同时学准电子密度 n(r) 时，Hellmann–Feynman 定理可直接由密度积分给出同等级别精度的原子受力（如 Dick & Fernandez-Serra [95] 液态水 RDF）。'
                    : 'Accurate energies alone do not suffice for MD: energy-only fits suffer high-dimensional derivative noise in δF_model/δn(r). By contrast, convolution descriptors ϱ(r) remain analytically differentiable, and learning accurate n(r) unlocks accurate forces via the Hellmann–Feynman theorem (Eq. 32, e.g., Dick & Fernandez-Serra [95]).'}
                </p>
              </div>
            </div>
          </div>
        )}
      </GlassCard>
    </section>
  )
}

import { Table2 } from 'lucide-react'
import { GlassCard } from '@/components/liquid-glass'
import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion'
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogIcon,
  GlassDialogTitle,
  GlassDialogTrigger,
} from '@/components/liquid-glass/glass-dialog'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import { CLUSTER_TABLE_S1, TEMPERATURES_K } from '../data/thermochemistry'
import type { CircuitSolution } from '../engine/nucleationSolver'
import { formatSci } from '../utils/format'

export function EndMatterAndTableDialog({
  lang,
  isDark,
  solution,
}: {
  lang: Lang
  isDark: boolean
  solution: CircuitSolution
}) {
  return (
    <section id="sec-endmatter" className="scroll-mt-24">
      <GlassCard blur={5} tint={isDark ? 0.56 : 0.76} className="rounded-[30px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono-tech text-xs font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-300">
                {lang === 'zh' ? '模块 07 · End Matter 完整推导、量子化学与 Table S1' : 'Module 07 · End Matter Derivations, QC Protocol & Table S1'}
              </div>
              <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
                {lang === 'zh'
                  ? '完整数学附录、补充量子化学数据与模型适用边界'
                  : 'Complete End Matter Formulas, Supplemental QC Data & Boundaries'}
              </h2>
            </div>

            <GlassDialog>
              <GlassDialogTrigger
                material="tinted"
                size="md"
                className="bg-sky-600 text-white"
                icon={<Table2 />}
                iconPosition="start"
              >
                {lang === 'zh' ? '查看 Table S1 与 25 团簇实时态' : 'Inspect Table S1 & 25 Clusters'}
              </GlassDialogTrigger>
              <GlassDialogContent className="!w-[min(64rem,calc(100%-2rem))]">
                <GlassDialogIcon>
                  <Table2 />
                </GlassDialogIcon>
                <GlassDialogTitle>
                  {lang === 'zh'
                    ? `Table S1 标准形成自由能 ΔG°RRHO (kcal/mol) 与当前求解态 (T=${solution.T} K)`
                    : `Table S1 Standard Free Energies ΔG°RRHO (kcal/mol) & Live State (T=${solution.T} K)`}
                </GlassDialogTitle>
                <GlassDialogDescription>
                  {lang === 'zh'
                    ? '静态列为 P°=1 atm 下的 ΔG°RRHO；右侧三列动态显示当前实验台条件下的 W/kBT、φi 与 Ci。'
                    : 'Left columns reproduce Table S1 at P°=1 atm; right columns update live from your active simulator parameters.'}
                </GlassDialogDescription>

                <div className="min-h-0 max-h-[55vh] overflow-auto rounded-2xl border border-black/10 bg-white/55 dark:border-white/10 dark:bg-slate-950/50">
                  <table className="w-full min-w-[740px] border-collapse text-left font-mono-tech text-[11px]">
                    <thead className="sticky top-0 bg-slate-100/95 text-slate-700 dark:bg-slate-900/95 dark:text-slate-300">
                      <tr>
                        <th className="px-3 py-2">Cluster</th>
                        {TEMPERATURES_K.map((t) => (
                          <th key={t} className="px-2.5 py-2">
                            {t} K
                          </th>
                        ))}
                        <th className="border-l border-black/10 px-2.5 py-2 text-sky-700 dark:border-white/10 dark:text-sky-300">
                          W/kBT
                        </th>
                        <th className="px-2.5 py-2 text-amber-700 dark:text-amber-300">φi</th>
                        <th className="px-2.5 py-2 text-teal-700 dark:text-teal-300">Ci (cm⁻³)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5 dark:divide-white/5">
                      {CLUSTER_TABLE_S1.map((row) => {
                        const live = solution.clusterById[row.id]
                        const isCrit = row.a === solution.nStar && row.b === solution.nStar
                        return (
                          <tr
                            key={row.id}
                            className={
                              isCrit
                                ? 'bg-teal-500/12 font-semibold text-slate-950 dark:text-white'
                                : 'text-slate-700 hover:bg-black/[0.025] dark:text-slate-300 dark:hover:bg-white/[0.03]'
                            }
                          >
                            <td className="px-3 py-1.5 font-semibold">
                              {row.id} {isCrit ? '★' : ''}
                            </td>
                            {row.dG0_RRHO.map((val, idx) => (
                              <td key={idx} className="px-2.5 py-1.5">
                                {val.toFixed(4)}
                              </td>
                            ))}
                            <td className="border-l border-black/10 px-2.5 py-1.5 text-sky-700 dark:border-white/10 dark:text-sky-300">
                              {live.W_kT.toFixed(2)}
                            </td>
                            <td className="px-2.5 py-1.5 text-amber-700 dark:text-amber-300">
                              {live.phi.toFixed(4)}
                            </td>
                            <td className="px-2.5 py-1.5 text-teal-700 dark:text-teal-300">
                              {formatSci(live.C, 2)}
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>

                <GlassDialogFooter>
                  <GlassDialogClose variant="solid">
                    {lang === 'zh' ? '关闭数据表' : 'Close Table'}
                  </GlassDialogClose>
                </GlassDialogFooter>
              </GlassDialogContent>
            </GlassDialog>
          </div>

          <GlassAccordion variant="tiles" defaultValue={['step6']} collapsible>
            <GlassAccordionItem value="step6">
              <GlassAccordionTrigger>
                {lang === 'zh'
                  ? '1. 含损失六步闭式解与星-三角（Y–Δ）变换 Eqs. (10)–(14)'
                  : '1. Six-Step Closed Form with Losses & Star–Triangle Transform Eqs. (10)–(14)'}
              </GlassAccordionTrigger>
              <GlassAccordionContent>
                <div className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <p>
                    {lang === 'zh'
                      ? '第 3 步中，先加酸中间体 (n+1, n) 通过 RA 与 RB 连接左右对角团簇，并通过 Rs = Rs_(n+1,n) 接地。经星-三角变换后等价为直通电阻 RAB 与两端并联接地电阻（Eq. 10）：'
                      : 'In Step 3, intermediate (n+1, n) connects to (n,n) via RA, to (n+1,n+1) via RB, and to ground via Rs. Star–triangle transformation yields:'}
                  </p>
                  <MathFormula
                    display
                    tex={String.raw`R_{\mathrm{AB}}(n) = R_{\mathrm{A}} + R_{\mathrm{B}} + \frac{R_{\mathrm{A}} R_{\mathrm{B}}}{R^{\mathrm{s}}}, \quad R^{\mathrm{s}}_{\mathrm{in}}(n) = R_{\mathrm{A}} + R^{\mathrm{s}} + \frac{R_{\mathrm{A}} R^{\mathrm{s}}}{R_{\mathrm{B}}}, \quad R^{\mathrm{s}}_{\mathrm{out}}(n) = R_{\mathrm{B}} + R^{\mathrm{s}} + \frac{R_{\mathrm{B}} R^{\mathrm{s}}}{R_{\mathrm{A}}}`}
                  />
                  <p>
                    {lang === 'zh'
                      ? '第 4–5 步将两条平行路径并联成梯级串联电阻 Rn，并将前后两级支路接地与自身接地 Rs_(n,n) 并联成 Rns，从右端 R̄K = RK 向左回代求解总电阻与逃逸率（Eqs. 12–13）：'
                      : 'Steps 4–5 fold both diamond routes in parallel into Rn and merge diagonal/branch shunts into Rns, then recurse backward from R̄K = RK to get J = IK:'}
                  </p>
                  <MathFormula
                    display
                    tex={String.raw`\bar{R}_n = R_n + \left(\frac{1}{R_{n+1}^{\mathrm{s}}} + \frac{1}{\bar{R}_{n+1}}\right)^{-1}, \qquad J = I_K = \frac{1}{\bar{R}_0}\prod_{n=1}^{K}\left(1 + \frac{\bar{R}_n}{R_n^{\mathrm{s}}}\right)^{-1}`}
                  />
                </div>
              </GlassAccordionContent>
            </GlassAccordionItem>

            <GlassAccordionItem value="rate-control">
              <GlassAccordionTrigger>
                {lang === 'zh'
                  ? '2. 速率控制度求和规则、势能权重与过垒前损失抵消机制 Eqs. (15)–(17)'
                  : '2. Degree of Rate Control Sum Rule & Pre-Barrier Cancellation Eqs. (15)–(17)'}
              </GlassAccordionTrigger>
              <GlassAccordionContent>
                <div className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <p>
                    {lang === 'zh'
                      ? '将全网所有电阻（含接地电阻）同乘常数 λ 会使 J 变为 J/λ，即 J 是电阻的 −1 次齐次函数；由欧拉定理立即得到 ∑χ = 1。无损失时单步速率控制度正比于其功率耗散份额：'
                      : 'Scaling every resistor (including shunts) by λ divides J by λ (homogeneous of degree −1), so Euler’s theorem guarantees ∑χ = 1. Without losses, step rate control equals its share of potential drop weighted by current:'}
                  </p>
                  <MathFormula
                    display
                    tex={String.raw`\chi_{j\to k} = \frac{I_{j\to k}}{J}\Delta\varphi_{j\to k} = \frac{\Delta\varphi_{j\to k}^2}{R_{j\to k} J}, \qquad J^* = \frac{\Delta\varphi_{\mathrm{A}}(n^*)}{R_{\mathrm{A}}(n^*)} + \frac{\Delta\varphi'_{\mathrm{B}}(n^*)}{R'_{\mathrm{B}}(n^*)}`}
                  />
                  <p>
                    {lang === 'zh'
                      ? '过垒之前团簇处于准平衡态，某团簇接地损失会把等额负电流抽过其喂养步，使损失项（χs < 0）与喂养步（χ > 0）对浓度对数导数贡献相互抵消；唯有过垒之后不再蒸发，损失才会以 δ ≈ ln(J*/J) 的净增量抬高表观斜率，精确对应 Kerminen–Kulmala 生存因子。'
                      : 'Before the barrier, clusters are near equilibrium so ground losses cancel against their feeding steps; past the barrier, evaporation ceases and post-barrier losses raise the measured slope by δ ≈ ln(J*/J), the discrete analog of the Kerminen–Kulmala survival factor.'}
                  </p>
                </div>
              </GlassAccordionContent>
            </GlassAccordionItem>

            <GlassAccordionItem value="qc-protocol">
              <GlassAccordionTrigger>
                {lang === 'zh'
                  ? '3. 量子化学计算细节与 FCHL19 Δ-机器学习外推'
                  : '3. Quantum Chemistry Protocol & FCHL19 Δ-Learning Extrapolation'}
              </GlassAccordionTrigger>
              <GlassAccordionContent>
                <div className="space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <p>
                    {lang === 'zh'
                      ? '• 几何结构与谐振频率：全部 25 个团簇在 B97-3c 水平优化与计算（未做频率缩放，亦不设低频截断，因为低频滞后与多构象平缓势垒由通用非谐熵项代替）。'
                      : '• Geometries & unscaled harmonic frequencies: computed at the B97-3c level without low-frequency cutoff (lowest-free-energy conformer per temperature).'}
                  </p>
                  <p>
                    {lang === 'zh'
                      ? '• 电子能量：a+b ≤ 12 的中小团簇直接采用 DLPNO-CCSD(T₀)/aug-cc-pVTZ 单点能；更大团簇 (a+b > 12) 通过内核岭回归（FCHL19 原子表征）做 Δ-learning 预测差值 ΔE = E_CCSD(T₀) − E_B97-3c（随机分割误差 ~0.2 kcal/mol，外推尺寸误差 < 0.5 kcal/mol）。'
                      : '• Electronic energies: DLPNO-CCSD(T0)/aug-cc-pVTZ directly for a+b ≤ 12; FCHL19 kernel ridge regression Δ-learning for a+b > 12 (random-split ~0.2 kcal/mol, size-extrapolation < 0.5 kcal/mol).'}
                  </p>
                  <p>
                    {lang === 'zh'
                      ? '• 硬球半径与碰撞增强：由块体密度（H₂SO₄ 1830 kg m⁻³, NH₃ 696 kg m⁻³）定硬球直径（d_(9,9) = 1.3 nm，对应 1.7 nm 电迁移率直径 J1.7）；CLOUD 工况取极性长程偶极引力增强因子 η = 3，ACDC 纯理论比对取 η = 1。'
                      : '• Hard-sphere diameters from bulk densities (1830 & 696 kg m⁻³) yield d_(9,9) = 1.3 nm (corresponding to 1.7 nm mobility diameter J1.7); polar enhancement η = 3 for CLOUD, η = 1 for ACDC benchmarks.'}
                  </p>
                </div>
              </GlassAccordionContent>
            </GlassAccordionItem>

            <GlassAccordionItem value="outlook">
              <GlassAccordionTrigger>
                {lang === 'zh'
                  ? '4. 展望：多组分推广、离子/胺/水通道与气候模式应用'
                  : '4. Outlook: Multicomponent Networks, Ions/Water & Climate Models'}
              </GlassAccordionTrigger>
              <GlassAccordionContent>
                <div className="space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <p>
                    {lang === 'zh'
                      ? '• 任何仅含单体加减步的团簇网络都是线性电阻网络，其稳态都能直接用基尔霍夫定律无需时间积分求解，多组分体系亦然（传统二元速率直接相加会错 10–100 倍）。'
                      : '• Any cluster network with monomer steps is a linear circuit solvable by Kirchhoff’s laws without time integration, including multicomponent systems where summing binary rates can err by 10×–100×.'}
                  </p>
                  <p>
                    {lang === 'zh'
                      ? '• 闭式公式本身要求酸碱配对结构，且不包含团簇–团簇互相合并与离子诱导成核平行通道；水分子仅通过团簇自由能进入并至多使硫酸–氨速率提高 2 倍，因此被省略。'
                      : '• The closed form requires the paired ladder topology and excludes cluster–cluster coagulation and parallel ion-induced nucleation; hydration is omitted as it raises neutral H2SO4–NH3 rates by at most a factor of 2.'}
                  </p>
                  <p>
                    {lang === 'zh'
                      ? '• 求解速度快到足以直接替换地球系统模式中的经验拟合，在分子层面失败的从来不是 Becker–Döring 动力学，而是宏观液滴模型。'
                      : '• Fast enough to replace empirical parameterizations in global climate models—what fails at molecular scales is the liquid drop, not Becker–Döring kinetics.'}
                  </p>
                </div>
              </GlassAccordionContent>
            </GlassAccordionItem>
          </GlassAccordion>
        </div>
      </GlassCard>
    </section>
  )
}

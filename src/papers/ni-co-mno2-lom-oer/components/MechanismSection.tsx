import { GlassCard } from '@/components/liquid-glass'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import { illustrativeSteps } from '../engine/mno2Engine'

const AEM_LABELS = ['*', '*OH', '*O', '*OOH', '* + O₂']
const LOM_LABELS = ['*', '*OH', '*O', '*□ + O₂', '*H', '* + [H]']

function cumulativeLevels(steps: number[]): number[] {
  const levels = [0]
  for (const s of steps) levels.push(levels[levels.length - 1] + s)
  return levels
}

function LadderSvg({
  steps,
  labels,
  color,
  title,
}: {
  steps: number[]
  labels: string[]
  color: string
  title: string
}) {
  const w = 330
  const h = 190
  const padL = 34
  const padR = 10
  const padT = 16
  const padB = 34
  const levels = cumulativeLevels(steps)
  const yMax = 5.4
  const x = (i: number) => padL + (i / (labels.length - 1)) * (w - padL - padR)
  const y = (v: number) => padT + (1 - v / yMax) * (h - padT - padB)
  let path = ''
  levels.forEach((lv, i) => {
    if (i === 0) path += `M ${x(0).toFixed(1)} ${y(lv).toFixed(1)}`
    else path += ` L ${x(i - 1 + 0.001).toFixed(1)} ${y(lv).toFixed(1)} L ${x(i).toFixed(1)} ${y(lv).toFixed(1)}`
  })
  // ideal 1.23 eV-per-step reference dashed line endpoints
  const idealPts = labels.map((_, i) => `${x(i).toFixed(1)},${y(i * 1.23).toFixed(1)}`).join(' ')
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-auto w-full" role="img" aria-label={title}>
      {[0, 1, 2, 3, 4, 5].map((v) => (
        <g key={v}>
          <line x1={padL} x2={w - padR} y1={y(v)} y2={y(v)} stroke="currentColor" strokeOpacity={v === 0 ? 0.5 : 0.12} strokeWidth={0.8} />
          <text x={padL - 5} y={y(v) + 3} textAnchor="end" fontSize={9} fill="currentColor" opacity={0.65}>
            {v}
          </text>
        </g>
      ))}
      <polyline points={idealPts} fill="none" stroke="#10b981" strokeWidth={1.4} strokeDasharray="4 3" opacity={0.85} />
      <path d={path} fill="none" stroke={color} strokeWidth={2.2} strokeLinejoin="round" />
      {levels.map((lv, i) => (
        <circle key={i} cx={x(i)} cy={y(lv)} r={2.6} fill={color} />
      ))}
      {labels.map((lb, i) => (
        <text key={i} x={x(i)} y={h - 12} textAnchor="middle" fontSize={10} fontWeight={i === levels.length - 2 ? 700 : 400} fill="currentColor">
          {lb}
        </text>
      ))}
      <text x={padL} y={11} fontSize={10} fill="currentColor" opacity={0.7}>
        ΔG (eV)
      </text>
    </svg>
  )
}

export function MechanismSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  // Representative teaching ladders: max step from reported η, rest equalised.
  const aemSteps = illustrativeSteps(833, 4, 3) // N-MnO₂ under AEM, PDS = *OOH→O₂
  const lomSteps = illustrativeSteps(298, 5, 2) // NN-Co under LOM, PDS = *O creation
  return (
    <section id="mno2-mechanism" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '机理精讲 · AEM vs LOM' : 'Mechanism · AEM vs LOM'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '同一催化剂、两条路径：AEM 必须挤过 *OOH，LOM 让晶格氧直接成 O₂ 并留下空位'
            : 'One catalyst, two roads: AEM must squeeze through *OOH; LOM lets lattice oxygen form O₂ directly and leaves a vacancy'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '吸附质演化机制（AEM）四步全在表面活性位上接力：*OH → *O → *OOH → 放 O₂。中间体的结合能被线性标度律锁在一起（ΔE_OOH 对 ΔE_OH 斜率 1.13、对 ΔE_O 斜率 0.6，后者接近单键/双键计数的理想 0.5），强结合就困在 *OOH 脱附、弱结合就卡在 *O 生成——火山图由此而来。晶格氧机制（LOM）五步则让吸附的 *O 与晶格氧结合直接放出 O₂（*□ + O₂），空位再由电解液补回，从而绕开 *OOH 这一步；代价是必须赔上一个晶格氧位，NN 相表面能较低、空位更容易形成。Ni/Co 二价取代同时做三件事：造空位（激活 LOM）、把 *O 的 Bader 电荷压低（脱离过强区，向火山顶靠）、在活性位引入 Brønsted 酸性（*OH 的 H 低垒跳给邻近桥氧，等于在 *OOH 标度之外开一条支路）。'
            : 'The adsorbate evolution mechanism (AEM) relays four steps on one surface site: *OH → *O → *OOH → O₂ release. Linear scaling locks the intermediates together (ΔE_OOH vs ΔE_OH slope 1.13; vs ΔE_O slope 0.6, near the single/double-bond ideal 0.5), so strong binding traps *OOH desorption while weak binding stalls at *O formation — hence the volcano. The 5-step lattice oxygen mechanism (LOM) instead couples adsorbed *O with lattice oxygen to release O₂ directly (*□ + O₂), bypassing *OOH; the vacancy is refilled from the electrolyte, at the cost of one lattice-oxygen site that the low-surface-energy NN phase forms more easily. Divalent Ni/Co substitution does three things at once: creates vacancies (switches on LOM), lowers the Bader charge on *O (leaving the over-binding region toward the apex), and installs Brønsted acidity at the active site (*OH hands its proton to a neighbouring bridge oxygen at low barrier — a side road outside the *OOH scaling).'}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? 'AEM 四步阶梯（示意：N-MnO₂，η = 833 mV，PDS 为 *OOH → O₂ 脱附）' : 'AEM 4-step ladder (schematic: N-MnO₂, η = 833 mV, PDS = *OOH → O₂ desorption)'}
            </h3>
            <LadderSvg steps={aemSteps} labels={AEM_LABELS} color="#e11d48" title="AEM ladder" />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '绿色虚线为理想催化剂的 4 × 1.23 eV 台阶。阶梯形状按原文 η 反推的最大步（2.06 eV）+ 其余均分绘制，仅用于教学，并非原文逐点 ΔGᵢ（正文未列表）。'
                : 'Green dashed = ideal 4 × 1.23 eV staircase. Shape uses the η-derived maximum step (2.06 eV) with the remainder equalised — a teaching reconstruction, not the paper’s point-by-point ΔGᵢ (not tabulated in the main text).'}
            </p>
          </div>
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? 'LOM 五步阶梯（示意：NN-Co，η = 298 mV，PDS 移至 *O 生成步）' : 'LOM 5-step ladder (schematic: NN-Co, η = 298 mV, PDS shifted to *O formation)'}
            </h3>
            <LadderSvg steps={lomSteps} labels={LOM_LABELS} color="#2563eb" title="LOM ladder" />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '*□ 为放 O₂ 后留下的氧空位；空位步与氧生成步按 SI §6.2 合并处理（非电子转移步）。最大步 1.53 eV 对应 Fig. 2b 箭头。两种破标度路径：(i) 取代位 Brønsted 酸 + 近旁桥氧收 H（Ni/Co-N 相）；(ii) NN 相与 *OOH 的偶极作用不同（未取代 NN 相）。'
                : '*□ is the vacancy left after O₂ release; the vacancy step is merged with oxygen formation per SI §6.2 (a non-electron-transfer step). The 1.53 eV maximum matches the Fig. 2b arrow. Two scaling-breaking routes: (i) Brønsted-acid substituent site + nearby bridge O capturing H (Ni/Co-N); (ii) dipole interactions with *OOH on NN (unsubstituted NN).'}
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <h4 className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
              {zh ? '计算氢电极过电位（CHE）' : 'CHE overpotential'}
            </h4>
            <MathFormula display tex={String.raw`\eta = \frac{\max_i \Delta G_i}{e} - 1.23\ \mathrm{V}`} />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '哪一步最难（PDS，潜在决定步）决定理论 η；它只看热力学，与动力学限速步 RDS 不同——原文以此解释 Tafel 与 PES 看似矛盾（*OOH 动力学受阻但热力学可行）。'
                : 'The hardest step (PDS) sets the theoretical η; it is purely thermodynamic, unlike the kinetic rate-determining step (RDS) — the paper uses this to reconcile Tafel data with the PES (*OOH formation kinetics lag despite thermodynamic favourability).'}
            </p>
          </div>
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <h4 className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
              {zh ? 'Eq. (2) · Mn 平均氧化态（XPS Mn 3s）' : 'Eq. (2) · Mn AOS from XPS Mn 3s'}
            </h4>
            <MathFormula display tex={String.raw`\mathrm{AOS} = 8.95 - 1.13\,\Delta E_{3s}`} />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? 'ΔE₃ₛ 为 Mn 3s 多重峰劈裂。AOS 下降 = Mn⁴⁺ 被部分还原为 Mn³⁺（t₂g³e_g¹，近最优 e_g 占据）；作者强调只读趋势。四实验室可直接拖动复算 Table 4。'
                : 'ΔE₃ₛ is the Mn 3s multiplet splitting. Falling AOS = partial Mn⁴⁺→Mn³⁺ reduction (t₂g³e_g¹, near-optimal e_g filling); the authors insist on trends only. Section 04 recomputes all of Table 4 live.'}
            </p>
          </div>
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <h4 className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
              {zh ? 'Eq. (1) · 晶胞体积收缩率' : 'Eq. (1) · Volume contraction'}
            </h4>
            <MathFormula display tex={String.raw`\%V_{\mathrm{contr.}} = 100\times\frac{V_{\mathrm{MnO_2}}-V_{\mathrm{Ni/Co\!-\!MnO_2}}}{V_{\mathrm{MnO_2}}}`} />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '大离子（Ni²⁺ 0.69 Å / Co²⁺ 0.745 Å）本想胀晶胞，代偿空位反向收缩——实测净变化仅 −0.1…+2.5% 且 15% 处近零，逐点值在 SI Table S3（未提供）。'
                : 'Large dopant ions (Ni²⁺ 0.69 Å / Co²⁺ 0.745 Å) would expand the cell; compensating vacancies contract it — net measured change is only −0.1…+2.5%, ≈0 at 15% (per-point values: SI Table S3, not supplied).'}
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <h4 className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
            {zh ? 'Brønsted 酸性破标度：一句话版' : 'Brønsted acidity breaks scaling, in one sentence'}
          </h4>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-800 dark:text-slate-200">
            <span className="rounded-lg bg-rose-600/10 px-2.5 py-1.5 font-medium">
              {zh ? 'CUS 位点 *OH（酸性增强）' : 'CUS-site *OH (more acidic)'}
            </span>
            <span aria-hidden>→ H⁺ →</span>
            <span className="rounded-lg bg-blue-600/10 px-2.5 py-1.5 font-medium">
              {zh ? '邻近桥氧（共轭碱）' : 'neighbouring bridge O (conjugate base)'}
            </span>
            <span aria-hidden>⇒</span>
            <span className="font-medium">
              {zh ? '*OOH 生成不再被 ΔE_OOH–ΔE_OH 标度锁死（NEB：Ni 位垒低于纯 N 相）' : '*OOH formation escapes the ΔE_OOH–ΔE_OH scaling lock (NEB: Ni barrier below pure N)'}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {zh
              ? '前提：桥氧位必须足够近。前提不满足时（如取代 NN 相，桥位离活性位远）这条路不通，原文也明确该情形不破标度；Co 取代 N 相的 *OOH 在 CUS 位不稳定，未能做 NEB。Bader 电荷下降（*O 上电荷更低 → 键更弱 → 氧化物从火山左腿向顶移动）是同一电子故事的另一面。'
              : 'Requires a nearby bridge oxygen: where that fails (substituted NN, bridge sites far from the active site) scaling survives, as the paper states; *OOH on Co-substituted N cus sites is unstable, so no NEB was possible there. Falling Bader charge on *O (less charge → weaker bond → left leg moves toward the apex) is the same electronic story from the other side.'}
          </p>
        </div>
      </GlassCard>
    </section>
  )
}

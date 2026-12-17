import { Minus, Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassButton, GlassCard } from '@/components/liquid-glass'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import {
  NODE_SIGNATURES,
  defectLedger,
  defectLedgerInteger,
  simulateDDefect,
  simulateLDefect,
  type DefectCounts,
  type NodeKind,
} from '../engine/geniceEngine'
import { DEFECT_PRESETS, DEFECT_SPECIES, type DefectSpeciesKey } from '../data/geniceData'

const ZERO_COUNTS: DefectCounts = {
  cations: 0,
  anions: 0,
  hydronium: 0,
  hydroxide: 0,
  bjerrumL: 0,
  bjerrumD: 0,
}

const SIGNATURE_ROWS: Array<{ kind: NodeKind; zh: string; en: string }> = [
  { kind: 'water', zh: '正常水分子（冰规则）', en: 'Normal water (ice rules)' },
  { kind: 'cation', zh: '阳离子（如 NH₄⁺）', en: 'Cation (e.g. NH₄⁺)' },
  { kind: 'anion', zh: '阴离子', en: 'Anion' },
  { kind: 'hydronium', zh: '水合氢离子 H₃O⁺', en: 'Hydronium H₃O⁺' },
  { kind: 'hydroxide', zh: '氢氧根 OH⁻', en: 'Hydroxide OH⁻' },
  { kind: 'bjerrumL', zh: 'L 缺陷端点（后处理后）', en: 'L-defect endpoint (after post-processing)' },
  { kind: 'bjerrumD', zh: 'D 缺陷端点（后处理后）', en: 'D-defect endpoint (after post-processing)' },
]

export function DefectsSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [counts, setCounts] = useState<DefectCounts>({ ...ZERO_COUNTS })

  const ledger = useMemo(() => defectLedger(counts), [counts])
  const integerForm = useMemo(() => defectLedgerInteger(counts), [counts])
  const totalSpecies = DEFECT_SPECIES.reduce((a, s) => a + counts[s.key], 0)

  const lSim = simulateLDefect()
  const dSim = simulateDDefect()

  const change = (key: DefectSpeciesKey, delta: number) => {
    setCounts((prev) => ({ ...prev, [key]: Math.max(0, Math.min(9, prev[key] + delta)) }))
  }

  const sign = (v: number) => (v > 0 ? `+${v}` : `${v}`)

  return (
    <section id="genice3-defects" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '04 · 交互实验室 2 · 离子掺杂与缺陷（§3.2–3.3）' : '04 · Interactive lab 2 · Ionic doping & defects (§3.2–3.3)'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh ? '供体–受体账本：每个缺陷都带着一张 +/− 账单' : 'The donor–acceptor ledger: every defect carries a +/− bill'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '在有向网络里，每个节点记一个失衡量 b = out − in。正常水分子 b = 0；阳离子（如 NH₄⁺）必须 4 条边全出，b = +4；阴离子全进，b = −4；H₃O⁺ 3 出 1 进，b = +2；OH⁻ 1 出 3 进，b = −2。Bjerrum 缺陷不是单个节点，而是两个端点：L 缺陷（两氧间没有 H）两端各 2 出 1 进，b = +1；D 缺陷（两氧间两个 H）两端各 2 出 3 进，b = −1。所有 b 求和必须为零——论文原话是 L、D 缺陷“必须与任何质子缺陷或掺杂离子一起以全局平衡的组合引入”，否则 genice-core 找不到合法有向网络。'
            : 'In the directed network each node carries an imbalance b = out − in. A normal water has b = 0; a cation such as NH₄⁺ donates all four bonds, b = +4; an anion accepts all four, b = −4; H₃O⁺ has 3 out / 1 in, b = +2; OH⁻ has 1 out / 3 in, b = −2. Bjerrum defects live on two endpoints: an L defect (no H between two oxygens) leaves both ends at 2 out / 1 in, b = +1 each; a D defect (two H between them) leaves both at 2 out / 3 in, b = −1 each. All b must sum to zero — in the paper’s words, L and D defects (with any protonic defects or dopants) “must be introduced in globally balanced combinations so that genice-core can find a valid directed network”.'}
        </p>

        {/* ---------------- ledger lab ---------------- */}
        <div className="mt-5 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? '缺陷账本实验室：配平 Σb = 0' : 'Defect ledger lab: balance Σb = 0'}
              </h3>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {zh
                  ? '用 − / + 调整六类物种的数量，账本实时给出 Σb 与是否平衡。预设按钮对应原文 §4.2 / §4.3 的两个实例与两种缺陷组合。'
                  : 'Use − / + to set counts of the six species; the ledger updates Σb and the balance status live. Presets match the paper’s §4.2 / §4.3 examples and two defect combinations.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {DEFECT_PRESETS.map((p) => (
                <GlassButton key={p.id} size="sm" onClick={() => setCounts({ ...p.counts })}>
                  {zh ? p.label.zh : p.label.en}
                </GlassButton>
              ))}
              <GlassButton size="sm" onClick={() => setCounts({ ...ZERO_COUNTS })}>
                {zh ? '清零' : 'Zero'}
              </GlassButton>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="flex flex-col gap-2 lg:col-span-7">
              {DEFECT_SPECIES.map((sp) => {
                const c = counts[sp.key]
                const subtotal = c * sp.unit
                return (
                  <div
                    key={sp.key}
                    className="flex items-center justify-between gap-3 rounded-xl border border-black/8 bg-white/60 px-3 py-2 dark:border-white/10 dark:bg-white/[0.03]"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="inline-flex h-7 min-w-11 items-center justify-center rounded-lg border border-black/10 bg-white/80 px-1.5 font-mono-tech text-xs font-semibold text-slate-900 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-100">
                        {sp.symbol}
                      </span>
                      <div className="min-w-0">
                        <div className={`truncate text-xs font-semibold ${sp.accent}`}>{sp.label[lang]}</div>
                        <div className="truncate text-[11px] text-slate-600 dark:text-slate-400">{sp.detail[lang]}</div>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="hidden w-24 text-right font-mono-tech text-[11px] text-slate-600 sm:inline dark:text-slate-400">
                        {sp.unit > 0 ? '+' : ''}
                        {sp.unit} × {c} = {sign(subtotal)}
                      </span>
                      <button
                        type="button"
                        aria-label={`decrease ${sp.key}`}
                        onClick={() => change(sp.key, -1)}
                        className="inline-flex size-7 items-center justify-center rounded-lg border border-black/10 bg-white/70 text-slate-700 transition-colors hover:bg-white disabled:opacity-35 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200"
                        disabled={c === 0}
                      >
                        <Minus className="size-3.5" />
                      </button>
                      <span className="w-5 text-center font-mono-tech text-sm font-semibold text-slate-950 dark:text-white">
                        {c}
                      </span>
                      <button
                        type="button"
                        aria-label={`increase ${sp.key}`}
                        onClick={() => change(sp.key, 1)}
                        className="inline-flex size-7 items-center justify-center rounded-lg border border-black/10 bg-white/70 text-slate-700 transition-colors hover:bg-white disabled:opacity-35 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200"
                        disabled={c === 9}
                      >
                        <Plus className="size-3.5" />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <div
                className={`rounded-2xl border p-4 ${
                  ledger.balanced
                    ? 'border-emerald-500/40 bg-emerald-500/10'
                    : 'border-amber-500/45 bg-amber-500/10'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-300">
                    {zh ? '账本合计' : 'Ledger total'}
                  </span>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${
                      ledger.balanced
                        ? 'border-emerald-600/40 bg-emerald-600/15 text-emerald-800 dark:text-emerald-200'
                        : 'border-amber-600/40 bg-amber-600/15 text-amber-800 dark:text-amber-200'
                    }`}
                  >
                    {ledger.balanced
                      ? zh
                        ? 'Σb = 0 · genice-core 可求解'
                        : 'Σb = 0 · solvable by genice-core'
                      : zh
                        ? `Σb = ${sign(ledger.total)} · 无解，需配平`
                        : `Σb = ${sign(ledger.total)} · unbalanced`}
                  </span>
                </div>
                <div className="mt-2 flex items-baseline gap-3">
                  <span className="font-mono-tech text-3xl font-semibold text-slate-950 dark:text-white">
                    {sign(ledger.total)}
                  </span>
                  <span className="text-xs text-slate-600 dark:text-slate-400">
                    {zh
                      ? `共 ${totalSpecies} 个物种实例；整数式 = ${sign(integerForm)}（= Σb / 2）`
                      : `${totalSpecies} species instances; integer form = ${sign(integerForm)} (= Σb / 2)`}
                  </span>
                </div>
                <MathFormula display tex={String.raw`\sum_v b_v = 4\Delta_+ + 2\Delta_H + 2\Delta_B = 0`} />
                <p className="text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                  {zh
                    ? '其中 Δ₊ = N阳离子 − N阴离子，Δ_H = N(H₃O⁺) − N(OH⁻)，Δ_B = N(L) − N(D)。展开式与整数式见下方。'
                    : 'with Δ₊ = N(cations) − N(anions), Δ_H = N(H₃O⁺) − N(OH⁻), Δ_B = N(L) − N(D). See the expanded and integer forms below.'}
                </p>
              </div>

              <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  {zh ? '逐项小计' : 'Term by term'}
                </div>
                <div className="mt-1.5 grid grid-cols-2 gap-x-4 gap-y-1 font-mono-tech text-[11px] text-slate-700 dark:text-slate-300">
                  {ledger.terms.map((t) => (
                    <div key={t.key} className="flex justify-between gap-2">
                      <span className="text-slate-500 dark:text-slate-400">{t.key}</span>
                      <span>{sign(t.subtotal)}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                  {zh
                    ? '注意：Σb = 0 是存在合法定向的必要条件（全局供体–受体守恒），不是充分条件的完整刻画；论文的表述是“必须全局平衡，genice-core 才能找到合法有向网络”。'
                    : 'Note: Σb = 0 is the necessary global donor–acceptor conservation law, not a full characterisation of sufficiency; the paper says defects “must be introduced in globally balanced combinations so that genice-core can find a valid directed network”.'}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-black/8 bg-white/60 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh ? '全局平衡条件（展开式与整数式）' : 'Global balance condition (expanded and integer forms)'}
            </div>
            <div className="text-[11px] sm:text-xs">
              <MathFormula
                display
                tex={String.raw`\sum_v b_v = 4(N_{+}-N_{-}) + 2(N_{\mathrm{H_3O^+}}-N_{\mathrm{OH^-}}) + 2(N_{L}-N_{D}) = 0`}
              />
              <MathFormula
                display
                tex={String.raw`\iff 2(N_{+}-N_{-}) + (N_{\mathrm{H_3O^+}}-N_{\mathrm{OH^-}}) + (N_{L}-N_{D}) = 0`}
              />
            </div>
            <p className="mt-1 text-[11.5px] leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? 'N₊ / N₋ 为阳、阴离子数；N(H₃O⁺)、N(OH⁻) 为质子缺陷数；N(L)、N(D) 为 Bjerrum 缺陷数。每一项都是 b = out − in 在该物种上的合计。'
                : 'N₊ / N₋ are cation / anion counts; N(H₃O⁺), N(OH⁻) are protonic-defect counts; N(L), N(D) are Bjerrum-defect counts. Each term is the total b = out − in carried by that species.'}
            </p>
          </div>

          {/* signatures + recipes */}
          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-2xl border border-black/8 bg-white/60 p-3.5 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                {zh ? '各类节点的度数签名（out / in / b）' : 'Degree signatures (out / in / b)'}
              </div>
              <div className="mt-2 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="text-[10.5px] text-slate-500 uppercase dark:text-slate-400">
                      <th className="py-1 pr-2 font-semibold">{zh ? '节点' : 'Node'}</th>
                      <th className="py-1 pr-2 text-right font-semibold">out</th>
                      <th className="py-1 pr-2 text-right font-semibold">in</th>
                      <th className="py-1 text-right font-semibold">b = out − in</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SIGNATURE_ROWS.map((r) => {
                      const sig = NODE_SIGNATURES[r.kind]
                      const b = sig.out - sig.in
                      return (
                        <tr key={r.kind} className="border-t border-black/6 dark:border-white/8">
                          <td className="py-1.5 pr-2 text-slate-800 dark:text-slate-200">
                            <span className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">{r.kind}</span>{' '}
                            {zh ? r.zh : r.en}
                          </td>
                          <td className="py-1.5 pr-2 text-right font-mono-tech">{sig.out}</td>
                          <td className="py-1.5 pr-2 text-right font-mono-tech">{sig.in}</td>
                          <td
                            className={`py-1.5 text-right font-mono-tech font-semibold ${
                              b > 0
                                ? 'text-rose-700 dark:text-rose-300'
                                : b < 0
                                  ? 'text-sky-700 dark:text-sky-300'
                                  : 'text-emerald-700 dark:text-emerald-300'
                            }`}
                          >
                            {sign(b)}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-6">
              <div className="rounded-2xl border border-black/8 bg-white/60 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  {zh ? 'L 缺陷配方：临时水合氢 + 删边' : 'L-defect recipe: temporary hydronium + delete edge'}
                </div>
                <ol className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <li>
                    1. {zh ? '求解时把键 (i, j) 的 i 端临时约束为类水合氢：' : 'During solving, constrain site i of bond (i, j) as hydronium-like: '}
                    <span className="font-mono-tech font-semibold">
                      {lSim.temporary.out} out / {lSim.temporary.in} in
                    </span>
                    {zh ? '（供给 3 条，含 i→j）' : ' (donates 3, including i→j)'}
                  </li>
                  <li>
                    2. {zh ? '求解后删掉边 i→j：i 少一条出边，j 少一条入边' : 'After solving, remove edge i→j: i loses one outgoing edge, j loses one incoming edge'}
                  </li>
                  <li>
                    3. {zh ? '结果：i 与 j 都是' : 'Result: both i and j end at '}
                    <span className="font-mono-tech font-semibold">
                      {lSim.afterRemoval.i.out} out / {lSim.afterRemoval.i.in} in
                    </span>
                    {zh ? '（b = +1）——两个完整的 H₂O，中间没有质子' : ' (b = +1) — two intact H₂O molecules with no proton between them'}
                  </li>
                </ol>
              </div>

              <div className="rounded-2xl border border-black/8 bg-white/60 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  {zh ? 'D 缺陷配方：临时氢氧根 + 加反向边' : 'D-defect recipe: temporary hydroxide + add reverse edge'}
                </div>
                <ol className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <li>
                    1. {zh ? '求解时把键 (i, j) 的 i 端临时约束为类氢氧根：' : 'During solving, constrain site i of bond (i, j) as hydroxide-like: '}
                    <span className="font-mono-tech font-semibold">
                      {dSim.temporary.out} out / {dSim.temporary.in} in
                    </span>
                    {zh ? '（接受 3 条，含 j→i）' : ' (accepts 3, including j→i)'}
                  </li>
                  <li>
                    2. {zh ? '求解后补上反向边 i→j，使该键成为双向边' : 'After solving, add the reverse edge i→j, making the bond bidirectional'}
                  </li>
                  <li>
                    3. {zh ? '结果：i 与 j 都是' : 'Result: both i and j end at '}
                    <span className="font-mono-tech font-semibold">
                      {dSim.afterAddingReverse.i.out} out / {dSim.afterAddingReverse.i.in} in
                    </span>
                    {zh ? '（b = −1）——两氧之间有两个 H' : ' (b = −1) — two hydrogens between the two oxygens'}
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* doping & defects prose cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <GlassCard blur={5} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5">
          <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            {zh ? '§3.2 离子掺杂：两种粒度' : '§3.2 Ionic doping: two granularities'}
          </div>
          <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <li>
              <span className="font-semibold">{zh ? '晶胞内离子' : 'In-cell ions'}</span>
              <span className="font-mono-tech"> -a / -c</span>
              {zh
                ? '：按晶胞复制，适合高盐浓度（如 NH₄F 与冰的固溶体）。'
                : ': replicated with the cell, for high salt concentrations such as NH₄F–ice solid solutions.'}
            </li>
            <li>
              <span className="font-semibold">{zh ? '点离子' : 'Spot ions'}</span>
              <span className="font-mono-tech"> -A / -C</span>
              {zh ? '：在超胞里替换少数选定的水，适合低浓度；两者可混用。' : ': substitute a few chosen waters in the supercell for low concentrations; both can be combined.'}
            </li>
            <li>
              {zh
                ? '取代基团（group 插件，如甲基）可挂在阳离子上，用于半笼形水合物：离子替换骨架水并把取代链伸进相邻的笼。'
                : 'Substituent groups (group plugins, e.g. methyl) attach to cations for semiclathrate hydrates, where ions replace framework waters and extend chains into adjacent cages.'}
            </li>
            <li>
              {zh
                ? '阴、阳离子数目必须相等；离子不能掺入氢有序相（晶胞插件声明 SUPPORTS_ION_DOPING = False）。'
                : 'Anion and cation counts must be equal; ions cannot be doped into hydrogen-ordered phases (unit-cell plugins declare SUPPORTS_ION_DOPING = False).'}
            </li>
          </ul>
        </GlassCard>

        <GlassCard blur={5} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5">
          <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            {zh ? '§3.3 质子缺陷与 Bjerrum 缺陷' : '§3.3 Protonic & Bjerrum defects'}
          </div>
          <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <li>
              {zh
                ? '水合氢（H₃O⁺）与氢氧根（OH⁻）成对替换两个水分子：前者接受 1、供给 3，后者接受 3、供给 1，都以 fixed edges 交给求解器。'
                : 'Hydronium (H₃O⁺) and hydroxide (OH⁻) replace pairs of waters: the former accepts 1 and donates 3, the latter accepts 3 and donates 1, both passed to the solver as fixed edges.'}
            </li>
            <li>
              {zh
                ? '位点可用氧位点的整数索引，或用 find_nearest_sites_pbc 按坐标就近定位。'
                : 'Positions are given by the integer index of an oxygen site or by proximity via find_nearest_sites_pbc.'}
            </li>
            <li>
              {zh
                ? '缺陷目前只通过 Python API 暴露（CLI 与 YAML 不可用），因为放置它们通常需要先检查超胞图或交互地找位点与键。'
                : 'Defects are currently exposed only through the Python API (not CLI or YAML), because placing them typically requires inspecting the supercell graph or locating sites and bonds interactively.'}
            </li>
          </ul>
        </GlassCard>

        <GlassCard blur={5} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5">
          <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            {zh ? '为什么要“先约束、后处理”' : 'Why constrain first, post-process later'}
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {zh
              ? '如果直接删边 / 加边，端点会变成 1 出 2 进之类的非正常水分子。GenIce3 的做法是：把 L / D 缺陷等价地写成求解阶段的临时约束（类水合氢 / 类氢氧根），让 genice-core 把周围网络一起配平，再在求解后的网络上删 / 加那一条边——端点于是回到 2 出 1 进（L）或 2 出 3 进（D），仍是一个完整的 H₂O，只是相邻两氧之间的质子数不对。'
              : 'Deleting or adding an edge directly would leave endpoints as abnormal waters (e.g. 1 out / 2 in). GenIce3 instead encodes L / D defects as temporary solver constraints (hydronium-like / hydroxide-like), lets genice-core balance the surrounding network, then removes or adds that one edge on the solved network — endpoints land at 2 out / 1 in (L) or 2 out / 3 in (D), still intact H₂O molecules, only with the wrong number of protons between the two oxygens.'}
          </p>
        </GlassCard>
      </div>
    </section>
  )
}

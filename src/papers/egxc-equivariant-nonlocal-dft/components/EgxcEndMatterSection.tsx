import { GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import { EGXC_VS_SKALA_COMPARISON, PROVENANCE_AUDIT_NOTES } from '../data/egxcData'

export function EgxcEndMatterSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'

  return (
    <section id="egxc-endmatter" className="flex scroll-mt-24 flex-col gap-6">
      {/* EG-XC vs Skala Architectural Contrast */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '06 · 深度架构对照（vs Skala-1.1）· 局限与文本溯源' : '06 · Architectural Contrast (vs Skala-1.1) · Limits & Audit'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '同脉相承的两条非局域神经泛函路线：EG-XC (ICLR 2025) vs Skala-1.1'
            : 'Two Paradigms of Non-Local Neural XC Functionals: EG-XC vs Skala-1.1'}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '两篇工作都将连续积分网格中的电子密度压缩到核中心几何点上打破 O(N_quad²) 瓶颈，但在张量耦合、图读出、SCF 训练反传策略以及规模化设计上走了差异鲜明的工程路线：'
            : 'Both functionals coarse-grain continuous grid densities onto nuclear centers to avoid O(N_quad²) all-to-all costs, yet diverge sharply on message passing, readout design, SCF differentiation, and scaling:'}
        </p>

        <div className="mt-5 overflow-x-auto rounded-2xl border border-black/8 bg-white/55 dark:border-white/10 dark:bg-white/[0.03]">
          <table className="w-full min-w-[660px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-black/10 text-[11px] text-slate-500 uppercase dark:border-white/10 dark:text-slate-400">
                <th className="px-4 py-3">{zh ? '比较维度' : 'Dimension'}</th>
                <th className="px-4 py-3 text-emerald-700 dark:text-emerald-300">EG-XC (Gao & Eberhard et al., ICLR 2025)</th>
                <th className="px-4 py-3 text-blue-700 dark:text-blue-300">Skala-1.1 (Luise et al., 2026)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5 leading-relaxed dark:divide-white/5">
              {EGXC_VS_SKALA_COMPARISON.map((row, idx) => (
                <tr key={idx} className="hover:bg-black/[0.02] dark:hover:bg-white/[0.02]">
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">{row.dimension[lang]}</td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{row.egxc[lang]}</td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{row.skala[lang]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Limitations & Provenance Audit */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-amber-600/25 bg-amber-500/8 p-5 dark:border-amber-400/25">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '论文诚实披露的核心局限性（§4 p. 6 & §6 p. 10）' : 'Author-Disclosed Limitations (§4 p. 6 & §6 p. 10)'}
            </h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <li>
                <strong>1. {zh ? '非严格普适性：' : 'Non-universality:'}</strong>{' '}
                {zh
                  ? '卷积模板依赖核坐标 R_i 作为质心，因此 E_XC[ρ] 显式依赖外部势 V_ext 的几何构型，而非纯 ρ 的普适泛函。'
                  : 'Using nuclear coordinates R_i as convolution centroids makes E_XC depend implicitly on V_ext geometry rather than ρ alone.'}
              </li>
              <li>
                <strong>2. {zh ? '无核体系失效：' : 'Nuclei-free systems impossible:'}</strong>{' '}
                {zh
                  ? '如均匀电子气（HEG）缺少离散核质心；作者建议未来可改用频域（Ewald）表达替代实空间核点云。'
                  : 'Systems without nuclei (homogeneous electron gas) cannot build R_i point clouds; frequency/Ewald embeddings are suggested.'}
              </li>
              <li>
                <strong>3. {zh ? '非局域分支缺少精确物理约束：' : 'Unconstrained non-local branch:'}</strong>{' '}
                {zh
                  ? '虽借由 ϵ_mGGA 继承半局域偏置，但 γ_NL 与 ϵ_NL 尚无已知方式强制全部精确约束，可能混入基组误差补偿。'
                  : 'While ϵ_mGGA anchors semi-local physics, γ_NL & ϵ_NL lack exact constraint guarantees and can absorb basis-set errors.'}
              </li>
              <li>
                <strong>4. {zh ? '仅限闭壳层 & SCF 耗时高于力场：' : 'Closed-shell only & DFT cost:'}</strong>{' '}
                {zh
                  ? '当前未显式编码自旋通道（α/β），尚不可直接用于开壳层反应/自由基；且每步需跑 15 步 KS-SCF，推理仍显著慢于纯 surrogate 力场。'
                  : 'Lacks spin-channel separation for open-shell systems/reactions, and full KS-SCF remains costlier than surrogate ML force fields.'}
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-black/10 bg-white/55 p-5 dark:border-white/10 dark:bg-white/[0.03]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '原文数据核验与未披露细节清单' : 'Manuscript Provenance & Undisclosed Details Audit'}
            </h3>
            <div className="mt-3 space-y-2.5">
              {PROVENANCE_AUDIT_NOTES.map((note, idx) => (
                <div key={idx} className="rounded-xl border border-black/8 bg-white/60 p-3 text-xs dark:border-white/10 dark:bg-white/[0.02]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900 dark:text-white">{note.item[lang]}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono-tech text-[10px] font-semibold uppercase ${
                        note.status === 'verified'
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : note.status === 'derived'
                            ? 'bg-blue-500/15 text-blue-700 dark:text-blue-300'
                            : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      {note.status}
                    </span>
                  </div>
                  <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-400">{note.detail[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}

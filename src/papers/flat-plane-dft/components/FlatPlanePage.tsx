import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Study, Readings, DataTable, Options, Slider, panel, labGrid } from '../../_shared/Study'
import { Plot, sample } from '../../_shared/Plot'
import { meta, sections, bibtex, fullText } from '../data/study'
import { hydrogen, gap, gaps } from '../engine/plane'
import { Surface } from './Surface'

export default function FlatPlanePage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  const [n, setN] = useState(1)
  const [share, setShare] = useState(0.5)
  const [state, setState] = useState<'pure' | 'mixed'>('mixed')
  const h = hydrogen(n, share)
  const format = (v: number) => v.toFixed(3)
  return (
    <Study
      {...props}
      {...{ meta, sections, bibtex, fullText }}
      related={[
        ['fractional-spins-static-correlation', zh ? '分数自旋与静态相关' : 'Fractional spins'],
        ['band-gap-localization', zh ? '局域误差与带隙' : 'Localization and gaps'],
        ['dm21-fractional-electron-functional', 'DM21'],
      ]}
      content={{
        surface: (
          <>
            <p>
              {zh
                ? '把 H₂⁺ 拉到无限远，让电子在两个位置、两种自旋之间等权叠加。每个位置的 α 和 β 占据各为 ¼。两个片段彼此等价，总能量为一个 H 的能量，因此每个片段恰好分得一半。这是式 (5) 的例子。'
                : 'Separate the two protons of H₂⁺ to infinity. An equal superposition over two sites and two spins assigns each site ¼ of an α electron and ¼ of a β electron. The sites are equivalent and their total energy is that of one H atom. Each therefore carries half that energy, as in Eq. (5).'}
            </p>
            <div className={labGrid}>
              <div className={panel}>
                <Slider
                  label={zh ? '总电子数 n' : 'Total electrons n'}
                  value={n}
                  min={0}
                  max={2}
                  step={0.01}
                  digits={2}
                  onChange={setN}
                />
                <Slider
                  label={zh ? '单占据部分的 α 比例' : 'α share of single occupancy'}
                  value={share}
                  min={0}
                  max={1}
                  step={0.01}
                  digits={2}
                  onChange={setShare}
                />
                <Options
                  label={zh ? '沿等自旋线取点' : 'Equal-spin presets'}
                  value={share === 0.5 ? String(n) : ''}
                  choices={[
                    ['0', 'H⁺'],
                    ['0.5', 'H₂⁺ / 2'],
                    ['1', 'H'],
                    ['2', 'H⁻'],
                  ]}
                  onChange={(v) => {
                    setN(Number(v))
                    setShare(0.5)
                  }}
                />
                <p className="text-sm">
                  {zh
                    ? '固定 n = 1，拖动第二个滑杆。蓝点移动了，能量仍为 −0.500 Eₕ。'
                    : 'Set n = 1 and sweep the second slider. The blue point moves while the energy stays at −0.500 Eₕ.'}
                </p>
              </div>
              <Surface n={n} share={share} zh={zh} />
            </div>
            <Readings
              items={[
                ['nα', format(h.alpha)],
                ['nβ', format(h.beta)],
                ['E / Eₕ', format(h.energy)],
                ['⟨S𝓏⟩ / ℏ', format((h.alpha - h.beta) / 2)],
              ]}
            />
            <p>
              {zh ? '当前系综中 H⁺、H、H⁻ 的权重依次为' : 'The weights of H⁺, H and H⁻ are'} {format(h.empty)}{' '}
              / {format(h.single)} / {format(h.pair)}
              {zh
                ? '。只有中性的单占据部分参与自旋分配。'
                : '. Only the singly occupied component can redistribute spin.'}
            </p>
          </>
        ),
        gap: (
          <>
            <p>
              {zh
                ? '式 (6) 的关键是分两步混合。先在同一整数电子数的简并基态之间分配权重，能量保持不变。再按分数电荷混合相邻整数态，能量做线性插值。取 H⁺ 为零点，用表 I 的舍入参考值 I = 0.500、A = 0.028 Eₕ 得到下式。'
                : 'Equation (6) separates two operations. Redistributing weight among degenerate ground states at fixed integer charge costs no energy. Mixing adjacent charge sectors then interpolates their energies linearly. Set H⁺ to zero and use the rounded Table I values I = 0.500 and A = 0.028 Eₕ.'}
            </p>
            <MathFormula
              display
              tex={'E(n)=\\begin{cases}-In & 0\\le n\\le1 \\\\ -I-A(n-1)&1\\le n\\le 2\\end{cases}'}
            />
            <div className={labGrid}>
              <div className={panel}>
                <Slider
                  label={zh ? '沿电荷方向移动 n' : 'Charge coordinate n'}
                  value={n}
                  min={0}
                  max={2}
                  step={0.01}
                  digits={2}
                  onChange={setN}
                />
                <p className="text-sm">
                  {zh ? '当前斜率' : 'Slope'}{' '}
                  <strong>{n === 1 ? '−0.500 → −0.028' : n < 1 ? '−0.500' : '−0.028'} Eₕ</strong>
                </p>
                <p>
                  {zh
                    ? '在整数处，能量连续，两侧导数相差 0.472 Eₕ。这一差值就是基本能隙。'
                    : 'At the integer the energy is continuous. Its two one-sided slopes differ by 0.472 Eₕ, the fundamental gap.'}
                </p>
              </div>
              <Plot
                title={zh ? '电荷截面 · E / Eₕ' : 'Charge cut · E / Eₕ'}
                xLabel="n = nα + nβ"
                xTicks={[0, 0.5, 1, 1.5, 2]}
                yTicks={[-0.6, -0.45, -0.3, -0.15, 0]}
                cursor={n}
                curves={[
                  { name: 'H⁺ → H', points: sample(0, 1, 100, (x) => hydrogen(x, 0.5).energy) },
                  { name: 'H → H⁻', points: sample(1, 2, 100, (x) => hydrogen(x, 0.5).energy) },
                ]}
              />
            </div>
            <MathFormula display tex={'E_g=\\mu_+-\\mu_-=I-A=\\Delta\\epsilon_{\\rm GKS}+\\mathcal D_{xc}'} />
            <p>
              {zh
                ? '在 H[½,½]，两种自旋轨道由对称性简并。按式 (8) 的分解，广义 Kohn–Sham 轨道能隙消失后，剩余能隙必须来自交换关联项的显式导数不连续。'
                : 'At H[½,½], symmetry enforces degenerate spin orbitals. Once the generalized Kohn–Sham orbital gap vanishes, Eq. (8) attributes the remaining gap to the explicit derivative discontinuity in exchange and correlation.'}
            </p>
          </>
        ),
        table: (
          <>
            <Options
              label={zh ? '表 I 的一电子态' : 'One-electron state in Table I'}
              value={state}
              onChange={setState}
              choices={[
                ['pure', 'H[1, 0]'],
                ['mixed', 'H[½, ½]'],
              ]}
            />
            <DataTable
              caption={
                zh
                  ? '表 I · 导数得到的 I、A 与复算能隙，单位 Eₕ。最后一行为实验参照。'
                  : 'Table I · Derivative I, A and recomputed gap in Eₕ. Last row gives the experimental reference.'
              }
              head={[zh ? '方法' : 'Method', 'I', 'A', 'I − A', zh ? '与参考之差' : 'Gap error']}
              rows={gaps.map((m) => [
                m.name,
                ...m[state].map(format),
                format(gap(m[state])),
                format(gap(m[state]) - gap(gaps[4][state])),
              ])}
            />
            <p>
              {state === 'mixed'
                ? zh
                  ? '前三行的 I 和 A 分别相等，导数能隙都为零。式 (7) 恢复了折角，但它的 A 为负，导致能隙比参考值大 0.104 Eₕ。'
                  : 'I equals A in each of the first three rows. Equation (7) restores a kink, but its negative A makes the gap 0.104 Eₕ too large.'
                : zh
                  ? 'MCY3 在纯自旋端点给出 0.425 Eₕ，接近参考。切换到等权混合态，看看这种接近能否保持。'
                  : 'MCY3 gives 0.425 Eₕ at the pure-spin endpoint. Switch to the equal mixture to see whether this agreement survives.'}
            </p>
          </>
        ),
        limits: (
          <>
            <p>
              {zh
                ? '附录式 (10)–(15) 把 q 个相同片段放到无限远，给其中 p 个片段各多加一个电子，再对所有等价排列叠加。证明用到整数能量的凸性条件、尺寸可加性和平移不变性。等能结论要求混合的是简并基态。'
                : 'In Appendix Eqs. (10)–(15), p of q infinitely separated copies receive an extra electron. Superposing equivalent permutations produces identical fragments. The argument uses integer-energy convexity, size extensivity and translation invariance. Spin constancy requires degenerate ground states.'}
            </p>
            <p>
              {zh
                ? '公式与图表编号沿用 arXiv:0809.5108v1。页面按表 I 的精度重建图 1 的几何关系。原文图 2 的 cc-pVQZ 自洽计算未在浏览器重跑，式 (7) 是作者为氢构造的示例。'
                : 'Numbering follows arXiv:0809.5108v1. The surface reconstructs Fig. 1 at Table I precision. The cc-pVQZ calculations of Fig. 2 were not repeated here. Equation (7) is the authors’ illustrative construction for hydrogen.'}
            </p>
          </>
        ),
      }}
    />
  )
}

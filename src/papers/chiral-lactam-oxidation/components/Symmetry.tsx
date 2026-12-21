import { useState } from 'react'
import { Options, panel } from '../../_shared/Study'

type Side = 'start' | 'A' | 'B'

const carbonyl = 'text-blue-700 dark:text-blue-300'
const remote = 'text-rose-700 dark:text-rose-300'

/** Ring held in the same orientation throughout. The C4–S bond points away. */
function Piperidine({ side, zh }: { side: Side; zh: boolean }) {
  const symmetric = side === 'start'
  const caption = symmetric
    ? zh ? '底物 · 对称的 4-取代哌啶' : 'Substrate · symmetric 4-substituted piperidine'
    : zh ? '产物 · ' + side + ' 侧生成羰基，C4 成为手性中心' : 'Product · carbonyl on side ' + side + ', stereogenic C4'

  return (
    <figure className="min-w-0 rounded-2xl border border-slate-500/20 bg-white/55 p-3 dark:bg-slate-950/35">
      <svg viewBox="0 0 300 259" className="mx-auto block w-full max-w-[330px]" role="img" aria-label={caption}
        fill="currentColor" textAnchor="middle" fontSize="17" fontWeight="500">
        {symmetric && (
          <path d="M150 87V178" fill="none" stroke="currentColor" opacity=".45" strokeDasharray="3 5" strokeWidth="1.6" />
        )}
        <text x="150" y="22">Boc</text>
        <path d="M150 29V56" stroke="currentColor" strokeWidth="2.3" />
        <text x="150" y="76" fontSize="19">N</text>
        {(['A', 'B'] as const).map((id) => {
          const chosen = side === id
          const left = id === 'A'
          const labelX = left ? 50 : 250
          return (
            <g key={id}>
              <g transform={left ? 'translate(300 0) scale(-1 1)' : undefined}>
                <path d="M161 76L202 100V160L150 190" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
                <circle cx="202" cy="100" r="12" className={chosen ? carbonyl : ''} opacity={chosen ? 0.17 : 0.07} />
                {chosen && (
                  <path d="M199 98L240 74M202 104L243 80" className={carbonyl} fill="none" stroke="currentColor" strokeWidth="2.5" />
                )}
              </g>
              {chosen && <text x={labelX} y="78" fontSize="20" className={carbonyl}>O</text>}
              <g className={chosen ? carbonyl : 'text-slate-600 dark:text-slate-300'}>
                <rect x={labelX - 17} y="113" width="34" height="31" rx="10" opacity=".10" />
                <text x={labelX} y="134" fontWeight="700">{id}</text>
              </g>
            </g>
          )
        })}
        <g className={symmetric ? '' : remote}>
          <circle cx="150" cy="190" r="11" opacity={symmetric ? 0 : 0.18} />
          <text x="150" y="148" fontSize="18" fontWeight="650">{symmetric ? '' : 'C4*'}</text>
          {!symmetric && <path d="M150 156V178" stroke="currentColor" strokeDasharray="2 4" strokeWidth="1.5" />}
        </g>
        {Array.from({ length: 7 }, (_, i) => (
          <path key={i} d={'M' + (148.9 - i * 0.77) + ' ' + (194 + 5.5 * i) + 'h' + (2.2 + i * 1.54)} stroke="currentColor" strokeWidth="2" />
        ))}
        <text x="144.5" y="248" textAnchor="start">SO₂Ar</text>
      </svg>
      <figcaption className="text-center text-sm font-semibold" aria-live="polite">{caption}</figcaption>
    </figure>
  )
}

export function Symmetry({ zh }: { zh: boolean }) {
  const [side, setSide] = useState<Side>('B')
  return (
    <>
      <p>
        {zh
          ? '看表 2 的化合物 28。先从氮原子向下找到环对面的碳 C4。它连着氢、芳磺酰基和环上的两条碳链。在起始哌啶中，沿两条链走到氮，依次碰到的都是两个 CH₂。两条路等价，所以 C4 没有手性。'
          : 'Look at compound 28 in Table 2. The carbon opposite nitrogen, C4, bears hydrogen, an arylsulfonyl group and two paths around the ring. In the starting piperidine, each path passes through two CH₂ groups before reaching nitrogen. The paths are equivalent, so C4 is not stereogenic.'}
      </p>
      <div className="grid items-center gap-4 md:grid-cols-2">
        <Piperidine side={side} zh={zh} />
        <div className={panel}>
          <Options<Side>
            label={zh ? '选一个与氮相邻的碳进行氧化' : 'Choose a carbon next to nitrogen to oxidize'}
            choices={[
              ['start', zh ? '起始物' : 'Start'],
              ['A', zh ? '氧化 A' : 'Oxidize A'],
              ['B', zh ? '氧化 B' : 'Oxidize B'],
            ]}
            value={side} onChange={setSide}
          />
          <div className="grid gap-2 font-mono-tech text-[14px]" aria-live="polite">
            {(['A', 'B'] as const).map(id => (
              <span key={id} className={side === id ? carbonyl + ' font-semibold' : ''}>
                {id}　C4–CH₂–{side === id ? 'C(=O)' : 'CH₂'}–N
              </span>
            ))}
          </div>
          <p className="text-sm leading-6">
            {zh
              ? '在 A、B 间切换。保持朝向不变，虚楔键始终指向纸面后方。只有羰基的位置变了，两个产物却互为不可重叠的镜像。'
              : 'Switch between A and B while keeping the hashed bond pointing away. Moving the carbonyl to the opposite side produces a mirror image that cannot be superimposed on the first product.'}
          </p>
          <p className="text-xs leading-5 text-slate-600 dark:text-slate-300">
            {zh
              ? '结构示意 · Boc 为叔丁氧羰基保护基，Ar 为 2,6-二甲基苯基。A、B 仅标记图中位置。'
              : 'Structural diagram · Boc is tert-butoxycarbonyl. Ar is 2,6-dimethylphenyl. A and B mark positions in this drawing.'}
          </p>
        </div>
      </div>
      <p>
        {zh
          ? '化学家把这样的两个位置叫作对映异位。反应后，平面的羰基碳仍然没有手性。真正发生变化的是远端 C4，它现在连着四种不同的基团。这个过程叫去对称化。原文中 28 的收率为 80%，两种对映体的比例（e.r.）为 99∶1。'
          : 'These sites are enantiotopic. The planar carbonyl carbon remains achiral, while the remote C4 now has four distinct groups. This is desymmetrization. The authors isolated 28 in 80% yield with a 99:1 enantiomeric ratio (e.r.).'}
      </p>
    </>
  )
}

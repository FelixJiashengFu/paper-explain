import type { Lang } from '@/data/paperTypes'

const stages = [
  { zh: '羧酸', en: 'Carboxylic acid' },
  { zh: '脱羧制盐 · 15', en: 'Decarboxylation · 15' },
  { zh: '香草醇的酚氧成醚 · 44', en: 'Phenolic ether · 44' },
]

// Track the same 1-fluorocyclopropyl fragment through Table 1 and Fig. 3c.
// Skeletal formulas redrawn for this walkthrough. Counterion omitted.
export function Molecules({ lang }: { lang: Lang }) {
  return (
    <figure>
      <div className="grid gap-3 md:grid-cols-3">
        {stages.map(({ zh, en }, i) => (
          <div className="rounded-2xl bg-slate-500/[.06] px-2 pb-3 text-center dark:bg-white/[.06]" key={en}>
            <svg viewBox="0 0 244 156" role="img" aria-label={lang === 'zh' ? zh : en}
              className="mx-auto w-full max-w-64 text-[16px] font-medium"
              fill="currentColor" strokeWidth="2.25" strokeLinejoin="round" strokeLinecap="round">
              <g transform={['translate(38 0)', 'translate(33 0)', undefined][i]}>
                <g className="text-blue-700 dark:text-blue-300">
                  <path d="M45 78 L23 116 H67 Z M45 78 L27 47" fill="none" stroke="currentColor" />
                  <text x="17" y="43">F</text>
                </g>
                {i === 0 && (
                  <g>
                    <path d="M45 78 H91 M91 78 L115 42 M120 45 L98 78 M91 78 L113 111" stroke="currentColor" fill="none" />
                    <text x="116" y="38">O</text>
                    <text x="113" y="128">OH</text>
                  </g>
                )}
                {i === 1 && (
                  <g>
                    <path d="M45 78 H80" stroke="currentColor" />
                    <text x="85" y="84">S</text>
                    <text x="100" y="82" fontSize="14">+</text>
                    <text x="141" y="84">S</text>
                    {[1, -1].map((direction) => (
                      <g key={direction} transform={direction === 1 ? undefined : 'translate(0 156) scale(1 -1)'}
                        fill="none" stroke="currentColor">
                        <path d="M95 69 L104 54 H132 L141 69 M104 54 L90 30 L104 6 H132 L146 30 L132 54" />
                        <path d="M107 49 H129 M96 30 L107 11 M129 11 L140 30" />
                      </g>
                    ))}
                  </g>
                )}
                {i === 2 && (
                  <g>
                    <path d="M45 78 L70 91" stroke="currentColor" className="text-teal-700 dark:text-teal-300" strokeWidth="3" />
                    <text x="73" y="100" className="text-teal-700 dark:text-teal-300">O</text>
                    <g stroke="currentColor" fill="none">
                      <path d="M89 89 L105 78 L121 50 H153 L169 78 L153 106 H121 L105 78 M169 78 H187 M121 50 L111 32" />
                      <path d="M111 78 L124 55 M150 55 L163 78 M150 101 H124" />
                    </g>
                    <text x="100" y="27">OMe</text>
                    <text x="190" y="83" fontSize="14">CH₂OH</text>
                  </g>
                )}
              </g>
            </svg>
            <p className="text-sm font-semibold">{lang === 'zh' ? zh : en}</p>
          </div>
        ))}
      </div>
      <figcaption className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
        {lang === 'zh'
          ? '据表 1 和图 3c 重绘。蓝色三元环保留，羧基碳随 CO₂ 离开。绿色标出新形成的 C–O 键和酚氧。盐的反离子省略。'
          : 'Redrawn from Table 1 and Fig. 3c. The blue ring stays, the carboxyl carbon leaves as CO₂, and the new C–O bond and phenolic oxygen appear in teal. The counterion is omitted.'}
      </figcaption>
    </figure>
  )
}

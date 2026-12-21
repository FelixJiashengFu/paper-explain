import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { Options, Slider, linkStyle, panel } from '../../_shared/Study'
import { apparentKie, isotope, s1, type Site } from '../engine/selectivity'

const major = 'text-blue-700 dark:text-blue-300'
const minor = 'text-amber-800 dark:text-amber-300'

function LabelledS1({ site, zh }: { site: Site; zh: boolean }) {
  const left = site === 'other' ? 'D' : 'H'
  const right = site === 'preferred' ? 'D' : 'H'
  const title = zh ? 'S1 的左右两侧 α 位' : 'The two α sites of S1'
  return (
    <svg viewBox="0 0 288 233" className="mx-auto block w-full max-w-64" role="img"
      aria-label={title + ' · ' + left + '₂ / ' + right + '₂'} textAnchor="middle" fill="currentColor" fontSize="17">
      <text x="144" y="20">Boc</text>
      <text x="144" y="58" fontWeight="600">N</text>
      <path d="M144 26V40M134 58L90 89L111 152H177L198 89L154 58M111 152L144 196L177 152"
        fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round"/>
      <path d="M111 152L72 162L70 150ZM177 152L216 162L218 150ZM144 196L139 210H149Z" />
      <text x="58" y="163">H</text><text x="230" y="163">H</text>
      <text x="137" y="227" textAnchor="start">OBz</text>
      {[left, right].map((label, i) => (
        <g key={i} className={i ? major : minor}>
          <g transform={i ? 'translate(288 0) scale(-1 1)' : undefined}>
            <path d="M90 89L62 56M90 89L44 98" stroke="currentColor" strokeWidth="2" fill="none" />
            <circle cx="90" cy="89" r="12" opacity=".15" />
          </g>
          <text x={i ? 235 : 53} y="52" fontWeight="700">{label}</text>
          <text x={i ? 257 : 31} y="106" fontWeight="700">{label}</text>
        </g>
      ))}
    </svg>
  )
}

export function Isotope({ zh }: { zh: boolean }) {
  const [site, setSite] = useState<Site>('preferred')
  const [kie, setKie] = useState(Number(apparentKie.toFixed(2)))
  const { preferred } = isotope(kie, site)
  const observed = site === 'neither' || (site === 'preferred' && kie === 5.71)
  return (
    <>
      <p>
        {zh
          ? '图 4a 换用双环底物 S1。用 (S)-C12 氧化时，右侧与左侧产物的比例为 97∶3。研究者把右边的 CH₂ 换成 CD₂，比例随即降到 85∶15。较难断裂的 C–D 键拖慢了催化剂原本偏爱的那条路径。'
          : 'Fig. 4a uses a different substrate, bicyclic S1. With (S)-C12, oxidation favours the right side by 97:3. Replacing that CH₂ group with CD₂ shifts the split to 85:15. Breaking C–D slows down the path the catalyst initially favours.'}
      </p>
      <div className="grid items-center gap-4 md:grid-cols-2">
        <div className={panel}>
          <Options<Site>
            label={zh ? 'S1 · 选择氘标记位置' : 'S1 · choose the labelled site'}
            choices={[
              ['neither', zh ? '不标记' : 'No D'],
              ['preferred', zh ? '右侧 CD₂' : 'Right CD₂'],
              ['other', zh ? '左侧 CD₂' : 'Left CD₂'],
            ]}
            value={site} onChange={setSite}
          />
          <Slider label="KIE · kH / kD" min={1} max={8} step={0.01} digits={2} value={kie} onChange={setKie} />
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <button type="button" className={linkStyle} onClick={() => { setSite('preferred'); setKie(5.71) }}>
              {zh ? '实验值 5.71' : 'Experimental 5.71'}
            </button>
            <button type="button" className={linkStyle} onClick={() => { setSite('preferred'); setKie(s1.calculatedKie) }}>
              DFT 5.15
            </button>
          </div>
          <p className="text-sm leading-6">
            {zh
              ? '把标记移到左侧。如果原本就慢的那一侧再减速，右侧产物会变多还是变少？未标记时，改变 KIE 不影响结果。'
              : 'Move D to the left. If the slower path slows down further, how does the right-hand share change? Without a label the KIE slider has no effect.'}
          </p>
        </div>
        <figure className="min-w-0 rounded-2xl border border-slate-500/20 bg-white/55 p-4 dark:bg-slate-950/35">
          <LabelledS1 site={site} zh={zh} />
          <figcaption className="mt-4 space-y-2 text-sm leading-5" aria-live="polite">
            <div className="flex justify-between gap-2 font-medium tabular-nums">
              <span className={minor}>{zh ? '氧化左侧' : 'Left'} · {(100 - preferred).toFixed(1)}%</span>
              <span className={major}>{zh ? '氧化右侧' : 'Right'} · {preferred.toFixed(1)}%</span>
            </div>
            <div className="flex h-3 overflow-hidden rounded-full bg-amber-600 dark:bg-amber-400" aria-hidden="true">
              <div className="ml-auto bg-blue-700 dark:bg-blue-400" style={{ width: preferred + '%' }} />
            </div>
            <div className="text-center text-xs text-slate-600 dark:text-slate-300">
              {observed
                ? zh ? '按图 4a 复算 · 四舍五入' : 'Reconstruction of Fig. 4a · rounded'
                : zh ? '两条路径的模型推算' : 'Two-path model estimate'}
            </div>
          </figcaption>
        </figure>
      </div>
      <p>
        {zh
          ? '复算时，假设两条路径直接竞争，标记只改变被标记路径的速率。两次实验都用右侧产物量除以左侧产物量，再把两个比值相除，左侧速率便消去了。这给出表观动力学同位素效应（KIE）。'
          : 'Assume two competing paths and let the isotope substitution affect only the labelled path. Divide the right-to-left ratio before labelling by that after labelling. The unchanged left-hand rate cancels, giving the apparent kinetic isotope effect (KIE).'}
      </p>
      <MathFormula display tex="\frac{k_\mathrm{H}}{k_\mathrm{D}}=\frac{97/3}{85/15}\approx 5.71" />
      <p>
        {zh
          ? '原文第 7–8 页还给出两条线索。交叉实验未见氢氘交换，削弱了中间体快速互变、最后才被选择性捕获的解释。含环丙烷的底物没有出现自由基开环，也使长寿命碳自由基途径不太可能。结合 KIE，证据支持最初的氢负离子转移参与限速并决定对映选择性。'
          : 'Pages 7–8 provide two more clues. The crossover test detected no H/D scrambling, weighing against rapid interconversion followed by selective capture. Cyclopropanes stayed intact, disfavoring long-lived carbon radicals. Together with the KIE, these observations support initial hydride transfer as a rate-influencing and enantiodetermining step.'}
      </p>
      <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
        {zh
          ? '读图提醒 · 右侧标记时，氧化右侧会失去这两个 D，氧化左侧则会保留它们。图 4a 将 85∶15 记作 e.r.，这里按两种氧化位置的产物比来读。左侧标记是本页的假设实验。'
          : 'Reading Fig. 4a · With CD₂ on the right, oxidation there removes both D atoms. Oxidation on the left retains them. We therefore use the reported 85:15 e.r. as a branching ratio. Left-side labelling is a hypothetical test here.'}
      </p>
    </>
  )
}

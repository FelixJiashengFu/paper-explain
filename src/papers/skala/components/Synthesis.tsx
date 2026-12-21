import { useState } from 'react'
import { GlassTabs } from '@/components/liquid-glass'
import type { PaperPageProps } from '@/data/paperTypes'
import { chapterHref } from '@/data/collections'
import { sources, type Source } from '../data/sources'
import { meta } from '../data/collection'

const comparisons = [
  {
    pair: [0, 3],
    headline: { zh: '能把 4.71× 和 16.79× 相乘吗？', en: 'Can we multiply 4.71× by 16.79×?' },
    evidence: [
      { zh: '泛素 · M06-2X · 8 张与 128 张 A100 的整项任务', en: 'Ubiquitin · M06-2X · full job on 8 vs 128 A100s' },
      { zh: '512 个水分子 · PBE · 28 核 CPU 与单张 H100 的平均单步', en: '512 waters · PBE · average iteration on 28 CPU cores vs one H100' },
    ],
    numbers: ['1439.4 / 305.5 ≈ 4.71', '226.28 / 13.48 ≈ 16.79'],
    refs: ['p. 27 · Table 4', 'p. 9 · Table I'],
    answer: {
      zh: '不能。一个比值改变了卡数，另一个换了硬件与程序。体系、泛函和计时范围都不同。要测 Skala 整体加速，需要在同一分子、基组、网格和收敛标准下比较两次完整任务。',
      en: 'No. One experiment changes GPU count, the other changes hardware and software. Systems, functionals and timed work differ. An end-to-end Skala comparison needs the same molecule, basis, grid and convergence criteria for both runs.',
    },
  },
  {
    pair: [1, 2],
    headline: { zh: '公开的 73,040 个分子能重建训练集吗？', en: 'Can the 73,040 public molecules reconstruct the training set?' },
    evidence: [
      { zh: '中性闭壳层分子的 W1-F12 原子化能', en: 'W1-F12 atomization energies for neutral closed-shell molecules' },
      { zh: '更大的 TAE 数据行占全部训练标签的比例', en: 'Share of training labels in the larger TAE row' },
    ],
    numbers: ['TAE25 · 73,040', '118,485 / 409,424 ≈ 28.9%'],
    refs: ['pp. 5–6 · Data records', 'p. 23 · Extended Data Fig. 6'],
    answer: {
      zh: '公开部分只覆盖较大的 TAE 集合中的一部分。训练还包括反应路径、扭曲构型、非共价相互作用等标签。Skala §7.3 列明多组内部数据未公开，不能据此重建全部训练过程。',
      en: 'The release covers part of the broader TAE set. Training also includes reaction paths, distorted geometries and noncovalent interactions. Skala §7.3 lists unreleased datasets, preventing full reconstruction from the public release.',
    },
  },
  {
    pair: [2, 3],
    headline: { zh: '换成 Skala，能直接估算一次作业多久吗？', en: 'Can we predict wall time after switching to Skala?' },
    evidence: [
      { zh: 'Skala 与 r²SCAN 在 A100 上的 XC 积分耗时差异', en: 'Difference in XC timing for Skala vs r²SCAN on A100' },
      { zh: 'PBE 水簇的一步 SCF 包含多项操作', en: 'One PBE iteration on a water cluster includes multiple operations' },
    ],
    numbers: ['≤ 30%', '512 H₂O · A100 · 31.20 s'],
    refs: ['pp. 10–11 · Fig. 4', 'p. 9 · Table I'],
    answer: {
      zh: '还缺少其他计算项和总迭代数。Skala 的图 4 没有计入库仑矩阵构建、对角化与收敛过程。PySCF 的例子换了任务和泛函。直接把 31.20 秒乘以 1.3 得不到 Skala 作业时间。',
      en: 'Other costs and the iteration count are missing. Skala Fig. 4 excludes Coulomb construction, diagonalization and convergence. The PySCF example uses a different task and functional. Multiplying 31.20 s by 1.3 cannot give the Skala job time.',
    },
  },
]

function sourceLink(source: Source, lang: PaperPageProps['lang']) {
  return <a className="sk-text-link" href={chapterHref(meta.slug, source.id)}>{source.label[lang]} ↗</a>
}

export function Synthesis({ lang }: PaperPageProps) {
  const zh = lang === 'zh'
  const [choice, setChoice] = useState('0')
  const item = comparisons[Number(choice)]
  return <section id="synthesis" className="sk-reader sk-paper">
    <div className="sk-kicker">{zh ? '跨论文对读' : 'Reading across papers'}</div>
    <h2>{zh ? '哪些数字能放在一起比较？' : 'Which numbers are comparable?'}</h2>
    <div className="sk-controls">
      <GlassTabs size="sm" value={choice} onValueChange={setChoice}
        aria-label={zh ? '跨论文对比' : 'Comparison'}
        options={(zh ? ['加速比', '数据量', '作业耗时'] : ['Speedup', 'Labels', 'Time']).map((label,i) => ({ label, value: String(i) }))} />
    </div>
    <div className="sk-block" aria-live="polite">
      <h3>{item.headline[lang]}</h3>
      <div className="sk-pair">
        {item.pair.map((idx, i) => <div key={idx}>
          {sourceLink(sources[idx], lang)}
          <p><strong className="font-mono-tech">{item.numbers[i]}</strong></p>
          <p>{item.evidence[i][lang]}</p>
          <p className="sk-source">{item.refs[i]}</p>
        </div>)}
      </div>
      <p className="sk-note">{item.answer[lang]}</p>
    </div>
    <div className="sk-next">
      <a className="sk-text-link" href={chapterHref(meta.slug)}>↑ {zh ? '返回导读' : 'Reading guide'}</a>
      <a className="sk-text-link" href="#/collections">{zh ? '浏览专题合集' : 'Browse collections'} ↗</a>
    </div>
  </section>
}

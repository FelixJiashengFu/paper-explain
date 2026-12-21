import { useState } from 'react'
import { ArrowDownRight, ArrowUp, ArrowUpRight, Check, Copy, Layers, Link } from 'lucide-react'
import { GlassButton, GlassCard } from '@/components/liquid-glass'
import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import { chapterHref } from '@/data/collections'
import type { Lang, PaperPageProps } from '@/data/paperTypes'
import { bibtex, meta, sections } from '../data/collection'
import { sources, type Source } from '../data/sources'
import { Accelerated } from './Accelerated'
import { Tae } from './Tae'
import { Functional } from './Functional'
import { PySCF } from './PySCF'
import { Synthesis } from './Synthesis'
import './skala.css'

const chapters = [Accelerated, Tae, Functional, PySCF]
const href = (id?: string) => chapterHref(meta.slug, id)
const sectionHref = (id: string) => id === 'overview' ? href() :
  sources.some(s => s.id === id) ? href(id) : undefined

function CopyButton({ lang, source, link = false }: { lang: Lang; source?: Source; link?: boolean }) {
  const zh = lang === 'zh'
  const [copied, setCopied] = useState(false)
  const [fallback, setFallback] = useState('')
  const label = link ? (zh ? '复制章节链接' : 'Copy link') : source
    ? (zh ? '复制 BibTeX' : 'Copy BibTeX')
    : (zh ? '复制四篇 BibTeX' : 'Copy all four citations')
  async function copy() {
    const value = link ? new URL(href(source?.id), location.href).href :
      (source ? [source] : sources).map(bibtex).join('\n\n')
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setFallback('')
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setFallback(value)
    }
  }
  return <>
    <GlassButton size="sm" icon={copied ? <Check /> : link ? <Link /> : <Copy />} iconPosition="start" onClick={copy}>
      {copied ? (zh ? '已复制' : 'Copied') : label}
    </GlassButton>
    {fallback && <textarea readOnly className="w-full rounded-xl border p-3 text-xs" aria-label={label} onFocus={e => e.target.select()} value={fallback} />}
  </>
}

// A schematic of the fine grid around three nuclei, not a calculated density.
function GridIllustration({ lang }: { lang: Lang }) {
  const centers = [[90, 110, 36], [199, 93, 56], [272, 132, 27]]
  return <svg className="sk-illustration" viewBox="0 0 366 216" role="img"
    aria-label={lang === 'zh' ? '示意图，三个原子中心及其周围的积分网格' : 'Schematic of quadrature grids around three atomic centers'}>
    <defs>
      <linearGradient id="sk-spectrum" x1="0" x2="1" y1="1" y2="0">
        <stop stopColor="#046c81" /><stop offset=".48" stopColor="#159888" /><stop offset="1" stopColor="#6970ce" />
      </linearGradient>
    </defs>
    <g fill="none" stroke="url(#sk-spectrum)">
      {Array.from({ length: 43 }, (_, j) => {
        const d = j - 21
        const curve = Array.from({length: 107}, (_, i) => {
          const x = i * 3.3 + 8
          const surface = centers.reduce((acc, [cx, , height]) =>
            acc + height * Math.exp(-((x - cx) ** 2 / 1760 + (d / 11) ** 2)), 0)
          return (x + d * .36).toFixed(1) + ',' + (137 + d * 3.25 - surface - x * .033).toFixed(1)
        }).join(' ')
        return <polyline key={j} points={curve} opacity={.14 + .64 * (1 - Math.abs(d) / 22)} strokeWidth={j % 5 ? .78 : 1.55} />
      })}
    </g>
    <path d="M90 110L199 93 272 132" stroke="var(--sk-ink)" strokeDasharray="3 4" fill="none" opacity=".6" />
    {centers.map(([cx, cy, size]) => <g key={cx} transform={'translate(' + cx + ' ' + cy + ')'}>
      {[.36,.68,1,1.32].map((scale, i) => {
        const count = 12 * (i + 1)
        return <g key={i} fill="var(--sk-accent)" opacity={.9 - .12 * i}>
          {Array.from({length: count}, (_, k) => {
            const a = (2 * Math.PI * k) / count + i * .7
            return <circle key={k} cx={scale * size * Math.cos(a)} cy={scale * size * Math.sin(a)} r={i < 1 ? 1.7 : 1.2} />
          })}
        </g>
      })}
      <circle r="6.5" stroke="white" strokeWidth="2" fill="#c95932" />
    </g>)}
  </svg>
}

function Guide({ lang, isDark }: PaperPageProps) {
  const zh = lang === 'zh'
  return (
    <section id="overview" className="sk-reader">
      <GlassCard blur={7} tint={isDark ? .7 : .82} className="sk-cover rounded-[28px]">
        <div className="sk-kicker flex flex-wrap items-center gap-2">
          <a href="#/collections" className="inline-flex items-center gap-1 hover:underline"><Layers size={15} />{zh ? '专题合集' : 'Collections'}</a>
          <span> / </span>{zh ? '四篇论文' : 'Four papers'} · arXiv · 2024–2026
        </div>
        <div className="sk-heading">
          <div>
            <h1 className="font-editorial" aria-label={meta.title[lang]}>{zh
              ? <>Skala 合集<br /><span className="sk-subtitle">从原子化能到自洽计算</span></>
              : <>The Skala collection<br /><span className="sk-subtitle">From atomization energies to self-consistency</span></>}</h1>
            <p>{meta.summary[lang]}</p>
          </div>
          <GridIllustration lang={lang} />
        </div>
        <ol className="sk-map">
          {sources.map(({id, label}, i) => (
            <li key={id}>
              <a href={href(id)} className="sk-jump">
                <span className="sk-kicker flex items-center justify-between gap-1">0{i+1} · {label[lang].split(' · ')[0]} <ArrowDownRight size={16} /></span>
                <strong>{meta.metrics[i].value[lang]}</strong>
                <span>{meta.metrics[i].label[lang]}</span>
              </a>
            </li>
          ))}
        </ol>
        <div className="sk-controls">
          <GlassButton asChild material="tinted" className="bg-teal-800 text-white dark:bg-teal-700" icon={<ArrowDownRight />} size="sm">
            <a href={href('functional')}>{zh ? '先读 Skala 主论文' : 'Start with Skala'}</a>
          </GlassButton>
          <CopyButton lang={lang} />
        </div>
      </GlassCard>
      <div className="sk-guide">
        <h3>{zh ? '四篇论文之间，哪几条线直接相连？' : 'How are the four papers connected?'}</h3>
        <p>{zh
          ? '把第三篇 Skala 放在中心。第二篇 TAE25 公开了部分训练与验证用的参照数据。第一篇介绍的 Accelerated DFT 和第四篇介绍的 PySCF，则分别对应云端计算与开源接入两条路径。可以直接读第三篇，再按需要回看数据或软件。'
          : 'Start with paper 03. TAE25 releases a subset of the reference data used for training and validation. Accelerated DFT and PySCF illustrate two ways of using the functional, through a cloud service or in an open-source calculation. Follow the data or the implementation as needed.'}</p>
        <p className="sk-source">{zh
          ? '跨文献依据 · Skala §5、§7.2–7.4（pp. 11, 17–19）。2024 年的加速论文与 PySCF 十年综述提供软件背景，各自的基准使用其他泛函。'
          : 'Connections · Skala §§5, 7.2–7.4 (pp. 11, 17–19). The 2024 acceleration paper and the PySCF review provide software context. Their timing benchmarks use other functionals.'}</p>
      </div>
    </section>
  )
}

function ChapterHeader({ lang, source, number }: { lang: Lang; source: Source; number: number }) {
  const zh = lang === 'zh'
  const authors = source.authors.split('; ')
  const version = source.reference.slice(6)
  return <header className="sk-chapter-head">
    <div className="sk-kicker">0{number} / 04　{source.label[lang]}</div>
    <h2>{source.title[lang]}</h2>
    {zh && <p lang="en" className="sk-original">{source.title.en}</p>}
    <details>
      <summary>{authors[0]}, {authors[1]}, …, {authors[authors.length - 1]} · {authors.length} {zh ? '位作者' : 'authors'}</summary>
      <p>{source.authors}</p>
    </details>
    <p className="sk-source">{source.affiliation[lang]} · {source.date} · {source.pages} {zh ? '页' : 'pp.'}</p>
    <div className="sk-controls">
      <a href={'https://arxiv.org/abs/' + version} target="_blank" rel="noreferrer" className="sk-text-link">{source.reference}<ArrowUpRight size={14} /></a>
      <a href={'https://arxiv.org/pdf/' + version} target="_blank" rel="noreferrer" className="sk-text-link">{zh ? '原文 PDF' : 'PDF'}<ArrowUpRight size={14} /></a>
      <CopyButton lang={lang} source={source} />
      <CopyButton lang={lang} source={source} link />
    </div>
  </header>
}

export default function SkalaCollection(props: PaperPageProps) {
  const { lang } = props
  const zh = lang === 'zh'
  return <PaperWalkthroughShell {...props} sections={sections} sectionHref={sectionHref}
    ariaLabel={zh ? 'Skala 合集章节导航' : 'Skala collection chapters'}
    footer={zh
      ? '依据四份指定版本的 arXiv 原文，共 166 页。图表按论文数据重绘。演示在浏览器内运行，未执行量子化学计算或重新训练。'
      : 'Based on 166 pages across four versioned arXiv papers. Charts use published values. Browser calculations do not run electronic structure jobs or retrain Skala.'}>
    <Guide {...props} />
    {sources.map((source, index) => {
      const Chapter = chapters[index]
      const next = sources[index + 1]
      return <section key={source.id} id={source.id} tabIndex={-1} className="sk-reader sk-paper">
        <ChapterHeader lang={lang} source={source} number={index+1} />
        <Chapter {...props} />
        <div className="sk-next">
          <a href={href()} className="sk-text-link"><ArrowUp size={15} />{zh ? '合集导读' : 'Guide'}</a>
          {next ? <a href={href(next.id)} className="sk-text-link">{next.label[lang]}<ArrowDownRight size={16} /></a>
            : <a href="#/collections" className="sk-text-link">{zh ? '浏览专题合集' : 'Browse collections'}<ArrowUpRight size={16} /></a>}
        </div>
      </section>
    })}
    <Synthesis {...props} />
  </PaperWalkthroughShell>
}

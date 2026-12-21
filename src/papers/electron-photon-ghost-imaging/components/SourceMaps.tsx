import { useState } from 'react'
import { linkStyle, Options } from '../../_shared/Study'
import ax from '../data/maps/a-x.png'
import ak from '../data/maps/a-k.png'
import bx from '../data/maps/b-x.png'
import bk from '../data/maps/b-k.png'
import cx from '../data/maps/c-x.png'
import ck from '../data/maps/c-k.png'

const maps = [
  { id: 'a', zh: '全部电子', en: 'All electrons', x: ax, k: ak, xMax: '730,944', kMax: '20,965,163' },
  { id: 'b', zh: '符合事件', en: 'Coincidences', x: bx, k: bk, xMax: '4.5', kMax: '50' },
  { id: 'c', zh: '模型拟合', en: 'Model fit', x: cx, k: ck, xMax: '4.5', kMax: '50' },
] as const

const workbook = 'https://static-content.springer.com/esm/art%3A10.1038%2Fs41567-026-03506-x/MediaObjects/41567_2026_3506_MOESM2_ESM.xlsx'

export function SourceMaps({ zh }: { zh: boolean }) {
  const [selected, select] = useState<'a' | 'b' | 'c' | 'all'>('b')
  const lang = zh ? 'zh' : 'en'
  return (
    <figure className="space-y-4 rounded-2xl border border-slate-400/30 p-3 sm:p-5">
      <Options<typeof selected>
        label={zh ? '原文图 4 · 由源数据重绘' : 'Fig. 4 · Redrawn from source data'}
        value={selected}
        onChange={select}
        choices={[
          ...maps.map(m => [m.id, m.id + ' · ' + m[lang]] as const),
          ['all', zh ? '全部对照' : 'Compare all'],
        ]}
      />
      {maps.filter(m => m.id === selected || selected === 'all').map(m => (
        <div key={m.id} className="mx-auto grid max-w-xl grid-cols-2 gap-3">
          {(['x', 'k'] as const).map(q => {
            const title = q === 'x' ? zh ? '位置' : 'Position' : zh ? '动量' : 'Momentum'
            const label = '4' + m.id + ' · ' + title + ' · ' + m[lang]
            return (
              <div key={q} className="flex min-w-0 flex-col justify-end text-center text-xs leading-5">
                <p className="mb-1.5 font-semibold">{label}</p>
                <img src={m[q]} width="256" height="256" alt={label} className="mx-auto w-full max-w-64 rounded-xl" />
                <div className="mx-auto mt-2 flex w-full max-w-64 items-center gap-1.5 tabular-nums">
                  <span>0</span>
                  <span className="h-2 flex-1 rounded-full" style={{ background: 'linear-gradient(90deg,#171135,#392b6f,#2f4b8f,#1f7ca3,#10a4a1,#2ec18b,#93d86b,#ffe769)' }} />
                  <span>{q === 'x' ? m.xMax : m.kMax}</span>
                </div>
              </div>
            )
          })}
        </div>
      ))}
      <p className="text-sm leading-6" aria-live="polite">
        {selected === 'a'
          ? zh ? '位置图能看出电子束的边界。动量图中央的亮点来自几乎没有偏转的电子。两幅图都没有清晰的栅线。' : 'The position map outlines the beam. Electrons with very little deflection dominate the central spot in momentum. Neither map resolves the grating.'
          : selected === 'b'
            ? zh ? '按时间配对后，左侧出现近乎竖直的栅线，右侧出现斜条纹。扣除背景后，两个工作表的计数总和分别为 104,625 和 104,439。' : 'Time matching reveals near-vertical bars on the left and slanted stripes on the right. The background-subtracted worksheets sum to 104,625 and 104,439 counts, respectively.'
            : zh ? '比较 b 和 c 中亮条的位置与宽度。模型考虑了抛物面镜的畸变，因此预测的栅线也带有弯曲。' : 'Compare the positions and widths of the bright bands in b and c. The model includes distortions from the parabolic mirror, so it also predicts curved bars.'}
      </p>
      <figcaption className="text-xs leading-5 text-slate-600 dark:text-slate-300">
        {zh
          ? '每幅 256 × 256 像素，按工作表原方向呈现，论文版面另有旋转。色条为每像素计数，深紫至黄为线性映射，超出范围按端点着色。a 两图各取自身峰值为上限。b 和 c 共用同一组范围，位置 0–4.5，动量 0–50。仅 b 的位置图为便于观察做了 σ = 2 像素的高斯平滑。'
          : 'Each 256 × 256 map retains the worksheet orientation. The article rotates images for display. Counts per pixel map linearly from deep violet to yellow, clipping outside the displayed range. Each a panel uses its own peak. Panels b and c share scales of 0–4.5 for position and 0–50 for momentum. Only the position image in b was Gaussian-smoothed for display with σ = 2 pixels.'}{' '}
        Preimesberger et al. · CC BY 4.0 · <a href={workbook} className={linkStyle} target="_blank" rel="noreferrer">
          {zh ? '图 4 源数据（XLSX）' : 'Fig. 4 source data (XLSX)'}
        </a>
      </figcaption>
    </figure>
  )
}

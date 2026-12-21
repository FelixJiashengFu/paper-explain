import type { PaperPageProps } from '@/data/paperTypes'
import { MathFormula } from '@/components/MathFormula'
import { DataTable, Study, linkStyle } from '../../_shared/Study'
import { bibtex, bounds, meta, sections } from '../data/study'
import { ImagingLab } from './ImagingLab'
import { SourceMaps } from './SourceMaps'

function Coincidence({ zh }: { zh: boolean }) {
  return (
    <>
      <p>
        {zh
          ? '图 3 中的电子穿过单晶硅薄膜时，有时会在介质交界处发出一个光子，这叫渡越辐射。光子从电子穿膜的位置发出。对平坦薄膜和准直电子束，光子带走的横向动量近似等于电子受到的反冲动量的相反数。'
          : 'An electron crossing a thin silicon crystal in Fig. 3 can emit a photon at the interface, a process called transition radiation. The photon originates where the electron crosses. For a planar membrane and a collimated beam, the photon’s transverse momentum and the electron’s recoil are approximately equal and opposite.'}
      </p>
      <div className="grid items-center gap-5 lg:grid-cols-2">
        <figure className="min-w-0 rounded-2xl bg-slate-950 px-3 pt-3 pb-2 text-slate-100">
          <svg viewBox="0 0 344 215" role="img" fill="currentColor" className="mx-auto block w-full max-w-lg text-[13px]"
            aria-label={zh ? '电子穿过硅膜后到相机，光子经过光栅到单光子探测器，两路时间戳比对' : 'Electrons reach a camera after the silicon film. Photons encounter a grating and a detector. Timestamps are matched.'}>
            <path d="M15 112H87L143 157H260" fill="none" stroke="#7dd3fc" strokeWidth="2.4" />
            <path d="M73 107l9 5-9 5M248 152l9 5-9 5" fill="#7dd3fc" />
            <path d="M87 112L142 57H260" stroke="#5eead4" strokeWidth="2.4" fill="none" />
            <path d="M248 52l9 5-9 5" fill="#5eead4" />
            <rect x="83" y="65" width="8" height="94" rx="3" fill="#dbeafe" fillOpacity=".7" />
            <circle cx="87" cy="112" r="14" fill="#5eead4" fillOpacity=".14" />
            <circle cx="87" cy="112" r="4" fill="white" />
            <text x="14" y="99" fill="#bae6fd">200 keV</text>
            <text x="87" y="180" textAnchor="middle">Si</text>
            <text x="87" y="197" textAnchor="middle">50 nm</text>
            <text x="131" y="85" fill="#5eead4">{zh ? '光子' : 'Photon'}</text>
            <text x="133" y="142" fill="#7dd3fc">{zh ? '电子' : 'Electron'}</text>
            {[0, 1, 2, 3].map(i => <rect key={i} x="188" y={30 + i * 15} width="8" height="9" rx="1" fill="#cbd5e1" />)}
            <text x="192" y="21" textAnchor="middle">{zh ? '光栅' : 'Mask'}</text>
            <rect x="262" y="42" width="23" height="30" rx="8" fill="#0f766e" stroke="#5eead4" />
            <circle cx="273.5" cy="57" r="4" fill="#ccfbf1" />
            <text x="274" y="29" textAnchor="middle">{zh ? '单光子探测器' : 'Detector'}</text>
            <rect x="262" y="137" width="23" height="40" rx="2" fill="#075985" stroke="#7dd3fc" />
            <path d="M270 138V176M277 138V176M263 147H284M263 157H284M263 167H284" stroke="#7dd3fc" strokeWidth=".8" />
            <text x="274" y="197" textAnchor="middle">{zh ? '电子相机' : 'Camera'}</text>
            <path d="M286 57H316V157H286" stroke="#fbbf24" fill="none" strokeDasharray="3 3" />
            <circle cx="316" cy="107" r="12" fill="#0f172a" stroke="#fbbf24" />
            <path d="M316 100V107L321 110" fill="none" stroke="#fbbf24" strokeWidth="1.8" />
            <text x="287" y="111" textAnchor="end" fill="#fcd34d">|Δt| ≤ 25 ns</text>
          </svg>
          <figcaption className="mb-1 text-center text-xs text-slate-300">
            {zh ? '图 3 简图 · 两路分开，时间延迟已校正' : 'Simplified from Fig. 3 · separate paths, timing offset corrected'}
          </figcaption>
        </figure>
        <ol className="list-decimal space-y-3 pl-5 marker:font-semibold marker:text-blue-700 dark:marker:text-blue-300">
          <li>{zh ? '让光子通过明暗相间的光栅。后方的单像素探测器只记录到达时间，无法分辨光子穿过哪条缝。' : 'Pass the light through a grating. The single-pixel detector records arrival time, with no information about which slit transmitted the photon.'}</li>
          <li>{zh ? '让电子通过能量筛选后落到相机上。相机能记录落点和时刻。单独看电子分布，看不到光栅。' : 'Record each energy-filtered electron’s landing point and time on a camera. The electron image by itself shows no grating.'}</li>
          <li>{zh ? '对每次光子点击，寻找校正后时间最接近的电子。若时间差在 ±25 ns 内，保留它的落点。把许多次这样的符合事件叠起来，栅线就显现了。' : 'For each photon click, find the nearest electron in time after correcting the delay. Keep its location if the offset is within ±25 ns. Accumulating these coincidences reveals the grating.'}</li>
        </ol>
      </div>
      <SourceMaps zh={zh} />
      <p>
        {zh
          ? '对照图 4a 和 4b。光栅决定哪些光子能被记录，因而也改变了被选中的电子分布。这个过程叫鬼成像。哪怕每一对粒子只共享一个随机的出发位置，也可能出现这种图像。接下来要问，动量关联也能同样精确吗？'
          : 'Compare Figs. 4a and 4b. The mask selects which photons reach the detector and thereby changes the selected distribution of electrons. This is ghost imaging. Even pairs sharing a random starting position could form such an image. Can the momentum correlation also be that precise?'}
      </p>
    </>
  )
}

function Bound({ zh }: { zh: boolean }) {
  return (
    <>
      <p>
        <strong>{zh ? '原文 · 图 1 与式 (1)、(2)。' : 'Paper · Fig. 1 and Eqs. (1–2). '}</strong>
        {zh
          ? '把光子记作 γ，电子记作 e。在同一个横向方向上，用波矢 k = p/ℏ 表示动量。第一次让两侧都测位置，第二次把光栅移到傅里叶平面，并把电镜切换到衍射模式，测量另一批粒子的横向波矢。'
          : 'Write γ for the photon and e for the electron. Along one transverse axis, express momentum as a wavevector k = p/ℏ. Measure position on both sides in one run. In another run, move the grating to the Fourier plane and switch the microscope to diffraction mode to measure transverse wavevectors on a fresh ensemble.'}
      </p>
      <MathFormula display tex="X=x_\gamma-x_e,\qquad K=k_\gamma+k_e" />
      <p>
        {zh
          ? '两者位置接近，取差。横向反冲相反，取和。X 和 K 的方差衡量两种预测误差，数值越小，关联越紧。对可分态，即所有可以用独立量子态的概率混合描述的情形，MGVT 判据要求'
          : 'Position differences and wavevector sums capture the expected signs of the two correlations. Smaller variances mean tighter predictions. For a separable state, any probabilistic mixture of product states, the MGVT bound requires'}
      </p>
      <MathFormula display tex="W=\mathrm{Var}(X)\,\mathrm{Var}(K)\geq 1" />
      <div className="space-y-3 border-l-2 border-blue-500/60 pl-4">
        <strong>{zh ? '推导 · 从单个粒子到一对粒子' : 'Derivation · From one particle to a pair'}</strong>
        <p>
          {zh
            ? '先考虑一个直积态。两侧彼此独立，和与差的方差都是各自方差之和。利用柯西不等式，再对每个粒子应用 Δx Δk ≥ 1/2，得到'
            : 'Start with one product state. Independence makes each variance a sum of two variances. Apply Cauchy–Schwarz and the single-particle bound Δx Δk ≥ 1/2 to get'}
        </p>
        <MathFormula display tex="\sqrt W\geq\Delta x_\gamma\Delta k_\gamma+\Delta x_e\Delta k_e\geq 1" />
        <p>
          {zh
            ? '若把多种直积态随机混合，每个总方差至少是各分量方差的加权平均。对这两个平均值再用一次柯西不等式，√W 至少等于各分量 √W 的加权平均，仍然不小于 1。'
            : 'Mix several product states at random. Each total variance is at least the weighted average of its component variances. Applying Cauchy–Schwarz again bounds √W from below by the weighted mean of the component values of √W, which is at least 1.'}
        </p>
      </div>
      <p>
        {zh
          ? '纠缠态可以越过这条界限。因为 [X, K] = i − i = 0，两种联合量可以同时很集中。每个粒子自身的位置和动量仍服从不确定性原理。'
          : 'Entanglement allows this limit to be crossed. Since [X, K] = i − i = 0, the two collective quantities can both be sharply defined. Each particle still obeys its own uncertainty relation.'}
      </p>
    </>
  )
}

function Controls({ zh }: { zh: boolean }) {
  return (
    <div className="space-y-5 max-sm:[&_td]:px-2 max-sm:[&_th]:px-2">
      <DataTable
        caption={zh ? '原文 · 图 4d 和正文第 4 页，宽度估计给出上界' : 'Paper · Fig. 4d and p. 4. Fitted widths bound the standard deviations from above.'}
        head={[zh ? '量' : 'Quantity', zh ? '上界估计' : 'Upper estimate', zh ? '单位' : 'Unit']}
        rows={[
          ['ΔX', '1.164 ± 0.044', 'µm'],
          ['ΔK', '0.487 ± 0.009', 'µm⁻¹'],
        ]}
      />
      <p>
        {zh
          ? '复算时注意，表中给的是标准差的上界。先乘再平方，单位正好抵消。假设两项误差相互独立，按一阶误差传播计算，不确定度约为 0.027，与论文给出的数值一致。'
          : 'The table bounds standard deviations. Multiply the two widths, then square the result. The units cancel. Assuming independent errors, first-order propagation gives an uncertainty of about 0.027, consistent with the paper.'}
      </p>
      <MathFormula display tex="W\leq (1.164\times0.487)^2\approx0.321" />
      <DataTable
        caption={zh ? '原文 · 偶然符合背景的影响' : 'Paper · Effect of accidental coincidences'}
        head={[zh ? '背景' : 'Background', zh ? 'W 上界' : 'Bound on W', zh ? '页码' : 'Page']}
        rows={bounds.map(b => [zh ? b.zh : b.en, b.value.toFixed(3) + ' ± ' + b.error.toFixed(3), b.page])}
      />
      <p>
        {zh
          ? '偶然符合是两个无关事件恰好落进同一时间窗。每种同基底设置积累了约 10 万次符合，耗时超过 4 小时。扣除背景后，上界低于 1 超过 24 个标准差。保留背景重新拟合，上界升高到 0.529，仍然低于 1。'
          : 'Unrelated events can fall in the same time window by chance. Each matched setting recorded about 100,000 coincidences over more than four hours. With background subtracted, the bound is more than 24 standard deviations below 1. Repeating the fit with background retained raises the bound to 0.529, still below 1.'}
      </p>
      <p>
        {zh
          ? '扩展数据图 2c、d 还做了交叉检查。让一侧测位置、另一侧测波矢，两种组合下光栅条纹都消失了。这项对照有助于检查测量基底的设置。'
          : 'Extended Data Fig. 2c,d provides a cross-check. Measuring position on one side and wavevector on the other removes the grating in both combinations. This tests the choice of measurement bases.'}
      </p>
    </div>
  )
}

export default function Page(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      meta={meta}
      bibtex={bibtex}
      sections={sections}
      fullText="https://www.nature.com/articles/s41567-026-03506-x"
      related={[
        ['electron-photon-path-polarization', zh ? 'Henke 等 · 电子路径与光子偏振纠缠' : 'Henke et al. · Electron path and photon polarization'],
      ]}
      content={{
        coincidence: <Coincidence zh={zh} />,
        witness: <Bound zh={zh} />,
        lab: <ImagingLab zh={zh} />,
        controls: <Controls zh={zh} />,
        limits: (
          <>
            <p>
              {zh
                ? '研究者用高斯点扩散函数和几何光学模型估算相关宽度。在该模型下，有限分辨率等额外模糊会抬高上界，使通过判据更困难。误差还涉及电镜标定和磁透镜磁滞。这里的 24σ 描述结果离判据界限有多远，无法直接衡量纠缠有多强。'
                : 'The analysis uses a Gaussian point-spread function and geometric optics. Within that model, extra blur from finite resolution increases the upper bound and makes certification harder. Calibration and magnetic lens hysteresis also contribute to the uncertainty. The 24σ figure measures separation from the threshold. It cannot quantify entanglement strength.'}
            </p>
            <p>
              {zh
                ? '该实验给出了连续变量纠缠的充分证据。论文没有检验贝尔不等式，也没有演示低剂量成像性能的提升。姊妹篇换了一个问题，把电子走哪条路和光子偏振编码为两个量子比特，再通过量子态层析检验纠缠。'
                : 'This experiment certifies continuous-variable entanglement. It does not test a Bell inequality or demonstrate improved low-dose imaging. The companion study encodes the electron path and photon polarization as two qubits and tests for entanglement with state tomography.'}
            </p>
            <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
              {zh
                ? '依据 Preimesberger 等的 13 页期刊论文，含方法与扩展数据图 1–3。图 4 由期刊工作表重绘，推导和模拟供教学使用。未独立核验另附的补充说明与逐事件原始数据，也未重跑作者的二维拟合。'
                : 'Based on the 13-page article by Preimesberger et al., including Methods and Extended Data Figs. 1–3. Figure 4 was redrawn from the journal workbook. The derivation and simulation were prepared for teaching. The separate supplement and raw events were not independently checked, and the authors’ 2D fit was not rerun.'}{' '}
              <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer" className={linkStyle}>CC BY 4.0</a>
            </p>
          </>
        ),
      }}
    />
  )
}

import { AlertTriangle, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { GlassButtonGroup, GlassButtonGroupItem, GlassCard } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import {
  evaluateBoxPlacement,
  FIG3_LIGAND_CENTROID,
  RECEPTOR_GEOMETRIC_CENTER,
} from '../engine/dockingAnalytics'

export function BoxDefectLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [boxX, setBoxX] = useState(66)
  const [boxY, setBoxY] = useState(22)
  const [boxZ, setBoxZ] = useState(-6)
  const [radius, setRadius] = useState(6)
  const [hasRefLigand, setHasRefLigand] = useState(false)
  const [autoCenterFix, setAutoCenterFix] = useState(false)

  const evalRes = evaluateBoxPlacement(
    { x: boxX, y: boxY, z: boxZ },
    radius,
    FIG3_LIGAND_CENTROID,
    autoCenterFix,
    hasRefLigand,
  )

  // Map world coordinates [-15, 85] -> SVG [24, 316] for XY projection
  const xMin = -15
  const xMax = 85
  const yMin = -20
  const yMax = 50
  const mapX = (x: number) => 28 + ((x - xMin) / (xMax - xMin)) * 304
  const mapY = (y: number) => 210 - ((y - yMin) / (yMax - yMin)) * 185
  const scaleR = (r: number) => (r / (xMax - xMin)) * 304

  const eff = evalRes.effectiveBoxCenter
  const statusColor =
    evalRes.status === 'silent-failure'
      ? '#be123c'
      : evalRes.status === 'mismatch'
        ? '#b45309'
        : evalRes.status === 'blind-centered'
          ? '#1d4ed8'
          : '#0f766e'

  return (
    <section id="rax-box" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
                {lang === 'zh' ? '模块 04 · 结合框对比器与 60 Å 静默失效复现 (Sec. 3.2 & Fig. 3)' : 'Module 04 · Binding-Box Comparator & 60 Å Silent Failure (Sec. 3.2)'}
              </div>
              <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
                {lang === 'zh'
                  ? '为什么 GNINA 返回 0.00 kcal/mol 却显示“任务成功”？重现 60 Å 框偏移缺陷与修复机制'
                  : 'How a Fallback Box 60 Å Away Returned 0.00 kcal/mol with a "Success" Flag—and How Validation Caught It'}
              </h2>
            </div>

            <GlassButtonGroup aria-label="Binding box presets" size="sm" material="clear">
              <GlassButtonGroupItem
                onClick={() => {
                  setBoxX(56)
                  setBoxY(5)
                  setBoxZ(-11)
                  setRadius(10)
                  setHasRefLigand(true)
                  setAutoCenterFix(true)
                }}
              >
                {lang === 'zh' ? '精确对齐口袋' : 'Pocket Aligned'}
              </GlassButtonGroupItem>
              <GlassButtonGroupItem
                onClick={() => {
                  setBoxX(66)
                  setBoxY(22)
                  setBoxZ(-6)
                  setRadius(6)
                  setHasRefLigand(true)
                  setAutoCenterFix(false)
                }}
              >
                {lang === 'zh' ? 'Fig. 3 偏移 (20 Å)' : 'Fig. 3 Mismatch'}
              </GlassButtonGroupItem>
              <GlassButtonGroupItem
                onClick={() => {
                  setBoxX(-2)
                  setBoxY(-10)
                  setBoxZ(-10)
                  setRadius(12)
                  setHasRefLigand(false)
                  setAutoCenterFix(false)
                }}
              >
                {lang === 'zh' ? '开发缺陷 (60 Å 静默失败)' : 'Dev Bug (60 Å Fail)'}
              </GlassButtonGroupItem>
            </GlassButtonGroup>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Interactive Controls & Formula */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-black/8 bg-white/55 p-5 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Switch
                    size="sm"
                    theme={isDark ? 'dark' : 'light'}
                    color="#1d4ed8"
                    checked={hasRefLigand}
                    onChange={setHasRefLigand}
                    label={lang === 'zh' ? '提供参考配体' : 'Reference Ligand'}
                  />
                  <Switch
                    size="sm"
                    theme={isDark ? 'dark' : 'light'}
                    color="#0f766e"
                    checked={autoCenterFix}
                    onChange={setAutoCenterFix}
                    label={lang === 'zh' ? '启用受体几何居中修复' : 'Receptor Auto-Center Fix'}
                  />
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-slate-700 dark:text-slate-300">Box Center X (Å)</span>
                    <span className="font-mono-tech font-semibold text-slate-950 dark:text-white">{boxX} Å</span>
                  </div>
                  <RangeSlider
                    aria-label="Box Center X"
                    label=""
                    showValue={false}
                    size="sm"
                    theme={isDark ? 'dark' : 'light'}
                    color="#1d4ed8"
                    min={-10}
                    max={80}
                    step={1}
                    value={boxX}
                    onChange={setBoxX}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="text-slate-700 dark:text-slate-300">Box Y (Å)</span>
                      <span className="font-mono-tech font-semibold text-slate-950 dark:text-white">{boxY} Å</span>
                    </div>
                    <RangeSlider
                      aria-label="Box Center Y"
                      label=""
                      showValue={false}
                      size="sm"
                      theme={isDark ? 'dark' : 'light'}
                      color="#334155"
                      min={-15}
                      max={40}
                      step={1}
                      value={boxY}
                      onChange={setBoxY}
                    />
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="text-slate-700 dark:text-slate-300">Box Z (Å)</span>
                      <span className="font-mono-tech font-semibold text-slate-950 dark:text-white">{boxZ} Å</span>
                    </div>
                    <RangeSlider
                      aria-label="Box Center Z"
                      label=""
                      showValue={false}
                      size="sm"
                      theme={isDark ? 'dark' : 'light'}
                      color="#334155"
                      min={-25}
                      max={15}
                      step={1}
                      value={boxZ}
                      onChange={setBoxZ}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-slate-700 dark:text-slate-300">
                      {lang === 'zh' ? '搜索框半径 R (Å)' : 'Box Radius R (Å)'}
                    </span>
                    <span className="font-mono-tech font-semibold text-slate-950 dark:text-white">{radius} Å</span>
                  </div>
                  <RangeSlider
                    aria-label="Box Radius"
                    label=""
                    showValue={false}
                    size="sm"
                    theme={isDark ? 'dark' : 'light'}
                    color="#0f766e"
                    min={4}
                    max={20}
                    step={1}
                    value={radius}
                    onChange={setRadius}
                  />
                </div>
              </div>

              <div className="border-t border-black/8 pt-3 dark:border-white/10">
                <MathFormula
                  display
                  tex={String.raw`\begin{gathered} d = \|\mathbf{c}_{\mathrm{box}} - \mathbf{c}_{\mathrm{lig}}\|_2 \\[4pt] = \sqrt{(x-55.94)^2+(y-5.29)^2+(z+10.61)^2} \end{gathered}`}
                />
                <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {lang === 'zh'
                    ? '注：Fig. 3 界面展示取整框坐标 (66, 22, -6) 到配体质心 (55.94, 5.29, -10.61) 的欧氏距离为 20.04 Å，文中对应未取整坐标显示为 20.51 Å 错配警示。'
                    : 'Note: Using the rounded Fig. 3 UI coordinates (66, 22, -6) yields 20.04 Å to ligand centroid (55.94, 5.29, -10.61), while the Fig. 3 screenshot reads 20.51 Å from unrounded coordinates.'}
                </p>
              </div>
            </div>

            {/* Right: 2D Spatial Projection + Simulated GNINA Output */}
            <div className="flex flex-col gap-4 lg:col-span-7">
              <div className="rounded-2xl border border-black/8 bg-white/60 p-4 dark:border-white/10 dark:bg-slate-950/40">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {lang === 'zh' ? 'X–Y 平面投影：受体轮廓、参考配体质心与候选搜索框' : 'X–Y Projection: Receptor Envelope, Ligand Centroid & Search Box'}
                  </span>
                  <span className="font-mono-tech text-[11px] font-semibold" style={{ color: statusColor }}>
                    d = {evalRes.distanceAngstrom.toFixed(2)} Å
                  </span>
                </div>

                <svg viewBox="0 0 360 235" className="w-full select-none" role="img" aria-label="2D spatial comparison of docking search box vs ligand centroid">
                  {/* Coordinate Grid */}
                  {[-10, 10, 30, 50, 70].map((gx) => (
                    <g key={gx}>
                      <line x1={mapX(gx)} x2={mapX(gx)} y1={18} y2={212} stroke="currentColor" strokeOpacity={0.08} />
                      <text x={mapX(gx)} y={226} textAnchor="middle" className="fill-slate-500 font-mono-tech text-[9px]">
                        {gx} Å
                      </text>
                    </g>
                  ))}
                  {[-10, 10, 30].map((gy) => (
                    <g key={gy}>
                      <line x1={28} x2={336} y1={mapY(gy)} y2={mapY(gy)} stroke="currentColor" strokeOpacity={0.08} />
                      <text x={22} y={mapY(gy) + 3} textAnchor="end" className="fill-slate-500 font-mono-tech text-[9px]">
                        {gy}
                      </text>
                    </g>
                  ))}

                  {/* Receptor bounding silhouette centered at RECEPTOR_GEOMETRIC_CENTER */}
                  <ellipse
                    cx={mapX(RECEPTOR_GEOMETRIC_CENTER.x)}
                    cy={mapY(RECEPTOR_GEOMETRIC_CENTER.y)}
                    rx={scaleR(24)}
                    ry={scaleR(19)}
                    fill={isDark ? 'rgba(148,163,184,0.12)' : 'rgba(15,23,42,0.06)'}
                    stroke={isDark ? '#64748b' : '#94a3b8'}
                    strokeWidth="1.2"
                  />
                  <text
                    x={mapX(RECEPTOR_GEOMETRIC_CENTER.x)}
                    y={mapY(RECEPTOR_GEOMETRIC_CENTER.y + 15)}
                    textAnchor="middle"
                    className="fill-slate-500 font-mono-tech text-[9px]"
                  >
                    Receptor Protein Domain
                  </text>

                  {/* Distance vector line */}
                  <line
                    x1={mapX(eff.x)}
                    y1={mapY(eff.y)}
                    x2={mapX(FIG3_LIGAND_CENTROID.x)}
                    y2={mapY(FIG3_LIGAND_CENTROID.y)}
                    stroke={statusColor}
                    strokeWidth="1.8"
                    strokeDasharray="4 3"
                  />

                  {/* Candidate Search Box (projected square + radius) */}
                  <rect
                    x={mapX(eff.x) - scaleR(radius)}
                    y={mapY(eff.y) - scaleR(radius)}
                    width={scaleR(radius) * 2}
                    height={scaleR(radius) * 2}
                    rx="4"
                    fill={statusColor}
                    fillOpacity="0.14"
                    stroke={statusColor}
                    strokeWidth="2"
                  />
                  <circle cx={mapX(eff.x)} cy={mapY(eff.y)} r="4" fill={statusColor} />
                  <text
                    x={mapX(eff.x)}
                    y={mapY(eff.y) - scaleR(radius) - 5}
                    textAnchor="middle"
                    fill={statusColor}
                    className="font-mono-tech text-[9.5px] font-semibold"
                  >
                    Box ({eff.x.toFixed(0)}, {eff.y.toFixed(0)})
                  </text>

                  {/* Reference Ligand Centroid */}
                  <circle
                    cx={mapX(FIG3_LIGAND_CENTROID.x)}
                    cy={mapY(FIG3_LIGAND_CENTROID.y)}
                    r="5"
                    fill="#0f766e"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                  <text
                    x={mapX(FIG3_LIGAND_CENTROID.x)}
                    y={mapY(FIG3_LIGAND_CENTROID.y) + 15}
                    textAnchor="middle"
                    className="fill-teal-700 font-mono-tech text-[9.5px] font-semibold dark:fill-teal-300"
                  >
                    Ligand (55.9, 5.3)
                  </text>
                </svg>
              </div>

              {/* Simulated Pipeline Diagnostic Output */}
              <div
                className="rounded-2xl border p-4"
                style={{
                  borderColor: `${statusColor}55`,
                  backgroundColor: isDark ? `${statusColor}18` : `${statusColor}0d`,
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-950 dark:text-white">
                    {evalRes.status === 'aligned' || evalRes.status === 'blind-centered' ? (
                      <CheckCircle2 className="size-4" style={{ color: statusColor }} />
                    ) : (
                      <AlertTriangle className="size-4" style={{ color: statusColor }} />
                    )}
                    <span>
                      {evalRes.status === 'silent-failure' &&
                        (lang === 'zh'
                          ? '静默失效触发：盒子彻底脱离蛋白（~60 Å）'
                          : 'Silent Failure: Box Off-Protein (~60 Å Fallback)')}
                      {evalRes.status === 'mismatch' &&
                        (lang === 'zh'
                          ? '位置错配告警：搜索框偏离参考配体质心'
                          : 'Mismatch Detected: Box Offset from Ligand Centroid')}
                      {evalRes.status === 'blind-centered' &&
                        (lang === 'zh'
                          ? '已自动居中于受体几何中心（显式标记为 BLIND 模式）'
                          : 'Fixed: Centered on Receptor Geometry (Explicit BLIND Label)')}
                      {evalRes.status === 'aligned' &&
                        (lang === 'zh' ? '靶向位点对齐良好：覆盖真实配体口袋' : 'Pocket Aligned: Search Box Covers Reference Ligand')}
                    </span>
                  </div>
                  <span className="rounded-full bg-black/8 px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold dark:bg-white/10">
                    GNINA: {evalRes.simulatedScoreKcal.toFixed(2)} kcal/mol · {evalRes.simulatedJobFlag}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {evalRes.status === 'silent-failure'
                    ? lang === 'zh'
                      ? '未加管线级校验时，默认框落在距离受体 ~60 Å 处，GNINA 对每个构象打出 0.00 kcal/mol 却依然向上游返回“任务成功”——这是单纯引擎单测无法暴露的典型静默故障。'
                      : 'Without pipeline validation, a fixed fallback box sat ~60 Å away from differently positioned receptors. GNINA scored all poses at 0.00 kcal/mol and reported SUCCESS—a silent failure invisible to engine-only tests.'
                    : evalRes.status === 'blind-centered'
                      ? lang === 'zh'
                        ? 'RaX-DT 修复方案：在无参考配体时将盒子自动对准受体自身几何中心，并在 UI 中明确标记为盲对接（Blind），杜绝与靶向精度的混淆。'
                        : 'RaX-DT fix: centers the box on receptor geometry whenever no reference ligand is provided, and labels the run explicitly as Blind.'
                      : evalRes.status === 'mismatch'
                        ? lang === 'zh'
                          ? `当前中心距参考配体质心 ${evalRes.distanceAngstrom.toFixed(2)} Å（超出半径 ${radius} Å），对比器直接高亮偏差，阻止错误位置产生误导构象。`
                          : `Candidate center lies ${evalRes.distanceAngstrom.toFixed(2)} Å from ligand centroid (exceeding radius ${radius} Å); comparator flags mismatch before misleading interpretation.`
                        : lang === 'zh'
                          ? `配体质心处于搜索框核心区域（偏移 ${evalRes.distanceAngstrom.toFixed(2)} Å ≤ 半径 ${radius} Å），具备可信对接几何覆盖。`
                          : `Reference ligand centroid sits well inside the search box (${evalRes.distanceAngstrom.toFixed(2)} Å ≤ ${radius} Å radius).`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}

import { useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import type { Lang } from '@/data/papers'
import { evaluateLigandPrepBudget } from '../engine/dockingAnalytics'

type StageId = 'ligand' | 'protein' | 'site' | 'docking' | 'viz'
type ScoringHead = 'CNN' | 'CNNaffinity' | 'CNNscore' | 'Vina' | 'Vinardo'

export function PipelineStagesLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [stage, setStage] = useState<StageId>('ligand')
  const [ph, setPh] = useState(7.4)
  const [maxTautomers, setMaxTautomers] = useState(5)
  const [maxStereo, setMaxStereo] = useState(8)
  const [mmffSteps, setMmffSteps] = useState(750)
  const [retainWaters, setRetainWaters] = useState(false)
  const [scoringHead, setScoringHead] = useState<ScoringHead>('CNN')

  // Representative complex flexible ligand with 3 tautomers & 4 undefined stereocenters (2^4 = 16 raw)
  const budget = evaluateLigandPrepBudget(3, 4, maxTautomers, maxStereo)

  const stageDetails: Record<StageId, { title: Record<Lang, string>; items: Record<Lang, string[]> }> = {
    ligand: {
      title: { zh: '阶段 1 · 配体三维准备与化学标准化 (Sec. 2.2)', en: 'Stage 1 · 3D Ligand Prep & Standardization (Sec. 2.2)' },
      items: {
        zh: [
          '无 3D 坐标的 2D/SDF 输入先由 RDKit ETKDG 生成三维构象，再经 MMFF94 力场能量最小化（500–1000 步）。',
          '基于规则枚举最多 5 个互变异构体，并用 RDKit MolStandardize 在可调 pH（默认 7.4）下指定生理质子化态。',
          '对未定义手性中心穷举最多 8 个立体异构体，同时严格保留已明确指定的立体构型。',
          '计算 MW、logP、HBD/HBA、TPSA、可旋转键与 Lipinski 规则，并经 OpenBabel 赋予 Gasteiger 电荷转为 PDBQT。',
        ],
        en: [
          'Generates 3D conformers from 2D/SDF via RDKit ETKDG followed by 500–1000 iterations of MMFF94 minimization.',
          'Enumerates up to 5 tautomers and assigns protonation states via MolStandardize at configurable pH (default 7.4).',
          'Exhaustively enumerates undefined stereocenters up to a configurable cap of 8 while preserving defined chirality.',
          'Computes MW, logP, HBD/HBA, TPSA, rotatable bonds & Lipinski compliance; converts to PDBQT via OpenBabel (Gasteiger charges).',
        ],
      },
    },
    protein: {
      title: { zh: '阶段 2 · 受体清洗、RCSB 拉取与电荷指派 (Sec. 2.3)', en: 'Stage 2 · Receptor Cleaning & PDBQT Prep (Sec. 2.3)' },
      items: {
        zh: [
          '支持上传 PDB / PDBQT 或直接通过 RCSB PDB REST API（按关键词或 PDB ID）检索并缓存在 Redis 中。',
          '自动检测链中断与缺失残基，编目结晶水、辅因子与共晶配体。',
          '默认移除结晶水、缓冲液、溶剂与金属离子（支持保留结晶水以进行水合位点建模），并可提取或剥离共晶配体用于 Apo 对接。',
          '经 OpenBabel 指派 Kollman 联合原子电荷、显式极性氢（合并非极性氢）与 AutoDock4 原子类型；支持直传外部共价对接 PDBQT 文件。',
        ],
        en: [
          'Accepts PDB/PDBQT uploads or retrieves entries directly from RCSB PDB REST API (cached in Redis).',
          'Checks format integrity, flags chain breaks/missing residues, and catalogs waters, cofactors, and co-crystal ligands.',
          'Removes crystallographic waters by default (toggleable for hydrated binding-site modeling) and preserves or strips reference ligands.',
          'Converts PDB to PDBQT via OpenBabel (Kollman united-atom charges, explicit polar H, AutoDock4 types) or validates external PDBQT inputs untouched.',
        ],
      },
    },
    site: {
      title: { zh: '阶段 3 · 三路径结合位点定义 (Sec. 2.4)', en: 'Stage 3 · Binding-Site Definition Routes (Sec. 2.4)' },
      items: {
        zh: [
          '路径 A（未知位点首选）：P2Rank 机器学习口袋预测器（文献报道约 89% Top-3 准确率，优于纯几何法）。',
          '路径 B（备选几何基线）：支持 Fpocket 快速开源几何口袋探测。',
          '路径 C（已知位点 / 人工调节）：由共晶配体中心推导、手动坐标输入、导入 AutoDock 网格文件或 3D 交互框拖拽调整。',
        ],
        en: [
          'Route A (Blind Pocket): P2Rank ML pocket predictor (reported ~89% top-3 accuracy, outperforming geometric baselines).',
          'Route B (Geometric Alternative): Fast open-source Fpocket cavity detection.',
          'Route C (Known Site): Derived from co-crystallized ligand, manual coordinates, AutoDock grid import, or interactive 3D box configurator.',
        ],
      },
    },
    docking: {
      title: { zh: '阶段 4 · GNINA v1.3 深度学习对接与断点续跑 (Sec. 2.5)', en: 'Stage 4 · GNINA v1.3 Scoring & Checkpointing (Sec. 2.5)' },
      items: {
        zh: [
          '结合 AutoDock Vina 全局随机搜索 + BFGS 局部优化，与基于 CrossDocked2020 训练的 3D CNN 卷积神经网络打分。',
          '界面开放 CNN、CNNaffinity、CNNscore、Vina、Vinardo 多种打分模式与 exhaustiveness、pose 数量、能量窗口控制。',
          'Celery Worker 进程内直接执行 GNINA，按阶段推送 WebSocket 实时进度，支持大规模筛选中断后的断点续跑。',
        ],
        en: [
          'Combines AutoDock Vina stochastic search + BFGS minimization with CrossDocked2020-trained 3D CNN rescoring.',
          'Exposes CNN, CNNaffinity, CNNscore, Vina, and Vinardo scoring alongside exhaustiveness, pose count, and energy range.',
          'Runs inside Celery workers with live WebSocket logs and stage-level checkpoint/resume for large screening batches.',
        ],
      },
    },
    viz: {
      title: { zh: '阶段 5 · NGL Viewer 3D 交互可视化与导出 (Sec. 2.7)', en: 'Stage 5 · NGL Viewer & Multi-Format Export (Sec. 2.7)' },
      items: {
        zh: [
          '内置基于 WebGL 的 NGL Viewer，支持 Cartoon / Surface / Ball-and-Stick / Ribbon / Spacefill 五种渲染模式。',
          '自动高亮氢键、疏水作用、π-π 堆积与盐桥，支持鼠标交互旋转、缩放以及原子间距离/键角测量。',
          '结果面板集成绑定亲和力、理化性质、Lipinski 过滤与 CSV / PDBQT / SDF / MOL2 一键导出，以及多网格盒对比器。',
        ],
        en: [
          'WebGL NGL Viewer renders complexes in cartoon, surface, ball-and-stick, ribbon, and spacefill representations.',
          'Highlights H-bonds, hydrophobic contacts, π-stacking, and salt bridges with interactive distance and angle measurement.',
          'Dashboard exports CSV, PDBQT, SDF, and MOL2 and compares multiple grid boxes by score correlation, RMSD, and residue overlap.',
        ],
      },
    },
  }

  const activeStage = stageDetails[stage]

  return (
    <section id="rax-pipeline" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
              {lang === 'zh' ? '模块 03 · 端到端五阶段自动化准备与对接链 (Sec. 2.2–2.7)' : 'Module 03 · End-to-End 5-Stage Preparation & Docking Chain'}
            </div>
            <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {lang === 'zh'
                ? '打通“2D 配体 + PDB 蛋白 → 构象/互变/质子化 → 口袋预测 → GNINA 打分 → 3D 相互作用”'
                : 'Bridging Raw Files to Ranked 3D Poses Inside One Reproducible Workflow'}
            </h2>
          </div>

          <GlassTabs<StageId>
            aria-label="Pipeline stage tabs"
            size="sm"
            value={stage}
            onValueChange={setStage}
            options={[
              { value: 'ligand', label: lang === 'zh' ? '1. 配体准备' : '1. Ligand Prep' },
              { value: 'protein', label: lang === 'zh' ? '2. 蛋白清洗' : '2. Protein Prep' },
              { value: 'site', label: lang === 'zh' ? '3. 口袋定义' : '3. Binding Site' },
              { value: 'docking', label: lang === 'zh' ? '4. GNINA 对接' : '4. GNINA Docking' },
              { value: 'viz', label: lang === 'zh' ? '5. 3D 可视化' : '5. NGL & Export' },
            ]}
          />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Stage Specifications */}
            <div className="rounded-2xl border border-black/8 bg-white/55 p-5 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
              <h3 className="text-base font-semibold text-slate-950 dark:text-white">
                {activeStage.title[lang]}
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {activeStage.items[lang].map((line, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-1.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-slate-900/10 font-mono-tech text-[10px] font-semibold text-slate-800 dark:bg-white/10 dark:text-slate-200">
                      {i + 1}
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Configurable Prep Budget Calculator */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-black/8 bg-white/55 p-5 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-semibold text-blue-700 uppercase dark:text-blue-400">
                    {lang === 'zh' ? '可调化学准备参数模拟器' : 'Configurable Prep Budget'}
                  </span>
                  <span className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
                    {lang === 'zh' ? '示例: 3 互变 × 4 未定手性' : 'Sample: 3 tautomers, 4 stereo'}
                  </span>
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-slate-700 dark:text-slate-300">
                      {lang === 'zh' ? 'MolStandardize 目标 pH' : 'Protonation pH'}
                    </span>
                    <span className="font-mono-tech font-semibold text-slate-950 dark:text-white">
                      pH {ph.toFixed(1)} {ph === 7.4 ? '(default)' : ''}
                    </span>
                  </div>
                  <RangeSlider
                    aria-label="Protonation pH"
                    label=""
                    showValue={false}
                    size="sm"
                    theme={isDark ? 'dark' : 'light'}
                    color="#1d4ed8"
                    min={5.0}
                    max={9.0}
                    step={0.2}
                    value={ph}
                    onChange={setPh}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="text-slate-700 dark:text-slate-300">
                        {lang === 'zh' ? '互变异构上限' : 'Max Tautomers'}
                      </span>
                      <span className="font-mono-tech font-semibold text-slate-950 dark:text-white">
                        {maxTautomers}
                      </span>
                    </div>
                    <RangeSlider
                      aria-label="Max tautomers"
                      label=""
                      showValue={false}
                      size="sm"
                      theme={isDark ? 'dark' : 'light'}
                      color="#334155"
                      min={1}
                      max={5}
                      step={1}
                      value={maxTautomers}
                      onChange={setMaxTautomers}
                    />
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="text-slate-700 dark:text-slate-300">
                        {lang === 'zh' ? '手性异构上限' : 'Max Stereo'}
                      </span>
                      <span className="font-mono-tech font-semibold text-slate-950 dark:text-white">
                        {maxStereo}
                      </span>
                    </div>
                    <RangeSlider
                      aria-label="Max stereoisomers"
                      label=""
                      showValue={false}
                      size="sm"
                      theme={isDark ? 'dark' : 'light'}
                      color="#0f766e"
                      min={1}
                      max={8}
                      step={1}
                      value={maxStereo}
                      onChange={setMaxStereo}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-slate-700 dark:text-slate-300">
                      {lang === 'zh' ? 'MMFF94 能量最小化步数' : 'MMFF94 Minimization'}
                    </span>
                    <span className="font-mono-tech font-semibold text-slate-950 dark:text-white">
                      {mmffSteps} iter
                    </span>
                  </div>
                  <RangeSlider
                    aria-label="MMFF94 iterations"
                    label=""
                    showValue={false}
                    size="sm"
                    theme={isDark ? 'dark' : 'light'}
                    color="#475569"
                    min={500}
                    max={1000}
                    step={50}
                    value={mmffSteps}
                    onChange={setMmffSteps}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <Switch
                    size="sm"
                    theme={isDark ? 'dark' : 'light'}
                    color="#0f766e"
                    checked={retainWaters}
                    onChange={setRetainWaters}
                    label={lang === 'zh' ? '保留结晶水 (水合位点)' : 'Retain Waters'}
                  />
                  <GlassTabs<ScoringHead>
                    aria-label="GNINA scoring function"
                    size="sm"
                    value={scoringHead}
                    onValueChange={setScoringHead}
                    options={[
                      { value: 'CNN', label: 'CNN' },
                      { value: 'Vina', label: 'Vina' },
                      { value: 'Vinardo', label: 'Vinardo' },
                    ]}
                  />
                </div>
              </div>

              <div className="rounded-xl border border-black/8 bg-black/[0.035] p-3 font-mono-tech text-[11px] leading-relaxed text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                <div>
                  Variants: {budget.cappedTautomerCount} taut × {budget.cappedStereoCount}/{budget.rawStereoCount} stereo ={' '}
                  <span className="font-semibold text-slate-950 dark:text-white">
                    {budget.totalGeneratedVariants} PDBQT
                  </span>
                </div>
                <div>
                  Charges: Gasteiger (Ligand) · Kollman (Protein, {retainWaters ? 'Hydrated' : 'Dry'}) · Score: {scoringHead}
                </div>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}

import type { Lang } from '@/data/papers'
import type { ReactiveNodeId } from '../engine/geniceEngine'

export const GENICE_META = {
  title: {
    zh: 'GenIce3：面向氢无序冰与笼形水合物的重设计结构生成器',
    en: 'GenIce3: Redesigned Generator for Hydrogen-Disordered Ices and Clathrate Hydrates',
  },
  subtitle: {
    zh: '一篇软件论文：把冰规则求解器 genice-core 拆成独立包，外围用响应式依赖引擎缓存每一个中间量，再把极化控制、离子掺杂、质子与 Bjerrum 缺陷、CIF 输入和笼分析做成可组合的插件与接口。定量证据刻意很薄——二次导出 1.5 s → 0.06 s（25×），以及一个 3456 分子强极化晶胞在种子 114 下经 6251 次试验命中 (0,0,72)。',
    en: 'A software paper: the ice-rule solver becomes a standalone package (genice-core), wrapped by a reactive dependency engine that caches every intermediate, with polarization control, ionic doping, protonic/Bjerrum defects, CIF input and cage analysis exposed as composable plugins and interfaces. The quantitative evidence is deliberately thin — a re-export falling from 1.5 s to 0.06 s (25×), and one seeded 3456-molecule run hitting (0,0,72) after 6251 trials.',
  },
  authors: 'Masakazu Matsumoto, Takuma Yagasaki, Hideki Tanaka',
  affiliation: {
    zh: '冈山大学 异分野基础科学研究所（RIIS）· 大阪大学 基础工学研究科 化学工学专攻 · Engineering Advancement Association of Japan（ENAA）',
    en: 'Research Institute for Interdisciplinary Science, Okayama University · Division of Chemical Engineering, Osaka University · Engineering Advancement Association of Japan (ENAA)',
  },
  date: '2026-12-16',
  venue: 'ChemRxiv Preprint · v3',
  license: 'CC-BY 4.0',
  doi: '10.26434/chemrxiv.15013523/v3',
  doiUrl: 'https://doi.org/10.26434/chemrxiv.15013523/v3',
  contactEmail: 'vitroid@gmail.com',
  repoUrl: 'https://github.com/genice-dev/GenIce3',
  manualUrl: 'https://genice-dev.github.io/GenIce3',
  version: '3.1.3',
  coreVersion: '1.6.0',
} as const

export const GENICE_BIBTEX = `@misc{matsumoto2026genice3,
  title        = {GenIce3: Redesigned generator for hydrogen-disordered ices and clathrate hydrates},
  author       = {Matsumoto, Masakazu and Yagasaki, Takuma and Tanaka, Hideki},
  year         = {2026},
  month        = dec,
  howpublished = {ChemRxiv preprint (v3)},
  doi          = {10.26434/chemrxiv.15013523/v3},
  url          = {https://doi.org/10.26434/chemrxiv.15013523/v3},
  note         = {CC-BY 4.0; not peer reviewed; GenIce3 version 3.1.3, genice-core 1.6.0}
}`

export const GENICE_NAV_SECTIONS: Array<{ id: string; label: Record<Lang, string> }> = [
  { id: 'genice3-hero', label: { zh: '01 总览与核心命题', en: '01 Overview' } },
  { id: 'genice3-rules', label: { zh: '02 冰规则与 Pauling 熵', en: '02 Ice Rules & Pauling' } },
  { id: 'genice3-architecture', label: { zh: '03 架构：解耦与响应式依赖', en: '03 Architecture & Reactive' } },
  { id: 'genice3-polarization', label: { zh: '04 极化控制实验室', en: '04 Polarization Lab' } },
  { id: 'genice3-defects', label: { zh: '05 掺杂与缺陷账本实验室', en: '05 Defects Ledger' } },
  { id: 'genice3-capabilities', label: { zh: '06 新能力：笼分析 / CIF / 输出 / AI', en: '06 Capabilities' } },
  { id: 'genice3-interfaces', label: { zh: '07 三种接口与实作示例', en: '07 Interfaces & Examples' } },
  { id: 'genice3-reference', label: { zh: '08 Table 1–2、可用性与复现', en: '08 Tables & Reproducibility' } },
]

export const HERO_KPIS: Array<{
  value: string
  label: Record<Lang, string>
  note: Record<Lang, string>
}> = [
  {
    value: '25×',
    label: { zh: '缓存复用加速', en: 'Cached re-export speed-up' },
    note: {
      zh: '3456 分子强极化晶胞：二次导出或换水模型 1.5 s → 0.06 s（§2.2）',
      en: '3456-molecule polarized cell: re-export or water-model switch 1.5 s → 0.06 s (§2.2)',
    },
  },
  {
    value: '6251',
    label: { zh: '阶段 2 命中目标的试验次数', en: 'Stage-2 trials to hit the target' },
    note: {
      zh: '预算 pol_loop_2 = 10000、种子 114；阶段 1 停在 (4,−2,12)（§4.1）',
      en: 'Budget pol_loop_2 = 10000, seed 114; stage 1 stalls at (4,−2,12) (§4.1)',
    },
  },
  {
    value: '3456',
    label: { zh: '6×6×6 超胞水分子数', en: 'Waters in the 6×6×6 supercell' },
    note: {
      zh: '= 16 × 6³，即 one 晶胞含 16 个水；目标极化指标 (0,0,72)',
      en: '= 16 × 6³, i.e. 16 waters per `one` cell; target index (0,0,72)',
    },
  },
  {
    value: '3 + 4',
    label: { zh: '接口 × 插件族', en: 'Interfaces × plugin families' },
    note: {
      zh: 'CLI / YAML / Python API 配置同一个 GenIce3 对象；unitcell / exporter / molecule / group 四类插件（§2.3, §4）',
      en: 'CLI / YAML / Python API configure one GenIce3 object; four plugin families: unitcell / exporter / molecule / group (§2.3, §4)',
    },
  },
]

export const HERO_COMPARISON: Array<{
  badge: Record<Lang, string>
  title: Record<Lang, string>
  verdict: Record<Lang, string>
  points: Record<Lang, string[]>
  accent: string
}> = [
  {
    badge: { zh: '旧版的两道坎', en: 'Two limits of GenIce2' },
    title: { zh: '中间量不保存，结构只能无缺陷', en: 'No cached intermediates, no defects' },
    verdict: {
      zh: '换一种输出格式、或只改笼中的客体分子，整个生成流程都要从零重跑；旧版也只能生成满足冰规则的无缺陷结构。',
      en: 'Changing the output format or only the guest species restarts the whole generation, and earlier versions could produce defect-free structures only.',
    },
    points: {
      zh: [
        '生成是一条依赖链，而不是单体过程（§2.2, Fig. 2）',
        '水合氢离子 / 氢氧根 / Bjerrum 缺陷在旧版不可用（Table 2）',
        '极化控制只有 depol_loop（Table 2）',
      ],
      en: [
        'Generation is a chain of dependent stages, not a monolithic procedure (§2.2, Fig. 2)',
        'H₃O⁺ / OH⁻ / Bjerrum defects unavailable before (Table 2)',
        'Polarization control was a single depol_loop (Table 2)',
      ],
    },
    accent: 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300',
  },
  {
    badge: { zh: 'GenIce3 的解法', en: 'The GenIce3 answer' },
    title: { zh: '求解器解耦 + 响应式缓存 + fixed edges', en: 'Decoupled solver + reactive cache + fixed edges' },
    verdict: {
      zh: 'genice-core 独立发包，只负责给冰网络定向；GenIce3 用依赖引擎按需重算；离子与缺陷以固定有向边进入求解，而不是事后打补丁。',
      en: 'genice-core ships separately and only orients the network; GenIce3 recomputes on demand through a dependency engine; ions and defects enter the solve as fixed directed edges rather than being patched afterwards.',
    },
    points: {
      zh: [
        '给输入赋值只把下游标为失效，不立即计算；读结果只算必要祖先',
        'cage_survey 只读 cages，不触发质子网络求解（Fig. 2）',
        'L / D 缺陷用“临时约束 + 后处理”在保持冰规则的前提下实现（§3.3）',
      ],
      en: [
        'Assigning an input only marks dependents stale; reading a result computes the necessary ancestors only',
        'cage_survey reads cages without triggering the proton-network solve (Fig. 2)',
        'L / D defects combine temporary constraints with a post-processing step so ice rules stay intact (§3.3)',
      ],
    },
    accent: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  },
  {
    badge: { zh: '审读 · 这是什么', en: 'Critical reading' },
    title: { zh: '软件工程论文，不是物理基准', en: 'A software paper, not a physics benchmark' },
    verdict: {
      zh: '全文没有与实验或第一性原理的精度对照。可核查的定量证据只有两处：缓存加速 1.5 s → 0.06 s，以及一个带种子的极化算例；其余是能力与架构声明。',
      en: 'There is no accuracy comparison against experiment or first-principles data. The checkable quantitative evidence is just two numbers — 1.5 s → 0.06 s caching and one seeded polarization run; the rest is capability and architecture claims.',
    },
    points: {
      zh: [
        '“on a standard laptop” 未给硬件、计时方法与重复次数',
        '6251 次试验依赖种子 114，论文未报告多种子分布',
        '预印本，未经同行评审（CC-BY 4.0）；致谢披露使用生成式 AI 辅助起草',
      ],
      en: [
        '“on a standard laptop” gives no hardware, timing method or repeats',
        '6251 trials depend on seed 114; no multi-seed distribution is reported',
        'Preprint, not peer reviewed (CC-BY 4.0); generative AI assistance is disclosed',
      ],
    },
    accent: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  },
]

// ---------------------------------------------------------------------------
// Section 2 — ice rules & Pauling
// ---------------------------------------------------------------------------

export const ICE_RULES = {
  rule1: {
    zh: '每个氧原子附近恰好有 2 个氢原子——保持水分子的身份。',
    en: 'Exactly two hydrogen atoms sit near every oxygen atom — preserving the water molecule.',
  },
  rule2: {
    zh: '每一对相邻氧原子之间恰好有 1 个氢原子。',
    en: 'Exactly one hydrogen atom sits between every pair of adjacent oxygen atoms.',
  },
  polymorphs: {
    zh: '实验上已确认 20 多种冰的多晶型，其中约一半是氢无序相；笼形水合物的主体晶格同样由四配位水分子构成，典型实验制备的笼形水合物也是氢无序的。',
    en: 'More than 20 ice polymorphs have been identified experimentally and about half of them are hydrogen-disordered; clathrate hydrate host lattices are also four-coordinate water networks, and clathrate hydrates prepared in typical experiments are hydrogen-disordered too.',
  },
  why: {
    zh: '难点在于：在周期性边界条件下手工摆出一个既满足冰规则、又保持净极化为零的初始构型，并不容易——这正是 GenIce 系列生成器存在的理由。',
    en: 'The difficulty: preparing by hand an initial configuration that satisfies the ice rules under periodic boundary conditions while keeping zero net polarization is not straightforward — which is exactly why the GenIce generators exist.',
  },
} as const

// ---------------------------------------------------------------------------
// Section 3 — reactive interface descriptions (Table 1) and DAG node labels
// ---------------------------------------------------------------------------

export interface ReactiveNodeCopy {
  zh: string
  en: string
}

export const REACTIVE_NODE_COPY: Record<ReactiveNodeId, ReactiveNodeCopy> = {
  unitcell: {
    zh: '晶胞插件（如 one / CS1 / CS2）',
    en: 'Unit-cell plugin (e.g. one / CS1 / CS2)',
  },
  replication: {
    zh: '3×3 整数扩胞矩阵（--rep）',
    en: '3×3 integer replication matrix (--rep)',
  },
  seed: {
    zh: '随机数种子，透传给 genice-core',
    en: 'Random seed, forwarded to genice-core',
  },
  target_pol: {
    zh: '目标净极化指标 (nx, ny, nz)',
    en: 'Target net polarization index (nx, ny, nz)',
  },
  pol_loop_1: {
    zh: '阶段 1 试验上限，默认 1000',
    en: 'Stage-1 trial cap, default 1000',
  },
  pol_loop_2: {
    zh: '阶段 2 试验上限，默认 0（关闭）',
    en: 'Stage-2 trial cap, default 0 (disabled)',
  },
  spot_ions: {
    zh: '超胞内点掺杂阳/阴离子（-C / -A）',
    en: 'Spot cations/anions in the supercell (-C / -A)',
  },
  protonic_defects: {
    zh: 'H₃O⁺ / OH⁻ 位点（仅 Python API）',
    en: 'H₃O⁺ / OH⁻ sites (Python API only)',
  },
  bjerrum_defects: {
    zh: 'Bjerrum L / D 缺陷所在的键（仅 Python API）',
    en: 'Bonds carrying Bjerrum L / D defects (Python API only)',
  },
  water_model: {
    zh: '水模型（如 3site、TIP4P）',
    en: 'Water model (e.g. 3site, TIP4P)',
  },
  exporter: {
    zh: '输出格式（gromacs / cif / lammps …）',
    en: 'Output format (gromacs / cif / lammps …)',
  },
  cell: {
    zh: '超胞矩阵（nm，行向量为晶格矢量）',
    en: 'Supercell matrix in nm, rows are lattice vectors',
  },
  lattice_sites: {
    zh: 'N 个氧位点的分数坐标（N×3）',
    en: 'Fractional coordinates of the N oxygen sites (N×3)',
  },
  graph: {
    zh: '无向氢键网络（NetworkX graph）',
    en: 'Undirected hydrogen-bond network (NetworkX graph)',
  },
  cages: {
    zh: '笼形骨架的多面体、类型与中心',
    en: 'Cage polyhedra with their types and centres',
  },
  fixed_edges: {
    zh: '离子与缺陷已敲定方向的键（有向图）',
    en: 'Bonds whose direction ions/defects have settled (digraph)',
  },
  cage_survey: {
    zh: '笼分析导出器（JSON：位置、类型、面）',
    en: 'Cage-survey exporter (JSON: positions, types, faces)',
  },
  digraph: {
    zh: 'genice-core 返回的完整有向网络',
    en: 'Complete directed network returned by genice-core',
  },
  orientations: {
    zh: '每个水分子的旋转矩阵（N×3×3）',
    en: 'Rotation matrix of each water molecule (N×3×3)',
  },
  coordinate: {
    zh: '导出的原子坐标 / 派生数据',
    en: 'Exported atomic coordinates / derived data',
  },
}

export interface Table1Row {
  name: string
  zh: string
  en: string
}

/** Table 1 (p. 14): the reactive interface of the GenIce3 object. */
export const TABLE1_GROUPS: Array<{
  id: 'inputs' | 'results' | 'methods'
  heading: Record<Lang, string>
  rows: Table1Row[]
}> = [
  {
    id: 'inputs',
    heading: { zh: 'Inputs · 用户赋值的属性', en: 'Inputs · attributes the user assigns' },
    rows: [
      {
        name: 'unitcell',
        zh: '基本晶胞，以晶胞插件形式给出；通常通过 set_unitcell 方法装载而不是直接赋值',
        en: 'The basic cell as a unit-cell plugin; ordinarily installed by set_unitcell rather than assigned',
      },
      {
        name: 'replication_matrix',
        zh: '3×3 整数矩阵，把晶胞矢量映射到超胞矢量',
        en: '3×3 integers; maps unit-cell vectors onto those of the supercell',
      },
      { name: 'seed', zh: '随机数发生器的整数种子', en: 'Integer seed of the random number generator' },
      { name: 'target_pol', zh: '三个浮点数：目标净极化指标', en: 'Three floats; the target net polarization' },
      {
        name: 'pol_loop_1, pol_loop_2',
        zh: '两个整数：两阶段极化搜索各自的迭代上限（§3.1）',
        en: 'Integers; iteration limits of the two polarization stages (§3.1)',
      },
      {
        name: 'spot_cations, spot_anions',
        zh: '从超胞位点索引到离子名的字典（点掺杂，§3.2）',
        en: 'Dictionaries from supercell site index to ion name (spot doping, §3.2)',
      },
      {
        name: 'spot_hydroniums, spot_hydroxides',
        zh: '承载 H₃O⁺ 或 OH⁻ 的位点列表',
        en: 'Lists of the sites that carry H₃O⁺ or OH⁻',
      },
    ],
  },
  {
    id: 'results',
    heading: { zh: 'Results · 用户读取的属性', en: 'Results · attributes the user reads' },
    rows: [
      {
        name: 'cell',
        zh: '3×3 浮点数：超胞矩阵（nm），每一行是一个晶格矢量',
        en: '3×3 floats; supercell matrix in nm, rows are the lattice vectors',
      },
      {
        name: 'lattice_sites',
        zh: 'N×3 浮点数：N 个氧原子的分数坐标',
        en: 'N×3 floats; fractional coordinates of the N oxygen atoms',
      },
      {
        name: 'graph',
        zh: '无向氢键网络，NetworkX 图对象',
        en: 'The undirected hydrogen-bond network as a NetworkX graph',
      },
      {
        name: 'cages',
        zh: '笼形骨架的多面体及其类型与中心',
        en: 'Polyhedra of a clathrate framework, with types and centres',
      },
      {
        name: 'fixed_edges',
        zh: '离子与缺陷已确定方向的键，NetworkX 有向图',
        en: 'Bonds whose direction ions and defects have settled, as a NetworkX digraph',
      },
      { name: 'digraph', zh: 'genice-core 返回的完整有向网络', en: 'The complete directed network returned by genice-core' },
      {
        name: 'orientations',
        zh: 'N×3×3 浮点数：每个水分子的旋转矩阵',
        en: 'N×3×3 floats; rotation matrix of each water molecule',
      },
    ],
  },
  {
    id: 'methods',
    heading: { zh: 'Methods · 在对象上调用的方法', en: 'Methods · functions called on the object' },
    rows: [
      {
        name: 'set_unitcell(name, ...)',
        zh: '按名字装载晶胞插件，并传入其子选项',
        en: 'Load a unit-cell plugin by name, with its suboptions',
      },
      {
        name: 'add_spot_hydronium(sites)',
        zh: '添加承载 H₃O⁺ 的位点；add_spot_hydroxide 同理',
        en: 'Add sites carrying H₃O⁺; likewise add_spot_hydroxide',
      },
      {
        name: 'add_bjerrum_L(bonds)',
        zh: '在给定键上添加 Bjerrum L 缺陷；add_bjerrum_D 同理',
        en: 'Add Bjerrum L defects on bonds; likewise add_bjerrum_D',
      },
      {
        name: 'list_public_reactive_properties()',
        zh: '返回全部结果属性名；list_public_settable_reactive_properties 返回输入属性名',
        en: 'Names of the results; likewise list_public_settable_reactive_properties for the inputs',
      },
    ],
  },
]

/** Table 2 (p. 16): differences between GenIce2 and GenIce3. */
export interface Table2Row {
  task: Record<Lang, string>
  genice2: Record<Lang, string>
  genice3: Record<Lang, string>
}

export const TABLE2_ROWS: Table2Row[] = [
  {
    task: { zh: '冰规则求解器', en: 'Ice-rule solver' },
    genice2: { zh: '内置', en: 'built in' },
    genice3: { zh: '独立包 genice-core [6]', en: 'genice-core [6]' },
  },
  {
    task: { zh: '命令行', en: 'Command line' },
    genice2: { zh: '扁平旗标', en: 'flat flags' },
    genice3: { zh: '晶胞 / 导出器子选项 + YAML', en: 'unit-cell/exporter suboptions and YAML' },
  },
  {
    task: { zh: '极化控制', en: 'Polarization' },
    genice2: { zh: 'depol_loop', en: 'depol_loop' },
    genice3: { zh: 'pol_loop_1、pol_loop_2、目标极化向量', en: 'pol_loop_1, pol_loop_2, target vector' },
  },
  {
    task: { zh: '晶胞内离子', en: 'Ions in the unit cell' },
    genice2: { zh: '混合旗标 -a, -c', en: 'mixed flags -a, -c' },
    genice3: { zh: '未变（-a, -c）', en: 'unchanged (-a, -c)' },
  },
  {
    task: { zh: '超胞内点离子', en: 'Spot ions in the supercell' },
    genice2: { zh: '混合旗标 -A, -C', en: 'mixed flags -A, -C' },
    genice3: { zh: '未变（-A, -C）；-A 不再表示笼评估', en: 'unchanged (-A, -C); -A no longer means cage assessment' },
  },
  {
    task: { zh: 'H₃O⁺ / OH⁻ / Bjerrum 缺陷', en: 'H₃O⁺ / OH⁻ / Bjerrum' },
    genice2: { zh: '不可用', en: 'not available' },
    genice3: { zh: 'Python API', en: 'Python API' },
  },
  {
    task: { zh: '笼分析', en: 'Cage survey' },
    genice2: { zh: '--assess_cages（短选项 -A）', en: '--assess_cages (short -A)' },
    genice3: { zh: '导出器 cage_survey', en: 'exporter cage_survey' },
  },
  {
    task: { zh: 'Python 接口', en: 'Python interface' },
    genice2: { zh: '次要', en: 'secondary' },
    genice3: { zh: '主要（GenIce3 对象）', en: 'primary (GenIce3 object)' },
  },
  {
    task: { zh: 'AI / 自动化支持', en: 'AI / automation support' },
    genice2: { zh: '不可用', en: 'not available' },
    genice3: {
      zh: '插件发现、NDJSON 日志、agent skill、llms.txt',
      en: 'plugin discovery, NDJSON logs, agent skill, llms.txt',
    },
  },
]

// ---------------------------------------------------------------------------
// Section 5 — defect species for the ledger lab
// ---------------------------------------------------------------------------

export type DefectSpeciesKey = 'cations' | 'anions' | 'hydronium' | 'hydroxide' | 'bjerrumL' | 'bjerrumD'

export const DEFECT_SPECIES: Array<{
  key: DefectSpeciesKey
  symbol: string
  label: Record<Lang, string>
  detail: Record<Lang, string>
  unit: number
  accent: string
}> = [
  {
    key: 'cations',
    symbol: 'M⁺',
    label: { zh: '阳离子（NH₄⁺ / Na⁺）', en: 'Cation (NH₄⁺ / Na⁺)' },
    detail: { zh: '供给 4 条氢键：4 out / 0 in', en: 'Donates four bonds: 4 out / 0 in' },
    unit: 4,
    accent: 'text-rose-700 dark:text-rose-300',
  },
  {
    key: 'anions',
    symbol: 'X⁻',
    label: { zh: '阴离子（Cl⁻）', en: 'Anion (Cl⁻)' },
    detail: { zh: '接受 4 条氢键：0 out / 4 in', en: 'Accepts four bonds: 0 out / 4 in' },
    unit: -4,
    accent: 'text-sky-700 dark:text-sky-300',
  },
  {
    key: 'hydronium',
    symbol: 'H₃O⁺',
    label: { zh: '水合氢离子 H₃O⁺', en: 'Hydronium H₃O⁺' },
    detail: { zh: '接受 1、供给 3：3 out / 1 in', en: 'Accepts 1, donates 3: 3 out / 1 in' },
    unit: 2,
    accent: 'text-amber-700 dark:text-amber-300',
  },
  {
    key: 'hydroxide',
    symbol: 'OH⁻',
    label: { zh: '氢氧根 OH⁻', en: 'Hydroxide OH⁻' },
    detail: { zh: '接受 3、供给 1：1 out / 3 in', en: 'Accepts 3, donates 1: 1 out / 3 in' },
    unit: -2,
    accent: 'text-blue-700 dark:text-blue-300',
  },
  {
    key: 'bjerrumL',
    symbol: 'L',
    label: { zh: 'Bjerrum L 缺陷（两氧间无 H）', en: 'Bjerrum L defect (no H between two O)' },
    detail: { zh: '两个端点各 2 out / 1 in → 每个 +1，合计 +2', en: 'Both endpoints 2 out / 1 in → +1 each, +2 total' },
    unit: 2,
    accent: 'text-violet-700 dark:text-violet-300',
  },
  {
    key: 'bjerrumD',
    symbol: 'D',
    label: { zh: 'Bjerrum D 缺陷（两氧间两个 H）', en: 'Bjerrum D defect (two H between two O)' },
    detail: { zh: '两个端点各 2 out / 3 in → 每个 −1，合计 −2', en: 'Both endpoints 2 out / 3 in → −1 each, −2 total' },
    unit: -2,
    accent: 'text-fuchsia-700 dark:text-fuchsia-300',
  },
]

export const DEFECT_PRESETS: Array<{
  id: string
  label: Record<Lang, string>
  counts: Record<DefectSpeciesKey, number>
  note: Record<Lang, string>
}> = [
  {
    id: 'yaml',
    label: { zh: 'YAML 示例：1 Na⁺ + 1 Cl⁻', en: 'YAML example: 1 Na⁺ + 1 Cl⁻' },
    counts: { cations: 1, anions: 1, hydronium: 0, hydroxide: 0, bjerrumL: 0, bjerrumD: 0 },
    note: { zh: '每个晶胞用 Na⁺ / Cl⁻ 替换 0、1 号水位点（§4.2）', en: 'Na⁺ / Cl⁻ replace water sites 0 and 1 in every unit cell (§4.2)' },
  },
  {
    id: 'python',
    label: { zh: 'Python 示例：1 H₃O⁺ + 1 OH⁻', en: 'Python example: 1 H₃O⁺ + 1 OH⁻' },
    counts: { cations: 0, anions: 0, hydronium: 1, hydroxide: 1, bjerrumL: 0, bjerrumD: 0 },
    note: { zh: '2×2×2 CS1 中放一对质子缺陷（§4.3）', en: 'A protonic defect pair in a 2×2×2 CS1 cell (§4.3)' },
  },
  {
    id: 'lone-L',
    label: { zh: '单个 L 缺陷（不平衡）', en: 'A lone L defect (unbalanced)' },
    counts: { cations: 0, anions: 0, hydronium: 0, hydroxide: 0, bjerrumL: 1, bjerrumD: 0 },
    note: { zh: 'Σb = +2：求解器找不到合法有向网络', en: 'Σb = +2: genice-core cannot find a valid directed network' },
  },
  {
    id: 'LD',
    label: { zh: '1 L + 1 D（平衡）', en: '1 L + 1 D (balanced)' },
    counts: { cations: 0, anions: 0, hydronium: 0, hydroxide: 0, bjerrumL: 1, bjerrumD: 1 },
    note: { zh: '一正一负恰好抵消：Σb = 0', en: 'Opposite imbalances cancel: Σb = 0' },
  },
]

// ---------------------------------------------------------------------------
// Section 6 — capabilities
// ---------------------------------------------------------------------------

export const CAPABILITY_CARDS: Array<{
  id: string
  kicker: Record<Lang, string>
  title: Record<Lang, string>
  body: Record<Lang, string>
  bullets: Record<Lang, string[]>
}> = [
  {
    id: 'catalog',
    kicker: { zh: '§3.6 结构目录', en: '§3.6 Structure catalog' },
    title: { zh: '冰相、笼形水合物与假想结构', en: 'Ice phases, clathrates and hypothetical frameworks' },
    body: {
      zh: '目录里既有多种冰相与笼形水合物，也有沸石型冰、space fullerenes 等假想结构。v2 → v3 新增冰 XXI [9, 10] 与冰 YKD [11]。',
      en: 'The catalog spans ice phases, clathrate hydrates and hypothetical frameworks such as zeolitic ices and space fullerenes. Moving from v2 to v3 added ice XXI [9, 10] and ice YKD [11].',
    },
    bullets: {
      zh: [
        '两个氢有序冰纳米管构造器：oprism（棱柱边数 × 轴向排数）',
        'prism：把正方格子卷成管；周长与轴向以晶格矢量给出 → 直管或扭曲管',
      ],
      en: [
        'Two builders for hydrogen-ordered ice nanotubes: oprism (sides × axial rows)',
        'prism: rolls a square lattice into a tube; circumference and axis are lattice vectors → straight or twisted tubes',
      ],
    },
  },
  {
    id: 'output',
    kicker: { zh: '§3.7 输出', en: '§3.7 Output' },
    title: { zh: '默认 .gro，原生 CIF / LAMMPS，可选可视化', en: 'Default .gro, native CIF / LAMMPS, optional viewers' },
    body: {
      zh: 'GROMACS 的 .gro 是默认格式；原生支持 CIF 与 LAMMPS 坐标格式，内置 yaplot 与 plotly 可视化导出器；安装可选依赖后可用 py3Dmol、MDAnalysis 与 SVG。',
      en: 'GROMACS .gro is the default; CIF and LAMMPS coordinate formats are native, with built-in yaplot and plotly visualization exporters; optional dependencies unlock py3Dmol, MDAnalysis and SVG.',
    },
    bullets: {
      zh: ['命令行每次运行只指定一种输出格式', 'Python API 可对同一结构按任意组合导出，且不重算氢键网络'],
      en: ['CLI: one output format per run', 'Python API: any combination of formats for one structure without recomputing the hydrogen-bond network'],
    },
  },
  {
    id: 'automation',
    kicker: { zh: '§3.8 自动化与 AI 助手', en: '§3.8 Automation & AI assistants' },
    title: { zh: '让脚本与编码代理不必猜选项', en: 'So scripts and coding agents never guess options' },
    body: {
      zh: '自发现工具、结构化日志与机器可读文档：列出插件、查看子选项、拼错时提示最近的有效名字。',
      en: 'Self-discovery tools, structured logs and machine-readable documentation: list plugins, inspect suboptions, and get nearest-name suggestions on typos.',
    },
    bullets: {
      zh: [
        'genice3 --list（unitcell / exporter / molecule / group）与 genice3 <name>?',
        '--log-format json 输出 NDJSON 日志',
        '打包的 agent skill：npx skills add genice-dev/GenIce3；手册附带 llms.txt',
      ],
      en: [
        'genice3 --list (unitcell / exporter / molecule / group) and genice3 <name>?',
        '--log-format json writes NDJSON logs',
        'Packaged agent skill: npx skills add genice-dev/GenIce3; the manual ships llms.txt',
      ],
    },
  },
]

export const CAGE_PRESETS: Array<{ id: string; label: string; pentagons: number; hexagons: number; note: Record<Lang, string> }> = [
  {
    id: 'A12',
    label: 'A12 · 5¹²',
    pentagons: 12,
    hexagons: 0,
    note: { zh: 'CS-II 中的十二面体笼', en: 'Dodecahedral cage in CS-II' },
  },
  {
    id: 'A16',
    label: 'A16 · 5¹²6⁴',
    pentagons: 12,
    hexagons: 4,
    note: { zh: 'CS-II 中的十六面体笼', en: 'Hexakaidecahedral cage in CS-II' },
  },
]

export const CIF_CASES: Array<{
  id: string
  label: Record<Lang, string>
  occupancies: number[]
  verdict: 'solver' | 'fixed' | 'unexpected'
}> = [
  { id: 'none', label: { zh: '两氧之间没有 H 位点', en: 'No H site between the two oxygens' }, occupancies: [], verdict: 'solver' },
  {
    id: 'half',
    label: { zh: '两个半占据 H 位点（0.5 / 0.5）', en: 'Two half-occupied H sites (0.5 / 0.5)' },
    occupancies: [0.5, 0.5],
    verdict: 'solver',
  },
  {
    id: 'full',
    label: { zh: '恰好一个全占据 H 位点（1.0）', en: 'Exactly one fully occupied H site (1.0)' },
    occupancies: [1],
    verdict: 'fixed',
  },
  {
    id: 'odd',
    label: { zh: '其他占据组合（如 0.7 / 0.3）', en: 'Any other occupancy pattern (e.g. 0.7 / 0.3)' },
    occupancies: [0.7, 0.3],
    verdict: 'unexpected',
  },
]

// ---------------------------------------------------------------------------
// Section 7 — interfaces and worked examples (verbatim from §4)
// ---------------------------------------------------------------------------

export const YAML_EXAMPLE = `unitcell: CS2
replication_factors: [2, 2, 2]
cation: 0=Na
anion: 1=Cl
exporter: gromacs`

export const YAML_ANNOTATIONS: Array<{ line: string; zh: string; en: string }> = [
  { line: 'unitcell: CS2', zh: '选 CS-II 笼形水合物晶胞', en: 'Pick the CS-II clathrate hydrate unit cell' },
  {
    line: 'replication_factors: [2, 2, 2]',
    zh: '2×2×2 扩胞（YAML 键名与 API 的 replication_matrix 不同）',
    en: '2×2×2 replication (YAML key differs from the API name replication_matrix)',
  },
  {
    line: 'cation: 0=Na',
    zh: '每个晶胞里把 0 号水位点换成 Na⁺（晶胞内离子，等价 -c）',
    en: 'Replace water site 0 with Na⁺ in every unit cell (in-cell ion, like -c)',
  },
  {
    line: 'anion: 1=Cl',
    zh: '每个晶胞里把 1 号水位点换成 Cl⁻（等价 -a）',
    en: 'Replace water site 1 with Cl⁻ in every unit cell (like -a)',
  },
  { line: 'exporter: gromacs', zh: '输出 GROMACS .gro', en: 'Write GROMACS .gro' },
]

export const PYTHON_EXAMPLE = `from genice3.genice import GenIce3
from genice3.plugin import Exporter
from genice3.util import find_nearest_sites_pbc
import numpy as np

genice = GenIce3(replication_matrix=np.diag([2, 2, 2]))
genice.set_unitcell("CS1")
celli = np.linalg.inv(genice.cell)
h3o = np.array([[0.0, 0.0, 0.0]]) @ celli
oh = np.array([[1.0, 0.0, 0.0]]) @ celli
genice.add_spot_hydronium(
    find_nearest_sites_pbc(h3o, genice.lattice_sites, genice.cell))
genice.add_spot_hydroxide(
    find_nearest_sites_pbc(oh, genice.lattice_sites, genice.cell))
for fmt, path in [("gromacs", "cs1.gro"), ("cif", "cs1.cif")]:
    with open(path, "w") as f:
        Exporter(fmt).dump(genice, file=f, water_model="3site")`

export const PYTHON_NOTES: Array<{ zh: string; en: string }> = [
  {
    zh: '笛卡尔坐标以纳米为单位（GenIce3 的内部长度单位）；因为 genice.cell 的每一行是超胞晶格矢量，所以用行向量右乘逆矩阵 celli 得到分数坐标。',
    en: 'Cartesian positions are in nanometres (GenIce3’s internal length unit); since the rows of genice.cell are the supercell lattice vectors, a row vector is right-multiplied by the inverse matrix celli to get fractional coordinates.',
  },
  {
    zh: '语句顺序很关键：读取 genice.cell 与 genice.lattice_sites 会构建超胞，才能把目标坐标映射到位点索引。',
    en: 'Order matters: reading genice.cell and genice.lattice_sites builds the supercell so the target coordinates can be mapped to site indices.',
  },
  {
    zh: '第一次导出求解氢键网络；第二次导出复用缓存的网络，所以两个文件里是同一份原子构型（都用水模型 3site）。',
    en: 'The first export solves the hydrogen-bond network; the second reuses the cached network, so both files hold the same atomic configuration (both with the 3site water model).',
  },
]

export const CLI_EXAMPLES: Array<{ id: string; title: Record<Lang, string>; command: string; note: Record<Lang, string> }> = [
  {
    id: 'ice',
    title: { zh: '冰 Ih · 2×2×2', en: 'Ice Ih · 2×2×2' },
    command: 'genice3 one --rep 2 2 2 -e gromacs > ice.gro',
    note: {
      zh: 'one 晶胞按 c 轴堆垛 c（立方）/ h（六方）层，默认 --layers hh 即冰 Ih；新工作推荐用 one，旧的 1h 插件只为向后兼容保留。',
      en: 'The one unit cell stacks cubic (c) and hexagonal (h) layers along c, defaulting to --layers hh (ice Ih). It is the recommended cell for ice I in new work; the legacy 1h plugin is kept only for backward compatibility.',
    },
  },
  {
    id: 'cs2',
    title: { zh: 'CS-II 甲烷水合物', en: 'CS-II methane hydrate' },
    command: 'genice3 CS2 --rep 2 2 2 -g A12=me -g A16=me -e gromacs > cs2.gro',
    note: {
      zh: '先用 cage_survey 查看晶胞里的笼类型：CS-II 有 A12 与 A16 两种笼；-g A12=me -g A16=me 让两种笼都装入联合原子甲烷（me）。',
      en: 'Inspect the lattice with cage_survey first: CS-II has two cage types labelled A12 and A16; -g A12=me -g A16=me puts united-atom methane (me) in both.',
    },
  },
  {
    id: 'polarized',
    title: { zh: '强极化冰 · 6×6×6 · 3456 分子', en: 'Strongly polarized ice · 6×6×6 · 3456 molecules' },
    command:
      'genice3 one --layers hh --rep 6 6 6 --seed 114 --pol_loop_1 1000 --pol_loop_2 10000 --target_polarization 0 0 72 -e gromacs > polarized.gro',
    note: {
      zh: '原文分三行书写（用反斜杠续行）。种子 114 下阶段 1 停在 (4,−2,12)，阶段 2 再经 6251 次试验到达精确目标 (0,0,72)。',
      en: 'The paper wraps this over three lines with backslashes. With seed 114 stage 1 stops at (4,−2,12) and stage 2 reaches the exact target (0,0,72) after 6251 trials.',
    },
  },
]

// ---------------------------------------------------------------------------
// Section 8 — availability, reproducibility, references
// ---------------------------------------------------------------------------

export const AVAILABILITY_FACTS: Array<{ label: Record<Lang, string>; value: Record<Lang, string> }> = [
  {
    label: { zh: '版本与许可', en: 'Version & license' },
    value: { zh: 'GenIce3 3.1.3 · MIT 许可', en: 'GenIce3 3.1.3 · MIT license' },
  },
  {
    label: { zh: '分发方式', en: 'Distribution' },
    value: { zh: 'PyPI 包名 genice3；GitHub 开放开发（genice-dev/GenIce3）', en: 'PyPI package genice3; open development on GitHub (genice-dev/GenIce3)' },
  },
  {
    label: { zh: '运行环境', en: 'Runtime' },
    value: { zh: 'Python 3.11 或更高；需要 genice-core 1.6+（1.x 系列）', en: 'Python 3.11 or later; requires genice-core 1.6+ (1.x series)' },
  },
  {
    label: { zh: '文档与代理支持', en: 'Docs & agent support' },
    value: { zh: '在线手册含 llms.txt、agent skill 安装说明与 GenIce2 → 3 变更摘要', en: 'Online manual includes llms.txt, agent-skill install instructions and a GenIce2 → 3 change summary' },
  },
  {
    label: { zh: '可复现性', en: 'Reproducibility' },
    value: {
      zh: '相同输入（含随机种子）+ 相同版本的 GenIce3、genice-core 与 Python 依赖 → 相同原子坐标（以 GenIce3 3.1.3 + genice-core 1.6.0 验证）',
      en: 'Identical inputs (including the seed) under identical versions of GenIce3, genice-core and Python dependencies give identical atomic coordinates (verified with GenIce3 3.1.3 and genice-core 1.6.0)',
    },
  },
  {
    label: { zh: '引用方式', en: 'How to cite' },
    value: {
      zh: '引用本文；原始设计引 Ref. 4；涉及冰规则流程时引 Ref. 6',
      en: 'Cite this note; cite Ref. 4 for the original design and Ref. 6 when the ice-rule procedure is the subject',
    },
  },
]

export const REFERENCES: Array<{ id: number; text: string }> = [
  { id: 1, text: 'J. D. Bernal, R. H. Fowler, J. Chem. Phys. 1(8):515–548 (1933). doi:10.1063/1.1749327' },
  { id: 2, text: 'L. Pauling, J. Am. Chem. Soc. 57(12):2680–2684 (1935). doi:10.1021/ja01315a102' },
  { id: 3, text: 'W. F. Giauque, J. W. Stout, J. Am. Chem. Soc. 58(7):1144–1150 (1936). doi:10.1021/ja01298a023' },
  { id: 4, text: 'M. Matsumoto, T. Yagasaki, H. Tanaka, GenIce, J. Comput. Chem. 39(1):61–64 (2018). doi:10.1002/jcc.25077' },
  { id: 5, text: 'M. Matsumoto, T. Yagasaki, H. Tanaka, J. Chem. Inf. Model. 61(6):2542–2546 (2021). doi:10.1021/acs.jcim.1c00440' },
  { id: 6, text: 'M. Matsumoto, T. Yagasaki, H. Tanaka, GenIce-core, J. Chem. Phys. 160(9):094101 (2024). doi:10.1063/5.0198056' },
  { id: 7, text: 'M. Matsumoto, GenIce3, https://github.com/genice-dev/GenIce3 (2026)' },
  { id: 8, text: 'M. Matsumoto, GenIce3 manual, https://genice-dev.github.io/GenIce3 (2026)' },
  { id: 9, text: 'Y.-H. Lee et al., Nat. Mater. 25:302–309 (2025). doi:10.1038/s41563-025-02364-x' },
  { id: 10, text: 'H. Kobayashi et al., arXiv:2507.14415 (2025)' },
  { id: 11, text: 'Y. Kawano, Master’s thesis, Okayama University (2024)' },
]

export const CRITIQUE_NOTES: Array<{ zh: string; en: string }> = [
  {
    zh: '没有精度基准：论文没有把生成的构型与实验结构或第一性原理能量做定量对照；“正确性”依赖 genice-core [6] 与冰规则定义本身。',
    en: 'No accuracy benchmark: generated configurations are not compared quantitatively with experimental structures or first-principles energies; correctness rests on genice-core [6] and the ice-rule definition itself.',
  },
  {
    zh: '计时证据单薄：1.5 s → 0.06 s 只说是“standard laptop”，没有 CPU、内存、是否含 I/O 与重复次数。',
    en: 'Thin timing evidence: 1.5 s → 0.06 s is attributed only to “a standard laptop”, with no CPU, memory, I/O scope or repeats.',
  },
  {
    zh: '极化算例是单种子结果：6251 / 10000 次只对种子 114 报告；论文也承认 pol_loop_2 预算小时不保证精确命中。',
    en: 'The polarization case is single-seed: 6251 / 10000 is reported for seed 114 only, and the paper concedes a small pol_loop_2 does not guarantee the exact target.',
  },
  {
    zh: '功能边界：质子与 Bjerrum 缺陷只暴露在 Python API（CLI/YAML 不可用）；离子不能掺进氢有序相（SUPPORTS_ION_DOPING = False）；阴离子与阳离子数目必须相等。',
    en: 'Feature boundaries: protonic and Bjerrum defects are exposed only through the Python API (not CLI/YAML); ions cannot be doped into hydrogen-ordered phases (SUPPORTS_ION_DOPING = False); anion and cation counts must be equal.',
  },
  {
    zh: '预印本状态：ChemRxiv v3，未经同行评审；致谢中披露使用生成式 AI 辅助起草与编辑（作者对全文负责）。',
    en: 'Preprint status: ChemRxiv v3, not peer reviewed; the acknowledgements disclose generative-AI assistance in drafting and editing, with the authors taking full responsibility.',
  },
]

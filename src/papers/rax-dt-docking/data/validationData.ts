import type { Lang } from '@/data/papers'

export const RAX_META = {
  title: {
    zh: 'RaX-DT：面向自动化分子对接与可复现管线验证的开源平台',
    en: 'RaX-DT: An Open-Source Platform for Automated Molecular Docking Workflows and Reproducible Pipeline Validation',
  },
  subtitle: {
    zh: '自动化对接的隐形瓶颈不在打分函数，而在“准备—选框—后处理”之间的接口断层与静默失效',
    en: 'Automated docking workflows fail at the interfaces between preparation, pocket definition, and post-processing—not at the scoring engine alone',
  },
  authors:
    'Amir Hosein Ghavi*, Bita Barazandeh Shirvan*, Zohreh Ganji, Zahra Jafari, Mojgan Nejabat, Farzin Hadizadeh, Narges Hashemi, Javad Akhondian, Farah Ashrafzadeh, Farnoosh Ebrahimzadeh, Mohammad Javad Jafari, Mehran Beiraghi Toosi*',
  affiliation: {
    zh: '马什哈德医科大学（罕见儿科神经疾病研究中心 · 药学院 · 神经科学研究中心 · 医学院）& 伊斯兰阿扎德大学',
    en: 'Mashhad University of Medical Sciences (Rare Pediatric Neurological Diseases Center, School of Pharmacy, Neuroscience Center) & Islamic Azad University',
  },
  date: '2026-12-04',
  doi: '10.26434/chemrxiv.15009171/v2',
  doiUrl: 'https://doi.org/10.26434/chemrxiv.15009171/v2',
  githubUrl: 'https://github.com/Rare-Pediatric-Neurological-Diseases/RaX-DT-Open-Source',
  license: 'CC-BY 4.0 (Paper) · MIT (Code)',
  contactEmail: 'beiraghitm1@gmail.com',
} as const

export const RAX_BIBTEX = `@article{ghavi2026raxdt,
  title   = {RaX-DT: An Open-Source Platform for Automated Molecular Docking Workflows and Reproducible Pipeline Validation},
  author  = {Ghavi, Amir Hosein and Shirvan, Bita Barazandeh and Ganji, Zohreh and Jafari, Zahra and Nejabat, Mojgan and Hadizadeh, Farzin and Hashemi, Narges and Akhondian, Javad and Ashrafzadeh, Farah and Ebrahimzadeh, Farnoosh and Jafari, Mohammad Javad and Beiraghi Toosi, Mehran},
  journal = {ChemRxiv},
  year    = {2026},
  doi     = {10.26434/chemrxiv.15009171/v2},
  note    = {CC-BY 4.0 preprint; MIT code at github.com/Rare-Pediatric-Neurological-Diseases/RaX-DT-Open-Source}
}`

export const RAX_NAV_SECTIONS: Array<{ id: string; label: Record<Lang, string> }> = [
  { id: 'rax-hero', label: { zh: '01 总览与痛点', en: '01 Overview' } },
  { id: 'rax-arch', label: { zh: '02 五容器与助手', en: '02 Architecture' } },
  { id: 'rax-pipeline', label: { zh: '03 五步准备链', en: '03 Prep Pipeline' } },
  { id: 'rax-box', label: { zh: '04 60Å静默缺陷', en: '04 Box Defect Lab' } },
  { id: 'rax-validation', label: { zh: '05 231共晶验证', en: '05 231 Validation' } },
  { id: 'rax-compare', label: { zh: '06 平台横向对比', en: '06 Comparison' } },
  { id: 'rax-endmatter', label: { zh: '07 局限与数据表', en: '07 Tables & Scope' } },
]

export const RAX_HERO_COMPARISON: Array<{
  title: Record<Lang, string>
  badge: Record<Lang, string>
  verdict: Record<Lang, string>
  points: Record<Lang, string[]>
  accent: string
}> = [
  {
    title: { zh: '孤立对接引擎评测', en: 'Isolated Engine Benchmarks' },
    badge: { zh: '忽略前端接口', en: 'Engine Only' },
    verdict: {
      zh: '仅在预先手工洗好、正确居中选框的测试集上汇报 GNINA/Vina 精度，掩盖了真实自动化中配体解析与盒子偏移导致的静默崩溃。',
      en: 'Benchmarking GNINA or Vina on pre-curated inputs hides interface failures in ligand parsing, protonation, and box placement.',
    },
    points: {
      zh: ['默认搜索框已经准确贴合口袋', '忽略 2D→3D 构象、互变异构体与拓扑报错', '不暴露“返回 0.00 kcal/mol 却显示成功”的假阳性'],
      en: ['Assumes clean PDBQT & pre-centered boxes', 'Masks SMILES, kekulisation & stereocenter errors', 'Cannot catch 0.00 kcal/mol silent box failures'],
    },
    accent: 'border-slate-500/25 bg-slate-500/[0.06] text-slate-700 dark:text-slate-300',
  },
  {
    title: { zh: '手工拼装脚本流水线', en: 'Ad-Hoc CLI Tool Chains' },
    badge: { zh: '易断难复现', en: 'Fragile Glue' },
    verdict: {
      zh: 'RDKit、OpenBabel、P2Rank、GNINA 与 NGL Viewer 各自使用不兼容格式与参数约定，手工跨工具倒手导致流程难以复现与共享。',
      en: 'Manually chaining RDKit, OpenBabel, P2Rank, GNINA, and viewers across incompatible file formats creates brittle, opaque setups.',
    },
    points: {
      zh: ['跨工具格式转换容易丢失手性或电荷类型', '无实时任务状态流与断点续跑机制', '缺乏对白盒/盲对接模式的显式警告标记'],
      en: ['Format hops risk losing charges or stereochemistry', 'No unified WebSocket progress or checkpointing', 'Easy to confuse blind fallback with targeted runs'],
    },
    accent: 'border-rose-700/25 bg-rose-700/[0.06] text-rose-800 dark:text-rose-300',
  },
  {
    title: { zh: 'RaX-DT：一体化端到端验证平台', en: 'RaX-DT: End-to-End Validated Platform' },
    badge: { zh: 'Docker 一键部署', en: 'Full Pipeline QA' },
    verdict: {
      zh: '将五容器本地栈、双模态表单/零信任对话入口与 231 个无偏共晶红对接测试捆绑发布，从源头拦截化学模糊输入与静默偏移框。',
      en: 'Bundles a 5-container Docker Compose stack, optional DB-verified assistant, and 231-crystal end-to-end validation starting from raw 2D ligands.',
    },
    points: {
      zh: ['单条 docker compose up 启动全本地栈（MIT）', '45 个异常结构在对接前被精确隔离，0 例引发引擎错误', '65.1% SR0 / 77.4% SR5（186 完成结构 ≤ 2.0 Å）'],
      en: ['Single `docker compose up` local stack (MIT)', '45 malformed inputs stopped upstream; 0 docking errors', '65.1% SR0 / 77.4% SR5 within 2.0 Å across 186 targets'],
    },
    accent: 'border-blue-700/30 bg-blue-700/[0.08] text-blue-800 dark:text-blue-300',
  },
]

export interface ContainerNodeMeta {
  id: 'frontend' | 'backend' | 'worker' | 'redis' | 'postgres' | 'assistant'
  name: string
  stack: string
  role: Record<Lang, string>
  details: Record<Lang, string>
  isExternal?: boolean
}

export const DOCKER_CONTAINERS: readonly ContainerNodeMeta[] = [
  {
    id: 'frontend',
    name: 'Frontend Container',
    stack: 'React + Nginx + NGL Viewer',
    role: { zh: 'WebGL 交互前端与实时任务监控', en: 'Web UI, 3D Viewer & WebSocket Client' },
    details: {
      zh: '通过 HTTP/REST 向 FastAPI 提交任务，并经 WebSocket 接收逐配体进度条、实时日志与 3D 结合模式可视化。',
      en: 'Submits HTTP/REST jobs to FastAPI and streams per-ligand stage logs, affinities, and NGL Viewer 3D poses over WebSocket.',
    },
  },
  {
    id: 'backend',
    name: 'Backend API Container',
    stack: 'FastAPI + Uvicorn',
    role: { zh: 'HTTP 校验、RCSB/PubChem 调度与任务编排', en: 'Validation, Routing & Task Dispatch' },
    details: {
      zh: '负责请求校验、JSON 格式化、通过 Celery 派发计算任务，并强制对 Assistant 声称的任何 job ID 做数据库反查校验。',
      en: 'Validates uploads, dispatches Celery tasks, queries PostgreSQL, and enforces strict DB verification on any assistant job claim.',
    },
  },
  {
    id: 'worker',
    name: 'Celery Worker Container',
    stack: 'GNINA v1.3 + OpenBabel + RDKit + P2Rank/Fpocket',
    role: { zh: '核心化学准备、口袋预测与分子对接执行器', en: 'Ligand/Protein Prep, Pocket & GNINA Execution' },
    details: {
      zh: '与 API 共享同一镜像，直接在本进程内调用 GNINA 与 OpenBabel，彻底规避 Docker-in-Docker 嵌套开销；可通过多 Worker 横向扩展。',
      en: 'Shares the API image with GNINA & OpenBabel installed directly inside (no nested containers); scales horizontally against the Redis queue.',
    },
  },
  {
    id: 'redis',
    name: 'Redis Container',
    stack: 'Redis Broker & Cache',
    role: { zh: 'Celery 任务队列与外部结构缓存', en: 'Task Queue & RCSB/PubChem Cache' },
    details: {
      zh: '管理异步长耗时虚拟筛选任务队列，并缓存已从 RCSB PDB 拉取的受体结构以避免重复传输和触发 API 速率限制。',
      en: 'Brokers asynchronous Celery queues and caches downloaded RCSB PDB receptors to avoid redundant transfers and API throttling.',
    },
  },
  {
    id: 'postgres',
    name: 'PostgreSQL Container',
    stack: 'PostgreSQL Relational Store',
    role: { zh: '项目、任务状态与可验证真相源', en: 'Projects, Job State & Ground-Truth Registry' },
    details: {
      zh: '持久化保存单用户全栈的项目元数据、检查点断点、RMSD/亲和力打分结果，也是防止对话助手产生“假创建任务”幻觉的唯一真相源。',
      en: 'Persists job states, checkpoints, and results; serves as the single source of truth read back before confirming assistant actions.',
    },
  },
  {
    id: 'assistant',
    name: 'Conversational Assistant (Optional)',
    stack: 'LLM Tool-Calling Agent → OpenAI HTTPS',
    role: { zh: '唯一访问外部网络的组件（可选 API Key）', en: 'Only External Network Path (Optional API Key)' },
    details: {
      zh: '按文件内容而非扩展名槽位自动分类受体/配体；开跑前强制复述参数等待确认；未配置 API Key 时返回固定离线提示，平台其余功能 100% 本地可用。',
      en: 'Auto-classifies dragged files by content, asks confirmation before launching compute, and degrades cleanly offline if no OpenAI key is provided.',
    },
    isExternal: true,
  },
]

export const TABLE1_METRICS = {
  attempted: 231,
  chemistryResolved: 208,
  completed: 186,
  dudeCompleted: 88,
  litPcbaCompleted: 98,
  sr0Count: 121,
  sr0Pct: 65.1,
  sr5Count: 144,
  sr5Pct: 77.4,
  rescuedCount: 23,
  rescuedPct: 12.4,
  failedBothCount: 42,
  failedBothPct: 22.6,
  meanRmsdTop1: 2.47,
  medianRmsdTop1: 1.49,
  meanRmsdTop5: 1.80,
  medianRmsdTop5: 1.19,
  thresholdAngstrom: 2.0,
} as const

export const TABLE2_EXCLUSIONS = [
  {
    id: 'smiles',
    cause: { zh: '配体 SMILES 化学解析失败', en: 'Ligand SMILES perception failure' },
    count: 32,
  },
  {
    id: 'topology',
    cause: { zh: 'RMSD 计算阶段拓扑不匹配', en: 'RMSD computation — topology mismatch' },
    count: 8,
  },
  {
    id: 'kekule',
    cause: { zh: '芳香体系凯库勒化失败 (Kekulisation)', en: 'Aromatic kekulisation failure' },
    count: 4,
  },
  {
    id: 'conformer',
    cause: { zh: '三维构象嵌入失败 (ETKDG)', en: '3D conformer embedding failure' },
    count: 1,
  },
] as const

export const COLLECTION_EXCLUSION_SPLIT = {
  dude: { total: 100, failed: 12, completed: 88, failPct: 12.0 },
  litPcba: { total: 131, failed: 33, completed: 98, failPct: 25.2 },
} as const

export interface PlatformCompareRow {
  name: string
  engine: string
  prepAutomation: Record<Lang, string>
  pocketDef: Record<Lang, string>
  interactionMode: Record<Lang, string>
  pipelineQA: Record<Lang, string>
  deployment: Record<Lang, string>
  scopeNote: Record<Lang, string>
}

export const PLATFORM_COMPARISON: readonly PlatformCompareRow[] = [
  {
    name: 'RaX-DT (2026)',
    engine: 'GNINA v1.3 (Vina + CNN)',
    prepAutomation: { zh: '全自动：ETKDG/MMFF94 + 互变/质子化 + OpenBabel', en: 'Full: ETKDG/MMFF94 + tautomer/pH + OpenBabel' },
    pocketDef: { zh: 'P2Rank / Fpocket / 共晶配体 / 3D 交互框', en: 'P2Rank / Fpocket / reference ligand / 3D box' },
    interactionMode: { zh: 'Web 表单 + 零信任工具调用对话助手', en: 'Web UI + DB-verified conversational assistant' },
    pipelineQA: { zh: '231 共晶端到端验证 + 盒子对比器防静默失效', en: '231-crystal end-to-end validation + box comparator' },
    deployment: { zh: '单条 docker compose up（MIT，5 容器）', en: 'Single `docker compose up` (MIT, 5 containers)' },
    scopeNote: { zh: '通用靶点单机工作流自动化', en: 'General-purpose local reproducible workflow' },
  },
  {
    name: 'SwissDock (2011)',
    engine: 'EADock DSS',
    prepAutomation: { zh: '提供准备脚本处理常见问题', en: 'Setup scripts for common curation issues' },
    pocketDef: { zh: '可指定靶点区域', en: 'User-defined docking region' },
    interactionMode: { zh: 'Web 门户 + SOAP 编程接口', en: 'Web service + programmatic SOAP API' },
    pipelineQA: { zh: '未内建端到端组装管线红对接评测', en: 'No explicit assembled-pipeline redocking suite' },
    deployment: { zh: '托管 Web 服务', en: 'Hosted remote web service' },
    scopeNote: { zh: '经典蛋白–小分子托管服务', en: 'Hosted protein–small molecule service' },
  },
  {
    name: 'DockThor-VS (2024)',
    engine: 'DockThor',
    prepAutomation: { zh: '提供即用型预处理结构库', en: 'Ready-to-dock curated receptor structures' },
    pocketDef: { zh: '可自定义网格盒', en: 'Customizable grid boxes' },
    interactionMode: { zh: 'Web 虚拟筛选门户', en: 'Web virtual screening portal' },
    pipelineQA: { zh: '按顺序返回打分结果', en: 'Ordered docking output & scoring' },
    deployment: { zh: '托管 Web 平台', en: 'Hosted free web platform' },
    scopeNote: { zh: '免费受体–配体在线虚拟筛选', en: 'Free hosted VS portal' },
  },
  {
    name: 'PlasmoDocking (2025)',
    engine: 'AutoDockGPU',
    prepAutomation: { zh: '针对固定面板自动对接', en: 'Automated against pre-configured targets' },
    pocketDef: { zh: '38 个预设疟原虫靶点', en: '38 fixed P. falciparum targets' },
    interactionMode: { zh: '单次最多 10 个配体上传', en: 'Web UI (up to 10 ligands per run)' },
    pipelineQA: { zh: '窄靶点域高度实用', en: 'Practical within narrow parasite panel' },
    deployment: { zh: '专用 Web 工具', en: 'Specialized web server' },
    scopeNote: { zh: '限定恶性疟原虫靶点面板', en: 'Targeted exclusively to P. falciparum' },
  },
  {
    name: 'EasyDock 1.3 (2026)',
    engine: 'Multi-engine (Vina / etc.)',
    prepAutomation: { zh: '开源质子化工具 + 多引擎支持', en: 'Open-source protonation & prep' },
    pocketDef: { zh: '多种口袋定义与 PLIF 后处理', en: 'Box setup + PLIF & PoseBusters QA' },
    interactionMode: { zh: '命令行 / 多机分布式任务分发', en: 'CLI / multi-server task distribution' },
    pipelineQA: { zh: 'PoseBusters 几何质量核查', en: 'PoseBusters post-docking geometry checks' },
    deployment: { zh: 'Apptainer / Docker 容器分发', en: 'Apptainer / Docker containers' },
    scopeNote: { zh: '侧重多机高通量分布式编排', en: 'Multi-server distributed screening' },
  },
]

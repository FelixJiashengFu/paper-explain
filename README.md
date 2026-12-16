# Paper Explainer · 科学文献交互式精讲馆

基于 **WebGL2 Liquid Glass UI**（真实液态玻璃光学折射与弹簧物理交互界面）打造的跨学科论文交互精讲仓库。每篇论文配备中文 / English 双语导读、KaTeX 公式推导、浏览器端实时核验模型与可核查的原文统计数据表。

在线访问：**https://felixjiashengfu.github.io/paper-explain/**

---

## 已收录论文 · Included Papers

| 领域 Field | 论文 Paper | 作者与来源 Authors & Source | 交互亮点 Interactive Features | 入口 Entry |
| --- | --- | --- | --- | --- |
| 形式化验证与医疗 AI<br>Formal Verification & Medical AI | **MedLean：在多模态大模型时代复兴形式化医疗验证作为安全世界模型**<br>*MedLean: A Modest Step Toward Reviving Formal Medical Verification as a Safety World Model in the Era of MLLMs* | Zhihao Tang, Chao Li, Jun Zhao (Tsinghua & JD Health)<br>arXiv 2026 (`cs.AI`)<br>[arXiv:2612.06157v1](https://arxiv.org/abs/2612.06157) | 可交互三值 $(\top, \bot, \mathrm{unk})$ Lean 4 内核沙盒（Appendix B.1–B.3 与 Eq. 4 一票否决）；1,029→1,861 规则与 Z3 107,338 组合等价审计；428 例多癌种评测与 Astra 职责下降图；50 对防刷分测试 & 23 条定理目录 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/medlean-safety-world-model) |
| 计算药物设计与分子对接<br>Molecular Docking & QA | **RaX-DT：面向自动化分子对接与可复现管线验证的开源平台**<br>*RaX-DT: An Open-Source Platform for Automated Molecular Docking Workflows and Reproducible Pipeline Validation* | Amir Hosein Ghavi, Bita Barazandeh Shirvan, ..., Mehran Beiraghi Toosi<br>ChemRxiv 2026 (`CC-BY 4.0` / `MIT`)<br>[DOI: 10.26434/chemrxiv.15009171/v2](https://doi.org/10.26434/chemrxiv.15009171/v2) | 五容器 Docker Compose 架构与零信任 DB 反查；5 步准备参数模拟器；60 Å 静默框偏移实验室（Fig. 3）；231 共晶验证漏斗、Table 1/2 与 Fisher 检验 ($p = 0.0124$) | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/rax-dt-docking) |
| 统计力学 / 大气物理化学<br>Stat. Mech. & Aerosol Nucleation | **基于团簇热化学与精确 Becker-Döring 动力学的二元成核解析理论**<br>*Binary Nucleation from Cluster Thermochemistry with Exact Becker-Döring Kinetics* | Haide Wu, Roope Halonen (Nanjing University)<br>ChemRxiv 2026 (`CC-BY 4.0`)<br>[DOI: 10.26434/chemrxiv.15013333/v1](https://doi.org/10.26434/chemrxiv.15013333/v1) | 6 步串联–并联电阻网 + Y-Δ 化简实时求解；内嵌 Table S1（25 个 $\text{H}_2\text{SO}_4$–$\text{NH}_3$ 团簇 × 5 个温度）；非谐修正 vs 谐振 vs Dunne 拟合对比；速率控制度 $\chi$ 与含损失成核定理 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/binary-nucleation-circuit) |

---

## 本地开发与校验 · Local Development & Verification

```bash
npm install
npm test       # Vitest 单元测试（含模块契约校验 + 论文核验引擎）
npm run build  # TypeScript 类型检查 + Vite 按篇懒加载生产构建
npm run dev    # 本地热更新开发预览
```

---

## 目录结构与插件化扩展 · Repository Structure & Auto-Discovery

新增论文只需在 `src/papers/<slug>/` 下建立独立模块并导出 `index.ts`（`paperModule`），`src/data/papers.ts` 会通过 `import.meta.glob` 自动发现、注册目录卡片、聚合领域分类并生成按篇懒加载路由，**无需修改 `App.tsx` 或 `CollectionHub.tsx`**。

```text
paper-explain/
├── .github/workflows/deploy.yml       # 自动测试、构建并部署 GitHub Pages
├── src/
│   ├── components/
│   │   ├── liquid-glass/              # WebGL2 Liquid Glass UI（原样引入，勿改动）
│   │   ├── AtmosphericBackdrop.tsx    # 建筑光学网格背景（真实 DOM 渐变 + 内联 SVG 坐标网格）
│   │   ├── CollectionHub.tsx          # 论文合集索引首页（动态领域筛选 + 检索）
│   │   ├── MathFormula.tsx            # KaTeX 公式排版组件
│   │   ├── PaperWalkthroughShell.tsx  # 论文精讲页共享侧边导览与主栏壳层
│   │   └── TopGlassNav.tsx            # 顶部玻璃导航栏（中英切换 / 深浅色切换）
│   ├── data/
│   │   ├── paperTypes.ts              # 可扩展论文模块与目录契约类型
│   │   ├── papers.ts                  # import.meta.glob 自动发现注册表
│   │   └── papers.test.ts             # 注册表契约、双语字段与懒加载自检测试
│   └── papers/
│       └── <slug>/
│           ├── index.ts               # 导出 meta 与 lazy loadPage()
│           ├── data/                  # 原文表格、常量与双语元数据
│           ├── engine/                # 浏览器端核验求解器 + Vitest 测试
│           └── components/            # 各节交互精讲组件
└── README.md
```

---

## 致谢与许可 · Attribution & Licenses

- 收录论文均严格遵循原作者的 **CC-BY 4.0** / 预印本许可与各自源码许可（RaX-DT 源码为 MIT）。
- 本站界面采用 [Liquid Glass UI](https://liquidglass.onemorethink.dev/docs)（`bilalgursen/liquid-glass`，MIT 许可），并完整保留其 WebGL2 光学常量与物理弹簧参数。

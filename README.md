# Paper Explainer · 交互式论文精讲馆

基于 **WebGL2 Liquid Glass UI**（真实液态玻璃光学折射与弹簧物理交互界面）打造的跨学科论文交互精讲仓库。每篇论文配备中文 / English 双语导读、KaTeX 公式推导、可调参数的实时物理求解器与可验证的原文数据表。

在线访问：**https://felixjiashengfu.github.io/paper-explainer/**

---

## 已收录论文 · Included Papers

| 领域 Field | 论文 Paper | 作者与来源 Authors & Source | 交互亮点 Interactive Features | 入口 Entry |
| --- | --- | --- | --- | --- |
| 统计力学 / 大气物理化学<br>Stat. Mech. & Aerosol Nucleation | **基于团簇热化学与精确 Becker-Döring 动力学的二元成核解析理论**<br>*Binary Nucleation from Cluster Thermochemistry with Exact Becker-Döring Kinetics* | Haide Wu, Roope Halonen (Nanjing University)<br>ChemRxiv 2026 (`CC-BY 4.0`)<br>[DOI: 10.26434/chemrxiv.15013333/v1](https://doi.org/10.26434/chemrxiv.15013333/v1) | 6 步串联–并联电阻网 + Y-Δ 化简实时求解；内嵌 Table S1（25 个 $\text{H}_2\text{SO}_4$–$\text{NH}_3$ 团簇 × 5 个温度）；非谐修正 vs 谐振 vs Dunne 拟合对比；速率控制度 $\chi$ 与含损失成核定理 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explainer/#/paper/binary-nucleation-circuit) |

---

## 本地开发与校验 · Local Development & Verification

```bash
npm install
npm test       # Vitest 单元测试（核对 Table S1、Eqs. 1–17、Fig. 1 & Fig. 5 数值）
npm run build  # TypeScript 类型检查 + Vite 生产构建
npm run dev    # 本地热更新开发预览
```

---

## 目录结构 · Repository Structure

```text
paper-explainer/
├── .github/workflows/deploy.yml   # 自动测试、构建并部署 GitHub Pages
├── src/
│   ├── components/
│   │   ├── liquid-glass/          # WebGL2 Liquid Glass UI（原样引入，未改动内部渲染器）
│   │   ├── AtmosphericBackdrop.tsx# 为玻璃折射提供真实 DOM 梯度与等压线层次
│   │   ├── CollectionHub.tsx      # 论文合集索引首页
│   │   ├── MathFormula.tsx        # KaTeX 公式排版组件
│   │   └── TopGlassNav.tsx        # 顶部玻璃导航栏（中英切换 / 深浅色切换）
│   ├── data/papers.ts             # 收录论文注册表
│   └── papers/
│       └── binary-nucleation-circuit/
│           ├── data/thermochemistry.ts  # 原文 Table S1 (25 团簇×5 温度) 与 Table S2
│           ├── engine/nucleationSolver.ts # 精确 6 步电阻网、星-三角变换、χ 与斜率计算
│           ├── engine/nucleationSolver.test.ts
│           └── components/        # 7 个交互精讲模块
└── README.md
```

---

## 致谢与许可 · Attribution & Licenses

- 收录论文 *Binary Nucleation from Cluster Thermochemistry with Exact Becker-Döring Kinetics* 遵循原作者的 **CC-BY 4.0** 许可（Haide Wu & Roope Halonen, 2026）。
- 本站界面采用 [Liquid Glass UI](https://liquidglass.onemorethink.dev/docs)（`bilalgursen/liquid-glass`，MIT 许可），并完整保留其 WebGL2 光学常量与物理弹簧参数。

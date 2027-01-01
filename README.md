<div align="center">

# Paper Explainer · 科学文献交互式精讲馆

**将高密度学术论文重构为可验证、可推演、双语对照的 WebGL2 液态玻璃交互研究工作台**  
*Bilingual Interactive Scientific Paper Workbenches with WebGL2 Liquid Glass Refraction, KaTeX & Live Verification Engines*

<p>
  <a href="https://felixjiashengfu.github.io/paper-explain/">
    <img src="https://img.shields.io/badge/Live%20Site-felixjiashengfu.github.io-1d4ed8?style=for-the-badge&logo=githubpages&logoColor=white" alt="Live Site" />
  </a>
  <a href="https://github.com/FelixJiashengFu/paper-explain/actions/workflows/deploy.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/FelixJiashengFu/paper-explain/deploy.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white&label=Pages%20Deploy" alt="Deploy Status" />
  </a>
  <img src="https://img.shields.io/badge/Papers%20Included-70-0f766e?style=for-the-badge&logo=bookstack&logoColor=white" alt="70 Papers Included" />
  <a href="https://felixjiashengfu.github.io/paper-explain/#/collections"><img src="https://img.shields.io/badge/Collections-2-115e59?style=for-the-badge" alt="2 Collections" /></a>
</p>

<p align="center"><a href="https://github.com/FelixJiashengFu/paper-explain#start-of-content" title="打开仓库后，点击右上角的 Star"><img src=".github/star-zh.svg" width="182" height="36" alt="在 GitHub 点星 · paper-explain"></a></p>

<p>
  <img src="https://img.shields.io/badge/React-19-087ea4?style=flat-square&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178c6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-7-646cff?style=flat-square&logo=vite&logoColor=white" alt="Vite 7" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-v4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/WebGL2-Liquid%20Glass-0f172a?style=flat-square" alt="WebGL2 Liquid Glass" />
  <img src="https://img.shields.io/badge/Vitest-601%20Tests-6e9f18?style=flat-square&logo=vitest&logoColor=white" alt="Vitest" />
</p>

<p>
  <a href="https://felixjiashengfu.github.io/paper-explain/">在线体验 Live Demo</a> ·
  <a href="https://felixjiashengfu.github.io/paper-explain/#/collections">专题合集 Collections</a> ·
  <a href="#2026-年-12-月选读--december-reading-guide">12 月选读</a> ·
  <a href="#界面与交互实验台实拍--ui--workbench-showcase">界面实拍</a> ·
  <a href="#已收录论文--included-papers">已收录论文</a> ·
  <a href="#插件化自动发现架构--pluginized-architecture">插件化架构</a> ·
  <a href="#三步新增一篇论文--add-a-paper-in-3-steps">新增论文</a> ·
  <a href="#本地开发与校验--local-development--verification">本地开发</a> ·
  <a href="#致谢与许可--attribution--licenses">致谢与许可</a>
</p>

<br />

<a href="https://felixjiashengfu.github.io/paper-explain/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/hub-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/hub-light.png" />
    <img src="./docs/assets/hub-light.png" alt="Paper Explainer Collection Hub with WebGL2 Liquid Glass UI" width="100%" />
  </picture>
</a>

<sub>上方预览随系统深/浅色自动切换 · 点击直达 <a href="https://felixjiashengfu.github.io/paper-explain/">felixjiashengfu.github.io/paper-explain</a></sub>

</div>

---

## [专题合集 · Collections](https://felixjiashengfu.github.io/paper-explain/#/collections)

**[AI 与量子力学十年脉络合集（2017–2026 · 六篇核心精讲）](https://felixjiashengfu.github.io/paper-explain/#/paper/ai-quantum-mechanics)** 串起 NQS、AGPs 超流体、QiankunNet、FNQS、MagNet 分数量子霍尔晶化与 Meta-design 量子实验元设计六篇论文，每篇均可独立进入浏览器端实时模拟与核验台，并支持一次复制全部 6 条 BibTeX。

[01 NQS 2017](https://felixjiashengfu.github.io/paper-explain/#/paper/nqs-rbm-2017) · [02 Superfluid 2024](https://felixjiashengfu.github.io/paper-explain/#/paper/neural-superfluid-2024) · [03 QiankunNet 2025](https://felixjiashengfu.github.io/paper-explain/#/paper/qiankunnet-2025) · [04 FNQS 2025](https://felixjiashengfu.github.io/paper-explain/#/paper/fnqs-foundation-2025) · [05 MagNet 2026](https://felixjiashengfu.github.io/paper-explain/#/paper/fqhl-magnet-2026) · [06 Meta-design 2026](https://felixjiashengfu.github.io/paper-explain/#/paper/metadesign-quantum-experiments)

**[Skala 合集 · 从原子化能到自洽计算](https://felixjiashengfu.github.io/paper-explain/#/paper/skala)** 把四篇论文放在同一页，支持中英文切换、逐章分享与一次复制四条 BibTeX。首页和专题页都能检索章节标题、作者和 arXiv 编号。

[01 Accelerated DFT](https://felixjiashengfu.github.io/paper-explain/#/paper/skala?chapter=acceleration) · [02 MSR-ACC/TAE25](https://felixjiashengfu.github.io/paper-explain/#/paper/skala?chapter=tae25) · [03 Skala-1.1](https://felixjiashengfu.github.io/paper-explain/#/paper/skala?chapter=functional) · [04 PySCF](https://felixjiashengfu.github.io/paper-explain/#/paper/skala?chapter=pyscf)

The collections connect standalone interactive walkthroughs covering 70 distinct papers across quantum mechanics, quantum chemistry, AI, materials science, and physics.

---

## 2026 年 12 月选读 · December reading guide

本期新增 **38 篇**，其中 25 篇于 12 月发表或首发。另收录 10–11 月的毫米波量子比特读出、ATLAS 瞬子搜索和年度全球碳收支研究，以及 12 篇材料学突破精讲（2 篇 12 月、3 篇 11 月、5 篇 10 月及其他月份，含 2025 年发表、12 月重新报道的细菌纤维素研究）。点击题目即可操作实验，原文、引用和计算范围见各篇精讲。

| 方向 | 直接进入实验 |
| --- | --- |
| 有机合成 · Organic synthesis | [环胺氧化与手性](https://felixjiashengfu.github.io/paper-explain/#/paper/chiral-lactam-oxidation) · [烷基噻蒽鎓盐](https://felixjiashengfu.github.io/paper-explain/#/paper/alkyl-thianthrenium-coupling) |
| 材料学突破 · Materials breakthroughs | [透明致密化木材](https://felixjiashengfu.github.io/paper-explain/#/paper/transparent-densified-wood) · [细菌纤维素](https://felixjiashengfu.github.io/paper-explain/#/paper/bacterial-cellulose-supermaterial) · [电介质电容器](https://felixjiashengfu.github.io/paper-explain/#/paper/dielectric-capacitor-decoupling) · [NbP 纳米带](https://felixjiashengfu.github.io/paper-explain/#/paper/nbp-semimetal-nanoribbons) · [Bi₂S₃ 伪直接半导体](https://felixjiashengfu.github.io/paper-explain/#/paper/bismuth-sulfide-pseudo-direct) · [有机长余辉](https://felixjiashengfu.github.io/paper-explain/#/paper/organic-long-persistent-luminescence) · [MnTe 交替磁振子](https://felixjiashengfu.github.io/paper-explain/#/paper/mnte-chiral-altermagnon) · [EuSi p 波磁性](https://felixjiashengfu.github.io/paper-explain/#/paper/eusi-p-wave-magnetism) · [BiFeO₃ 超薄多铁](https://felixjiashengfu.github.io/paper-explain/#/paper/bifeo3-altermagnetic-textures) · [PFAS 钯膜](https://felixjiashengfu.github.io/paper-explain/#/paper/pfas-reactive-hydrogen-membrane) · [石墨烯红外捕获](https://felixjiashengfu.github.io/paper-explain/#/paper/graphene-magnetophotoelectric) · [钼室温再结晶](https://felixjiashengfu.github.io/paper-explain/#/paper/molybdenum-pop-in-recrystallization) |
| 电子与光子纠缠 · Electron–photon entanglement | [位置与动量](https://felixjiashengfu.github.io/paper-explain/#/paper/electron-photon-ghost-imaging) · [路径与偏振](https://felixjiashengfu.github.io/paper-explain/#/paper/electron-photon-path-polarization) |
| 化学与能源 · Chemistry & energy | [NMRPeak 核磁解谱](https://felixjiashengfu.github.io/paper-explain/#/paper/nmrpeak-elucidation) · [可极化原子势](https://felixjiashengfu.github.io/paper-explain/#/paper/polarizable-multipoles) · [阿秒光谱](https://felixjiashengfu.github.io/paper-explain/#/paper/attosecond-liquid-hhg) · [车载叠层光伏](https://felixjiashengfu.github.io/paper-explain/#/paper/tandem-vehicle-pv) |
| 人工智能 · AI & audio | [Freehand 智能体](https://felixjiashengfu.github.io/paper-explain/#/paper/freehand-agent-harness) · [Recurloop](https://felixjiashengfu.github.io/paper-explain/#/paper/recurloop-transformer) · [360°-JEPA](https://felixjiashengfu.github.io/paper-explain/#/paper/360-jepa) · [DeFormer 音乐分轨](https://felixjiashengfu.github.io/paper-explain/#/paper/deformer-music-separation) · [PPVQ 码本训练](https://felixjiashengfu.github.io/paper-explain/#/paper/pull-push-vq) |
| 物理与天文 · Physics & astronomy | [GWTC-6.0 引力波](https://felixjiashengfu.github.io/paper-explain/#/paper/gwtc6-gravitational-waves) · [ATLAS 瞬子搜索](https://felixjiashengfu.github.io/paper-explain/#/paper/atlas-instanton-search) · [量子比特读出](https://felixjiashengfu.github.io/paper-explain/#/paper/millimeter-qubit-readout) · [近室温超导](https://felixjiashengfu.github.io/paper-explain/#/paper/lasch-near-room-superconductivity) · [把地球当系外行星](https://felixjiashengfu.github.io/paper-explain/#/paper/earth-as-exoplanet) |
| 蛋白质与成像 · Proteins & imaging | [IDPFold2 构象系综](https://felixjiashengfu.github.io/paper-explain/#/paper/idpfold2-conformational-ensembles) · [近红外染料](https://felixjiashengfu.github.io/paper-explain/#/paper/nir-multiple-resonance-dyes) |
| 地球与经济 · Earth & economics | [全球碳收支](https://felixjiashengfu.github.io/paper-explain/#/paper/global-carbon-budget-2026) · [南极冰架](https://felixjiashengfu.github.io/paper-explain/#/paper/antarctic-cavity-tipping) · [碳返现抽奖](https://felixjiashengfu.github.io/paper-explain/#/paper/carbon-rebate-lottery) |
| 人类与社会 · Human sciences | [大脑导航](https://felixjiashengfu.github.io/paper-explain/#/paper/navigation-cortex) · [临床试验代表性](https://felixjiashengfu.github.io/paper-explain/#/paper/trial-participation-gap) · [冰期西欧人群](https://felixjiashengfu.github.io/paper-explain/#/paper/glacial-europe-timeline) |

**选题依据**　[360°-JEPA](https://huggingface.co/papers/2612.22573) 和 [Recurloop](https://huggingface.co/papers/2612.03907) 曾列 Hugging Face 日榜第 1，[Freehand](https://huggingface.co/papers/2612.02442) 曾列第 2。[阿秒光谱](https://www.nature.com/articles/s41586-026-11387-6)与[车载光伏](https://www.nature.com/articles/s41586-026-11296-8)在 12 月 19 日的期刊页面上均超过 2 万次访问。物理方向可对照 [LIGO 合作组解读](https://ligo.org/science-summaries/O4c_catalog_omnibus/)、[CERN 报道](https://home.cern/atlas-sees-possible-hint-of-instantons)和 [APS Physics 专题](https://physics.aps.org/articles/v19/s140)。

*These selections combine recent work with public signals of interest. Community votes, journal visits and editorial coverage measure different kinds of attention. Eight entries are preprints. Each lab identifies which results it recalculates and where it uses illustrative inputs.*

---

## 核心设计亮点 · Core Design Highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>1. WebGL2 Liquid Glass 光学交互界面</h3>
      <p>完整引入 <code>bilalgursen/liquid-glass</code>（36 个原样文件），搭配精密 SVG 建筑光学网格背景，实现真实 DOM 折射、透镜滑块、弹簧阻尼物理动效与中英文 / 深浅双主题无缝切换。</p>
    </td>
    <td width="50%" valign="top">
      <h3>2. 浏览器端实时核验引擎与 Vitest 单测</h3>
      <p>每篇论文不只是静态笔记，而是将原文核心算法与公式写进纯 TypeScript 求解器（三值 Lean 4 内核、60 Å 搜索框检测、6 步成核电阻网），并用 Vitest 直接对标原文数值与定理断言。</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>3. 严格实证对齐与 KaTeX 全公式推演</h3>
      <p>关键数据标注原始论文、图表或补充材料。公式使用 KaTeX 排版，交互图解区分原文结果、公开数据复算和教学示例。</p>
    </td>
    <td width="50%" valign="top">
      <h3>4. 零侵入插件化自动发现与按篇懒加载</h3>
      <p>新增论文只需建立 <code>src/papers/&lt;slug&gt;/index.ts</code>，即可由 Vite <code>import.meta.glob</code> 自动收录进目录、聚合学科分类并拆分为独立异步 chunk，无需修改共享路由或主页代码。</p>
    </td>
  </tr>
</table>

---

## 界面与交互实验台实拍 · UI & Workbench Showcase

### 双主题合集首页 · Light & Dark Mode Comparison

<table>
  <tr>
    <td width="50%" align="center">
      <a href="https://felixjiashengfu.github.io/paper-explain/">
        <img src="./docs/assets/hub-light.png" alt="Collection Hub Light Theme" width="100%" />
      </a>
      <br />
      <sub><strong>浅色光学工作台 (Light Theme)</strong> · 建筑坐标网格 + 高对比透明折射玻璃</sub>
    </td>
    <td width="50%" align="center">
      <a href="https://felixjiashengfu.github.io/paper-explain/">
        <img src="./docs/assets/hub-dark.png" alt="Collection Hub Dark Theme" width="100%" />
      </a>
      <br />
      <sub><strong>深色光学工作台 (Dark Theme)</strong> · 夜间模式自适应色调与高光边缘折射</sub>
    </td>
  </tr>
</table>

### 已收录论文实时交互实验室 · Interactive Paper Workbenches

<table>
  <tr>
    <td width="58%" valign="middle">
      <a href="https://felixjiashengfu.github.io/paper-explain/#/paper/medlean-safety-world-model">
        <img src="./docs/assets/medlean-logic-lab.png" alt="MedLean 3-Valued Lean 4 Kernel Workbench" width="100%" />
      </a>
    </td>
    <td width="42%" valign="top">
      <h3>MedLean · 形式化医疗验证三值内核实验室</h3>
      <p><em>Formal Verification &amp; Medical AI · arXiv:2612.06157v1</em></p>
      <ul>
        <li>实时推演三值逻辑 <code>(⊤, ⊥, unk)</code> 与 Eq. (4) 一票否决安全门控</li>
        <li>一键切换 Appendix B.1 (<code>MLB-010</code>)、B.2 (<code>MLB-001</code>) 与 B.3 (<code>MLB-004</code>) 案例</li>
        <li>对比二值默认漏洞（<code>unk ↦ ⊥</code> 导致 362 条盲放）与 ~1 ms 闭环修订</li>
      </ul>
      <p><a href="https://felixjiashengfu.github.io/paper-explain/#/paper/medlean-safety-world-model"><strong>→ 打开 MedLean 交互精讲页</strong></a></p>
    </td>
  </tr>
  <tr>
    <td width="58%" valign="middle">
      <a href="https://felixjiashengfu.github.io/paper-explain/#/paper/rax-dt-docking">
        <img src="./docs/assets/rax-dt-box-lab.png" alt="RaX-DT 60 Angstrom Silent Box-Placement Defect Lab" width="100%" />
      </a>
    </td>
    <td width="42%" valign="top">
      <h3>RaX-DT · 60 Å 静默框偏移缺陷实验室</h3>
      <p><em>Molecular Docking &amp; QA · ChemRxiv 2026</em></p>
      <ul>
        <li>实时拖动对接框三维坐标 <code>(x, y, z)</code> 与半径 <code>R</code>，在 X–Y 投影上观察质心偏移</li>
        <li>重现 GNINA 返回 <code>0.00 kcal/mol</code> 却显示“任务成功”的静默缺陷（Fig. 3）</li>
        <li>联动开关“受体几何居中修复”，对比 231 共晶验证漏斗与 Fisher 精确检验</li>
      </ul>
      <p><a href="https://felixjiashengfu.github.io/paper-explain/#/paper/rax-dt-docking"><strong>→ 打开 RaX-DT 交互精讲页</strong></a></p>
    </td>
  </tr>
  <tr>
    <td width="58%" valign="middle">
      <a href="https://felixjiashengfu.github.io/paper-explain/#/paper/binary-nucleation-circuit">
        <img src="./docs/assets/binary-nucleation-lab.png" alt="Binary Nucleation Resistor Circuit & Table S1 Live Simulator" width="100%" />
      </a>
    </td>
    <td width="42%" valign="top">
      <h3>Binary Nucleation · 精确电阻网与 CLOUD 实时模拟器</h3>
      <p><em>Stat. Mech. &amp; Aerosol Nucleation · ChemRxiv 2026</em></p>
      <ul>
        <li>内嵌原文 Table S1（25 个硫酸–氨团簇 × 5 温度），即时计算串联–并联等效阻力</li>
        <li>调节温度 <code>T</code>、单体浓度与壁面清扫损失 <code>s₀</code>，观察 160 量级动态曲线与势垒变化</li>
        <li>同步可视化非谐自由能修正、速率控制度 <code>χ</code> 与动力学成核定理偏移</li>
      </ul>
      <p><a href="https://felixjiashengfu.github.io/paper-explain/#/paper/binary-nucleation-circuit"><strong>→ 打开 Binary Nucleation 交互精讲页</strong></a></p>
    </td>
  </tr>
  <tr>
    <td width="58%" valign="middle">
      <a href="https://felixjiashengfu.github.io/paper-explain/#/paper/genice3-ice-generator">
        <img src="./docs/assets/genice3-polarization-lab.png" alt="GenIce3 4x4 Square-Ice Torus Polarization Lab" width="100%" />
      </a>
    </td>
    <td width="42%" valign="top">
      <h3>GenIce3 · 4×4 环面方冰极化实验室</h3>
      <p><em>Molecular Simulation &amp; Comp. Chem. · ChemRxiv 2026</em></p>
      <ul>
        <li>实时分解同向环（homodromic cycles）、计算极化指标 <code>(nₓ, n_y)</code>，点击单键制造类水合氢 / 氢氧根失衡</li>
        <li>阶段 1 随机重定向 vs 阶段 2 贪心翻环，复现原文 3456 分子晶胞 6251 次试验命中 <code>(0,0,72)</code></li>
        <li>响应式依赖 DAG、缺陷供体–受体账本、笼分析欧拉计数与逐字复现原文命令的 CLI 构建器</li>
      </ul>
      <p><a href="https://felixjiashengfu.github.io/paper-explain/#/paper/genice3-ice-generator"><strong>→ 打开 GenIce3 交互精讲页</strong></a></p>
    </td>
  </tr>
  <tr>
    <td width="58%" valign="middle">
      <a href="https://felixjiashengfu.github.io/paper-explain/#/paper/dm21-fractional-electron-functional">
        <strong>DM21 · 分数电子约束密度泛函交互精讲</strong>
      </a>
      <p><em>Quantum Chemistry &amp; Machine Learning · Science 374(6573), 1385–1389 (2021)</em></p>
    </td>
    <td width="42%" valign="top">
      <h3>DM21 · 分数电子曲线与约束消融实验室</h3>
      <p><em>Quantum Chemistry &amp; ML · Science 374 (2021)</em></p>
      <ul>
        <li>FC 凸性 / FS 凹性滑杆 + 两站点带电二聚体模型，实时推导离域阈值 <code>κ &gt; |ΔIP|/2</code></li>
        <li>H₂⁺（虚假结合）与 H₂（FS 渐近线 + DM21 鼓包）解离曲线可拖，附 DNA 碱基对 / 压缩 H₂₄ / 双环丁烷实体系</li>
        <li>11 特征 → MLP → 3 增强因子管线与 398,595 参数计数；Eq. (S6) SCF 正则化与 2×2 轨道旋转对照；Fig. 4B / Table S4 / S6 全表标注原文不一致</li>
      </ul>
      <p><a href="https://felixjiashengfu.github.io/paper-explain/#/paper/dm21-fractional-electron-functional"><strong>→ 打开 DM21 交互精讲页</strong></a></p>
    </td>
  </tr>
  <tr>
    <td width="58%" valign="middle">
      <a href="https://felixjiashengfu.github.io/paper-explain/#/paper/fractional-spins-static-correlation">
        <img src="./docs/assets/fractional-spins-lab.png" alt="Fractional Spins and Static Correlation Error interactive walkthrough" width="100%" />
      </a>
    </td>
    <td width="42%" valign="top">
      <h3>Cohen–Mori-Sánchez–Yang · 分数自旋与静态相关误差实验室</h3>
      <p><em>Electronic Structure &amp; Quantum Chemistry Theory · J. Chem. Phys. 129, 121104 (2008)</em></p>
      <ul>
        <li>分数自旋态构造器：拖动 <code>γ/(2S)</code> 观察 2S 个简并 HOMO 的分数占据与净自旋 <code>⟨S_z⟩ = 2γ</code>（Eq. 2、4、6）</li>
        <li>H₂ 解离 / C₂–N₂–Cr₂ 多重键 / B 原子空间简并三个数字化曲线实验室（Fig. 1–3）与 SCE 仪表盘（Eq. 8）</li>
        <li>Appendix A 变分原理实验室（Eq. A3–A6）、Fig. 4 十一个泛函误差排序与 12 条正文数值核验表</li>
      </ul>
      <p><a href="https://felixjiashengfu.github.io/paper-explain/#/paper/fractional-spins-static-correlation"><strong>→ 打开分数自旋交互精讲页</strong></a></p>
    </td>
  </tr>
</table>

---

## 已收录论文 · Included Papers

| 领域 Field | 论文 Paper | 作者与来源 Authors & Source | 交互亮点 Interactive Features | 入口 Entry |
| --- | --- | --- | --- | --- |
| 金属材料与力学<br>Metals & Mechanical Behaviour | **室温“戳一下”就让钼再结晶：纳米压痕 pop-in 能局部改造金属吗？**<br>*Mechanically driven grain refinement in Mo by nanoindentation pop-ins: A case of transient instability* | Feitao Li et al.<br>PNAS 123, e2612140123<br>2026-10-27<br>[10.1073/pnas.2612140123](https://doi.org/10.1073/pnas.2612140123) | 拖动载荷与针尖半径，算 Hertz 接触压力。切换激活能 Q 看 300 K 与 1273 K 的热激活加速倍数，按 Hall–Petch 对照 1 µm / 100 nm / 20 nm 晶粒强度。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/molybdenum-pop-in-recrystallization) |
| 二维材料与光电器件<br>2D Materials & Optoelectronics | **用电压“护栏”分开电子和空穴：石墨烯能否捕获硅错过的红外光？**<br>*Magnetophotoelectric effect in graphene via tailored potential landscapes* | Joris Josiek et al.<br>Physical Review Applied 26, 024061<br>2026-08-21<br>[10.1103/k1y8-vr4y](https://doi.org/10.1103/k1y8-vr4y) | 调光子能量与磁场，算回旋半径、轨道直径与周期。改变带隙，看硅截止波长与 5778 K 黑体在带隙以下的功率占比。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/graphene-magnetophotoelectric) |
| 环境催化与水处理<br>Environmental Catalysis & Water Treatment | **钯膜上的活性氢，如何拆开 PFAS 的 C–F 键？**<br>*Catalytic reactive-hydrogen membranes for rapid capture and hydrodefluorination of six PFAS of regulatory concern* | Min Long et al.<br>PNAS 123, e2613985123<br>2026-10-19<br>[10.1073/pnas.2613985123](https://doi.org/10.1073/pnas.2613985123) | 切换键型比较断键所需波长。拖动脱氟率算每分子 PFOA 释放的氟与 H₂ 化学计量，用一级动力学把 58 天 >90% 去除换算成速率与半衰期。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/pfas-reactive-hydrogen-membrane) |
| 发光与光电子材料<br>Luminescent & Optoelectronic Materials | **不用稀土的有机长余辉：亮度和时长由什么决定？**<br>*Designing charge carrier and exciton dynamics for efficient organic long-persistent luminescence* | Rengo Yoshioka, Liliia Moshniaha & Ryota Kabe<br>Nature Communications 17, 12204<br>2026-12-17<br>[10.1038/s41467-026-80034-5](https://doi.org/10.1038/s41467-026-80034-5) | 拖动陷阱深度跨越多个数量级看脱陷寿命。调初始亮度与衰减时间常数读出余辉时长，改变 ΔE_ST 观察 RISC 速率与三步量子产率。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/organic-long-persistent-luminescence) |
| 磁性与自旋电子<br>Magnetism & Spintronics | **几 Å 厚的 BiFeO₃：怎样消除“死层”并长出交替磁性？**<br>*Altermagnetic signatures and topological textures in ultrathin multiferroic BiFeO3* | Geo Fratian et al.<br>Nature Materials<br>2026-10-28<br>[10.1038/s41563-026-02786-1](https://doi.org/10.1038/s41563-026-02786-1) | 切换普通与工程化叠层，看极化随厚度怎样存活。调衬底晶格常数算压应变，按单元面积与厚度估算每比特翻转能量。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/bifeo3-altermagnetic-textures) |
| 磁性与自旋电子<br>Magnetism & Spintronics | **简单金属 EuSi 里，为什么电子动量相反、自旋也相反？**<br>*Evidence for p-wave magnetism in electronic band structure of metallic EuSi* | Erjian Cheng et al.<br>Nature 659, 947–954<br>2026-11-18<br>[10.1038/s41586-026-11295-9](https://doi.org/10.1038/s41586-026-11295-9) | 在 p 波、d 波与无极化间切换，看 P(k) 是否反号。拖动螺旋匝数与初相位验证净磁化归零，滑动温度对照 33–62 K 与华氏度。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/eusi-p-wave-magnetism) |
| 磁性与自旋电子<br>Magnetism & Spintronics | **铁磁、反铁磁之外，MnTe 里的“第三种磁性”怎样被 X 射线看见？**<br>*Chiral altermagnon in MnTe* | Daniel Jost et al.<br>Science 394, 541–543<br>2026-10-29<br>[10.1126/science.adv3196](https://doi.org/10.1126/science.adv3196) | 切换铁磁/反铁磁/交替磁，看劈裂随动量方向变化。调手性不对称与误差算所需点数，对照 2024 与 2025 两次测量。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/mnte-chiral-altermagnon) |
| 光伏材料与能源转换<br>Photovoltaics & Energy Conversion | **伪直接半导体 Bi₂S₃：强吸光与慢复合能兼得吗？**<br>*Delayed electron–hole recombination in a pseudo-direct semiconductor* | Marcello Righetto et al.<br>Nature 659, 76–82<br>2026-10-28<br>[10.1038/s41586-026-11223-x](https://doi.org/10.1038/s41586-026-11223-x) | 调能量差、温度与寿命比，看储库占比与有效寿命。把有效寿命对温度作图观察降温变慢，拖动损失降幅把 75% 换算成速率比与寿命倍数。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/bismuth-sulfide-pseudo-direct) |
| 电介质储能材料<br>Dielectric Energy Storage | **181.3 J/cm³、91.2% 效率：层状电介质怎样把极化与击穿“解耦”？**<br>*Texture engineering of layered dielectrics via mixed stackings for high-efficiency capacitive energy storage* | Chengzhuan Gong et al.<br>Nature Energy<br>2026-12-02<br>[10.1038/s41560-026-02165-9](https://doi.org/10.1038/s41560-026-02165-9) | 拖动效率 η 看 FOM 曲线并复算 2060。调 εᵣ 反算 181.3 J/cm³ 所需击穿场强，用 RC 模型看放电释放分数。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/dielectric-capacitor-decoupling) |
| 生物基与结构材料<br>Bio-based & Structural Materials | **转起来培养：细菌长出的纤维素为何更结实、更散热？**<br>*Flow-induced 2D nanomaterials intercalated aligned bacterial cellulose* | M. A. S. R. Saadi et al.<br>Nature Communications 16, 5825<br>2025-07-01（2026-12-17 重新报道）<br>[10.1038/s41467-025-60242-1](https://doi.org/10.1038/s41467-025-60242-1) | 拖动取向效率 η 看强度从随机取向走到 436 MPa。改变 ⟨cos²θ⟩ 看 Hermans 因子，调导热倍数看热点温升降为 1/3。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/bacterial-cellulose-supermaterial) |
| 生物基与结构材料<br>Bio-based & Structural Materials | **不压也能致密：木材怎样靠化学变透明、变强？**<br>*Chemical Insights Into Wood Self-Densification for the Design of High-Performance Transparent Materials* | Lukas Marcos Celada et al.<br>Advanced Functional Materials e79780<br>2026-11-27<br>[10.1002/adfm.79780](https://doi.org/10.1002/adfm.79780) | 拖动琥珀酰化度看质量增益。调密度与强度对照铝/尼龙/聚丙烯比强度，改变厚度看透光率指数衰减。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/transparent-densified-wood) |
| 纳米电子与芯片互连<br>Nanoelectronics & Interconnects | **比铜更细却更导电：NbP 纳米带能否改写芯片互连？**<br>*Unconventional resistivity reduction in NbP semimetal nanoribbons* | Haotian Su et al.<br>Nature 659, 979–986<br>2026-11-25<br>[10.1038/s41586-026-11288-8](https://doi.org/10.1038/s41586-026-11288-8) | 拖动宽度滑块对照铜与 NbP 的归一电阻率曲线。调边缘电导比 r 看 6 / 20 / 100 nm 纳米带的边缘导电占比。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/nbp-semimetal-nanoribbons) |
| 超导与高压物理<br>Superconductivity & High Pressure | **接近 270 K 的超导转变，证据走到了哪一步？**<br>*Evidence for superconductivity onset close to 270 K in pressurized ternary La–Sc–H* | Feng Du et al.<br>Nature 660, 1031–1037<br>2026-12-16<br>[10.1038/s41586-026-11367-w](https://doi.org/10.1038/s41586-026-11367-w) | 改变平均点数，检验零电阻的统计误差。对比 GL 与 WHH 上临界场，按比例画出 0.12 T 周期对应的磁通环。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/lasch-near-room-superconductivity) |
| 天体物理<br>Astrophysics | **如果地球是一颗系外行星，我们能看出它有海洋吗？**<br>*Spectral observations of Earth as a habitable exoplanet analogue* | A. A. Simon et al.<br>Nature 660, 1007–1011<br>2026-12-16<br>[10.1038/s41586-026-11395-6](https://doi.org/10.1038/s41586-026-11395-6) | 调节相位角，比较 Lambert 与 Henyey–Greenstein 曲线。计算海面反光穿过大气的比例，检查地球何时超出光谱仪视场。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/earth-as-exoplanet) |
| 化学生物学与荧光成像<br>Chemical Biology & Fluorescence | **近红外染料为什么总是偏暗？把氧原子换个位置就亮了 94 倍**<br>*A multiple-resonance-effect-inspired strategy to enhance the brightness of near-infrared fluorophores* | Xinqi Zhou et al.<br>Nature Chemistry<br>2026-12-22<br>[10.1038/s41557-026-02289-1](https://doi.org/10.1038/s41557-026-02289-1) | 切换邻位与对位异构体，复算亮度。用能隙定律演示波长与非辐射衰减的关系，推导量子产率提升的上限。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/nir-multiple-resonance-dyes) |
| 结构生物学与蛋白质建模<br>Structural Biology & Protein Modelling | **一条序列，一千种构象：怎样检验预测的蛋白质系综？**<br>*Conformational ensemble prediction for multidomain proteins and complexes* | Junjie Zhu, Sören von Bülow, Hongyi Liu, Kresten Lindorff-Larsen & Hai-Feng Chen<br>Nature<br>2026-12-16<br>[10.1038/s41586-026-11440-4](https://doi.org/10.1038/s41586-026-11440-4) | 改变保留的专家数，用回转半径给虚构系综重新加权。为五项命中率补上 95% 区间，计算稀有状态被采到的概率。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/idpfold2-conformational-ensembles) |
| 计算机视觉与几何<br>Computer Vision & Geometry | **去掉两项辅助损失后，怎样让码本里的每个码都学到东西？**<br>*Pull-Push Vector Quantization: Learning Every Code without Auxiliary Losses* | Joowon Kim, Jung Hyun Lee, Joonsuk Park, Eunho Yang & Jeonghoon Kim<br>arXiv:2612.21769v2 · Preprint<br>2026-12-15 · 预印本<br>[10.48550/arXiv.2612.21769](https://arxiv.org/abs/2612.21769v2) | 拖动特征与重建目标，用式 (11) 重算五个码的拉近与推远。对照有无引导时的 gFID 降幅。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/pull-push-vq) |
| 高分子信息学与聚合物建模<br>Polymer Informatics & ML | **Uni-Macro2：紧凑而精准的跨尺度高分子深度学习框架**<br>*Uni-Macro2: Compact and Accurate Cross-Scale Polymer Deep Learning* | Jintao Wu, Yiran Shan, Rui Zhang* (South China Univ. of Technology)<br>ChemRxiv Preprint · v3 · CC-BY 4.0<br>2026-12-21<br>[10.26434/chemrxiv.15009049/v3](https://doi.org/10.26434/chemrxiv.15009049/v3) | Stage-2 五种链拓扑 BFS 最短路径 $D_{ij}$ 与全局/两跳注意力实验台；4A:4B 八聚体 70→38→36 组合与 Fig. 2b 十二条路径（185 meV 三步差）+ IPEA-xTB 线性校准；Lorentz–Lorenz/Neumann/Einstein/向列序物理求解器；Fig. 4 算力帕累托（0.28 M 参数、13.3–14.8× 提速）与 BCDB/PolyOmics 简单链边界核查。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/uni-macro2-polymer-learning) |
| 量子信息 · 专题合集<br>Quantum information · Collection | **AI 与量子力学十年脉络合集（2017–2026）**<br>*Six-paper interactive guide to neural wavefunctions, phase discovery & meta-design* | Carleo & Troyer · Lou et al. · Shang et al. · Rende et al. · Abouelkomsan & Fu · Arlt et al.<br>Science / PRX / NComm / PRXI / NMI · 2017–2026 | 串联 6 篇独立浏览器端实验台、四层物理学标尺、交叉审稿纠偏与一次复制 6 条 BibTeX。 | [进入六篇合集](https://felixjiashengfu.github.io/paper-explain/#/paper/ai-quantum-mechanics) |
| 量子信息<br>Quantum information | **让语言模型写代码“元设计”整族量子实验**<br>*Meta-designing quantum experiments with language models* | Sören Arlt, Haonan Duan, Felix Li, Sang Michael Xie, Yuhuai Wu & Mario Krenn<br>Nature Machine Intelligence 8, 148–157<br>2026-02-19<br>[10.1038/s42256-025-01153-0](https://doi.org/10.1038/s42256-025-01153-0) | 实时 PyTheus 完美匹配模拟核验 Spin-½ / MG / GHZ（含 Fig. 1 笔误切换）与 Dyck 1 外推失效（10/14），以及 Fig. 5 电路/图态模拟与 51-token 分词器。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/metadesign-quantum-experiments) |
| 量子信息<br>Quantum information | **第一性原理 AI 发现分数量子霍尔液体的晶化转变（MagNet）**<br>*First-Principles AI finds crystallization of fractional quantum Hall liquids* | Ahmed Abouelkomsan & Liang Fu<br>PRX Intelligence · arXiv:2602.03927v2<br>2026-08-24<br>[10.1103/9qlr-jp6x](https://doi.org/10.1103/9qlr-jp6x) | LL 混合 κ↔r_s 换算与 ν=1/3 晶化窗口对比、环面磁平移相位与拓扑绕数核验、Appendix D 能量归一化表。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/fqhl-magnet-2026) |
| 量子信息<br>Quantum information | **QiankunNet：自回归 Transformer 在 Fock 空间求解多电子方程**<br>*Solving the many-electron Schrödinger equation with a transformer-based framework* | Honghui Shang, Chu Guo, Yangjun Wu, Zhenyu Li & Jinlong Yang<br>Nature Communications 16, 8464<br>2025-09-29<br>[10.1038/s41467-025-63219-2](https://doi.org/10.1038/s41467-025-63219-2) | 四叉树 MCTS 电子数守恒剪枝实验台、N₂/cc-pVDZ (1.402×10¹²) 与 C₂H₄O / 芬顿反应基准核验。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/qiankunnet-2025) |
| 量子信息<br>Quantum information | **基础神经量子态 FNQS：一套参数统一求解多哈密顿量**<br>*Foundation neural-networks quantum states as a unified Ansatz for multiple hamiltonians* | Riccardo Rende, Luciano Loris Viteritti, Federico Becca, Antonello Scardicchio, Alessandro Laio & Giuseppe Carleo<br>Nature Communications 16, 7213<br>2025-08-05<br>[10.1038/s41467-025-62098-x](https://doi.org/10.1038/s41467-025-62098-x) | 精确 Jordan–Wigner 1D TFIM 保真度磁化率坍缩 (h_c=1.00, ν=1.00)、P(γ) 加权 SR 方差与 OOD 误差曲线。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/fnqs-foundation-2025) |
| 量子信息<br>Quantum information | **神经网络超流体波函数：用 AGPs 行列式突破配对瓶颈**<br>*Neural Wave Functions for Superfluids* | Wan Tong Lou, Halvard Sutterud, Gino Cassella, W. M. C. Foulkes, Johannes Knolle, David Pfau & James S. Spencer<br>Physical Review X 14, 021030<br>2024-06-11<br>[10.1103/PhysRevX.14.021030](https://doi.org/10.1103/PhysRevX.14.021030) | Cauchy–Binet 行列式等价实时验证、Pöschl–Teller 幺正势探索、Table IV 配对能隙与 Table I 凝聚分数核验。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/neural-superfluid-2024) |
| 量子信息<br>Quantum information | **开创神经网络量子态：用 RBM 求解量子多体问题**<br>*Solving the Quantum Many-Body Problem with Artificial Neural Networks* | Giuseppe Carleo & Matthias Troyer<br>Science 355, 602–606<br>2017-02-10<br>[10.1126/science.aag2302](https://doi.org/10.1126/science.aag2302) | 实时 1D TFI 精确对角化 + 平移不变 RBM-SR 训练器（对比 GD）与自学习滤波器可视化。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/nqs-rbm-2017) |
| 量子化学 · 专题合集<br>Quantum chemistry · Collection | **Skala 合集 · 从原子化能到自洽计算**<br>*From atomization energies to self-consistency* | [Ju et al.](https://arxiv.org/abs/2406.11185v1) · [Ehlert et al.](https://arxiv.org/abs/2506.14492v5) · [Luise et al.](https://arxiv.org/abs/2506.14665v6) · [Sun et al.](https://arxiv.org/abs/2603.14155v2)<br>arXiv · 2024–2026 | 比较泛素与水簇计时，重算 W4-17 分组误差，探索非局域网格通信，逐项对照 GMTKN55 的 55 个子集。 | [进入四篇合集](https://felixjiashengfu.github.io/paper-explain/#/paper/skala) |
| 有机合成<br>Organic synthesis | **氧化环的一侧，为什么另一端会出现手性？**<br>*Scalable enantioselective oxidation of aliphatic N-heterocycles via catalytic hydride abstraction* | Nguyen Le et al.<br>Nature Chemistry<br>2026-12-16<br>[10.1038/s41557-026-02296-2](https://doi.org/10.1038/s41557-026-02296-2) | 切换哌啶的氧化位置，用氘标记复算同位素效应，比较四个过渡态对选择性的贡献。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/chiral-lactam-oxidation) |
| 有机合成<br>Organic synthesis | **烷基噻蒽鎓盐如何把拥挤的小环接到氧、氮和碳上？**<br>*Access to alkylthianthrenium salts for challenging O-, N- and C-alkylation* | Yuanhao Xie, Yazhinimuthu C M & Tobias Ritter<br>Nature Chemistry<br>2026-12-16<br>[10.1038/s41557-026-02323-2](https://doi.org/10.1038/s41557-026-02323-2) | 对照六组核磁产率检验亲电性分界，按 C–C、C–N、C–O 键查看 13 个偶联实例。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/alkyl-thianthrenium-coupling) |
| 量子信息<br>Quantum information | **电子没穿过光栅，为什么能拍到它？从鬼成像看电子与光子的纠缠**<br>*Experimental demonstration of electron–photon entanglement* | Alexander Preimesberger et al.<br>Nature Physics<br>2026-12-09<br>[10.1038/s41567-026-03506-x](https://doi.org/10.1038/s41567-026-03506-x) | 对比图 4 的六张源数据热图，调节位置差与波矢和的宽度，检验可分态界限。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/electron-photon-ghost-imaging) |
| 量子信息<br>Quantum information | **电子走哪条路？用光子偏振和干涉条纹验证纠缠**<br>*Observation of quantum entanglement between free electrons and photons* | Jan-Wilke Henke et al.<br>Nature Physics<br>2026-12-09<br>[10.1038/s41567-026-03508-9](https://doi.org/10.1038/s41567-026-03508-9) | 切换图 3 实测条纹，复算图 4 的部分转置本征值，混入白噪声比较两种判据。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/electron-photon-path-polarization) |
| 分子模拟与计算化学<br>Molecular Simulation & Computational Chemistry | **让机器学习原子势感知远处的电场**<br>*Polarizable atomic multipoles for learning long-range electrostatics* | Yoonjae Park et al.<br>Nature Communications · Article in Press (2026)<br>2026-12-19<br>[10.1038/s41467-026-79891-x](https://doi.org/10.1038/s41467-026-79891-x) | 改变电场与极化率，求诱导偶极的能量最低点。在 128 个力误差均值中比较多极矩阶数和响应项。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/polarizable-multipoles) |
| 音乐与音频处理<br>Music & Audio Processing | **DeFormer 如何从一首歌里分出 12 组乐器？**<br>*DeFormer: Latent-Based Music Source Separation Beyond Four Stems* | Or Tal, Yossi Adi<br>arXiv:2612.27220v1 [cs.SD] · Preprint<br>2026-12-16 · 预印本<br>[10.48550/arXiv.2612.27220](https://arxiv.org/abs/2612.27220v1) | 试听两种合成音，改变串音与目标保留量，观察残差。对照两个测试集，逐轨重算平均分。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/deformer-music-separation) |
| 天体物理<br>Astrophysics | **GWTC-6.0 如何从 1,423 个触发中选出 100 个引力波候选？**<br>*GWTC-6.0: Observations Up to the End of the Fourth LIGO-Virgo-KAGRA Observing Run* | LIGO Scientific Collaboration, Virgo Collaboration & KAGRA Collaboration<br>GWTC-6.0 · arXiv:2612.23563v1<br>2026-12-15 · 预印本<br>[10.48550/arXiv.2612.23563](https://doi.org/10.48550/arXiv.2612.23563) | 重筛表 2、3 的全部 101 行。对比四套搜索与仪器噪声否决。区分候选数量和样本纯度。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/gwtc6-gravitational-waves) |
| 认知神经科学<br>Cognitive neuroscience | **在虚拟城市开出租，大脑怎样把路况变成路线？**<br>*A cortical functional network mediating naturalistic navigation in humans* | Tianjiao Zhang, Emily X. Meschke, Jack L. Gallant<br>Nature Neuroscience<br>2026-12-15<br>[10.1038/s41593-026-02528-1](https://doi.org/10.1038/s41593-026-02528-1) | 拆开 28,134 个特征，检查九类输入。改变解释方差，观察具体性指数。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/navigation-cortex) |
| 计算机视觉与几何<br>Computer Vision & Geometry | **360°-JEPA 如何让旋转后的全景图认出同一条光线？**<br>*360°-JEPA: Latent Prediction Is All You Need* | Yao Zhang et al.<br>arXiv:2612.22573v2 [cs.CV] · Preprint<br>2026-12-14 · 预印本<br>[10.48550/arXiv.2612.22573](https://arxiv.org/abs/2612.22573v2) | 转动球面上的纬线，观察展开图接缝、极区与面积变化。拆分目标形式和坐标对齐对语义分割、深度估计的影响。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/360-jepa) |
| 气候与冰冻圈<br>Climate & cryosphere | **南极冰架下的海水变暖后，降温能让它恢复吗？**<br>*Limiting global warming can avoid tipping points for Antarctica’s two largest ice shelves* | Kaitlin A. Naughten et al.<br>Nature Climate Change<br>2026-12-11<br>[10.1038/s41558-026-02809-4](https://doi.org/10.1038/s41558-026-02809-4) | 比较两座冰架的升温与降温路径。从盐度偏差复算图 5 的阈值范围。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/antarctic-cavity-tipping) |
| 行为经济学<br>Behavioral economics | **把碳返现改成抽奖，少花的钱换来了什么？**<br>*Supporting carbon pricing markets with probabilistic cash rebates* | Marco A. Palma, Andreas C. Drichoutis<br>Nature Climate Change<br>2026-12-11<br>[10.1038/s41558-026-02811-w](https://doi.org/10.1038/s41558-026-02811-w) | 复算 8,444 次选择的开支与碳抵消。区分统计差异和非劣效界值。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/carbon-rebate-lottery) |
| 光谱学与结构解析<br>Spectroscopy & Structure Elucidation | **NMRPeak 如何用未归属的核磁峰筛选分子结构**<br>*NMRPeak: a cross-modal learning system for molecular structure elucidation* | Fanjie Xu et al.<br>Nature Communications · Article in Press (2026)<br>2026-12-10<br>[10.1038/s41467-026-79806-w](https://doi.org/10.1038/s41467-026-79806-w) | 拖动碳峰，检查两轮匹配如何处理额外峰和错误峰。对照 NMRexp 和 Test500 的首位结构命中率。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/nmrpeak-elucidation) |
| 光谱学与结构解析<br>Spectroscopy & Structure Elucidation | **盐水中的第 17 次谐波为何变暗？用干涉测量电子再碰撞**<br>*Attosecond interferometry of electron recollision in solutions* | Angana Mondal et al.<br>Nature (2026)<br>2026-12-09<br>[10.1038/s41586-026-11387-6](https://doi.org/10.1038/s41586-026-11387-6) | 改变溶质与溶剂的摩尔比，寻找干涉谷底。把相位斜率换算成阿秒，与纯液体实验对照。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/attosecond-liquid-hhg) |
| 光伏材料与能源转换<br>Photovoltaics & Energy Conversion | **车顶能多跑几公里？从钙钛矿叠层电池到整车发电**<br>*Perovskite/silicon tandem solar modules for automotive photovoltaics* | Zhoucheng Xu et al.<br>Nature 660, 729–738 (2026)<br>2026-12-09<br>[10.1038/s41586-026-11296-8](https://doi.org/10.1038/s41586-026-11296-8) | 从受光面积和认证效率反算组件峰值功率。切换实测、模拟与车型能耗，计算等效续航。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/tandem-vehicle-pv) |
| 考古与古人类学<br>Archaeology | **冰期西欧的人群何时相遇？从六个古基因组读时间线**<br>*The dynamic genomic prehistory of glacial western Europe* | Emily M. Breslin et al.<br>Nature<br>2026-12-02<br>[10.1038/s41586-026-11193-0](https://doi.org/10.1038/s41586-026-11193-0) | 核对补充表 1 的六个测年区间。用表 9 的八个地点重算两次混合时间。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/glacial-europe-timeline) |
| 大语言模型架构<br>Language Model Architectures | **Recurloop 如何在层间和词元间重复利用同一套权重？**<br>*Recurloop Transformer: Superposition Across Depth and Tokens* | Wenjun Feng et al.<br>arXiv:2612.03907v1 [cs.CL] · Preprint<br>2026-12-02 · 预印本<br>[10.48550/arXiv.2612.03907](https://arxiv.org/abs/2612.03907v1) | 沿对角线追踪前一词元的反馈，区分预填充和逐词元计算。给定 KV 缓存和首词延迟上限，在五种解码方式中选择。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/recurloop-transformer) |
| 全球健康<br>Global health | **临床试验招募的人，代表疾病负担最重的地方吗？**<br>*Global inequalities in clinical trial participation* | Wen Lou, Adrian A. Diaz-Faes, Jiangen He, Zhihao Liu, Vincent Larivière<br>Nature<br>2026-12-02<br>[10.1038/s41586-026-11334-5](https://doi.org/10.1038/s41586-026-11334-5) | 用孕产妇和新生儿疾病计算参与负担比。复算两组基尼系数降幅。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/trial-participation-gap) |
| 智能体与自动化 ML 系统<br>Agentic ML & AutoML Systems | **Freehand 让智能体自己管理上下文，哪些模型从中受益？**<br>*Freehand: The Bitter Lesson Comes to Agent Harnesses* | Zezi Zeng et al.<br>arXiv:2612.02442v2 [cs.AI] · Preprint<br>2026-12-01 · 预印本<br>[10.48550/arXiv.2612.02442](https://arxiv.org/abs/2612.02442v2) | 切换模型或单项基准，核算得分、账单和运行时间。比较按任务数与按配置等权的结果，再看其他档位的反例。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/freehand-agent-harness) |
| 粒子物理<br>Particle physics | **ATLAS 寻找 QCD 瞬子，3.5σ 的超额意味着什么？**<br>*Search for the low-mass isotropic signature of QCD instantons in pp collisions at √s = 13 TeV using the ATLAS detector* | ATLAS Collaboration<br>CERN-EP-2026-284 · arXiv:2611.22092<br>2026-11-17 · 预印本<br>[10.48550/arXiv.2611.22092](https://doi.org/10.48550/arXiv.2611.22092) | 从控制区推算背景。测算残余相关造成的假超额。对照两种闭合修正与可见截面。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/atlas-instanton-search) |
| 气候与冰冻圈<br>Climate & cryosphere | **全球碳收支 2026 · 化石排放预计下降，总排放为何仍可能增加？**<br>*Global Carbon Budget 2026* | Pierre Friedlingstein et al.<br>Earth System Science Data Discussions<br>2026-11-10 · 预印本<br>[10.5194/essd-2026-895](https://doi.org/10.5194/essd-2026-895) | 核算表 7 中的五项碳通量。对比独立估计与残差反推。用补充表 S7 回看预测修订。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/global-carbon-budget-2026) |
| 量子信息<br>Quantum information | **毫米波读出超导量子比特，99.2% 保真度能告诉我们什么？**<br>*Millimeter Wave Readout of a Superconducting Qubit* | Akash V. Dixit et al.<br>Physical Review Letters 137, 180803<br>2026-10-30<br>[10.1103/c84y-ggqs](https://doi.org/10.1103/c84y-ggqs) | 比较图 4 的三档光子数。用贝叶斯公式反推读数可信度。复算腔内光子衰减时间。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/millimeter-qubit-readout) |
| 可信材料 AI 与自主实验室<br>Trustworthy Materials AI & SDLs | **从自主实验室到 Z 分数：构建面向材料发现的可信人工智能（GIFTERS）**<br>*Building trustworthy AI for materials discovery from autonomous laboratories to Z-scores* | Benhour Amirian*, Ashley S. Dale*, Sergei Kalinin, Jason Hattrick-Simpers (Univ. of Toronto · UTK)<br>Nature Computational Science (Perspective, 2026)<br>[DOI: 10.1038/s43588-026-01077-8](https://doi.org/10.1038/s43588-026-01077-8) | GIFTERS 七维交互雷达与文献原型评分（中位数 5/7、ref. 147 R²=0.998 仅 1/7）；UQ 校准/锐度/离散度/紧密度与 Fig. 1 八面板总览；Kailkhura Fig. 5c/d 全 5 性质少数类误差对比；63 篇文献 Mann–Whitney U=523 复算 + 2×2 Fisher OR 沙盒（F OR=0.06, R OR=4.5）与公平漏斗（32→2/63）；实时 Taylor 稳定性图与 SI 核查台账 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/gifters-trustworthy-materials-ai) |
| 智能体与自动化 ML 系统<br>Agentic ML & AutoML Systems | **Model Specializer：让领域专家通过对话安全微调大模型的智能体系统**<br>*Model Specializer: An Agentic System to Democratize LLM Fine-Tuning* | Chufan Gao, Timo Kohlberger, …, Daniel Golden, Peggy Bui (Google)<br>arXiv 2026 (`cs.AI`)<br>[arXiv:2612.25603v2](https://arxiv.org/abs/2612.25603v2) | 四智能体与 8 阶段状态门控 + 动态工具解锁器；Researcher 小样本路由与方差声明触发；6 维非补偿评判与 MPQ-1/MPQ-2 规则沙盒；150 次对抗用户 Auditor 消融（14.7%→5.3%，25 次硬否决）；Table 2–5 全表与 18 配置超参扫描森林图 + 核查台账 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/model-specializer-agentic-finetuning) |
| 材料逆向设计与生成 AI<br>Materials Inverse Design & Generative AI | **EGMOF：以混合扩散–Transformer 架构实现高效 MOF 逆向设计**<br>*EGMOF: Efficient Generation of Metal-Organic Frameworks Using a Hybrid Diffusion-Transformer Architecture* | Seunghee Han, Yeonghun Kang, Taeun Bae, …, Alan Aspuru-Guzik, Jihan Kim (KAIST · UofT · Vector Inst.)<br>arXiv 2025 (`cond-mat.mtrl-sci`)<br>[arXiv:2511.03122v3](https://arxiv.org/abs/2511.03122v3) | 模块化 Prop2Desc + Desc2MOF 流水线与 183→184 维 / 1,885 词表精确核验 + 实时 L_CE/L_combo 与 SELFIES [Lr] 校验；DDPM 调度与 Fig. 7c–e (30 g/L) 去噪轨迹回放；Fig. 3 (1k–18k) 缩放与 Fig. 4a 29 数据集筛选图；Beam=5 加权 WMSE 引导解码重排器与正文/图注差异台账 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/egmof-hybrid-diffusion-transformer) |
| 电子结构与第一性原理方法<br>Electronic Structure & First-Principles Theory | **正则化 CASPT2 如何处理入侵态**<br>*Regularized CASPT2: an Intruder-State-Free Approach* | Stefano Battaglia, Lina Fransén, Ignacio Fdez. Galván, Roland Lindh<br>J. Chem. Theory Comput. 18, 4814–4825 (2022)<br>[DOI: 10.1021/acs.jctc.2c00368](https://doi.org/10.1021/acs.jctc.2c00368) | 复现图 1–3 的分母函数，对比实位移、虚位移、σ¹ 和 σ²。用单通道模型计算参考权重和二阶能量，再核对表 1、2 的 24 组 RMSD 与最大绝对偏差。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/regularized-caspt2) |
| 电子结构与量子化学理论<br>Electronic Structure & Quantum Chemistry Theory | **分数电荷与分数自旋如何决定氢原子的能隙**<br>*Discontinuous Nature of the Exchange-Correlation Functional in Strongly Correlated Systems* | Paula Mori-Sánchez, Aron J. Cohen, Weitao Yang<br>Phys. Rev. Lett. 102, 066403 (2009)<br>[DOI: 10.1103/PhysRevLett.102.066403](https://doi.org/10.1103/PhysRevLett.102.066403) | 在氢原子双平面上改变电荷和自旋，观察整数处斜率跳变。按表 I 复算十组导数能隙，比较等自旋混合态的 0、0.576 与 0.472 Eₕ。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/flat-plane-dft) |
| 电子结构与量子化学理论<br>Electronic Structure & Quantum Chemistry Theory | **离域误差为什么近似是分数占据数的二次函数**<br>*Delocalization Errors in Density Functional Theory Are Essentially Quadratic in Fractional Occupation Number* | Diptarka Hait, Martin Head-Gordon<br>J. Phys. Chem. Lett. 9, 6280–6288 (2018)<br>[DOI: 10.1021/acs.jpclett.8b02417](https://doi.org/10.1021/acs.jpclett.8b02417) | 基于作者补充表格中的 6,384 个采样点，重算 47 个泛函及 HF 的斜率、截距和 R²，比较半电子近似与六种多烯的尺寸效应。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/quadratic-delocalization) |
| 电子结构与量子化学理论<br>Electronic Structure & Quantum Chemistry Theory | **能量曲线越直，带隙就越准吗？DFT 中的局域与离域误差**<br>*Localization and Delocalization Errors in Density Functional Theory and Implications for Band-Gap Prediction* | Paula Mori-Sánchez, Aron J. Cohen, Weitao Yang<br>Phys. Rev. Lett. 100, 146401 (2008)<br>[DOI: 10.1103/PhysRevLett.100.146401](https://doi.org/10.1103/PhysRevLett.100.146401) | 从式 (9)–(10) 推导独立片段模型。切换凸、凹和线性能量，检验平移对称性对能隙的影响，对照图 3、4 的氢链结果。 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/band-gap-localization) |
| 电子结构与第一性原理方法<br>Electronic Structure & First-Principles Theory | **用 Schur 补化解多组态微扰理论（CASPT2）的磁盘 I/O 瓶颈**<br>*A Schur Complement Eases the Disk Bottleneck of Multiconfigurational Perturbation Theory* | Per Åke Malmqvist, Roland Lindh (Lund Univ. · Uppsala Univ.)<br>ChemRxiv 2026 (`CC-BY 4.0` · OpenMolcas `0547cadeec`)<br>[DOI: 10.26434/chemrxiv.15014200/v1](https://doi.org/10.26434/chemrxiv.15014200/v1) | 激发类拓扑与 $n_i^2 n_s^2$ 标度台（复现 Table 1 二茂铁 `68.8%` / FeP `82.7%`）；在线无矩阵 Schur-PCG 实验室（验证全能级移动、SPD 保持、残差精确零化、Eq. 6 变分能量与梯度 $\boldsymbol{\lambda}$ 响应）；`HDIRect` / `HDMAx` / `HDCHunks` 帕累托权衡；Table 1–3 与 §4.4 桌面机械硬盘（115 MB/s）实测（FeP 读/写 `477/200 → 102/52 GB`，耗时 `37.8 → 8.9 min`） | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/schur-caspt2-io) |
| 量子化学与机器学习泛函<br>Quantum Chemistry & Deep XC Functionals | **MSR-ACC/TAE25：面向广域化学空间的耦合簇原子化能基石数据集**<br>*Accurate Chemistry Collection: Coupled cluster atomization energies for broad chemical space* | Sebastian Ehlert, Jan Hermann, Thijs Vogels, …, Paola Gori-Giorgi, Amir Karton (MSR AI4Science · Univ. of New England)<br>arXiv 2026 (`Data CDLA-Permissive-2.0`)<br>[arXiv:2506.14492v5](https://arxiv.org/abs/2506.14492) | W1-F12 分幂两点 CBS 外推与分量分解实验室（HF α=5、CCSD-F12b α=3.67、(T) α=3.22 + ΔCV）；`%TAE[(T)] ≤ 6%` 四门控筛选与共价半径/0-based QCSchema 图枚举检验；73,040 体系与 W4-17/GDB-9/VQM24 对比及 Fig. 6 误差分布与 Fig. 5b 图注勘误 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/msr-acc-tae25) |
| 量子化学与机器学习泛函<br>Quantum Chemistry & Deep XC Functionals | **EG-XC：基于等变图神经网络的非局域交换关联密度泛函**<br>*Learning Equivariant Non-Local Electron Density Functionals* | Nicholas Gao*, Eike Eberhard*, Stephan Günnemann (Technical Univ. of Munich)<br>ICLR 2025<br>[arXiv:2410.07972v3](https://arxiv.org/abs/2410.07972) | 核中心软分块与正弦–多项式径向滤波 $\mathrm{SO}(3)$ 等变校验（Z-Y-Z 旋转精度 $<10^{-11}$）；2×2 最小基 $\mathrm{H}_2$ 可微 SCF+DIIS 求解器对比 $\partial E_{\mathrm{NL}}/\partial P \neq 0$ 与力场 $\partial E_Z/\partial P \equiv 0$；MD17、3BPA OOD（1200K 1.39 $mE_h$）、QM9 尺寸外推热力图与 Skala-1.1 架构对照 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/egxc-equivariant-nonlocal-dft) |
| 量子化学与机器学习泛函<br>Quantum Chemistry & Deep XC Functionals | **CIDER23X：面向分子与固体的物理约束非局域机器学习交换泛函**<br>*Nonlocal Machine-Learned Exchange Functional for Molecules and Solids* | Kyle Bystrom, Boris Kozinsky (Harvard SEAS · Robert Bosch RTC)<br>arXiv 2024<br>[arXiv:2303.00682v4](https://arxiv.org/abs/2303.00682) | 3D 高斯卷积非局域特征均匀坐标缩放不变性校验、S1/S2 指数与双位置核 PAW/辅助基展开实验室；GMTKN55 55 子集（`PW6B95/CIDER 2.36 kcal/mol MoM`）、255/453 固体能隙（`0.71 / 0.58 eV`）、216 原子金刚石 6.5× 加速与 512 原子 Si 缺陷能级 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/cider23x-nonlocal-ml-exchange) |
| 量子化学与机器学习泛函<br>Quantum Chemistry & Deep XC Functionals | **从精确交换关联势与能量中学习局域及半局域神经网络密度泛函**<br>*Learning local and semi-local density functionals from exact exchange-correlation potentials and energies* | Bikash Kanungo, Jeffrey Hatch, Paul M. Zimmerman, Vikram Gavini (Univ. of Michigan)<br>arXiv 2024<br>[arXiv:2409.06498v1](https://arxiv.org/abs/2409.06498) | 密度空间路径积分可积性与欧拉–拉格朗日 $v_{\mathrm{xc}}=\delta E_{\mathrm{xc}}/\delta\rho$ 导数检验、氢原子精确逆 DFT $-1/r$ 渐近势与 Eq. (7) 复合损失拆解；PW92/PBE vs NNGGA/NNGGA-UEG $\tanh(s^{1.5})$ 增强因子对比（仅 5 原子+2 分子训练即达 G2 总能 `1.9 kcal/mol`） | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/exact-vxc-neural-dft) |
| 量子化学与机器学习泛函<br>Quantum Chemistry & Deep XC Functionals | **机器能学会密度泛函吗？ML-DFT 的过去、现在与未来**<br>*Can machines learn density functionals? Past, present, and future of ML in DFT* | Ryosuke Akashi, Mihira Sogal, Kieron Burke (QST · UC Irvine)<br>arXiv 2025<br>[arXiv:2503.01709v1](https://arxiv.org/abs/2503.01709) | DC-DFT 变分误差分解实验室（$\Delta E = \Delta E_F + \Delta E_D$ 与 Table 2 RDE 信噪比）；21 格点一维软库仑 Kohn–Sham 自洽迭代演示 KS 正则化器稳定化与均匀标度/分数电子线性校验；Table 1 pcNN 3 分子迁移及构型 vs 组分泛化路线图 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/burke-ml-dft-perspective) |
| 量子化学与机器学习泛函<br>Quantum Chemistry & Deep XC Functionals | **Skala：以深度学习实现高精度与可扩展的交换关联泛函**<br>*Accurate and scalable exchange-correlation with deep learning* | Giulia Luise, Chin-Wei Huang, Thijs Vogels, Derk P. Kooi, Sebastian Ehlert, …, Jan Hermann, Rianne van den Berg, Paola Gori-Giorgi (Microsoft Research AI4Science)<br>arXiv 2026 (`Code MIT`)<br>[arXiv:2506.14665v6](https://arxiv.org/abs/2506.14665) | 非局域核实验室：Eq. (18) 16 尺度径向基、Eq. (17) $\exp(-\rho)$ 抑制、Theorem 1 实时 $\mathrm{SO}(3)$ 旋转不变性校验与 Eqs. (39)–(45) 均匀坐标缩放（涌现 $T_c^{\mathrm{GKS}} > 0$）；两阶段训练与 REL 自适应采样模拟器（Eqs. 32–36）+ 24 集 409,424 数据检索；GMTKN55 全 55 子集（Table 1，`2.80` WTMAD-2）、W4-17（`0.92`）、偶极矩（`4.43%`）、Grimme 温度计（`53.7%`）、Wiggle150 与 GPU/CPU 标度及 SCF 兜底表（Table 3–6） | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/skala-deep-xc-functional) |
| 电子结构与第一性原理方法<br>Electronic Structure & First-Principles Theory | **密度泛函理论鸟瞰：从 Hohenberg–Kohn 定理到 Kohn–Sham 方程与现代泛函**<br>*A Bird's-Eye View of Density-Functional Theory* | Klaus Capelle (IFSC–USP, Brazil)<br>Brazilian J. Phys. (2006)<br>[arXiv:cond-mat/0211443v5](https://arxiv.org/abs/cond-mat/0211443) | 交互 Fig. 1 信息还原链（格林函数 / 密度矩阵 / HK & RG）与 Footnote 6 指数墙 + Eq. (19) Kato 核尖点（STO vs GTO）；实时 1D Kohn–Sham 自洽求解器验证 Eq. (55) ≡ Eq. (73) 双计修正与 Fig. 3 六大选择；Fig. 2 带隙 $\Delta = \Delta_{\text{KS}} + \Delta_{xc}$ 实验室与 Hartree/HF/KS/Dyson 对比；Levy–Perdew 标度、Lieb–Oxford 下界、单电子 SIE（含 Eq. 90 勘误）与 Ar ($Z=18$) Table 1 单位换算 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/capelle-birds-eye-dft) |
| 量子化学与机器学习<br>Quantum Chemistry &amp; Machine Learning | **用分数电子约束推进密度泛函前沿：DM21**<br>*Pushing the frontiers of density functionals by solving the fractional electron problem* | James Kirkpatrick, Brendan McMorrow, David H. P. Turban, ..., Paula Mori-Sánchez, Demis Hassabis, Aron J. Cohen (Google DeepMind · ENS/CNRS/PSL · UAM · MPI-FKF)<br>Science 374(6573), 1385–1389 (2021) (`AAAS` · DM21 code `Apache-2.0`)<br>[DOI: 10.1126/science.abj6511](https://doi.org/10.1126/science.abj6511) | 分数电子难题实验室：凸 FC / 凹 FS 误差曲线滑杆 + 两站点带电二聚体模型推导 $\delta^* = 1/2 + \Delta IP/(4\kappa)$ 与离域阈值；键解离实验室：H₂⁺ 虚假结合与 H₂ 的 FS 渐近线、DM21 鼓包与分数占据修复，附 DNA 碱基对 / 压缩 H₂₄ / 双环丁烷三张实体系卡片；架构实验室：11 特征 → MLP → 3 增强因子管线、398,595 参数实时计数与 Eq. (S6) SCF 梯度正则化（二阶微扰 vs 2×2 精确轨道旋转）；基准与消融实验室：Fig. 4B 三大基准、Table S6 子集 12 列、FC/FS/UEG 约束开关映射四种变体、Table S4 双环丁烷、Table S3 偶极矩，逐条标注原文内部不一致 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/dm21-fractional-electron-functional) |
| 电子结构与量子化学理论<br>Electronic Structure & Quantum Chemistry Theory | **分数自旋与密度泛函理论中的静态相关误差**<br>*Fractional Spins and Static Correlation Error in Density Functional Theory* | Aron J. Cohen, Paula Mori-Sánchez, Weitao Yang (Duke University)<br>J. Chem. Phys. 129, 121104 (2008) (`© 2008 AIP Publishing` · arXiv:0805.1724v1)<br>[DOI: 10.1063/1.2987202](https://doi.org/10.1063/1.2987202) | 分数自旋态构造器（S ∈ {½,1,3/2,3}，2S 个简并 HOMO 的 ½±γ/2S 占据与 ⟨S_z⟩=2γ）；H₂ 解离与 H 原子分数自旋实验室（Fig. 1，R 与 γ 双滑杆，原子峰值 vs 解离平台 6–14% 偏差）；C₂/N₂/Cr₂ 多重键实验室（Fig. 2）；SCE 仪表盘（Eq. 8）；B 原子空间简并实验室（Fig. 3、Eq. 11，δ=2/3 球对称峰值 74.5/19.3/1.5）；Appendix A 变分原理实验室（Eq. A3–A6，自由调 C_i 验证 Tr(Γ̃Ĥ)≥E₀）；Fig. 4 十一个泛函误差排序（HF 185.7 → LDA 43.6，含 MCY3/rCAMB3LYP 反例）；12 条正文数值核验表与公式表 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/fractional-spins-static-correlation) |
| 分子模拟与计算化学<br>Molecular Simulation & Computational Chemistry | **GenIce3：面向氢无序冰与笼形水合物的重设计结构生成器**<br>*GenIce3: Redesigned generator for hydrogen-disordered ices and clathrate hydrates* | Masakazu Matsumoto, Takuma Yagasaki, Hideki Tanaka (Okayama Univ. · Osaka Univ. · ENAA)<br>ChemRxiv 2026 (`CC-BY 4.0`)<br>[DOI: 10.26434/chemrxiv.15013523/v3](https://doi.org/10.26434/chemrxiv.15013523/v3) | 4×4 环面方冰（六顶点模型）极化实验室：同向环分解、wrap 边求和、单键翻转制造失衡、阶段 1 随机重定向 vs 阶段 2 贪心翻环；响应式依赖 DAG（点击输入失效 / 读结果只补算祖先，验证 Fig. 2 的 4 节点失效集）；缺陷供体–受体账本（Σb = 0 配平与 L/D 临时约束配方）；Pauling 熵与四面体水分子小工具；笼分析欧拉计数（A12 / A16）与 CIF 氢位点判定；CLI 构建器逐字复现 §4.1 三条命令；Table 1–2 全表与复现性声明 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/genice3-ice-generator) |
| 电催化与能源材料<br>Electrocatalysis & Energy Materials | **Ni/Co 掺入同材异构 MnO₂：以晶格氧机理与 Brønsted 酸性打破线性标度**<br>*Ni and Co incorporation in Isomaterially Heterostructured MnO2 Promotes activity via lattice oxygen mechanism and Brønsted acidity by breaking linear scaling for alkaline water splitting* | Mohammad Mazhar Sadiq, Anurag Jha, Raj Ganesh S. Pala (IIT Kanpur)<br>ChemRxiv 2026 (`CC-BY-NC-ND 4.0`)<br>[DOI: 10.26434/chemrxiv.15013532/v2](https://doi.org/10.26434/chemrxiv.15013532/v2) | 火山图实验室：AEM/LOM 两套 DFT 过电位对实验 η₁₀ + 四步自由能阶梯拖动复算 $\eta=\max\Delta G-1.23$ 并定位 PDS；AOS 与缺陷化学实验室：Eq. (2) 滑杆复现 Table 4 全部 AOS、Table 2 相分数条与 $-2$ 有效电荷账本；Table 1–4 全表核验（含 Fig. 2 箭头交叉复核）、72 h 稳定性与成本指数，SI 未提供项逐条标未核验 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/ni-co-mno2-lom-oer) |
| 形式化验证与医疗 AI<br>Formal Verification & Medical AI | **MedLean：在多模态大模型时代复兴形式化医疗验证作为安全世界模型**<br>*MedLean: A Modest Step Toward Reviving Formal Medical Verification as a Safety World Model in the Era of MLLMs* | Zhihao Tang, Chao Li, Jun Zhao (Tsinghua & JD Health)<br>arXiv 2026 (`cs.AI`)<br>[arXiv:2612.06157v1](https://arxiv.org/abs/2612.06157) | 可交互三值 $(\top, \bot, \mathrm{unk})$ Lean 4 内核沙盒（Appendix B.1–B.3 与 Eq. 4 一票否决）；1,029→1,861 规则与 Z3 107,338 组合等价审计；428 例多癌种评测与 Astra 职责下降图；50 对防刷分测试 & 23 条定理目录 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/medlean-safety-world-model) |
| 计算药物设计与分子对接<br>Molecular Docking & QA | **RaX-DT：面向自动化分子对接与可复现管线验证的开源平台**<br>*RaX-DT: An Open-Source Platform for Automated Molecular Docking Workflows and Reproducible Pipeline Validation* | Amir Hosein Ghavi, Bita Barazandeh Shirvan, ..., Mehran Beiraghi Toosi<br>ChemRxiv 2026 (`CC-BY 4.0` / `MIT`)<br>[DOI: 10.26434/chemrxiv.15009171/v2](https://doi.org/10.26434/chemrxiv.15009171/v2) | 五容器 Docker Compose 架构与零信任 DB 反查；5 步准备参数模拟器；60 Å 静默框偏移实验室（Fig. 3）；231 共晶验证漏斗、Table 1/2 与 Fisher 检验 ($p = 0.0124$) | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/rax-dt-docking) |
| 统计力学 / 大气物理化学<br>Stat. Mech. & Aerosol Nucleation | **基于团簇热化学与精确 Becker-Döring 动力学的二元成核解析理论**<br>*Binary Nucleation from Cluster Thermochemistry with Exact Becker-Döring Kinetics* | Haide Wu, Roope Halonen (Nanjing University)<br>ChemRxiv 2026 (`CC-BY 4.0`)<br>[DOI: 10.26434/chemrxiv.15013333/v1](https://doi.org/10.26434/chemrxiv.15013333/v1) | 6 步串联–并联电阻网 + Y-Δ 化简实时求解；内嵌 Table S1（25 个 $\text{H}_2\text{SO}_4$–$\text{NH}_3$ 团簇 × 5 个温度）；非谐修正 vs 谐振 vs Dunne 拟合对比；速率控制度 $\chi$ 与含损失成核定理 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/binary-nucleation-circuit) |
| 聚合物生成建模与分子模拟<br>Polymer Generative Modeling | **LigninPAGE：面向原子模拟的群体感知木质素集成生成建模**<br>*LigninPAGE: Population-Aware Generative Modeling of Lignin Ensembles for Atomistic Simulations* | Anthony Val Camposano, Hampus Gummesson Svensson, Karl Löwenmark, Aleksandar Y. Mehandzhiyski, Igor Zozoulenko (Linköping University · AI4S AB · WWSC)<br>ChemRxiv 2026 (`CC-BY 4.0`)<br>[DOI: 10.26434/chemrxiv.15008225/v2](https://doi.org/10.26434/chemrxiv.15008225/v2) | 可交互群体奖励实验室：Eq. (4)–(5) 有界奖励与轻/中/重三组分子量机制实时收敛到 Table 1 目标；9 项群体描述符容差对照；Table 2 多样性（N = 100 → 100,000）与 17× 加速；六原料迁移雷达、计数 Tanimoto 小工具与 MD 体系参数 | [直接进入精讲](https://felixjiashengfu.github.io/paper-explain/#/paper/ligninpage-generative-ensembles) |

---

## 插件化自动发现架构 · Pluginized Architecture

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/architecture-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/architecture-light.svg" />
    <img src="./docs/assets/architecture-light.svg" alt="Pluginized Auto-Discovery Architecture Diagram" width="100%" />
  </picture>
</p>

- **零配置自动发现 (`src/data/papers.ts`)**：通过 Vite `import.meta.glob('../papers/*/index.ts', { eager: true })` 扫描所有论文插件，按 `addedAt ?? date` 倒序排列，并动态生成 `PAPER_CATEGORIES`。
- **按篇懒加载分包 (`src/App.tsx`)**：在模块级映射表 `LAZY_PAPER_PAGES` 中以 `React.lazy(mod.loadPage)` 拆包加载每篇精讲工作台（`MedLeanPage`、`RaxDtPage`、`BinaryNucleationPage` 及 `KaTeX` 分别输出为独立异步 chunk），避免主包膨胀与切换语言/主题时重复挂载。
- **自适应学科筛选器 (`src/components/CollectionHub.tsx`)**：当学科数量 $\le 5$ 时采用可横向滑动的 `GlassTabs` 透镜选项卡；超过 5 个领域后自动切换为紧凑型 `GlassSelect` 液态玻璃下拉菜单。
- **共享章节壳层 (`src/components/PaperWalkthroughShell.tsx`)**：统一提供桌面端粘性玻璃目录导览（`IntersectionObserver` 自动高亮当前章节）、响应式主内容栏与出处注脚。

<details>
<summary><strong>点击展开完整目录结构 · Expand Repository Structure</strong></summary>

```text
paper-explain/
├── .github/workflows/deploy.yml       # 自动 Vitest 测试、Vite 构建并部署 GitHub Pages
├── docs/assets/                       # README 实机高清截图与深/浅色自适应矢量架构图
├── src/
│   ├── components/
│   │   ├── liquid-glass/              # WebGL2 Liquid Glass UI（36 个原样文件，勿改动内部渲染器）
│   │   ├── AtmosphericBackdrop.tsx    # 建筑光学网格背景（DOM 渐变 + 内联 SVG 坐标网格）
│   │   ├── CollectionHub.tsx          # 论文合集索引首页（动态领域筛选 + 全字段检索）
│   │   ├── MathFormula.tsx            # KaTeX 0.16 公式排版组件
│   │   ├── PaperWalkthroughShell.tsx  # 论文精讲页共享侧边导览与主栏壳层
│   │   └── TopGlassNav.tsx            # 顶部玻璃导航栏（中文 / EN 切换 + 深浅色切换）
│   ├── data/
│   │   ├── paperTypes.ts              # PaperModule / PaperCatalogItem / PaperNavSection 契约类型
│   │   ├── papers.ts                  # import.meta.glob 自动发现注册表
│   │   └── papers.test.ts             # 注册表契约、双语完整性与懒加载自检测试
│   └── papers/
│       ├── model-specializer-agentic-finetuning/ # Model Specializer 门控微调智能体（Google, arXiv 2026）
│       ├── egmof-hybrid-diffusion-transformer/ # EGMOF 混合扩散–Transformer MOF 逆向设计（arXiv 2025）
│       ├── regularized-caspt2/              # 入侵态、能级位移与正则化
│       ├── flat-plane-dft/                  # 分数自旋和导数不连续
│       ├── quadratic-delocalization/        # 分数占据下的离域误差及补充数据
│       ├── band-gap-localization/           # 尺寸效应与带隙
│       ├── _shared/                         # 上述四篇共用的展示组件，无注册入口
│       ├── schur-caspt2-io/                  # Schur 补消元 CASPT2 I/O 与 HDIRect（ChemRxiv 2026）
│       ├── msr-acc-tae25/                    # MSR-ACC/TAE25 高精耦合簇原子化能数据集
│       ├── egxc-equivariant-nonlocal-dft/    # EG-XC 等变图非局域密度泛函（ICLR 2025）
│       ├── cider23x-nonlocal-ml-exchange/    # CIDER23X 分子与固体非局域机器学习交换泛函
│       ├── exact-vxc-neural-dft/             # 精确逆 DFT 交换关联势与能量联合学习
│       ├── burke-ml-dft-perspective/         # Akashi–Sogal–Burke ML-DFT 理论综述
│       ├── skala/                            # 四篇专题合集与跨文献对读
│       ├── skala-deep-xc-functional/         # Skala-1.1 深度学习非局域交换关联泛函
│       ├── capelle-birds-eye-dft/            # 密度泛函理论鸟瞰精讲（Capelle DFT）
│       ├── ligninpage-generative-ensembles/  # 群体感知木质素集成生成（LigninPAGE）
│       ├── fractional-spins-static-correlation/  # 分数自旋与静态相关误差（JCP 2008）
│       ├── genice3-ice-generator/            # 氢无序冰与笼形水合物生成器（GenIce3）
│       ├── dm21-fractional-electron-functional/ # 分数电子约束密度泛函（DM21, Science 2021）
│       ├── ni-co-mno2-lom-oer/               # Ni/Co 掺杂同材异构 MnO₂ LOM-OER
│       ├── medlean-safety-world-model/
│       ├── rax-dt-docking/
│       └── binary-nucleation-circuit/
└── README.md
```

</details>

---

## 三步新增一篇论文 · Add a Paper in 3 Steps

新增论文**无需编辑** `src/App.tsx`、`src/data/papers.ts` 或 `src/components/CollectionHub.tsx`：

1. **新建论文目录** `src/papers/<slug>/`，内含 `data/`、`engine/`（含 Vitest 单元测试）与 `components/<Name>Page.tsx`（使用 `<PaperWalkthroughShell>` 包装）。
2. **导出标准入口** `src/papers/<slug>/index.ts`（文件夹名必须与 `meta.slug` 一致）：

```ts
import type { PaperModule } from '@/data/paperTypes'

export const paperModule: PaperModule = {
  meta: {
    slug: 'my-new-paper',
    category: 'machine-learning',
    categoryLabel: { zh: '机器学习理论', en: 'Machine Learning' },
    categoryShortLabel: { zh: '机器学习', en: 'ML Theory' },
    badge: 'ICML',
    date: '2026-06-01',
    addedAt: '2026-12-15T20:50:00Z', // 用于首页最新收录倒序排列
    venue: 'ICML 2026',
    license: 'arXiv Preprint',
    doi: 'arXiv:2606.00001',
    doiUrl: 'https://arxiv.org/abs/2606.00001',
    title: { zh: '中文标题', en: 'English Title' },
    originalTitle: 'English Title',
    authors: 'Author A, Author B',
    affiliation: { zh: '研究机构', en: 'Institution' },
    summary: { zh: '核心问题与定量结论…', en: 'Problem and quantitative findings…' },
    highlights: { zh: ['交互实验台 1', '交互实验台 2'], en: ['Interactive Lab 1', 'Interactive Lab 2'] },
    metrics: [
      { value: { zh: '99.1%', en: '99.1%' }, label: { zh: '核心指标 1', en: 'Metric 1' } },
      { value: { zh: '0', en: '0' }, label: { zh: '核心指标 2', en: 'Metric 2' } },
    ],
  },
  loadPage: () => import('./components/MyNewPaperPage').then((m) => ({ default: m.MyNewPaperPage })),
}

export default paperModule
```

3. **运行测试与构建**：`npm test && npm run build` 自动校验所有双语字段、学科计数与异步页面加载；推送 `main` 即自动发布至 `#/paper/<slug>`。

---

## 新增专题合集 · Add a collection

1. 沿用单篇模块结构，每个合集只注册一次。在 `meta.chapters` 填入至少两条 [CollectionChapter](./src/data/collections.ts)，按阅读顺序排列。章节包含唯一的 `id`、双语 `label` 与 `title`、作者 `authors` 和来源 `reference`。已有单篇可用 `relatedSlug` 关联。
2. 在同一页为每篇渲染 `<section id={chapter.id} tabIndex={-1}>`。通过 `chapterHref(slug, chapter.id)` 生成可分享的 `#/paper/<slug>?chapter=<id>`，将对应回调传给 `PaperWalkthroughShell` 的 `sectionHref`。可参考 [Skala 的章节数据](./src/papers/skala/data/sources.ts) 和 [页面](./src/papers/skala/components/SkalaCollection.tsx)。
3. 首页卡片、专题目录、移动端菜单、学科筛选和检索将自动读取章节，无需为每个专题另建路由。补充双语渲染和计算测试，再运行 `npm test` 与 `npm run build`。

## DeepSeek Harness (DSH) 插件 · DSH Plugin

仓库内置零依赖适配包 [`plugins/dsh/`](./plugins/dsh/README.md)（`dsh-paper-explain`），通过 Host 静态托管与独立 `iframe` 隔离将本站接入 DSH 左侧栏主面板与右侧栏标签页（自动优先离线托管本地 `dist/`，未构建时回退到 GitHub Pages）：

```bash
dsh plugin --profile desktop add github:FelixJiashengFu/paper-explain#path:plugins/dsh
```

在仓库根目录执行 `npm run build` 即可启用本地离线模式，并在面板工具栏一键切换「本地 / 在线」；会话内支持 `/paper-explain` 查看当前数据源与构建状态。

## 本地开发与校验 · Local Development & Verification

| 命令 Command | 作用 Purpose | 验证内容 Verification Scope |
| --- | --- | --- |
| `npm install` | 安装项目依赖 | React 19, Vite 7, KaTeX, Tailwind v4, `@ui-sdk/react` |
| `npm test` | 运行 Vitest 全量单测 | 84 个测试文件共 601 个测试，覆盖 68 篇单篇精讲与 2 个专题合集的注册、检索、路由、计算及渲染 |
| `npm run build` | 类型检查与生产打包 | `tsc -b && vite build`，校验 `import.meta.glob` 类型与按篇拆包产物 |
| `npm run dev` | 启动本地热更新预览 | 开发环境实时调试与光学效果预览 |

推送至 `main` 分支后，[`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) 自动执行 `npm ci` → `npm test` → `npm run build` → `actions/deploy-pages@v4` 部署到 **https://felixjiashengfu.github.io/paper-explain/**。

---

## 致谢与许可 · Attribution & Licenses

- 各篇论文、补充数据与源码的许可分别见原始来源。RaX-DT 开源代码采用 **MIT** 许可。
- [Hait 与 Head-Gordon 的补充数据](https://doi.org/10.1021/acs.jpclett.8b02417.s001)采用 [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)。本站将水及六种多烯工作表的 A–X 列转为 JSON，横坐标由等间距网格恢复，并重新拟合。该数据沿用原许可。
- [Battaglia 等的正则化 CASPT2 论文](https://doi.org/10.1021/acs.jctc.2c00368)采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。本站重绘解析函数并转排表 1 和表 2。
- 本站液态玻璃界面组件采用 [Liquid Glass UI](https://liquidglass.onemorethink.dev/docs)（`bilalgursen/liquid-glass`，**MIT** 许可），完整保留其 WebGL2 光学常量与物理弹簧参数。

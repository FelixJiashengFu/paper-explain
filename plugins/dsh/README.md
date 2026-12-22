# dsh-paper-explain

DeepSeek Harness（DSH）适配插件：将 [Paper Explainer](https://felixjiashengfu.github.io/paper-explain/) 双语交互式科学论文精讲馆接入 DSH **左侧栏主面板**与**右侧栏标签页**（优先适配 `betterSidebar`，回退原生右侧栏）。

采用 **Host 静态托管 + Client 独立 `iframe` 隔离**架构：完全无需改动主站 React 19 / Tailwind v4 / WebGL2 液态玻璃源码，也不会与 DSH 宿主的 React 18 环境或全局主题产生冲突。

## 安装 · Install

```bash
# Desktop profile
dsh plugin --profile desktop add github:FelixJiashengFu/paper-explain#path:plugins/dsh

# Web profile（按需）
dsh plugin --profile web add github:FelixJiashengFu/paper-explain#path:plugins/dsh
```

安装完成后重启 DeepSeek Harness 即可在左侧栏看到「论文精讲」，在右侧栏可打开紧凑版「论文精讲」标签页。

## 本地离线模式与在线回退 · Offline & Remote Modes

插件按以下优先级自动选择内容源（`source: "auto"`）：

1. 若配置了 `distDir` 且存在 `<distDir>/index.html`，优先离线托管该目录；
2. 否则自动检测插件同仓 `../../dist/index.html`（适合 `link:` 开发模式）；
3. 否则自动检测 `~/paper-explain/dist/index.html`；
4. 以上均未找到时，无缝回退到 `https://felixjiashengfu.github.io/paper-explain/`。

当本地 `dist/` 可用时，面板顶部工具栏会显示 **「本地 / 在线」** 切换按钮，可随时在离线构建与 GitHub Pages 之间一键切换，并提供「首页」「合集」「刷新」「复制链接」「浏览器打开」快捷操作。

启用本机离线模式只需在仓库根目录执行：

```bash
cd ~/paper-explain && npm run build
```

重新构建后无需重启 DSH，刷新面板即可加载最新论文。

## 配置项 · Configuration

可在 DSH 插件设置或 profile 的 `cordis.patch.yml` 中按 `id: paper-explain` 覆盖：

| 字段 | 默认值 | 说明 |
| --- | --- | --- |
| `source` | `"auto"` | `"auto"`（有本地 `dist/` 则优先本地，否则回退在线）、`"local"` 或 `"remote"` |
| `remoteUrl` | `"https://felixjiashengfu.github.io/paper-explain/"` | 在线模式及分享链接使用的站点地址（仅允许 `http:` / `https:`） |
| `distDir` | `""` | 可选，显式指定已构建的 `dist/` 绝对路径 |

## 诊断命令 · Slash Command

在会话中输入 `/paper-explain` 可查看当前插件版本、生效数据源、本地 `dist/` 路径与构建时间、以及远端地址。

## 校验与测试 · Verification

```bash
cd plugins/dsh && npm test
```

## 说明 · Notes

- 本适配器代码仅在 `plugins/dsh/` 内，无第三方运行时依赖，通过 pnpm 子目录引用（`#path:plugins/dsh`）安装时不会向 DSH profile 引入 React 19 / Vite / Tailwind / Vitest。
- 收录论文与补充数据的许可各自归原来源所有；适配器代码按 MIT 发布。

# Lancer 简易车卡器

《枪骑兵》（Lancer）纯前端离线中文车卡器与机甲图鉴，双击 `index.html` 即可使用；本地预览可运行 `node tools/serve.js` 后访问 `http://localhost:8765`。

## 核心功能

- **引导式 / 自定义车卡**：覆盖 LL0–LL12 全流程，包含驾驶员、等级成长、机甲配装、异域奖励、角色卡/上桌实战速查卡与本地六角格战斗地图，支持 JSON 备份、文字/PNG 导出及 Foundry VTT 导出。
- **全书目收录与多维筛选**：内置核心规则书 v3.5、官方扩展与模组及第三方模块化扩展，提供可重复叠加的挂载点筛选、体型/属性快筛、武器表、系统库、术语库、规则 FAQ、判定速查、风味典藏、NPC 库与 NPC 构筑。
- **📖 机甲图鉴 & ✦ 扩展展示库**：只读全书目机甲总览（有图透明立绘画廊 / 纯文字规格书双形态自适应）与独立非车卡展示阅览室。

## 目录与开发检验

- `index.html` / `assets/`：网页入口、样式、脚本与图鉴立绘（生成数据在 `assets/js/`，请勿手改）。
- `source/`：规则、译文、风味文本、FAQ 快照、NPC 与 Foundry 模组源码。
- `tools/`：构建脚本与自动化检验；运行 `node tools/lint-repo.js` 做不变量速检，运行 `node tools/check-all.js` 跑全量测试。
- `docs/`：用户参考文档与工具生成的核对表，见 [文档目录](docs/README.md)。
- 详细开发约定见 [CLAUDE.md](CLAUDE.md)。

角色与地图保存在浏览器 `localStorage`；GitHub Pages 存在约 10 分钟缓存，更新后可按 `Ctrl+F5` 强制刷新。

# 项目文档

[返回项目说明](../README.md) · [开发约定](../CLAUDE.md) · [打开车卡器](../index.html)

更新日期：2026-12-09。以下路径均指正式项目，命令默认从项目根目录执行；脚本在 `assets/js/`、样式在 `assets/css/`、机甲立绘在 `assets/img/`，网页入口是根目录 `index.html`。

## 文档索引

### 规则与翻译

| 文档 | 用途与范围 |
|---|---|
| [规则与译文校准](VALIDATION.md) | 初次核验记录、后续修正、模块化正式扩展/图鉴/展示库全量回归结果、当前检查入口与功能边界 |
| [核心规则书全量对照核查](CORE-RULEBOOK-AUDIT.md) | 对照 `@massif/lancer-data 3.1.7` 与 v3.5 规范完成的核心骨架、核心奖励、天赋、装备、术语与前端渲染全量校准记录 |
| [扩展内容全量对照核查](EXPANSION-AUDIT.md) | 对照 8 部官方补充书与第三方英文原书完成的全部扩展骨架、装备、天赋、背景、苏尔丹专业牌照及前端机制校准记录 |
| [核心规则 v3.5 译名对照](TRANSLATION-V35.md) | 核心译名、PDF 依据页与覆盖层维护 |
| [术语修订](GLOSSARY-REVISION.md) | 手写术语的来源、后续释义修正及第三方正式扩展新增标签、状况与严格词表边界 |
| [扩展翻译核对（早期批次）](EXPANSION-TRANSLATION-REVIEW.md) | 早期 13 个骨架及牌照的中文转录校准记录；其中遗留待澄清项已在 `EXPANSION-AUDIT.md` 对照英文原书结案 |
| [专业牌照](PROFESSIONAL-LICENSES.md) | 专业牌照的取得方式、配置支持、苏尔丹原文校对与数据维护 |
| [规则 FAQ 翻译](FAQ-TRANSLATION.md) | 184 条快照问答的使用、来源和验证 |
| [风味文本覆盖与缺项](EQUIPMENT-LORE-AUDIT.md) | 自动生成的当前覆盖情况（489 项中文 / 42 项未匹配独立段落）及清单 |

### 界面

| 文档 | 用途与范围 |
|---|---|
| [界面与交互改进](UI-UX.md) | 按日期记录布局、查询、地图、多模式、异域奖励、模块化正式扩展（至第 27 本）、扩展展示库（3 册）、全维度筛选排序与全量机甲图鉴双形态 UI 演进 |

### Foundry VTT

| 文档 | 用途与范围 |
|---|---|
| [Foundry 内容包](FVTT-LCP.md) | 两个中文内容包（含 NPC，核心 `1.1.3` / 扩展 `1.7.0`，含全部 120 项官方与第三方异域装备）、界面中文模组 `lancer-cn`（`1.34.1`）与其战斗工具、安装与导入顺序、常见问题、模组更新记录、从车卡器导出驾驶员、NPC 与战斗地图 |
| [Foundry 核心包核对表](FVTT-LCP-CORE-AUDIT.md) | 自动生成：核心条目覆盖情况、仍为英文的文字 |
| [Foundry 扩展包核对表](FVTT-LCP-AUDIT.md) | 自动生成：覆盖的官方条目、数值差异、仍为英文的文字、自动生成的动作按钮 |
| [官方补充书未收录条目](FVTT-OFFICIAL-UNCOVERED.md) | 自动生成：Foundry 官方补充书中车卡器没有中文的条目（已降至 1 项战役核心奖励），待译文字导出到 `dist/fvtt/zh-official.todo.json` |
| [Foundry 核心同步交接单](FVTT-CORE-SYNC.md) | 核心规则书全量核查中拆分出的 Foundry VTT 并行同步清单（已完成归档） |
| [Foundry 扩展同步交接单](FVTT-EXPANSION-SYNC.md) | 扩展内容全量核查中拆分出的 Foundry VTT 并行同步清单（已完成归档） |
| [Foundry 补译回填记录](FVTT-BACKFILL.md) | Foundry 官方数据字段回填中文译文的说明记录 |

## 数据维护入口

- **模块化正式扩展数据源**（`source/expansions/`）：除 `all-expansions.js` 与 `professional-licenses.js` 外，12 部独立扩展包（星际公司、特尔克机甲、阈限空间、GMS 危机核心、姆费卡内、死环、格林父子、扎莱夫斯基、奥德翁、新狂野西部、第六之声、短环带实地指南）由各自 `tools/build-*.js` 生成 `assets/js/*-data.js`，书目页码登记于 `assets/js/frame-books.js`。
- **异域奖励、展示库与机甲图鉴**：异域奖励源位于 `source/exotics/`（`node tools/build-exotics.js` → 18 册 154 项）；非车卡展示库源位于 `source/showcase/`（`node tools/build-showcase.js` → 3 册 55 台机甲）；正式机甲 220 张去背透明 PNG 存放于 `assets/img/compendium/` 并由 `tools/extract-compendium-art.js` 同步至 `assets/js/compendium-art.js`。
- [FAQ 数据与许可](../source/faq/README.md)：英文固定版本、中文译文和独立构建方式。
- [装备风味文本](../source/lore/README.md)：中文段落、来源、页码、缺项与构建方式。
- [NPC 原书资料与结构化数据](../source/npc/README.md)：NPC 库的来源；NPC 构筑用的职业 / 模板数据如何解析、生成，已确认与待核对的原文写法。
- [Foundry 内容包数据](../source/fvtt/README.md)：官方补充书快照、id 映射与补译；`node tools/build-lcp.js` 生成内容包。
- [界面中文模组](../source/fvtt/module/README.md)：模组的功能、设置与更新记录（随模组发布的说明）。
- `node tools/build-data.js`：生成规则数据，并生成风味文本及缺项表；`node tools/build-faq.js` 单独生成 FAQ。
- 完整检查命令及环境要求见[项目说明](../README.md#开发)与[开发约定](../CLAUDE.md)。

## 阅读约定

历史记录中的日期、测试数量和核验范围保留当时含义；最新维护说明另记日期。尚待英文澄清的条目、缺失风味段落和自动车卡检查不能覆盖的规则组合仍按各文档列出的边界处理。

核对表（风味文本、Foundry 内容包）由工具生成，修改源数据后重新构建；其余文档直接维护。上游 FAQ 英文 Markdown 是原文快照，不随项目说明调整而改写。

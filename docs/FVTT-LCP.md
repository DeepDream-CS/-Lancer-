# Foundry VTT 中文内容包与模组

[文档目录](README.md) · [项目说明](../README.md)

适用于 Foundry VTT v13 + `LANCER` 系统 v3.1.3（不修改系统本体）。

## 安装与导入

1. **安装界面中文模组 `lancer-cn`**：在 Foundry 附加模组中粘贴清单链接 `https://deepdream-cs.github.io/-Lancer-/dist/fvtt/lancer-cn/module.json`，启用模组并在语言设置选择中文（`cn`）。模组功能与更新记录见 [lancer-cn 说明](../source/fvtt/module/README.md)。
2. **导入中文内容包（GM）**：在世界设置打开 LANCER 内容包管理器，于官方英文数据之后依次导入 `dist/fvtt/lancer-cn-core.lcp`（核心规则书）与 `dist/fvtt/lancer-cn-expansions.lcp`（扩展、异域与 NPC），按 ID 覆盖为中文。

## 从车卡器导入

- **角色**：车卡器「⑤ 角色卡」点「导出到 Foundry」生成 COMP/CON JSON，在 Foundry 驾驶员表点「文件导入」。
- **NPC**：「NPC 构筑」点「导出到 Foundry」；在 Foundry 新建 NPC 角色后右键「导入数据」。
- **战斗地图**：「⑥ 战斗地图」点「导出到 Foundry」；在 Foundry 场景侧栏顶部的「导入车卡器地图」一键新建场景或铺入当前场景。

## 维护命令

- `node tools/build-lcp.js` / `node tools/test-lcp.js`：构建并校验两个 LCP 内容包及核对表（变更数据后须同步提高 `PACKS` 版本号）。
- `node tools/build-fvtt-module.js` / `node tools/test-fvtt-module.js`：构建并校验 `lancer-cn` 模组（改动后须提高 `source/fvtt/module/module.json` 版本号，且须由用户在实际 Foundry 中确认）。
- `node tools/fvtt-locate.js <中文名|英文名|LID|符号>`：实时定位某天赋/武器/系统/骨架/主题在 `lancer-cn.mjs` 全生命周期的精确行号与测试区间（支持父子装备联动、正则前缀匹配及 `--all` / `--full` / `--json` / `--stats` / `--sync-map`）。
- `node tools/lint-fvtt.js`（可选 `--audit`）：静态校验 `lancer-cn.mjs` 的 LID 合法性、Socket 白名单闭环、按钮与下拉框（`talent-sel`）事件分发配对、`combatState` 与 `talentConfig` 读写对称性及 `source/fvtt/module/symbol-map.json` 覆盖率与防跨包误归属（已接入 `tools/lint-repo.js`）。

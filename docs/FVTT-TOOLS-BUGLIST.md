# FVTT 定位与检查工具 Buglist

[工具使用指南](FVTT-DEBUG-TOOLS.md) · [文档目录](README.md) · [开发说明](../CLAUDE.md)

本清单专门记录 `tools/fvtt-locate.js`、`tools/lint-fvtt.js`、`tools/fvtt-meta.js` 与 `source/fvtt/module/symbol-map.json` 在实际使用中暴露出的问题与优化建议。

---

## 给其他对话 Agent 的登记说明

1. **何时登记**：使用上述工具排查或校验 FVTT 模组时，若遇到以下任一情况，请直接在本页下方 **「待修复（Open）」** 追加一条记录：
   - **定位盲区**：搜某个中文名 / 子动作 / 英文名 / LID / 符号时搜不到、排序不对或漏掉关键切面（含正则匹配或测试区间漏命）。
   - **误归属**：`--sync-map` 自动挖掘把符号归错实体或主题、出现跨包串门或噪音函数混入。
   - **Linter 误报 / 漏报**：`lint-fvtt.js` 误拦合法代码，或某类常见接线错漏检。
   - **体验优化**：输出格式、参数或新增静态校验建议。
2. **分工原则**：发现工具问题后**只需登记，不必中断当前正在修的 FVTT 业务任务去改工具**；后续由专门维护工具的对话按本清单逐条清理。若为阻塞当前验证而顺手热修，请同样追加一条记录并标为 `Fixed` 注明改动。
3. **格式要求**：编号按当前最大号顺延（如 `#005`），只追加不删除历史条目；修复完成后由维护者移入「已修复（Fixed）」并补充修复说明。

### 登记模板（复制粘贴到「待修复（Open）」末尾）

```markdown
### #NNN [定位盲区 | 误归属 | Linter误报 | Linter漏报 | 体验优化] 简短标题

- **状态**：`Open`
- **发现时间**：YYYY-MM-DD
- **涉及文件**：`tools/fvtt-locate.js` / `tools/lint-fvtt.js` / `tools/fvtt-meta.js` / `source/fvtt/module/symbol-map.json`
- **复现命令**：`node tools/fvtt-locate.js ...`
- **实际现象**：...
- **期望行为**：...
- **补充线索 / 建议改法**（可选）：...
```

---

## 待修复（Open）

（暂无待修复项）

---

## 已修复（Fixed）

### #005 [定位盲区] `fvtt-meta.js` 未展开 `books-npcs.json` / `ext-npcs.json` 的 `books[]` 层级且漏读 `en_name`

- **状态**：`Fixed`
- **发现时间**：2026-12-31
- **涉及文件**：`tools/fvtt-meta.js`、`tools/fvtt-locate.js`
- **复现命令**：`node tools/fvtt-locate.js 神行客`、`node tools/fvtt-locate.js npcf_x_ss_2_5`、`node tools/fvtt-locate.js 暴风雨`、`node tools/fvtt-locate.js Eclipse`
- **实际现象**：`loadCatalog()` 未展开 `j.books[]` 且漏读 `en_name`，导致扩展 NPC 职业/模板/特性全部漏载（目录条目停在 `3874`），搜 `神行客`、`npcf_x_ss_2_5` 落回纯文本搜索，搜 `暴风雨` 被 `万寿菊 / Tagetes` 劫持。
- **修复结果**：在 `tools/fvtt-meta.js` 展开 `j.books[]` 中的 `classes`/`templates`（52+38 职业、10+18 模板及全部 `base`/`optional` 特性，目录条目增至 `5136`，`symbol-map` 维持 `985/985` 零未归属）；同时分离中英字段（不再以中文污染 `en`）、展示真实书目名（如 `壁花不容`/`塞壬之歌`）、建立 NPC 职业/模板 ↔ 特性的双向父子关联，并在 `tools/fvtt-locate.js` 支持搜 NPC 职业/模板时自动汇总源码中命中的子特性行，扩展 `LID_RE` 覆盖 `gmsccc_npc*` / `liminal_npcf_*` / `liminalspace_npc_*` / `NWW_npc_*`。已验证：`神行客`→`npcc_x_wf_2`、`npcf_x_ss_2_5`→`气候节点（父条目：暴风雨 npcc_x_ss_2）`、`暴风雨`→`npcc_x_ss_2`（直接命中 L3469）、`ENFORCER`→`执法者 (gmsccc_npcc_enforcer)`、`Eclipse`→`日蚀 / ECLIPSE (liminalspace_elitenpc_eclipse)`。

### #006 [Linter漏报] `lint-fvtt.js` 无条件放行所有非 `npcf_cn_` 的 `npcf_*` ID，漏检扩展 NPC 特性拼写错误

- **状态**：`Fixed`
- **发现时间**：2026-12-31
- **涉及文件**：`tools/lint-fvtt.js`
- **复现命令**：`node tools/lint-fvtt.js`
- **实际现象**：L88 与 L250 跳过所有非 `npcf_cn_` 的 `npcf_*` 前缀，导致 `lancer-cn.mjs` 实际引用的 8 个 `npcf_x_*` ID（`npcf_x_cp_6_7`、`npcf_x_rc_15_1`、`npcf_x_rc_1_10`、`npcf_x_ss_1_1`、`npcf_x_ss_2_5`、`npcf_x_sultan_3_2`、`npcf_x_sultan_5_5`、`npcf_x_tws_1_2`）及 `npcf_tokolosh*`/`npcf_nkala*` 绕过存在性与 `staleLids` 校验。
- **修复结果**：依赖 `#005` 完成后，在 `tools/fvtt-meta.js` 新增严格判定 `isOfficialCoreEnNpcf(id)` 并在 `tools/lint-fvtt.js` 用于 LID 存在性与 `symbol-map.json` `staleLids` 校验：仅豁免未入库的官方付费英文核心 NPC 特性（`npcf_biological` 及以核心规则书职业/模板英文后缀结尾且非仓库前缀的 ID），`npcf_cn_*`、`npcf_x_*`、`npcf_tokolosh_*`、`npcf_nkala_*`、`gmsccc_npcf_*`、`liminal_npcf_*` 及任意非核心后缀拼写错误全部纳入硬校验；实跑 36 项检查全过。

### #001 [误归属] 自动挖掘词干碰撞与跨包前缀误归属

- **状态**：`Fixed`
- **发现时间**：2026-12-31
- **涉及文件**：`tools/fvtt-locate.js`、`tools/lint-fvtt.js`、`source/fvtt/module/symbol-map.json`
- **复现命令**：`node tools/fvtt-locate.js toggleProtoMeleeShield`、`node tools/fvtt-locate.js houseGuardShield`
- **实际现象**：`toggleProtoMeleeShield` 因含 `melee` 被误归 `npcf_supreme_melee_ultra`；另有 14 处符号因短词干或 2 字中文名被 NPC 特性或其他扩展包抢占。
- **修复结果**：扩充 `STOP_WORDS`，增加扩展包前缀强隔离（`ch/kkca/piof/pl`）与 NPC 特性防抢占门禁，补齐 `CURATED_OVERRIDES` 并在 `lint-fvtt.js` 加入跨包误归属与重复归属硬校验。

### #002 [定位盲区] 正则前缀匹配武器与父子装备未联动

- **状态**：`Fixed`
- **发现时间**：2026-12-31
- **涉及文件**：`tools/fvtt-meta.js`、`tools/fvtt-locate.js`
- **复现命令**：`node tools/fvtt-locate.js 原型武器`
- **实际现象**：`mw_prototype_1/2/3` 在源码多由 `/^mw_prototype_/i` 匹配，搜「原型武器」只显示定义表 1 行，必须搜「工程师」才能看全。
- **修复结果**：`loadCatalog()` 自动建立天赋/核心奖励/骨架与内建子装备的双向父子关联，`scanFvttSource()` 自动采集源码中的 LID 正则与 `startsWith` 匹配行，搜子装备自动继承父条目符号并合并正则命中。

### #003 [定位盲区] 核心奖励/步战装备/弯引号中文名漏载及子动作名不可搜

- **状态**：`Fixed`
- **发现时间**：2026-12-31
- **涉及文件**：`tools/fvtt-meta.js`
- **复现命令**：`node tools/fvtt-locate.js 超功率口径`、`node tools/fvtt-locate.js 水蛭地雷`、`node tools/fvtt-locate.js 鬼面蛾`
- **实际现象**：`D.zh` 实际键为 `cb`/`gear`/`bg`/`gms` 且存在弯直引号差异，导致 23 个源码活跃 LID 缺少中文名；子动作名（如「水蛭地雷」「傀儡系统」「跳扑」）落回纯文本搜索。
- **修复结果**：对齐全部 `D.zh` 键名与引号归一化（源码活跃 LID 缺中文名归零），并自动索引 `actions`/`deployables`/`ranks`/`core_system`/`traits` 及效果子标题到 `subNames`。

### #004 [体验优化 / Linter漏报] `topic:brace` 混入热抗性噪音 & 补齐 `talentConfig` / `talent-sel` 对称校验

- **状态**：`Fixed`
- **发现时间**：2026-12-31
- **涉及文件**：`tools/fvtt-meta.js`、`tools/fvtt-locate.js`、`tools/lint-fvtt.js`
- **复现命令**：`node tools/fvtt-locate.js bracedUntilTurnEnd`、`node tools/lint-fvtt.js`
- **实际现象**：`topic:brace` 收录了 `actorHasHeatResistance` 导致查受身带出等离子护手等热抗性行；`lint-fvtt.js` 缺少 `getTalentConfig` ↔ `setTalentConfig` 与 `data-lancer-cn-talent-sel` 对称校验。
- **修复结果**：拆出独立主题 `topic:heat_resistance` 与 `topic:cover_aura`，并在 `lint-fvtt.js` 补齐 `talentConfig` 双向读写对称性与 `data-lancer-cn-talent-sel` 分支/消费校验。

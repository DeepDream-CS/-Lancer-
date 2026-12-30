# Foundry VTT 模组定位与静态检查指南

[文档目录](README.md) · [Foundry 使用指南](FVTT-LCP.md) · [工具 Buglist](FVTT-TOOLS-BUGLIST.md) · [开发说明](../CLAUDE.md)

`source/fvtt/module/scripts/lancer-cn.mjs` 约 3.9 万行且按战斗生命周期横切分布，单个天赋/武器/系统的逻辑通常分散在 5–15 个钩子中（且常以状态键、按钮动作名或正则前缀出现，而不一定重复写 LID）。**排查或修改 FVTT 模组前，先用定位工具拿到精确行号，不要通读大文件或盲目全文搜索。**

---

## 一、标准排障 4 步流（Agent 速查）

> 所有命令均在仓库根目录（`-Lancer-/`）下运行。若当前工作目录在上一级，请先 `cd -Lancer-`（PowerShell 下 `Set-Location "-Lancer-"`），勿直接传 `node -Lancer-\tools\...`（开头的 `-` 会被 Node 当作命令行选项）。

```bash
# 1. 定位目标在 lancer-cn.mjs 全生命周期的函数区间、精确行号与测试区间
node tools/fvtt-locate.js <中文名|子动作名|英文名|LID|符号|主题>

# 2. 按输出行号精准读取并修改 source/fvtt/module/scripts/lancer-cn.mjs（及 tools/test-fvtt-module.js）

# 3. 若新增/删改了状态键、消息标记或按钮动作，同步符号归属表
node tools/fvtt-locate.js --sync-map

# 4. 构建产物并运行静态检查 + 单元测试
node tools/build-fvtt-module.js
node tools/lint-fvtt.js
node tools/test-fvtt-module.js
node tools/lint-repo.js
```

---

## 二、工具与文件职责

| 文件 | 职责 | 维护方式 |
|---|---|---|
| [tools/fvtt-locate.js](../tools/fvtt-locate.js) | 定位 CLI 与符号索引同步器（含系统主题 `DEFAULT_TOPICS` 与人工校准 `CURATED_OVERRIDES`） | 仅在自动挖掘归属歧义或新增系统主题时编辑 |
| [tools/lint-fvtt.js](../tools/lint-fvtt.js) | 36 项 FVTT 强不变量静态检查器（已接入 `tools/lint-repo.js`） | 新增静态规则或纯展示 `data-lancer-cn-*` 属性时编辑 |
| [tools/fvtt-meta.js](../tools/fvtt-meta.js) | 共用全库目录加载器与源码结构扫描器 | 一般无需改动 |
| [source/fvtt/module/symbol-map.json](../source/fvtt/module/symbol-map.json) | 实体/主题 → 符号归属表（**不含行号**，行号由脚本实时扫描，永不过期） | **不要手改**；由 `node tools/fvtt-locate.js --sync-map` 生成 |

---

## 三、`fvtt-locate.js` 查询手册

### 1. 按查询类型速查

| 你手里有什么 | 示例命令 | 说明 |
|---|---|---|
| 中文名 / 英文名 / LID | `node tools/fvtt-locate.js 猎人`<br>`node tools/fvtt-locate.js "D/D 288"`<br>`node tools/fvtt-locate.js 超功率口径`<br>`node tools/fvtt-locate.js mw_hhs_155_cannibal` | 自动合并官方/第三方/车卡器别名（含改装附带武器如 `wm_pl_underslung` ↔ `mw_pl_underslung_data`） |
| 子装备名 | `node tools/fvtt-locate.js 原型武器`<br>`node tools/fvtt-locate.js 弹药库` | 自动关联父天赋、继承父条目符号并匹配源码中的 LID 正则（如 `/^mw_prototype_/i`） |
| 子动作 / 阶级 / 核心技名 | `node tools/fvtt-locate.js 水蛭地雷`<br>`node tools/fvtt-locate.js 傀儡系统`<br>`node tools/fvtt-locate.js 跳扑`<br>`node tools/fvtt-locate.js 真黑神盾` | 自动反查所属系统、天赋或骨架 |
| 反向查符号（状态键 / 标记 / 按钮 / 函数名） | `node tools/fvtt-locate.js dd288Charged`<br>`node tools/fvtt-locate.js usedChSaboteurExecScene`<br>`node tools/fvtt-locate.js toggleProtoMeleeShield` | 一步查明归属实体及该实体全部生命周期切面 |
| 系统通用主题 | `node tools/fvtt-locate.js 守望`<br>`node tools/fvtt-locate.js 热抗性`<br>`node tools/fvtt-locate.js 掩护区` | 定位跨实体的底层通用机制（完整主题见下表） |

### 2. 常用参数

| 参数 | 作用 | 典型场景 |
|---|---|---|
| `--all` | 展开前 10 个候选匹配 | 同名多条目（如 `分裂弹` 同时有改装和海盗 NPC、`帕尔瓦蒂` 同时有 PI-OF 与阿格里帕版本） |
| `--full` | 不折叠同一函数内相邻命中行 | 默认同一函数内 >6 处命中会按跨度折叠；需要逐行看全时加此参数 |
| `--json` | 输出结构化 JSON | 需要脚本读取或精确提取 `phases` / `testClusters` 时 |
| `--stats` | 输出目录条目、源码/测试行数与符号覆盖率 | 核对是否有未归属符号 |
| `--sync-map` | 干净重挖并重写 `symbol-map.json` | 新增/删改状态键、消息标记或按钮动作后必跑（可加 `--keep-existing` 保留旧条目） |

### 3. 内置系统主题一览（13 个）

| 主题 ID | 中文名称 | 可搜关键词 |
|---|---|---|
| `overwatch` | 守望与反应体系 | `守望`、`overwatch`、`反应`、`威胁`、`准备动作` |
| `brace` | 受身与抗性 | `受身`、`brace` |
| `heat_resistance` | 热度抗性与冷源吸收 | `热抗性`、`热度抗性`、`抗热`、`自热` |
| `cover_aura` | 掩护区与跟随掩护圈 | `掩护区`、`掩护圈`、`跟随掩护`、`软性掩护`、`硬性掩护` |
| `grapple` | 擒拿与对抗 | `擒拿`、`grapple`、`对抗` |
| `jockey` | 步战骑乘 | `骑乘`、`jockey`、`步战` |
| `thrown` | 投掷武器闭环 | `投掷`、`thrown`、`拾回` |
| `turn_lifecycle` | 回合与场景生命周期 | `回合`、`场景`、`状态清除`、`充能`、`全面维修` |
| `core_power` | 机甲核心协议(CP) | `核心`、`cp`、`高效`、`返还` |
| `damage_and_cards` | 伤害结算与通用卡片动作 | `伤害`、`damage`、`豁免`、`物件`、`聊天卡` |
| `cascade` | AI 层流检定 | `层流`、`cascade`、`nhp` |
| `npc_features` | NPC 特征与模板 | `npc`、`老兵`、`超体`、`怪形`、`哨兵`、`海盗` |
| `tactical_bar` | 机甲表战术栏通用操作 | `战术栏`、`天赋骰`、`动作页签` |

---

## 四、读懂输出：`lancer-cn.mjs` 核心切面地图

`fvtt-locate.js` 会把命中行按生命周期阶段分组，下表对应 `lancer-cn.mjs` 中最主要的切面函数：

| 输出阶段 | 主要函数 / 常量 | 负责内容 |
|---|---|---|
| `配置与别名` | `TALENT_LID_ALIASES`、`SYSTEM_LID_ALIASES`、`TALENT_DICE_DEFS` | LID 兼容映射与天赋骰定义 |
| `射程与选目标` | `attackReach`、`patchWeaponRangeTemplate`、`openTargetPicker` | 射程/威胁/投掷距离计算、AoE 模板、目标面板 |
| `守望与反应` | `onPreUpdateTokenOverwatch`、`onOverwatchTokenUpdate`、`consumeReaction` | 反应经济拦截、移动触发守望、防御反应检索 |
| `核心协议(CP)` | `CP_PROFILES`、`renderCoreControlHTML`、`executeCoreAction` | 核心配置表、协议按钮渲染与执行、高效返还 |
| `攻击门禁与掷骰流程` | `patchLancerFlows`、`injectDamageFlowBonuses`、`itemBenefitsFromTalents` | 攻击前门禁、准度/难度修正、装填/受限/自热、掷骰后处理 |
| `攻击后结算与非攻卡` | `onCreateChatMessage`、`handleNonAttackTalentOrSystemCard` | 攻击命中/会心触发、入侵单选项隔离、非攻天赋/系统卡处理 |
| `伤害计算与结算预览` | `previewDamageCalc`、`patchTrueblackDamageCalc`、`decorateDamageCard` | 护甲/抗性/护盾/真黑神盾压伤、跨权限结算与预览 |
| `聊天卡按钮(Rider)生成` | `collectWeaponAttackRiders`、`analyzeCard` | 往攻击卡/技能卡追加后续动作按钮 |
| `豁免检定与对抗` | `executeCardSave`、`startGrappleContest` | 一键豁免、成功减半联动、失败挂状态与对抗检定 |
| `聊天卡按钮点击分发` | `executeCardRider`、`buildCardAutomationHTML`、`onRenderChatMessage` | 处理 `data-lancer-cn-rider` / `cp-act` / 提示卡按钮点击 |
| `状态与回合/场景周期` | `onActorGainedStatus`、`onUpdateCombatTurnEnd`、`onDeleteCombat`、`onFullRepair` | 异常触发、回合初/末递减与清状态、场景结束与全面维修重置 |
| `机甲表战术栏UI` / `点击分发` | `renderTalentControlHTML`、`executeTalentSheetAction`、`collectSheetItemActions` | `<战斗//动作>` 战术栏按钮/下拉框渲染与点击/`select` 处理 |
| `Socket跨权限同步` | `ALLOWED_SOCKET_COMBAT_STATE_KEYS`、`ALLOWED_SOCKET_MSG_FLAGS`、`handleModuleSocketMessage` | 玩家对非己方目标写状态/消息标记的 GM 代执行白名单 |

---

## 五、`lint-fvtt.js` 静态检查与报错速修

`node tools/lint-fvtt.js`（已集成进 `node tools/lint-repo.js`）每次改动都应通过；另可运行 `node tools/lint-fvtt.js --audit` 查看白名单预留键审计。

| 报错关键字 | 含义 | 修复方法 |
|---|---|---|
| `存在同名顶层函数` / `重复的精确分支` / `CP_PROFILES 存在重复骨架键` | 3.9 万行内同名覆盖或死分支 | 合并或删除重复定义/分支 |
| `引用了目录中不存在的 LID` | 源码中某个 `t_* / mw_* / ms_* / mf_* / cb_* / wm_* / pg_* / npcf_cn_*` 拼写错误 | 核对正确 LID；若是官方/第三方旧 ID 兼容，补入 `TALENT_LID_ALIASES` 或 `SYSTEM_LID_ALIASES` |
| `patchCombatStateCompat ... 未登记在 ALLOWED_SOCKET_COMBAT_STATE_KEYS` | 跨权限写 `combatState` 时会被 GM Socket 静默丢弃 | 将该键加入 `lancer-cn.mjs` 的 `ALLOWED_SOCKET_COMBAT_STATE_KEYS` |
| `updateMessageFlagCompat ... 未登记在 ALLOWED_SOCKET_MSG_FLAGS` | 非消息拥有者点按钮时消息标记更新会被静默丢弃 | 将该标记加入 `lancer-cn.mjs` 的 `ALLOWED_SOCKET_MSG_FLAGS` |
| `CP_PROFILES / riderKind / talent-act` 未处理 | 模板渲染了按钮，但对应分发器缺少分支 | 在 `executeCoreAction` / `executeCardRider` / `executeTalentSheetAction` 补齐分支或修正拼写 |
| `data-lancer-cn-talent-sel` 未消费 / `select` 死分支 | 下拉框字段既无 `act === "select"` 特判又没被 `getTalentConfig` 读取，或特判分支无对应下拉框 | 补齐消费/特判逻辑，或清理废弃下拉框/分支 |
| `data-lancer-cn-* 属性已渲染但未见查询` | DOM 渲染了自定义属性但无事件读取 | 补齐监听；若确为纯显示占位节点（如 `tdie-val`），加入 `tools/lint-fvtt.js` 的 `DISPLAY_ONLY_DATA_ATTRS` |
| `getCombatState` / `getTalentConfig` 读写不对称 | 只读未写（拼写错或漏写消耗标记）或 `talentConfig` 写了未读 | 修正字段名、补齐写入/消耗或清理冗余配置键 |
| `symbol-map.json` 未归属 / 陈旧 / 跨包误归属 / 重复归属 | 新增符号未同步、删掉旧符号未清、扩展包前缀串包或实体与主题重复收录 | 先跑 `node tools/fvtt-locate.js --sync-map`；若仍未归属或自动归错实体，在 `tools/fvtt-locate.js` 的 `CURATED_OVERRIDES` 登记后再 `--sync-map` |

---

## 六、遇到工具问题与修改后收尾提醒

1. **工具本身出问题请直接登记 Buglist**：若使用 `fvtt-locate.js` / `lint-fvtt.js` 时发现定位盲区、误归属、Linter 误报/漏报或改进建议，请直接按模板追加到 [FVTT-TOOLS-BUGLIST.md](FVTT-TOOLS-BUGLIST.md) 的「待修复（Open）」区域，无需中断当前 FVTT 模组修复任务；维护者会按该清单集中修复。
2. 任何对 `source/fvtt/module/` 的改动，完成后必须运行 `node tools/build-fvtt-module.js` 同步更新 `dist/fvtt/lancer-cn/` 与 `dist/fvtt/lancer-cn.zip`（`test-fvtt-module.js` 会校验 `dist` 与源码一致）。
3. 如属面向用户发布的模组行为变更，按 [FVTT-LCP.md](FVTT-LCP.md) 约定提高 `source/fvtt/module/module.json` 版本号并同步更新 `source/fvtt/module/README.md`；如涉及 `symbol-map.json` 归属调整且未改 `lancer-cn.mjs`，无需改版本号。
4. 本仓库禁止执行 `git commit` 或 `git push`。

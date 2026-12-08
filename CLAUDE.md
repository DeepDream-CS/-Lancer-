# Lancer 简易车卡器：开发说明

纯前端、无依赖的《枪骑兵》（Lancer）中文车卡器。双击 `index.html` 即可使用；本地预览用 `node tools/serve.js`（`.claude/launch.json` 里的 `builder`，端口 8765）。角色存在 localStorage 的 `lancer-builder-v1`，战斗地图另存在 `lancer-battle-map-v1`。

## 协作约定

- **不要替用户提交或推送**。用户自己在 GitHub Desktop 里提交。
- 界面与文档用简体中文；术语以《枪骑兵》核心规则书 v3.5 为准（见 `docs/TRANSLATION-V35.md`、`source/core-v35-overrides.json`），例如核心奖励、机甲技能、标准移动、超温危域、防护服、检定。核心骨架用 v3.5 译名（如 Monarch 为「金斑蝶」，不要和扩展骨架「帝王蝶」混淆）。
- 用户提供的扩展资料（PDF、截图）照原文转录。明显错字可以修正，但要告诉用户；原文缺失或看不清的内容不要自行补写，列出来请用户提供。
- 改动要能在浏览器里看到时，用预览实际检查，再汇报结果。检查用的临时角色用完要删除，并恢复改过的设置（如「无视牌照限制」）。
- 网页版由 GitHub Pages 提供，脚本缓存约 10 分钟；用户说推送后看不到更新时，先确认线上文件，再提示强制刷新。

## 文件结构

| 文件 | 作用 |
|---|---|
| `assets/js/`、`assets/css/`、`assets/img/` | 网页资源统一收纳；生成器、测试与页面均引用此处，根目录不保留重复资源；`assets/img/compendium/` 存放 220 张正式机甲去背透明 PNG，`assets/img/showcase/` 存放 3 册展示库官方原画 |
| `index.html` | 页面骨架；脚本顺序：`data.js → intercorp-data.js → tmt-data.js → liminal-space-data.js → gms-crisis-core-data.js → mfecane-data.js → dead-rings-data.js → grimm-sons-data.js → wfz-data.js → odeon-data.js → new-wild-west-data.js → sixth-voice-data.js → short-rim-data.js → frame-books.js → exotics-data.js → showcase-data.js → compendium-art.js → equipment-lore.js → wizard.js → cardexport.js → rules.js → glossary.js → ui.js → system-library.js → faq-data.js → faq.js → frame-catalog.js → battlemap.js → lore-codex.js → exotics.js → showcase.js → compendium.js → ux-upgrades.js → app.js → foundry-export.js`；之后是判定速查（`damage-reference.js`）、更新公告（`announcements.js`）、`npc-data.js → npc-library.js`（NPC 库）、`npc-classes.js → npc-builder.js`（NPC 构筑） |
| `assets/js/data.js` | **生成文件，不要手改**。由 `tools/build-data.js` 生成（含核心规则与 `all-expansions.js` / 专业牌照） |
| `assets/js/*-data.js`（12 部模块化正式扩展） | **生成文件，不要手改**。`intercorp-data.js`、`tmt-data.js`、`liminal-space-data.js`、`gms-crisis-core-data.js`、`mfecane-data.js`、`dead-rings-data.js`、`grimm-sons-data.js`、`wfz-data.js`、`odeon-data.js`、`new-wild-west-data.js`、`sixth-voice-data.js`、`short-rim-data.js`，按序并入 `window.LANCER_DATA` |
| `assets/js/frame-books.js` | 全部 266 部正式骨架所属 27 本规则书的元信息、来源层级、书目映射与原书页码 |
| `assets/js/exotics-data.js` / `assets/js/exotics.js` / `assets/css/exotics.css` | **数据由 `tools/build-exotics.js` 生成，不要手改**；独立「④ 异域奖励」页签，收录 18 册（6 官方 + 12 第三方）共 154 项异域条目 |
| `assets/js/showcase-data.js` / `assets/js/showcase.js` / `assets/css/showcase.css` | **数据由 `tools/build-showcase.js` 生成，不要手改**；独立只读「✦ 扩展展示库」（3 册、55 台机甲），与 `window.LANCER_DATA` 完全隔离 |
| `assets/js/compendium-art.js` / `assets/js/compendium.js` / `assets/css/compendium.css` | 独立只读「📖 机甲图鉴」（汇总 30 册 321 部机甲，双形态有图画廊/纯文字规格书 UI）；`compendium-art.js` 登记 220 部正式车卡有图机甲的去背透明 PNG 路径与尺寸元数据 |
| `assets/js/lore-codex.js` / `assets/css/lore-codex.css` | 世界观与风味典藏双栏阅读器（含牌照连读合集与 GMS T-1/T-2/T-3 系列去重） |
| `assets/js/ux-upgrades.js` / `assets/css/ux-upgrades.css` | 顶栏分区、`Ctrl+K` 全局速查、可视化选装弹窗、实战速查卡与本地战局计数器（`lancer-play-state-v1`） |
| `assets/js/equipment-lore.js` | **生成文件，不要手改**。风味文本独立数据，由 `tools/build-equipment-lore.js` 生成 |
| `assets/js/system-library.js` / `assets/css/system-library.css` | 只读系统与武器改装查询，搜索、筛选、规则及风味文本展示 |
| `docs/` | 翻译、核验与界面记录；入口为 `docs/README.md`，相对链接按文档实际位置填写 |
| `source/lore/` | 风味文本中文及出处，见该目录 README |
| `assets/js/app.js` | 状态、存档、导入导出、各页面（驾驶员 / 等级成长 / 机甲 / 角色卡 / 战斗地图入口）、数值计算、渲染与事件 |
| `assets/js/rules.js` | 车卡规则：天赋装备（`special_equipment` / `integrated`）、常驻与武器类型转换加值（总督蝶、万寿菊「枪决」、赤蛱蝶、曲线球等）、双类型武器改装判定、挂载点与超重型、受限、系统分类（`systemCategories`）、配装检查、旧存档迁移 |
| `assets/js/wizard.js` | 引导式车卡步骤（`WIZ_STEPS`），复用 assets/js/app.js 的各个面板 |
| `assets/js/ui.js` | 纯界面状态：天赋/系统/骨架筛选、系统搜索（`systemSearchText`）、切换骨架确认、术语高亮与术语库、武器表 |
| `assets/js/frame-catalog.js` / `assets/css/frame-catalog.css` | 骨架目录：浏览、预览后再确认使用 |
| `assets/js/faq.js` / `assets/css/faq.css`、`assets/js/faq-data.js` | 规则 FAQ 面板；`assets/js/faq-data.js` 由 `tools/build-faq.js` 生成 |
| `assets/js/battlemap.js` / `assets/css/battlemap.css` | GM 本机六角格战斗地图，存档与角色独立；`BattleMap.toFoundry` 导出 Foundry v13 场景 JSON |
| `assets/js/glossary.js` | 手写术语（`GLOSSARY_SRC`）；标签说明与扩展规则在运行时并入 |
| `assets/js/cardexport.js` | 角色卡图片（canvas）与文字卡 |
| `assets/js/foundry-export.js` | 导出到 Foundry：角色转为 COMP/CON v2 驾驶员 JSON（Foundry 驾驶员表「文件导入」），扩展条目按 `D.fvtt_map` 改用官方 id |
| `assets/js/npc-library.js`、`assets/js/npc-data.js` | NPC 库：原书页图与文字检索（资料见 `source/npc/README.md`） |
| `assets/js/npc-builder.js` / `assets/css/npc-builder.css` | NPC 构筑：职业 + 层级 + 模板 + 可选系统，存 localStorage `lancer-npc-builder-v1`，导出 Foundry NPC 角色 JSON（`toFoundry`）；`window.NPCBuilder` 提供计算接口 |
| `assets/js/npc-classes.js` | **生成文件，不要手改**。由 `tools/build-npc-classes.js` 从 `source/npc/core-npcs.json`、`books-npcs.json` 与尘墓模板生成 |
| `assets/css/style.css` | 主样式 |
| `source/lancer-data/` | COMP/CON 开源数值数据（核心规则书） |
| `source/cn/`、`source/tw/` | 规则站简体 / 繁体原文 |
| `source/i18n/{en,zh}/` | 自译：键为 `id.字段路径`，英文相同的条目共用译文 |
| `source/core-v35-overrides.json` | v3.5 译名与术语覆盖层 |
| `source/expansions/all-expansions.js` | 早期扩展内容（PDF 与截图转录，原文即中文），由 `build-data.js` 编入 `assets/js/data.js` |
| `source/expansions/<book>/`（12 部模块化正式扩展源） | `intercorp.js`、`tmt/`、`liminal-space/`、`gms-crisis-core.js`、`mfecane.js`、`dead-rings/`、`grimm-sons/`、`waffenfabrik-zalewski/`、`odeon/`、`new-wild-west/`、`sixth-voice/`、`short-rim/`，由对应 `tools/build-*.js` 独立生成 `assets/js/*-data.js` |
| `source/expansions/professional-licenses.js` | 专业牌照（见 `docs/PROFESSIONAL-LICENSES.md`） |
| `source/exotics/` | 异域奖励源数据（`packs.js` + 18 册数据源），由 `tools/build-exotics.js` 生成 `assets/js/exotics-data.js` |
| `source/showcase/` | 非车卡展示库源数据（`books.js` + `stellar-codex/`、`iridia/`、`thy-hubris-manifest/`），由 `tools/build-showcase.js` 生成 `assets/js/showcase-data.js` |
| `source/faq/` | FAQ 英文快照、中文译文与许可（见该目录 README） |
| `source/npc/` | NPC 库资料目录与结构化 NPC 数据（`core-npcs.json`、`books-npcs.json`，由解析工具生成；见该目录 README） |
| `source/fvtt/` | Foundry 官方数据快照、id 映射、补译、动作与部署物数据；`source/fvtt/module/` 是界面中文模组源文件 |
| `dist/fvtt/` | **生成结果**：两个中文内容包、模组 `lancer-cn/` 与 zip、待译清单；`lancer-cn-bundle.zip` 是本机测试用打包 |

注意：`assets/js/ui.js` 在 `assets/js/app.js` 之前载入，`esc`、`plain`、`T`、`tagText` 等此时还不存在；assets/js/ui.js 里用到它们的初始化要延后到首次调用（参照 `getGlossary()` 的写法）。`assets/js/app.js` 里读档时就会用到的函数要写成函数声明（例如 `licenseFrames`、`talentBudget`），不能用 `const`。

## 数据流水线（`node tools/build-data.js`）

1. 读 lancer-data 数值 + 规则站中文 + `source/i18n/zh` 自译，组成 `data`（中文名放在 `data.zh` 各表或条目的 `zh_name`）。
2. `calibrate-text.js` 统一术语（含语境边界防误伤）→ `core-v35.js` 套用 v3.5 译名覆盖。
3. `mergeExpansion()` 并入扩展与专业牌照：只套用 calibrate-text 和 v3.5 **术语表**，不做旧译名替换（那一步会把「内建武器」「百臂巨人」这类普通词误换成核心条目的新译名）。
4. `build-official-supplements.js` 从 `source/fvtt/official-map.json` 与 `source/fvtt/zh-overrides.json` 将官方补充书中文补译注入扩展条目的 `official_supplement`（自动跳过 `tg_*` / `st_*` 标签与状态及非字符串数值覆盖），随后输出 `assets/js/data.js`。
5. 调用 `tools/build-equipment-lore.js`，结合 `source/lore/zh.json`、原始装备描述和当前数据生成 `assets/js/equipment-lore.js`、`docs/EQUIPMENT-LORE-AUDIT.md`。核对表由工具维护，不在生成文件中手补内容。

FAQ 使用独立流水线：`node tools/build-faq.js` 读取保留的上游快照和中文译文，生成 `assets/js/faq-data.js`。日常数据构建无需联网，不会主动获取上游新版本。

## 扩展内容约定

- 每个条目自动带 `ext: true` 和 `pack`，界面显示金色「扩展」标签。
- 新厂商：在 all-expansions.js 用 `manufacturers.push({ id, name, color, description })`，构建时并入 `D.manufacturers` 和 `zh.makers`，厂商筛选、牌照列表、核心奖励分组会自动出现。核心奖励用 `core_bonuses.push`，`source` 填厂商 id；资格按该厂商牌照合计 3 级 / 个计算。
- 变体骨架：`variant_of` 指向标准骨架 id；非 GMS 变体沿用标准骨架牌照（牌照 II 可用，且同一驾驶员多机甲列表中不能同时保留同牌照的标准骨架与变体骨架），GMS 变体 `license_level` 为 `0`（LL0 起可用且与埃弗勒斯不互斥）。变体不出现在牌照列表，构建时排在标准骨架之后；`source` 用标准骨架的厂商，实际制造商写在 `maker_note`。
- 新授权骨架：装备的 `license` 填骨架的 `name`（查找名），`license_level` 1–3；骨架本身牌照 II 解锁。核心系统带「高效」标签时设置 `core_system.efficient: true`，常驻被动部署物放在 `core_system.deployables`（不要放进 1 CP 主动区的 `active_deployables`）。
- 骨架内建武器不写 `source`（因此不会出现在可选列表），在核心系统写 `integrated: [id]`。多模式武器（多枪头、多架势）用 `profiles`（支持超过 3 种模式），每项含 name / damage / range / tags / effect（本体共享标签需一并写入各 `profile.tags`）；远近混合双类型武器加 `types: [...]` 并在不同形态的 `profile` 上标明 `type`。
- 天赋装备用 `talent_item`、`talent_id`、`talent_rank`，按规则在天赋等级里写 `special_equipment`（占 SP 可选装）或 `integrated`（0 SP 自动内建，如太空民 I 级的 `ms_spaceborn_1`）。天赋等级上的 `bonuses`（如 `deployable_hp`）会保留到 assets/js/data.js 并计入数值。
- 武器改装放在 `mods`，用 `allowed_types` / `allowed_sizes` / `restricted_types` / `restricted_sizes` 限制（`restricted_types` 按「武器至少具有一种非禁用类型」判定，兼容远近双类型武器）；`stack_tags: true` 表示同名数值标签相加（如超巨质量模块的击退 +1）。特殊限制武器可标 `no_mods`、`no_core_bonus`、`no_attack`、`no_bonus_damage`。
- 新规则术语（变体骨架、高效、无形等）写在 `rules`，会出现在术语库和相关骨架的「扩展规则说明」。
- 特殊机制需要代码支持时，在骨架或核心奖励上加字段并在 assets/js/app.js / assets/js/rules.js 处理。现有例子：`no_grit_hp`、`no_cb_stack`、`no_eng_limited_bonus`、`mod_sp_min`、`removed_tags`、`counts_as_exotic: false`、`cb_ext_superheavy_mounting`、`cb_kkca_private_tutor`（`talentBudget`）、`cb_kkca_signature_move`（机甲字段 `signature`，`signatureDiscount`）、`cb_piof_curveball`（榴弹系统受限次数 +2）、`mf_ext_viceroy`、`mf_ext_tagetes`（`fusilier`）、`cb_wfz_aftermarket_mod`（可移除 1 项骨架特征）、`cb_ode_blinkspace_arsenal`（备用挂载位）、`cb_ode_swan_song`（豁免上限 18）、`mf_ode_clio`（主/副装重 +1 SP）、`mf_ode_stetind`（极简空挂点 + SP 分配器）、`cb_nww_broken_smartfire`（指定挂载位获智能）、`mm_sv_ripper_mod`（`removed_tags: ["tg_ap"]`）。需要指定对象的核心奖励在 `loadoutChecks` 里加未指定的报错。
- **模块化正式扩展架构**：新增正式规则书优先按独立模块写入 `source/expansions/<slug>/` + `tools/build-<slug>.js` → `assets/js/<slug>-data.js`（在页面启动时注入 `window.LANCER_DATA` 与 `window.LANCER_DATA.zh`，不改动 `assets/js/data.js` 既有基线），并在 `index.html`、`assets/js/frame-books.js`、`assets/js/ui.js`（`ITEM_PACK_TO_BOOK`）、配套 `tools/test-<slug>.js` 以及既有断言测试中登记；牌照装备建议统一填写精确 `license_id`（`app.js` 的 `licenseOf`/`itemAvailable` 与 `compendium.js` 的 `getFormalLicenseRanks` 均优先按 `license_id` 解析，且 `FRAME_BY_NAME` 强制标准骨架优先于变体骨架，确保《第六之声》`mf_sv_subutai` vs 《特尔克》`bnf_subutai`、《短环带》`mf_sr_kelly` vs 《阈限空间》`mf_ls_kelly` 等同名骨架零冲突共存）。
- 新增内容后更新 `tools/test-rules.js`、`tools/test-compendium.js`、`tools/test-exotics.js`、`tools/test-foundry-export.js` 及各扩展测试中的全局总数断言，并为新机制加专项回归检查；id 不能和已有条目重复（有专门检查）。

## 术语高亮

- `highlightTerms()` 在每次渲染后扫描 `#app` 的文字节点；名称、标题、按钮、选单等不标记（`TERM_SKIP`）。
- 多义词要写 `re`（上下文正则），只在规则意义下标记，例如「强化」只认「强化一个盟友 / 或锁定」；字面意义常见的标签列在 `GLOSSARY_STRICT_TAGS`。
- 个别短语要排除时加 `{ t: "短语", stop: true }`：匹配但不标记，长匹配优先（例：卫戍长矛的「锁定该武器」）。
- 改动术语后运行 `node tools/glossary-audit.js [术语] [条数]`，逐条看命中的上下文有没有误标；误标案例加进 test-rules 的术语测试。

## 测试与检查

```bash
node tools/build-data.js            # 重新生成 assets/js/data.js
node tools/test-rules.js            # 车卡规则、扩展、核心奖励、筛选与搜索、术语、武器表回归检查
node tools/test-v35.js              # 核心数据的译名、数值结构与稳定 ID（会先剔除扩展条目）
node tools/test-expansion-copy.js   # 扩展文案校正与牌照引用
node tools/test-mod-display.js      # 武器改装显示
node tools/test-faq.js              # 规则 FAQ
node tools/test-core-corrections.js # 核心修正、无人机动作和重分配
node tools/test-equipment-lore.js   # 风味文本与出处
node tools/test-official-supplements.js # 官方补充说明（official_supplement）268 项补译与展示
node tools/build-exotics.js / test-exotics.js # 异域装备包（18 册 154 项）构建与规则测试
node tools/build-intercorp.js / test-intercorp.js         # 《星际公司 3.2》构建与测试
node tools/build-tmt.js / test-tmt.js                     # 《特尔克机甲与科技》构建与测试
node tools/build-liminal-space.js / test-liminal-space.js # 《阈限空间实地指南》构建与测试
node tools/build-gms-crisis-core.js / build-mfecane.js / test-gmscc-mfecane.js # GMS 危机核心 & 姆费卡内
node tools/build-dead-rings.js / test-dead-rings.js       # 《死环实地指南》构建与测试
node tools/build-grimm-sons.js / test-grimm-sons.js       # 《格林父子公司》构建与测试
node tools/build-wfz.js / test-wfz.js                     # 《扎莱夫斯基兵工厂》构建与测试
node tools/build-odeon.js / test-odeon.js                 # 《奥德翁实地指南 V1.5》构建与测试
node tools/build-new-wild-west.js / test-new-wild-west.js # 《新狂野西部 V1.1.10》构建与测试
node tools/build-sixth-voice.js / test-sixth-voice.js     # 《第六之声》构建与测试
node tools/build-short-rim.js / test-short-rim.js         # 《短环带实地指南 V2.1.1》构建与测试
node tools/build-showcase.js / test-showcase.js           # 「扩展展示库」（3 册 55 台机甲）构建与隔离测试
node tools/extract-compendium-art.js / test-compendium.js # 机甲图鉴 220 张正式去背立绘索引与全量 321 机甲渲染测试
node tools/test-system-library.js   # 系统库浏览器检查（需本机 Playwright / Edge）
node tools/i18n-missing.js          # 自译缺项
node tools/build-lcp.js             # Foundry 核心包与扩展包（dist/fvtt/）及核对表 docs/FVTT-LCP-*.md
node tools/test-lcp.js              # Foundry 内容包的枚举、引用、映射检查
node tools/build-fvtt-module.js     # Foundry 界面中文模组 lancer-cn（dist/fvtt/lancer-cn/、.zip）
node tools/test-fvtt-module.js      # 模组译文、清单、写死英文翻译、骨架插图钩子检查
node tools/test-foundry-export.js   # 导出到 Foundry 的驾驶员 JSON：结构与所有条目 id 都能在 Foundry 中找到
node tools/parse-npc-core.js [--text] [--write]  # 从 NPC 库原书文字解析核心 NPC 职业 / 模板 → source/npc/core-npcs.json
node tools/parse-npc-books.js [--text] [--empty] [--write]  # 官方模组与第三方书的 NPC → source/npc/books-npcs.json
node tools/build-npc-classes.js     # NPC 构筑数据 assets/js/npc-classes.js
node tools/test-npc-builder.js      # NPC 数据结构、解析回归、数值计算、全部职业与模板导出 Foundry NPC 的合法性
node tools/scan-fvtt-labels.js ../foundryvtt-lancer [--write]  # 扫描系统模板与代码中写死的英文，对照 / 更新快照
node tools/export-official-todo.js  # 官方补充书中车卡器未收录条目的清单与待译 JSON
node tools/export-npc-todo.js       # Foundry 官方数据中的 NPC 职业 / 特性 / 模板待译 JSON（dist/fvtt/zh-npc.todo.json）
node tools/draft-ext-actions.js [--write]  # 扩展条目正文里的动作 → 按钮草稿（source/fvtt/ext-actions.json，人工核对）
# source/fvtt/ext-deployables.json：说明文字里写了数值的部署物（人工照原文转录），build-lcp 构建扩展包时套用
```

- test-v35 用数值结构摘要锁住核心数据；扩展内容和新增的顶层字段（如 `ext_rules`、`professional_licenses`）要在 `stripExt()` 里剔除，不要改基线。
- `test-rules.js` 等规则检查在 vm 中运行，使用模拟 DOM；会碰 DOM 的函数要先判断（如 `enhanceUI` 检查 `app.querySelector`）。测试代码里的变量名不要和全局名（`m`、`a` 等）冲突。 assets/js/battlemap.js 也在测试里载入（`BattleMap.footprint` 有占格检查）；assets/js/faq.js 不载入。
- 机甲 SP、豁免目标等会加上毅力，测试数值时用不受毅力影响的项（如感应、热度上限）。

## 编辑注意

- 含反斜杠的正则、含引号的多行文字，不要经 bash heredoc 或 `node -e` 写入：转义会丢失或被 shell 打断。用编辑工具改，或先把脚本写到临时文件再执行。
- 仓库文件可能是 CRLF / 缩进不一（用户在 GitHub Desktop 提交时会转换）；字符串替换前先看清原文。
- all-expansions.js 可能同时被其他会话修改；编辑前后注意「文件已在磁盘上变更」的提示，构建后核对条目数量是否只多了自己加的部分。


## 文档与发布维护（2026-11-04）

- [项目说明](README.md)描述当前功能；[文档目录](docs/README.md)区分当前维护说明和历史核对记录。历史测试数量保留原日期，新增结果另记日期，避免把旧范围当作全部现状。
- 所有命令默认从项目根目录运行。文档搬到 `docs/` 后，指向源码的 Markdown 链接要使用 `../source/...` 等相对路径；行内代码中的路径仍相对于项目根目录。
- `source/faq/upstream.md` 是第三方英文快照，保留原文、版本和许可。更新功能说明时不要改写该快照；变更上游版本需按 `source/faq/README.md` 的流程核对与翻译。
- 系统库脚本在 `assets/js/app.js` 之前加载，依赖后者的调用要延后。库中数据为基础值，受角色加成的受限次数等由配装与导出计算。
- `test-system-library.js` 是真实浏览器检查，当前引用本机 Playwright 路径并使用 Edge；其他环境应先调整依赖位置。截图 `system-library-preview.png` 是本地检查产物，不是网页运行必需资源。
- 仓库只包含正式项目；工作区的历史副本、备份不属于网页运行结构。用户自行提交时，应包含移动后的 docs 文件、旧文件删除以及数据生成结果，不自动提交或推送。

## 网页资源目录（2026-11-04）

根目录只保留网页入口及项目说明、配置；浏览器脚本在 `assets/js/`，样式在 `assets/css/`。脚本文件内容及加载顺序保持原逻辑，仍使用传统 script 标签，以兼容直接打开本地 HTML。页面中的图片／牌照资料路径仍相对于 `index.html`；以后若 CSS 引用图片，应按 CSS 所在目录计算相对路径。

工具命令仍从项目根目录执行；浏览器资源应使用完整的项目相对路径。构建器会自动创建 `assets/js/`，规则和 FAQ 检查均从新目录读取。不要在根目录新增同名资源副本，否则可能出现测试与网页读取不同文件的情况。


## 判定速查（2026-11-05）

顶部“判定速查”可打开结构伤害、过热（压力）两张表及结算步骤，支持手机、离线查询、Esc 关闭。依据用户提供的《枪骑兵》核心规则书 v3.5 PDF 第 75–76 页。只读查询，不改角色或战斗地图存档。实现位于 `assets/js/damage-reference.js` 与 `assets/css/damage-reference.css`，由 `index.html` 加载。


## Foundry 内容包与模组（2026-11-07 起）

见 [Foundry 内容包](docs/FVTT-LCP.md)。用户的系统 fork 在 `../foundryvtt-lancer`，仅作对照，不改系统本体。Foundry 相关的改动要在实际 Foundry 中由用户确认；模拟测试通过不等于实际可用，汇报时分开说。

### 内容包（`tools/build-lcp.js`）

把 `assets/js/data.js` 导出为 LANCER 系统（v3.1.3）可导入的两个 v2 LCP（`PACKS`：`core` 核心规则书、`ext` 扩展内容）。内容变化后提高 `PACKS` 里的版本号。

- 两个包都以 Foundry 自带数据为底（核心包 `source/fvtt/core/` 的 lancer-data 3.1.7，扩展包 `source/fvtt/official/`），按 id 覆盖英文版，换成车卡器文本与数值；只采用含汉字的车卡器文字。
- 核心包只采用车卡器有意改过的数值（data.js 与 `source/lancer-data/` 副本不同）；那份副本比 3.1.7 旧，不要直接拿它的数值覆盖。
- 扩展条目与官方补充书重复时按 `source/fvtt/official-map.json` 改用官方 id；新增扩展条目若对应官方补充书，要在映射表补上，否则会与英文版重复。
- 新的车卡器专用字段要加进 `BUILDER_ONLY`，需要 GM 手动处理的写进 `builderNotes()`。Foundry 枚举或频率不合法会让整批导入失败，`test-lcp.js` 会检查。
- 仍为英文的文字在 `dist/fvtt/zh-overrides*.todo.json`，补译写到 `source/fvtt/zh-overrides*.json`。
- 状态与状况随核心包导出，文字取自术语库（`source/fvtt/statuses-zh.json` 对应）；模组的状态图标名要与之同名（test-lcp 检查）。
- 带附加武器数据的改装另导出「附带武器」；正文里的动作按 `source/fvtt/ext-actions.json` 生成按钮，部署物数值按 `source/fvtt/ext-deployables.json`。
- NPC 职业 / 模板 / 特性由 `buildBuilderNpcs` 从 `assets/js/npc-classes.js` 写入（核心规则书 → 核心包，其他书 → 扩展包；尘墓用官方数据，见下节）。

### 界面中文模组 lancer-cn（`source/fvtt/module/`，`tools/build-fvtt-module.js`）

清单链接指向 GitHub Pages 上的 `dist/fvtt/lancer-cn/module.json`。每次改动都要提高 `module.json` 版本号，并在 `source/fvtt/module/README.md` 与 `docs/FVTT-LCP.md` 的「模组更新记录」里加一行；用户更新后要重启 Foundry。

- **界面译文**：语言代码 `cn`（与 foundry_chn 相同）。系统模板 / 代码里写死的英文不经语言文件，模组在显示时按词典替换（`cn-hardcoded.json`、`cn-words.json`，对照扫描快照 `hardcoded-en.json`），只改文字节点和提示属性，不碰输入框、编辑区和存档数据。系统升级后先运行 `scan-fvtt-labels.js` 看新增条目；不想翻译的调试信息写 `null`。
- **中文版面修正**：`UI_FIX_STYLE`（中文界面启用时注入，系统样式在 `@layer lancer` 里，不分层即可覆盖）；中文字体没有的字形在 `GLYPHS` 里替换。用户截图反馈的版面问题加在这里。
- **骨架插图**：骨架改成中文名后，Foundry 按英文名查插图的地方找不到图，模组用钩子按骨架 id 补图。
- **车卡器资料**：专业牌照、扩展厂商无法经内容包导入，由 GM 按钮「导入车卡器资料」写入合集包（`importReference`），同时把骨架牌照改为中文名。
- **鼠标悬停感应范围雷达圈**：`hoverToken` / `refreshToken` / `canvasTearDown` 钩子驱动纯客户端 `PIXI.Graphics` 挂载于 `canvas.interface.grid`（`eventMode = "none"` 防抢指针闪烁），对 `mech` / `npc` 按全部占地格计算 `<= sensor_range` 可达格，经空间桶顶点去重与有向半边抵消绘制无内部网格接缝的「外轮廓雷达线 + 极淡底色」，移开即消失（`computeSensorGeometry`、`renderSensorOverlay`；客户端设置 `sensorHoverOverlay`，世界隐私设置 `sensorHoverScope`）。
- **攻击时选目标、投掷近战与范围模板**：`lancer.preFlow.*` / `lancer.postFlow.*` 钩子开关目标面板（`openTargetPicker`；客户端设置 `targetPicker`、`targetClearStale`、`targetAutoPick`），1.19.2 增设面板底部一键掷骰/投掷确认与可投掷近战「近战挥砍 / 投掷攻击」切换栏（与准度面板双向同步）；1.15.0 + 1.21.1 实装投掷近战离手拾回闭环与猎人 I–III「跳扑 / 匕首戏法 / 蔑刃」（`resolveLancerTagClass` 须用可迭代遍历兼容 Foundry `EmbeddedCollection`、避免调用 `.flatMap()`，`makeThrownTag` 读取 `tagConfig`）；1.16.1–1.16.2 + 1.19.1 修复 `getBurstDistance` 字符串拼接、线形/锥形模板放置期与落盘后旋转及六角格 `HexagonalGrid.getCone` 平滑圆弧扇形与零断层高亮（对齐 `targetsFromTemplate`）。
- **守望与反应体系**：世界设置 `overwatchPrompt` 默认开启；`consumeReaction` 统一追踪每角色回合反应上限（戈尔贡 `2/回合`）与 `1/轮` 反应限次，按规则拦截受限状态与准备动作互斥（玩家硬拦截、GM 越权确认/放行、取消面板退还），战斗中移动自动发守望触发提醒卡，伤害卡目标行内联「🛡 受身」、准备卡附触发/取消按钮（1.18.0；1.27.0 修复 Foundry v13 `forced`/`teleport`/`blink`/`displace` 移动动作识别、他人回合被推与固定/晕眩/关机非自愿移动过滤、H0R_OS I「木偶系统」引发反应例外、多人联机 `options.movement.origin` + `lastKnownTokenPos` 跨端起点修复、3D 高度差、折线路径点及爆米花先攻 `turn=null` `turnKey` 碰撞；1.27.1 修复 NPC 每轮多次守望：直点角色表武器履行守望自动消耗并回写提醒卡、旧卡失效刷新与 GM 越权二次确认、哨兵「子夜之眼」主动开关及「护卫」消耗守望、非链接 NPC 基础卡归一至合成指示物、`turn=null` 12 秒去重与跨轮原子重置）。
- **指示物名字与飘字**：世界设置 `tokenNames`（`preCreateToken` 设显示名称，`applyTokenNames` 由在线 GM 同步已有指示物）；第一次载入时打开系统设置 `lancer.floatingNumbers`（伤害飘字由系统负责）；状态飘字「+(名称)」在 `patchScrollingText` 里改样式。
- **独立「动作」页签、基础动作、对抗检定、受限计数与角色表滚动锁定**：1.23.0 起为机甲表新增独立 `<战斗//动作>` 页签、为驾驶员表新增独立 `<步战//动作>` 页签（`ensureActionsTab`、`activateSheetTab`、`collectSheetItemActions`、`renderItemActionsHTML`、`executeSheetItemAction`；1.26.0 升级为方案 A 一屏 3 卡左标行紧凑布局：核心状态/武装/骨架/系统/天赋/内联战术栏合一，基础动作改为紧凑彩色芯片按进攻科技/反应姿态/机甲应急排布并修复自爆图标，原生战斗工具原节点并入 `.lancer-cn-util-host` 收窄对齐），将原生「战斗工具」（原 DOM 节点 `appendChild` 搬移保留原生监听）、已挂载武器快速攻击与核心/骨架/系统/改装/天赋动作汇总（直达 `beginWeaponAttackFlow` / `beginCoreActiveFlow` / `beginActivationFlow` / `beginSystemFlow`）、核心协议控制栏、天赋与核心战术栏、双层基础动作、文字受限计数与抗性开关统一迁出配装/叙事页，并经 `sheetActiveTab` 保持重绘停留与分标签滚动恢复（NPC 无页签单页布局与最小模拟 DOM 沿用原位插入）；机甲、NPC 与驾驶员表的双层「基础动作」卡（`BASIC_ACTIONS`，`actors` 区分 `mech` / `npc` / `pilot`，`group` 分主动作与战术姿态；含破碎讯号/基础入侵（快速科技）、守望、强化联动 `StatRollFlow` 自动 `+2` 准度并消耗、擒拿按有效体型与「合成肌肉网」控场及挣脱/争抢主导对抗、搜索系统 vs 敏捷摘匿迹、受身全抗性与下回合提醒、关机/开机、起身、脱离、准备、自爆、弃机、上下马，以及步战驾驶员骑乘控制卡/甩脱对抗、包扎 `10+` 或消耗止血贴/修复胶急救与昏迷联动、装填；通用对抗引擎 `createContestCard` / `respondToContest` 平局发起方胜出、晕眩机甲机体/敏捷自动失败）；掷骰式受限包装 `prepareFinalAttributes` 并在 1.22.0 修复未掷前 `.limited-card` 隐藏导致原型武器缺少按钮的问题（`enhanceDiceLimitedElements`、`onRenderItemSheet`、`adjustLimitedUses`，点击说明文字内受限公式直达 `rollLimited`）；文字受限计数器存机甲 `flags.lancer-cn.counters`；说明里的骰子由 `linkDice` 变成链接；1.24.0 起（1.26.1 补齐 Foundry v13 `renderChatInput` / `renderChatNotifications` / `#chat-notifications` 全局扫描与 `MutationObserver` 补挂）在聊天栏 `#chat-controls` 注入全员可见的「掷骰」快捷按钮（`addChatDiceButton`、`openQuickDiceDialog`、`rollQuickDice`、`normalizeDiceFormula`、`buildQuickDiceFormula`，左键打开含常用面数骰/LANCER 速掷/自定义公式/可见度/连续掷骰的 `DialogV2` 骰盘，右键直接速掷 `1d20`）；1.22.0 起注入 `SHEET_SCROLL_FIX_STYLE`（`overflow-anchor: none`）并包装 `ActorSheet/ItemSheet._render`（`patchSheetScrollPreservation`、`captureSheetScroll`、`restoreSheetScroll`、`needsManualSheetRefresh`）按标签页锁定 `.window-content / .scroll-body / .sheet-body / .tab.active` 滚动位置并屏蔽渲染期伪 scroll 与多余重绘。
- **战斗自动化（核心协议 CP、全骨架/NPC 被动、武器改装、科技入侵、全天赋与核心奖励、状态、豁免、非攻击伤害、跨权限结算、AI 层流与流程补完）**：机甲核心协议全骨架自动化（包装 `consumeCorePower` 置位 `system.core_active = true`，`deleteCombat` / 场景结束对全部 21 台「高效」骨架、未开火巴巴罗萨、未处决恩奇都自动返还 1 CP，核心激活卡与机甲表注入 `renderCoreControlHTML` 控制台，拿破仑「真黑神盾」包装 `damageCalc` 与 `previewDamageCalc` 将非 `paracausal` 伤害压至 1，多模式内建武器切换、充能骰追踪、迷宫递减难度豁免与专属准度/会心/过热钩子）；核心与扩展全骨架被动特征、NPC 低等兵/老兵/超体/异种/指挥官/佣兵/特战/恐怖体/怪形被动与无人机/地雷一键生成部署、回合初充能与回合末燃烧检定提醒（1.16.0）；武器与全部 17 种改装特效（`transformWeaponBaseDamage` 临时快照拟态枪/自适应配重/刺鬃冠/智能刀不污染物品存档，`rollCombatDrillOverkillChain` 原生联动杀绝热度）；科技与多选项入侵单动作精准隔离（`printTechAttackCard`、`classifyTechAttackCard`、欧西里斯四门递进、圣武士碎片整理、骇客 I–III 与受扰拦截、扫描虫群、黑冰递进难度、西西弗斯与人因故障）；全部 50 项 150 阶驾驶员天赋、`combatMechOf` 驾驶员天赋卡激活机甲路由、9 类天赋骰与机甲表 `renderTalentControlHTML`「天赋与核心战术栏」，以及设计优越、低速循环屏蔽罩、布里阿柔斯 `<= 1` 结构全抗性与 `0 HP + 0 结构` 免失能、卓越誓言、门之训等核心奖励（含 1.20.0 核心 v3.5 勘误/苏丹专业牌照、1.21.0 演说家/战场分析师/偶像破坏者/黑拇指/家族禁卫/扩展骨架同步、1.22.0 领袖领导骰 3/5/6 自动初始化与跨玩家发放/使用/归还闭环与偶像破坏者「模因火花」无 `data-uuid` 天赋卡兼容/侍从级 NHP 计入/实时点击重算与战术栏快捷按钮，及 1.28.0 全量补完剩余 31 项核心/官方补充书/第三方扩展天赋全阶自动化——覆盖处刑人、模范、攻城专家、观察员、无人机指挥官、战术家、散兵、混合作战、系统管理员、家族禁卫 II–III、碾碎机、读心者、爆破专家、太空民、科技狂热者 II–III、决斗士 II–III、潜行者 III、枪侠 II、主宰 II–III、王牌 II–III、羁绊、工程师 II、机械师、黑拇指个人护盾、潘克拉蒂 III、演说家 II 探究、刀锋舞者、游击队、角斗士、砖匠、剃刀人、垃圾佬、工兵与拾荒者，全库 50 项天赋零未覆盖）；攻击 / 激活 / 结构与过热表卡自动施加无豁免前提的状态、消除消耗的锁定并附「↩ 撤销状态」按钮（`onCreateChatMessage`、`classifyAttackCard`、`selfStatusesIn`、`undoAppliedStatuses`）；强迫豁免按钮所有人可见，失败自动挂状态、成功减半与低等兵免伤联动 `DamageRollFlow`（`parseSavesInText`、`executeCardSave`）；非攻击卡「掷伤害」与范围模板放置按钮（`parseNonAttackDamage`、`parseAoERanges`、`placeAoETemplate`）；非拥有者目标上的伤害应用与撤销经模组 socket 请在线 GM 执行，伤害卡实时显示中文「结算预览」与未锁定目标兜底应用按钮（`onCrossPermDamageClick`、`previewDamageCalc`）；AI 层流检定前置校验、天赋 NHP（科技狂热者 I–II / 偶像破坏者 I+）闭环与旧 Token UUID 兜底（1.15.3 / 1.19.3 / 1.21.0 / 1.22.0）、以及 1.29.0 的 10 项底层引擎系统性修复（`checkItemLimited` 修正 `action.cost = 0`、`parseNonAttackDamage`/`parseSavesInText` 吞动词/误合并与数值减半修正、自热三修与热度抗性、豁免状态 8 处 Bug、部署物掩护/标签/拥有者反应路由、`grantBoundOvershield`/`handleOvershieldDepletion`、`selfStatusesIn`/`isPersistentAoEText`、扩展地雷回收、`2/轮` 反应与 `tg_danger_zone` 校验）与核心规则书 P1 全部 54 项机甲系统全链路自动化，1.30.0 的底座再强化（万用基板通用协同、烟囱冷源抗性前吸热、双同属性豁免与生物/迫降/清燃烧解析、施工/固化延迟与陷阱释放、包装 `secondaryStructureRoll` 武备冗余、统一 `techTargetImmuneReason` 等）与核心规则书 P2(26)/P3(22) + 官方补充书 P1(17)/P2-P3(17) 全部 82 项剩余机甲系统（核心 124/124 + 官方 44/44 全量 100%）自动化，及 1.31.0 的第三方与专业牌照共享解析增强（`extractTextSelfHeat` 动态自热与密特拉分项自热、`parseNonAttackDamage` 自热/自烧防误判与地雷拆分、`parseSavesInText` 跨句失败、`selfStatusesIn` 双属性/直致自异常、动态掩护区、暴雪场与引力叶轮科技免疫及危险地形防护）与全部剩余 126 项第三方扩展与专业牌照机甲系统（P1 60 + P2 53 + P3 13，覆盖 `ms_ext_*`/`ms_ch_*`/`ms_kkca_*`/`ms_piof_*`/`ms_pl_*`，全库 312/312 100% 零缺口）自动化，及 1.32.0 的武器阶段 1 全量自动化（11 项共享武器底座 B1–B11 修复：`runWithPreResistedHeat` 写入前抗性防假过热、`weaponAllTagsOf` 多档案隔离、4 把可选充能受限武器白名单、`launchFreeRerollWeaponAttack`/`launchSpecialWeaponAttack` 重掷免双扣、卡片解析与 `critOnly`/`onAttack` 精准归属、`isPilotWeaponItem` 步战 8/8 武器隔离与 `tg_archaic` 对机甲归零、守望与 `tg_danger_zone`/`tg_round`/`tg_ordnance` 门禁、`varDmgTypes` 与 `rollReliable` 跳过热度/燃烧；全部 17/17 武器改装；核心规则书全部 32 项待处理武器 85/85 100% 覆盖），及 1.33.0 的武器阶段 2 全量自动化（官方补充书全部 24/24 武器 100% 覆盖 → 核心+官方 109/109 零缺口：融核步枪 `"1-6"` 距离夹取、食人族 2 发弹仓与退壳 5 动能、吉尔伽美什三件套充能/军团无人机协同、D/D 288 充能退充与 30 AP 破物、巨像超温爪受扰可用与攻前抓握擒拿、电震利爪核心/重超重互斥与友军结构伤自动升档、黑券无人机/导引/巢房 +1 准度、铁磁流长枪不可常规清除双固定与抛掷/反击解绑、寺岛之刃 5 架势全链路、剥皮者枪托砸击、骏逆回环蓄能快照归零、马拉松弧弓友军注盾超充、解脱者不足破构降可靠 2、克拉尔步枪鱼叉追踪与瞬移断链、扭曲步枪实伤瞬移、电箭巢房自动切退目标捕获、熔渣炮一键部署与猎虎 2 目标/受扰），及 1.34.0 的武器阶段 3 全量自动化（补齐全部 83 项待处理第三方扩展与专业牌照机甲武器：10 项已有 P1 修复 + 47 项缺失 P1 + 21 项 P2 + 5 项 P3，涵盖 `mw_ext_*`/`mw_kkca_*`/`mw_piof_*`/`mw_ch_*`/`mw_pl_*`，达成全库 203/203 机甲武器 + 17/17 武器改装 + 8/8 步战武器 100% 零缺口），及 1.34.1 / 扩展包 1.7.0 的全部 120 项异域装备接入（56 官方覆盖 + 64 第三方新增 + 自定义标签 `tg_exo_heavy_weight`，原生导出调用、ACR-4 按距展开、不明战斗对象防崩、超冷/冰破模块伤型转动能、`system.no_bonuses`/`no_core_bonuses` 与不可层流 AI 白名单）；包装 `game.lancer.flowSteps` 补齐定制涂装作业（`ms_custom_paint_job`，1.25.0 在 `preStructureRollChecks` 首次结构伤害先掷 `1d6`，出 6 回 1 HP 免结构伤害、1/全面维修跨场景保留并在战术栏可手动切换）、NPC「致命 / 额外致命 / 分裂弹」暴击加伤、机甲「稳住阵脚」清除状况、结构与过热表状态及 1 压力 NPC 过热扣热度上限（`patchLancerFlows`）；`updateActor` 自动切换超温危域与无结构失能，`updateCombat` 回合结束发出到期状态清除提醒卡（不做交战检测），机甲与 NPC 表加「抗性开关」栏。六个世界设置 `autoApplyStatus`、`crossPermDamage`、`autoDangerZone`、`turnEndPrompt`、`overwatchPrompt`、`autoDeployableCover` 默认开启。
- **掩护区、召唤物跟随掩护圈、困难与危险地形**：区域行为「LANCER 掩护区」（`lancer-cn.cover`）与「LANCER 危险地形」（`lancer-cn.dangerous`，均在 `module.json` 的 `documentTypes` 声明，显示名写进语言键 `TYPES.RegionBehavior.lancer-cn.*`）：掩护区切换 `cover_soft` / `cover_hard`，1.19.0 起支持带掩护效果的部署物/无人机拖上地图或一键部署时自动绑定跟随掩护区（区分实体硬掩体/自身同享/内部掩体/软掩护场，拖动平移、HP 归零或删除自动移除，Token HUD 盾牌与表内按钮支持手动绑定）；危险地形在移入或回合结束时发送带一键工程检定按钮的提醒卡；困难地形用系统与 Foundry v13 原生的 `modifyMovementCost`（`walk: 2`）。「区域」工具栏提供四把涂画工具（`lancerCoverSoft` / `lancerCoverHard` / `lancerTerrainDifficult` / `lancerTerrainDangerous`）。
- **导入车卡器战斗地图**：侧栏「场景」顶部与模组设置的 GM 按钮「导入车卡器地图」（`importBattleMap`、`parseBattleMap`），兼容车卡器备份与 `BattleMap.toFoundry` 导出的场景 JSON，支持新建独立六角格场景或铺到当前场景（自动处理奇偶列错位对齐，并可一键 `clearUnitMarkers` 清除底层部署位置标记）。
- **六边形墙体**：「墙壁」工具栏的 GM 工具（`lancerHexWall`），每格 6 段阻挡移动的墙 + 玩家可见的六边形图形（都带 `flags.lancer-cn.hexWall`）；有墙或图形任一样都算有墙体；`deleteWall` 钩子在墙删光时删图形；设置 `hexWallBlocksSight` 控制是否阻挡视线。
- **画布指针拦截**：涂画工具（`PAINT_TOOLS`、`onHexPointer`）与点地图锁定（`onTargetPointer`）都在 window 的捕获阶段、init 时注册。PIXI 在画布元素与 document / window 上监听，拦在画布元素上不够（墙壁图层会把拖动画成直线墙）。

## NPC 构筑（2026-11-09）

顶部「NPC 构筑」（`assets/js/npc-builder.js`）参照 COMP/CON 的 NPC 名册：选择职业、层级、模板和可选系统，自动计算数值，可导出 Foundry NPC 角色 JSON（Foundry 中新建 NPC 角色 → 右键「导入数据」）。

- 核心职业 / 模板数据由 `tools/parse-npc-core.js` 从 NPC 库的原书文字（`assets/js/npc-data.js`，核心规则书 PDF 第 278–325 页）解析，原文照录。修正写在解析器里（`STAT_PATCHES` 等），再用 `--write` 重新生成；不要直接手改 `source/npc/core-npcs.json`，测试会比对。
- 其他书的 NPC 由 `tools/parse-npc-books.js` 解析，各书的版面问题写在 `BOOKS`：
  - `skip` / `cut`：去掉整页或页末的小说、通讯记录；
  - `strip` / `drop` / `dropExact` / `dropRanges`：去掉标题和残留文字；
  - `moves`：效果文字排在名称前面时，把它移回名称之后；
  - `forceNames`：前一句没有句号结尾时，强制把这一行当作特性标题。
  
  逐条修正写在 `FEATURE_PATCHES`：改为可选、并入其他特性、删除、在开头加原文说明。同样只用 `--write` 重新生成 `source/npc/books-npcs.json`，不要手改。
- 模板加成只填原文写明的数字；原文的互斥（精英 / 超体 / 低等兵、班组、人类）只提示，不阻止。
- 导出格式按 foundryvtt-lancer 3.1.3 的 `npc`、`npc_class`、`npc_template`、`npc_feature` 数据模型：层级数值是三个元素的数组，层级标签值写成 `{a/b/c}`，物品带 16 位 `_id`。
- 已确认与待核对的原文写法列在 `source/npc/README.md`；用户确认后从「待核对」移到「已确认」，并在 `test-npc-builder.js` 锁住数值。
- NPC 数据变了要依次重新运行 `build-npc-classes.js`、`build-lcp.js`，并提高内容包版本号；`test-npc-builder.js` 与 `test-lcp.js` 检查格式与引用。

## 核心与扩展全量英文对照校准（2026-11-24 ~ 2026-11-25）

- 对照 `@massif/lancer-data 3.1.7`、8 部官方补充书英文结构化数据及第三方扩展英文原书，已完成车卡器全部核心与扩展内容的逐条核对与修复，记录在 [docs/CORE-RULEBOOK-AUDIT.md](docs/CORE-RULEBOOK-AUDIT.md) 与 [docs/EXPANSION-AUDIT.md](docs/EXPANSION-AUDIT.md)。
- `tools/core-v35.js` 与 `tools/calibrate-text.js` 加入了语境边界防护（排除普通词语「稳定瞄准」「辅助瞄准器」「危险区域」「内建武器」「百臂巨人」「判定」被全局替换误伤，严格区分范围模板 `溅射（Blast）` 与伤害类型 `爆炸（Explosive）`、`超限（Overcharge）` 与德川 `超频（Overclock）`、`盾牌（Shield）` 与临时 HP `护盾（Overshield）`）。
- `professional-licenses.js` 中顶峰（PI-OF）与卡西米尔（K/KCA）共 6 张专业牌照为用户原创设定，无英文原书，不纳入英文原文翻译改动范围。

## 模块化正式扩展、异域奖励、展示库与机甲图鉴（2026-11-29 ~ 2026-12-06）

- **当前全库基线**：正式车卡器共 **255 部骨架 / 26 本规则书 / 19 家制造商**（484 武器 / 781 系统 / 65 改装 / 68 天赋 / 126 核心奖励 / 25 背景 / 59 驾驶员装备 / 21 专业牌照）及 **18 册 154 项异域条目**；「✦ 扩展展示库」与正式车卡 100% 隔离，共 **3 册 55 台展示机甲**（《星海法典 1.5.1》20、《伊瑞迪亚实地指南 1.7.1》30、《荷鲁斯：傲慢显圣 2.0》5）；「📖 机甲图鉴」聚合两者形成 **310 部机甲 / 29 册书目（274 含官方立绘 + 36 纯文字档案）**。
- **机甲图鉴双形态 UI 与透明立绘规范**：`assets/js/compendium.js` 严格分离「有图画廊展台（`.mc-stage-art.is-illustrated`）」与「纯文字规格书（`.mc-stage-text.is-editorial`）」，严禁为无图机甲留空图位或保留 `NO IMAGE DATA` 占位图；全部 **219 部正式车卡有图机甲**（含 55 部官方机甲、33 部阈限空间去白底处理及新增三书 43 张官方立绘）统一要求为去背透明 PNG（`hasAlpha: true`），并在 `tools/test-compendium.js` 中强制校验文件存在性、PNG 文件头与 310 台逐台渲染无脏字段。
- **左栏滚动位置保护**：在机甲图鉴 `mcRender()` 重绘目录 DOM 前快照 `.mc-list` 的 `scrollTop` 并在重绘后恢复（`requestAnimationFrame` 兜底），避免点击目录靠下机甲时滚动条跳回顶部。
- **Foundry 导出边界**：后加的第三方纯车卡器异域包（`homesick`、`mfecane`、`dead_rings`、`odeon`）在 `tools/test-foundry-export.js` 中列入 `builderOnlyExoPacks`，导出时安全写入机甲备注/驾驶员经历；全量 23 项 Node.js 自动化测试须从项目根目录执行并保持 100% 通过。

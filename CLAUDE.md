# 开发说明

- 禁止执行 `git commit` 或 `git push`。
- 纯前端离线《枪骑兵》（Lancer）中文车卡器（`index.html` + `assets/js/`），使用简体中文。
- 不要手改生成文件（`assets/js/data.js`、`assets/js/*-data.js`、`assets/js/equipment-lore.js` 等），改动源码 `source/` 后运行对应 `tools/build-*.js`。
- 改动后运行 `node tools/lint-repo.js` 与 `node tools/check-all.js --fast`（或对应 `tools/test-*.js`）验证。
- 排查 FVTT 天赋/武器/系统/骨架/通用机制问题前，先运行 `node tools/fvtt-locate.js <中文名|英文名|LID|符号>` 获取 `lancer-cn.mjs` 实时生命周期行号与测试区间；新增状态键/消息标记/按钮动作后运行 `node tools/fvtt-locate.js --sync-map` 同步 `source/fvtt/module/symbol-map.json`（`lint-repo.js` 内置 `lint-fvtt.js` 静态检查）。

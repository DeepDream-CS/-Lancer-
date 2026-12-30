# 开发说明

- 禁止执行 `git commit` 或 `git push`。
- 纯前端离线《枪骑兵》（Lancer）中文车卡器（`index.html` + `assets/js/`），使用简体中文。
- 不要手改生成文件（`assets/js/data.js`、`assets/js/*-data.js`、`assets/js/equipment-lore.js` 等），改动源码 `source/` 后运行对应 `tools/build-*.js`。
- 改动后运行 `node tools/lint-repo.js` 与 `node tools/check-all.js --fast`（或对应 `tools/test-*.js`）验证。
- 排查或修改 FVTT 模组（`source/fvtt/module/scripts/lancer-cn.mjs`）前，先用 `node tools/fvtt-locate.js <中文名|子动作名|英文名|LID|符号|主题>` 定位精确行号与测试区间，勿通读 3.9 万行单文件；增删状态键/标记/按钮后运行 `node tools/fvtt-locate.js --sync-map` 并用 `node tools/lint-fvtt.js` / `node tools/test-fvtt-module.js` 验证，完整用法见 [docs/FVTT-DEBUG-TOOLS.md](docs/FVTT-DEBUG-TOOLS.md)。使用中若发现定位/静态检查工具本身的盲区、误归属或误报，直接追加登记到 [docs/FVTT-TOOLS-BUGLIST.md](docs/FVTT-TOOLS-BUGLIST.md) 的「待修复（Open）」即可，无需打断当前任务。

# 开发说明

- 禁止执行 `git commit` 或 `git push`。
- 纯前端离线《枪骑兵》（Lancer）中文车卡器（`index.html` + `assets/js/`），使用简体中文。
- 不要手改生成文件（`assets/js/data.js`、`assets/js/*-data.js`、`assets/js/equipment-lore.js` 等），改动源码 `source/` 后运行对应 `tools/build-*.js`。
- 改动后运行 `node tools/lint-repo.js` 与 `node tools/check-all.js --fast`（或对应 `tools/test-*.js`）验证。

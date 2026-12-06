"use strict";

// 扩展展示库（仅阅览分享 · 不纳入正式车卡）书目注册表。
// 日后只需在 source/showcase/ 下新增一册模块并加入本数组，运行 node tools/build-showcase.js 即可自动接入新书。

module.exports = [
	require("./stellar-codex"),
	require("./iridia"),
	require("./thy-hubris-manifest"),
];

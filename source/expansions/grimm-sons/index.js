"use strict";

// 《格林父子公司》（Grimm & Sons 中文版）总汇聚入口。
const core = require("./core");
const frontier = require("./frontier");
const revolution = require("./revolution");

module.exports = {
	PACK: core.PACK,
	BOOK_ID: core.BOOK_ID,
	manufacturers: core.manufacturers,
	tags: core.tags,
	ext_rules: core.ext_rules,
	core_bonuses: core.core_bonuses,
	frames: [...frontier.frames, ...revolution.frames],
	weapons: [...frontier.weapons, ...revolution.weapons],
	systems: [...frontier.systems, ...revolution.systems],
	mods: [...frontier.mods, ...revolution.mods],
};

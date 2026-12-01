"use strict";

// 《星海法典 1.5.1》（Stellar Codex 1.5.1 中文版）汇总入口
const core = require("./core");
const framesA = require("./frames-a");
const framesB = require("./frames-b");

module.exports = {
	PACK: core.PACK,
	BOOK_ID: core.BOOK_ID,
	tags: core.tags,
	core_bonuses: core.core_bonuses,
	pilot_gear: core.pilot_gear,
	frames: [...framesA.frames, ...framesB.frames],
	weapons: core.weapons,
};

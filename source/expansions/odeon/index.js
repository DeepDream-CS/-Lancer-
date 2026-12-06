"use strict";

// 《奥德翁实地指南》（The Field Guide to Odeon V1.5 中文版）总汇聚入口。
const core = require("./core");
const ppmc = require("./ppmc");
const azai = require("./azai");
const big4 = require("./big4");

module.exports = {
	PACK: core.PACK,
	BOOK_ID: core.BOOK_ID,
	manufacturers: core.manufacturers,
	tags: core.tags,
	ext_rules: core.ext_rules,
	pilot_gear: core.pilot_gear,
	talents: core.talents,
	core_bonuses: core.core_bonuses,
	frames: [...ppmc.frames, ...azai.frames, ...big4.frames],
	weapons: [...core.weapons, ...ppmc.weapons, ...azai.weapons, ...big4.weapons],
	systems: [...ppmc.systems, ...azai.systems, ...big4.systems],
	mods: [...ppmc.mods, ...azai.mods, ...big4.mods],
};

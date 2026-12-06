"use strict";

// 《新狂野西部》（New Wild West V1.1.10 中文版）总汇聚入口。
const core = require("./core");
const framesA = require("./frames-a");
const framesB = require("./frames-b");

module.exports = {
	PACK: core.PACK,
	BOOK_ID: core.BOOK_ID,
	manufacturers: core.manufacturers,
	talents: core.talents,
	core_bonuses: core.core_bonuses,
	frames: [...framesA.frames, ...framesB.frames],
	weapons: [...core.weapons, ...framesA.weapons, ...framesB.weapons],
	systems: [...framesA.systems, ...framesB.systems],
	mods: [...framesA.mods, ...framesB.mods],
};

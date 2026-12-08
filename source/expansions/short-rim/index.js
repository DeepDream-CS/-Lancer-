"use strict";

// 《短环带实地指南》（Field Guide: The Short Rim V2.1.1 玩家资料 中文版）总汇聚入口。
const core = require("./core");
const bigFour = require("./big-four");
const fsA = require("./fs-a");
const fsB = require("./fs-b");

module.exports = {
	PACK: core.PACK,
	BOOK_ID: core.BOOK_ID,
	manufacturers: core.manufacturers,
	talents: core.talents,
	core_bonuses: core.core_bonuses,
	frames: [...bigFour.frames, ...fsA.frames, ...fsB.frames],
	weapons: [...core.weapons, ...bigFour.weapons, ...fsA.weapons, ...fsB.weapons],
	systems: [...core.systems, ...bigFour.systems, ...fsA.systems, ...fsB.systems],
	mods: [...bigFour.mods, ...fsA.mods, ...fsB.mods],
};

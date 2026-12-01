"use strict";

// 《扎莱夫斯基兵工厂》（Waffenfabrik Zalewski v2.2.1 中文版）总汇聚入口。
const core = require("./core");
const ks = require("./ks");
const tr = require("./tr");

module.exports = {
	PACK: core.PACK,
	BOOK_ID: core.BOOK_ID,
	manufacturers: core.manufacturers,
	talents: core.talents,
	core_bonuses: core.core_bonuses,
	frames: [...ks.frames, ...tr.frames],
	weapons: [...ks.weapons, ...tr.weapons],
	systems: [...core.systems, ...ks.systems, ...tr.systems],
	mods: [...ks.mods, ...tr.mods],
};

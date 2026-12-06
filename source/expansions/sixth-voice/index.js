"use strict";

// 《第六之声》（The Sixth Voice 中文版）总汇聚入口。
const lic = require("./licenses");
const vars = require("./variants");

module.exports = {
	PACK: lic.PACK,
	BOOK_ID: lic.BOOK_ID,
	frames: [...lic.frames, ...vars.frames],
	weapons: [...lic.weapons, ...vars.weapons],
	systems: lic.systems,
	mods: lic.mods,
};

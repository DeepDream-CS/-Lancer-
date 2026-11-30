"use strict";
// 第三方制造商扩展《阈限空间实地指南：玩家资料》（Field Guide: Liminal Space 中文版）源数据汇总。
// 收录 3 家新制造商（DFG 覆灭集团、MOI 星际杰作、MO&S 马利、奥兹与西尔弗）、19 项核心奖励、33 台机甲骨架（24 标准 + 9 变体）及完整 I–III 级牌照装备。

const dfg = require("./dfg");
const moi = require("./moi");
const mos = require("./mos");

module.exports = {
	PACK: "阈限空间实地指南",
	BOOK_ID: "liminal_space",
	manufacturers: [dfg.manufacturer, moi.manufacturer, mos.manufacturer],
	core_bonuses: [...dfg.core_bonuses, ...moi.core_bonuses, ...mos.core_bonuses],
	frames: [...dfg.frames, ...moi.frames, ...mos.frames],
	weapons: [...dfg.weapons, ...moi.weapons, ...mos.weapons],
	systems: [...dfg.systems, ...moi.systems, ...mos.systems],
	mods: [...dfg.mods, ...moi.mods, ...mos.mods],
};

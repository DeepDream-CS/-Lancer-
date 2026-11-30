"use strict";
// 第三方四大制造商扩展《特尔克机甲与科技》（Terk Mech & Tech v0.19.0.0 中文版）源数据汇总。
// 对应文件：枪骑兵：特尔克机甲与科技（Terk Mech & Tech 中文版）.pdf / Terk Mech and Tech - 0.19.0.0.lcp
// 收录 19 套牌照、20 台骨架（含亚瑟变体骨架莫德雷德）、41 件武器（含 7 件内建核心武器）、75 个系统、5 个武器模块。

const ipsn = require("./ipsn");
const ssc = require("./ssc");
const horus = require("./horus");
const ha = require("./ha");

module.exports = {
	PACK: "特尔克机甲与科技",
	BOOK_ID: "tmt",
	frames: [...ipsn.frames, ...ssc.frames, ...horus.frames, ...ha.frames],
	weapons: [...ipsn.weapons, ...ssc.weapons, ...horus.weapons, ...ha.weapons],
	systems: [...ipsn.systems, ...ssc.systems, ...horus.systems, ...ha.systems],
	mods: [...ipsn.mods, ...ssc.mods, ...horus.mods, ...ha.mods],
};

"use strict";

const core = require("./core");
const af = require("./af");

module.exports = {
	PACK: core.PACK,
	BOOK_ID: core.BOOK_ID,
	manufacturers: core.manufacturers,
	tags: core.tags,
	ext_rules: core.ext_rules,
	pilot_gear: core.pilot_gear,
	talents: core.talents,
	core_bonuses: core.core_bonuses,
	frames: [...core.frames, ...af.frames],
	weapons: [...core.weapons, ...af.weapons],
	systems: [...core.systems, ...af.systems],
	mods: af.mods,
};

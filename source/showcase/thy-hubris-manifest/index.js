"use strict";

const core = require("./core");
const { frames } = require("./frames");

module.exports = {
	...core.meta,
	tags: core.tags,
	frames,
	core_bonuses: [],
	talents: [],
	exotics: { weapons: [], systems: [], mods: [], pilot_gear: [] },
	pilot_gear: [],
	downtime_actions: [],
};

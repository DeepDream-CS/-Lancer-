"use strict";

const core = require("./core");
const { talents } = require("./talents");
const iridia = require("./frames-iridia");
const big4 = require("./frames-big4");
const exotics = require("./exotics");

module.exports = {
	...core.meta,
	tags: core.tags,
	frames: [...iridia.frames, ...big4.frames],
	core_bonuses: core.core_bonuses,
	talents,
	exotics,
	pilot_gear: core.pilot_gear,
	downtime_actions: core.downtime_actions,
};

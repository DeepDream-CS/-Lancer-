"use strict";

const core = require("./core");
const a = require("./frames-a");
const b = require("./frames-b");
const exotics = require("./exotics");

module.exports = {
	...core.meta,
	tags: core.tags,
	frames: [...a.frames, ...b.frames],
	core_bonuses: core.core_bonuses,
	exotics,
	pilot_gear: core.pilot_gear,
};

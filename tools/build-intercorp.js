#!/usr/bin/env node
"use strict";
// 构建脚本：校验 source/expansions/intercorp.js 并生成独立运行时数据文件 assets/js/intercorp-data.js。
// 加载时自动并入 window.LANCER_DATA（不改动 assets/js/data.js 原始文件，保持所有既有核心/扩展/FVTT 测试零冲突）。

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const coreV35 = require("./core-v35");

const ROOT = path.join(__dirname, "..");
const src = require("../source/expansions/intercorp");

// 加载现有 data.js + exotics-data.js 以校验 ID 零冲突、所有标准标签合法
const dataCtx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "assets/js/data.js"), "utf8"), dataCtx);
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "assets/js/exotics-data.js"), "utf8"), dataCtx);
const D = dataCtx.window.LANCER_DATA;
const E = dataCtx.window.LANCER_EXOTICS;
const coreTagIds = new Set(D.tags.map(t => t.id));
const existingIds = new Set([
	...D.manufacturers.map(x => x.id),
	...D.frames.map(x => x.id),
	...D.weapons.map(x => x.id),
	...D.systems.map(x => x.id),
	...D.mods.map(x => x.id),
	...D.core_bonuses.map(x => x.id),
	...D.talents.map(x => x.id),
	...D.pilot_gear.map(x => x.id),
	...E.weapons.map(x => x.id),
	...E.systems.map(x => x.id),
	...E.mods.map(x => x.id),
	...E.pilot_gear.map(x => x.id),
]);

const v35Pairs = [
	...coreV35.spec.terms.map(t => [t.from, t.to]),
	["定身", "固定"],
	["眩晕", "晕眩"],
	["强韧", "毅力"],
	["挂载位", "挂载点"],
	["完全修理", "全面维修"],
];
const translateText = coreV35.translator(v35Pairs);
const SKIP_KEYS = new Set(["id", "name", "source", "license", "mount", "type", "types", "activation", "use", "frequency", "color", "allowed_types", "allowed_sizes", "restricted_types", "restricted_sizes", "talent_id", "integrated", "special_equipment"]);

function normalizeStrings(v, key = "") {
	if (typeof v === "string") return SKIP_KEYS.has(key) ? v : translateText(v);
	if (Array.isArray(v)) return v.map(x => normalizeStrings(x, key));
	if (v && typeof v === "object") {
		const out = {};
		for (const [k, val] of Object.entries(v)) out[k] = normalizeStrings(val, k);
		return out;
	}
	return v;
}

const strip = s => String(s || "").replace(/<[^>]+>/g, "").trim();
const claimId = id => {
	if (!id) throw new Error("Missing id");
	if (existingIds.has(id)) throw new Error(`Duplicate id: ${id}`);
	existingIds.add(id);
};
const checkTags = (list, ownerId) => {
	for (const t of list || []) {
		if (!coreTagIds.has(t.id)) throw new Error(`Unknown tag "${t.id}" on ${ownerId}`);
	}
};

const norm = normalizeStrings(src);
const PACK = norm.PACK;
const mark = o => ({ ...o, ext: true, pack: PACK });

const manufacturers = norm.manufacturers.map(m => { claimId(m.id); return m; });
const zh = { makers: {}, frames: {}, cb: {}, talents: {} };
for (const m of manufacturers) zh.makers[m.id] = m.name;

const frames = norm.frames.map(f => {
	claimId(f.id);
	const { zh_name, ...rest } = f;
	zh.frames[f.name] = zh_name;
	return mark({ license_level: 2, license_id: f.id, ...rest });
});
const frameNameSet = new Set(frames.map(f => f.name));

const core_bonuses = norm.core_bonuses.map(c => {
	claimId(c.id);
	const { zh_name, html, ...rest } = c;
	zh.cb[c.name] = { name: zh_name, html: html || `<p>${c.effect || ""}</p>` };
	return mark(rest);
});

const talents = norm.talents.map(t => {
	claimId(t.id);
	const { zh_name, desc, ranks, ...rest } = t;
	zh.talents[t.name] = { name: zh_name, desc, ranks: ranks.map(r => ({ name: r.name, html: r.html })) };
	return mark({
		...rest,
		description: strip(desc),
		ranks: ranks.map(r => ({
			name: r.name,
			description: strip(r.html),
			...(r.exclusive ? { exclusive: true } : {}),
			...(r.integrated ? { integrated: r.integrated } : {}),
			...(r.special_equipment ? { special_equipment: r.special_equipment } : {}),
			...(r.bonuses ? { bonuses: r.bonuses } : {}),
		})),
	});
});

const weapons = norm.weapons.map(w => {
	claimId(w.id);
	checkTags(w.tags, w.id);
	for (const pf of w.profiles || []) checkTags(pf.tags, w.id);
	if (w.license && !frameNameSet.has(w.license)) throw new Error(`Unknown Intercorp license "${w.license}" on ${w.id}`);
	return mark(w);
});

const systems = norm.systems.map(s => {
	claimId(s.id);
	checkTags(s.tags, s.id);
	for (const a of s.actions || []) checkTags(a.tags, s.id);
	if (s.license && !frameNameSet.has(s.license)) throw new Error(`Unknown Intercorp license "${s.license}" on ${s.id}`);
	return mark(s);
});

const mods = norm.mods.map(md => {
	claimId(md.id);
	checkTags(md.tags, md.id);
	if (md.license && !frameNameSet.has(md.license)) throw new Error(`Unknown Intercorp license "${md.license}" on ${md.id}`);
	return mark(md);
});

// 校验所有内建与天赋装备引用存在
const allItemIds = new Set([...weapons.map(x => x.id), ...systems.map(x => x.id), ...mods.map(x => x.id)]);
for (const f of frames) {
	for (const id of f.core_system?.integrated || []) {
		if (!allItemIds.has(id)) throw new Error(`Missing integrated item "${id}" on ${f.id}`);
	}
}
for (const t of talents) {
	for (const r of t.ranks) {
		for (const id of r.special_equipment || []) {
			if (!allItemIds.has(id)) throw new Error(`Missing special_equipment "${id}" on ${t.id}`);
		}
	}
}

const bundle = { pack: PACK, book_id: norm.BOOK_ID, manufacturers, frames, core_bonuses, talents, weapons, systems, mods, zh };
const runtimeSnippet = `// 自动生成，请勿手动编辑：由 tools/build-intercorp.js 从 source/expansions/intercorp.js 构建。
(function () {
	const B = ${JSON.stringify(bundle)};
	function applyIntercorp(D) {
		if (!D || D._intercorpApplied) return D;
		D._intercorpApplied = true;
		D.manufacturers.push(...B.manufacturers);
		D.frames.push(...B.frames);
		D.core_bonuses.push(...B.core_bonuses);
		D.talents.push(...B.talents);
		D.weapons.push(...B.weapons);
		D.systems.push(...B.systems);
		D.mods.push(...B.mods);
		Object.assign(D.zh.makers, B.zh.makers);
		Object.assign(D.zh.frames, B.zh.frames);
		Object.assign(D.zh.cb, B.zh.cb);
		Object.assign(D.zh.talents, B.zh.talents);
		return D;
	}
	if (typeof window !== "undefined") {
		window.LANCER_INTERCORP = B;
		if (window.LANCER_DATA) applyIntercorp(window.LANCER_DATA);
	}
	if (typeof module !== "undefined" && module.exports) module.exports = { bundle: B, applyIntercorp };
})();
`;

const outPath = path.join(ROOT, "assets/js/intercorp-data.js");
fs.writeFileSync(outPath, runtimeSnippet, "utf8");
console.log(`Built ${outPath} (${(runtimeSnippet.length / 1024).toFixed(1)} KB)`);
console.log(`  Manufacturers: ${manufacturers.length}`);
console.log(`  Frames: ${frames.length}`);
console.log(`  Core Bonuses: ${core_bonuses.length}`);
console.log(`  Talents: ${talents.length}`);
console.log(`  Weapons: ${weapons.length}`);
console.log(`  Systems: ${systems.length}`);
console.log(`  Mods: ${mods.length}`);

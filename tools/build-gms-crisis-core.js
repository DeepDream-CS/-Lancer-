#!/usr/bin/env node
"use strict";
// 构建脚本：校验 source/expansions/gms-crisis-core.js 并生成独立运行时数据文件 assets/js/gms-crisis-core-data.js。
// 加载时自动并入 window.LANCER_DATA（不改动 assets/js/data.js 原始文件），并将「德纳利」变体紧随埃弗勒斯家族之后插入。

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const coreV35 = require("./core-v35");

const ROOT = path.join(__dirname, "..");
const src = require("../source/expansions/gms-crisis-core");

// 加载现有数据与异域包，校验 ID 零冲突且全部标签合法
const dataCtx = { window: {} };
for (const file of [
	"assets/js/data.js",
	"assets/js/intercorp-data.js",
	"assets/js/tmt-data.js",
	"assets/js/liminal-space-data.js",
	"assets/js/exotics-data.js",
]) {
	vm.runInNewContext(fs.readFileSync(path.join(ROOT, file), "utf8"), dataCtx, { filename: file });
}
const D = dataCtx.window.LANCER_DATA;
const E = dataCtx.window.LANCER_EXOTICS;
const coreTagIds = new Set(D.tags.map(t => t.id));
const existingFrameIds = new Set(D.frames.map(f => f.id));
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

const prePairs = [
	["危险区域", "危险地形"],
	["判定掩护", "确定掩护"],
	["判定交战", "确定交战"],
	["判定目标", "确定目标"],
	["判定命中", "决定命中"],
];
const v35Pairs = [
	...coreV35.spec.terms.map(t => [t.from, t.to]),
	["勇气加值", "毅力"],
	["勇气", "毅力"],
	["定身", "固定"],
	["眩晕", "晕眩"],
	["强韧", "毅力"],
	["挂载位", "挂载点"],
	["完全修理", "全面维修"],
	["机身特质", "骨架特征"],
];
const preTranslate = coreV35.translator(prePairs);
const translateText = s => coreV35.translator(v35Pairs)(preTranslate(s));

const SKIP_KEYS = new Set([
	"id", "name", "en_name", "source", "license", "license_id", "variant_of", "mount", "type", "types",
	"activation", "recall", "redeploy", "use", "frequency", "color", "book_id", "integrated",
]);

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

const zh = { frames: {} };
const frames = norm.frames.map(f => {
	claimId(f.id);
	const { zh_name, ...rest } = f;
	if (!zh_name) throw new Error(`Missing zh_name on frame ${f.id}`);
	if (f.variant_of && !existingFrameIds.has(f.variant_of)) {
		throw new Error(`Unknown variant_of "${f.variant_of}" on ${f.id}`);
	}
	zh.frames[f.name] = zh_name;
	return mark(rest);
});

const weapons = norm.weapons.map(w => {
	claimId(w.id);
	if (!w.zh_name) throw new Error(`Missing zh_name on weapon ${w.id}`);
	if (w.source !== "GMS" || w.license_level !== 0) throw new Error(`GMS CC weapon ${w.id} must be GMS LL0`);
	checkTags(w.tags, w.id);
	for (const a of w.actions || []) checkTags(a.tags, w.id);
	for (const d of w.deployables || []) checkTags(d.tags, w.id);
	return mark(w);
});

const systems = norm.systems.map(s => {
	claimId(s.id);
	if (!s.zh_name) throw new Error(`Missing zh_name on system ${s.id}`);
	if (s.source !== "GMS" || s.license_level !== 0) throw new Error(`GMS CC system ${s.id} must be GMS LL0`);
	if (typeof s.sp !== "number") throw new Error(`Non-numeric sp on ${s.id}`);
	checkTags(s.tags, s.id);
	for (const a of s.actions || []) checkTags(a.tags, s.id);
	for (const d of s.deployables || []) checkTags(d.tags, s.id);
	return mark(s);
});

const bundle = { pack: PACK, book_id: norm.BOOK_ID, frames, weapons, systems, zh };
const serialized = JSON.stringify(bundle);
for (const term of coreV35.spec.terms) {
	if (serialized.includes(term.from)) throw new Error(`Old term "${term.from}" still present in GMS Crisis Core bundle`);
}

const runtimeSnippet = `// 自动生成，请勿手动编辑：由 tools/build-gms-crisis-core.js 从 source/expansions/gms-crisis-core.js 构建。
(function () {
	const B = ${serialized};
	function applyGmsCrisisCore(D) {
		if (!D || D._gmsCrisisCoreApplied) return D;
		D._gmsCrisisCoreApplied = true;
		for (const f of B.frames) {
			if (f.variant_of) {
				let idx = D.frames.findIndex(x => x.id === f.variant_of);
				if (idx >= 0) {
					while (D.frames[idx + 1]?.variant_of === f.variant_of) idx++;
					D.frames.splice(idx + 1, 0, f);
					continue;
				}
			}
			D.frames.push(f);
		}
		D.weapons.push(...B.weapons);
		D.systems.push(...B.systems);
		Object.assign(D.zh.frames, B.zh.frames);
		return D;
	}
	if (typeof window !== "undefined") {
		window.LANCER_GMS_CRISIS_CORE = B;
		if (window.LANCER_DATA) applyGmsCrisisCore(window.LANCER_DATA);
	}
	if (typeof module !== "undefined" && module.exports) module.exports = { bundle: B, applyGmsCrisisCore };
})();
`;

const outPath = path.join(ROOT, "assets/js/gms-crisis-core-data.js");
fs.writeFileSync(outPath, runtimeSnippet, "utf8");
console.log(`Built ${outPath} (${(runtimeSnippet.length / 1024).toFixed(1)} KB)`);
console.log(`  Frames: ${frames.length}`);
console.log(`  Weapons: ${weapons.length}`);
console.log(`  Systems: ${systems.length}`);

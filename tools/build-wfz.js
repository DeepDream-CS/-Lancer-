#!/usr/bin/env node
"use strict";
// 构建脚本：校验 source/expansions/waffenfabrik-zalewski/ 并生成独立运行时数据文件 assets/js/wfz-data.js。
// 加载时自动并入 window.LANCER_DATA（不改动 assets/js/data.js 原始文件，并将变体骨架紧随原骨架之后插入）。

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const coreV35 = require("./core-v35");

const ROOT = path.join(__dirname, "..");
const src = require("../source/expansions/waffenfabrik-zalewski");

const dataCtx = { window: {} };
for (const file of [
	"assets/js/data.js",
	"assets/js/intercorp-data.js",
	"assets/js/tmt-data.js",
	"assets/js/liminal-space-data.js",
	"assets/js/gms-crisis-core-data.js",
	"assets/js/mfecane-data.js",
	"assets/js/dead-rings-data.js",
	"assets/js/grimm-sons-data.js",
	"assets/js/exotics-data.js",
]) {
	vm.runInNewContext(fs.readFileSync(path.join(ROOT, file), "utf8"), dataCtx, { filename: file });
}
const D = dataCtx.window.LANCER_DATA;
const E = dataCtx.window.LANCER_EXOTICS;
const existingFrameIds = new Set(D.frames.map(f => f.id));
const existingIds = new Set([
	...D.manufacturers.map(x => x.id),
	...D.tags.map(x => x.id),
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
	["天赋判定", "天赋确定"],
];
const v35Pairs = [
	...coreV35.spec.terms.map(t => [t.from, t.to]),
	["勇气加值", "毅力"],
	["勇气", "毅力"],
	["定身", "固定"],
	["眩晕", "晕眩"],
	["震慑", "晕眩"],
	["强韧", "毅力"],
	["挂载位", "挂载点"],
	["完全修理", "全面维修"],
	["完全修复", "全面维修"],
	["完整修复", "全面维修"],
	["机身特质", "骨架特征"],
];
const preTranslate = coreV35.translator(prePairs);
const translateText = s => coreV35.translator(v35Pairs)(preTranslate(s));

const SKIP_KEYS = new Set([
	"id", "name", "en_name", "source", "license", "license_id", "variant_of", "frame_only", "mount", "type", "types",
	"activation", "recall", "redeploy", "use", "frequency", "color",
	"allowed_types", "allowed_sizes", "allowed_damage_types",
	"restricted_types", "restricted_sizes", "restricted_tags", "restricted_range_types",
	"added_types", "talent_id", "integrated", "special_equipment", "book_id",
]);

// 注意：专名「紫罗兰勇气」与风味引语「承认的勇气」不是规则术语 Grit，不能被替换成「毅力」
const protectName = s => s.replace(/紫罗兰勇气/g, "__VIOLET_COURAGE__").replace(/承认的勇气/g, "__ADMIT_COURAGE__");
const restoreName = s => s.replace(/__VIOLET_COURAGE__/g, "紫罗兰勇气").replace(/__ADMIT_COURAGE__/g, "承认的勇气");

function normalizeStrings(v, key = "") {
	if (typeof v === "string") return SKIP_KEYS.has(key) ? v : restoreName(translateText(protectName(v)));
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
const nk = s => String(s || "").replace(/[’‘]/g, "'");

const norm = normalizeStrings(src);
const PACK = norm.PACK;
const mark = o => ({ ...o, ext: true, pack: PACK });
const validTagIds = new Set(D.tags.map(t => t.id));
const checkTags = (list, ownerId) => {
	for (const t of list || []) {
		if (!validTagIds.has(t.id)) throw new Error(`Unknown tag "${t.id}" on ${ownerId}`);
	}
};

const zh = { makers: {}, frames: {}, cb: {}, talents: {} };

const manufacturers = norm.manufacturers.map(m => {
	claimId(m.id);
	zh.makers[m.id] = m.name;
	return m;
});

const talents = norm.talents.map(t => {
	claimId(t.id);
	const { zh_name, ranks, ...rest } = t;
	if (!zh_name) throw new Error(`Missing zh_name on talent ${t.id}`);
	if (!Array.isArray(ranks) || ranks.length !== 3) throw new Error(`Talent ${t.id} must have 3 ranks`);
	zh.talents[t.name] = {
		name: zh_name,
		desc: `<p><i>${t.description || ""}</i></p>`,
		ranks: ranks.map(rk => {
			if (!rk.html) throw new Error(`Missing html on talent ${t.id} rank ${rk.name}`);
			return { name: rk.name, html: rk.html };
		}),
	};
	return mark({
		...rest,
		ranks: ranks.map(({ html, ...rk }) => rk),
	});
});

const core_bonuses = norm.core_bonuses.map(c => {
	claimId(c.id);
	const { zh_name, html, ...rest } = c;
	if (!zh_name) throw new Error(`Missing zh_name on core bonus ${c.id}`);
	zh.cb[nk(c.name)] = { name: zh_name, html: html || `<p>${c.effect || ""}</p>` };
	return mark(rest);
});

const ownStdIds = new Set(norm.frames.filter(f => !f.variant_of).map(f => f.id));
const frames = norm.frames.map(f => {
	claimId(f.id);
	const { zh_name, ...rest } = f;
	if (!zh_name) throw new Error(`Missing zh_name on frame ${f.id}`);
	if (f.variant_of && !existingFrameIds.has(f.variant_of) && !ownStdIds.has(f.variant_of)) {
		throw new Error(`Unknown variant_of "${f.variant_of}" on ${f.id}`);
	}
	checkTags(f.core_system?.tags, f.id);
	zh.frames[nk(f.name)] = zh_name;
	return mark({
		license_level: 2,
		license_id: f.variant_of || f.id,
		...rest,
	});
});
const stdFrameNameSet = new Set(frames.filter(f => !f.variant_of).map(f => f.name));
const allBundleFrameIds = new Set(frames.map(f => f.id));

const weapons = norm.weapons.map(w => {
	claimId(w.id);
	if (!w.zh_name) throw new Error(`Missing zh_name on weapon ${w.id}`);
	if (w.sp != null && typeof w.sp !== "number") throw new Error(`Non-numeric sp on ${w.id}`);
	checkTags(w.tags, w.id);
	for (const pf of w.profiles || []) {
		if (!pf.name) throw new Error(`Missing profile name on ${w.id}`);
		checkTags(pf.tags, w.id);
	}
	for (const a of w.actions || []) checkTags(a.tags, w.id);
	for (const d of w.deployables || []) checkTags(d.tags, w.id);
	if (w.license && !stdFrameNameSet.has(w.license)) {
		throw new Error(`Unknown Wa.Zal license "${w.license}" on ${w.id}`);
	}
	return mark(w);
});

const systems = norm.systems.map(s => {
	claimId(s.id);
	if (!s.zh_name) throw new Error(`Missing zh_name on system ${s.id}`);
	if (typeof s.sp !== "number") throw new Error(`Non-numeric sp on ${s.id}`);
	checkTags(s.tags, s.id);
	for (const a of s.actions || []) checkTags(a.tags, s.id);
	for (const d of s.deployables || []) checkTags(d.tags, s.id);
	if (s.license && !stdFrameNameSet.has(s.license)) {
		throw new Error(`Unknown Wa.Zal license "${s.license}" on ${s.id}`);
	}
	return mark(s);
});

const mods = norm.mods.map(md => {
	claimId(md.id);
	if (!md.zh_name) throw new Error(`Missing zh_name on mod ${md.id}`);
	if (typeof md.sp !== "number") throw new Error(`Non-numeric sp on ${md.id}`);
	checkTags(md.tags, md.id);
	checkTags(md.added_tags, md.id);
	for (const tid of md.restricted_tags || []) {
		if (!validTagIds.has(tid)) throw new Error(`Unknown restricted_tag "${tid}" on ${md.id}`);
	}
	if (md.frame_only && !allBundleFrameIds.has(md.frame_only)) {
		throw new Error(`Unknown frame_only "${md.frame_only}" on ${md.id}`);
	}
	if (md.license && !stdFrameNameSet.has(md.license)) {
		throw new Error(`Unknown Wa.Zal license "${md.license}" on ${md.id}`);
	}
	return mark(md);
});

// 校验内建装备引用存在且不设 source/license
const allItemMap = new Map([...weapons, ...systems, ...mods].map(x => [x.id, x]));
const checkIntegRefs = (refs, ownerId) => {
	for (const id of refs) {
		const it = allItemMap.get(id);
		if (!it) throw new Error(`Missing integrated item "${id}" on ${ownerId}`);
		if (it.source || it.license) throw new Error(`Integrated item "${id}" should not have source/license`);
	}
};
for (const f of frames) {
	checkIntegRefs([...(f.core_system?.integrated || []), ...(f.traits || []).flatMap(t => t.integrated || [])], f.id);
}
for (const cb of core_bonuses) checkIntegRefs(cb.integrated || [], cb.id);

// 校验每张标准牌照 1–3 级各有恰好 2 件解锁装备
for (const f of frames.filter(x => !x.variant_of)) {
	for (const lv of [1, 2, 3]) {
		const count = [...weapons, ...systems, ...mods].filter(x => x.license === f.name && x.license_level === lv).length;
		if (count !== 2) throw new Error(`License "${f.name}" LL${lv} expected 2 items, got ${count}`);
	}
}

const bundle = { pack: PACK, book_id: norm.BOOK_ID, manufacturers, talents, core_bonuses, frames, weapons, systems, mods, zh };
const serialized = JSON.stringify(bundle);
for (const term of coreV35.spec.terms) {
	if (serialized.includes(term.from)) throw new Error(`Old term "${term.from}" still present in Wa.Zal bundle`);
}

const runtimeSnippet = `// 自动生成，请勿手动编辑：由 tools/build-wfz.js 从 source/expansions/waffenfabrik-zalewski/ 构建。
(function () {
	const B = ${serialized};
	function applyWfz(D) {
		if (!D || D._wfzApplied) return D;
		D._wfzApplied = true;
		D.manufacturers.push(...B.manufacturers);
		D.talents.push(...B.talents);
		D.core_bonuses.push(...B.core_bonuses);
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
		D.mods.push(...B.mods);
		Object.assign(D.zh.makers, B.zh.makers);
		Object.assign(D.zh.frames, B.zh.frames);
		Object.assign(D.zh.cb, B.zh.cb);
		Object.assign(D.zh.talents, B.zh.talents);
		return D;
	}
	if (typeof window !== "undefined") {
		window.LANCER_WFZ = B;
		if (window.LANCER_DATA) applyWfz(window.LANCER_DATA);
	}
	if (typeof module !== "undefined" && module.exports) module.exports = { bundle: B, applyWfz };
})();
`;

const outPath = path.join(ROOT, "assets/js/wfz-data.js");
fs.writeFileSync(outPath, runtimeSnippet, "utf8");
console.log(`Built ${outPath} (${(runtimeSnippet.length / 1024).toFixed(1)} KB)`);
console.log(`  Manufacturers: ${manufacturers.length}`);
console.log(`  Talents: ${talents.length}`);
console.log(`  Core Bonuses: ${core_bonuses.length}`);
console.log(`  Frames: ${frames.length} (${frames.filter(f => !f.variant_of).length} standard + ${frames.filter(f => f.variant_of).length} variant)`);
console.log(`  Weapons: ${weapons.length} (${weapons.filter(w => !w.source).length} integrated + ${weapons.filter(w => w.source).length} licensed)`);
console.log(`  Systems: ${systems.length} (${systems.filter(s => !s.source).length} CB-integrated + ${systems.filter(s => s.source).length} licensed)`);
console.log(`  Mods: ${mods.length} (${mods.filter(md => md.frame_only).length} frame-only + ${mods.filter(md => md.source).length} licensed)`);

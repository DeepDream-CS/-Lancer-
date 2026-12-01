#!/usr/bin/env node
"use strict";
// 构建脚本：校验 source/expansions/stellar-codex/ 并生成独立运行时数据文件 assets/js/stellar-codex-data.js。
// 加载时自动并入 window.LANCER_DATA（不改动 assets/js/data.js 原始文件，并将全部 20 台变体骨架紧随所属原骨架家族末尾插入）。

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const coreV35 = require("./core-v35");

const ROOT = path.join(__dirname, "..");
const src = require("../source/expansions/stellar-codex");

// 加载全部既有数据与异域包，校验 ID 零冲突、所有标签与基础骨架合法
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
	"assets/js/wfz-data.js",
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

// 保护风味引文「勇气真正地」不被勇气->毅力误替换
const PROTECT_QUOTE = "__SC_KEEP_COURAGE_QUOTE__";
const prePairs = [
	["勇气真正地", PROTECT_QUOTE],
	["轻掩护", "软性掩护"],
	["重掩护", "硬性掩护"],
	["匿迹", "躲藏"],
	["瀑布失控", "层流"],
	["炉心熔解", "反应堆熔毁"],
	["加农炮", "大炮"],
	["杂兵", "低等兵"],
	["执照", "牌照"],
	["哈里森军械库", "哈里逊兵工厂"],
	["骨架特性", "骨架特征"],
];
const v35Pairs = [
	...coreV35.spec.terms.map(t => [t.from, t.to]),
	["勇气加值", "毅力"],
	["勇气", "毅力"],
	["定身", "固定"],
	["眩晕", "晕眩"],
	["震慑", "晕眩"],
	["强韧", "毅力"],
	["攻击骰", "攻击掷骰"],
	["挂载位", "挂载点"],
	["散弹枪", "霰弹枪"],
	["完全修理", "全面维修"],
	["完全修复", "全面维修"],
	["完整修复", "全面维修"],
	["伙伴礼宾单元", "伙伴/礼宾单元"],
];
const preTranslate = coreV35.translator(prePairs);
const mainTranslate = coreV35.translator(v35Pairs);
const translateText = s => mainTranslate(preTranslate(s)).replaceAll(PROTECT_QUOTE, "勇气真正地");

const SKIP_KEYS = new Set([
	"id", "name", "en_name", "source", "license", "license_id", "variant_of", "mount", "type", "types",
	"activation", "recall", "redeploy", "use", "frequency", "color",
	"allowed_types", "allowed_sizes", "allowed_damage_types",
	"restricted_types", "restricted_sizes", "restricted_tags", "restricted_range_types",
	"added_types", "integrated", "book_id", "frame_only",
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

const nk = s => String(s || "").replace(/[’‘]/g, "'");
const claimId = id => {
	if (!id) throw new Error("Missing id");
	if (existingIds.has(id)) throw new Error(`Duplicate id: ${id}`);
	existingIds.add(id);
};

const norm = normalizeStrings(src);
const PACK = norm.PACK;
const mark = o => ({ ...o, ext: true, pack: PACK });

const newTags = (norm.tags || []).map(t => {
	claimId(t.id);
	return t;
});
const validTagIds = new Set([...D.tags.map(t => t.id), ...newTags.map(t => t.id)]);
const checkTags = (list, ownerId) => {
	for (const t of list || []) {
		if (!validTagIds.has(t.id)) throw new Error(`Unknown tag "${t.id}" on ${ownerId}`);
	}
};

const zh = { frames: {}, cb: {} };

const core_bonuses = norm.core_bonuses.map(c => {
	claimId(c.id);
	const { zh_name, html, ...rest } = c;
	if (!zh_name) throw new Error(`Missing zh_name on core bonus ${c.id}`);
	checkTags(c.tags, c.id);
	zh.cb[nk(c.name)] = { name: zh_name, html: html || `<p>${c.effect || ""}</p>` };
	return mark(rest);
});

const pilot_gear = norm.pilot_gear.map(g => {
	claimId(g.id);
	if (!g.zh_name) throw new Error(`Missing zh_name on pilot_gear ${g.id}`);
	if (!["Armor", "Weapon", "Gear"].includes(g.type)) throw new Error(`Invalid pilot_gear type "${g.type}" on ${g.id}`);
	checkTags(g.tags, g.id);
	return mark(g);
});

const weapons = norm.weapons.map(w => {
	claimId(w.id);
	if (!w.zh_name) throw new Error(`Missing zh_name on weapon ${w.id}`);
	checkTags(w.tags, w.id);
	return mark(w);
});

const frames = norm.frames.map(f => {
	claimId(f.id);
	const { zh_name, ...rest } = f;
	if (!zh_name) throw new Error(`Missing zh_name on frame ${f.id}`);
	if (!f.variant_of || !existingFrameIds.has(f.variant_of)) {
		throw new Error(`Invalid variant_of "${f.variant_of}" on ${f.id}`);
	}
	if (!f.pdf_page || f.pdf_page <= 0) throw new Error(`Missing pdf_page on frame ${f.id}`);
	zh.frames[nk(f.name)] = zh_name;
	return mark(rest);
});

// 检查全部内建引用均有效
const allItemIds = new Set([...D.weapons.map(w => w.id), ...D.systems.map(s => s.id), ...weapons.map(w => w.id)]);
for (const f of frames) {
	for (const id of [...(f.core_system?.integrated || []), ...(f.traits || []).flatMap(t => t.integrated || [])]) {
		if (!allItemIds.has(id)) throw new Error(`Unknown integrated item "${id}" on frame ${f.id}`);
	}
}

const bundle = {
	pack: PACK,
	book_id: norm.BOOK_ID,
	tags: newTags,
	core_bonuses,
	pilot_gear,
	frames,
	weapons,
	zh,
};

const outPath = path.join(ROOT, "assets/js/stellar-codex-data.js");
const code = `// 自动生成，请勿手动编辑：由 tools/build-stellar-codex.js 从 source/expansions/stellar-codex/*.js 构建。
(function () {
	"use strict";
	const D = window.LANCER_DATA;
	if (!D) return;
	const SC = ${JSON.stringify(bundle)};
	const hasId = (arr, id) => arr.some(x => x.id === id);
	for (const t of SC.tags) if (!hasId(D.tags, t.id)) D.tags.push(t);
	for (const c of SC.core_bonuses) if (!hasId(D.core_bonuses, c.id)) D.core_bonuses.push(c);
	for (const g of SC.pilot_gear) if (!hasId(D.pilot_gear, g.id)) D.pilot_gear.push(g);
	for (const w of SC.weapons) if (!hasId(D.weapons, w.id)) D.weapons.push(w);
	// 全部 20 台变体骨架紧随对应原骨架家族末尾插入，不拆散原牌照家族
	for (const f of SC.frames) {
		if (hasId(D.frames, f.id)) continue;
		const idx = D.frames.findIndex(x => x.id === f.variant_of);
		if (idx >= 0) {
			let insertAt = idx + 1;
			while (insertAt < D.frames.length && D.frames[insertAt].variant_of === f.variant_of) insertAt++;
			D.frames.splice(insertAt, 0, f);
		} else {
			D.frames.push(f);
		}
	}
	Object.assign(D.zh.frames, SC.zh.frames);
	Object.assign(D.zh.cb, SC.zh.cb);
	window.LANCER_STELLAR_CODEX = SC;
})();
`;

fs.writeFileSync(outPath, code, "utf8");

// 检查无残留旧译（排除专有保护短语「勇气真正地」）
const stripped = code.replace(/勇气真正地/g, "");
for (const bad of ["定身", "眩晕", "震慑", "强韧", "攻击骰", "挂载位", "散弹枪", "勇气", "轻掩护", "重掩护", "匿迹", "瀑布失控", "炉心熔解", "加农炮", "杂兵", "执照", "完全修理", "完全修复", "完整修复", "伙伴礼宾单元", "擒抱", "短休", "长休", "巴罗尔", "德雷克", "鬼面天蛾", "丧服蝶", "白女巫", "九头蛇", "哈里森军械库"]) {
	if (stripped.includes(bad)) throw new Error(`Banned old term "${bad}" found in ${outPath}`);
}

console.log(`Built ${outPath} (${(Buffer.byteLength(code, "utf8") / 1024).toFixed(1)} KB)`);
console.log(`  Tags: ${newTags.length}`);
console.log(`  Core Bonuses: ${core_bonuses.length} (${core_bonuses.filter(c => !c.counts_as_exotic).length} Big Four + ${core_bonuses.filter(c => c.counts_as_exotic).length} GMS Exotic)`);
console.log(`  Pilot Gear & Pets: ${pilot_gear.length} (${pilot_gear.filter(g => !g.pet).length} gear + ${pilot_gear.filter(g => g.pet).length} pets)`);
console.log(`  Alt Frames: ${frames.length} (IPS-N ${frames.filter(f => f.source === "IPS-N").length}, SSC ${frames.filter(f => f.source === "SSC").length}, HORUS ${frames.filter(f => f.source === "HORUS").length}, HA ${frames.filter(f => f.source === "HA").length})`);
console.log(`  Integrated Weapons: ${weapons.length}`);

#!/usr/bin/env node
"use strict";
// 构建脚本：将 source/exotics/{packs,official,thirdparty-a,thirdparty-b}.js
// 经核心规则书 v3.5 术语校准与完整性校验，生成 assets/js/exotics-data.js。
// 绝不修改 assets/js/data.js（保持现有核心数据哈希与全部扩展测试 100% 不变）。

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const coreV35 = require("./core-v35");

const ROOT = path.join(__dirname, "..");
const packs = require("../source/exotics/packs");
const partOfficial = require("../source/exotics/official");
const partThirdA = require("../source/exotics/thirdparty-a");
const partThirdB = require("../source/exotics/thirdparty-b");
const partStellarCodex = require("../source/exotics/stellar-codex");

// 加载现有 data.js 以校验 ID 零冲突、所有标准标签合法
const dataCtx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "assets/js/data.js"), "utf8"), dataCtx);
const D = dataCtx.window.LANCER_DATA;
const coreTagIds = new Set(D.tags.map(t => t.id));
const existingIds = new Set([
	...D.frames.map(x => x.id),
	...D.weapons.map(x => x.id),
	...D.systems.map(x => x.id),
	...D.mods.map(x => x.id),
	...D.pilot_gear.map(x => x.id),
	...D.core_bonuses.map(x => x.id),
	...D.talents.map(x => x.id),
]);

const packMap = Object.fromEntries(packs.map(p => [p.id, p]));

// 术语校准器：沿用 source/core-v35-overrides.json 的通用术语表 + 补充异域 PDF 常见旧译
const v35Pairs = [
	...coreV35.spec.terms.map(t => [t.from, t.to]),
	["定身", "固定"],
	["眩晕", "晕眩"],
	["强韧", "毅力"],
	["攻击骰", "攻击掷骰"],
	["挂载位", "挂载点"],
	["散弹枪", "霰弹枪"],
	["芎晓礼", "熊晓礼"],
	["刀剑法则", "刀剑律法"],
	["完全修理", "全面维修"],
	["可部署", "可展开"],
	["伙伴礼宾单元", "伙伴/礼宾单元"],
];
const translateText = coreV35.translator(v35Pairs);
const SKIP_KEYS = new Set(["id", "name", "pack", "mount", "type", "types", "activation", "frequency", "subtype", "exotic_group", "exotic_pair_same_mount", "allowed_types", "allowed_sizes", "allowed_damage_types", "restricted_types", "restricted_sizes", "source_book", "en", "group"]);

function normalizeStrings(v, key = "") {
	if (typeof v === "string") {
		if (SKIP_KEYS.has(key)) return v;
		return translateText(v);
	}
	if (Array.isArray(v)) return v.map(x => normalizeStrings(x, key));
	if (v && typeof v === "object") {
		const out = {};
		for (const [k, val] of Object.entries(v)) out[k] = normalizeStrings(val, k);
		return out;
	}
	return v;
}

function mergeCategory(kind, ...lists) {
	const out = [];
	for (const list of lists) {
		for (const raw of list || []) {
			const pk = packMap[raw.pack];
			if (!pk) throw new Error(`Unknown pack "${raw.pack}" on ${raw.id}`);
			const item = normalizeStrings(raw);
			item.exotic = true; // 标识来源于「④ 异域奖励」体系
			item.source = pk.official ? "EXOTIC" : "EXOTIC_3P";
			item.pack_name = pk.name;
			item.official = !!pk.official;
			if (item.counts_as_exotic === undefined) {
				item.counts_as_exotic = (item.tags || []).some(t => t.id === "tg_exotic");
			}
			// 校验标签（允许携带自带 name 的自定义标签如 重量X）
			for (const t of item.tags || []) {
				if (!coreTagIds.has(t.id) && !t.name) {
					throw new Error(`Unknown tag "${t.id}" on ${item.id}`);
				}
			}
			// 校验 ID 唯一性（不能与 data.js 冲突，也不能在异域库内重复）
			if (existingIds.has(item.id)) {
				throw new Error(`ID collision with data.js: ${item.id}`);
			}
			existingIds.add(item.id);
			out.push(item);
		}
	}
	return out;
}

const data = {
	packs,
	weapons: mergeCategory("weapons", partOfficial.weapons, partThirdA.weapons, partThirdB.weapons, partStellarCodex.weapons),
	systems: mergeCategory("systems", partOfficial.systems, partThirdA.systems, partThirdB.systems, partStellarCodex.systems),
	mods: mergeCategory("mods", partOfficial.mods, partThirdA.mods, partThirdB.mods, partStellarCodex.mods),
	pilot_gear: mergeCategory("pilot_gear", partOfficial.pilot_gear, partThirdA.pilot_gear, partThirdB.pilot_gear, partStellarCodex.pilot_gear),
};

// 校验成对武器互指有效
const weaponIds = new Set(data.weapons.map(w => w.id));
for (const w of data.weapons) {
	if (w.exotic_pair_same_mount && !weaponIds.has(w.exotic_pair_same_mount)) {
		throw new Error(`Invalid exotic_pair_same_mount on ${w.id}: ${w.exotic_pair_same_mount}`);
	}
}

const outPath = path.join(ROOT, "assets/js/exotics-data.js");
const banner = "// 自动生成，请勿手动编辑：由 tools/build-exotics.js 从 source/exotics/*.js 构建。\n";
fs.writeFileSync(outPath, banner + "window.LANCER_EXOTICS = " + JSON.stringify(data) + ";\n", "utf8");

const total = data.weapons.length + data.systems.length + data.mods.length + data.pilot_gear.length;
const nhpCount = data.systems.filter(s => s.is_nhp).length;
console.log(`Built ${outPath}`);
console.log(`  Packs: ${data.packs.length} (${data.packs.filter(p => p.official).length} official, ${data.packs.filter(p => !p.official).length} third-party)`);
console.log(`  Weapons: ${data.weapons.length}`);
console.log(`  Systems: ${data.systems.length} (incl. ${nhpCount} Exotic NHPs)`);
console.log(`  Mods: ${data.mods.length}`);
console.log(`  Pilot Gear: ${data.pilot_gear.length}`);
console.log(`  TOTAL: ${total} entries`);

"use strict";

// 构建扩展展示库独立运行时数据 assets/js/showcase-data.js（设置 window.LANCER_SHOWCASE）。
// 完全独立于正式车卡器 window.LANCER_DATA 与 window.LANCER_EXOTICS，
// 负责 v3.5 术语校准、图片路径存在性校验、禁词扫描与分册汇总计数。

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "assets", "js", "showcase-data.js");
const books = require("../source/showcase/books");

// v3.5 术语校准（保护风味引文「勇气真正地」不被错改为「毅力真正地」）
const QUOTE_PROTECT = "__SC_QUOTE_COURAGE__";
const V35_REPLACEMENTS = [
	[/勇气真正地/g, QUOTE_PROTECT],
	[/轻掩护/g, "软性掩护"],
	[/重掩护/g, "硬性掩护"],
	[/躲藏（Hidden）/g, "匿迹（Hidden）"],
	[/防备（Brace）/g, "受身（Brace）"],
	[/瀑布失控/g, "层流"],
	[/反应堆熔毁/g, "炉心熔解"],
	[/眩晕瀑流炮/g, "晕眩瀑流炮"],
	[/加农炮/g, "大炮"],
	[/杂兵/g, "低等兵"],
	[/执照/g, "牌照"],
	[/哈里森军械库/g, "哈里逊兵工厂"],
	[/哈里森兵工厂/g, "哈里逊兵工厂"],
	[/哈里森/g, "哈里逊"],
	[/过度杀伤/g, "杀绝"],
	[/过量杀伤/g, "杀绝"],
	[/完全维修/g, "全面维修"],
	[/通用兼容/g, "寰宇兼容"],
	[/脱离接触（Disengage）/g, "脱离（Disengage）"],
	[/暮翼/g, "珠弄蝶"],
	[/鬼面天蛾/g, "鬼面蛾"],
	[/丧服蝶/g, "黄蛱蝶"],
	[/白女巫/g, "白巫蛾"],
	[/德雷克/g, "德瑞克"],
	[/九头蛇/g, "多头蛇"],
	[/巴罗尔/g, "炎魔"],
	[/巴尔巴罗萨/g, "巴巴罗萨"],
	[new RegExp(QUOTE_PROTECT, "g"), "勇气真正地"],
];

function calibrateStr(s) {
	if (typeof s !== "string") return s;
	let out = s;
	for (const [re, rep] of V35_REPLACEMENTS) out = out.replace(re, rep);
	return out;
}

function calibrateDeep(val) {
	if (typeof val === "string") return calibrateStr(val);
	if (Array.isArray(val)) return val.map(calibrateDeep);
	if (val && typeof val === "object") {
		const out = {};
		for (const [k, v] of Object.entries(val)) {
			// 跳过文件路径与英文原文键名
			if (k === "image" || k === "cover_image" || k === "id" || k === "slug" || k === "base_frame_id") {
				out[k] = v;
			} else {
				out[k] = calibrateDeep(v);
			}
		}
		return out;
	}
	return val;
}

const BANNED = ["轻掩护", "重掩护", "躲藏（Hidden）", "防备（Brace）", "脱离接触", "瀑布失控", "反应堆熔毁", "加农炮", "杂兵", "执照", "哈里森军械库", "哈里森", "过度杀伤", "过量杀伤", "完全维修", "通用兼容", "暮翼", "鬼面天蛾", "丧服蝶", "白女巫", "德雷克", "九头蛇", "巴罗尔", "巴尔巴罗萨", "眩晕瀑流炮", "定身", "擒抱", "打出暴击"];

function build() {
	const outBooks = [];
	const seenBookIds = new Set();

	for (const raw of books) {
		if (!raw.id || seenBookIds.has(raw.id)) throw new Error(`Duplicate or missing showcase book id: ${raw.id}`);
		seenBookIds.add(raw.id);

		const bk = calibrateDeep(raw);
		const frames = bk.frames || [];
		const core_bonuses = bk.core_bonuses || [];
		const exotics = bk.exotics || { weapons: [], systems: [], mods: [], pilot_gear: [] };
		const pilot_gear = bk.pilot_gear || [];
		const licenses = bk.licenses || [];
		const talents = bk.talents || [];
		const tags = bk.tags || [];
		const downtime_actions = bk.downtime_actions || [];
		const manufacturers = bk.manufacturers || [];
		const extra_rules = bk.extra_rules || [];

		// 校验立绘与封面图片真实存在
		const imgPaths = [bk.cover_image, ...frames.map(f => f.image)].filter(Boolean);
		for (const rel of imgPaths) {
			const abs = path.join(ROOT, rel);
			if (!fs.existsSync(abs)) throw new Error(`Missing showcase image for book ${bk.id}: ${rel}`);
		}

		// 校验 ID 唯一性
		const itemIds = new Set();
		const checkIds = (arr, label) => {
			for (const x of arr || []) {
				if (!x.id) throw new Error(`Missing id in ${bk.id}.${label}`);
				if (itemIds.has(x.id)) throw new Error(`Duplicate id in ${bk.id}.${label}: ${x.id}`);
				itemIds.add(x.id);
			}
		};
		checkIds(frames, "frames");
		checkIds(core_bonuses, "core_bonuses");
		checkIds(exotics.weapons, "exotics.weapons");
		checkIds(exotics.systems, "exotics.systems");
		checkIds(exotics.mods, "exotics.mods");
		checkIds(exotics.pilot_gear, "exotics.pilot_gear");
		checkIds(pilot_gear, "pilot_gear");
		checkIds(talents, "talents");
		checkIds(downtime_actions, "downtime_actions");
		checkIds(extra_rules, "extra_rules");
		for (const f of frames) checkIds(f.license_gear, `frames[${f.id}].license_gear`);

		const exoticCount = (exotics.weapons?.length || 0) + (exotics.systems?.length || 0) + (exotics.mods?.length || 0) + (exotics.pilot_gear?.length || 0);
		const licenseGearCount = frames.reduce((n, f) => n + (f.license_gear?.length || 0), 0);
		bk.counts = {
			frames: frames.length,
			license_gear: licenseGearCount,
			core_bonuses: core_bonuses.length,
			exotics: exoticCount,
			exotic_weapons: exotics.weapons?.length || 0,
			exotic_systems: exotics.systems?.length || 0,
			exotic_mods: exotics.mods?.length || 0,
			pilot_gear: pilot_gear.length,
			pets: pilot_gear.filter(g => g.pet).length,
			downtime_actions: downtime_actions.length,
			licenses: licenses.length,
			talents: talents.length,
			manufacturers: manufacturers.length,
			tags: tags.length,
			extra_rules: extra_rules.length,
		};

		// 禁词校验
		const serialized = JSON.stringify(bk);
		for (const term of BANNED) {
			if (serialized.includes(term)) throw new Error(`Banned non-v3.5 term "${term}" found in showcase book ${bk.id}`);
		}
		if (bk.id === "stellar_codex" && !serialized.includes("勇气真正地")) {
			throw new Error("Protected quote 「勇气真正地」 was accidentally altered in stellar_codex");
		}

		outBooks.push(bk);
	}

	const payload = {
		version: 1,
		books: outBooks,
	};

	const banner =
		"\"use strict\";\n" +
		"// 扩展展示库（仅阅览分享 · 不纳入正式车卡器选项）运行时数据包\n" +
		"// 由 tools/build-showcase.js 自 source/showcase/* 自动构建并经 v3.5 术语校准，请勿手改。\n";
	const output = `${banner}window.LANCER_SHOWCASE = ${JSON.stringify(payload)};\n`;
	fs.writeFileSync(OUT, output, "utf8");

	console.log(`Built ${OUT} (${(Buffer.byteLength(output, "utf8") / 1024).toFixed(1)} KB)`);
	for (const bk of outBooks) {
		const c = bk.counts;
		console.log(`  Book [${bk.id}] ${bk.name}: ${c.frames} frames (${c.license_gear} lic items), ${c.core_bonuses} CBs, ${c.talents} talents, ${c.exotics} exotics (${c.exotic_weapons}W/${c.exotic_systems}S/${c.exotic_mods}M), ${c.pilot_gear} pilot gear (${c.pets} pets), ${c.downtime_actions} downtime, ${c.tags} tags${c.extra_rules ? `, ${c.extra_rules} extra rules` : ""}`);
	}
}

build();

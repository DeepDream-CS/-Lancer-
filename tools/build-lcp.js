"use strict";
// 生成 Foundry VTT「LANCER」系统可导入的内容包（LCP，v2 格式），共两个：
//   扩展内容  dist/fvtt/lancer-cn-expansions.lcp  核对表 docs/FVTT-LCP-AUDIT.md
//   核心规则书 dist/fvtt/lancer-cn-core.lcp        核对表 docs/FVTT-LCP-CORE-AUDIT.md
// 用法：node tools/build-lcp.js [ext|core]（不带参数时两个都生成）
//
// 数据来源：
// - assets/js/data.js（先运行 node tools/build-data.js）。扩展包取带 ext 的条目，核心包取其余条目。
// - source/fvtt/official/：Foundry 系统自带的官方补充书数据快照；source/fvtt/core/：Foundry 用的 lancer-data 快照。
//   版本均与 foundryvtt-lancer 的 package-lock 一致。
// - source/fvtt/official-map.json：扩展条目 id → 官方补充书条目 id。核心条目 id 与 lancer-data 相同。
//
// 覆盖官方条目时以官方记录为底（保留 Foundry 能自动化的动作、部署物、计数器、加值、主动效果），
// 换成车卡器的中文文本与数值；导入时覆盖英文版。核心包只采用车卡器有意改过的数值（v3.5 修正等），
// 其余数值沿用 Foundry 的 lancer-data，避免车卡器较旧的数据副本把新版勘误改回去。
// 未映射的扩展条目按车卡器数据转换为新条目。Foundry 无法自动处理的车卡器规则写进条目说明，供 GM 手动处理。

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const zlib = require("zlib");

const ROOT = path.join(__dirname, "..");
const FVTT = path.join(ROOT, "source", "fvtt");
const MAP_FILE = path.join(FVTT, "official-map.json");
const TP_PACKS_FILE = path.join(FVTT, "thirdparty-packs.json");
const TP_MAP_FILE = path.join(FVTT, "thirdparty-map.json");
const SOURCE_ALIASES = { WAZAL: "WA.ZAL", MFC: "MFECANE", DOWNFALL: "DFG", "MO & S": "MO&S" };
const TAG_ALIASES = {
	"DeadRings_tags_keen_{val}": "tg_dr_keen",
	"DeadRings_tags_exceed_{val}": "tg_dr_exceed",
	"DeadRings_tags_recoil": "tg_dr_recoil",
	"fgto_rhythm_tag": "tg_ode_rhythm",
};

const KINDS = ["frames", "weapons", "systems", "mods", "core_bonuses", "talents", "pilot_gear"];
const EXT_KINDS = [...KINDS, "tags"];
const CORE_KINDS = [...KINDS, "skills", "tags"];

const PACKS = {
	ext: {
		lcp: "lancer-cn-expansions.lcp", audit: "FVTT-LCP-AUDIT.md", todo: "zh-overrides.todo.json",
		overrides: "zh-overrides.json", baseDirs: ["official"], kinds: EXT_KINDS, select: x => x.ext,
		manifest: {
			name: "枪骑兵简易车卡器：扩展内容（中文）", author: "DeepDream-CS", version: "1.10.0",
			description: "简易车卡器收录的扩展骨架、装备、天赋、核心奖励、全部 12 本第三方扩展包（GMS 危机核心、第六之声、格林父子公司、短环带实地指南、星际公司、扎莱夫斯基兵工厂、姆费卡内、新狂野西部、死环、特尔克机甲与科技、奥德翁实地指南、阈限空间实地指南）、异域装备与异域 NHP（中文），以及官方模组与第三方书的 NPC 职业、模板与特性。官方补充书条目会覆盖 Foundry 自带的英文版；其余为新增内容。",
		},
	},
	core: {
		lcp: "lancer-cn-core.lcp", audit: "FVTT-LCP-CORE-AUDIT.md", todo: "zh-overrides-core.todo.json",
		overrides: "zh-overrides-core.json", baseDirs: ["core"], kinds: CORE_KINDS, select: x => !x.ext,
		manifest: {
			name: "枪骑兵简易车卡器：核心规则书（中文）", author: "DeepDream-CS", version: "1.1.3",
			description: "核心规则书的骨架、装备、天赋、核心奖励、驾驶员装备、技能与标签，以及 NPC 职业、模板与特性（中文，译名依 v3.5 规则书）。导入后覆盖 Foundry 核心数据的英文版。",
		},
	},
};
const MANIFEST = PACKS.ext.manifest;

// 与 foundryvtt-lancer v3.1.3 src/module/enums.ts 一致；test-lcp.js 也用这些值校验
const ENUM = {
	activation: ["None", "Passive", "Quick", "Quick Tech", "Invade", "Full", "Full Tech", "Other", "Reaction", "Protocol", "Free"],
	period: ["Turn", "Round", "Encounter", "Scene", "Mission", "Unlimited"],
	// mech_weapon.ts 的 size 字段另外接受 "Ship-class"（巴巴罗萨内建武器）
	weaponSize: ["Auxiliary", "Main", "Heavy", "Superheavy", "Ship-class"],
	weaponType: ["Rifle", "Cannon", "Launcher", "CQB", "Nexus", "Melee"],
	systemType: ["System", "AI", "Shield", "Deployable", "Drone", "Tech", "Armor", "Flight System", "Integrated", "Mod"],
	mount: ["Main", "Heavy", "Aux/Aux", "Aux", "Main/Aux", "Flex", "Integrated", "Superheavy"],
	mechType: ["Balanced", "Artillery", "Striker", "Controller", "Support", "Defender", "Specialty"],
	damage: ["Kinetic", "Energy", "Explosive", "Heat", "Burn", "Variable"],
	range: ["Range", "Threat", "Thrown", "Line", "Cone", "Blast", "Burst"],
};

// 车卡器独有字段：不写进 LCP（需要说明的会先转成文字）
const BUILDER_ONLY = ["ext", "pack", "zh_name", "maker_note", "variant_of", "no_grit_hp", "no_license", "required_core_bonus",
	"talent_item", "talent_id", "talent_rank", "professional_license", "select_profile", "max_mods", "mod_sp_discount",
	"stack_tags", "restricted_types", "types", "efficient", "special_equipment", "reference_image",
	"exotic", "pack_name", "official", "counts_as_exotic", "is_nhp", "exotic_group", "exotic_pair_same_mount",
	"pdf_page", "no_aoe", "allowed_damage_types", "exclusive_pilot_weapon", "madrigal_sub", "madrigal_suit", "no_bonus_damage"];

// 显示在 Foundry 里的文字字段
const TEXT_FIELDS = ["description", "effect", "on_hit", "on_crit", "on_attack", "terse", "mounted_effect", "detail", "trigger", "init",
	"passive_name", "passive_effect", "active_name", "active_effect"];

const clone = x => JSON.parse(JSON.stringify(x));
const strip = s => String(s || "").replace(/<[^>]+>/g, "");

function loadThirdPartyPacks() {
	if (!fs.existsSync(TP_PACKS_FILE)) return [];
	const raw = JSON.parse(fs.readFileSync(TP_PACKS_FILE, "utf8"));
	return Array.isArray(raw.packs) ? raw.packs : [];
}

function loadThirdPartyMap() {
	if (!fs.existsSync(TP_MAP_FILE)) return {};
	const raw = JSON.parse(fs.readFileSync(TP_MAP_FILE, "utf8"));
	delete raw._说明;
	return raw;
}

function loadBuilderData(includeThirdParty = false) {
	const ctx = { window: {} };
	vm.createContext(ctx);
	vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/js/data.js"), "utf8"), ctx);
	const D = ctx.window.LANCER_DATA;
	const tpItemIds = new Set();
	if (includeThirdParty) {
		const before = Object.fromEntries(EXT_KINDS.map(k => [k, new Set((D[k] || []).map(x => x.id))]));
		for (const p of loadThirdPartyPacks()) {
			if (!p.dataFile) continue;
			const f = path.join(ROOT, "assets/js", p.dataFile);
			if (!fs.existsSync(f)) throw new Error(`找不到第三方扩展数据包：assets/js/${p.dataFile}`);
			vm.runInContext(fs.readFileSync(f, "utf8"), ctx);
		}
		for (const k of EXT_KINDS) {
			for (const x of D[k] || []) if (x?.id && !before[k].has(x.id)) tpItemIds.add(x.id);
		}
	}
	return { D, tpItemIds };
}

function loadExoticsData() {
	const f = path.join(ROOT, "assets/js/exotics-data.js");
	if (!fs.existsSync(f)) return { packs: [], weapons: [], systems: [], mods: [], pilot_gear: [] };
	const ctx = { window: {} };
	vm.createContext(ctx);
	vm.runInContext(fs.readFileSync(f, "utf8"), ctx);
	return ctx.window.LANCER_EXOTICS || { packs: [], weapons: [], systems: [], mods: [], pilot_gear: [] };
}

// 官方 / 第三方数据快照：baseDir 下若有 package.json 或 lcp_manifest.json 就是单个数据包（core），否则每个子目录是一个补充书（official / thirdparty）
function loadOfficial(baseDir, kinds, packNames = null) {
	const byKind = Object.fromEntries(kinds.map(k => [k, new Map()]));
	const packs = [];
	const root = path.join(FVTT, baseDir);
	if (!fs.existsSync(root)) return { byKind, packs };
	const allow = packNames ? new Set(packNames) : null;
	const dirs = fs.existsSync(path.join(root, "package.json")) ? [root]
		: fs.readdirSync(root).sort().filter(d => !allow || allow.has(d)).map(d => path.join(root, d)).filter(d => fs.statSync(d).isDirectory());
	for (const dir of dirs) {
		const pack = path.basename(dir);
		const metaFile = fs.existsSync(path.join(dir, "package.json")) ? "package.json" : "lcp_manifest.json";
		const meta = fs.existsSync(path.join(dir, metaFile)) ? JSON.parse(fs.readFileSync(path.join(dir, metaFile), "utf8")) : { name: pack, version: "" };
		packs.push({ pack, ...meta });
		for (const k of kinds) {
			const f = path.join(dir, k + ".json");
			if (!fs.existsSync(f)) continue;
			// Foundry 会剔除 COMP/CON 的 missing_ 占位条目
			for (const rec of JSON.parse(fs.readFileSync(f, "utf8"))) if (!String(rec.id).startsWith("missing_")) byKind[k].set(rec.id, { rec, pack });
		}
	}
	return { byKind, packs };
}

// 车卡器的 lancer-data 原始副本：用于判断 data.js 中哪些数值是车卡器有意改过的
function loadRaw(kinds) {
	const raw = {};
	for (const k of kinds) {
		const f = path.join(ROOT, "source/lancer-data", k + ".json");
		raw[k] = new Map(fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")).map(x => [x.id, x]) : []);
	}
	return raw;
}

function loadMap() {
	const raw = JSON.parse(fs.readFileSync(MAP_FILE, "utf8"));
	delete raw._说明;
	return raw;
}

// 手工补译：{ "<LCP 中的条目 id>": { "<字段路径，如 actions[0].detail>": "中文" } }
function loadOverrides(file) {
	const f = path.join(FVTT, file);
	if (!fs.existsSync(f)) return {};
	const raw = JSON.parse(fs.readFileSync(f, "utf8"));
	delete raw._说明;
	return raw;
}

// 风味文本（tools/build-equipment-lore.js 生成），按车卡器 id 索引
function loadLore() {
	const f = path.join(ROOT, "assets/js/equipment-lore.js");
	if (!fs.existsSync(f)) return {};
	const ctx = { window: {} };
	vm.createContext(ctx);
	vm.runInContext(fs.readFileSync(f, "utf8"), ctx);
	return ctx.window.LANCER_LORE?.items || {};
}

const pathParts = p => p.replace(/\[(\d+)\]/g, ".$1").split(".").filter(Boolean);
function getPath(o, p) { return pathParts(p).reduce((x, k) => (x == null ? undefined : x[k]), o); }
function setPath(o, p, v) {
	const parts = pathParts(p);
	const last = parts.pop();
	const parent = parts.reduce((x, k) => (x == null ? undefined : x[k]), o);
	if (parent == null || !(last in parent)) return false;
	parent[last] = v;
	return true;
}

// 车卡器的说明块（.blk）在 Foundry 里没有样式，换成普通段落
function html(s) {
	if (typeof s !== "string") return s;
	return s
		.replace(/<div class="blk-h">([\s\S]*?) <span class="muted">([\s\S]*?)<\/span><\/div>/g, (_, n, m) => `<p><b>${n.trim()}</b>${m.trim() ? `（${m.trim()}）` : ""}</p>`)
		.replace(/<div class="blk">/g, "<div>");
}

function freqOk(f) {
	if (f == null || f === "" || f === "Unlimited") return true;
	const m = String(f).trim().match(/(\d)+\s*\/\s*(.*)/);
	if (!m) return false;
	const p = m[2];
	return ENUM.period.includes(p[0].toUpperCase() + p.slice(1));
}

function build(packId = "ext") {
	const P = PACKS[packId];
	const isCore = packId === "core";
	const kinds = P.kinds;
	const { D, tpItemIds } = loadBuilderData(!isCore);
	const EXO = isCore ? { packs: [], weapons: [], systems: [], mods: [], pilot_gear: [] } : loadExoticsData();
	const { byKind: OFF, packs } = loadOfficial(P.baseDirs[0], kinds);
	const tpPackCfg = isCore ? [] : loadThirdPartyPacks();
	const { byKind: TP, packs: tpPacks } = isCore ? { byKind: {}, packs: [] } : loadOfficial("thirdparty", kinds, tpPackCfg.map(p => p.snapshot));
	const MAP = isCore ? {} : loadMap();
	const TPMAP = isCore ? {} : loadThirdPartyMap();
	const ALL_MAP = { ...MAP, ...TPMAP };
	const RAW = isCore ? loadRaw(kinds) : null;
	const OVERRIDES = {
		...loadOverrides(P.overrides),
		...(isCore ? {} : loadOverrides("zh-overrides-thirdparty.json")),
	};
	const LORE = loadLore();
	const Z = D.zh;
	const coreTagIds = new Set((D.tags || []).map(t => t.id));
	const customExoticTags = new Map();
	const nk = s => String(s || "").replace(/’/g, "'");
	const CJK = /[㐀-鿿]/;
	const audit = { overlaid: [], thirdpartyOverlaid: [], added: [], numberDiffs: [], structure: [], english: [], fixes: [], notes: 0, mapErrors: [], overrides: 0, autoActions: [] };
	const EXT_ACTIONS = packId === "ext" && !process.env.LCP_NO_EXT_ACTIONS && fs.existsSync(path.join(FVTT, "ext-actions.json")) ? Object.fromEntries(Object.entries(JSON.parse(fs.readFileSync(path.join(FVTT, "ext-actions.json"), "utf8"))).filter(([k]) => !k.startsWith("_"))) : {};
	const EXT_DEPLOYABLES = packId === "ext" && fs.existsSync(path.join(FVTT, "ext-deployables.json")) ? Object.fromEntries(Object.entries(JSON.parse(fs.readFileSync(path.join(FVTT, "ext-deployables.json"), "utf8"))).filter(([k]) => !k.startsWith("_"))) : {};
	const lore = id => {
		const l = LORE[id];
		return l && l.lang === "zh" && l.text ? l.text.split(/\n+/).map(s => `<p>${s}</p>`).join("") : "";
	};

	// 名称：与车卡器界面的 zhOf() 同一来源
	const frameZh = f => Z.frames[nk(f.name)] || Z.frames[f.name] || f.name;
	const nameOf = (kind, x) => {
		switch (kind) {
			case "frames": return frameZh(x);
			case "talents": return Z.talents[x.name]?.name || x.name;
			case "core_bonuses": return Z.cb[nk(x.name)]?.name || x.name;
			case "pilot_gear": return x.zh_name || Z.gear[x.name]?.name || x.name;
			case "skills": return Z.skills[x.name.toLowerCase()]?.name || x.name;
			case "tags": return x.name;
			default: return x.zh_name || Z.gms[x.name]?.name || x.name;
		}
	};
	const outId = id => ALL_MAP[id] || id;

	// 牌照名（英文查找名或中文骨架名）→ 骨架 id
	const licByName = {};
	for (const f of D.frames) { licByName[f.name] = f.id; licByName[frameZh(f)] = f.id; }
	const plById = Object.fromEntries((D.professional_licenses || []).map(p => [p.id, p]));
	const coreBonusName = id => { const c = D.core_bonuses.find(y => y.id === id); return c ? nameOf("core_bonuses", c) : id; };
	const talentById = Object.fromEntries(D.talents.map(t => [t.id, t]));
	const talentName = id => (talentById[id] ? nameOf("talents", talentById[id]) : id);
	const itemName = id => {
		for (const k of KINDS) {
			const x = (D[k] || []).find(y => y.id === id) || (EXO[k] || []).find(y => y.id === id);
			if (x) return nameOf(k, x);
		}
		return id;
	};

	const DMG = { Kinetic: "动能", Energy: "能量", Explosive: "爆炸", Heat: "热度", Burn: "燃烧", Variable: "可变" };
	const RNG = { Range: "射程", Threat: "威胁", Thrown: "投掷", Line: "线形", Cone: "锥形", Blast: "溅射", Burst: "爆发" };
	const WTYPE = { Rifle: "步枪", Cannon: "大炮", Launcher: "发射器", CQB: "CQB", Nexus: "巢房", Melee: "近战" };
	const tagText = t => { if (t?.name) return t.name.replace("{VAL}", t.val ?? ""); const d = D.tags.find(x => x.id === t.id); return d ? d.name.replace("{VAL}", t.val ?? "") : t.id; };
	const profileText = pf => [pf.type && WTYPE[pf.type], (pf.range || []).map(r => `${RNG[r.type] || r.type} ${r.val}`).join("，"),
		(pf.damage || []).map(d => `${d.val} ${DMG[d.type] || d.type}`).join(" + "), (pf.tags || []).map(tagText).join("、")].filter(Boolean).join("；");

	// ---- 车卡器规则说明（Foundry 不自动处理的部分）
	function builderNotes(kind, x) {
		const n = [];
		if (kind === "frames") {
			if (x.variant_of) {
				if (x.source === "GMS") n.push("GMS 变体骨架：牌照等级 0 起即可使用。");
				else n.push(`变体骨架：沿用${itemName(x.variant_of)}的牌照，牌照等级 2 可用；与原骨架互斥。`);
			}
			if (x.maker_note) n.push(x.maker_note);
			// Foundry 对官方帝王蝶（mf_emperor）已自动扣除毅力，其他骨架需要手动扣除
			if (x.no_grit_hp && outId(x.id) !== "mf_emperor") n.push("HP 不加毅力（Foundry 会照常加上，需手动扣除）。");
			if (x.required_core_bonus) n.push(`需要核心奖励「${coreBonusName(x.required_core_bonus)}」才能使用，不占牌照。`);
			if (x.core_system?.efficient) n.push("核心系统带「高效」：在场景结束时，若已使用过此系统，你重新获得 1 CP。");
		}
		if (x.professional_license) {
			const pl = plById[x.professional_license];
			n.push(`专业牌照：${pl ? pl.name : x.license} ${x.license_level} 级（Foundry 没有专业牌照，不会自动解锁）。`);
		}
		if (x.talent_item) n.push(`天赋装备：由天赋「${talentName(x.talent_id)}」${x.talent_rank} 级获得，不需要牌照。`);
		if (kind === "weapons") {
			if (x.mount === "Drone") n.push("无人机武器：由无人机使用，机甲本身不能使用（Foundry 中暂按主武器挂载记录）。");
			if (x.types && x.types.length > 1) n.push(`同时视为${x.types.map(t => WTYPE[t] || t).join("与")}武器。`);
			if (x.select_profile) n.push("装备时选定一组数据，之后固定使用该组。");
			if (x.max_mods === 2) n.push(`可安装两个武器改装${x.mod_sp_discount ? `，每个改装 SP -${x.mod_sp_discount}（最低 1）` : ""}。`);
			if (x.exotic_pair_same_mount) n.push(`与「${itemName(x.exotic_pair_same_mount)}」装在同一挂载点时合占 1 件异域装备上限。`);
			if (x.id === "mw_exo_iam_acr4_changeling") n.push("实际伤害为 Xd6+6 能量（X = 与目标间距离 ÷ 5 向上取整）；启用 lancer-cn 模组时自动按实时距离展开，未启用时默认以 1d6+6 占位。");
			if (x.id === "mw_exo_unidentified_combat_object") n.push("场景开始或「敲打法维修」时掷 3d6 决定实际威胁、动能伤害（第 2 骰 +1）与场景效果；Foundry 默认以威胁 1 / 1d6+1 动能占位以免掷骰报错。");
		}
		if (kind === "mods") {
			if (x.stack_tags) n.push("同名数值标签与武器原有标签相加（例如击退 +1），而不是另列一个标签。");
			if (x.restricted_types) n.push(`不能安装到${x.restricted_types.map(t => WTYPE[t] || t).join("、")}武器。`);
			if (x.no_aoe) n.push("不能安装到带溅射、爆发、线形或锥形标签的武器。");
			if (x.allowed_damage_types?.length) n.push(`仅限造成${x.allowed_damage_types.map(t => DMG[t] || t).join("、")}伤害的武器。`);
			for (const pf of x.profiles || []) n.push(`附加武器数据「${pf.name}」：${profileText(pf)}。`);
		}
		if (x.exotic && !x.official) n.push(`第三方异域装备（来源：《${x.pack_name || x.pack}》）。`);
		if (kind === "core_bonuses" && /^cb_kkca_(private_tutor|signature_move)$/.test(x.id)) n.push("车卡器会自动计算此核心奖励的效果；Foundry 需手动记录。");
		return n;
	}

	function appendNotes(item, kind, notes) {
		if (!notes.length) return;
		audit.notes += notes.length;
		const block = `<p><i>【车卡器说明】${notes.join("<br>")}</i></p>`;
		const field = ["frames", "talents"].includes(kind) || !item.effect ? "description" : "effect";
		item[field] = (item[field] || "") + block;
	}

	// ---- 修正 Foundry 不接受的值
	const ACT_NORM = {
		"quick action": "Quick", "full action": "Full", "free action": "Free",
		"quick tech action": "Quick Tech", "full tech action": "Full Tech",
	};
	function normActivation(val) {
		if (typeof val !== "string" || !val.trim()) return val;
		const low = val.trim().toLowerCase();
		if (ACT_NORM[low]) return ACT_NORM[low];
		const match = ENUM.activation.find(e => e.toLowerCase() === low);
		return match || val;
	}
	function fixActions(list, where, fallbackName = "") {
		for (const a of list || []) {
			if (!a.name && fallbackName) a.name = fallbackName;
			if (a.activation) {
				const na = normActivation(a.activation);
				if (na !== a.activation) { audit.fixes.push(`${where}「${a.name}」动作类型 ${a.activation} → ${na}`); a.activation = na; }
			}
			if (a.activation && !ENUM.activation.includes(a.activation)) { audit.fixes.push(`${where}「${a.name}」动作类型 ${a.activation} → Quick`); a.activation = "Quick"; }
			if (typeof a.frequency === "string" && a.frequency.trim()) {
				const fm = a.frequency.trim().match(/^(\d+)\s*\/\s*([a-z]+)$/i);
				if (fm) {
					const normP = fm[2][0].toUpperCase() + fm[2].slice(1).toLowerCase();
					if (ENUM.period.includes(normP)) a.frequency = `${fm[1]}/${normP}`;
				}
			}
			if (!freqOk(a.frequency)) {
				audit.fixes.push(`${where}「${a.name}」频率「${a.frequency}」Foundry 无法解析，改写进说明`);
				a.detail = `（${a.frequency}）${a.detail || ""}`;
				delete a.frequency;
			}
		}
	}
	// Foundry 把部署物建成角色：装甲、回避、电子防御、热度上限、豁免、速度必须是非负整数，大小至少 1/2，
	// 只有 HP 可以写公式（{grit}、{ll}）。不合规的值（如「与部署者相同」的 {evasion}、空字符串）
	// 删掉让 Foundry 用默认值，并在说明里提示 GM 手动修改。
	const DEP_INT = { armor: "装甲", evasion: "回避", edef: "电子防御", heatcap: "热度上限", save: "豁免", speed: "速度" };
	const DEP_REF = { "{evasion}": "与部署者的回避相同", "{edef}": "与部署者的电子防御相同", "{armor}": "与部署者的装甲相同", "{speed}": "与部署者的速度相同", "{save}": "与部署者的豁免相同" };
	function fixDeployableStats(d, where) {
		const notes = [];
		const num = v => (typeof v === "string" && /^\s*\d+(\.\d+)?\s*$/.test(v) ? Number(v) : v);
		for (const [f, zh] of Object.entries(DEP_INT)) {
			if (d[f] === undefined || d[f] === null) continue;
			const v = num(d[f]);
			if (Number.isInteger(v) && v >= 0) { d[f] = v; continue; }
			const raw = String(d[f]).trim();
			if (raw) notes.push(`${zh}${DEP_REF[raw] || `为「${raw}」`}`);
			audit.fixes.push(`${where} 部署物「${d.name}」${f}「${d[f]}」不是整数，改用 Foundry 默认值`);
			delete d[f];
		}
		if (d.size !== undefined) {
			const v = num(d.size);
			if (typeof v === "number" && v >= 0.5) d.size = v;
			else { audit.fixes.push(`${where} 部署物「${d.name}」大小「${d.size}」不合法，改用 Foundry 默认值`); delete d.size; }
		}
		if (d.hp !== undefined && !String(d.hp).trim()) { audit.fixes.push(`${where} 部署物「${d.name}」HP 为空，改用 Foundry 默认值`); delete d.hp; }
		if (notes.length) d.detail = `${d.detail || ""}<p>【车卡器说明】${notes.join("，")}；Foundry 中先显示默认值，请在部署物上手动改成部署者的数值。</p>`;
	}
	function fixDeployables(list, where) {
		for (const d of list || []) {
			if (d.range && !Array.isArray(d.range)) { d.range = [d.range]; audit.fixes.push(`${where} 部署物「${d.name}」range 单对象转为数组`); }
			if (d.damage && !Array.isArray(d.damage)) { d.damage = [d.damage]; audit.fixes.push(`${where} 部署物「${d.name}」damage 单对象转为数组`); }
			for (const f of ["activation", "deactivation", "recall", "redeploy"]) {
				if (typeof d[f] === "string" && d[f].trim()) {
					const na = normActivation(d[f]);
					if (na !== d[f]) { audit.fixes.push(`${where} 部署物「${d.name}」${f} ${d[f]} → ${na}`); d[f] = na; }
				}
			}
			fixActions(d.actions, where + " 部署物"); fixDeployableStats(d, where); for (const f of TEXT_FIELDS) if (d[f]) d[f] = html(d[f]);
		}
	}
	function normalizeCustomTags(o) {
		if (Array.isArray(o)) return o.forEach(normalizeCustomTags);
		if (!o || typeof o !== "object") return;
		for (const tf of ["tags", "added_tags"]) {
			if (!Array.isArray(o[tf])) continue;
			o[tf] = o[tf].map(t => {
				if (!t || typeof t !== "object" || !t.id) return t;
				if (TAG_ALIASES[t.id]) {
					t = { ...t, id: TAG_ALIASES[t.id] };
				}
				if (t.id === "tg_dr_exceed" && !coreTagIds.has("tg_dr_exceed") && !tpItemIds.has("tg_dr_exceed") && TP.tags?.has("tg_gs_exceed")) {
					t = { ...t, id: "tg_gs_exceed" };
				}
				if (!coreTagIds.has(t.id) && !OFF.tags?.has(t.id) && !TP.tags?.has(t.id) && !tpItemIds.has(t.id) && t.name) {
					if (!customExoticTags.has(t.id)) {
						customExoticTags.set(t.id, {
							id: t.id,
							name: t.name,
							description: t.description || t.name,
						});
					}
					const ref = { id: t.id };
					if (t.val !== undefined) ref.val = t.val;
					return ref;
				}
				if ((coreTagIds.has(t.id) || OFF.tags?.has(t.id) || TP.tags?.has(t.id) || tpItemIds.has(t.id)) && ("name" in t || "description" in t)) {
					const ref = { id: t.id };
					if (t.val !== undefined) ref.val = t.val;
					return ref;
				}
				return t;
			});
		}
		for (const v of Object.values(o)) if (v && typeof v === "object") normalizeCustomTags(v);
	}
	function finalize(item, kind) {
		if (kind === "weapons" && item.no_bonus_damage) item.no_bonus = true;
		if (kind === "pilot_gear") delete item.source;
		else if (item.source === "EXOTIC_3P") item.source = "EXOTIC";
		else if (item.source && SOURCE_ALIASES[item.source]) item.source = SOURCE_ALIASES[item.source];
		for (const k of BUILDER_ONLY) delete item[k];
		normalizeCustomTags(item);
		if (Array.isArray(item.Actions)) {
			item.actions = [...(Array.isArray(item.actions) ? item.actions : []), ...item.Actions];
			delete item.Actions;
			audit.fixes.push(`${item.id} Actions → actions（修正大小写）`);
		}
		if (item.actions && !Array.isArray(item.actions)) item.actions = [item.actions];
		const where = item.id;
		fixActions(item.actions, where, item.name);
		fixDeployables(item.deployables, where);
		if (kind === "frames") {
			const cs = item.core_system;
			if (cs.activation) {
				const na = normActivation(cs.activation);
				if (na !== cs.activation) { audit.fixes.push(`${where} 核心激活 ${cs.activation} → ${na}`); cs.activation = na; }
			}
			if (cs.active_deployables) { cs.deployables = [...(cs.deployables || []), ...cs.active_deployables]; delete cs.active_deployables; }
			delete cs.efficient;
			delete cs.special_equipment;
			if (item.id === "MFC_IBUTHO" && Array.isArray(cs.integrated) && cs.integrated.includes("mfc_ibutho_integrated")) {
				cs.integrated = cs.integrated.filter(id => id !== "mfc_ibutho_integrated");
				audit.fixes.push(`${where} 核心内建移除不存在的 LCP 占位引用 mfc_ibutho_integrated`);
			}
			fixActions(cs.active_actions, where); fixActions(cs.passive_actions, where); fixDeployables(cs.deployables, where);
			for (const t of item.traits || []) { delete t.special_equipment; fixActions(t.actions, where); fixDeployables(t.deployables, where); }
		}
		if (kind === "weapons") {
			if (!ENUM.weaponSize.includes(item.mount)) { audit.fixes.push(`${where} 挂载 ${item.mount} → Main`); item.mount = "Main"; }
			if (item.id === "mw_exo_iam_acr4_changeling") {
				for (const d of item.damage || []) if (String(d.val).toLowerCase() === "xd6+6") d.val = "1d6+6";
			}
			if (item.id === "mw_exo_unidentified_combat_object") {
				for (const r of item.range || []) if (!Number.isInteger(Number(r.val))) r.val = 1;
				for (const d of item.damage || []) if (/\?/.test(String(d.val))) d.val = "1d6+1";
			}
			if (item.id === "liminal_downfall_wrath_alltheguns") {
				if (item.type && !ENUM.weaponType.includes(item.type)) { audit.fixes.push(`${where} 武器类型 ${item.type} → Cannon`); item.type = "Cannon"; }
				for (const d of item.damage || []) if (String(d.val).toLowerCase() === "xd6") d.val = "1d6";
			}
			for (const pf of item.profiles || []) { fixActions(pf.actions, where); for (const f of TEXT_FIELDS) if (pf[f]) pf[f] = html(pf[f]); }
		}
		if (kind === "systems" && item.id === "ms_exo_tem_static_charges") {
			for (const d of item.deployables || []) if (d.name === "放电地雷") d.name = "T.E.M. 放电地雷";
		}
		if (kind === "systems" && /^ms_dr_prototype_drone_[123]$/.test(item.id)) {
			const tier = { 1: "I", 2: "II", 3: "III" }[item.id.slice(-1)];
			for (const d of item.deployables || []) if (d.name === "原型无人机") d.name = `原型无人机 ${tier}`;
		}
		if (kind === "systems" && item.id === "DeadRings_systems_prototype_drone") {
			for (const d of item.deployables || []) if (d.name === "Prototype Drone" || d.name === "原型无人机") d.name = "原型无人机（工匠）";
		}
		if (kind === "mods" && Array.isArray(item.allowed_sizes)) {
			const fixed = item.allowed_sizes.map(s => (s === "Aux" ? "Auxiliary" : s));
			if (JSON.stringify(fixed) !== JSON.stringify(item.allowed_sizes)) {
				audit.fixes.push(`${where} 改装适用尺寸 Aux → Auxiliary`);
				item.allowed_sizes = fixed;
			}
		}
		if (kind === "systems" && !ENUM.systemType.includes(item.type)) { if (item.type) audit.fixes.push(`${where} 系统类型 ${item.type} → System`); item.type = "System"; }
		if (kind === "talents") for (const r of item.ranks) { fixActions(r.actions, where); fixDeployables(r.deployables, where); delete r.special_equipment; }
		if (item.description == null) item.description = "";
		const deepHtml = o => {
			if (Array.isArray(o)) return o.forEach(deepHtml);
			if (!o || typeof o !== "object") return;
			for (const [k, v] of Object.entries(o)) {
				if (typeof v === "string" && TEXT_FIELDS.includes(k)) o[k] = html(v);
				else if (typeof v === "object") deepHtml(v);
			}
		};
		deepHtml(item);
		return item;
	}

	function licenseFields(x) {
		if (x.professional_license) return { license: x.license, license_id: x.professional_license, license_level: x.license_level };
		if (x.exotic && !x.license) return { license_level: x.license_level ?? 0 };
		if (x.talent_item || !x.license) return { license: x.license || "", license_level: x.license_level ?? 0 };
		if (x.license === "GMS") return { license: "GMS", license_level: x.license_level ?? 0 };
		const fid = licByName[x.license];
		if (!fid) { audit.mapErrors.push(`${x.id} 的牌照「${x.license}」找不到对应骨架`); return { license: x.license, license_level: x.license_level }; }
		const frame = D.frames.find(f => f.id === fid);
		return { license: frameZh(frame), license_id: outId(fid), license_level: x.license_level };
	}

	// ---- 新条目：车卡器数据 → LCP
	// ---- 自动生成动作：车卡器把扩展条目的动作写成说明块「名称 + 类型」，或写在正文里（「以一个快速动作……」）。
	// Foundry 只有结构化的动作才会显示按钮（入侵会自动做科技攻击）。
	// 说明块：类型含动作词的直接转成动作，并从文字中移除（避免重复）。正文：按 source/fvtt/ext-actions.json 补（工具生成草稿，人工核对）。
	const ACT_WORDS = [["快速科技", "Quick Tech"], ["完整科技", "Full Tech"], ["入侵", "Invade"], ["快速动作", "Quick"], ["完整动作", "Full"], ["自由动作", "Free"], ["反应", "Reaction"], ["协定", "Protocol"], ["协议", "Protocol"]];
	const PERIOD_ZH = { 轮: "Round", 回合: "Turn", 场景: "Scene", 任务: "Mission" };
	function activationOf(label) {
		const hit = ACT_WORDS.find(([w]) => label.includes(w));
		return hit ? hit[1] : null;
	}
	function frequencyOf(text) {
		const m = String(text).match(/(\d+)\s*\/\s*(轮|回合|场景|任务)/);
		return m ? `${m[1]}/${PERIOD_ZH[m[2]]}` : undefined;
	}
	function blockActions(text, where) {
		const actions = [];
		const rest = String(text || "").replace(/<div class="blk"><div class="blk-h">([\s\S]*?) <span class="muted">([\s\S]*?)<\/span><\/div>([\s\S]*?)<\/div>(?=\s*(?:<div class="blk">|<p|$))/g, (whole, name, label, body) => {
			const activation = activationOf(strip(label));
			if (!activation) return whole;
			let detail = body.trim();
			const t = detail.match(/<p><b>触发：<\/b>([\s\S]*?)<\/p>/);
			if (t) detail = detail.replace(t[0], "");
			detail = detail.replace(/<div><b>效果：<\/b>([\s\S]*?)<\/div>/, "$1").replace(/^<p><b>效果：<\/b>/, "<p>");
			const a = { name: strip(name).trim(), activation, detail: html(detail.trim()) };
			if (t) a.trigger = html(t[1].trim());
			const freq = frequencyOf(label);
			if (freq) a.frequency = freq;
			const heat = strip(label).match(/(\d+)\s*热度（自身）/);
			if (heat) a.heat_cost = Number(heat[1]);
			actions.push(a);
			audit.autoActions.push(`${where}「${a.name}」→ ${activation}（说明块）`);
			return "";
		});
		return { actions, rest };
	}
	const TAG_ACT_MAP = [
		["tg_quick_tech", "Quick Tech"],
		["tg_full_tech", "Full Tech"],
		["tg_quick_action", "Quick"],
		["tg_full_action", "Full"],
		["tg_protocol", "Protocol"],
		["tg_reaction", "Reaction"],
		["tg_free_action", "Free"],
	];
	function tagActivationOf(tags) {
		const ids = new Set((tags || []).map(t => t?.id));
		const hit = TAG_ACT_MAP.find(([tid]) => ids.has(tid));
		return hit ? hit[1] : null;
	}
	function autoActions(item, kind) {
		const apply = (holder, textField, actField, where) => {
			if (!holder || (holder[actField] || []).length || typeof holder[textField] !== "string") return;
			const { actions, rest } = blockActions(holder[textField], where);
			if (!actions.length) return;
			holder[actField] = actions;
			holder[textField] = rest;
		};
		if (["systems", "weapons", "mods", "core_bonuses"].includes(kind)) apply(item, "effect", "actions", item.id);
		if (kind === "frames") {
			(item.traits || []).forEach(t => apply(t, "description", "actions", `${item.id} 特征「${t.name}」`));
			apply(item.core_system, "passive_effect", "passive_actions", `${item.id} 核心被动`);
		}
		if (kind === "talents") item.ranks.forEach((r, i) => apply(r, "description", "actions", `${item.id} 等级${i + 1}`));
		// 正文里的动作：人工核对过的补充表
		for (const add of EXT_ACTIONS[item.id] || []) {
			const holder = add.path ? getPath(item, add.path) : item;
			if (!holder) { audit.mapErrors.push(`ext-actions.json：${item.id} 的路径 ${add.path} 不存在`); continue; }
			const field = add.field || "actions";
			const a = { name: add.name, activation: add.activation, detail: html(add.detail) };
			for (const k of ["trigger", "frequency", "heat_cost", "tech_attack", "range", "damage"]) if (add[k] !== undefined && add[k] !== "") a[k] = add[k];
			holder[field] = [...(holder[field] || []), a];
			audit.autoActions.push(`${item.id}${add.path ? " " + add.path : ""}「${a.name}」→ ${a.activation}（ext-actions.json）`);
		}
		// 说明文字里写了数值的部署物：人工转录的补充表（Foundry 可拖出指示物）
		for (const add of EXT_DEPLOYABLES[item.id] || []) {
			const holder = add.path ? getPath(item, add.path) : item;
			if (!holder) { audit.mapErrors.push(`ext-deployables.json：${item.id} 的路径 ${add.path} 不存在`); continue; }
			const field = add.field || "deployables";
			const d = { name: add.name, type: add.type || "Deployable", detail: html(add.detail) };
			for (const k of ["size", "hp", "armor", "evasion", "edef", "heatcap", "save", "speed", "instances", "activation", "recall", "redeploy", "deactivation", "cost", "tags", "actions"]) if (add[k] !== undefined && add[k] !== "") d[k] = add[k];
			holder[field] = [...(holder[field] || []), d];
			audit.autoActions.push(`${item.id}${add.path ? " " + add.path : ""}「${d.name}」→ 部署物 ${d.type}（ext-deployables.json）`);
		}
		// 带动作标签但无动作/部署物的条目：按标签补齐同名动作按钮；已有部署物但缺 activation 时按标签补部署动作类型
		const tagAct = tagActivationOf(item.tags);
		if (tagAct && ["systems", "weapons", "mods"].includes(kind)) {
			if ((item.deployables || []).length > 0) {
				for (const d of item.deployables) if (!d.activation) d.activation = tagAct;
			} else if (!(item.actions || []).length && !(Array.isArray(EXT_ACTIONS[item.id]) && EXT_ACTIONS[item.id].length === 0) && typeof item.effect === "string" && item.effect.trim()) {
				const plainEff = strip(item.effect);
				const a = { name: item.name, activation: tagAct, detail: html(item.effect) };
				const leadFreq = plainEff.match(/^\s*(\d+\s*\/\s*(?:轮|回合|场景|任务))/);
				if (leadFreq) {
					const fq = frequencyOf(leadFreq[1]);
					if (fq) a.frequency = fq;
				}
				const hsTag = (item.tags || []).find(t => t?.id === "tg_heat_self" && Number.isFinite(Number(t.val)));
				if (hsTag) a.heat_cost = Number(hsTag.val);
				if (tagAct === "Reaction") {
					const tm = plainEff.match(/当([^，。]{2,40})时/);
					if (tm) a.trigger = `当${tm[1]}时`;
				}
				item.actions = [a];
				audit.autoActions.push(`${item.id}「${a.name}」→ ${a.activation}（动作标签）`);
			}
		}
	}

	function applyCoreBonusZhHtml(item, x) {
		const zh = Z.cb[nk(x.name)]?.html || Z.cb[x.name]?.html || "";
		if (!zh) return;
		const paras = zh.match(/<p>[\s\S]*?<\/p>|<ul>[\s\S]*?<\/ul>|<ol>[\s\S]*?<\/ol>|<table[\s\S]*?<\/table>/g) || [];
		const flavor = paras.filter(p => /^<p><i>[\s\S]*<\/i><\/p>$/.test(p));
		const rules = paras.filter(p => !flavor.includes(p));
		if (rules.length) {
			if (flavor.length && (!(item.description || "").trim() || !CJK.test(item.description || ""))) item.description = flavor.join("");
			item.effect = rules.join("");
		}
	}

	function convert(kind, x) {
		const item = clone(x);
		const notes = builderNotes(kind, x);
		item.name = nameOf(kind, x);
		if (["weapons", "systems", "mods"].includes(kind)) Object.assign(item, licenseFields(x));
		if (item.integrated) item.integrated = item.integrated.map(outId);
		if (kind === "frames") {
			item.license_id = x.variant_of ? outId(x.license_id || x.variant_of) : x.id;
			if (x.required_core_bonus) item.license_level = 0;
			for (const t of item.traits || []) if (t.integrated) t.integrated = t.integrated.map(outId);
			if (item.core_system.integrated) item.core_system.integrated = item.core_system.integrated.map(outId);
		}
		if (kind === "weapons" && x.types?.length) item.type = x.types[0];
		if (kind === "mods") delete item.profiles;
		if (kind === "core_bonuses") applyCoreBonusZhHtml(item, x);
		if (!(item.description || "").trim() && lore(x.id)) item.description = lore(x.id);
		if (kind === "talents") {
			const zh = D.zh.talents[x.name];
			if (zh?.desc) item.description = zh.desc;
			item.ranks = x.ranks.map((r, i) => {
				const rank = { ...r, description: zh?.ranks?.[i]?.html || r.description };
				if (r.special_equipment) rank.description += `<p><i>【车卡器说明】获得特殊装备：${r.special_equipment.map(itemName).join("、")}。</i></p>`;
				return rank;
			});
		}
		autoActions(item, kind);
		appendNotes(item, kind, notes);
		return finalize(item, kind);
	}

	// ---- 官方条目覆盖：以官方记录为底
	const norm = v => String(v ?? "").replace(/~/g, "-").replace(/\s+/g, "").toLowerCase();
	const ACTION_TAGS = new Set(["tg_quick_action", "tg_full_action", "tg_quick_tech", "tg_full_tech", "tg_protocol", "tg_reaction", "tg_free_action", "tg_invade", "tg_deployable", "tg_drone"]);
	// 核心包：只有 data.js 与车卡器自己的 lancer-data 副本不同（v3.5 修正、用户调整）才算有意改动
	const intended = (x, get) => {
		if (!isCore) return true;
		const raw = RAW[x._kind]?.get(x.id);
		return !raw || JSON.stringify(get(x) ?? null) !== JSON.stringify(get(raw) ?? null);
	};
	const diff = (x, field, official, builder) => audit.numberDiffs.push({ id: x.id, name: nameOf(x._kind, x), field, official, builder });
	// 伤害 / 射程：规范化后相同则保留官方写法，否则用车卡器的（非法枚举值保留底包值）
	function takeList(dst, x, field, src, label, get) {
		if (!src || (get && !intended(x, get))) return;
		if (field === "damage" && src.some(e => e && !ENUM.damage.includes(e.type))) {
			audit.fixes.push(`${x.id} 车卡器 ${label || field} 含非标准类型（${src.map(e => e.type).join("/")}），保留底包数值`);
			return;
		}
		if (field === "range" && src.some(e => e && !ENUM.range.includes(e.type))) {
			audit.fixes.push(`${x.id} 车卡器 ${label || field} 含非标准类型（${src.map(e => e.type).join("/")}），保留底包数值`);
			return;
		}
		const key = l => (l || []).map(e => `${e.type}:${norm(e.val)}`).sort().join("|");
		if (key(dst[field]) === key(src)) return;
		diff(x, label || field, dst[field], src);
		dst[field] = clone(src);
	}
	// 标签：以车卡器为准合并官方独有的标签；车卡器为显示而加的动作类标签不算差异
	function takeTags(dst, x, src, label, get) {
		if (!src || (get && !intended(x, get))) return;
		const off = dst.tags || [];
		const merged = clone(src);
		for (const t of off) if (!merged.some(m => m.id === t.id)) merged.push(clone(t));
		const show = l => l.filter(t => !ACTION_TAGS.has(t.id)).map(t => t.id + (t.val != null ? "=" + norm(t.val) : "")).sort().join(",");
		if (show(off) !== show(merged)) diff(x, label || "tags", off, src);
		dst.tags = merged;
	}
	function takeValue(dst, x, field, label, eq = (a, b) => JSON.stringify(a) === JSON.stringify(b)) {
		if (x[field] === undefined || eq(dst[field], x[field]) || !intended(x, o => o[field])) return;
		diff(x, label || field, dst[field], x[field]);
		dst[field] = clone(x[field]);
	}
	function overlayText(dst, src, where) {
		for (const f of TEXT_FIELDS) {
			const val = typeof src[f] === "string" ? src[f] : src[f]?.detail;
			const canWrite = f === "description"
				? (dst[f] === undefined || typeof dst[f] === "string")
				: (typeof dst[f] === "string" && dst[f].trim() !== "");
			if (typeof val === "string" && CJK.test(val) && canWrite) dst[f] = html(val);
		}
		if (typeof src.name === "string" && CJK.test(src.name) && dst.name !== undefined) dst.name = src.name;
		for (const arr of ["actions", "deployables", "traits", "profiles", "active_actions", "passive_actions"]) {
			const a = Array.isArray(dst[arr]) ? dst[arr] : [], b = Array.isArray(src[arr]) ? src[arr] : src[arr] ? [src[arr]] : [];
			// 官方没有这一项：车卡器的文字已在效果说明里，不另加动作（以免与 Foundry 的核心系统按钮重复）
			if (!b.length || !a.length) continue;
			if (a.length !== b.length) {
				audit.structure.push(`${where} 的 ${arr}：官方 ${a.length} 项，车卡器 ${b.length} 项，保留官方结构（英文）`);
				continue;
			}
			a.forEach((el, i) => overlayText(el, b[i], `${where} ${arr}[${i}]`));
		}
	}
	// 天赋等级的中文说明里，动作写成说明块（名称 + 类型，触发 / 效果）。按块给官方动作换上中文：
	// 优先按真正带动作词的说明块对齐（忽略「阅读说明」等 FAQ 块）；只有一个动作时，名称与等级同名就用等级中文名。
	function blocksOf(h) {
		return String(h || "").split('<div class="blk">').slice(1).map(seg => {
			const m = seg.match(/^<div class="blk-h">([\s\S]*?) <span class="muted">([\s\S]*?)<\/span><\/div>([\s\S]*)$/);
			if (!m) return null;
			const label = strip(m[2]).trim();
			let body = m[3].replace(/<\/div>\s*$/, "");
			const t = body.match(/<p><b>触发：<\/b>([\s\S]*?)<\/p>/);
			if (t) body = body.replace(t[0], "");
			body = body.replace(/<div><b>效果：<\/b>([\s\S]*?)<\/div>/, "$1");
			return { name: strip(m[1]).trim(), label, isAction: Boolean(activationOf(label)), trigger: t ? t[1] : "", detail: body };
		}).filter(Boolean);
	}
	function rankActionsZh(rank, zhRank) {
		const acts = rank.actions || [];
		if (!acts.length || !zhRank?.html) return;
		const allBlks = blocksOf(zhRank.html);
		const actBlks = allBlks.filter(k => k.isAction);
		const blks = actBlks.length === acts.length ? actBlks : allBlks;
		acts.forEach((a, i) => {
			// 块数对不上时，优先按单一动作块或与等级同名的块匹配
			const b = blks.length === acts.length ? blks[i]
				: (a.name === rank.name ? blks.find(k => k.name === zhRank.name) : null)
				|| (acts.length === 1 && actBlks.length === 1 ? actBlks[0] : null);
			if (b) {
				a.name = b.name;
				a.detail = b.detail;
				if (b.trigger) a.trigger = b.trigger;
			} else if (acts.length === 1) {
				if (a.name === rank.name && zhRank.name) a.name = zhRank.name;
				a.detail = zhRank.html;
				const t = zhRank.html.match(/<p><b>触发：<\/b>([\s\S]*?)<\/p>/);
				if (t && a.trigger) a.trigger = t[1];
			}
		});
	}
	const TRAIT_ORDER_MATCHERS = {
		mf_atlas: [
			t => /大小\s*1|冲撞|擒拿/.test(`${t.name}|${t.description}`),
			t => /猎人|受到.*伤害.*抗性/.test(`${t.name}|${t.description}`),
			t => /伏卧|\+\s*1d6/.test(`${t.name}|${t.description}`),
			t => /工程/.test(`${t.name}|${t.description}`),
		],
		mf_kidd: [
			t => /第一.*回合|自由动作部署/.test(`${t.name}|${t.description}`),
			t => /1d6\+1|能量导流|重路由/.test(`${t.name}|${t.description}`),
			t => /恢复\s*1\s*充能|场景结束/.test(`${t.name}|${t.description}`),
		],
	};
	function alignBuilderTraits(x, offId) {
		const matchers = TRAIT_ORDER_MATCHERS[offId];
		if (!matchers || !Array.isArray(x.traits) || x.traits.length !== matchers.length) return x;
		const used = new Set();
		const reordered = [];
		for (const fn of matchers) {
			const idx = x.traits.findIndex((t, i) => !used.has(i) && fn(t));
			if (idx < 0) return x;
			used.add(idx);
			reordered.push(x.traits[idx]);
		}
		return { ...x, traits: reordered };
	}
	function overlay(kind, x, off) {
		const item = clone(off.rec);
		if (x.exotic && kind !== "pilot_gear") item.source = "EXOTIC";
		const where = `${x.id} → ${off.rec.id}`;
		x = { ...(kind === "frames" ? alignBuilderTraits(x, off.rec.id) : x), _kind: kind };
		overlayText(item, x, where);
		item.name = nameOf(kind, x);
		if (kind === "frames") {
			const stats = { ...item.stats };
			for (const [k, v] of Object.entries(x.stats || {})) {
				if (norm(stats[k]) !== norm(v) && intended(x, o => o.stats?.[k])) { diff(x, `骨架数值 ${k}`, stats[k], v); stats[k] = v; }
			}
			item.stats = stats;
			takeValue(item, x, "mounts", "挂载点");
			takeValue(item, x, "mechtype", "定位", (a, b) => [...(a || [])].sort().join() === [...(b || [])].sort().join());
			if (!item.license_id && x.variant_of) item.license_id = outId(x.variant_of);
			else if (item.license_id && ALL_MAP[item.license_id]) item.license_id = outId(item.license_id);
			overlayText(item.core_system, x.core_system, where + " 核心系统");
			if (x.core_system.active_deployables) overlayText(item.core_system, { deployables: x.core_system.active_deployables }, where + " 核心系统");
		}
		if (kind === "weapons") {
			takeValue(item, x, "sp", "SP", (a, b) => (a ?? 0) === (b ?? 0));
			if (x.mount && ENUM.weaponSize.includes(x.mount)) takeValue(item, x, "mount", "挂载");
			const op = item.profiles || [], bp = x.profiles || [];
			const topTagIds = new Set((item.tags || []).map(t => t.id));
			if ((item.actions || []).some(a => a.activation === "Protocol")) topTagIds.add("tg_protocol");
			if (bp.length && bp.length === op.length) {
				op.forEach((pf, i) => {
					const pfTags = topTagIds.size
						? (bp[i].tags || []).filter(t => !topTagIds.has(t.id) || (pf.tags || []).some(ot => ot.id === t.id))
						: bp[i].tags;
					takeList(pf, x, "damage", bp[i].damage, `数据组 ${i + 1} 伤害`, o => o.profiles?.[i]?.damage);
					takeList(pf, x, "range", bp[i].range, `数据组 ${i + 1} 射程`, o => o.profiles?.[i]?.range);
					takeTags(pf, x, pfTags, `数据组 ${i + 1} 标签`, o => o.profiles?.[i]?.tags);
				});
			} else if (op.length === 1 && !bp.length) {
				takeList(op[0], x, "damage", x.damage, "伤害", o => o.damage); takeList(op[0], x, "range", x.range, "射程", o => o.range); takeTags(op[0], x, x.tags, "tags", o => o.tags);
			} else if (op.length > 1) {
				audit.structure.push(`${where}：官方有 ${op.length} 组数据，车卡器 ${bp.length || 1} 组，保留官方各组数值`);
				if (op[0].tags === undefined && item.tags) takeTags(item, x, x.tags, "tags", o => o.tags);
			} else {
				takeList(item, x, "damage", x.damage, "伤害", o => o.damage); takeList(item, x, "range", x.range, "射程", o => o.range); takeTags(item, x, x.tags, "tags", o => o.tags);
			}
		}
		if (["systems", "mods"].includes(kind)) {
			takeValue(item, x, "sp", "SP");
			takeTags(item, x, x.tags, "tags", o => o.tags);
			if (kind === "systems" && !item.type && x.type && ENUM.systemType.includes(x.type)) item.type = x.type;
		}
		if (x.exotic && !(item.actions || []).length && (x.actions || []).length) {
			item.actions = clone(x.actions);
		}
		if (kind === "talents") {
			const zh = D.zh.talents[x.name];
			if (zh?.desc) item.description = zh.desc;
			if (item.ranks.length === x.ranks.length) item.ranks.forEach((r, i) => {
				rankActionsZh(r, zh?.ranks?.[i]);
				r.name = zh?.ranks?.[i]?.name || x.ranks[i].name;
				r.description = zh?.ranks?.[i]?.html || x.ranks[i].description;
				if (x.ranks[i].special_equipment) r.description += `<p><i>【车卡器说明】获得特殊装备：${x.ranks[i].special_equipment.map(itemName).join("、")}。</i></p>`;
			});
			else audit.structure.push(`${where} 的天赋等级数不同（官方 ${item.ranks.length}，车卡器 ${x.ranks.length}）`);
		}
		if (kind === "core_bonuses") applyCoreBonusZhHtml(item, x);
		if (kind === "pilot_gear" && !CJK.test((item.effect || "") + (item.description || "")) && Z.gear[x.name]?.html) item.description = Z.gear[x.name].html;
		if (kind === "skills" && Z.skills[x.name.toLowerCase()]?.html) {
			const zh = Z.skills[x.name.toLowerCase()].html;
			item.detail = zh;
			item.description = strip(zh).trim();
		}
		if (kind === "tags") {
			if (!String(off.rec.name || "").includes("{VAL}") && typeof item.name === "string") item.name = item.name.replace(/\{VAL\}/g, "");
			if (!String(off.rec.description || "").includes("{VAL}") && typeof item.description === "string") item.description = item.description.replace(/\{VAL\}/g, "1");
			if (item.id === "tg_deployable" && typeof item.description === "string") item.description = item.description.replace(/每级大小拥有回避\s*5\s*和\s*10\s*HP/, "拥有固定的5回避与每级大小10 HP");
		}
		if (kind !== "frames" && x.license_level !== undefined && off.rec.license_level !== undefined && x.license_level !== off.rec.license_level)
			diff(x, "牌照等级（保留官方）", off.rec.license_level, x.license_level);
		if (!(x.description || "").trim() && lore(x.id)) item.description = lore(x.id);
		// 部分官方 / 第三方数据只写了 license（骨架名）没写 license_id，或 license_id 需要映射，Foundry 无法关联到牌照；按车卡器的牌照补上
		if (["weapons", "systems", "mods"].includes(kind)) {
			if (item.license_id && ALL_MAP[item.license_id]) item.license_id = outId(item.license_id);
			if (!item.license_id && item.license && item.license !== "GMS") {
				const lf = licenseFields(x);
				if (lf.license_id) { item.license_id = lf.license_id; audit.fixes.push(`${off.rec.id} 缺少 license_id，按牌照「${item.license}」补为 ${lf.license_id}`); }
			}
		}
		appendNotes(item, kind, builderNotes(kind, x));
		return finalize(item, kind);
	}

	// ---- 主流程
	const selectItem = x => P.select(x) || (!isCore && tpItemIds.has(x.id));
	const out = Object.fromEntries(kinds.map(k => [k, []]));
	for (const kind of kinds) {
		const srcList = [...(D[kind] || []).filter(selectItem), ...(!isCore && Array.isArray(EXO[kind]) ? EXO[kind] : [])];
		for (const x of srcList) {
			const officialTarget = isCore
				? (OFF[kind].has(x.id) ? x.id : null)
				: (MAP[x.id] || (x.exotic && x.official && OFF[kind]?.has(x.id) ? x.id : null));
			const tpTarget = !isCore && !officialTarget ? TPMAP[x.id] : null;
			// 车卡器有、Foundry 的 lancer-data 没有的标签照常新增；其他类别缺失说明数据版本对不上
			if (isCore && !officialTarget && kind !== "tags") { audit.mapErrors.push(`核心条目 ${x.id} 不在 Foundry 的 lancer-data 中`); continue; }
			if (officialTarget) {
				const off = OFF[kind].get(officialTarget);
				if (!off) { audit.mapErrors.push(`映射 ${x.id} → ${officialTarget}：官方数据中找不到该 ${kind} 条目`); continue; }
				out[kind].push(overlay(kind, x, off));
				audit.overlaid.push({ kind, id: x.id, target: officialTarget, pack: off.pack, name: nameOf(kind, x), officialName: off.rec.name });
			} else if (tpTarget) {
				const tp = TP[kind]?.get(tpTarget);
				if (!tp) { audit.mapErrors.push(`第三方映射 ${x.id} → ${tpTarget}：第三方快照中找不到该 ${kind} 条目`); continue; }
				out[kind].push(overlay(kind, x, tp));
				audit.thirdpartyOverlaid.push({ kind, id: x.id, target: tpTarget, pack: tp.pack, name: nameOf(kind, x), officialName: tp.rec.name });
			} else {
				out[kind].push(convert(kind, x));
				audit.added.push({ kind, id: x.id, name: nameOf(kind, x) });
			}
		}
	}
	if (!isCore && kinds.includes("tags") && customExoticTags.size) {
		for (const [tid, tagDef] of customExoticTags) {
			if (out.tags.some(t => t.id === tid)) continue;
			out.tags.push(tagDef);
			audit.added.push({ kind: "tags", id: tid, name: tagDef.name });
		}
	}
	if (!isCore) {
		const emittedTargets = new Set([...audit.overlaid.map(o => o.target), ...audit.thirdpartyOverlaid.map(o => o.target)]);
		for (const [id, target] of Object.entries(MAP)) {
			if (KINDS.some(k => D[k].some(y => y.id === id && selectItem(y)))) continue;
			const offKind = kinds.find(k => OFF[k]?.has(target));
			if (offKind && OVERRIDES[target] && !emittedTargets.has(target)) {
				const off = OFF[offKind].get(target);
				const item = finalize(clone(off.rec), offKind);
				const zhName = OVERRIDES[target].name || off.rec.name;
				out[offKind].push(item);
				emittedTargets.add(target);
				audit.overlaid.push({ kind: offKind, id, target, pack: off.pack, name: zhName, officialName: off.rec.name });
				continue;
			}
			audit.mapErrors.push(`映射表中的 ${id} 不在车卡器扩展数据里`);
		}
		for (const [id, target] of Object.entries(TPMAP)) {
			if (KINDS.some(k => D[k].some(y => y.id === id && selectItem(y)) || (EXO[k] || []).some(y => y.id === id))) continue;
			audit.mapErrors.push(`第三方映射表中的 ${id} 不在车卡器扩展数据里`);
		}
		// 官方扩展补充书独有标签（如 ktb 的 tg_efficient）：通过补译表覆盖汉化
		if (kinds.includes("tags") && OFF.tags) {
			for (const [tid, off] of OFF.tags) {
				if (emittedTargets.has(tid) || !OVERRIDES[tid]) continue;
				const item = finalize(clone(off.rec), "tags");
				const zhName = OVERRIDES[tid].name || off.rec.name;
				out.tags.push(item);
				emittedTargets.add(tid);
				audit.overlaid.push({ kind: "tags", id: tid, target: tid, pack: off.pack, name: zhName, officialName: off.rec.name });
			}
		}
		// 第三方扩展包独有辅助条目 / 内建系统 / 标签（如 petardier-II/III、golden-egg、weaponsmith 1A–3C、tg_gs_exceed）：通过补译表导出汉化
		const emittedIds = new Set(kinds.flatMap(k => out[k].map(x => x.id)));
		for (const k of kinds) {
			if (!TP[k]) continue;
			for (const [tid, tp] of TP[k]) {
				if (emittedTargets.has(tid) || emittedIds.has(tid) || !OVERRIDES[tid]) continue;
				const item = finalize(clone(tp.rec), k);
				if (item.license_id && ALL_MAP[item.license_id]) item.license_id = outId(item.license_id);
				const zhName = OVERRIDES[tid].name || tp.rec.name;
				out[k].push(item);
				emittedTargets.add(tid);
				emittedIds.add(tid);
				audit.added.push({ kind: k, id: tid, name: zhName });
			}
		}
	}
	// 附带武器数据的改装（如下挂式冲击器）：Foundry 的改装不能带武器数据，也不会随改装加入内建物品。
	// 另导出一件同牌照的「附带武器」，安装改装后拖到机甲上即可直接攻击（不占挂载点与 SP）。
	for (const x of D.mods.filter(m => selectItem(m) && m.profiles?.length && !ALL_MAP[m.id])) {
		const modName = nameOf("mods", x);
		const onHit = strip(x.effect).match(/命中：([^。]*。)/);
		x.profiles.forEach((pf, i) => {
			const id = `mw_${x.id.replace(/^wm_/, "")}${x.profiles.length > 1 ? `_${i + 1}` : ""}_data`;
			const w = {
				id, name: pf.name === modName ? `${modName}（附带武器）` : `${pf.name}（${modName}附带）`, ...licenseFields(x), source: x.source,
				mount: pf.mount || "Auxiliary", type: pf.type, damage: clone(pf.damage || []), range: clone(pf.range || []), tags: clone(pf.tags || []), sp: 0,
				on_hit: onHit ? onHit[1] : "", effect: pf.effect || "",
				description: `<p>【车卡器说明】武器改装「${modName}」附带的武器数据。安装该改装后，把这件武器拖到机甲上即可直接用它攻击；不占挂载点与 SP。${pf.no_bonuses ? "其他改装与核心奖励不适用于它。" : ""}</p>`,
			};
			if (pf.no_bonuses) { w.no_bonus = true; w.no_core_bonus = true; }
			out.weapons.push(finalize(w, "weapons"));
			audit.added.push({ kind: "weapons", id, name: w.name });
			audit.autoActions.push(`${x.id} → 附带武器「${w.name}」（${id}）`);
		});
	}

	// 状态与状况（核心包：核心规则书；扩展包：第三方扩展包如死环的新增状况）
	if (isCore) out.statuses = buildStatuses(audit);
	else {
		const tpSt = buildThirdPartyStatuses(tpPackCfg, OVERRIDES);
		if (tpSt.length) out.statuses = tpSt;
	}
	// NPC 模板与特性（扩展包）：Foundry 自带的官方补充书 NPC 数据，换成 source/fvtt/zh-npc.json 的中文
	if (!isCore) Object.assign(out, buildNpcs(audit));
	// 车卡器「NPC 构筑」的职业、模板与特性（核心包：核心规则书；扩展包：官方模组与第三方书）
	{
		const npc = buildBuilderNpcs(isCore, audit);
		for (const k of Object.keys(npc)) out[k] = [...(out[k] || []), ...npc[k]];
	}

	// 手工补译（若目标字段末尾已有自动附加的【车卡器说明】块，覆盖后自动保留）
	const byId = new Map([...kinds.flatMap(k => out[k].map(item => [item.id, item])), ...(out.statuses || []).map(item => [item.id, item])]);
	for (const [id, fields] of Object.entries(OVERRIDES)) {
		const item = byId.get(id);
		if (!item) { audit.mapErrors.push(`补译表中的 ${id} 不在内容包里`); continue; }
		for (const [p, v] of Object.entries(fields)) {
			const cur = getPath(item, p);
			const noteMatch = typeof cur === "string" && typeof v === "string" && !v.includes("【车卡器说明】") ? cur.match(/(<p><i>【车卡器说明】[\s\S]*?<\/i><\/p>)$/) : null;
			const nextVal = noteMatch ? v + noteMatch[1] : v;
			if (setPath(item, p, nextVal)) audit.overrides++;
			else audit.mapErrors.push(`补译表 ${id} 的路径 ${p} 不存在`);
		}
	}

	// 仍为英文的文字：名称不含汉字且有英文单词；其他文字含连续 4 个以上英文词（中文条目内的括号原名、引号引文与 ASCII 装饰字除外）
	const EN = /[A-Za-z][A-Za-z'’]+(?:[\s,\-–]+[A-Za-z][A-Za-z'’]*){3,}/;
	const EN_SCAN_EXEMPT = new Set(["fgto_dimensional_torus|description"]);
	const scan = (o, p, id) => {
		if (Array.isArray(o)) return o.forEach((v, i) => scan(v, `${p}[${i}]`, id));
		if (!o || typeof o !== "object") return;
		for (const [k, v] of Object.entries(o)) {
			const at = `${p}.${k}`.replace(/^\./, "");
			if (typeof v === "string") {
				const t = strip(v).trim();
				const tCheck = CJK.test(t)
					? t.replace(/（[^（）]*）/g, "").replace(/“[^”]*”/g, "").replace(/"[^"]*"/g, "")
					: t;
				// 名称：不含汉字且有英文单词；全大写的短代号（如用户资料中的「DMR」）不算
				if (k === "name" ? (!CJK.test(t) && /[A-Za-z]{3,}/.test(t) && !/^[A-Z0-9][A-Z0-9 \/.+-]{0,7}$/.test(t)) : (TEXT_FIELDS.includes(k) && !EN_SCAN_EXEMPT.has(`${id}|${at}`) && EN.test(tCheck)))
					audit.english.push({ id, path: at, text: t, raw: v });
			} else if (typeof v === "object") scan(v, at, id);
		}
	};
	for (const k of kinds) for (const item of out[k]) scan(item, "", item.id);
	const overlaidIds = new Set(audit.overlaid.map(o => o.target));

	// 官方补充书中没有被覆盖的条目（导入后仍是英文）
	const untouched = [];
	for (const k of kinds) for (const [id, { rec, pack }] of OFF[k]) if (!overlaidIds.has(id)) untouched.push({ kind: k, id, name: rec.name, pack });

	// 部署物 lid 由名字生成（"dep_" + 名字），重名会互相覆盖
	const depNames = new Map();
	const collectDeps = (o, owner) => {
		if (Array.isArray(o)) return o.forEach(v => collectDeps(v, owner));
		if (!o || typeof o !== "object") return;
		for (const [k, v] of Object.entries(o)) {
			if (k === "deployables" && Array.isArray(v)) for (const d of v) { const key = d.name.trim().replace(/[:\\\/\-\s]+/g, "_").toLowerCase(); const prev = depNames.get(key); if (prev && prev.json !== JSON.stringify(d)) audit.structure.push(`部署物「${d.name}」在 ${prev.owner} 与 ${owner} 中重名但内容不同，Foundry 中会互相覆盖`); else depNames.set(key, { owner, json: JSON.stringify(d) }); }
			else if (typeof v === "object") collectDeps(v, owner);
		}
	};
	for (const k of kinds) for (const item of out[k]) collectDeps(item, item.id);

	return { D, out, audit, untouched, packs, tpPacks, packId, P };
}

// ---- 状态与状况：Foundry 按 id（没有 id 时按 icon）生成 lid 并覆盖已有条目，所以保留官方的 icon / type / exclusive
function loadGlossary() {
	const ctx = {};
	vm.createContext(ctx);
	// glossary.js 是浏览器脚本，顶层 const 在 vm 中取不到，改成 var
	vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/js/glossary.js"), "utf8").replace(/^const /gm, "var "), ctx);
	return ctx.GLOSSARY_SRC;
}
function buildStatuses(audit) {
	const base = JSON.parse(fs.readFileSync(path.join(FVTT, "core", "statuses.json"), "utf8"));
	const map = JSON.parse(fs.readFileSync(path.join(FVTT, "statuses-zh.json"), "utf8"));
	const glossary = loadGlossary();
	const out = [];
	for (const s of base) {
		const m = map[s.icon];
		if (!m) { audit.mapErrors.push(`状态 ${s.name}（${s.icon}）没有对应的中文`); out.push(clone(s)); continue; }
		const g = glossary.filter(x => x.t === m.term);
		if (g.length !== 1) { audit.mapErrors.push(`状态 ${s.name}：术语库中「${m.term}」有 ${g.length} 条`); out.push(clone(s)); continue; }
		const effects = g[0].d.replace(/<p class="muted">([\s\S]*?)<\/p>/g, "<p><i>$1</i></p>");
		out.push({ ...clone(s), name: m.term, terse: m.terse, effects });
	}
	for (const icon of Object.keys(map)) if (!icon.startsWith("_") && !base.some(s => s.icon === icon)) audit.mapErrors.push(`statuses-zh.json 的 ${icon} 不在 Foundry 的状态数据中`);
	return out;
}

function buildThirdPartyStatuses(tpPackCfg, overrides) {
	const out = [];
	for (const p of tpPackCfg) {
		const f = path.join(FVTT, "thirdparty", p.snapshot, "statuses.json");
		if (!fs.existsSync(f)) continue;
		for (const s of JSON.parse(fs.readFileSync(f, "utf8"))) {
			const rec = clone(s);
			if (!rec.id && rec.name) rec.id = `st_${String(rec.name).trim().toLowerCase().replace(/\s+/g, "_")}`;
			if (overrides[rec.id]) {
				for (const [k, v] of Object.entries(overrides[rec.id])) setPath(rec, k, v);
			}
			out.push(rec);
		}
	}
	return out;
}

// ---- NPC：以官方记录为底（Foundry 按 id 覆盖），只换名称与说明类文字；类型、伤害、射程、标签等英文枚举不动。
// 特性的 origin.name 是所属模板 / 职业的名字，显示在特性标题上，换成同名模板的中文名。
const NPC_KINDS = ["npc_templates", "npc_features"];
const NPC_FILES = ["npc_classes", "npc_templates", "npc_features"];
function buildNpcs(audit) {
	const zhFile = path.join(FVTT, "zh-npc.json");
	const zh = fs.existsSync(zhFile) ? JSON.parse(fs.readFileSync(zhFile, "utf8")) : {};
	const out = { npc_templates: [], npc_features: [] };
	const root = path.join(FVTT, "official");
	for (const pack of fs.readdirSync(root).sort()) for (const kind of NPC_KINDS) {
		const f = path.join(root, pack, `${kind}.json`);
		if (fs.existsSync(f)) out[kind].push(...JSON.parse(fs.readFileSync(f, "utf8")));
	}
	if (!out.npc_templates.length && !out.npc_features.length) return {};
	const ids = new Set([...out.npc_templates, ...out.npc_features].map(x => x.id));
	for (const kind of NPC_KINDS) for (const rec of out[kind]) {
		for (const [p, v] of Object.entries(zh[rec.id] || {})) {
			if (setPath(rec, p, v)) audit.overrides++;
			else audit.mapErrors.push(`zh-npc.json 中 ${rec.id} 的路径 ${p} 不存在`);
		}
		if (!CJK_ALL.test(rec.name)) audit.english.push({ id: rec.id, path: "name", text: rec.name, raw: rec.name });
	}
	for (const id of Object.keys(zh)) if (!id.startsWith("_") && !ids.has(id)) audit.mapErrors.push(`zh-npc.json 中的 ${id} 不在官方 NPC 数据里`);
	// 模板英文名 → 中文名（从官方原文取英文名）
	const enName = {};
	for (const pack of fs.readdirSync(root)) {
		const f = path.join(root, pack, "npc_templates.json");
		if (fs.existsSync(f)) for (const t of JSON.parse(fs.readFileSync(f, "utf8"))) enName[t.name] = out.npc_templates.find(x => x.id === t.id)?.name;
	}
	for (const ft of out.npc_features) if (ft.origin?.name && enName[ft.origin.name]) ft.origin.name = enName[ft.origin.name];
	return out;
}
const CJK_ALL = /[㐀-鿿]/;

// 车卡器「NPC 构筑」的职业 / 模板 / 特性（assets/js/npc-classes.js）→ LCP 的 npc_classes / npc_templates / npc_features。
// 核心规则书的进核心包，其他书的进扩展包；尘墓模板已由 buildNpcs 用官方数据导出（同一组 id），这里跳过。
// 这样在 Foundry 里把职业拖到 NPC 上时，系统能在合集包里找到它的基础特性；从车卡器导出的 NPC JSON 自带全部物品，不依赖这些条目。
function loadNpcBuilderData() {
	const ctx = { window: {} };
	vm.runInNewContext(fs.readFileSync(path.join(ROOT, "assets/js/npc-classes.js"), "utf8"), ctx);
	return ctx.window.LANCER_NPC_CLASSES;
}
const npcHtml = s => (s ? "<p>" + String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>") + "</p>" : "");
// 车卡器数值键 → LCP 的 NPC 数值键（util/migrations.ts 的 convertNpcStats 认得这些）
const NPC_STAT_KEYS = { hp: "hp", armor: "armor", evasion: "evade", edef: "edef", speed: "speed", size: "size", heatcap: "heatcap", save: "save", sensor: "sensor", structure: "structure", stress: "stress", activations: "activations", hull: "hull", agi: "agility", sys: "systems", eng: "engineering" };
function packNpcFeature(f, owner, ownerType) {
	const effectText = (f.keywords ? "【" + f.keywords.join("，") + "】" + (f.effect ? "\n" : "") : "") + (f.effect || "") + (f.type !== "Weapon" && f.on_hit ? "\n命中：" + f.on_hit : "");
	// Foundry 的特性加成只有一组数值（migrateData 取第一层级）；按层级不同的加成（人类「老兵」）取 T1，原文在效果里
	const block = src => src && Object.fromEntries(Object.entries(src).map(([k, v]) => [NPC_STAT_KEYS[k] || k, Array.isArray(v) ? v[0] : v]));
	const x = {
		id: f.id, name: f.name, type: f.type, origin: { type: ownerType, name: owner.name, base: !!f.base },
		effect: npcHtml(effectText), tags: f.tags.map(t => (t.val === undefined ? { id: t.id } : { id: t.id, val: Array.isArray(t.val) ? `{${t.val.join("/")}}` : t.val })),
		locked: false, hide_active: false,
	};
	if (f.bonus) x.bonus = block(f.bonus);
	if (f.override) x.override = block(f.override);
	if (f.type === "Weapon") Object.assign(x, {
		weapon_type: [f.weapon_size, f.weapon_kind].filter(Boolean).join(" "),
		damage: f.damage.map(d => ({ type: d.type, damage: d.val })), range: f.range.map(r => ({ type: r.type, val: r.val })),
		on_hit: npcHtml(f.on_hit), accuracy: f.accuracy, attack_bonus: f.attack_bonus,
	});
	if (f.type === "Reaction") x.trigger = f.trigger || "";
	if (f.type === "Tech") {
		x.tech_type = f.tech_type === "Full" ? "Full" : "Quick";
		// 有攻击加值或准度才写：Foundry 只要这两个字段存在就当作科技攻击（unpackNpcFeature 的 tech_attack）
		if ((f.attack_bonus || []).some(Boolean) || (f.accuracy || []).some(Boolean)) { x.attack_bonus = f.attack_bonus || [0, 0, 0]; x.accuracy = f.accuracy || [0, 0, 0]; }
	}
	return x;
}
function buildBuilderNpcs(isCore, audit) {
	const C = loadNpcBuilderData();
	const mine = o => (isCore ? o.pack === "核心规则书" : o.pack !== "核心规则书" && o.pack !== "尘墓");
	const out = { npc_classes: [], npc_templates: [], npc_features: [] };
	for (const c of C.classes.filter(mine)) {
		out.npc_classes.push({
			id: c.id, name: c.name, role: c.role, power: 0, info: { flavor: npcHtml(c.flavor), tactics: npcHtml([c.tactics, c.custom_note && "定制：" + c.custom_note].filter(Boolean).join("\n")) },
			stats: Object.fromEntries(Object.entries(NPC_STAT_KEYS).map(([k, lk]) => [lk, c.stats[k]])),
			base_features: c.base.map(f => f.id), optional_features: c.optional.map(f => f.id),
		});
		for (const f of [...c.base, ...c.optional]) out.npc_features.push(packNpcFeature(f, c, "Class"));
	}
	for (const t of C.templates.filter(mine)) {
		out.npc_templates.push({ id: t.id, name: t.name, power: 0, description: npcHtml(t.description), base_features: t.base.map(f => f.id), optional_features: t.optional.map(f => f.id) });
		for (const f of [...t.base, ...t.optional]) out.npc_features.push(packNpcFeature(f, t, "Template"));
	}
	audit.builderNpcs = { classes: out.npc_classes.length, templates: out.npc_templates.length, features: out.npc_features.length };
	return out;
}

// ---- 极简 zip 写入（deflate），JSZip 可读
function zip(files) {
	const local = [], central = [];
	let offset = 0;
	for (const [name, text] of files) {
		const data = Buffer.from(text, "utf8");
		const comp = zlib.deflateRawSync(data, { level: 9 });
		const nameBuf = Buffer.from(name, "utf8");
		const crc = zlib.crc32(data);
		const head = Buffer.alloc(30);
		head.writeUInt32LE(0x04034b50, 0); head.writeUInt16LE(20, 4); head.writeUInt16LE(0x0800, 6); head.writeUInt16LE(8, 8);
		head.writeUInt16LE(0, 10); head.writeUInt16LE(0x21, 12); head.writeUInt32LE(crc >>> 0, 14);
		head.writeUInt32LE(comp.length, 18); head.writeUInt32LE(data.length, 22); head.writeUInt16LE(nameBuf.length, 26); head.writeUInt16LE(0, 28);
		local.push(head, nameBuf, comp);
		const cen = Buffer.alloc(46);
		cen.writeUInt32LE(0x02014b50, 0); cen.writeUInt16LE(20, 4); cen.writeUInt16LE(20, 6); cen.writeUInt16LE(0x0800, 8); cen.writeUInt16LE(8, 10);
		cen.writeUInt16LE(0, 12); cen.writeUInt16LE(0x21, 14); cen.writeUInt32LE(crc >>> 0, 16); cen.writeUInt32LE(comp.length, 20);
		cen.writeUInt32LE(data.length, 24); cen.writeUInt16LE(nameBuf.length, 28); cen.writeUInt32LE(offset, 42);
		central.push(cen, nameBuf);
		offset += 30 + nameBuf.length + comp.length;
	}
	const cenSize = central.reduce((n, b) => n + b.length, 0);
	const end = Buffer.alloc(22);
	end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10);
	end.writeUInt32LE(cenSize, 12); end.writeUInt32LE(offset, 16);
	return Buffer.concat([...local, ...central, end]);
}

function lcpFiles(out, P = PACKS.ext) {
	const files = [["lcp_manifest.json", JSON.stringify(P.manifest, null, 2)]];
	for (const k of P.kinds) if (out[k]?.length) files.push([`${k}.json`, JSON.stringify(out[k], null, 2)]);
	if (out.statuses?.length) files.push(["statuses.json", JSON.stringify(out.statuses, null, 2)]);
	for (const k of NPC_FILES) if (out[k]?.length) files.push([`${k}.json`, JSON.stringify(out[k], null, 2)]);
	return files;
}

function auditMarkdown({ out, audit, untouched, packs, tpPacks = [], packId, P }) {
	const isCore = packId === "core";
	const L = [];
	const cell = v => String(typeof v === "string" ? v : JSON.stringify(v)).replace(/\|/g, "\\|").replace(/\n/g, " ");
	L.push(`# Foundry LCP 导出核对表：${isCore ? "核心规则书" : "扩展内容"}`, "", "由 `node tools/build-lcp.js` 生成，请勿手改。", "");
	L.push(`内容包：${P.manifest.name} ${P.manifest.version}`, "");
	L.push("| 类别 | 条目数 |", "|---|---|", ...P.kinds.map(k => `| ${k} | ${out[k].length} |`), ...(out.statuses ? [`| statuses | ${out.statuses.length} |`] : []), ...NPC_FILES.filter(k => out[k]?.length).map(k => `| ${k} | ${out[k].length} |`), "");
	if (audit.builderNpcs) L.push(`其中来自车卡器「NPC 构筑」：职业 ${audit.builderNpcs.classes}、模板 ${audit.builderNpcs.templates}、特性 ${audit.builderNpcs.features}（数据见 \`source/npc/\`）。`, "");
	L.push(`- 覆盖官方条目：${audit.overlaid.length}`, `- 对接第三方 LCP 条目：${audit.thirdpartyOverlaid.length}`, `- 新增条目：${audit.added.length}`, `- 写入的车卡器说明：${audit.notes} 条`, `- 补译：${audit.overrides} 处`, "");
	L.push("官方数据版本：" + packs.map(p => `${p.name} ${p.version}`).join("，"), "");
	if (tpPacks.length) L.push("第三方 LCP 版本：" + tpPacks.map(p => `${p.name} ${p.version}`).join("，"), "");
	if (audit.mapErrors.length) L.push("## 映射错误", "", ...audit.mapErrors.map(s => `- ${s}`), "");
	L.push("## 数值差异（以车卡器为准）", "",
		isCore ? "只采用车卡器有意改过的数值（data.js 与车卡器的 lancer-data 副本不同，例如 v3.5 修正），其余沿用 Foundry 的 lancer-data。"
			: "覆盖官方条目时改用了车卡器的数值。这里列出与官方不同之处，便于确认是有意调整还是转录差异。", "");
	if (audit.numberDiffs.length) {
		L.push("| 条目 | 字段 | 官方 | 车卡器 |", "|---|---|---|---|");
		for (const d of audit.numberDiffs) L.push(`| ${d.name}（${d.id}） | ${d.field} | ${cell(d.official)} | ${cell(d.builder)} |`);
	} else L.push("无。");
	L.push("", "## 结构不一致", "", "官方与车卡器的动作、部署物等数量不同时保留官方结构，对应文字仍是英文。", "");
	L.push(...(audit.structure.length ? audit.structure.map(s => `- ${s}`) : ["无。"]));
	L.push("", "## 覆盖后仍为英文的文字", "");
	L.push(`补译方法：把 \`dist/fvtt/${P.todo}\` 中需要的条目复制到 \`source/fvtt/${P.overrides}\`，把英文换成中文后重新运行构建。`, "");
	if (audit.english.length) { L.push("| 条目 | 位置 | 英文 |", "|---|---|---|"); for (const e of audit.english) L.push(`| ${e.id} | ${e.path} | ${cell(e.text.length > 160 ? e.text.slice(0, 160) + "…" : e.text)} |`); }
	else L.push("无。");
	L.push("", "## 自动修正", "", ...(audit.fixes.length ? audit.fixes.map(s => `- ${s}`) : ["无。"]));
	if (!isCore) L.push("", "## 自动生成的动作按钮", "", "说明块直接转换；正文里的动作来自 `source/fvtt/ext-actions.json`（`node tools/draft-ext-actions.js` 生成草稿，人工核对）。", "", ...(audit.autoActions.length ? audit.autoActions.map(s => `- ${s}`) : ["无。"]));
	if (!isCore) {
		L.push("", "## 覆盖的官方条目", "", "| 类别 | 车卡器 id | 官方 id | 补充书 | 中文名 | 官方名 |", "|---|---|---|---|---|---|");
		for (const o of audit.overlaid) L.push(`| ${o.kind} | ${o.id} | ${o.target} | ${o.pack} | ${cell(o.name)} | ${cell(o.officialName)} |`);
	}
	if (!isCore && audit.thirdpartyOverlaid.length) {
		L.push("", "## 对接的第三方 LCP 条目", "", "| 类别 | 车卡器 id | LCP id | 扩展包 | 中文名 | 英文名 |", "|---|---|---|---|---|---|");
		for (const o of audit.thirdpartyOverlaid) L.push(`| ${o.kind} | ${o.id} | ${o.target} | ${o.pack} | ${cell(o.name)} | ${cell(o.officialName)} |`);
	}
	L.push("", `## ${isCore ? "lancer-data" : "官方补充书"}中未覆盖的条目（导入后仍为英文）`, "", "| 类别 | 官方 id | 名称 | 来源 |", "|---|---|---|---|");
	for (const u of untouched) L.push(`| ${u.kind} | ${u.id} | ${cell(u.name)} | ${u.pack} |`);
	if (!untouched.length) L.push("| — | — | 无 | — |");
	if (!isCore) {
		L.push("", "## 新增条目", "", "| 类别 | id | 名称 |", "|---|---|---|");
		for (const a of audit.added) L.push(`| ${a.kind} | ${a.id} | ${cell(a.name)} |`);
	}
	return L.join("\n") + "\n";
}

function writePack(packId) {
	const result = build(packId);
	const P = result.P;
	const dist = path.join(ROOT, "dist", "fvtt");
	fs.mkdirSync(dist, { recursive: true });
	fs.writeFileSync(path.join(dist, P.lcp), zip(lcpFiles(result.out, P)));
	fs.writeFileSync(path.join(ROOT, "docs", P.audit), auditMarkdown(result));
	const a = result.audit;
	const todo = {};
	for (const e of a.english) (todo[e.id] = todo[e.id] || {})[e.path] = e.raw; // 保留 HTML，译文须保留同样的标签
	fs.writeFileSync(path.join(dist, P.todo), JSON.stringify(todo, null, "\t") + "\n");
	console.log(`[${packId}] LCP：dist/fvtt/${P.lcp}（${P.kinds.map(k => `${k} ${result.out[k].length}`).join("，")}）`);
	console.log(`[${packId}] 覆盖官方 ${a.overlaid.length}，对接第三方 ${a.thirdpartyOverlaid.length}，新增 ${a.added.length}；数值差异 ${a.numberDiffs.length}，结构不一致 ${a.structure.length}，残留英文 ${a.english.length}，自动修正 ${a.fixes.length}，补译 ${a.overrides}；核对表 docs/${P.audit}`);
	if (a.mapErrors.length) { console.error(`[${packId}] 映射错误：\n  ` + a.mapErrors.join("\n  ")); process.exitCode = 1; }
}

if (require.main === module) {
	const arg = process.argv[2];
	if (arg && !PACKS[arg]) { console.error(`未知的内容包：${arg}（可选 ${Object.keys(PACKS).join(" / ")}）`); process.exit(1); }
	for (const id of arg ? [arg] : Object.keys(PACKS)) writePack(id);
}

module.exports = { build, zip, lcpFiles, loadOfficial, loadThirdPartyPacks, loadThirdPartyMap, SOURCE_ALIASES, ENUM, KINDS, CORE_KINDS, TEXT_FIELDS, PACKS, MANIFEST, freqOk, NPC_FILES };


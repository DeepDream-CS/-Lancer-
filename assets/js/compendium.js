"use strict";
// 📖 机甲图鉴（Lancer Mech Compendium）独立全量阅览模块
// 统一聚合全库全部机甲（266 部正式规则书机甲 + 55 部扩展展示库机甲 = 321 部 · 30 本书目），纯只读阅览，绝不改动正式车卡数据与角色存档。
// 为「有官方立绘机甲」与「纯文字档案机甲」分别提供两套独立设计的 UI 体系（画册双栏展台 / 军工战术规格书头图，以及独立的目录条目与总览卡片），杜绝无图留白。

const mcState = {
	q: "",
	bookGroup: "", // "" | "core" | "official_ext" | "official_mod" | "thirdparty" | "showcase"
	bookId: "",
	maker: "",
	role: "",
	artMode: "all", // "all" | "art" | "text"
	licType: "", // "" | "standard" | "variant" | "special"
	mounts: [], // e.g. ["Heavy", "Heavy"] or ["Main", "Flex"]
	mountExact: false, // false = 至少包含, true = 完全一致
	sizes: [], // e.g. ["0.5", "1"]
	flags: [], // e.g. ["armor2", "efficient"]
	sort: "", // "" | "hp_desc" | "speed_desc" ...
	advOpen: false,
	groupBy: "book", // "book" | "maker"
	viewMode: "split", // "split" | "grid"
	selectedId: "",
	licRank: 0, // 0 | 1 | 2 | 3
	gmsTab: "weapon", // "weapon" | "system" (for Everest / GMS free frames)
	shelfMode: "auto", // "auto" | "expanded" | "collapsed"
	lightboxId: "",
};

const MC_GROUP_ORDER = [
	{ id: "core", label: "官方核心规则", short: "核心", color: "#6ec1e4" },
	{ id: "official_ext", label: "官方扩展", short: "官方扩展", color: "#e8b85b" },
	{ id: "official_mod", label: "官方模组", short: "官方模组", color: "#57c7a5" },
	{ id: "thirdparty", label: "第三方正式扩展", short: "第三方", color: "#b68df2" },
	{ id: "showcase", label: "扩展展示库 · 非车卡", short: "展示库", color: "#18a66a" },
];

const MC_MAKER_COLOR = {
	"GMS": "#c93a32",
	"IPS-N": "#cc4338",
	"SSC": "#d4a024",
	"HORUS": "#18a66a",
	"HA": "#8b5cf6",
};
const MC_ACT_ZH = {
	"Protocol": "协定",
	"Quick": "快速动作",
	"Full": "完整动作",
	"Free": "自由动作",
	"Reaction": "反应",
	"Invade": "入侵",
	"Quick Tech": "快速科技",
	"Full Tech": "完整科技",
	"Passive": "被动",
	"Downtime": "休整动作",
	"None": "无需动作",
	"No Action": "无需动作",
};
const MC_FREQ_ZH = {
	"1/round": "1/轮",
	"1/turn": "1/回合",
	"1/scene": "1/场景",
	"1/mission": "1/任务",
	"Unlimited": "无次数限制",
};
const MC_MOUNT_ZH = {
	"Main": "主挂载点",
	"Aux": "副挂载点",
	"Auxiliary": "副挂载点",
	"Flex": "灵活挂载点",
	"Main/Aux": "主/副挂载点",
	"Aux/Aux": "副/副挂载点",
	"Heavy": "重型挂载点",
	"Superheavy": "超重型挂载点",
	"Integrated": "内建挂载点",
	"Ship-class": "舰载级",
	"Drone": "无人机",
};
const MC_MOUNT_SHORT = {
	"Main": "主",
	"Aux": "副",
	"Auxiliary": "副",
	"Flex": "灵活",
	"Main/Aux": "主/副",
	"Aux/Aux": "副/副",
	"Heavy": "重型",
	"Superheavy": "超重型",
	"Integrated": "内建",
	"Ship-class": "舰载级",
	"Drone": "无人机",
};
const MC_WTYPE_ZH = {
	"Melee": "近战",
	"CQB": "CQB",
	"Rifle": "步枪",
	"Launcher": "发射器",
	"Cannon": "大炮",
	"Nexus": "巢房",
	"Special": "特殊",
	"???": "特殊",
	"Spool Weapon": "卷绕武器",
	"Polearm": "长枪",
	"Impact": "冲击",
};
const MC_STYPE_ZH = {
	"System": "系统",
	"Shield": "盾牌",
	"Tech": "科技",
	"Drone": "无人机",
	"Deployable": "可展开",
	"Mine": "地雷",
	"AI": "AI",
	"Flight System": "飞行系统",
};
const MC_ROLE_ZH = {
	"Balanced": "均衡",
	"Striker": "打击",
	"Controller": "控制",
	"Support": "支援",
	"Defender": "防御",
	"Artillery": "炮击",
};
const MC_DMG_ZH = {
	"Kinetic": "动能",
	"Explosive": "爆炸",
	"Energy": "能量",
	"Heat": "热度",
	"Burn": "燃烧",
	"Variable": "可变",
};
const MC_RNG_ZH = {
	"Range": "射程",
	"Threat": "威胁",
	"Blast": "溅射",
	"Burst": "爆发",
	"Line": "线形",
	"Cone": "锥形",
	"Thrown": "投掷",
};
const MC_HIDDEN_TAGS = [
	"tg_pilot_weapon", "tg_gear", "tg_personal_armor",
	"tg_set_damage_type", "tg_set_max_uses", "tg_set_damage_value",
	"tg_no_cascade", "tg_irreducible",
];

function mcEsc(s) {
	return typeof esc === "function"
		? esc(s)
		: String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}
function mcAsList(v) {
	if (Array.isArray(v)) return v.filter(Boolean);
	if (v && typeof v === "object") return [v];
	return [];
}
function mcRuleText(s) {
	if (!s) return "";
	if (typeof s === "object") return String(s.detail || s.text || s.effect || "");
	return String(s);
}
function mcStripHtml(s) {
	return mcRuleText(s)
		.replace(/<br\s*\/?>/gi, "\n")
		.replace(/<\/(p|li|tr|div)>/gi, "\n")
		.replace(/<[^>]+>/g, "")
		.replace(/\n{3,}/g, "\n\n")
		.trim();
}
function mcNormalizeKey(s) {
	return String(s || "").replace(/’/g, "'").toLowerCase();
}
function mcCleanLore(s) {
	return String(s || "").replace(/^-{4,}\s*/g, "").trim();
}
function mcLoreHtml(text) {
	const raw = mcCleanLore(text);
	if (!raw) return "";
	if (/<(p|ul|ol|div|blockquote)\b/i.test(raw)) return raw;
	if (/<\/?(br|i|b|em|strong|code|span|sub|sup)\b/i.test(raw)) {
		const normalized = /<(i|b|em|strong|code|span|sub|sup)\b/i.test(raw)
			? raw
			: raw.replace(/(?:<br\s*\/?>\s*)+/gi, "\n\n");
		return normalized
			.split(/\n{2,}/)
			.map(p => p.trim())
			.filter(Boolean)
			.map(p => `<p>${p.replace(/\n/g, "<br>")}</p>`)
			.join("");
	}
	return raw
		.split(/\n{2,}/)
		.map(p => p.trim())
		.filter(Boolean)
		.map(p => `<p>${mcEsc(p).replace(/\n/g, "<br>")}</p>`)
		.join("");
}
function mcRichHtml(text) {
	const raw = mcRuleText(text);
	if (!raw) return "";
	if (/<(p|ul|ol|table|div)\b/i.test(raw)) return raw;
	return raw
		.split(/\n{2,}/)
		.map(p => p.trim())
		.filter(Boolean)
		.map(p => `<p>${p.replace(/\n/g, "<br>")}</p>`)
		.join("");
}
function mcSizeText(sz) {
	return sz === 0.5 ? "½" : String(sz ?? "—");
}
function mcActLabel(act) {
	return MC_ACT_ZH[act] || (typeof ACT === "object" && ACT?.[act]) || act || "";
}
function mcFreqLabel(freq) {
	if (!freq) return "";
	if (MC_FREQ_ZH[freq]) return MC_FREQ_ZH[freq];
	return String(freq)
		.replace(/(\d+)\s*\/\s*round/i, "$1/轮")
		.replace(/(\d+)\s*\/\s*turn/i, "$1/回合")
		.replace(/(\d+)\s*\/\s*scene/i, "$1/场景")
		.replace(/unlimited/i, "无次数限制");
}
function mcStatExpr(v) {
	if (v == null) return "—";
	return String(v)
		.replace(/\{grit\}/gi, "毅力")
		.replace(/\{evasion\}/gi, "同机甲")
		.replace(/\{edef\}/gi, "同机甲")
		.replace(/\{speed\}/gi, "同机甲");
}
function mcRangeText(range) {
	return (range || []).map(r => `${MC_RNG_ZH[r.type] || r.type}${r.val === "N/A" ? "：无" : " " + r.val}`).join(" · ");
}
function mcDmgText(dmg) {
	return (dmg || []).filter(d => d.val !== "N/A").map(d => {
		const k = d.type ? d.type[0].toUpperCase() + d.type.slice(1) : "";
		return `${d.val} ${MC_DMG_ZH[k] || d.type || ""}`;
	}).join(" + ");
}
function mcTagMap(bookTags) {
	const map = Object.assign({}, typeof TAGS === "object" && TAGS ? TAGS : {});
	for (const t of bookTags || []) map[t.id] = t;
	return map;
}
function mcTagLabel(t, tagMap) {
	if (!t) return "";
	const def = tagMap[t.id] || (t.name ? t : null);
	if (!def) return t.id;
	const basic = ["tg_accurate", "tg_inaccurate", "tg_overkill"].includes(t.id);
	return String(def.name || t.id).replace(/\{VAL\}/g, String(t.val ?? (basic ? "" : "X"))).trim();
}
function mcTagsHtml(tags, bookTags) {
	const tagMap = mcTagMap(bookTags);
	return (tags || [])
		.filter(t => t && !MC_HIDDEN_TAGS.includes(t.id))
		.map(t => {
			const def = tagMap[t.id] || (t.name ? t : null);
			const tip = def?.description
				? String(def.description).replace(/\{VAL\}/g, String(t.val ?? (["tg_accurate", "tg_inaccurate", "tg_overkill"].includes(t.id) ? 1 : "X")))
				: "";
			const extraCls = t.id === "tg_ai" ? " exo-ai" : t.id === "tg_exotic" ? " exo" : "";
			return `<span class="tag${extraCls}" title="${mcEsc(tip)}">${mcEsc(mcTagLabel(t, tagMap))}</span>`;
		})
		.join("");
}
function mcItemZhName(it) {
	if (!it) return "";
	if (it.zh_name) return it.zh_name;
	if (typeof Z === "object" && Z?.gms?.[it.name]?.name) return Z.gms[it.name].name;
	return it.name || "";
}
function mcItemLoreText(it) {
	if (!it) return "";
	const loreMap = typeof window !== "undefined" ? window.LANCER_LORE?.items : null;
	if (it.description && !/^Gained from\b/i.test(it.description)) return mcCleanLore(it.description);
	if (loreMap?.[it.id]?.text) return mcCleanLore(loreMap[it.id].text);
	return "";
}
function mcItemTags(it, kind) {
	if (kind === "system" && typeof systemTags === "function") {
		try { return systemTags(it); } catch (_) { /* fallback below */ }
	}
	return it.tags || [];
}
function mcLeadSentence(text, maxLen = 148) {
	const plain = mcStripHtml(text).replace(/\s+/g, " ").trim();
	if (!plain) return "";
	if (plain.length <= maxLen) return plain;
	const cut = plain.slice(0, maxLen);
	const m = cut.match(/^(.{45,}?[。！？!?…」”])/);
	if (m) return m[1];
	return cut.replace(/[，、；：,\s]+$/, "") + "…";
}

// 六角格占格示意图（支持 ½ / 1 / 2 / 3 / 4）
function mcHexFootprintSvg(size, color) {
	const coords = {
		0.5: [[0, 0]],
		1: [[0, 0]],
		2: [[0, 0], [1, 0], [0, 1]],
		3: [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [1, -1], [-1, 1]],
		4: [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [1, -1], [-1, 1], [2, -1], [1, 1], [-1, 2], [-2, 1], [0, -2]],
	}[size] || [[0, 0]];
	const r = size === 0.5 ? 11 : size <= 1 ? 15 : size === 2 ? 12 : size === 3 ? 9.5 : 7.5;
	const pts = coords.map(([q, s]) => ({
		x: r * 1.5 * q,
		y: r * Math.sqrt(3) * (s + q / 2),
	}));
	const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
	const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
	const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
	const hexPoly = (px, py, rad) => {
		const p = [];
		for (let i = 0; i < 6; i++) {
			const ang = (Math.PI / 180) * (60 * i);
			p.push(`${(px + rad * Math.cos(ang)).toFixed(1)},${(py + rad * Math.sin(ang)).toFixed(1)}`);
		}
		return p.join(" ");
	};
	const stroke = color || "#6ec1e4";
	const polys = pts.map(p => {
		const x = 40 + (p.x - cx), y = 34 + (p.y - cy);
		return `<polygon points="${hexPoly(x, y, r - 0.8)}" fill="rgba(110,193,228,0.16)" stroke="${mcEsc(stroke)}" stroke-width="1.45"/>`;
	}).join("");
	const innerRing = size === 0.5
		? `<polygon points="${hexPoly(40, 34, 15.5)}" fill="none" stroke="rgba(255,255,255,0.22)" stroke-dasharray="2.5 2" stroke-width="1"/>`
		: "";
	return `<svg viewBox="0 0 80 68" aria-hidden="true">${innerRing}${polys}</svg>`;
}

// ---------- 构建全量只读机甲图鉴目录（懒加载缓存） ----------
let mcCatalogCache = null;

function mcBuildCatalog() {
	if (mcCatalogCache) return mcCatalogCache;

	const data = (typeof D === "object" && D) || (typeof window !== "undefined" && window.LANCER_DATA) || { frames: [], weapons: [], systems: [], mods: [], frame_books: [], manufacturers: [], core_bonuses: [] };
	const artMap = (typeof window !== "undefined" && window.LANCER_COMPENDIUM_ART) || {};
	const scBooks = (typeof window !== "undefined" && window.LANCER_SHOWCASE?.books) || [];
	const groupMeta = Object.fromEntries(MC_GROUP_ORDER.map(g => [g.id, g]));
	const makerInfoMap = {};
	for (const mk of data.manufacturers || []) {
		makerInfoMap[mk.id] = {
			id: mk.id,
			name: (typeof makerName === "function" ? makerName(mk.id) : mk.name || mk.id),
			color: mk.color || MC_MAKER_COLOR[mk.id] || "#6ec1e4",
			quote: mk.quote || "",
			description: mk.description || "",
		};
	}
	for (const sb of scBooks) {
		for (const mk of sb.manufacturers || []) {
			if (!makerInfoMap[mk.id]) {
				makerInfoMap[mk.id] = {
					id: mk.id,
					name: `${mk.id} ${mk.name}`,
					color: mk.color || "#6ec1e4",
					quote: mk.quote || "",
					description: mk.description || "",
				};
			}
		}
	}

	const formalFrameById = Object.fromEntries((data.frames || []).map(f => [f.id, f]));
	const weaponById = Object.fromEntries((data.weapons || []).map(w => [w.id, w]));
	const systemById = Object.fromEntries((data.systems || []).map(s => [s.id, s]));
	const cbById = Object.fromEntries((data.core_bonuses || []).map(c => [c.id, c]));

	// 预索引正式牌照装备（按 license_id 或规范化 license 名）
	const formalLicIndex = new Map();
	const pushLicIdx = (key, entry) => {
		if (!key) return;
		if (!formalLicIndex.has(key)) formalLicIndex.set(key, []);
		formalLicIndex.get(key).push(entry);
	};
	for (const [kind, list] of [["weapon", data.weapons || []], ["system", data.systems || []], ["mod", data.mods || []]]) {
		for (const it of list) {
			if (!it || it.exotic || !(it.license_level >= 1 && it.license_level <= 3)) continue;
			const rec = { rank: Number(it.license_level), kind, it };
			if (it.license_id) pushLicIdx("id:" + it.license_id, rec);
			if (it.license) pushLicIdx("nm:" + mcNormalizeKey(it.license), rec);
		}
	}
	function getFormalLicenseRanks(baseFrame) {
		if (!baseFrame) return null;
		const byRank = { 1: [], 2: [], 3: [] };
		const seen = new Set();
		const candidates = [
			...(formalLicIndex.get("id:" + baseFrame.id) || []),
			...(formalLicIndex.get("nm:" + mcNormalizeKey(baseFrame.name)) || []).filter(e => !e.it.license_id || e.it.license_id === baseFrame.id),
		];
		for (const e of candidates) {
			if (seen.has(e.it.id)) continue;
			seen.add(e.it.id);
			if (e.rank >= 1 && e.rank <= 3) byRank[e.rank].push(e);
		}
		const total = byRank[1].length + byRank[2].length + byRank[3].length;
		return total ? { ranks: byRank, total } : null;
	}

	// GMS LL0 通用装备清单（供埃弗勒斯及其变体查阅）
	const gmsGear = {
		weapons: (data.weapons || []).filter(w => w.source === "GMS" && !w.license_level && !w.exotic),
		systems: (data.systems || []).filter(s => s.source === "GMS" && !s.license_level && !s.exotic),
	};

	const books = [];
	const bookById = {};
	const entries = [];

	// 1. 注册全部正式书目
	for (const bk of data.frame_books || []) {
		const rec = {
			id: bk.id,
			name: bk.name,
			short: bk.short || bk.name,
			group: bk.group || "thirdparty",
			groupLabel: groupMeta[bk.group]?.label || "扩展",
			color: groupMeta[bk.group]?.color || "#b68df2",
			official: !!bk.official,
			isShowcase: false,
			file: bk.file || "",
			tags: [],
			extra_rules: [],
			total: 0,
			artCount: 0,
			textCount: 0,
		};
		books.push(rec);
		bookById[rec.id] = rec;
	}

	// 2. 归一化全部 208 部正式骨架
	for (const f of data.frames || []) {
		const bi = typeof frameBookInfo === "function" ? frameBookInfo(f) : { id: f.book_id || "core", name: f.pack || "核心规则书", short: f.book_short || "核心规则书", group: f.book_group || "core", groupLabel: "官方核心规则", official: !f.ext, page: f.pdf_page || null };
		const bk = bookById[bi.id];
		const zhName = typeof frameName === "function" ? frameName(f) : f.name;
		const enName = f.name && f.name !== zhName ? f.name : "";
		const art = artMap[f.id] || null;
		const mk = makerInfoMap[f.source] || { id: f.source, name: f.source, color: MC_MAKER_COLOR[f.source] || "#6ec1e4", quote: "", description: "" };
		const isEverestFamily = f.id === "mf_standard_pattern_i_everest" || f.variant_of === "mf_standard_pattern_i_everest";
		const baseFrame = f.variant_of ? formalFrameById[f.variant_of] : f;
		const baseZh = baseFrame ? (typeof frameName === "function" ? frameName(baseFrame) : baseFrame.name) : "";
		const baseEn = baseFrame && baseFrame.name !== baseZh ? baseFrame.name : "";

		// 解析核心系统与特征内建武器/系统
		const cs = f.core_system || {};
		const coreIntegIds = [...new Set(cs.integrated || [])];
		const coreIntegItems = coreIntegIds.map(id => {
			if (weaponById[id]) return { kind: "weapon", it: weaponById[id] };
			if (systemById[id]) return { kind: "system", it: systemById[id] };
			return null;
		}).filter(Boolean);
		const traits = (f.traits || []).map(t => ({
			...t,
			integrated_items: [...new Set(t.integrated || [])].map(id => {
				if (weaponById[id]) return { kind: "weapon", it: weaponById[id] };
				if (systemById[id]) return { kind: "system", it: systemById[id] };
				return null;
			}).filter(Boolean),
		}));

		// 牌照类型与 I–III 级装备
		let licType = "standard";
		let licenseData = null;
		let licenseNote = `${f.source} · 独立 I–III 级牌照骨架`;
		let coreBonusReq = null;

		if (f.required_core_bonus) {
			licType = "special";
			const cb = cbById[f.required_core_bonus];
			const cbZh = cb ? (typeof plain === "function" ? plain("cb", cb) : cb.name) : f.required_core_bonus;
			licenseNote = `备用机甲 · 需核心奖励「${cbZh}」解锁，无独立 I–III 级牌照`;
			if (cb) {
				const zHtml = typeof Z === "object" && Z?.cb?.[mcNormalizeKey(cb.name)]?.html;
				coreBonusReq = { id: cb.id, zh_name: cbZh, name: cb.name, source: cb.source, html: zHtml || cb.effect || "", description: cb.description || "" };
			}
			licenseData = { kind: "core_bonus", coreBonus: coreBonusReq, total: 0, ranks: { 1: [], 2: [], 3: [] } };
		} else if (isEverestFamily) {
			licType = "special";
			licenseNote = f.variant_of
				? `GMS 通用变体（${baseZh}变体）· LL0 起免费选用，无需牌照`
				: "GMS 银河标准通用骨架 · LL0 起免费选用，无需牌照";
			licenseData = { kind: "gms_free", total: gmsGear.weapons.length + gmsGear.systems.length, ranks: { 1: [], 2: [], 3: [] } };
		} else {
			if (f.variant_of) {
				licType = "variant";
				licenseNote = `${baseFrame?.source || f.source} ${baseZh}变体 · 与标准骨架共用牌照 II，装备沿用原牌照`;
			}
			const got = getFormalLicenseRanks(baseFrame);
			if (got) {
				licenseData = {
					kind: "license",
					inherited: !!f.variant_of,
					baseNameZh: baseZh,
					baseNameEn: baseEn || baseFrame?.name || "",
					ranks: got.ranks,
					total: got.total,
				};
			}
		}

		// 扩展规则注记与官方勘误补充
		let extRuleItems = [];
		if (f.ext && Array.isArray(data.ext_rules)) {
			const rawJson = JSON.stringify(f);
			extRuleItems = data.ext_rules.filter(r => (r.term === "变体" ? f.variant_of : rawJson.includes(r.term)));
		}
		const suppHtml = typeof officialSupplementHtml === "function" ? officialSupplementHtml(f) : "";

		const entry = {
			uid: "formal:" + f.id,
			id: f.id,
			isShowcase: false,
			zh_name: zhName,
			en_name: enName,
			source: f.source,
			maker_label: mk.name,
			maker_color: mk.color,
			maker_quote: mk.quote,
			book_id: bi.id,
			book_name: bk?.name || bi.name,
			book_short: bk?.short || bi.short,
			book_group: bi.group,
			book_group_label: groupMeta[bi.group]?.label || bi.groupLabel,
			official: !!bi.official,
			pdf_page: f.pdf_page || bi.page || null,
			mechtype: f.mechtype || [],
			stats: f.stats || {},
			mounts: f.mounts || [],
			traits,
			core_system: {
				...cs,
				integrated_items: [
					...coreIntegItems,
					...(cs.integrated_weapons || []).map(w => ({ kind: "weapon", it: w })),
				],
			},
			description: f.description || "",
			variant_of: f.variant_of || "",
			base_frame_zh: f.variant_of ? baseZh : "",
			base_frame_en: f.variant_of ? baseEn : "",
			licType,
			license_note: licenseNote,
			license_rule_note: f.maker_note || "",
			licenseData,
			extRuleItems,
			suppHtml,
			bookTags: [],
			art: art ? { path: art.path, hasAlpha: !!art.hasAlpha, w: art.w || 0, h: art.h || 0 } : null,
			hasArt: !!art,
			raw: f,
		};
		entries.push(entry);
		if (bk) {
			bk.total++;
			if (entry.hasArt) bk.artCount++; else bk.textCount++;
		}
	}

	// 3. 归一化全部 55 部扩展展示库骨架（清晰标注为「展示库 · 非车卡」，保留完整原画与独立/继承牌照）
	for (const sb of scBooks) {
		const scBookId = "sc:" + sb.id;
		const bkRec = {
			id: scBookId,
			rawBookId: sb.id,
			name: sb.name,
			short: sb.name.replace(/\s+[\d.]+$/, ""),
			group: "showcase",
			groupLabel: groupMeta.showcase.label,
			color: sb.accent || "#18a66a",
			official: false,
			isShowcase: true,
			author: sb.author || "",
			version: sb.version || "",
			tags: sb.tags || [],
			extra_rules: sb.extra_rules || [],
			total: 0,
			artCount: 0,
			textCount: 0,
		};
		books.push(bkRec);
		bookById[bkRec.id] = bkRec;

		for (const f of sb.frames || []) {
			const mk = makerInfoMap[f.source] || { id: f.source, name: f.source, color: MC_MAKER_COLOR[f.source] || sb.accent || "#6ec1e4", quote: "", description: "" };
			const zhName = f.zh_name || f.name;
			const enName = f.name && f.name !== zhName ? f.name : "";
			const hasImg = !!f.image;
			const hasAlpha = hasImg && !/\.jpe?g$/i.test(f.image);

			// 复用展示库牌照解析（优先自带 license_gear → 同册母体 → 正式核心库母体）
			let licenseData = null;
			const byRank = { 1: [], 2: [], 3: [] };
			const pushRank = (r, kind, raw) => {
				const n = Number(r);
				if (n >= 1 && n <= 3) byRank[n].push({ rank: n, kind, it: raw });
			};
			if (Array.isArray(f.license_gear) && f.license_gear.length) {
				for (const g of f.license_gear) pushRank(g.rank || g.license_level, g.kind || (g.mount ? "weapon" : g.allowed_types || g.allowed_sizes ? "mod" : "system"), g);
				licenseData = { kind: "license", inherited: false, baseNameZh: zhName, baseNameEn: enName || f.name, ranks: byRank, total: byRank[1].length + byRank[2].length + byRank[3].length };
			} else if (f.base_frame_id) {
				const sameBase = (sb.frames || []).find(x => x.id === f.base_frame_id);
				if (sameBase && Array.isArray(sameBase.license_gear) && sameBase.license_gear.length) {
					for (const g of sameBase.license_gear) pushRank(g.rank || g.license_level, g.kind || (g.mount ? "weapon" : g.allowed_types || g.allowed_sizes ? "mod" : "system"), g);
					licenseData = { kind: "license", inherited: true, baseNameZh: f.base_frame_zh || sameBase.zh_name, baseNameEn: f.base_frame_en || sameBase.name, ranks: byRank, total: byRank[1].length + byRank[2].length + byRank[3].length };
				} else if (formalFrameById[f.base_frame_id]) {
					const got = getFormalLicenseRanks(formalFrameById[f.base_frame_id]);
					if (got) {
						const bf = formalFrameById[f.base_frame_id];
						licenseData = {
							kind: "license",
							inherited: true,
							baseNameZh: f.base_frame_zh || (typeof frameName === "function" ? frameName(bf) : bf.name),
							baseNameEn: f.base_frame_en || bf.name,
							ranks: got.ranks,
							total: got.total,
						};
					}
				}
			}

			const cs = f.core_system || {};
			const entry = {
				uid: "sc:" + f.id,
				id: f.id,
				isShowcase: true,
				showcaseBookId: sb.id,
				zh_name: zhName,
				en_name: enName,
				source: f.source,
				maker_label: mk.name,
				maker_color: mk.color,
				maker_quote: mk.quote,
				book_id: bkRec.id,
				book_name: sb.name,
				book_short: bkRec.short,
				book_group: "showcase",
				book_group_label: groupMeta.showcase.label,
				official: false,
				origin_faction: f.origin_faction || "",
				pdf_page: f.pdf_page || null,
				mechtype: f.mechtype || [],
				stats: f.stats || {},
				mounts: f.mounts || [],
				traits: (f.traits || []).map(t => ({ ...t, integrated_items: [] })),
				core_system: {
					...cs,
					integrated_items: (cs.integrated_weapons || []).map(w => ({ kind: "weapon", it: w })),
				},
				description: f.description || "",
				variant_of: f.base_frame_id || "",
				base_frame_zh: f.base_frame_zh || "",
				base_frame_en: f.base_frame_en || "",
				licType: f.base_frame_id ? "variant" : "standard",
				license_note: f.license_note || (f.base_frame_zh ? `${f.base_frame_zh}变体` : `${f.source} · 独立 I–III 级牌照骨架`),
				license_rule_note: f.license_rule_note || "",
				licenseData,
				extRuleItems: [],
				suppHtml: "",
				bookTags: sb.tags || [],
				art: hasImg ? { path: f.image, hasAlpha, w: 0, h: 0 } : null,
				hasArt: hasImg,
				raw: f,
			};
			entries.push(entry);
			bkRec.total++;
			if (entry.hasArt) bkRec.artCount++; else bkRec.textCount++;
		}
	}

	// 预构建搜索索引（含名称、书目、特性、核心系统、全部牌照装备与风味文本）与内建武器数量
	for (const e of entries) {
		const cs = e.core_system || {};
		const intWepSeen = new Set();
		for (const x of [...(cs.integrated_items || []), ...(e.traits || []).flatMap(t => t.integrated_items || [])]) {
			if (x?.kind === "weapon") intWepSeen.add(x.it?.id || x.it?.name || Math.random());
		}
		e.integratedWeaponCount = intWepSeen.size;
		const licParts = e.licenseData?.kind === "license"
			? [1, 2, 3].flatMap(r => e.licenseData.ranks[r].flatMap(({ it }) => [
				mcItemZhName(it), it.name, mcStripHtml(it.effect), mcStripHtml(it.on_attack), mcStripHtml(it.on_hit), mcStripHtml(it.on_crit), mcItemLoreText(it),
				...mcAsList(it.actions).flatMap(a => [a.name, a.en, mcStripHtml(a.trigger), mcStripHtml(a.detail)]),
			]))
			: [];
		e.searchHay = [
			e.zh_name, e.en_name, e.source, e.maker_label, e.book_name, e.book_short, e.book_group_label,
			e.base_frame_zh, e.base_frame_en, e.origin_faction, e.license_note, e.license_rule_note,
			...(e.mechtype || []).map(r => `${r} ${MC_ROLE_ZH[r] || ""}`),
			...(e.mounts || []).map(m => `${m} ${MC_MOUNT_ZH[m] || ""}`),
			...(e.traits || []).flatMap(t => [t.name, t.en, mcStripHtml(t.description), ...mcAsList(t.actions).map(a => `${a.name} ${mcStripHtml(a.detail)}`)]),
			cs.name, cs.en, cs.passive_name, cs.passive_en, mcStripHtml(cs.passive_effect),
			cs.active_name, cs.active_en, mcStripHtml(cs.active_effect), cs.description,
			...(cs.integrated_items || []).flatMap(({ it }) => [mcItemZhName(it), it.name, mcStripHtml(it.effect)]),
			...licParts,
			mcStripHtml(e.description),
		].join(" ").toLocaleLowerCase();
	}

	const makers = [];
	const seenMakers = new Set();
	for (const e of entries) {
		if (!seenMakers.has(e.source)) {
			seenMakers.add(e.source);
			makers.push({ id: e.source, label: e.maker_label, color: e.maker_color });
		}
	}

	mcCatalogCache = {
		entries,
		byUid: Object.fromEntries(entries.map(e => [e.uid, e])),
		books: books.filter(b => b.total > 0),
		bookById,
		makers,
		gmsGear,
		stats: {
			total: entries.length,
			formal: entries.filter(e => !e.isShowcase).length,
			showcase: entries.filter(e => e.isShowcase).length,
			art: entries.filter(e => e.hasArt).length,
			text: entries.filter(e => !e.hasArt).length,
			books: books.filter(b => b.total > 0).length,
		},
	};
	return mcCatalogCache;
}

// ---------- 筛选逻辑 ----------
function mcSearchWords() {
	const q = mcState.q.trim().toLocaleLowerCase();
	return q ? q.split(/\s+/).filter(Boolean) : [];
}
function mcMatches(e, words) {
	if (mcState.bookGroup && e.book_group !== mcState.bookGroup) return false;
	if (mcState.bookId && e.book_id !== mcState.bookId) return false;
	if (mcState.maker && e.source !== mcState.maker) return false;
	if (mcState.role && !(e.mechtype || []).includes(mcState.role)) return false;
	if (mcState.artMode === "art" && !e.hasArt) return false;
	if (mcState.artMode === "text" && e.hasArt) return false;
	if (mcState.licType && e.licType !== mcState.licType) return false;
	if (mcState.mounts?.length && typeof mountsMatchFilter === "function" && !mountsMatchFilter(e.mounts, e.integratedWeaponCount || 0, mcState.mounts, !!mcState.mountExact)) return false;
	if (typeof frameAdvancedMatches === "function" && !frameAdvancedMatches(e.stats, !!e.core_system?.efficient, mcState.sizes, mcState.flags)) return false;
	if (words.length && !words.every(w => e.searchHay.includes(w))) return false;
	return true;
}
function mcHasActiveFilters() {
	return !!(mcState.q.trim() || mcState.bookGroup || mcState.bookId || mcState.maker || mcState.role || mcState.artMode !== "all" || mcState.licType || (mcState.mounts && mcState.mounts.length) || (mcState.sizes && mcState.sizes.length) || (mcState.flags && mcState.flags.length) || mcState.sort);
}
function mcFilterAndSort(cat, words) {
	const raw = cat.entries.filter(e => mcMatches(e, words));
	return (mcState.sort && typeof sortFramesBy === "function")
		? sortFramesBy(raw, mcState.sort, e => e.stats, e => e.mounts, e => e.zh_name)
		: raw;
}

// ---------- 通用规则子组件渲染（动作 / 可展开物 / 弹药 / 装备卡） ----------
function mcActionsHtml(actions, dedupText = "", bookTags = [], skipDupId = "") {
	if (skipDupId && typeof SKIP_DUP_ACTIONS !== "undefined" && SKIP_DUP_ACTIONS.has(skipDupId)) return "";
	const rawList = mcAsList(actions);
	if (!rawList.length) return "";
	const normEff = mcStripHtml(dedupText).replace(/\s+/g, "");
	const list = rawList.filter(a => {
		if (!a || (!a.detail && !a.name)) return false;
		if (a.name === "防御脉冲" && normEff.includes("防御脉冲")) return false;
		if (a.activation === "None" && normEff && mcStripHtml(a.detail).replace(/\s+/g, "") === normEff) return false;
		return true;
	});
	if (!list.length) return "";
	return list.map(a => {
		const actRaw = (a.name === "钩索摆荡" && a.activation === "None") ? "Free"
			: ((a.name === "扭曲护盾" || a.name === "曲速护盾") && a.activation === "None") ? "Reaction"
			: a.activation;
		const showAct = actRaw && actRaw !== "None";
		const chips = [
			a.range?.length ? `<span class="mc-chip is-rng">${mcEsc(mcRangeText(a.range))}</span>` : "",
			a.damage?.length ? `<span class="mc-chip is-dmg">${mcEsc(mcDmgText(a.damage))}</span>` : "",
			mcTagsHtml(a.tags, bookTags),
		].filter(Boolean).join("");
		return `
		<div class="mc-sub-card">
			<div class="mc-sub-head">
				${showAct ? `<span class="mc-kicker-tag is-act">${mcEsc(mcActLabel(actRaw))}${a.frequency ? ` · ${mcEsc(mcFreqLabel(a.frequency))}` : ""}</span>` : ""}
				<b>${mcEsc(a.name || "特殊动作")}</b>${a.en && a.en !== a.name ? `<small>${mcEsc(a.en)}</small>` : ""}
			</div>
			${chips ? `<div class="mc-stat-chips">${chips}</div>` : ""}
			${a.trigger ? `<div class="mc-rule-body"><b>触发：</b>${a.trigger}</div>` : ""}
			${a.detail ? `<div class="mc-rule-body">${mcRichHtml(a.detail)}</div>` : ""}
		</div>`;
	}).join("");
}

function mcAmmoHtml(ammo) {
	const list = mcAsList(ammo);
	if (!list.length) return "";
	return list.map(a => `
		<div class="mc-sub-card">
			<div class="mc-sub-head">
				<span class="mc-kicker-tag is-sp">弹药 · ${mcEsc(a.cost || 1)} 充能</span>
				<b>${mcEsc(a.name)}</b>
			</div>
			<div class="mc-rule-body">${mcRichHtml(a.detail || "")}</div>
		</div>
	`).join("");
}

function mcDeployablesHtml(list, bookTags = [], skipBogusId = "") {
	if (skipBogusId && typeof SKIP_BOGUS_DEPLOYABLES !== "undefined" && SKIP_BOGUS_DEPLOYABLES.has(skipBogusId)) return "";
	const rows = mcAsList(list).filter(d => d && (d.detail || mcAsList(d.actions).length || d.type === "Drone"));
	if (!rows.length) return "";
	return rows.map(d => {
		const chips = [
			`<span class="mc-chip">${mcEsc(MC_STYPE_ZH[d.type] || (typeof ACT === "object" && ACT?.[d.type]) || d.type || "可展开")}</span>`,
			d.activation && d.activation !== "None" ? `<span class="mc-chip">部署：${mcEsc(mcActLabel(d.activation))}</span>` : "",
			d.recall ? `<span class="mc-chip">召回：${mcEsc(mcActLabel(d.recall))}</span>` : "",
			d.redeploy ? `<span class="mc-chip">重部署：${mcEsc(mcActLabel(d.redeploy))}</span>` : "",
			d.size != null ? `<span class="mc-chip">大小 ${mcEsc(mcSizeText(d.size))}</span>` : "",
			d.armor != null && d.armor !== 0 ? `<span class="mc-chip">装甲 ${mcEsc(mcStatExpr(d.armor))}</span>` : "",
			d.hp != null ? `<span class="mc-chip is-sp">HP ${mcEsc(mcStatExpr(d.hp))}</span>` : "",
			d.evasion != null ? `<span class="mc-chip">回避 ${mcEsc(mcStatExpr(d.evasion))}</span>` : "",
			d.edef != null ? `<span class="mc-chip">电子防御 ${mcEsc(mcStatExpr(d.edef))}</span>` : "",
			d.speed != null ? `<span class="mc-chip">速度 ${mcEsc(mcStatExpr(d.speed))}</span>` : "",
		].filter(Boolean).join("");
		return `
		<div class="mc-sub-card">
			<div class="mc-sub-head">
				<span class="mc-kicker-tag">${d.type === "Drone" ? "无人机" : d.type === "Mine" ? "地雷" : "可展开物"}</span>
				<b>${mcEsc(d.name)}</b>${d.en && d.en !== d.name ? `<small>${mcEsc(d.en)}</small>` : ""}
			</div>
			<div class="mc-stat-chips">${chips}</div>
			${d.detail ? `<div class="mc-rule-body">${mcRichHtml(d.detail)}</div>` : ""}
			${mcActionsHtml(d.actions, "", bookTags)}
		</div>`;
	}).join("");
}

function mcIntegratedItemsHtml(items, bookTags = [], kickerPrefix = "核心内建") {
	if (!items || !items.length) return "";
	return items.map(({ kind, it }) => {
		const zhName = mcItemZhName(it);
		const enName = it.name && it.name !== zhName ? it.name : "";
		const isWeapon = kind === "weapon" || !!it.mount;
		const effHtml = it.effect || (typeof Z === "object" && Z?.gms?.[it.name]?.html) || "";
		const sharedPfEff = it.profiles?.length > 1 && it.profiles.every(pf => pf.effect && pf.effect === it.profiles[0].effect) ? it.profiles[0].effect : "";
		const profilesHtml = (it.profiles || []).map(pf => `
			<div class="mc-profile-box">
				<div class="mc-sub-head">
					<span class="mc-kicker-tag">模式</span>
					<b>${mcEsc(pf.name || "默认模式")}</b>
				</div>
				<div class="mc-stat-chips">
					${(pf.range || it.range)?.length ? `<span class="mc-chip is-rng">${mcEsc(mcRangeText(pf.range || it.range))}</span>` : ""}
					${(pf.damage || it.damage)?.length ? `<span class="mc-chip is-dmg">${mcEsc(mcDmgText(pf.damage || it.damage))}</span>` : ""}
					${mcTagsHtml(pf.tags, bookTags)}
				</div>
				${pf.on_attack ? `<div class="mc-rule-body"><b>攻击时：</b>${mcRichHtml(pf.on_attack)}</div>` : ""}
				${pf.on_hit ? `<div class="mc-rule-body"><b>命中时：</b>${mcRichHtml(pf.on_hit)}</div>` : ""}
				${pf.on_crit ? `<div class="mc-rule-body"><b>会心一击时：</b>${mcRichHtml(pf.on_crit)}</div>` : ""}
				${pf.effect && pf.effect !== sharedPfEff ? `<div class="mc-rule-body">${mcRichHtml(pf.effect)}</div>` : ""}
				${mcActionsHtml(pf.actions, "", bookTags)}
			</div>
		`).join("");
		const wtypes = it.types?.length ? it.types.map(t => MC_WTYPE_ZH[t] || t).join("/") : (MC_WTYPE_ZH[it.type] || it.type || "");
		const lore = mcItemLoreText(it);
		return `
		<div class="mc-core-part is-integrated">
			<div class="mc-part-head">
				<span class="mc-kicker-tag is-integ">${mcEsc(kickerPrefix)}${isWeapon ? "武器" : "系统"}</span>
				<b>${mcEsc(zhName)}</b>${enName ? `<small>${mcEsc(enName)}</small>` : ""}
			</div>
			<div class="mc-stat-chips">
				${isWeapon ? `<span class="mc-chip">${mcEsc(`${MC_MOUNT_SHORT[it.mount] || it.mount || "内建"}${wtypes}`)}</span>` : `<span class="mc-chip">${mcEsc(MC_STYPE_ZH[it.type] || "系统")}</span>`}
				${isWeapon && it.profiles?.length ? `<span class="mc-chip is-rng">${it.profiles.length} 种模式</span>` : ""}
				${isWeapon && !it.profiles?.length && it.range?.length ? `<span class="mc-chip is-rng">${mcEsc(mcRangeText(it.range))}</span>` : ""}
				${isWeapon && !it.profiles?.length && it.damage?.length ? `<span class="mc-chip is-dmg">${mcEsc(mcDmgText(it.damage))}</span>` : ""}
				${it.sp ? `<span class="mc-chip is-sp">${it.sp} SP</span>` : ""}
				${mcTagsHtml(mcItemTags(it, isWeapon ? "weapon" : "system"), bookTags)}
			</div>
			${it.on_attack ? `<div class="mc-rule-body"><b>攻击时：</b>${mcRichHtml(it.on_attack)}</div>` : ""}
			${it.on_hit ? `<div class="mc-rule-body"><b>命中时：</b>${mcRichHtml(it.on_hit)}</div>` : ""}
			${it.on_crit ? `<div class="mc-rule-body"><b>会心一击时：</b>${mcRichHtml(it.on_crit)}</div>` : ""}
			${effHtml ? `<div class="mc-rule-body">${mcRichHtml(effHtml)}</div>` : ""}
			${sharedPfEff && sharedPfEff !== effHtml ? `<div class="mc-rule-body">${mcRichHtml(sharedPfEff)}</div>` : ""}
			${profilesHtml}
			${mcAmmoHtml(it.ammo)}
			${mcActionsHtml(it.actions, effHtml, bookTags, it.id)}
			${mcDeployablesHtml(it.deployables, bookTags, it.id)}
			${lore ? `<div class="mc-item-lore">${mcLoreHtml(lore)}</div>` : ""}
		</div>`;
	}).join("");
}

function mcRenderGearCard(entry, owner, bookTags = []) {
	const { kind, it } = entry;
	const zhName = mcItemZhName(it);
	const enName = it.name && it.name !== zhName ? it.name : "";
	const tagMap = mcTagMap(bookTags);
	const chips = [];
	const kindLabel = kind === "weapon" ? "武器" : kind === "mod" ? "武器改装" : (MC_STYPE_ZH[it.type] || "系统");

	if (kind === "weapon") {
		const wtypes = it.types?.length ? it.types.map(t => MC_WTYPE_ZH[t] || t).join("/") : (MC_WTYPE_ZH[it.type] || it.type || "");
		chips.push(`<span class="mc-chip">${mcEsc(`${MC_MOUNT_SHORT[it.mount] || it.mount || ""}${wtypes}`)}</span>`);
		if (!it.profiles?.length) {
			if (it.range?.length) chips.push(`<span class="mc-chip is-rng">${mcEsc(mcRangeText(it.range))}</span>`);
			if (it.damage?.length) chips.push(`<span class="mc-chip is-dmg">${mcEsc(mcDmgText(it.damage))}</span>`);
		} else {
			chips.push(`<span class="mc-chip is-rng">${it.profiles.length} 种射击模式</span>`);
		}
		if (it.sp) chips.push(`<span class="mc-chip is-sp">${it.sp} SP</span>`);
		if (it.no_mods) chips.push(`<span class="mc-chip is-warn">不可改装</span>`);
		if (it.no_core_bonus) chips.push(`<span class="mc-chip is-warn">不受核心奖励影响</span>`);
	} else if (kind === "mod") {
		chips.push(`<span class="mc-chip">武器改装</span>`);
		chips.push(`<span class="mc-chip is-sp">${it.sp || 0} SP</span>`);
		if (it.allowed_types?.length) chips.push(`<span class="mc-chip is-warn">限定类型：${mcEsc(it.allowed_types.map(t => MC_WTYPE_ZH[t] || t).join("/"))}</span>`);
		if (it.allowed_sizes?.length) chips.push(`<span class="mc-chip is-warn">限定尺寸：${mcEsc(it.allowed_sizes.map(t => MC_MOUNT_SHORT[t] || t).join("/"))}</span>`);
		const visAdded = (it.added_tags || []).filter(t => !MC_HIDDEN_TAGS.includes(t.id));
		if (visAdded.length) chips.push(`<span class="mc-chip is-dmg">赋予：${mcEsc(visAdded.map(t => mcTagLabel(t, tagMap)).join("、"))}</span>`);
		if (it.added_range?.length) chips.push(`<span class="mc-chip is-rng">射程修正：${mcEsc(it.added_range.map(r => `${MC_RNG_ZH[r.type] || r.type} ${r.val >= 0 ? "+" : ""}${r.val}`).join(" "))}</span>`);
	} else {
		chips.push(`<span class="mc-chip">${mcEsc(kindLabel)}</span>`);
		chips.push(`<span class="mc-chip is-sp">${it.sp || 0} SP</span>`);
	}

	const effHtml = it.effect || (typeof Z === "object" && Z?.gms?.[it.name]?.html) || "";
	const sharedPfEff = it.profiles?.length > 1 && it.profiles.every(pf => pf.effect && pf.effect === it.profiles[0].effect) ? it.profiles[0].effect : "";
	const profilesHtml = (it.profiles || []).map(pf => `
		<div class="mc-profile-box">
			<div class="mc-sub-head">
				<span class="mc-kicker-tag">模式</span>
				<b>${mcEsc(pf.name || "默认模式")}</b>
			</div>
			<div class="mc-stat-chips">
				${(pf.range || it.range)?.length ? `<span class="mc-chip is-rng">${mcEsc(mcRangeText(pf.range || it.range))}</span>` : ""}
				${(pf.damage || it.damage)?.length ? `<span class="mc-chip is-dmg">${mcEsc(mcDmgText(pf.damage || it.damage))}</span>` : ""}
				${mcTagsHtml(pf.tags, bookTags)}
			</div>
			${pf.on_attack ? `<div class="mc-rule-body"><b>攻击时：</b>${mcRichHtml(pf.on_attack)}</div>` : ""}
			${pf.on_hit ? `<div class="mc-rule-body"><b>命中时：</b>${mcRichHtml(pf.on_hit)}</div>` : ""}
			${pf.on_crit ? `<div class="mc-rule-body"><b>会心一击时：</b>${mcRichHtml(pf.on_crit)}</div>` : ""}
			${pf.effect && pf.effect !== sharedPfEff ? `<div class="mc-rule-body">${mcRichHtml(pf.effect)}</div>` : ""}
			${mcActionsHtml(pf.actions, "", bookTags)}
		</div>
	`).join("");

	const lore = mcItemLoreText(it);
	const isAi = it.type === "AI" || (it.tags || []).some(t => t.id === "tg_ai");
	const accent = kind === "weapon" ? "#e06b5c" : kind === "mod" ? "#b68df2" : isAi ? "#6ec1e4" : "#e8b85b";
	const supp = typeof officialSupplementHtml === "function" ? officialSupplementHtml(it) : "";

	return `
	<article class="mc-item-card" style="--card-accent:${accent}">
		<div class="mc-item-head">
			<div class="mc-item-title">
				<div class="mc-item-title-line">
					<strong>${mcEsc(zhName)}</strong>
					<span class="mc-pill ${kind === "weapon" ? "is-gold" : kind === "mod" ? "is-violet" : "is-cyan"}">${mcEsc(kindLabel)}</span>
					${isAi ? `<span class="mc-pill is-cyan">AI / NHP</span>` : ""}
				</div>
				${enName ? `<small>${mcEsc(enName)}</small>` : ""}
			</div>
			${owner ? `<div class="mc-item-tools"><button type="button" class="mc-copy-mini" data-mc="copyGear" data-uid="${mcEsc(owner.uid)}" data-id="${mcEsc(it.id)}">复制</button></div>` : ""}
		</div>
		<div class="mc-stat-chips">${chips.join("")}${mcTagsHtml(mcItemTags(it, kind), bookTags)}</div>
		${it.on_attack ? `<div class="mc-rule-body"><b>攻击时：</b>${mcRichHtml(it.on_attack)}</div>` : ""}
		${it.on_hit ? `<div class="mc-rule-body"><b>命中时：</b>${mcRichHtml(it.on_hit)}</div>` : ""}
		${it.on_crit ? `<div class="mc-rule-body"><b>会心一击时：</b>${mcRichHtml(it.on_crit)}</div>` : ""}
		${effHtml ? `<div class="mc-rule-body">${mcRichHtml(effHtml)}</div>` : ""}
		${sharedPfEff && sharedPfEff !== effHtml ? `<div class="mc-rule-body">${mcRichHtml(sharedPfEff)}</div>` : ""}
		${profilesHtml}
		${mcAmmoHtml(it.ammo)}
		${mcActionsHtml(it.actions, effHtml, bookTags, it.id)}
		${mcDeployablesHtml(it.deployables, bookTags, it.id)}
		${supp}
		${lore ? `<div class="mc-item-lore">${mcLoreHtml(lore)}</div>` : ""}
	</article>`;
}

function mcRenderLicenseSection(e, cat) {
	const lic = e.licenseData;
	if (!lic) return "";

	// 1. 核心奖励解锁的备用机甲（如康格多）
	if (lic.kind === "core_bonus" && lic.coreBonus) {
		const cb = lic.coreBonus;
		return `
		<section class="mc-panel mc-license-panel" id="mcLicenseSection">
			<div class="mc-panel-h">
				<div>
					<h3>解锁途径与核心奖励规则（无独立 I–III 级牌照）</h3>
					<span class="mc-lic-subnote">本骨架属于特殊备用机甲，通过对应核心奖励解锁与部署，不附带独立 I / II / III 级牌照装备。</span>
				</div>
			</div>
			<article class="mc-item-card" style="--card-accent:#e8b85b">
				<div class="mc-item-head">
					<div class="mc-item-title">
						<div class="mc-item-title-line">
							<strong>${mcEsc(cb.zh_name)}</strong>
							<span class="mc-pill is-gold">核心奖励 · ${mcEsc(cb.source)}</span>
						</div>
						${cb.name && cb.name !== cb.zh_name ? `<small>${mcEsc(cb.name)}</small>` : ""}
					</div>
				</div>
				<div class="mc-rule-body">${mcRichHtml(cb.html)}</div>
				${cb.description ? `<div class="mc-item-lore">${mcLoreHtml(cb.description)}</div>` : ""}
			</article>
		</section>`;
	}

	// 2. GMS LL0 免费通用骨架（埃弗勒斯 / 萨加玛塔 / 珠穆朗玛 / 德纳利）
	if (lic.kind === "gms_free") {
		const gTab = mcState.gmsTab === "system" ? "system" : "weapon";
		const list = gTab === "weapon"
			? cat.gmsGear.weapons.map(it => ({ kind: "weapon", it }))
			: cat.gmsGear.systems.map(it => ({ kind: "system", it }));
		return `
		<section class="mc-panel mc-license-panel" id="mcLicenseSection">
			<div class="mc-panel-h">
				<div>
					<h3>GMS 通用装备目录（LL0 免费可用 · 无需牌照）</h3>
					<span class="mc-lic-subnote">「${mcEsc(e.zh_name)}」属于 GMS 通用体系骨架，从 LL0 起即可免费选用，不占用牌照等级；下方可查阅全部 GMS 通用武器与系统（含风味文本）。</span>
				</div>
				<div class="mc-filter-group">
					<button type="button" class="mc-chip-btn ${gTab === "weapon" ? "on" : ""}" data-mc="gmsTab" data-val="weapon">GMS 武器 (${cat.gmsGear.weapons.length})</button>
					<button type="button" class="mc-chip-btn ${gTab === "system" ? "on" : ""}" data-mc="gmsTab" data-val="system">GMS 系统 (${cat.gmsGear.systems.length})</button>
				</div>
			</div>
			<div class="mc-cards-grid">
				${list.map(it => mcRenderGearCard(it, null, e.bookTags)).join("")}
			</div>
		</section>`;
	}

	// 3. 标准牌照 / 变体继承 I–III 级装备
	if (!lic.total) return "";
	const romans = ["", "I", "II", "III"];
	const activeRank = [0, 1, 2, 3].includes(mcState.licRank) ? mcState.licRank : 0;
	const ranksToShow = activeRank ? [activeRank] : [1, 2, 3];

	return `
	<section class="mc-panel mc-license-panel" id="mcLicenseSection">
		<div class="mc-panel-h">
			<div>
				<h3>${lic.inherited ? `牌照 I–III 级附带装备（沿用「${mcEsc(lic.baseNameZh)}」牌照）` : `牌照 I–III 级附带装备与风味档案`}</h3>
				<span class="mc-lic-subnote">${lic.inherited
					? `变体骨架无独立新牌照装备；投资「${mcEsc(lic.baseNameZh)}${lic.baseNameEn && lic.baseNameEn !== lic.baseNameZh ? `（${mcEsc(lic.baseNameEn)}）` : ""}」牌照 I / II / III 级即可解锁以下全部武器、系统与改装，并在牌照 II 级解锁本骨架「${mcEsc(e.zh_name)}」。`
					: `投资「${mcEsc(e.zh_name)}」牌照 I / II / III 级解锁的全部武器、系统与武器改装（均含规则数值与风味文本）；牌照 II 级同时解锁本骨架。`}</span>
			</div>
			<div class="mc-filter-group">
				<button type="button" class="mc-chip-btn ${activeRank === 0 ? "on" : ""}" data-mc="licRank" data-val="0">全部 ${lic.total} 项</button>
				${[1, 2, 3].filter(r => lic.ranks[r].length).map(r =>
					`<button type="button" class="mc-chip-btn ${activeRank === r ? "on" : ""}" data-mc="licRank" data-val="${r}">牌照 ${romans[r]} 级 (${lic.ranks[r].length})</button>`
				).join("")}
			</div>
		</div>
		${e.license_rule_note ? `<div class="mc-lic-cross-note"><b>✦ 牌照与厂商特殊规则：</b>${mcEsc(e.license_rule_note.replace(/^跨厂商变体规则（HORUS）：/, ""))}</div>` : ""}
		<div class="mc-lic-ranks">
			${ranksToShow.map(r => {
				const rows = lic.ranks[r];
				if (!rows.length) return "";
				return `
				<div class="mc-lic-rank-block">
					<div class="mc-lic-rank-head">
						<span class="mc-rank-badge">牌照 ${romans[r]} 级</span>
						${r === 2 ? `<span class="mc-pill is-gold">✦ 解锁「${mcEsc(e.zh_name)}」骨架${lic.inherited ? `（与「${mcEsc(lic.baseNameZh)}」二选一打印）` : ""}</span>` : ""}
						<span class="muted">${rows.length} 项附带装备</span>
					</div>
					<div class="mc-cards-grid">
						${rows.map(item => mcRenderGearCard(item, e, e.bookTags)).join("")}
					</div>
				</div>`;
			}).join("")}
		</div>
	</section>`;
}

// ---------- 纯文本分享导出 ----------
function mcGearPlainText(kind, it, bookName, bookTags = []) {
	const tagMap = mcTagMap(bookTags);
	const zh = mcItemZhName(it);
	const en = it.name && it.name !== zh ? `（${it.name}）` : "";
	const tags = mcItemTags(it, kind).filter(t => !MC_HIDDEN_TAGS.includes(t.id)).map(t => mcTagLabel(t, tagMap)).join("、");
	const head = kind === "weapon"
		? `${MC_MOUNT_SHORT[it.mount] || it.mount || ""}${MC_WTYPE_ZH[it.type] || it.type || ""}｜${mcRangeText(it.range)}｜${mcDmgText(it.damage)}${it.sp ? `｜${it.sp} SP` : ""}`
		: kind === "mod"
			? `武器改装｜${it.sp || 0} SP`
			: `${MC_STYPE_ZH[it.type] || "系统"}｜${it.sp || 0} SP`;
	const eff = mcStripHtml(it.effect || (typeof Z === "object" && Z?.gms?.[it.name]?.html) || "");
	const lore = mcItemLoreText(it);
	return [
		`【${bookName} · 牌照装备】${zh}${en}`,
		`${head}${tags ? `｜${tags}` : ""}`,
		it.on_attack ? `攻击时：${mcStripHtml(it.on_attack)}` : "",
		it.on_hit ? `命中时：${mcStripHtml(it.on_hit)}` : "",
		it.on_crit ? `会心一击时：${mcStripHtml(it.on_crit)}` : "",
		eff,
		...mcAsList(it.actions).map(a => {
			const aTags = (a.tags || []).map(t => mcTagLabel(t, tagMap)).join("、");
			return `${a.name}（${[mcActLabel(a.activation), a.frequency ? mcFreqLabel(a.frequency) : "", aTags].filter(Boolean).join("，")}）：${a.trigger ? "触发：" + a.trigger + " " : ""}${mcStripHtml(a.detail)}`;
		}),
		...mcAsList(it.deployables).map(d => `${d.name}（大小 ${mcSizeText(d.size)} · HP ${mcStatExpr(d.hp)} · 回避 ${mcStatExpr(d.evasion)}）：${mcStripHtml(d.detail)}`),
		lore ? `风味：${lore}` : "",
	].filter(Boolean).join("\n");
}

function mcFramePlainText(e) {
	const s = e.stats || {}, cs = e.core_system || {};
	const tagMap = mcTagMap(e.bookTags);
	const lines = [
		`【机甲图鉴 · ${e.book_name}${e.isShowcase ? "（展示库 · 非车卡）" : ""}】${e.source} · ${e.zh_name}${e.en_name ? `（${e.en_name}）` : ""}`,
		`定位：${(e.mechtype || []).length ? (e.mechtype || []).map(r => MC_ROLE_ZH[r] || r).join(" / ") : "未指定（测试版）"}｜${e.license_note}${e.pdf_page ? `｜原书 P.${e.pdf_page}` : ""}`,
		`基础面板：大小 ${mcSizeText(s.size)}｜结构 ${s.structure ?? 4}｜压力 ${s.stress ?? 4}｜装甲 ${s.armor}｜HP ${s.hp}｜维修上限 ${s.repcap}｜回避 ${s.evasion}｜速度 ${s.speed}｜电子防御 ${s.edef}｜科技攻击 ${s.tech_attack >= 0 ? "+" : ""}${s.tech_attack}｜感应 ${s.sensor_range}｜SP ${s.sp}｜热度上限 ${s.heatcap}｜豁免目标 ${s.save}`,
		`挂载点：${(e.mounts || []).map(m => MC_MOUNT_ZH[m] || m).join("、") || "无常规挂载点"}`,
		"",
		"【骨架风味背景】",
		mcStripHtml(e.description) || "暂无背景描述。",
		"",
		"【骨架特性】",
		...(e.traits || []).map(t => `· ${t.name}${t.en && t.en !== t.name ? `（${t.en}）` : ""}：${mcStripHtml(t.description)}`),
		"",
		`【核心系统】${cs.name}${cs.en && cs.en !== cs.name ? `（${cs.en}）` : ""}${cs.efficient ? "［高效］" : ""}`,
	];
	if (cs.description) lines.push(mcStripHtml(cs.description));
	for (const { kind, it } of cs.integrated_items || []) {
		const nm = mcItemZhName(it);
		lines.push(`· 内建${kind === "weapon" ? "武器" : "系统"} ${nm}：${mcStripHtml(it.effect || it.profiles?.map(p => `${p.name}:${mcStripHtml(p.effect)}`).join("；") || "")}`);
	}
	if (cs.passive_effect) {
		const pAct = cs.passive_activation ? `（${mcActLabel(cs.passive_activation)}${cs.passive_frequency ? "，" + mcFreqLabel(cs.passive_frequency) : ""}）` : "";
		lines.push(`· 被动 · ${cs.passive_name || ""}${pAct}：${mcStripHtml(cs.passive_effect)}`);
	}
	lines.push(`· 主动 · ${cs.active_name || cs.name}（${mcActLabel(cs.activation)}，1 CP）：${cs.trigger ? "触发：" + cs.trigger + "；" : ""}${mcStripHtml(cs.active_effect)}`);
	if (cs.efficient) lines.push("· 高效：本能力在使用它的任意场景结束时返还 1 点核心能量（CP）。");

	const lic = e.licenseData;
	if (lic?.kind === "license" && lic.total) {
		lines.push("");
		lines.push(lic.inherited ? `【牌照 I–III 级装备（沿用「${lic.baseNameZh}」牌照）】` : "【牌照 I–III 级装备】");
		if (e.license_rule_note) lines.push(`注：${e.license_rule_note}`);
		const romans = ["", "I", "II", "III"];
		for (const r of [1, 2, 3]) {
			const rows = lic.ranks[r];
			if (!rows.length) continue;
			lines.push(`▸ 牌照 ${romans[r]} 级${r === 2 ? `（解锁「${e.zh_name}」骨架）` : ""}：`);
			for (const { kind, it } of rows) {
				const nm = mcItemZhName(it);
				const itTags = mcItemTags(it, kind).filter(t => !MC_HIDDEN_TAGS.includes(t.id)).map(t => mcTagLabel(t, tagMap)).join("、");
				const meta = kind === "weapon"
					? `${MC_MOUNT_SHORT[it.mount] || it.mount}${MC_WTYPE_ZH[it.type] || it.type}${it.range?.length ? " · " + mcRangeText(it.range) : ""}${it.damage?.length ? " · " + mcDmgText(it.damage) : ""}${it.sp ? ` · ${it.sp} SP` : ""}${itTags ? " · " + itTags : ""}`
					: kind === "mod"
						? `武器改装 · ${it.sp || 0} SP${itTags ? " · " + itTags : ""}`
						: `${MC_STYPE_ZH[it.type] || "系统"} · ${it.sp || 0} SP${itTags ? " · " + itTags : ""}`;
				const eff = mcStripHtml(it.effect || it.on_hit || it.on_crit || (typeof Z === "object" && Z?.gms?.[it.name]?.html) || "");
				const lore = mcItemLoreText(it);
				lines.push(`  · ${nm}（${meta}）${eff ? " — " + eff.replace(/\n+/g, " ") : ""}`);
				if (lore) lines.push(`    风味：${lore.replace(/\n+/g, " ")}`);
			}
		}
	} else if (lic?.kind === "core_bonus" && lic.coreBonus) {
		lines.push("", `【解锁核心奖励】${lic.coreBonus.zh_name}：${mcStripHtml(lic.coreBonus.html)}`);
	}
	return lines.join("\n");
}

// ---------- 核心差异化设计：两套完全独立的档案头图 UI ----------
// 套一（有图）：画册典藏双栏舞台 (.mc-stage-art)
// 套二（无图）：军工规格书纯文字头图 (.mc-stage-text) — 零空框、零留白、内置六角占格与 6 项核心遥测板！
function mcRenderDossierStage(e, prev, next) {
	const s = e.stats || {}, cs = e.core_system || {};
	const licCnt = e.licenseData?.kind === "license" ? e.licenseData.total : e.licenseData?.kind === "gms_free" ? e.licenseData.total : 0;
	const licJumpLabel = e.licenseData?.kind === "gms_free"
		? `↓ GMS 装备 (${licCnt})`
		: e.licenseData?.kind === "core_bonus"
			? "↓ 核心奖励规则"
			: licCnt ? `↓ 牌照装备 (${licCnt})` : "";
	const groupBadgeCls = { core: "is-cyan", official_ext: "is-gold", official_mod: "is-teal", thirdparty: "is-violet", showcase: "is-emerald" }[e.book_group] || "";

	const badgesHtml = `
		<div class="mc-meta-badges">
			<span class="mc-maker-badge">${mcEsc(e.source)}</span>
			<span class="mc-pill ${groupBadgeCls}">${mcEsc(e.book_group_label)} · 《${mcEsc(e.book_short)}》</span>
			${e.isShowcase ? `<span class="mc-pill is-warn">展示库 · 不纳入车卡</span>` : ""}
			${e.origin_faction ? `<span class="mc-pill is-cyan">${mcEsc(e.origin_faction)}</span>` : ""}
			${cs.efficient ? `<span class="mc-pill is-teal">高效核心 · 返还 1 CP</span>` : `<span class="mc-pill">标准核心 · 1 CP</span>`}
			${e.pdf_page ? `<span class="mc-pill">原书 P.${mcEsc(e.pdf_page)}</span>` : ""}
		</div>`;

	const rolesHtml = `
		<div class="mc-role-row">
			${(e.mechtype || []).length ? (e.mechtype || []).map(r => `<span class="mc-role-pill">${mcEsc(MC_ROLE_ZH[r] || r)}</span>`).join("") : `<span class="mc-role-pill">未指定（测试版）</span>`}
			${e.variant_of ? `<span class="mc-role-pill is-var">变体骨架</span>` : e.licType === "special" ? `<span class="mc-role-pill is-var">特殊骨架</span>` : `<span class="mc-role-pill is-std">独立牌照</span>`}
		</div>`;

	const actionsHtml = `
		<div class="mc-dossier-actions">
			<button type="button" class="mc-btn is-primary" data-mc="copyFrame" data-uid="${mcEsc(e.uid)}">复制完整档案</button>
			${licJumpLabel ? `<button type="button" class="mc-btn" data-mc="jumpLicense">${mcEsc(licJumpLabel)}</button>` : ""}
			${e.hasArt ? `<button type="button" class="mc-btn" data-mc="openLightbox" data-uid="${mcEsc(e.uid)}">⤢ 高清原画</button>` : ""}
			<button type="button" class="mc-btn" data-mc="selectFrame" data-uid="${mcEsc(prev?.uid || "")}" ${prev ? "" : "disabled"}>← 上一台</button>
			<button type="button" class="mc-btn" data-mc="selectFrame" data-uid="${mcEsc(next?.uid || "")}" ${next ? "" : "disabled"}>下一台 →</button>
		</div>`;

	if (e.hasArt) {
		// ====== UI 套一：有图版 · 画册双栏展台 ======
		const frameStyleCls = e.art.hasAlpha ? "is-alpha" : "is-plate";
		return `
		<section class="mc-stage-art is-illustrated" data-mc-layout="illustrated">
			<div class="mc-art-frame ${frameStyleCls}" data-mc="openLightbox" data-uid="${mcEsc(e.uid)}" title="点击放大查看官方高清原画" role="button" tabindex="0" aria-label="放大查看${mcEsc(e.zh_name)}原画">
				<img src="${mcEsc(e.art.path)}" alt="${mcEsc(e.zh_name)}${e.en_name ? ` (${mcEsc(e.en_name)})` : ""} 官方立绘">
				<span class="mc-art-zoom-hint">⤢ 高清原画</span>
			</div>
			<div class="mc-art-meta">
				${badgesHtml}
				<div class="mc-dossier-name">
					<h2>${mcEsc(e.zh_name)}</h2>
					${e.en_name ? `<span>${mcEsc(e.en_name)}</span>` : ""}
				</div>
				<p class="mc-lineage-line">↳ ${mcEsc(e.license_note)}</p>
				${rolesHtml}
				<div class="mc-quick-strip">
					<div><b>${mcEsc(mcSizeText(s.size))}</b><span>大小</span></div>
					<div><b>${mcEsc(s.hp)}</b><span>HP</span></div>
					<div><b>${mcEsc(s.armor)}</b><span>装甲</span></div>
					<div><b>${mcEsc(s.speed)}</b><span>速度</span></div>
					<div><b>${mcEsc(s.sensor_range)}</b><span>感应</span></div>
					<div><b>${mcEsc(s.sp)}</b><span>SP</span></div>
				</div>
				${actionsHtml}
			</div>
		</section>`;
	}

	// ====== UI 套二：无图版 · 军工规格书纯文字头图（完全独立布局，绝不留空框） ======
	const lead = mcLeadSentence(e.description, 155);
	return `
	<section class="mc-stage-text is-editorial" data-mc-layout="editorial">
		<div class="mc-text-masthead-top">
			<span class="mc-editorial-kicker">SPECIFICATION ARCHIVE · 纯文字战术规格档案</span>
			${badgesHtml}
		</div>
		<div class="mc-text-grid">
			<div class="mc-text-hero">
				<div class="mc-dossier-name is-editorial">
					<h2>${mcEsc(e.zh_name)}</h2>
					${e.en_name ? `<span>${mcEsc(e.en_name)}</span>` : ""}
				</div>
				<p class="mc-lineage-line">↳ ${mcEsc(e.license_note)}</p>
				${rolesHtml}
				${lead ? `<p class="mc-editorial-lead">“${mcEsc(lead)}”</p>` : ""}
				${actionsHtml}
			</div>
			<div class="mc-text-telemetry" aria-label="快速战术规格面板">
				<div class="mc-tele-top">
					<div class="mc-tele-hex">
						${mcHexFootprintSvg(s.size, e.maker_color)}
						<div>
							<b>大小 ${mcEsc(mcSizeText(s.size))}</b>
							<small>结构 ${s.structure ?? 4} · 压力 ${s.stress ?? 4}</small>
						</div>
					</div>
					<div class="mc-tele-mounts">
						<span class="mc-tele-label">武器挂载点</span>
						<div class="mc-tele-mount-pills">
							${(e.mounts || []).map(mt => `<span class="mc-mount-badge">${mcEsc(MC_MOUNT_ZH[mt] || mt)}</span>`).join("") || `<span class="mc-mount-badge">无常规挂载点</span>`}
						</div>
					</div>
				</div>
				<div class="mc-tele-dials">
					<div><b>${mcEsc(s.hp)}</b><span>基础 HP</span></div>
					<div><b>${mcEsc(s.armor)}</b><span>装甲</span></div>
					<div><b>${mcEsc(s.evasion)}</b><span>回避</span></div>
					<div><b>${mcEsc(s.speed)}</b><span>速度</span></div>
					<div><b>${mcEsc(s.sensor_range)}</b><span>感应</span></div>
					<div><b>${mcEsc(s.sp)}</b><span>系统点 SP</span></div>
				</div>
			</div>
		</div>
	</section>`;
}

function mcRenderDossier(e, cat, list) {
	if (!e) return "";
	const s = e.stats || {}, cs = e.core_system || {};
	const idx = list.findIndex(x => x.uid === e.uid);
	const prev = idx > 0 ? list[idx - 1] : null;
	const next = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null;
	const passiveActsHtml = mcActionsHtml(cs.passive_actions, cs.passive_effect, e.bookTags);
	const activeActsHtml = mcActionsHtml([...mcAsList(cs.actions), ...mcAsList(cs.active_actions)], cs.active_effect, e.bookTags);
	const hasPassive = !!(cs.passive_name || cs.passive_effect || passiveActsHtml);
	const deact = cs.deactivation ? ` · ${mcActLabel(cs.deactivation)}关闭` : "";

	return `
	<article class="mc-dossier ${e.hasArt ? "is-illustrated" : "is-editorial"}" style="--maker:${mcEsc(e.maker_color)}" data-mc-dossier="${mcEsc(e.uid)}" data-mc-layout="${e.hasArt ? "illustrated" : "editorial"}">
		${mcRenderDossierStage(e, prev, next)}

		<section class="mc-lore-card">
			<div class="mc-lore-head">
				<span class="mc-lore-kicker">骨架背景与世界观档案 · FRAME LORE</span>
				<span class="muted">${mcEsc(e.maker_label)} · 《${mcEsc(e.book_name)}》${e.pdf_page ? ` P.${e.pdf_page}` : ""}</span>
			</div>
			${e.maker_quote ? `<blockquote class="mc-maker-quote">${mcEsc(e.maker_quote)}</blockquote>` : ""}
			<div class="mc-lore-text">${mcLoreHtml(e.description) || "<p>暂无背景描述。</p>"}</div>
		</section>

		<section class="mc-panel">
			<div class="mc-panel-h">
				<h3>基础面板与武器挂载</h3>
				<span>原始基础数值（未计入驾驶员 HASE 与毅力加成）</span>
			</div>
			<div class="mc-spec-top ${e.hasArt ? "" : "is-full"}">
				${e.hasArt ? `
				<div class="mc-hex-box">
					${mcHexFootprintSvg(s.size, e.maker_color)}
					<b>大小 ${mcEsc(mcSizeText(s.size))}</b>
					<small>结构 ${s.structure ?? 4} · 压力 ${s.stress ?? 4}</small>
				</div>` : ""}
				<div class="mc-stat-groups">
					<div class="mc-stat-group">
						<div class="mc-stat-group-title">机体 HULL & 防护</div>
						<div class="mc-stat-pairs">
							<div class="mc-stat-cell"><b>${mcEsc(s.hp)}</b><span>基础 HP</span></div>
							<div class="mc-stat-cell"><b>${mcEsc(s.armor)}</b><span>装甲</span></div>
							<div class="mc-stat-cell"><b>${mcEsc(s.repcap)}</b><span>维修上限</span></div>
							<div class="mc-stat-cell"><b>${mcEsc(s.save)}</b><span>豁免目标</span></div>
						</div>
					</div>
					<div class="mc-stat-group">
						<div class="mc-stat-group-title">敏捷 AGI & 工程 ENG</div>
						<div class="mc-stat-pairs">
							<div class="mc-stat-cell"><b>${mcEsc(s.evasion)}</b><span>回避</span></div>
							<div class="mc-stat-cell"><b>${mcEsc(s.speed)}</b><span>速度</span></div>
							<div class="mc-stat-cell"><b>${mcEsc(s.heatcap)}</b><span>热度上限</span></div>
							<div class="mc-stat-cell"><b>${mcEsc(s.sp)}</b><span>系统点 SP</span></div>
						</div>
					</div>
					<div class="mc-stat-group">
						<div class="mc-stat-group-title">系统 SYS & 电子战</div>
						<div class="mc-stat-pairs">
							<div class="mc-stat-cell"><b>${mcEsc(s.edef)}</b><span>电子防御</span></div>
							<div class="mc-stat-cell"><b>${s.tech_attack >= 0 ? "+" : ""}${mcEsc(s.tech_attack)}</b><span>科技攻击</span></div>
							<div class="mc-stat-cell"><b>${mcEsc(s.sensor_range)}</b><span>感应范围</span></div>
							<div class="mc-stat-cell"><b>${(e.mounts || []).length}</b><span>常规挂载</span></div>
						</div>
					</div>
				</div>
			</div>
			${e.hasArt ? `
			<div class="mc-mounts-wrap">
				<span class="mc-mounts-label">武器挂载点：</span>
				${(e.mounts || []).map(mt => `<span class="mc-mount-badge">${mcEsc(MC_MOUNT_ZH[mt] || mt)}</span>`).join("") || `<span class="mc-mount-badge">无常规挂载点</span>`}
				${(e.mounts || []).length >= 5 ? `<span class="mc-mounts-hint">（共 ${e.mounts.length} 处挂载点，请查阅核心被动约束）</span>` : ""}
			</div>` : ""}
		</section>

		<section class="mc-panel">
			<div class="mc-panel-h">
				<h3>骨架特性（Frame Traits）</h3>
				<span>共 ${(e.traits || []).length} 项特性</span>
			</div>
			<div class="mc-traits-grid">
				${(e.traits || []).map(t => `
					<div class="mc-trait-card">
						<div class="mc-trait-head">
							<b>${mcEsc(t.name)}</b>${t.en && t.en !== t.name ? `<small>${mcEsc(t.en)}</small>` : ""}
						</div>
						<div class="mc-rule-body">${mcRichHtml(t.description)}</div>
						${mcActionsHtml(t.actions, t.description, e.bookTags)}
						${mcDeployablesHtml(t.deployables, e.bookTags)}
						${mcIntegratedItemsHtml(t.integrated_items, e.bookTags, "特性内建")}
					</div>
				`).join("")}
			</div>
		</section>

		<section class="mc-core-box">
			<div class="mc-core-head">
				<div class="mc-core-title">
					<h3>核心系统：${mcEsc(cs.name)}</h3>
					${cs.en && cs.en !== cs.name ? `<small>${mcEsc(cs.en)}</small>` : ""}
					${cs.tags?.length ? `<div class="mc-stat-chips" style="margin:0">${mcTagsHtml(cs.tags, e.bookTags)}</div>` : ""}
				</div>
				${cs.efficient
					? `<span class="mc-kicker-tag is-eff">高效（Efficient）· 场景结束返还 1 CP</span>`
					: `<span class="mc-kicker-tag">1 CP · 标准核心能力</span>`}
			</div>
			${cs.description ? `<div class="mc-core-lore">${mcLoreHtml(cs.description)}</div>` : ""}
			${mcIntegratedItemsHtml(cs.integrated_items, e.bookTags, "核心内建")}
			${hasPassive ? `
				<div class="mc-core-part">
					<div class="mc-part-head">
						<span class="mc-kicker-tag${cs.passive_activation ? " is-act" : ""}">${cs.passive_activation ? `被动 · ${mcEsc(mcActLabel(cs.passive_activation))}${cs.passive_frequency ? ` · ${mcEsc(mcFreqLabel(cs.passive_frequency))}` : ""}` : (cs.passive_effect ? "被动能力" : "核心被动动作")}</span>
						<b>${mcEsc(cs.passive_name || cs.name)}</b>${cs.passive_en && cs.passive_en !== cs.passive_name ? `<small>${mcEsc(cs.passive_en)}</small>` : ""}
					</div>
					${cs.passive_trigger ? `<div class="mc-rule-body"><b>触发：</b>${cs.passive_trigger}</div>` : ""}
					${cs.passive_effect ? `<div class="mc-rule-body">${mcRichHtml(cs.passive_effect)}</div>` : ""}
					${passiveActsHtml}
				</div>
			` : ""}
			<div class="mc-core-part is-active">
				<div class="mc-part-head">
					<span class="mc-kicker-tag is-act">主动 · ${mcEsc(mcActLabel(cs.activation || "Quick"))} · 1 CP${mcEsc(deact)}</span>
					<b>${mcEsc(cs.active_name || cs.name)}</b>${cs.active_en && cs.active_en !== cs.active_name ? `<small>${mcEsc(cs.active_en)}</small>` : ""}
				</div>
				${cs.trigger ? `<div class="mc-rule-body"><b>触发：</b>${cs.trigger}</div>` : ""}
				${cs.active_effect ? `<div class="mc-rule-body">${mcRichHtml(cs.active_effect)}</div>` : ""}
				${cs.efficient ? `<div class="mc-rule-body"><b>高效：</b>本能力在使用它的任意场景结束时返还 1 点核心能量（CP）。</div>` : ""}
				${cs.note ? `<div class="mc-rule-note"><b>规则注记：</b>${mcEsc(cs.note)}</div>` : ""}
				${activeActsHtml}
			</div>
			${mcDeployablesHtml([...mcAsList(cs.deployables), ...mcAsList(cs.active_deployables)], e.bookTags)}
			${e.extRuleItems.length ? `<div class="mc-ext-rules-box"><b>扩展规则参考：</b>${e.extRuleItems.map(r => `<div class="mc-ext-rule-row"><strong>${mcEsc(r.title)}</strong><div class="mc-rule-body">${r.html}</div></div>`).join("")}</div>` : ""}
			${e.suppHtml || ""}
		</section>

		${mcRenderLicenseSection(e, cat)}
	</article>`;
}

// ---------- 左侧双栏目录（同样区分有图条目 vs 纯文字条目！） ----------
function mcRenderRosterItem(e, activeUid) {
	const s = e.stats || {}, on = e.uid === activeUid;
	const lineageShort = e.base_frame_zh ? `↳ ${e.base_frame_zh}变体` : e.licType === "special" ? "◈ 通用/备用" : "✦ 独立牌照";
	const rolesTxt = (e.mechtype || []).length ? (e.mechtype || []).map(r => MC_ROLE_ZH[r] || r).join("/") : "未指定（测试版）";
	const sortMet = mcState.sort && typeof frameSortMetric === "function" ? frameSortMetric(s, e.mounts, mcState.sort) : null;
	const sortBadgeHtml = sortMet ? `<span class="fc-sort-pill">${mcEsc(sortMet.text)}</span>` : "";
	const mountBadgesHtml = mcState.mounts?.length
		? `<span class="mc-roster-mounts">${(e.mounts || []).map(mt => `<span>${mcEsc(MC_MOUNT_SHORT[mt] || mt)}</span>`).join("")}${e.integratedWeaponCount ? `<span class="is-integ">内建${e.integratedWeaponCount > 1 ? `×${e.integratedWeaponCount}` : ""}</span>` : ""}</span>`
		: "";

	if (e.hasArt) {
		return `
		<button type="button" class="mc-roster-item is-illustrated ${on ? "on" : ""}" style="--maker:${mcEsc(e.maker_color)}" data-mc="selectFrame" data-uid="${mcEsc(e.uid)}" aria-pressed="${on}">
			<span class="mc-roster-thumb ${e.art.hasAlpha ? "is-alpha" : "is-plate"}"><img src="${mcEsc(e.art.path)}" alt="" loading="lazy"></span>
			<span class="mc-roster-info">
				<span class="mc-roster-title"><b>${mcEsc(e.zh_name)}</b>${e.en_name ? `<small>${mcEsc(e.en_name)}</small>` : ""}${sortBadgeHtml}</span>
				<span class="mc-roster-sub">
					<span>${mcEsc(rolesTxt)}</span>
					<span>${mcEsc(lineageShort)}</span>
				</span>
				<span class="mc-roster-stats">大小 ${mcEsc(mcSizeText(s.size))} · HP ${s.hp} · 速度 ${s.speed} · SP ${s.sp}</span>
				${mountBadgesHtml}
			</span>
		</button>`;
	}

	// 无图目录条目：紧凑型军工索引卡（不留空白缩略图占位框！）
	return `
	<button type="button" class="mc-roster-item is-editorial ${on ? "on" : ""}" style="--maker:${mcEsc(e.maker_color)}" data-mc="selectFrame" data-uid="${mcEsc(e.uid)}" aria-pressed="${on}">
		<span class="mc-roster-ed-top">
			<span class="mc-roster-ed-name"><b>${mcEsc(e.zh_name)}</b>${e.en_name ? `<small>${mcEsc(e.en_name)}</small>` : ""}</span>
			${sortBadgeHtml || `<span class="mc-roster-ed-size">大小 ${mcEsc(mcSizeText(s.size))}</span>`}
		</span>
		<span class="mc-roster-sub">
			<span class="mc-roster-ed-mfr">${mcEsc(e.source)}</span>
			<span>${mcEsc(rolesTxt)}</span>
			<span>${mcEsc(lineageShort)}</span>
		</span>
		<span class="mc-roster-stats">HP ${s.hp} · 装甲 ${s.armor} · 回避 ${s.evasion} · 速度 ${s.speed} · 感应 ${s.sensor_range} · SP ${s.sp}</span>
		${mountBadgesHtml}
	</button>`;
}

function mcRenderRoster(filtered, activeUid, cat) {
	if (mcState.sort && typeof FRAME_SORT_OPTS !== "undefined") {
		const sortLabel = (FRAME_SORT_OPTS.find(([k]) => k === mcState.sort) || ["", ""])[1];
		return `
		<div class="mc-roster-group">
			<div class="mc-roster-group-h" style="--maker:#6ec1e4">按「${mcEsc(sortLabel)}」排序<span>${filtered.length} 部</span></div>
			<div class="mc-roster-list">${filtered.map(e => mcRenderRosterItem(e, activeUid)).join("")}</div>
		</div>`;
	}
	if (mcState.groupBy === "maker") {
		return cat.makers.map(mk => {
			const rows = filtered.filter(e => e.source === mk.id);
			if (!rows.length) return "";
			return `
			<div class="mc-roster-group">
				<div class="mc-roster-group-h" style="--maker:${mcEsc(mk.color)}">${mcEsc(mk.label)}<span>${rows.length} 部</span></div>
				<div class="mc-roster-list">${rows.map(e => mcRenderRosterItem(e, activeUid)).join("")}</div>
			</div>`;
		}).join("");
	}
	return cat.books.map(bk => {
		const rows = filtered.filter(e => e.book_id === bk.id);
		if (!rows.length) return "";
		const artTag = bk.artCount === bk.total ? "含立绘" : bk.artCount === 0 ? "纯文字" : `${bk.artCount}/${bk.total} 图`;
		return `
		<div class="mc-roster-group">
			<div class="mc-roster-group-h" style="--maker:${mcEsc(bk.color)}">
				<span class="mc-rg-title">《${mcEsc(bk.short)}》</span>
				<span>${rows.length} 部 · ${artTag}</span>
			</div>
			<div class="mc-roster-list">${rows.map(e => mcRenderRosterItem(e, activeUid)).join("")}</div>
		</div>`;
	}).join("");
}

// ---------- 卡片总览视图（两套完全独立卡片 + 混排时自动分展区避免高低参差！） ----------
function mcRenderIllustratedCard(e) {
	const s = e.stats || {};
	const lineageTag = e.base_frame_zh ? `↳ ${e.base_frame_zh}变体` : e.licType === "special" ? "◈ 通用/备用骨架" : "✦ 独立 I–III 级牌照";
	return `
	<article class="mc-card is-illustrated" style="--maker:${mcEsc(e.maker_color)}" data-mc-card="illustrated">
		<div class="mc-card-art ${e.art.hasAlpha ? "is-alpha" : "is-plate"}" data-mc="openDossier" data-uid="${mcEsc(e.uid)}" title="点击进入「${mcEsc(e.zh_name)}」完整精读档案">
			<div class="mc-card-corner">
				<span class="mc-maker-badge">${mcEsc(e.source)}</span>
				<span class="mc-pill ${e.isShowcase ? "is-emerald" : "is-cyan"}">${mcEsc(e.book_short)}</span>
			</div>
			${e.pdf_page ? `<span class="mc-card-page">P.${mcEsc(e.pdf_page)}</span>` : ""}
			<img src="${mcEsc(e.art.path)}" alt="${mcEsc(e.zh_name)}官方立绘" loading="lazy">
		</div>
		<div class="mc-card-body">
			<div class="mc-card-title">
				<b>${mcEsc(e.zh_name)}</b>
				${e.en_name ? `<small>${mcEsc(e.en_name)}</small>` : ""}
			</div>
			<div class="mc-card-lineage">${mcEsc(lineageTag)}${(e.mechtype || []).length ? ` · ${(e.mechtype || []).map(r => MC_ROLE_ZH[r] || r).join(" / ")}` : " · 未指定（测试版）"}${e.core_system?.efficient ? " · 高效" : ""}</div>
			<p class="mc-card-teaser">${mcEsc(mcStripHtml(e.description))}</p>
			<div class="mc-card-stats">
				<div><b>${mcEsc(mcSizeText(s.size))}</b><span>大小</span></div>
				<div><b>${mcEsc(s.hp)}</b><span>HP</span></div>
				<div><b>${mcEsc(s.armor)}</b><span>装甲</span></div>
				<div><b>${mcEsc(s.speed)}</b><span>速度</span></div>
				<div><b>${mcEsc(s.sensor_range)}</b><span>感应</span></div>
				<div><b>${mcEsc(s.sp)}</b><span>SP</span></div>
			</div>
			<div class="mc-card-foot">
				<span class="muted">${(e.mounts || []).map(m => MC_MOUNT_SHORT[m] || m).join(" / ") || "无常规挂载"}</span>
				<div class="row" style="margin:0;gap:5px">
					<button type="button" class="mc-copy-mini" data-mc="openLightbox" data-uid="${mcEsc(e.uid)}">大图</button>
					<button type="button" class="mc-btn is-primary" data-mc="openDossier" data-uid="${mcEsc(e.uid)}">完整档案 →</button>
				</div>
			</div>
		</div>
	</article>`;
}

function mcRenderEditorialCard(e) {
	const s = e.stats || {}, cs = e.core_system || {};
	const lineageTag = e.base_frame_zh ? `↳ ${e.base_frame_zh}变体` : e.licType === "special" ? "◈ 通用/备用骨架" : "✦ 独立 I–III 级牌照";
	const traitNames = (e.traits || []).map(t => t.name).filter(Boolean);
	return `
	<article class="mc-card is-editorial" style="--maker:${mcEsc(e.maker_color)}" data-mc-card="editorial">
		<div class="mc-ed-card-head" data-mc="openDossier" data-uid="${mcEsc(e.uid)}" title="点击进入「${mcEsc(e.zh_name)}」完整精读档案">
			<div class="mc-ed-card-badges">
				<span class="mc-maker-badge">${mcEsc(e.source)}</span>
				<span class="mc-pill">${mcEsc(e.book_short)}</span>
				${e.pdf_page ? `<span class="mc-pill">P.${mcEsc(e.pdf_page)}</span>` : ""}
				<span class="mc-ed-size-tag">大小 ${mcEsc(mcSizeText(s.size))}</span>
			</div>
			<div class="mc-card-title is-editorial">
				<b>${mcEsc(e.zh_name)}</b>
				${e.en_name ? `<small>${mcEsc(e.en_name)}</small>` : ""}
			</div>
			<div class="mc-card-lineage">${mcEsc(lineageTag)}${(e.mechtype || []).length ? ` · ${(e.mechtype || []).map(r => MC_ROLE_ZH[r] || r).join(" / ")}` : " · 未指定（测试版）"}${cs.efficient ? " · 高效核心" : ""}</div>
		</div>
		<div class="mc-card-body">
			<p class="mc-card-teaser is-editorial">${mcEsc(mcStripHtml(e.description))}</p>
			<div class="mc-ed-highlights">
				${cs.name ? `<div class="mc-ed-hl-row"><span class="mc-kicker-tag is-act">核心</span><b>${mcEsc(cs.name)}</b></div>` : ""}
				${traitNames.length ? `<div class="mc-ed-hl-row"><span class="mc-kicker-tag">特性</span><span>${mcEsc(traitNames.join(" · "))}</span></div>` : ""}
			</div>
			<div class="mc-card-stats">
				<div><b>${mcEsc(s.hp)}</b><span>HP</span></div>
				<div><b>${mcEsc(s.armor)}</b><span>装甲</span></div>
				<div><b>${mcEsc(s.evasion)}</b><span>回避</span></div>
				<div><b>${mcEsc(s.speed)}</b><span>速度</span></div>
				<div><b>${mcEsc(s.sensor_range)}</b><span>感应</span></div>
				<div><b>${mcEsc(s.sp)}</b><span>SP</span></div>
			</div>
			<div class="mc-card-foot">
				<span class="muted">${(e.mounts || []).map(m => MC_MOUNT_SHORT[m] || m).join(" / ") || "无常规挂载"}</span>
				<button type="button" class="mc-btn is-primary" data-mc="openDossier" data-uid="${mcEsc(e.uid)}">阅读完整档案 →</button>
			</div>
		</div>
	</article>`;
}

function mcRenderGridOverview(filtered) {
	const withArt = filtered.filter(e => e.hasArt);
	const textOnly = filtered.filter(e => !e.hasArt);
	const both = withArt.length > 0 && textOnly.length > 0;
	let html = "";
	if (withArt.length) {
		html += `
		<section class="mc-grid-section">
			${both ? `<div class="mc-grid-banner is-art"><strong>🎨 官方立绘展区</strong><span>${withArt.length} 部含高清官方原画</span></div>` : ""}
			<div class="mc-grid-art">${withArt.map(mcRenderIllustratedCard).join("")}</div>
		</section>`;
	}
	if (textOnly.length) {
		html += `
		<section class="mc-grid-section">
			${both ? `<div class="mc-grid-banner is-text"><strong>▤ 纯文字战术规格档案</strong><span>${textOnly.length} 部无原画机甲 · 采用独立军工规格书排布</span></div>` : ""}
			<div class="mc-grid-text">${textOnly.map(mcRenderEditorialCard).join("")}</div>
		</section>`;
	}
	return html;
}

// ---------- 高清原画 Lightbox（仅在有图机甲间左右翻页） ----------
function mcRenderLightbox(cat, filtered) {
	if (!mcState.lightboxId) return `<div id="mcLightbox" class="mc-lightbox" hidden></div>`;
	const e = cat.byUid[mcState.lightboxId];
	if (!e || !e.hasArt) return `<div id="mcLightbox" class="mc-lightbox" hidden></div>`;
	const artList = filtered.filter(x => x.hasArt);
	const idx = artList.findIndex(x => x.uid === e.uid);
	const prev = idx > 0 ? artList[idx - 1] : null;
	const next = idx >= 0 && idx < artList.length - 1 ? artList[idx + 1] : null;
	return `
	<div id="mcLightbox" class="mc-lightbox" role="dialog" aria-modal="true" aria-label="${mcEsc(e.zh_name)}高清原画" data-mc="lightboxBg">
		<div class="mc-lb-box" style="--maker:${mcEsc(e.maker_color)}">
			<div class="mc-lb-head">
				<div>
					<span class="mc-maker-badge" style="margin-right:8px">${mcEsc(e.source)}</span>
					<b>${mcEsc(e.zh_name)}</b>
					<small>${mcEsc([e.en_name, `《${e.book_short}》`].filter(Boolean).join(" · "))}</small>
				</div>
				<button type="button" class="mc-btn" data-mc="closeLightbox" aria-label="关闭大图">✕ 关闭</button>
			</div>
			<div class="mc-lb-img-wrap ${e.art.hasAlpha ? "is-alpha" : "is-plate"}">
				<img src="${mcEsc(e.art.path)}" alt="${mcEsc(e.zh_name)}${e.en_name ? ` (${mcEsc(e.en_name)})` : ""}">
			</div>
			<div class="mc-lb-foot">
				<span>${mcEsc(e.license_note)}${e.pdf_page ? ` · 原书 P.${e.pdf_page}` : ""}${idx >= 0 ? `（${idx + 1} / ${artList.length}）` : ""}</span>
				<div class="row" style="margin:0;gap:6px">
					<button type="button" class="mc-btn" data-mc="openLightbox" data-uid="${mcEsc(prev?.uid || "")}" ${prev ? "" : "disabled"}>← 上一台</button>
					<button type="button" class="mc-btn" data-mc="openLightbox" data-uid="${mcEsc(next?.uid || "")}" ${next ? "" : "disabled"}>下一台 →</button>
				</div>
			</div>
		</div>
	</div>`;
}

// ---------- 主入口：渲染机甲图鉴页签 ----------
function renderCompendium() {
	const cat = mcBuildCatalog();
	if (!cat.entries.length) {
		return `<section class="mc-root"><div class="mc-empty"><b>机甲图鉴暂未载入数据</b></div></section>`;
	}

	const words = mcSearchWords();
	const filtered = mcFilterAndSort(cat, words);
	if (filtered.length && !filtered.some(e => e.uid === mcState.selectedId)) {
		mcState.selectedId = filtered[0].uid;
	}
	const active = filtered.find(e => e.uid === mcState.selectedId) || filtered[0] || null;
	const activeBook = mcState.bookId ? cat.bookById[mcState.bookId] : null;

	// 当前书目分组下可见书本列表（注意：分册计数不受单册 bookId 过滤影响）
	const visibleBooks = mcState.bookGroup
		? cat.books.filter(b => b.group === mcState.bookGroup)
		: cat.books;
	const scopeEntries = cat.entries.filter(e => (!mcState.bookGroup || e.book_group === mcState.bookGroup) && (!mcState.bookId || e.book_id === mcState.bookId));
	const scopeMakers = cat.makers.filter(mk => scopeEntries.some(e => e.source === mk.id));
	const scopeRoles = [...new Set(scopeEntries.flatMap(e => e.mechtype || []))];

	// 书架折叠/展开策略：全部书目默认展示前 8 册（全部 8 册官方书，恰好 2 满行 × 4 列），点击即可展开全部 26 册或收起书架
	const autoTruncate = !mcState.bookGroup && mcState.shelfMode === "auto" && visibleBooks.length > 8;
	let shelfBooks = visibleBooks;
	if (mcState.shelfMode === "collapsed") {
		shelfBooks = [];
	} else if (autoTruncate) {
		shelfBooks = visibleBooks.slice(0, 8);
		if (activeBook && !shelfBooks.some(b => b.id === activeBook.id)) {
			shelfBooks = [...shelfBooks.slice(0, 7), activeBook];
		}
	}
	const hiddenBookCount = mcState.shelfMode === "collapsed"
		? visibleBooks.length
		: Math.max(0, visibleBooks.length - shelfBooks.length);

	// 1. 顶部典藏抬头（参考扩展展示库冷灰青蓝质感，更精炼紧凑、单行对齐）
	const heroHtml = `
	<header class="mc-hero">
		<div class="mc-hero-top">
			<div class="mc-hero-copy">
				<p class="mc-eyebrow">LANCER MECH COMPENDIUM · 全量机甲图鉴</p>
				<div class="mc-hero-title-row">
					<h1>📖 机甲图鉴</h1>
					<span class="mc-badge-pill">全书目只读总览 · 双形态自适应 UI</span>
				</div>
				<p class="mc-hero-sub">汇总全库 <b>${cat.stats.total}</b> 部机甲，完整收录基础面板、骨架特性、核心系统、I–III 级牌照装备与风味文本；有图画册展台，无图纯文字规格排布。</p>
			</div>
			<div class="mc-hero-kpis">
				<button type="button" class="mc-kpi ${mcState.artMode === "all" && !mcState.bookGroup && !mcState.bookId ? "is-on" : ""}" data-mc="resetAll"><b>${cat.stats.total}</b><span>全部机甲</span></button>
				<div class="mc-kpi"><b>${cat.stats.books}</b><span>收录书目</span></div>
				<button type="button" class="mc-kpi is-art-kpi ${mcState.artMode === "art" ? "is-on" : ""}" data-mc="artMode" data-val="${mcState.artMode === "art" ? "all" : "art"}" title="点击只看含官方立绘机甲"><b>${cat.stats.art}</b><span>含官方立绘</span></button>
				<button type="button" class="mc-kpi is-text-kpi ${mcState.artMode === "text" ? "is-on" : ""}" data-mc="artMode" data-val="${mcState.artMode === "text" ? "all" : "text"}" title="点击只看纯文字规格档案机甲"><b>${cat.stats.text}</b><span>纯文字档案</span></button>
			</div>
		</div>
	</header>`;

	// 2. 极简书架卡片区（延续扩展展示库卡片语言，更克制精炼、统一 4 列网格、零杂乱小图标）
	const bookCardHtml = bk => {
		const on = mcState.bookId === bk.id;
		const artSummary = bk.artCount === bk.total
			? `${bk.total} 立绘`
			: bk.artCount === 0
				? "纯文字档案"
				: `${bk.artCount} 立绘 · ${bk.textCount} 纯文字`;
		const subParts = [bk.isShowcase ? "展示库 · 非车卡" : (MC_GROUP_ORDER.find(g => g.id === bk.group)?.short || bk.groupLabel), artSummary];
		return `
		<button type="button" class="mc-book-card ${on ? "on" : ""}" style="--bk:${mcEsc(bk.color)}" data-mc="bookId" data-val="${mcEsc(bk.id)}" aria-pressed="${on}" title="《${mcEsc(bk.name)}》（${bk.total} 部机甲：${artSummary}）">
			<div class="mc-bc-top">
				<strong>《${mcEsc(bk.short)}》</strong>
				<span class="mc-bc-cnt">${bk.total} 台</span>
			</div>
			<div class="mc-bc-meta">
				<span class="mc-bc-sub">${mcEsc(subParts.join(" · "))}</span>
				${bk.artCount === 0 ? `<span class="mc-bc-dot is-text" aria-hidden="true"></span>` : bk.artCount < bk.total ? `<span class="mc-bc-dot is-mix" aria-hidden="true"></span>` : ""}
			</div>
		</button>`;
	};

	const shelfToggleBtn = mcState.shelfMode === "collapsed"
		? `<button type="button" class="mc-shelf-ctl" data-mc="shelfMode" data-val="auto">展开书架 (${visibleBooks.length} 册) ▾</button>`
		: hiddenBookCount > 0
			? `<button type="button" class="mc-shelf-ctl is-accent" data-mc="shelfMode" data-val="expanded">展开全部 ${visibleBooks.length} 册 ▾</button><button type="button" class="mc-shelf-ctl" data-mc="shelfMode" data-val="collapsed">收起 ▴</button>`
			: `<button type="button" class="mc-shelf-ctl" data-mc="shelfMode" data-val="collapsed">收起书架 ▴</button>`;

	const bookBarHtml = `
	<section class="mc-book-bar" aria-label="按书本筛选机甲">
		<div class="mc-shelf-head">
			<div class="mc-book-groups" role="tablist" aria-label="书目分类">
				<button type="button" role="tab" aria-selected="${!mcState.bookGroup && !mcState.bookId}" class="mc-grp-tab ${!mcState.bookGroup ? "on" : ""}" data-mc="bookGroup" data-val="">全部书目 <span>${cat.stats.total}</span></button>
				${MC_GROUP_ORDER.map(g => {
					const cnt = cat.entries.filter(e => e.book_group === g.id).length;
					if (!cnt) return "";
					const on = mcState.bookGroup === g.id;
					return `<button type="button" role="tab" aria-selected="${on}" class="mc-grp-tab ${on ? "on" : ""}" style="--grp:${g.color}" data-mc="bookGroup" data-val="${g.id}">${mcEsc(g.label)} <span>${cnt}</span></button>`;
				}).join("")}
			</div>
			<div class="mc-shelf-actions">
				${activeBook ? `<span class="mc-active-chip" style="--bk:${mcEsc(activeBook.color)}">已选：<b>《${mcEsc(activeBook.short)}》</b><button type="button" data-mc="bookId" data-val="" title="退出单册筛选" aria-label="退出单册筛选">✕</button></span>` : ""}
				${shelfToggleBtn}
			</div>
		</div>
		${shelfBooks.length ? `
		<div class="mc-book-grid" aria-label="书目卡片列表">
			${shelfBooks.map(bookCardHtml).join("")}
		</div>` : ""}
		${hiddenBookCount > 0 && mcState.shelfMode !== "collapsed" ? `
		<button type="button" class="mc-shelf-more" data-mc="shelfMode" data-val="expanded">
			展开其余 ${hiddenBookCount} 册书目（共 ${visibleBooks.length} 册）▾
		</button>` : ""}
		${activeBook?.extra_rules?.length ? `
		<div class="mc-rules-strip">
			${activeBook.extra_rules.map(r => `
				<article class="mc-rule-card" style="--rule-accent:${mcEsc(r.accent || activeBook.color)}">
					<div class="mc-rule-card-head"><b>${mcEsc(r.title)}</b>${r.badge ? `<span class="mc-pill">${mcEsc(r.badge)}</span>` : ""}</div>
					<div class="mc-rule-body">${mcRichHtml(r.html)}</div>
				</article>
			`).join("")}
		</div>` : ""}
	</section>`;

	// 3. 吸顶搜索与多维筛选条
	const toolbarHtml = `
	<div class="mc-toolbar">
		<div class="mc-search-wrap">
			<input type="search" id="mcSearchInput" data-mc-search="1" value="${mcEsc(mcState.q)}" placeholder="搜索机甲名、书名、特性、核心系统、牌照武器/系统或风味文本…" aria-label="搜索机甲图鉴">
			<button type="button" class="mc-btn" data-mc="clearSearch" aria-label="清空搜索"${mcState.q ? "" : " hidden"}>✕</button>
		</div>
		<div class="mc-filter-group">
			<label class="mc-select-inline">厂商
				<select data-mc-sel="maker">
					<option value="">全部厂商 (${scopeMakers.length})</option>
					${scopeMakers.map(mk => `<option value="${mcEsc(mk.id)}" ${mcState.maker === mk.id ? "selected" : ""}>${mcEsc(mk.label)}</option>`).join("")}
				</select>
			</label>
			<label class="mc-select-inline">定位
				<select data-mc-sel="role">
					<option value="">全部定位</option>
					${scopeRoles.map(r => `<option value="${mcEsc(r)}" ${mcState.role === r ? "selected" : ""}>${mcEsc(MC_ROLE_ZH[r] || r)}</option>`).join("")}
				</select>
			</label>
			<label class="mc-select-inline">类型
				<select data-mc-sel="licType">
					<option value="">全部类型</option>
					<option value="standard" ${mcState.licType === "standard" ? "selected" : ""}>标准牌照</option>
					<option value="variant" ${mcState.licType === "variant" ? "selected" : ""}>变体骨架</option>
					<option value="special" ${mcState.licType === "special" ? "selected" : ""}>GMS 通用 / 备用</option>
				</select>
			</label>
			${typeof FRAME_SORT_OPTS !== "undefined" ? `<label class="mc-select-inline">排序
				<select data-mc-sel="sort">
					${FRAME_SORT_OPTS.map(([v, t]) => `<option value="${mcEsc(v)}" ${mcState.sort === v ? "selected" : ""}>${mcEsc(t)}</option>`).join("")}
				</select>
			</label>` : ""}
			<div class="mc-seg" role="group" aria-label="图文筛选">
				<button type="button" class="${mcState.artMode === "all" ? "on" : ""}" data-mc="artMode" data-val="all">全部</button>
				<button type="button" class="${mcState.artMode === "art" ? "on" : ""}" data-mc="artMode" data-val="art">有立绘</button>
				<button type="button" class="${mcState.artMode === "text" ? "on" : ""}" data-mc="artMode" data-val="text">纯文字</button>
			</div>
			<div class="mc-seg" role="group" aria-label="目录分组">
				<button type="button" class="${!mcState.sort && mcState.groupBy === "book" ? "on" : ""}" data-mc="groupBy" data-val="book">按书本</button>
				<button type="button" class="${!mcState.sort && mcState.groupBy === "maker" ? "on" : ""}" data-mc="groupBy" data-val="maker">按厂商</button>
			</div>
			<div class="mc-seg" role="group" aria-label="视图模式">
				<button type="button" class="${mcState.viewMode === "split" ? "on" : ""}" data-mc="viewMode" data-val="split">双栏精读</button>
				<button type="button" class="${mcState.viewMode === "grid" ? "on" : ""}" data-mc="viewMode" data-val="grid">卡片总览</button>
			</div>
			${typeof frameAdvFilterBarHtml === "function" ? (() => { const n = (mcState.sizes?.length || 0) + (mcState.flags?.length || 0); const open = !!(mcState.advOpen || n); return `<button type="button" class="flt-adv-toggle${n ? " is-on" : ""}" data-mc="advToggle" aria-expanded="${open}">体型/属性${n ? ` (${n})` : ""} ${open ? "▴" : "▾"}</button>`; })() : ""}
			<button type="button" class="mc-btn" data-mc="resetAll"${mcHasActiveFilters() ? "" : " hidden"}>重置</button>
			<span class="mc-match-count" role="status">命中 <b>${filtered.length}</b> / ${cat.stats.total}</span>
		</div>
		${typeof mountFilterBarHtml === "function" ? `<div class="mc-mount-filter-host">${mountFilterBarHtml(mcState.mounts, mcState.mountExact, "data-mc", "is-mc")}</div>` : ""}
		${typeof frameAdvFilterBarHtml === "function" && (mcState.advOpen || (mcState.sizes?.length || 0) + (mcState.flags?.length || 0) > 0) ? `<div class="mc-mount-filter-host">${frameAdvFilterBarHtml(mcState.sizes, mcState.flags, "data-mc", "is-mc")}</div>` : ""}
	</div>`;

	// 4. 主体区域
	const bodyHtml = mcRenderBodyHtml(cat, filtered, active);

	return `<section class="mc-root" id="compendiumRoot" aria-label="机甲图鉴">${heroHtml}${bookBarHtml}${toolbarHtml}<div id="mcBody">${bodyHtml}</div>${mcRenderLightbox(cat, filtered)}</section>`;
}

function mcRenderBodyHtml(cat, filtered, active) {
	if (!filtered.length) {
		const heavyReq = (mcState.mounts || []).filter(x => x === "Heavy").length;
		const emptyHint = heavyReq >= 2
			? `当前全库 ${cat.stats.total} 台机甲中尚无天然自带 2 个及以上常规重型挂载点的机甲（部分骨架如《奥德翁》克利俄可经特性在主/副位安装重型，或配合核心奖励获得额外挂载）。`
			: "可以清空关键词，或调整书目、厂商、定位、挂载点与图文筛选。";
		return `
		<div class="mc-empty">
			<b>没有符合筛选条件的机甲</b>
			<p>${emptyHint}</p>
			<button type="button" class="mc-btn is-primary" data-mc="resetAll">重置全部筛选</button>
		</div>`;
	}
	if (mcState.viewMode === "grid") return mcRenderGridOverview(filtered);
	return `
		<div class="mc-split">
			<aside class="mc-roster" aria-label="机甲图鉴目录">${mcRenderRoster(filtered, active?.uid || "", cat)}</aside>
			${mcRenderDossier(active, cat, filtered)}
		</div>`;
}

// 仅局部刷新搜索结果与计数，不重建 #mcSearchInput，彻底避免打断中文输入法（IME）组词
function mcUpdateSearchResults() {
	if (typeof tab !== "undefined" && tab !== "compendium") return;
	const root = document.getElementById("compendiumRoot");
	const bodyEl = document.getElementById("mcBody");
	if (!root || !bodyEl) return mcRerender({ keepSearchFocus: true, resetRosterScroll: true });
	const cat = mcBuildCatalog();
	const words = mcSearchWords();
	const filtered = mcFilterAndSort(cat, words);
	if (filtered.length && !filtered.some(e => e.uid === mcState.selectedId)) {
		mcState.selectedId = filtered[0].uid;
	}
	const active = filtered.find(e => e.uid === mcState.selectedId) || filtered[0] || null;
	bodyEl.innerHTML = mcRenderBodyHtml(cat, filtered, active);
	if (typeof highlightTerms === "function") highlightTerms(bodyEl);
	const cnt = root.querySelector(".mc-match-count");
	if (cnt) cnt.innerHTML = `命中 <b>${filtered.length}</b> / ${cat.stats.total}`;
	const clearBtn = root.querySelector('.mc-search-wrap [data-mc="clearSearch"]');
	if (clearBtn) clearBtn.hidden = !mcState.q;
	const resetBtn = root.querySelector('.mc-filter-group [data-mc="resetAll"]');
	if (resetBtn) resetBtn.hidden = !mcHasActiveFilters();
	const nextRoster = root.querySelector(".mc-roster");
	if (nextRoster) nextRoster.scrollTop = 0;
}

// ---------- 局部刷新、目录滚动保持与剪贴板 ----------
function mcScrollRosterToActive(roster, targetBtn, center = false) {
	if (!roster || !targetBtn || typeof roster.getBoundingClientRect !== "function" || typeof targetBtn.getBoundingClientRect !== "function") return;
	const rRect = roster.getBoundingClientRect();
	const bRect = targetBtn.getBoundingClientRect();
	if (center) {
		roster.scrollTop += (bRect.top + bRect.height / 2) - (rRect.top + rRect.height / 2);
		return;
	}
	if (bRect.top < rRect.top + 8) {
		roster.scrollTop -= (rRect.top + 8 - bRect.top);
	} else if (bRect.bottom > rRect.bottom - 8) {
		roster.scrollTop += (bRect.bottom - (rRect.bottom - 8));
	}
}

function mcUpdateActiveDossier(opts = {}) {
	if (typeof tab !== "undefined" && tab !== "compendium") return;
	if (mcState.viewMode !== "split") return mcRerender(opts);
	const split = document.querySelector("#compendiumRoot .mc-split");
	const roster = split?.querySelector?.(".mc-roster");
	const oldDossier = split?.querySelector?.("[data-mc-dossier]");
	if (!split || !roster || !oldDossier || typeof oldDossier.replaceWith !== "function") {
		return mcRerender(opts);
	}
	const cat = mcBuildCatalog();
	const words = mcSearchWords();
	const filtered = mcFilterAndSort(cat, words);
	if (!filtered.length) return mcRerender(opts);
	if (!filtered.some(e => e.uid === mcState.selectedId)) mcState.selectedId = filtered[0].uid;
	const active = filtered.find(e => e.uid === mcState.selectedId) || filtered[0];

	// 仅原地切换左侧目录高亮，不销毁重建 .mc-roster，彻底避免目录回弹到顶部
	let targetBtn = null;
	for (const btn of roster.querySelectorAll(".mc-roster-item")) {
		const isOn = btn.dataset?.uid === active.uid;
		btn.classList.toggle("on", isOn);
		btn.setAttribute("aria-pressed", String(isOn));
		if (isOn) targetBtn = btn;
	}
	if (opts.ensureRosterVisible && targetBtn) {
		mcScrollRosterToActive(roster, targetBtn, !!opts.centerRoster);
	}

	// 仅原地替换右侧档案区
	const tmp = document.createElement("div");
	tmp.innerHTML = mcRenderDossier(active, cat, filtered);
	const nextDossier = tmp.firstElementChild;
	if (!nextDossier) return mcRerender(opts);
	oldDossier.replaceWith(nextDossier);
	if (typeof highlightTerms === "function") highlightTerms(nextDossier);

	if (opts.scrollDossier && typeof nextDossier.scrollIntoView === "function") {
		nextDossier.scrollIntoView({ behavior: "smooth", block: "start" });
	} else if (opts.alignDossierTop && typeof split.getBoundingClientRect === "function" && typeof window.scrollTo === "function") {
		const top = split.getBoundingClientRect().top;
		if (top < 72) {
			window.scrollTo({ top: Math.max(0, window.scrollY + top - 74), behavior: "auto" });
		}
	}
}

function mcRerender(opts = {}) {
	if (typeof tab !== "undefined" && tab !== "compendium") return;
	const app = document.getElementById("app");
	if (!app) return;
	const keepFocus = opts.keepSearchFocus && document.activeElement?.id === "mcSearchInput";
	const selStart = keepFocus ? document.activeElement.selectionStart : null;
	const prevRoster = document.querySelector("#compendiumRoot .mc-roster");
	const savedRosterScroll = (!opts.resetRosterScroll && prevRoster && typeof prevRoster.scrollTop === "number")
		? prevRoster.scrollTop
		: null;
	app.innerHTML = renderCompendium();
	const bodyEl = document.getElementById("mcBody");
	if (typeof highlightTerms === "function") highlightTerms(bodyEl || app);
	const nextRoster = document.querySelector("#compendiumRoot .mc-roster");
	if (nextRoster) {
		if (savedRosterScroll != null) nextRoster.scrollTop = savedRosterScroll;
		if (opts.ensureRosterVisible) {
			const onBtn = nextRoster.querySelector(".mc-roster-item.on");
			if (onBtn) mcScrollRosterToActive(nextRoster, onBtn, !!opts.centerRoster);
		}
	}
	if (keepFocus) {
		const inp = document.getElementById("mcSearchInput");
		if (inp) {
			inp.focus({ preventScroll: true });
			if (selStart != null && typeof inp.setSelectionRange === "function") inp.setSelectionRange(selStart, selStart);
		}
	}
	if (opts.scrollDossier) {
		const d = document.querySelector("[data-mc-dossier]");
		if (d && typeof d.scrollIntoView === "function") d.scrollIntoView({ behavior: "smooth", block: "start" });
	}
}

function mcCopyText(text, label) {
	const okMsg = `已复制「${label}」完整图鉴档案到剪贴板。`;
	const flash = (msg, kind) => {
		if (typeof notify === "function") notify(mcEsc(msg), kind);
	};
	if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
		navigator.clipboard.writeText(text).then(
			() => flash(okMsg, "ok"),
			() => flash("浏览器未允许自动写入剪贴板，请手动复制。", "warn")
		);
	} else {
		flash(okMsg, "ok");
	}
}

// ---------- 事件代理 ----------
if (typeof document !== "undefined") {
	let mcComposing = false;
	document.addEventListener("compositionstart", e => {
		if (e.target?.dataset?.mcSearch) mcComposing = true;
	});
	document.addEventListener("compositionend", e => {
		if (e.target?.dataset?.mcSearch) {
			mcComposing = false;
			mcState.q = e.target.value;
			mcUpdateSearchResults();
		}
	});
	document.addEventListener("input", e => {
		if (e.target?.dataset?.mcSearch) {
			if (mcComposing || e.isComposing) return;
			mcState.q = e.target.value;
			mcUpdateSearchResults();
		}
	});
	document.addEventListener("change", e => {
		const k = e.target?.dataset?.mcSel;
		if (!k) return;
		mcState[k] = e.target.value;
		mcRerender({ resetRosterScroll: true });
	});
	document.addEventListener("click", e => {
		const el = e.target?.closest?.("[data-mc]");
		if (!el) return;
		const act = el.dataset.mc;
		const cat = mcBuildCatalog();
		switch (act) {
			case "bookGroup": {
				const nextGrp = el.dataset.val || "";
				if (nextGrp === mcState.bookGroup && mcState.bookId) {
					mcState.bookId = "";
				} else {
					mcState.bookGroup = nextGrp;
					if (!nextGrp || (mcState.bookId && cat.bookById[mcState.bookId]?.group !== nextGrp)) {
						mcState.bookId = "";
					}
				}
				if (mcState.shelfMode === "collapsed") mcState.shelfMode = "auto";
				mcState.maker = "";
				mcState.licRank = 0;
				mcRerender({ resetRosterScroll: true });
				break;
			}
			case "bookId": {
				const nextId = el.dataset.val || "";
				mcState.bookId = nextId && nextId === mcState.bookId ? "" : nextId;
				mcState.maker = "";
				mcState.licRank = 0;
				mcRerender({ resetRosterScroll: true });
				break;
			}
			case "shelfMode":
				mcState.shelfMode = el.dataset.val || "auto";
				mcRerender();
				break;
			case "artMode":
				mcState.artMode = el.dataset.val || "all";
				mcRerender({ resetRosterScroll: true });
				break;
			case "groupBy":
				mcState.groupBy = el.dataset.val === "maker" ? "maker" : "book";
				mcState.sort = "";
				mcRerender({ resetRosterScroll: true });
				break;
			case "viewMode":
				mcState.viewMode = el.dataset.val === "grid" ? "grid" : "split";
				mcRerender({ ensureRosterVisible: mcState.viewMode === "split", centerRoster: true });
				break;
			case "clearSearch":
				mcState.q = "";
				mcRerender({ resetRosterScroll: true });
				break;
			case "mountAdd":
				if (el.dataset.val) {
					mcState.mounts = [...(mcState.mounts || []), el.dataset.val];
					mcRerender({ resetRosterScroll: true });
				}
				break;
			case "mountDel": {
				const idx = Number(el.dataset.idx);
				if (Number.isInteger(idx) && idx >= 0) {
					mcState.mounts = (mcState.mounts || []).filter((_, i) => i !== idx);
					mcRerender({ resetRosterScroll: true });
				}
				break;
			}
			case "mountMode":
				mcState.mountExact = el.dataset.val === "exact";
				mcRerender({ resetRosterScroll: true });
				break;
			case "mountClear":
				mcState.mounts = [];
				mcState.mountExact = false;
				mcRerender({ resetRosterScroll: true });
				break;
			case "advToggle":
				mcState.advOpen = !mcState.advOpen;
				mcRerender();
				break;
			case "sizeToggle":
				if (el.dataset.val) {
					const cur = mcState.sizes || [];
					mcState.sizes = cur.includes(el.dataset.val) ? cur.filter(x => x !== el.dataset.val) : [...cur, el.dataset.val];
					mcRerender({ resetRosterScroll: true });
				}
				break;
			case "flagToggle":
				if (el.dataset.val) {
					const cur = mcState.flags || [];
					mcState.flags = cur.includes(el.dataset.val) ? cur.filter(x => x !== el.dataset.val) : [...cur, el.dataset.val];
					mcRerender({ resetRosterScroll: true });
				}
				break;
			case "advClear":
				mcState.sizes = [];
				mcState.flags = [];
				mcRerender({ resetRosterScroll: true });
				break;
			case "resetAll":
				mcState.q = "";
				mcState.bookGroup = "";
				mcState.bookId = "";
				mcState.maker = "";
				mcState.role = "";
				mcState.artMode = "all";
				mcState.licType = "";
				mcState.mounts = [];
				mcState.mountExact = false;
				mcState.sizes = [];
				mcState.flags = [];
				mcState.sort = "";
				mcState.advOpen = false;
				mcState.licRank = 0;
				mcRerender({ resetRosterScroll: true });
				break;
			case "selectFrame":
				if (el.dataset.uid) {
					const fromRoster = !!el.closest?.(".mc-roster");
					mcState.selectedId = el.dataset.uid;
					mcState.licRank = 0;
					mcUpdateActiveDossier({
						fromRoster,
						ensureRosterVisible: !fromRoster,
						scrollDossier: window.innerWidth <= 980,
						alignDossierTop: window.innerWidth > 980,
					});
				}
				break;
			case "openDossier":
				if (el.dataset.uid) {
					mcState.selectedId = el.dataset.uid;
					mcState.licRank = 0;
					mcState.viewMode = "split";
					mcRerender({ scrollDossier: true, ensureRosterVisible: true, centerRoster: true });
				}
				break;
			case "licRank":
				mcState.licRank = Number(el.dataset.val) || 0;
				mcUpdateActiveDossier();
				break;
			case "gmsTab":
				mcState.gmsTab = el.dataset.val === "system" ? "system" : "weapon";
				mcUpdateActiveDossier();
				break;
			case "jumpLicense": {
				const sec = document.getElementById("mcLicenseSection");
				if (sec && typeof sec.scrollIntoView === "function") sec.scrollIntoView({ behavior: "smooth", block: "start" });
				break;
			}
			case "openLightbox":
				if (el.dataset.uid) {
					mcState.lightboxId = el.dataset.uid;
					mcRerender();
				}
				break;
			case "closeLightbox":
				mcState.lightboxId = "";
				mcRerender();
				break;
			case "lightboxBg":
				if (e.target === el) {
					mcState.lightboxId = "";
					mcRerender();
				}
				break;
			case "copyFrame": {
				const item = cat.byUid[el.dataset.uid];
				if (item) mcCopyText(mcFramePlainText(item), `${item.source} ${item.zh_name}`);
				break;
			}
			case "copyGear": {
				const owner = cat.byUid[el.dataset.uid];
				if (owner?.licenseData?.kind === "license") {
					const all = [...owner.licenseData.ranks[1], ...owner.licenseData.ranks[2], ...owner.licenseData.ranks[3]];
					const found = all.find(x => x.it.id === el.dataset.id);
					if (found) {
						const nm = mcItemZhName(found.it);
						const hdr = `【${owner.zh_name} · ${owner.licenseData.inherited ? `沿用「${owner.licenseData.baseNameZh}」` : ""}牌照 ${["", "I", "II", "III"][found.rank]} 级】`;
						mcCopyText(hdr + "\n" + mcGearPlainText(found.kind, found.it, owner.book_name, owner.bookTags), nm);
					}
				}
				break;
			}
		}
	});
	document.addEventListener("keydown", e => {
		if ((e.key === "Enter" || e.key === " ") && e.target?.matches?.('[role="button"][data-mc]')) {
			e.preventDefault();
			e.target.click();
			return;
		}
		if (!mcState.lightboxId) return;
		if (e.key === "Escape") {
			mcState.lightboxId = "";
			mcRerender();
		} else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
			const cat = mcBuildCatalog();
			const words = mcSearchWords();
			const artList = cat.entries.filter(x => mcMatches(x, words) && x.hasArt);
			const idx = artList.findIndex(x => x.uid === mcState.lightboxId);
			if (idx < 0) return;
			const nextIdx = e.key === "ArrowLeft" ? idx - 1 : idx + 1;
			if (nextIdx >= 0 && nextIdx < artList.length) {
				mcState.lightboxId = artList[nextIdx].uid;
				mcRerender();
			}
		}
	});
}

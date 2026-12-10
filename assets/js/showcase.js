"use strict";
// ✦ 扩展展示库（仅阅览分享 · 不纳入正式车卡）独立视图模块
// 数据源：window.LANCER_SHOWCASE（由 tools/build-showcase.js 自 source/showcase/* 构建）
// 支持多册书目扩展：每册书可包含机甲骨架（含原画）、核心奖励、奇异装备、驾驶员装备与宠物、自定义标签等。

const scState = {
	bookId: "",
	section: "frames", // frames | core_bonuses | talents | exotics | pilot_gear
	q: "",
	// 机甲筛选与视图
	maker: "",
	role: "",
	faction: "",
	frameView: "split", // split | gallery
	selectedFrameId: "",
	licRank: 0, // 0 = 全部 I–III 级 | 1 | 2 | 3
	// 核心奖励筛选
	cbMaker: "",
	// 奇异装备筛选
	exoKind: "all", // all | weapon | system | mod
	exoTag: "", // "" | ai | drone | shield | tech | limited
	// 驾驶员装备、宠物与休整筛选
	gearKind: "all", // all | weapon | gear | pet | downtime
	// 本册简介展开态
	introOpen: false,
	// 原画大图 Lightbox
	lightboxFrameId: "",
};

const SC_MAKER_COLOR = {
	"GMS": "#c93a32",
	"IPS-N": "#cc4338",
	"SSC": "#d4a024",
	"HORUS": "#18a66a",
	"HA": "#8b5cf6",
};
const SC_MAKER_ZH = {
	"GMS": "GMS 通用泛用系统",
	"IPS-N": "IPS-N 星际运输-北极星",
	"SSC": "SSC 史密斯-岛野公司",
	"HORUS": "HORUS 荷鲁斯",
	"HA": "HA 哈里逊兵工厂",
};
const SC_ACT_ZH = {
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
const SC_FREQ_ZH = {
	"1/round": "1/轮",
	"1/turn": "1/回合",
	"1/scene": "1/场景",
	"1/mission": "1/任务",
	"Unlimited": "无次数限制",
};
const SC_MOUNT_ZH = {
	"Main": "主挂载点",
	"Aux": "副挂载点",
	"Auxiliary": "副挂载点",
	"Flex": "灵活挂载点",
	"Main/Aux": "主/副挂载点",
	"Aux/Aux": "副/副挂载点",
	"Heavy": "重型挂载点",
	"Superheavy": "超重型挂载点",
	"Integrated": "内建挂载点",
};
const SC_MOUNT_SHORT = {
	"Main": "主",
	"Aux": "副",
	"Auxiliary": "副",
	"Flex": "灵活",
	"Main/Aux": "主/副",
	"Aux/Aux": "副/副",
	"Heavy": "重型",
	"Superheavy": "超重型",
	"Integrated": "内建",
};
const SC_WTYPE_ZH = {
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
const SC_HIDDEN_TAGS = ["tg_pilot_weapon", "tg_gear", "tg_personal_armor", "tg_set_damage_type", "tg_set_max_uses", "tg_set_damage_value", "tg_irreducible"];
const SC_STYPE_ZH = {
	"System": "系统",
	"Shield": "盾牌",
	"Tech": "科技",
	"Drone": "无人机",
	"Deployable": "可展开",
	"Mine": "地雷",
	"AI": "AI",
	"Flight System": "飞行系统",
};
const SC_ROLE_ZH = {
	"Balanced": "均衡",
	"Striker": "打击",
	"Controller": "控制",
	"Support": "支援",
	"Defender": "防御",
	"Artillery": "炮击",
};
const SC_DMG_ZH = {
	"Kinetic": "动能",
	"Explosive": "爆炸",
	"Energy": "能量",
	"Heat": "热度",
	"Burn": "燃烧",
	"Variable": "可变",
};
const SC_RNG_ZH = {
	"Range": "射程",
	"Threat": "威胁",
	"Blast": "溅射",
	"Burst": "爆发",
	"Line": "线形",
	"Cone": "锥形",
	"Thrown": "投掷",
};

function scEsc(s) {
	return typeof esc === "function"
		? esc(s)
		: String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}
function scRuleText(s) {
	if (!s) return "";
	if (typeof s === "object") return String(s.detail || s.text || s.effect || "");
	return String(s);
}
function scStripHtml(s) {
	return scRuleText(s)
		.replace(/<br\s*\/?>/gi, "\n")
		.replace(/<\/(p|li|tr|div)>/gi, "\n")
		.replace(/<[^>]+>/g, "")
		.replace(/\n{3,}/g, "\n\n")
		.trim();
}
function scData() {
	return (typeof window !== "undefined" && window.LANCER_SHOWCASE) || { version: 1, books: [] };
}
function scMakerColor(mk, book) {
	const custom = (book?.manufacturers || []).find(m => m.id === mk);
	if (custom?.color) return custom.color;
	return (typeof MAKER_COLOR === "object" && MAKER_COLOR && MAKER_COLOR[mk]) || SC_MAKER_COLOR[mk] || "#6ec1e4";
}
function scMakerLabel(mk, book) {
	const custom = (book?.manufacturers || []).find(m => m.id === mk);
	if (custom) return `${custom.id} ${custom.name}`;
	if (typeof makerName === "function" && typeof Z === "object" && Z?.makers?.[mk]) return makerName(mk);
	return SC_MAKER_ZH[mk] || mk;
}
function scSizeText(sz) {
	return sz === 0.5 ? "½" : String(sz);
}
function scLoreHtml(text) {
	if (!text) return "";
	return String(text)
		.split(/\n{2,}/)
		.map(p => p.trim())
		.filter(Boolean)
		.map(p => `<p>${scEsc(p).replace(/\n/g, "<br>")}</p>`)
		.join("");
}
function scRichHtml(text) {
	const raw = scRuleText(text);
	if (!raw) return "";
	if (/<(p|ul|table|div)\b/i.test(raw)) return raw;
	return raw
		.split(/\n{2,}/)
		.map(p => p.trim())
		.filter(Boolean)
		.map(p => `<p>${p.replace(/\n/g, "<br>")}</p>`)
		.join("");
}
function scActLabel(act) {
	return SC_ACT_ZH[act] || (typeof ACT === "object" && ACT?.[act]) || act || "";
}
function scFreqLabel(freq) {
	return SC_FREQ_ZH[freq] || freq || "";
}
function scTagMap(book) {
	const map = Object.assign({}, typeof TAGS === "object" && TAGS ? TAGS : {});
	for (const t of book?.tags || []) map[t.id] = t;
	return map;
}
function scTagLabel(t, tagMap) {
	if (!t) return "";
	const def = tagMap[t.id] || (t.name ? t : null);
	if (!def) return t.id;
	const basic = ["tg_accurate", "tg_inaccurate", "tg_overkill"].includes(t.id);
	return String(def.name || t.id).replace(/\{VAL\}/g, String(t.val ?? (basic ? "" : "X"))).trim();
}
function scTagsHtml(tags, book, opts = {}) {
	const tagMap = scTagMap(book);
	return (tags || [])
		.filter(t => !SC_HIDDEN_TAGS.includes(t.id) && !(opts.hideExotic && t.id === "tg_exotic"))
		.map(t => {
			const def = tagMap[t.id] || (t.name ? t : null);
			const tip = def?.description
				? String(def.description).replace(/\{VAL\}/g, String(t.val ?? (["tg_accurate", "tg_inaccurate", "tg_overkill"].includes(t.id) ? 1 : "X")))
				: "";
			const extraCls = t.id === "tg_sc_pet" ? " exo-granted" : t.id === "tg_ai" ? " exo-ai" : t.id === "tg_exotic" ? " exo" : "";
			return `<span class="tag${extraCls}" title="${scEsc(tip)}">${scEsc(scTagLabel(t, tagMap))}</span>`;
		})
		.join("");
}
function scRangeText(range) {
	return (range || []).map(r => `${SC_RNG_ZH[r.type] || r.type}${r.val === "N/A" ? "：无" : " " + r.val}`).join(" · ");
}
function scDmgText(dmg) {
	return (dmg || []).filter(d => d.val !== "N/A").map(d => {
		const k = d.type ? d.type[0].toUpperCase() + d.type.slice(1) : "";
		return `${d.val} ${SC_DMG_ZH[k] || d.type || ""}`;
	}).join(" + ");
}
function scNormalizeKey(s) {
	return String(s || "").replace(/’/g, "'").toLowerCase();
}
function scCleanLore(s) {
	return String(s || "").replace(/^-{4,}\s*/g, "").trim();
}
function scItemLoreText(it) {
	if (!it) return "";
	if (it.description) return scCleanLore(it.description);
	const lore = typeof window !== "undefined" && window.LANCER_LORE?.items?.[it.id]?.text;
	return lore ? scCleanLore(lore) : "";
}
function scItemZhName(it) {
	if (!it) return "";
	if (it.zh_name) return it.zh_name;
	if (typeof Z === "object" && Z?.gms?.[it.name]?.name) return Z.gms[it.name].name;
	return it.name || "";
}
// 获取骨架的 I / II / III 级牌照附带装备：
// 1) 优先读取展示书自带的独立牌照装备（frame.license_gear 或 book.weapons/systems/mods）；
// 2) 若为变体骨架（含 base_frame_id），自动从核心/扩展规则库读取其所属原牌照的完整 I / II / III 级武器、系统与改装。
function scFrameLicenseData(f, book) {
	if (!f) return null;
	const byRank = { 1: [], 2: [], 3: [] };
	const pushItem = (rank, kind, raw) => {
		const r = Number(rank);
		if (r >= 1 && r <= 3) byRank[r].push({ rank: r, kind, it: raw });
	};

	// 1. 展示骨架自带独立 I/II/III 级牌照装备（适配未来收录的非变体完整牌照机甲）
	if (Array.isArray(f.license_gear) && f.license_gear.length) {
		for (const g of f.license_gear) pushItem(g.rank || g.license_level, g.kind || (g.mount ? "weapon" : g.allowed_types || g.allowed_sizes ? "mod" : "system"), g);
		return { inherited: false, baseNameZh: f.zh_name, baseNameEn: f.name, ranks: byRank, total: byRank[1].length + byRank[2].length + byRank[3].length };
	}
	const fKey = scNormalizeKey(f.name);
	const bookOwn = [
		...(book?.weapons || []).map(it => ({ kind: "weapon", it })),
		...(book?.systems || []).map(it => ({ kind: "system", it })),
		...(book?.mods || []).map(it => ({ kind: "mod", it })),
	].filter(e => e.it.license_frame_id === f.id || (e.it.license && scNormalizeKey(e.it.license) === fKey));
	if (bookOwn.length) {
		for (const e of bookOwn) pushItem(e.it.license_level || e.it.rank, e.kind, e.it);
		return { inherited: false, baseNameZh: f.zh_name, baseNameEn: f.name, ranks: byRank, total: byRank[1].length + byRank[2].length + byRank[3].length };
	}

	// 2. 变体骨架：优先查找同册书目中的母体骨架（如伊瑞迪亚本土变体），再回退至核心/扩展规则库 window.LANCER_DATA
	if (f.base_frame_id && book?.frames?.length) {
		const bookBase = book.frames.find(x => x.id === f.base_frame_id);
		if (bookBase && Array.isArray(bookBase.license_gear) && bookBase.license_gear.length) {
			for (const g of bookBase.license_gear) pushItem(g.rank || g.license_level, g.kind || (g.mount ? "weapon" : g.allowed_types || g.allowed_sizes ? "mod" : "system"), g);
			const total = byRank[1].length + byRank[2].length + byRank[3].length;
			if (total) {
				return {
					inherited: true,
					baseFrame: bookBase,
					baseNameZh: f.base_frame_zh || bookBase.zh_name,
					baseNameEn: f.base_frame_en || bookBase.name,
					ranks: byRank,
					total,
				};
			}
		}
	}

	const baseData = (typeof D === "object" && D) || (typeof window !== "undefined" && window.LANCER_DATA) || null;
	if (f.base_frame_id && baseData?.frames) {
		const base = baseData.frames.find(x => x.id === f.base_frame_id);
		if (base) {
			const bKey = scNormalizeKey(base.name);
			const matchLic = it => it && !it.exotic && it.license_level >= 1 && it.license_level <= 3 && (it.license_id === base.id || scNormalizeKey(it.license) === bKey);
			for (const w of (baseData.weapons || []).filter(matchLic)) pushItem(w.license_level, "weapon", w);
			for (const s of (baseData.systems || []).filter(matchLic)) pushItem(s.license_level, "system", s);
			for (const md of (baseData.mods || []).filter(matchLic)) pushItem(md.license_level, "mod", md);
			const total = byRank[1].length + byRank[2].length + byRank[3].length;
			if (total) {
				const baseZh = f.base_frame_zh || (typeof Z === "object" && Z?.frames?.[scNormalizeKey(base.name)]) || base.name;
				const baseEn = f.base_frame_en || base.name;
				return { inherited: true, baseFrame: base, baseNameZh: baseZh, baseNameEn: baseEn, ranks: byRank, total };
			}
		}
	}
	return null;
}

// 体型六角格占格示意图（平顶六边形，覆盖 ½ / 1 / 2 / 3 / 4）
function scHexFootprintSvg(size, color) {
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
		return `<polygon points="${hexPoly(x, y, r - 0.8)}" fill="rgba(110,193,228,0.18)" stroke="${scEsc(stroke)}" stroke-width="1.4"/>`;
	}).join("");
	const innerRing = size === 0.5
		? `<polygon points="${hexPoly(40, 34, 15.5)}" fill="none" stroke="rgba(255,255,255,0.2)" stroke-dasharray="2.5 2" stroke-width="1"/>`
		: "";
	return `<svg viewBox="0 0 80 68" aria-hidden="true">${innerRing}${polys}</svg>`;
}

function scCurrentBook() {
	const books = scData().books || [];
	if (!books.length) return null;
	let bk = books.find(b => b.id === scState.bookId);
	if (!bk) {
		bk = books[0];
		scState.bookId = bk.id;
	}
	return bk;
}

function scBookSections(book) {
	if (!book) return [];
	const out = [];
	if ((book.frames || []).length) out.push({ id: "frames", label: "机甲骨架", total: book.frames.length });
	if ((book.core_bonuses || []).length) out.push({ id: "core_bonuses", label: "核心奖励", total: book.core_bonuses.length });
	if ((book.talents || []).length) out.push({ id: "talents", label: "驾驶员天赋", total: book.talents.length });
	const ex = book.exotics || {};
	const exTotal = (ex.weapons?.length || 0) + (ex.systems?.length || 0) + (ex.mods?.length || 0);
	if (exTotal) out.push({ id: "exotics", label: "奇异装备", total: exTotal });
	const pgTotal = (book.pilot_gear || []).length + (book.downtime_actions || []).length;
	if (pgTotal) {
		const hasPets = (book.pilot_gear || []).some(g => g.pet);
		const hasDt = (book.downtime_actions || []).length > 0;
		const label = hasPets && hasDt ? "装备、宠物与休整" : hasPets ? "驾驶员装备与宠物" : hasDt ? "装备与休整" : "驾驶员装备";
		out.push({ id: "pilot_gear", label, total: pgTotal });
	}
	return out;
}

// ---------- 搜索匹配函数 ----------
function scSearchWords() {
	const q = scState.q.trim().toLocaleLowerCase();
	return q ? q.split(/\s+/).filter(Boolean) : [];
}
function scFrameMatchesQuery(f, words, book) {
	if (!words.length) return true;
	const cs = f.core_system || {};
	const lic = scFrameLicenseData(f, book);
	const licText = lic
		? [1, 2, 3].flatMap(r => lic.ranks[r].flatMap(({ it }) => [
			scItemZhName(it), it.name, scStripHtml(it.effect), scStripHtml(it.on_attack), scStripHtml(it.on_hit), scStripHtml(it.on_crit), it.description,
			...(Array.isArray(it.actions) ? it.actions : []).flatMap(a => [a.name, a.en, scStripHtml(a.trigger), scStripHtml(a.detail)]),
		]))
		: [];
	const hay = [
		f.zh_name, f.name, f.source, f.origin_faction, f.base_frame_zh, f.base_frame_en, f.license_note, f.license_rule_note,
		...(f.mechtype || []).map(r => `${r} ${SC_ROLE_ZH[r] || ""}`),
		...(f.mounts || []).map(m => `${m} ${SC_MOUNT_ZH[m] || ""}`),
		...(f.traits || []).flatMap(t => [t.name, t.en, scStripHtml(t.description)]),
		cs.name, cs.en, cs.passive_name, cs.passive_en, scStripHtml(cs.passive_effect),
		...(cs.passive_actions || []).flatMap(a => [a.name, a.en, scStripHtml(a.trigger), scStripHtml(a.detail)]),
		cs.active_name, cs.active_en, scStripHtml(cs.active_effect), cs.description,
		...(cs.integrated_weapons || []).flatMap(w => [
			w.zh_name, w.name, scStripHtml(w.effect),
			...(w.profiles || []).flatMap(pf => [pf.name, scStripHtml(pf.effect), scStripHtml(pf.on_attack), scStripHtml(pf.on_hit)]),
		]),
		...licText,
		f.description,
	].join(" ").toLocaleLowerCase();
	return words.every(w => hay.includes(w));
}
function scFrameMatches(f, book) {
	if (scState.maker && f.source !== scState.maker) return false;
	if (scState.role && !(f.mechtype || []).includes(scState.role)) return false;
	if (scState.faction && f.origin_faction_id !== scState.faction) return false;
	return scFrameMatchesQuery(f, scSearchWords(), book);
}
function scCbMatchesQuery(c, words) {
	if (!words.length) return true;
	const hay = [c.zh_name, c.name, c.source, c.origin_faction, c.description, scStripHtml(c.html), c.counts_as_exotic ? "奇异装备 exotic gms" : ""].join(" ").toLocaleLowerCase();
	return words.every(w => hay.includes(w));
}
function scCbMatches(c) {
	if (scState.cbMaker && c.source !== scState.cbMaker) return false;
	return scCbMatchesQuery(c, scSearchWords());
}
function scTalentMatchesQuery(t, words) {
	if (!words.length) return true;
	const hay = [
		t.zh_name, t.name, t.description, t.note, "天赋 talent",
		...(t.ranks || []).flatMap(r => [
			r.zh_name, r.name, scStripHtml(r.html),
			...(r.extras || []).flatMap(x => [x.name, x.en, x.meta, scStripHtml(x.detail)]),
		]),
	].join(" ").toLocaleLowerCase();
	return words.every(w => hay.includes(w));
}
function scAllBookExotics(book) {
	const ex = book?.exotics || {};
	return [
		...(ex.weapons || []).map(it => ({ kind: "weapon", it })),
		...(ex.systems || []).map(it => ({ kind: "system", it })),
		...(ex.mods || []).map(it => ({ kind: "mod", it })),
	];
}
function scExoMatchesQuery(entry, book, words) {
	if (!words.length) return true;
	const { kind, it } = entry;
	const tagMap = scTagMap(book);
	const hay = [
		it.zh_name, it.name,
		kind === "weapon" ? `武器 ${SC_MOUNT_ZH[it.mount] || ""} ${SC_WTYPE_ZH[it.type] || ""}` : kind === "mod" ? "改装 武器改装" : `系统 ${SC_STYPE_ZH[it.type] || ""}`,
		...(it.tags || []).map(t => scTagLabel(t, tagMap)),
		scStripHtml(it.effect), scStripHtml(it.on_attack), scStripHtml(it.on_hit),
		...(it.actions || []).flatMap(a => [a.name, a.en, scStripHtml(a.trigger), scStripHtml(a.detail)]),
		...(it.deployables || []).flatMap(d => [d.name, d.en, scStripHtml(d.detail)]),
		it.description,
	].join(" ").toLocaleLowerCase();
	return words.every(w => hay.includes(w));
}
function scExoMatches(entry, book) {
	const { kind, it } = entry;
	if (scState.exoKind !== "all" && kind !== scState.exoKind) return false;
	if (scState.exoTag) {
		const tids = (it.tags || []).map(t => t.id);
		if (scState.exoTag === "ai" && !tids.includes("tg_ai")) return false;
		if (scState.exoTag === "drone" && it.type !== "Drone" && !tids.includes("tg_drone")) return false;
		if (scState.exoTag === "shield" && it.type !== "Shield" && !tids.includes("tg_shield")) return false;
		if (scState.exoTag === "tech" && it.type !== "Tech" && !(it.actions || []).some(a => a.activation === "Invade" || a.activation === "Quick Tech")) return false;
		if (scState.exoTag === "limited" && !tids.includes("tg_limited")) return false;
	}
	return scExoMatchesQuery(entry, book, scSearchWords());
}
function scGearMatchesQuery(g, words) {
	if (!words.length) return true;
	const hay = [
		g.zh_name, g.name,
		g.pet ? "宠物 星际宠物 pet" : g.type === "Weapon" ? "驾驶员武器 武器 pilot weapon" : "驾驶员装备 装备 gear",
		scRangeText(g.range), scDmgText(g.damage), scStripHtml(g.effect), g.description,
	].join(" ").toLocaleLowerCase();
	return words.every(w => hay.includes(w));
}
function scGearMatches(g) {
	if (scState.gearKind === "downtime") return false;
	if (scState.gearKind === "weapon" && g.type !== "Weapon") return false;
	if (scState.gearKind === "gear" && (g.pet || g.type === "Weapon")) return false;
	if (scState.gearKind === "pet" && !g.pet) return false;
	return scGearMatchesQuery(g, scSearchWords());
}
function scDowntimeMatchesQuery(d, words) {
	if (!words.length) return true;
	const hay = [d.zh_name, d.name, "休整 休整动作 downtime", scStripHtml(d.html)].join(" ").toLocaleLowerCase();
	return words.every(w => hay.includes(w));
}
function scDowntimeMatches(d) {
	if (scState.gearKind !== "all" && scState.gearKind !== "downtime") return false;
	return scDowntimeMatchesQuery(d, scSearchWords());
}

// ---------- 纯文本分享导出（一键复制到群/文档） ----------
function scFramePlainText(f, book) {
	const s = f.stats, cs = f.core_system || {};
	const lines = [
		`【${book.name} · 展示库机甲】${f.source} · ${f.zh_name}（${f.name}）`,
		`定位：${(f.mechtype || []).map(r => SC_ROLE_ZH[r] || r).join(" / ")}｜${f.license_note || ""}${f.origin_faction ? `｜工场：${f.origin_faction}` : ""}${f.pdf_page ? `（原书 P.${f.pdf_page}）` : ""}`,
		`基础属性：大小 ${scSizeText(s.size)}｜装甲 ${s.armor}｜HP ${s.hp}｜维修上限 ${s.repcap}｜回避 ${s.evasion}｜速度 ${s.speed}｜电子防御 ${s.edef}｜科技攻击 ${s.tech_attack >= 0 ? "+" : ""}${s.tech_attack}｜感应 ${s.sensor_range}｜SP ${s.sp}｜热度上限 ${s.heatcap}｜豁免目标 ${s.save}`,
		`挂载点：${(f.mounts || []).map(m => SC_MOUNT_ZH[m] || m).join("、")}`,
		"",
		"【骨架简介】",
		scStripHtml(f.description),
		"",
		"【骨架特性】",
		...(f.traits || []).map(t => `· ${t.name}${t.en ? `（${t.en}）` : ""}：${scStripHtml(t.description)}`),
		"",
		`【核心系统】${cs.name}${cs.en ? `（${cs.en}）` : ""}${cs.efficient ? "［高效］" : ""}`,
	];
	const tagMap = scTagMap(book);
	if (cs.description) lines.push(cs.description);
	for (const w of cs.integrated_weapons || []) {
		const wNamePart = w.name && w.name !== w.zh_name ? `${w.zh_name}（${w.name}）` : w.zh_name;
		const wTags = (w.tags || []).map(t => scTagLabel(t, tagMap)).join("、");
		if (w.profiles?.length) {
			lines.push(`· 内建武器 ${wNamePart}：${SC_MOUNT_SHORT[w.mount] || w.mount}${SC_WTYPE_ZH[w.type] || w.type}${wTags ? "｜" + wTags : ""}（${w.profiles.length} 种模式）`);
			for (const pf of w.profiles) {
				lines.push(`  - [${pf.name || "模式"}] ${[scRangeText(pf.range || w.range), scDmgText(pf.damage || w.damage)].filter(Boolean).join("｜")}${pf.effect ? " — " + scStripHtml(pf.effect).replace(/\n+/g, " ") : ""}`);
			}
		} else {
			lines.push(`· 内建武器 ${wNamePart}：${SC_MOUNT_SHORT[w.mount] || w.mount}${SC_WTYPE_ZH[w.type] || w.type}｜${scRangeText(w.range)}｜${scDmgText(w.damage)}${wTags ? "｜" + wTags : ""}${w.effect ? " — " + scStripHtml(w.effect).replace(/\n+/g, " ") : ""}`);
		}
	}
	if (cs.passive_effect) {
		const pAct = cs.passive_activation ? `（${scActLabel(cs.passive_activation)}${cs.passive_frequency ? "，" + scFreqLabel(cs.passive_frequency) : ""}）` : "";
		lines.push(`· 被动 · ${cs.passive_name || ""}${cs.passive_en ? `（${cs.passive_en}）` : ""}${pAct}：${scStripHtml(cs.passive_effect)}`);
	}
	for (const a of cs.passive_actions || []) {
		const aTags = (a.tags || []).map(t => scTagLabel(t, tagMap)).join("、");
		lines.push(`  - ${a.name}（${[scActLabel(a.activation), a.frequency ? scFreqLabel(a.frequency) : "", aTags].filter(Boolean).join("，")}）：${a.trigger ? "触发：" + a.trigger + " " : ""}${scStripHtml(a.detail)}`);
	}
	lines.push(`· 主动 · ${cs.active_name || cs.name}${cs.active_en ? `（${cs.active_en}）` : ""}（${scActLabel(cs.activation)}，1 CP）：${cs.trigger ? "触发：" + cs.trigger + "；效果：" : ""}${scStripHtml(cs.active_effect)}`);
	if (cs.efficient) lines.push("· 高效：本能力在使用它的任意场景结束时返还 1 点核心能量（CP）。");
	if (cs.note) lines.push(`· 注：${cs.note}`);
	for (const d of [...(cs.deployables || []), ...(cs.active_deployables || [])]) {
		lines.push(`· 展开物/无人机 ${d.name}：大小 ${scSizeText(d.size)}｜HP ${d.hp}｜回避 ${d.evasion ?? "—"}${d.edef ? `｜电子防御 ${d.edef}` : ""} — ${scStripHtml(d.detail)}`);
	}
	const lic = scFrameLicenseData(f, book);
	if (lic && lic.total) {
		lines.push("");
		lines.push(lic.inherited ? `【牌照 I–III 级装备（沿用原骨架「${lic.baseNameZh}」牌照）】` : "【牌照 I–III 级装备】");
		if (f.license_rule_note) lines.push(`注：${f.license_rule_note}`);
		const romans = ["", "I", "II", "III"];
		for (const r of [1, 2, 3]) {
			const row = lic.ranks[r];
			if (!row.length) continue;
			lines.push(`▸ 牌照 ${romans[r]} 级${r === 2 ? `（解锁「${f.zh_name}」骨架）` : ""}：`);
			for (const { kind, it } of row) {
				const nm = scItemZhName(it);
				const itTags = (it.tags || []).map(t => scTagLabel(t, tagMap)).join("、");
				const meta = kind === "weapon"
					? `${SC_MOUNT_SHORT[it.mount] || it.mount}${SC_WTYPE_ZH[it.type] || it.type}${it.range?.length ? " · " + scRangeText(it.range) : ""}${it.damage?.length ? " · " + scDmgText(it.damage) : ""}${it.sp ? ` · ${it.sp} SP` : ""}${itTags ? " · " + itTags : ""}`
					: kind === "mod"
						? `武器改装 · ${it.sp || 0} SP${itTags ? " · " + itTags : ""}`
						: `${SC_STYPE_ZH[it.type] || "系统"} · ${it.sp || 0} SP${itTags ? " · " + itTags : ""}`;
				const effParts = [
					scStripHtml(it.effect || (typeof Z === "object" && Z?.gms?.[it.name]?.html) || ""),
					it.on_attack ? `攻击时：${scStripHtml(it.on_attack)}` : "",
					it.on_hit ? `命中时：${scStripHtml(it.on_hit)}` : "",
					it.on_crit ? `会心一击时：${scStripHtml(it.on_crit)}` : "",
				].filter(Boolean).join(" ");
				lines.push(`  · ${nm}（${meta}）${effParts ? " — " + effParts.replace(/\n+/g, " ") : ""}`);
				for (const a of (Array.isArray(it.actions) ? it.actions : [])) {
					const aTags = (a.tags || []).map(t => scTagLabel(t, tagMap)).join("、");
					lines.push(`    - ${a.name}（${[scActLabel(a.activation), a.frequency ? scFreqLabel(a.frequency) : "", aTags].filter(Boolean).join("，")}）：${a.trigger ? "触发：" + a.trigger + " " : ""}${scStripHtml(a.detail).replace(/\n+/g, " ")}`);
				}
			}
		}
	}
	return lines.join("\n");
}
function scItemPlainText(kind, it, book, opts = {}) {
	const tagMap = scTagMap(book);
	const tags = (it.tags || []).map(t => scTagLabel(t, tagMap)).join("、");
	if (kind === "cb") {
		return [
			`【${book.name} · 核心奖励】[${it.source}${it.counts_as_exotic ? " 奇异核心奖励" : ""}] ${it.zh_name}（${it.name}）`,
			scStripHtml(it.html),
			it.description ? `风味：${it.description}` : "",
		].filter(Boolean).join("\n");
	}
	if (kind === "talent") {
		const romans = ["", "I", "II", "III"];
		const out = [
			`【${book.name} · 驾驶员天赋】${it.zh_name}（${it.name}）${it.pdf_page ? `（原书 P.${it.pdf_page}）` : ""}`,
			it.note ? `注：${it.note}` : "",
			it.description || "",
		].filter(Boolean);
		for (const r of it.ranks || []) {
			out.push("", `▸ ${romans[r.rank] || r.rank} 级 · ${r.zh_name}（${r.name}）`, scStripHtml(r.html));
			for (const x of r.extras || []) {
				out.push(`  · [${x.kind === "integrated" ? "内建天赋系统" : "动作"}] ${x.name}${x.en ? `（${x.en}）` : ""}${x.meta ? `（${x.meta}）` : ""}：${scStripHtml(x.detail)}`);
			}
		}
		return out.join("\n");
	}
	if (kind === "downtime") {
		return [
			`【${book.name} · 休整动作】${it.zh_name}（${it.name}）${it.pdf_page ? `（原书 P.${it.pdf_page}）` : ""}`,
			scStripHtml(it.html),
		].filter(Boolean).join("\n");
	}
	if (kind === "gear") {
		const subType = it.pet ? "星际宠物" : it.type === "Weapon" ? "驾驶员武器" : "驾驶员装备";
		const wStats = it.type === "Weapon" ? [scRangeText(it.range), scDmgText(it.damage)].filter(Boolean).join("｜") : "";
		return [
			`【${book.name} · ${subType}】${it.zh_name}（${it.name}）${tags ? `［${tags}］` : ""}`,
			wStats,
			it.effect ? scStripHtml(it.effect) : "",
			it.description || "",
		].filter(Boolean).join("\n");
	}
	const head = kind === "weapon"
		? `${SC_MOUNT_SHORT[it.mount] || it.mount}${SC_WTYPE_ZH[it.type] || it.type}｜${scRangeText(it.range)}｜${scDmgText(it.damage)}${it.sp ? `｜${it.sp} SP` : ""}`
		: kind === "mod"
			? `武器改装｜${it.sp || 0} SP｜限定：${(it.allowed_types || []).map(t => SC_WTYPE_ZH[t] || t).join("/")}`
			: `${SC_STYPE_ZH[it.type] || "系统"}｜${it.sp || 0} SP`;
	const titleName = it.name && it.name !== it.zh_name ? `${it.zh_name}（${it.name}）` : it.zh_name;
	return [
		`【${book.name} · ${opts.isLicense ? "牌照装备" : "奇异装备"}】${titleName}`,
		`${head}${tags ? `｜${tags}` : ""}`,
		it.on_attack ? `攻击时：${scStripHtml(it.on_attack)}` : "",
		it.on_hit ? `命中时：${scStripHtml(it.on_hit)}` : "",
		it.effect ? scStripHtml(it.effect) : "",
		...(Array.isArray(it.actions) ? it.actions : []).map(a => {
			const aTags = (a.tags || []).map(t => scTagLabel(t, tagMap)).join("、");
			return `${a.name}（${[scActLabel(a.activation), a.frequency ? scFreqLabel(a.frequency) : "", aTags].filter(Boolean).join("，")}）：${a.trigger ? "触发：" + a.trigger + " " : ""}${scStripHtml(a.detail)}`;
		}),
		...(it.deployables || []).map(d => `${d.name}（大小 ${scSizeText(d.size)} · HP ${d.hp} · 回避 ${d.evasion ?? "—"} · 电子防御 ${d.edef ?? "—"}）：${scStripHtml(d.detail)}`),
		it.description ? `风味：${it.description}` : "",
	].filter(Boolean).join("\n");
}

// ---------- 子组件渲染 ----------
function scActionsHtml(actions, dedupText = "", book = null) {
	if (!Array.isArray(actions) || !actions.length) return "";
	const normEff = scStripHtml(dedupText).replace(/\s+/g, "");
	const list = actions.filter(a => {
		if (!a) return false;
		if (a.activation === "None" && normEff && scStripHtml(a.detail).replace(/\s+/g, "") === normEff) return false;
		return true;
	});
	if (!list.length) return "";
	return list.map(a => `
		<div class="sc-sub-card">
			<div class="sc-sub-head">
				${a.activation && a.activation !== "None" ? `<span class="sc-kicker-tag is-act">${scEsc(scActLabel(a.activation))}${a.frequency ? ` · ${scEsc(scFreqLabel(a.frequency))}` : ""}</span>` : ""}
				<b>${scEsc(a.name)}</b>${a.en ? `<small>${scEsc(a.en)}</small>` : ""}
			</div>
			${(a.range?.length || a.damage?.length || a.tags?.length) ? `<div class="sc-stat-chips">${a.range?.length ? `<span class="sc-chip is-rng">${scEsc(scRangeText(a.range))}</span>` : ""}${a.damage?.length ? `<span class="sc-chip is-dmg">${scEsc(scDmgText(a.damage))}</span>` : ""}${scTagsHtml(a.tags, book)}</div>` : ""}
			${a.trigger ? `<div class="sc-rule-body"><b>触发：</b>${a.trigger}</div>` : ""}
			<div class="sc-rule-body">${scRichHtml(a.detail || "")}</div>
		</div>
	`).join("");
}

function scDeployablesHtml(list, book = null) {
	if (!list || !list.length) return "";
	return list.map(d => {
		const chips = [
			`<span class="sc-chip">${scEsc(SC_STYPE_ZH[d.type] || d.type || "可展开")}</span>`,
			d.activation ? `<span class="sc-chip">部署：${scEsc(scActLabel(d.activation))}</span>` : "",
			d.recall ? `<span class="sc-chip">召回：${scEsc(scActLabel(d.recall))}</span>` : "",
			d.redeploy ? `<span class="sc-chip">重部署：${scEsc(scActLabel(d.redeploy))}</span>` : "",
			d.size != null ? `<span class="sc-chip">大小 ${scEsc(scSizeText(d.size))}</span>` : "",
			d.armor != null && d.armor !== 0 ? `<span class="sc-chip">装甲 ${scEsc(d.armor)}</span>` : "",
			d.hp != null ? `<span class="sc-chip is-sp">HP ${scEsc(d.hp)}</span>` : "",
			d.evasion != null ? `<span class="sc-chip">回避 ${scEsc(d.evasion)}</span>` : "",
			d.edef != null ? `<span class="sc-chip">电子防御 ${scEsc(d.edef)}</span>` : "",
			d.speed != null ? `<span class="sc-chip">速度 ${scEsc(d.speed)}</span>` : "",
		].filter(Boolean).join("");
		return `
			<div class="sc-sub-card">
				<div class="sc-sub-head">
					<span class="sc-kicker-tag">${d.type === "Drone" ? "无人机" : d.type === "Mine" ? "地雷" : "可展开物"}</span>
					<b>${scEsc(d.name)}</b>${d.en ? `<small>${scEsc(d.en)}</small>` : ""}
				</div>
				<div class="sc-stat-chips">${chips}</div>
				${d.detail ? `<div class="sc-rule-body">${scRichHtml(d.detail)}</div>` : ""}
				${scActionsHtml(d.actions, "", book)}
			</div>
		`;
	}).join("");
}

function scRenderLicenseItemCard(entry, f, book) {
	const { kind, it } = entry;
	const zhName = scItemZhName(it);
	const enName = it.name && it.name !== zhName ? it.name : "";
	const tagMap = scTagMap(book);
	const chips = [];
	const kindLabel = kind === "weapon" ? "武器" : kind === "mod" ? "武器改装" : (SC_STYPE_ZH[it.type] || "系统");

	if (kind === "weapon") {
		const wtypes = it.types?.length ? it.types.map(t => SC_WTYPE_ZH[t] || t).join("/") : (SC_WTYPE_ZH[it.type] || it.type || "");
		chips.push(`<span class="sc-chip">${scEsc(`${SC_MOUNT_SHORT[it.mount] || it.mount}${wtypes}`)}</span>`);
		if (!it.profiles?.length) {
			if (it.range?.length) chips.push(`<span class="sc-chip is-rng">${scEsc(scRangeText(it.range))}</span>`);
			if (it.damage?.length) chips.push(`<span class="sc-chip is-dmg">${scEsc(scDmgText(it.damage))}</span>`);
		} else {
			chips.push(`<span class="sc-chip is-rng">${it.profiles.length} 种射击模式</span>`);
		}
		if (it.sp) chips.push(`<span class="sc-chip is-sp">${it.sp} SP</span>`);
		if (it.no_mods) chips.push(`<span class="sc-chip is-warn">不可改装</span>`);
		if (it.no_core_bonus) chips.push(`<span class="sc-chip is-warn">不受核心奖励影响</span>`);
	} else if (kind === "mod") {
		chips.push(`<span class="sc-chip">武器改装</span>`);
		chips.push(`<span class="sc-chip is-sp">${it.sp || 0} SP</span>`);
		if (it.allowed_types?.length) chips.push(`<span class="sc-chip is-warn">限定类型：${scEsc(it.allowed_types.map(t => SC_WTYPE_ZH[t] || t).join("/"))}</span>`);
		if (it.allowed_sizes?.length) chips.push(`<span class="sc-chip is-warn">限定尺寸：${scEsc(it.allowed_sizes.map(t => SC_MOUNT_SHORT[t] || t).join("/"))}</span>`);
		const visAdded = (it.added_tags || []).filter(t => !SC_HIDDEN_TAGS.includes(t.id));
		if (visAdded.length) chips.push(`<span class="sc-chip is-dmg">赋予：${scEsc(visAdded.map(t => scTagLabel(t, tagMap)).join("、"))}</span>`);
		if (it.added_range?.length) chips.push(`<span class="sc-chip is-rng">射程修正：${scEsc(it.added_range.map(r => `${SC_RNG_ZH[r.type] || r.type} ${r.val >= 0 ? "+" : ""}${r.val}`).join(" "))}</span>`);
	} else {
		chips.push(`<span class="sc-chip">${scEsc(kindLabel)}</span>`);
		chips.push(`<span class="sc-chip is-sp">${it.sp || 0} SP</span>`);
	}

	const effHtml = it.effect || (typeof Z === "object" && Z?.gms?.[it.name]?.html) || "";
	const sharedPfEff = it.profiles?.length > 1 && it.profiles.every(pf => pf.effect && pf.effect === it.profiles[0].effect) ? it.profiles[0].effect : "";
	const profilesHtml = (it.profiles || []).map(pf => `
		<div class="sc-profile-box">
			<div class="sc-sub-head">
				<span class="sc-kicker-tag">模式</span>
				<b>${scEsc(pf.name || "默认模式")}</b>
			</div>
			<div class="sc-stat-chips">
				${(pf.range || it.range)?.length ? `<span class="sc-chip is-rng">${scEsc(scRangeText(pf.range || it.range))}</span>` : ""}
				${(pf.damage || it.damage)?.length ? `<span class="sc-chip is-dmg">${scEsc(scDmgText(pf.damage || it.damage))}</span>` : ""}
				${scTagsHtml(pf.tags, book)}
			</div>
			${pf.on_attack ? `<div class="sc-rule-body"><b>攻击时：</b>${scRichHtml(pf.on_attack)}</div>` : ""}
			${pf.on_hit ? `<div class="sc-rule-body"><b>命中时：</b>${scRichHtml(pf.on_hit)}</div>` : ""}
			${pf.on_crit ? `<div class="sc-rule-body"><b>会心一击时：</b>${scRichHtml(pf.on_crit)}</div>` : ""}
			${pf.effect && pf.effect !== sharedPfEff ? `<div class="sc-rule-body">${scRichHtml(pf.effect)}</div>` : ""}
			${scActionsHtml(pf.actions, "", book)}
		</div>
	`).join("");

	const lore = scItemLoreText(it);
	const isAi = it.type === "AI" || (it.tags || []).some(t => t.id === "tg_ai");
	const accent = kind === "weapon" ? "#e06b5c" : kind === "mod" ? "#b68df2" : isAi ? "#6ec1e4" : "#e8b85b";

	return `
	<article class="sc-item-card sc-lic-card" style="--card-accent:${accent}">
		<div class="sc-item-head">
			<div class="sc-item-title">
				<div class="sc-item-title-line">
					<strong>${scEsc(zhName)}</strong>
					<span class="sc-pill ${kind === "weapon" ? "is-gold" : kind === "mod" ? "is-violet" : "is-cyan"}">${scEsc(kindLabel)}</span>
					${isAi ? `<span class="sc-pill is-cyan">AI / NHP</span>` : ""}
				</div>
				${enName ? `<small>${scEsc(enName)}</small>` : ""}
			</div>
			<div class="sc-item-tools">
				<button type="button" class="sc-copy-mini" data-sc="copyLicItem" data-frame="${scEsc(f.id)}" data-id="${scEsc(it.id)}">复制</button>
			</div>
		</div>
		<div class="sc-stat-chips">${chips.join("")}${scTagsHtml(it.tags, book)}</div>
		${it.on_attack ? `<div class="sc-rule-body"><b>攻击时：</b>${scRichHtml(it.on_attack)}</div>` : ""}
		${it.on_hit ? `<div class="sc-rule-body"><b>命中时：</b>${scRichHtml(it.on_hit)}</div>` : ""}
		${it.on_crit ? `<div class="sc-rule-body"><b>会心一击时：</b>${scRichHtml(it.on_crit)}</div>` : ""}
		${effHtml ? `<div class="sc-rule-body">${scRichHtml(effHtml)}</div>` : ""}
		${sharedPfEff && sharedPfEff !== effHtml ? `<div class="sc-rule-body">${scRichHtml(sharedPfEff)}</div>` : ""}
		${profilesHtml}
		${scActionsHtml(it.actions, effHtml, book)}
		${scDeployablesHtml(it.deployables, book)}
		${lore ? `<div class="sc-item-lore">${scLoreHtml(lore)}</div>` : ""}
	</article>`;
}

function scRenderLicenseSection(f, book) {
	const lic = scFrameLicenseData(f, book);
	if (!lic || !lic.total) return "";
	const romans = ["", "I", "II", "III"];
	const activeRank = [0, 1, 2, 3].includes(scState.licRank) ? scState.licRank : 0;
	const ranksToShow = activeRank ? [activeRank] : [1, 2, 3];

	return `
	<section class="sc-panel sc-license-panel" id="scLicenseSection">
		<div class="sc-panel-h">
			<div>
				<h3>${lic.inherited ? `牌照 I–III 级附带装备（沿用「${scEsc(lic.baseNameZh)}」牌照）` : `专属牌照 I–III 级附带装备`}</h3>
				<span class="sc-lic-subnote">${lic.inherited
					? `变体骨架无独立新牌照装备；投资「${scEsc(lic.baseNameZh)}（${scEsc(lic.baseNameEn)}）」牌照 I / II / III 级即可解锁以下全部武器、系统与改装，并在牌照 II 级解锁本骨架「${scEsc(f.zh_name)}」。`
					: `投资本机甲牌照 I / II / III 级解锁的全部武器、系统与改装；牌照 II 级同时解锁「${scEsc(f.zh_name)}」骨架。`}</span>
			</div>
			<div class="sc-filter-group">
				<button type="button" class="sc-chip-btn ${activeRank === 0 ? "on" : ""}" data-sc="licRank" data-val="0">全部 ${lic.total} 项</button>
				${[1, 2, 3].filter(r => lic.ranks[r].length).map(r =>
					`<button type="button" class="sc-chip-btn ${activeRank === r ? "on" : ""}" data-sc="licRank" data-val="${r}">牌照 ${romans[r]} 级 (${lic.ranks[r].length})</button>`
				).join("")}
			</div>
		</div>
		${lic.inherited && f.license_rule_note ? `<div class="sc-lic-cross-note"><b>✦ 跨厂商变体规则：</b>${scEsc(f.license_rule_note.replace(/^跨厂商变体规则（HORUS）：/, ""))}</div>` : ""}
		<div class="sc-lic-ranks">
			${ranksToShow.map(r => {
				const rows = lic.ranks[r];
				if (!rows.length) return "";
				return `
				<div class="sc-lic-rank-block">
					<div class="sc-lic-rank-head">
						<span class="sc-rank-badge">牌照 ${romans[r]} 级</span>
						${r === 2 ? `<span class="sc-pill is-gold">✦ 解锁「${scEsc(f.zh_name)}」骨架${lic.inherited ? `（与「${scEsc(lic.baseNameZh)}」二选一打印）` : ""}</span>` : ""}
						<span class="muted">${rows.length} 项附带装备</span>
					</div>
					<div class="sc-cards-grid sc-lic-grid">
						${rows.map(e => scRenderLicenseItemCard(e, f, book)).join("")}
					</div>
				</div>`;
			}).join("")}
		</div>
	</section>`;
}

function scIntegratedWeaponsHtml(weapons, book) {
	if (!weapons || !weapons.length) return "";
	return weapons.map(w => {
		const sharedPfEff = w.profiles?.length > 1 && w.profiles.every(pf => pf.effect && pf.effect === w.profiles[0].effect) ? w.profiles[0].effect : "";
		const profilesHtml = (w.profiles || []).map(pf => `
			<div class="sc-profile-box">
				<div class="sc-sub-head">
					<span class="sc-kicker-tag">模式</span>
					<b>${scEsc(pf.name || "默认模式")}</b>
				</div>
				<div class="sc-stat-chips">
					${(pf.range || w.range)?.length ? `<span class="sc-chip is-rng">${scEsc(scRangeText(pf.range || w.range))}</span>` : ""}
					${(pf.damage || w.damage)?.length ? `<span class="sc-chip is-dmg">${scEsc(scDmgText(pf.damage || w.damage))}</span>` : ""}
					${scTagsHtml(pf.tags, book)}
				</div>
				${pf.on_attack ? `<div class="sc-rule-body"><b>攻击时：</b>${scRichHtml(pf.on_attack)}</div>` : ""}
				${pf.on_hit ? `<div class="sc-rule-body"><b>命中时：</b>${scRichHtml(pf.on_hit)}</div>` : ""}
				${pf.on_crit ? `<div class="sc-rule-body"><b>会心一击时：</b>${scRichHtml(pf.on_crit)}</div>` : ""}
				${pf.effect && pf.effect !== sharedPfEff ? `<div class="sc-rule-body">${scRichHtml(pf.effect)}</div>` : ""}
				${scActionsHtml(pf.actions, "", book)}
			</div>
		`).join("");
		return `
		<div class="sc-core-part is-integrated">
			<div class="sc-part-head">
				<span class="sc-kicker-tag is-integ">核心内建武器</span>
				<b>${scEsc(w.zh_name)}</b>${w.name && w.name !== w.zh_name ? `<small>${scEsc(w.name)}</small>` : ""}
			</div>
			<div class="sc-stat-chips">
				<span class="sc-chip">${scEsc(`${SC_MOUNT_SHORT[w.mount] || w.mount}${SC_WTYPE_ZH[w.type] || w.type}`)}</span>
				${w.profiles?.length ? `<span class="sc-chip is-rng">${w.profiles.length} 种射击模式</span>` : ""}
				${!w.profiles?.length && w.range?.length ? `<span class="sc-chip is-rng">${scEsc(scRangeText(w.range))}</span>` : ""}
				${!w.profiles?.length && w.damage?.length ? `<span class="sc-chip is-dmg">${scEsc(scDmgText(w.damage))}</span>` : ""}
				${scTagsHtml(w.tags, book)}
			</div>
			${w.on_attack ? `<div class="sc-rule-body"><b>攻击时：</b>${scRichHtml(w.on_attack)}</div>` : ""}
			${w.on_hit ? `<div class="sc-rule-body"><b>命中时：</b>${scRichHtml(w.on_hit)}</div>` : ""}
			${w.on_crit ? `<div class="sc-rule-body"><b>会心一击时：</b>${scRichHtml(w.on_crit)}</div>` : ""}
			${w.effect ? `<div class="sc-rule-body">${scRichHtml(w.effect)}</div>` : ""}
			${sharedPfEff && sharedPfEff !== w.effect ? `<div class="sc-rule-body">${scRichHtml(sharedPfEff)}</div>` : ""}
			${profilesHtml}
			${scActionsHtml(w.actions, "", book)}
		</div>`;
	}).join("");
}

function scRenderDossier(f, book, list) {
	if (!f) return "";
	const s = f.stats || {};
	const cs = f.core_system || {};
	const mc = scMakerColor(f.source, book);
	const idx = list.findIndex(x => x.id === f.id);
	const prev = idx > 0 ? list[idx - 1] : null;
	const next = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null;
	const licInfo = scFrameLicenseData(f, book);

	return `
	<article class="sc-dossier" style="--maker:${scEsc(mc)}" data-sc-dossier="${scEsc(f.id)}">
		<section class="sc-stage">
			<div class="sc-art-wrap" data-sc="openLightbox" data-id="${scEsc(f.id)}" title="点击查看高分辨率透明原画" role="button" tabindex="0" aria-label="放大查看${scEsc(f.zh_name)}原画">
				${f.image ? `<img src="${scEsc(f.image)}" alt="${scEsc(f.zh_name)} (${scEsc(f.name)}) 官方立绘">` : `<span class="muted">暂无立绘</span>`}
				<span class="sc-art-zoom-hint">⤢ 原画大图</span>
			</div>
			<div class="sc-id-col">
				<div class="sc-meta-badges">
					<span class="sc-maker-badge">${scEsc(f.source)}</span>
					${f.origin_faction ? `<span class="sc-pill is-cyan">${scEsc(f.origin_faction)}</span>` : ""}
					${cs.efficient ? `<span class="sc-pill is-teal">高效核心 · 返还 1 CP</span>` : `<span class="sc-pill">标准核心 · 1 CP</span>`}
					${f.pdf_page ? `<span class="sc-pill">原书第 ${scEsc(f.pdf_page)} 页</span>` : ""}
				</div>
				<div class="sc-dossier-name">
					<h2>${scEsc(f.zh_name)}</h2>
					<span>${scEsc(f.name)}</span>
				</div>
				${f.license_note ? `<p class="sc-lineage-line">↳ ${scEsc(f.license_note)}</p>` : ""}
				<div class="sc-role-row">
					${(f.mechtype || []).map(r => `<span class="sc-role-pill">${scEsc(SC_ROLE_ZH[r] || r)}</span>`).join("")}
				</div>
				<div class="sc-dossier-actions">
					<button type="button" class="sc-btn is-primary" data-sc="copyFrame" data-id="${scEsc(f.id)}">复制机甲完整资料</button>
					${licInfo?.total ? `<button type="button" class="sc-btn" data-sc="jumpLicense">↓ 牌照 I–III 级装备 (${licInfo.total})</button>` : ""}
					${f.image ? `<button type="button" class="sc-btn" data-sc="openLightbox" data-id="${scEsc(f.id)}">⤢ 查看原画</button>` : ""}
					<button type="button" class="sc-btn" data-sc="selectFrame" data-id="${scEsc(prev?.id || "")}" ${prev ? "" : "disabled"}>← 上一台</button>
					<button type="button" class="sc-btn" data-sc="selectFrame" data-id="${scEsc(next?.id || "")}" ${next ? "" : "disabled"}>下一台 →</button>
				</div>
			</div>
		</section>

		<section class="sc-lore-card">
			<div class="sc-lore-kicker">骨架背景档案 · FRAME LORE</div>
			<div class="sc-lore-text">${scLoreHtml(f.description)}</div>
		</section>

		<section class="sc-panel">
			<div class="sc-panel-h">
				<h3>基础面板与武器挂载</h3>
				<span>原始基础数值（未计入驾驶员 HASE 与毅力加成）</span>
			</div>
			<div class="sc-spec-top">
				<div class="sc-hex-box">
					${scHexFootprintSvg(s.size, mc)}
					<b>大小 ${scEsc(scSizeText(s.size))}</b>
					<small>结构 ${s.structure ?? 4} · 压力 ${s.stress ?? 4}</small>
				</div>
				<div class="sc-stat-groups">
					<div class="sc-stat-group">
						<div class="sc-stat-group-title">机体 HULL & 防护</div>
						<div class="sc-stat-pairs">
							<div class="sc-stat-cell"><b>${scEsc(s.hp)}</b><span>基础 HP</span></div>
							<div class="sc-stat-cell"><b>${scEsc(s.armor)}</b><span>装甲</span></div>
							<div class="sc-stat-cell"><b>${scEsc(s.repcap)}</b><span>维修上限</span></div>
							<div class="sc-stat-cell"><b>${scEsc(s.save)}</b><span>豁免目标</span></div>
						</div>
					</div>
					<div class="sc-stat-group">
						<div class="sc-stat-group-title">敏捷 AGI & 工程 ENG</div>
						<div class="sc-stat-pairs">
							<div class="sc-stat-cell"><b>${scEsc(s.evasion)}</b><span>回避</span></div>
							<div class="sc-stat-cell"><b>${scEsc(s.speed)}</b><span>速度</span></div>
							<div class="sc-stat-cell"><b>${scEsc(s.heatcap)}</b><span>热度上限</span></div>
							<div class="sc-stat-cell"><b>${scEsc(s.sp)}</b><span>系统点 SP</span></div>
						</div>
					</div>
					<div class="sc-stat-group">
						<div class="sc-stat-group-title">系统 SYS & 电子战</div>
						<div class="sc-stat-pairs">
							<div class="sc-stat-cell"><b>${scEsc(s.edef)}</b><span>电子防御</span></div>
							<div class="sc-stat-cell"><b>${s.tech_attack >= 0 ? "+" : ""}${scEsc(s.tech_attack)}</b><span>科技攻击</span></div>
							<div class="sc-stat-cell"><b>${scEsc(s.sensor_range)}</b><span>感应范围</span></div>
							<div class="sc-stat-cell"><b>${(f.mounts || []).length}</b><span>常规挂载</span></div>
						</div>
					</div>
				</div>
			</div>
			<div class="sc-mounts-wrap">
				<span class="sc-mounts-label">武器挂载点：</span>
				${(f.mounts || []).map(mt => `<span class="sc-mount-badge">${scEsc(SC_MOUNT_ZH[mt] || mt)}</span>`).join("")}
				${(f.mounts || []).length >= 5 ? `<span class="sc-mounts-hint">（共 ${f.mounts.length} 处挂载点，受核心被动「武库流变」约束同时启用 3 处）</span>` : ""}
			</div>
		</section>

		<section class="sc-panel">
			<div class="sc-panel-h">
				<h3>骨架特性（Frame Traits）</h3>
				<span>共 ${(f.traits || []).length} 项特性</span>
			</div>
			<div class="sc-traits-grid">
				${(f.traits || []).map(t => `
					<div class="sc-trait-card">
						<div class="sc-trait-head">
							<b>${scEsc(t.name)}</b>${t.en ? `<small>${scEsc(t.en)}</small>` : ""}
						</div>
						<div class="sc-rule-body">${scRichHtml(t.description)}</div>
						${scActionsHtml(t.actions, "", book)}
					</div>
				`).join("")}
			</div>
		</section>

		<section class="sc-core-box">
			<div class="sc-core-head">
				<div class="sc-core-title">
					<h3>核心系统：${scEsc(cs.name)}</h3>
					${cs.en ? `<small>${scEsc(cs.en)}</small>` : ""}
				</div>
				${cs.efficient
					? `<span class="sc-kicker-tag is-eff">高效（Efficient）· 场景结束返还 1 CP</span>`
					: `<span class="sc-kicker-tag">1 CP · 常规核心能力</span>`}
			</div>
			${cs.description ? `<div class="sc-core-lore">${scLoreHtml(cs.description)}</div>` : ""}
			${scIntegratedWeaponsHtml(cs.integrated_weapons, book)}
			${(cs.passive_effect || cs.passive_actions?.length) ? `
				<div class="sc-core-part">
					<div class="sc-part-head">
						<span class="sc-kicker-tag${cs.passive_activation ? " is-act" : ""}">${cs.passive_activation ? `被动 · ${scEsc(scActLabel(cs.passive_activation))}${cs.passive_frequency ? ` · ${scEsc(scFreqLabel(cs.passive_frequency))}` : ""}` : (cs.passive_effect ? "被动能力" : "核心被动动作")}</span>
						<b>${scEsc(cs.passive_name || cs.name)}</b>${cs.passive_en ? `<small>${scEsc(cs.passive_en)}</small>` : ""}
					</div>
					${cs.passive_trigger ? `<div class="sc-rule-body"><b>触发：</b>${cs.passive_trigger}</div>` : ""}
					${cs.passive_effect ? `<div class="sc-rule-body">${scRichHtml(cs.passive_effect)}</div>` : ""}
					${scActionsHtml(cs.passive_actions, "", book)}
				</div>
			` : ""}
			<div class="sc-core-part is-active">
				<div class="sc-part-head">
					<span class="sc-kicker-tag is-act">主动 · ${scEsc(scActLabel(cs.activation))} · 1 CP</span>
					<b>${scEsc(cs.active_name || cs.name)}</b>${cs.active_en ? `<small>${scEsc(cs.active_en)}</small>` : ""}
				</div>
				${cs.trigger ? `<div class="sc-rule-body"><b>触发：</b>${cs.trigger}</div>` : ""}
				<div class="sc-rule-body">${scRichHtml(cs.active_effect)}</div>
				${cs.efficient ? `<div class="sc-rule-body"><b>高效：</b>本能力在使用它的任意场景结束时返还 1 点核心能量（CP）。</div>` : ""}
				${cs.note ? `<div class="sc-rule-note"><b>规则注记：</b>${scEsc(cs.note)}</div>` : ""}
				${scActionsHtml(cs.active_actions, "", book)}
			</div>
			${scDeployablesHtml([...(cs.deployables || []), ...(cs.active_deployables || [])], book)}
		</section>

		${scRenderLicenseSection(f, book)}
	</article>`;
}

function scRenderFramesSection(book) {
	const allFrames = book.frames || [];
	const makers = [...new Set(allFrames.map(f => f.source))];
	const roles = [...new Set(allFrames.flatMap(f => f.mechtype || []))];
	const factions = (book.factions || []).filter(fc => allFrames.some(f => f.origin_faction_id === fc.id));
	const filtered = allFrames.filter(f => scFrameMatches(f, book));

	if (filtered.length && !filtered.some(f => f.id === scState.selectedFrameId)) {
		scState.selectedFrameId = filtered[0].id;
	}
	const activeFrame = filtered.find(f => f.id === scState.selectedFrameId) || filtered[0] || null;

	const filterBar = `
	<div class="sc-filter-bar">
		<div class="sc-filter-group" role="group" aria-label="按厂商筛选">
			<button type="button" class="sc-chip-btn ${!scState.maker ? "on" : ""}" data-sc="maker" data-val="">全部 ${allFrames.length}</button>
			${makers.map(mk => {
				const cnt = allFrames.filter(f => f.source === mk).length;
				return `<button type="button" class="sc-chip-btn ${scState.maker === mk ? "on" : ""}" data-sc="maker" data-val="${scEsc(mk)}"><i class="sc-mfr-dot" style="--maker:${scEsc(scMakerColor(mk, book))}"></i>${scEsc(mk)} ${cnt}</button>`;
			}).join("")}
		</div>
		<div class="sc-filter-group">
			<label class="sc-select-inline">定位
				<select data-sc-sel="role">
					<option value="">全部定位</option>
					${roles.map(r => `<option value="${scEsc(r)}" ${scState.role === r ? "selected" : ""}>${scEsc(SC_ROLE_ZH[r] || r)}</option>`).join("")}
				</select>
			</label>
			${factions.length ? `<label class="sc-select-inline">工场 / 派系
				<select data-sc-sel="faction">
					<option value="">全部工场</option>
					${factions.map(fc => `<option value="${scEsc(fc.id)}" ${scState.faction === fc.id ? "selected" : ""}>${scEsc(fc.name)}</option>`).join("")}
				</select>
			</label>` : ""}
			<div class="sc-view-seg" role="group" aria-label="展示模式">
				<button type="button" class="${scState.frameView === "split" ? "on" : ""}" data-sc="frameView" data-val="split">双栏精读</button>
				<button type="button" class="${scState.frameView === "gallery" ? "on" : ""}" data-sc="frameView" data-val="gallery">全展画廊</button>
			</div>
			${(scState.maker || scState.role || scState.faction || scState.q) ? `<button type="button" class="sc-btn" data-sc="resetFilters">重置</button>` : ""}
		</div>
	</div>`;

	const extraRulesHtml = (book.extra_rules || []).length ? `
	<section class="sc-rules-strip" aria-label="本册附加规则">
		${book.extra_rules.map(r => `
			<article class="sc-rule-card" style="--rule-accent:${scEsc(r.accent || book.accent || "#6ec1e4")}">
				<div class="sc-rule-card-head">
					<b>${scEsc(r.title)}</b>
					${r.badge ? `<span class="sc-pill">${scEsc(r.badge)}</span>` : ""}
				</div>
				<div class="sc-rule-body">${scRichHtml(r.html)}</div>
			</article>
		`).join("")}
	</section>` : "";

	if (!filtered.length) {
		return extraRulesHtml + filterBar + `<div class="sc-empty"><b>没有符合条件的机甲骨架</b><p>试试清空搜索词或切换厂商、定位与工场筛选。</p><button type="button" class="sc-btn is-primary" data-sc="resetFilters">重置全部筛选</button></div>`;
	}

	if (scState.frameView === "gallery") {
		return extraRulesHtml + filterBar + `<div class="sc-gallery-grid">${filtered.map(f => {
			const mc = scMakerColor(f.source, book), s = f.stats || {};
			const lineageTag = f.base_frame_zh ? `↳ ${f.base_frame_zh}变体` : "✦ 独立 I–III 级牌照";
			return `
			<article class="sc-gal-card" style="--maker:${scEsc(mc)}">
				<div class="sc-gal-art" data-sc="openFrameDossier" data-id="${scEsc(f.id)}" title="点击进入「${scEsc(f.zh_name)}」完整精读档案">
					<div class="sc-gal-corner">
						<span class="sc-maker-badge">${scEsc(f.source)}</span>
						${f.origin_faction ? `<span class="sc-pill is-cyan">${scEsc(f.origin_faction)}</span>` : ""}
					</div>
					${f.pdf_page ? `<span class="sc-gal-page">P.${scEsc(f.pdf_page)}</span>` : ""}
					${f.image ? `<img src="${scEsc(f.image)}" alt="${scEsc(f.zh_name)}立绘" loading="lazy">` : ""}
				</div>
				<div class="sc-gal-body">
					<div class="sc-gal-title">
						<b>${scEsc(f.zh_name)}</b>
						<small>${scEsc(f.name)}</small>
					</div>
					<div class="sc-gal-lineage">${scEsc(lineageTag)} · ${(f.mechtype || []).map(r => SC_ROLE_ZH[r] || r).join(" / ")}${f.core_system?.efficient ? " · 高效" : ""}</div>
					<p class="sc-gal-teaser">${scEsc(scStripHtml(f.description))}</p>
					<div class="sc-gal-stats">
						<div><b>${scEsc(scSizeText(s.size))}</b><span>大小</span></div>
						<div><b>${scEsc(s.hp)}</b><span>HP</span></div>
						<div><b>${scEsc(s.armor)}</b><span>装甲</span></div>
						<div><b>${scEsc(s.speed)}</b><span>速度</span></div>
						<div><b>${scEsc(s.sensor_range)}</b><span>感应</span></div>
						<div><b>${scEsc(s.sp)}</b><span>SP</span></div>
					</div>
					<div class="sc-gal-foot">
						<span class="muted">${(f.mounts || []).map(m => SC_MOUNT_SHORT[m] || m).join(" / ")}</span>
						<div class="row" style="margin:0;gap:5px">
							${f.image ? `<button type="button" class="sc-copy-mini" data-sc="openLightbox" data-id="${scEsc(f.id)}">大图</button>` : ""}
							<button type="button" class="sc-btn is-primary" data-sc="openFrameDossier" data-id="${scEsc(f.id)}">完整档案 →</button>
						</div>
					</div>
				</div>
			</article>`;
		}).join("")}</div>`;
	}

	// 双栏精读模式
	const rosterHtml = makers.map(mk => {
		const rows = filtered.filter(f => f.source === mk);
		if (!rows.length) return "";
		const mc = scMakerColor(mk, book);
		return `
		<div>
			<div class="sc-roster-group-h" style="--maker:${scEsc(mc)}">${scEsc(scMakerLabel(mk, book))}<span>${rows.length} 台</span></div>
			<div class="sc-roster-list">
				${rows.map(f => {
					const s = f.stats || {}, on = f.id === activeFrame?.id;
					const lineageShort = f.base_frame_zh ? `↳ ${f.base_frame_zh}变体` : "✦ 独立牌照";
					return `
					<button type="button" class="sc-roster-item ${on ? "on" : ""}" style="--maker:${scEsc(mc)}" data-sc="selectFrame" data-id="${scEsc(f.id)}" aria-pressed="${on}">
						<span class="sc-roster-thumb">${f.image ? `<img src="${scEsc(f.image)}" alt="" loading="lazy">` : ""}</span>
						<span class="sc-roster-info">
							<span class="sc-roster-title"><b>${scEsc(f.zh_name)}</b><small>${scEsc(f.name)}</small></span>
							<span class="sc-roster-sub">
								<span>${scEsc((f.mechtype || []).map(r => SC_ROLE_ZH[r] || r).join("/"))}</span>
								<span>${scEsc(lineageShort)}</span>
							</span>
							<span class="sc-roster-stats">大小 ${scEsc(scSizeText(s.size))} · HP ${s.hp} · 速度 ${s.speed} · SP ${s.sp}</span>
						</span>
					</button>`;
				}).join("")}
			</div>
		</div>`;
	}).join("");

	return extraRulesHtml + filterBar + `
	<div class="sc-mech-split">
		<aside class="sc-roster" aria-label="展示机甲目录">${rosterHtml}</aside>
		${scRenderDossier(activeFrame, book, filtered)}
	</div>`;
}

function scRenderCoreBonusesSection(book) {
	const allCbs = book.core_bonuses || [];
	const order = [...(book.manufacturers || []).map(m => m.id), "IPS-N", "SSC", "HORUS", "HA", "GMS"];
	const makers = [...new Set([...order.filter(m => allCbs.some(c => c.source === m)), ...allCbs.map(c => c.source)])];
	const filtered = allCbs.filter(scCbMatches);

	const filterBar = `
	<div class="sc-filter-bar">
		<div class="sc-filter-group">
			<button type="button" class="sc-chip-btn ${!scState.cbMaker ? "on" : ""}" data-sc="cbMaker" data-val="">全部核心奖励 ${allCbs.length}</button>
			${makers.map(mk => {
				const mkRows = allCbs.filter(c => c.source === mk);
				const isExoMk = mkRows.length > 0 && mkRows.every(c => c.counts_as_exotic);
				const lbl = isExoMk ? `${mk} 奇异核心奖励 ${mkRows.length}` : `${mk} ${mkRows.length}`;
				return `<button type="button" class="sc-chip-btn ${scState.cbMaker === mk ? "on" : ""}" data-sc="cbMaker" data-val="${scEsc(mk)}"><i class="sc-mfr-dot" style="--maker:${scEsc(isExoMk ? "#b68df2" : scMakerColor(mk, book))}"></i>${scEsc(lbl)}</button>`;
			}).join("")}
		</div>
		<span class="muted">显示 ${filtered.length} / ${allCbs.length} 项</span>
	</div>`;

	if (!filtered.length) {
		return filterBar + `<div class="sc-empty"><b>没有匹配的核心奖励</b><p>试试清空搜索关键词或切换厂商。</p></div>`;
	}

	const groupsHtml = makers.map(mk => {
		const rows = filtered.filter(c => c.source === mk);
		if (!rows.length) return "";
		const isExoGroup = rows.every(c => c.counts_as_exotic);
		const mkColor = isExoGroup ? "#b68df2" : scMakerColor(mk, book);
		return `
		<section class="sc-section-group">
			<div class="sc-group-banner ${isExoGroup ? "is-exotic" : ""}" style="--maker:${scEsc(mkColor)}">
				<strong>${scEsc(isExoGroup ? "GMS 奇异核心奖励（Exotic Core Bonuses）" : scMakerLabel(mk, book))}</strong>
				<span>${isExoGroup ? `${rows.length} 项 · 均视作 1 件奇异装备，计入每台机甲至多 2 件奇异装备上限` : `${rows.length} 项核心奖励`}</span>
			</div>
			<div class="sc-cards-grid">
				${rows.map(c => `
					<article class="sc-item-card ${c.counts_as_exotic ? "is-exotic" : ""}" style="--card-accent:${scEsc(c.counts_as_exotic ? "#b68df2" : scMakerColor(c.source, book))}">
						<div class="sc-item-head">
							<div class="sc-item-title">
								<div class="sc-item-title-line">
									<strong>${scEsc(c.zh_name)}</strong>
									${c.counts_as_exotic ? `<span class="sc-pill is-violet">奇异装备</span>` : `<span class="sc-pill">${scEsc(c.source)}</span>`}
									${c.origin_faction ? `<span class="sc-pill is-cyan">${scEsc(c.origin_faction)}</span>` : ""}
								</div>
								<small>${scEsc(c.name)}${c.pdf_page ? ` · 原书 P.${c.pdf_page}` : ""}</small>
							</div>
							<div class="sc-item-tools">
								<button type="button" class="sc-copy-mini" data-sc="copyItem" data-kind="cb" data-id="${scEsc(c.id)}">复制</button>
							</div>
						</div>
						<div class="sc-rule-body">${c.html || scRichHtml(c.effect)}</div>
						${scActionsHtml(c.actions, "", book)}
						${c.description ? `<div class="sc-item-lore">${scLoreHtml(c.description)}</div>` : ""}
					</article>
				`).join("")}
			</div>
		</section>`;
	}).join("");

	return filterBar + groupsHtml;
}

function scRenderTalentsSection(book) {
	const allTalents = book.talents || [];
	const words = scSearchWords();
	const filtered = allTalents.filter(t => scTalentMatchesQuery(t, words));
	const romans = ["", "I", "II", "III"];

	const filterBar = `
	<div class="sc-filter-bar">
		<div class="sc-filter-group">
			<span class="sc-pill is-gold">本册专属驾驶员天赋 · 完整 I / II / III 阶</span>
		</div>
		<span class="muted">显示 ${filtered.length} / ${allTalents.length} 项天赋（共 ${filtered.reduce((n, t) => n + (t.ranks?.length || 0), 0)} 阶）</span>
	</div>`;

	if (!filtered.length) {
		return filterBar + `<div class="sc-empty"><b>没有匹配的驾驶员天赋</b><p>试试清空搜索关键词。</p></div>`;
	}

	const cardsHtml = filtered.map(t => `
		<article class="sc-talent-card" style="--book-accent:${scEsc(book.accent || "#e8b85b")}">
			<div class="sc-item-head sc-talent-head">
				<div class="sc-item-title">
					<div class="sc-item-title-line">
						<strong>${scEsc(t.zh_name)}</strong>
						<span class="sc-pill is-gold">${(t.ranks || []).length} 阶天赋</span>
						${t.note ? `<span class="sc-pill is-warn">${scEsc(t.note)}</span>` : ""}
					</div>
					<small>${scEsc(t.name)}${t.pdf_page ? ` · 原书 P.${t.pdf_page}` : ""}</small>
				</div>
				<div class="sc-item-tools">
					<button type="button" class="sc-copy-mini" data-sc="copyItem" data-kind="talent" data-id="${scEsc(t.id)}">复制</button>
				</div>
			</div>
			${t.description ? `<div class="sc-item-lore">${scLoreHtml(t.description)}</div>` : ""}
			<div class="sc-talent-ranks">
				${(t.ranks || []).map(r => `
					<div class="sc-talent-rank">
						<div class="sc-talent-rank-head">
							<span class="sc-rank-badge">阶位 ${romans[r.rank] || r.rank}</span>
							<b>${scEsc(r.zh_name)}</b>
							${r.name ? `<small>${scEsc(r.name)}</small>` : ""}
						</div>
						<div class="sc-rule-body">${scRichHtml(r.html)}</div>
						${(r.extras || []).map(x => `
							<div class="sc-sub-card">
								<div class="sc-sub-head">
									<span class="sc-kicker-tag ${x.kind === "integrated" ? "is-eff" : "is-act"}">${x.kind === "integrated" ? "内建天赋系统" : "天赋动作"}</span>
									<b>${scEsc(x.name)}</b>${x.en ? `<small>${scEsc(x.en)}</small>` : ""}
									${x.meta ? `<span class="sc-chip is-sp">${scEsc(x.meta)}</span>` : ""}
								</div>
								<div class="sc-rule-body">${scRichHtml(x.detail || "")}</div>
							</div>
						`).join("")}
					</div>
				`).join("")}
			</div>
		</article>
	`).join("");

	return filterBar + `<div class="sc-talents-list">${cardsHtml}</div>`;
}

function scRenderExoticsSection(book) {
	const allEntries = scAllBookExotics(book);
	const wCnt = (book.exotics?.weapons || []).length;
	const sCnt = (book.exotics?.systems || []).length;
	const mCnt = (book.exotics?.mods || []).length;
	const filtered = allEntries.filter(e => scExoMatches(e, book));

	const filterBar = `
	<div class="sc-filter-bar">
		<div class="sc-filter-group">
			<button type="button" class="sc-chip-btn ${scState.exoKind === "all" ? "on" : ""}" data-sc="exoKind" data-val="all">全部奇异装备 ${allEntries.length}</button>
			${wCnt ? `<button type="button" class="sc-chip-btn ${scState.exoKind === "weapon" ? "on" : ""}" data-sc="exoKind" data-val="weapon">奇异武器 ${wCnt}</button>` : ""}
			${sCnt ? `<button type="button" class="sc-chip-btn ${scState.exoKind === "system" ? "on" : ""}" data-sc="exoKind" data-val="system">奇异系统 ${sCnt}</button>` : ""}
			${mCnt ? `<button type="button" class="sc-chip-btn ${scState.exoKind === "mod" ? "on" : ""}" data-sc="exoKind" data-val="mod">奇异改装 ${mCnt}</button>` : ""}
		</div>
		<div class="sc-filter-group">
			${[["", "全部特性"], ["ai", "含 AI / 虚拟人格"], ["drone", "无人机"], ["shield", "盾牌"], ["tech", "科技 / 入侵"], ["limited", "受限"]].map(([k, lbl]) =>
				`<button type="button" class="sc-chip-btn ${scState.exoTag === k ? "on" : ""}" data-sc="exoTag" data-val="${k}">${lbl}</button>`
			).join("")}
		</div>
	</div>`;

	if (!filtered.length) {
		return filterBar + `<div class="sc-empty"><b>没有匹配的奇异装备</b><p>试试清空关键词或切换分类筛选。</p></div>`;
	}

	const sections = [
		["weapon", "奇异武器（Exotic Weapons）"],
		["system", "奇异系统（Exotic Systems）"],
		["mod", "奇异武器改装（Exotic Weapon Mods）"],
	];

	return filterBar + sections.map(([kind, heading]) => {
		const rows = filtered.filter(e => e.kind === kind);
		if (!rows.length) return "";
		return `
		<section class="sc-section-group">
			<div class="sc-group-banner is-exotic">
				<strong>${scEsc(heading)}</strong>
				<span>${rows.length} 项</span>
			</div>
			<div class="sc-cards-grid">
				${rows.map(({ it }) => {
					const chips = [];
					if (kind === "weapon") {
						chips.push(`<span class="sc-chip">${scEsc(`${SC_MOUNT_SHORT[it.mount] || it.mount}${SC_WTYPE_ZH[it.type] || it.type}`)}</span>`);
						if (it.range?.length) chips.push(`<span class="sc-chip is-rng">${scEsc(scRangeText(it.range))}</span>`);
						if (it.damage?.length) chips.push(`<span class="sc-chip is-dmg">${scEsc(scDmgText(it.damage))}</span>`);
						if (it.sp) chips.push(`<span class="sc-chip is-sp">${it.sp} SP</span>`);
						if (it.no_mods) chips.push(`<span class="sc-chip is-warn">不可改装</span>`);
						if (it.no_core_bonus) chips.push(`<span class="sc-chip is-warn">不可受核心奖励影响</span>`);
					} else if (kind === "mod") {
						chips.push(`<span class="sc-chip">武器改装</span>`);
						chips.push(`<span class="sc-chip is-sp">${it.sp || 0} SP</span>`);
						if (it.allowed_types?.length) chips.push(`<span class="sc-chip is-warn">限定：${scEsc(it.allowed_types.map(t => SC_WTYPE_ZH[t] || t).join("/"))}</span>`);
						if (it.added_tags?.length) chips.push(`<span class="sc-chip is-dmg">赋予：${scEsc(it.added_tags.map(t => scTagLabel(t, scTagMap(book))).join("、"))}</span>`);
					} else {
						chips.push(`<span class="sc-chip">${scEsc(SC_STYPE_ZH[it.type] || it.type || "系统")}</span>`);
						chips.push(`<span class="sc-chip is-sp">${it.sp || 0} SP</span>`);
					}
					const tagHtml = scTagsHtml(it.tags, book, { hideExotic: true });
					return `
					<article class="sc-item-card is-exotic">
						<div class="sc-item-head">
							<div class="sc-item-title">
								<div class="sc-item-title-line">
									<strong>${scEsc(it.zh_name)}</strong>
									<span class="sc-pill is-violet">奇异装备</span>
									${(it.tags || []).some(t => t.id === "tg_ai") ? `<span class="sc-pill is-cyan">AI</span>` : ""}
								</div>
								<small>${scEsc(it.name)}${it.pdf_page ? ` · 原书 P.${it.pdf_page}` : ""}</small>
							</div>
							<div class="sc-item-tools">
								<button type="button" class="sc-copy-mini" data-sc="copyItem" data-kind="${kind}" data-id="${scEsc(it.id)}">复制</button>
							</div>
						</div>
						<div class="sc-stat-chips">${chips.join("")}${tagHtml}</div>
						${it.on_attack ? `<div class="sc-rule-body"><b>攻击时：</b>${scRichHtml(it.on_attack)}</div>` : ""}
						${it.on_hit ? `<div class="sc-rule-body"><b>命中时：</b>${scRichHtml(it.on_hit)}</div>` : ""}
						${it.on_crit ? `<div class="sc-rule-body"><b>会心一击时：</b>${scRichHtml(it.on_crit)}</div>` : ""}
						${it.effect ? `<div class="sc-rule-body">${scRichHtml(it.effect)}</div>` : ""}
						${scActionsHtml(it.actions, "", book)}
						${scDeployablesHtml(it.deployables, book)}
						${it.description ? `<div class="sc-item-lore">${scLoreHtml(it.description)}</div>` : ""}
					</article>`;
				}).join("")}
			</div>
		</section>`;
	}).join("");
}

function scRenderPilotGearSection(book) {
	const allGear = book.pilot_gear || [];
	const allDowntime = book.downtime_actions || [];
	const weaponCnt = allGear.filter(g => g.type === "Weapon").length;
	const gearCnt = allGear.filter(g => !g.pet && g.type !== "Weapon").length;
	const petCnt = allGear.filter(g => g.pet).length;
	const dtCnt = allDowntime.length;
	const totalAll = allGear.length + dtCnt;
	const filteredGear = allGear.filter(scGearMatches);
	const filteredDt = allDowntime.filter(scDowntimeMatches);
	const shownCnt = filteredGear.length + filteredDt.length;

	const tagsBanner = (book.tags || []).map(t => `
		<div class="sc-tag-banner">
			<b>自定义规则标签：${scEsc(t.name)}${t.en ? `（${scEsc(t.en)}）` : ""}</b>
			<p>${scEsc(t.description)}</p>
		</div>
	`).join("");

	const filterBar = `
	<div class="sc-filter-bar">
		<div class="sc-filter-group">
			<button type="button" class="sc-chip-btn ${scState.gearKind === "all" ? "on" : ""}" data-sc="gearKind" data-val="all">全部 ${totalAll}</button>
			${weaponCnt ? `<button type="button" class="sc-chip-btn ${scState.gearKind === "weapon" ? "on" : ""}" data-sc="gearKind" data-val="weapon">驾驶员武器 ${weaponCnt}</button>` : ""}
			${gearCnt ? `<button type="button" class="sc-chip-btn ${scState.gearKind === "gear" ? "on" : ""}" data-sc="gearKind" data-val="gear">驾驶员装备 ${gearCnt}</button>` : ""}
			${petCnt ? `<button type="button" class="sc-chip-btn ${scState.gearKind === "pet" ? "on" : ""}" data-sc="gearKind" data-val="pet">星际宠物 ${petCnt}</button>` : ""}
			${dtCnt ? `<button type="button" class="sc-chip-btn ${scState.gearKind === "downtime" ? "on" : ""}" data-sc="gearKind" data-val="downtime">休整动作 ${dtCnt}</button>` : ""}
		</div>
		<span class="muted">显示 ${shownCnt} / ${totalAll} 项</span>
	</div>`;

	if (!shownCnt) {
		return tagsBanner + filterBar + `<div class="sc-empty"><b>没有匹配的驾驶员装备、宠物或休整动作</b><p>试试清空搜索词或切换分类。</p></div>`;
	}

	const wpnRows = filteredGear.filter(g => g.type === "Weapon");
	const stdRows = filteredGear.filter(g => !g.pet && g.type !== "Weapon");
	const petRows = filteredGear.filter(g => g.pet);

	const cardHtml = g => {
		const isWpn = g.type === "Weapon";
		const accent = g.pet ? "#57c7a5" : isWpn ? "#e8b85b" : "#6ec1e4";
		const pillHtml = g.pet
			? `<span class="sc-pill is-teal">✦ 星际宠物 · PET</span>`
			: isWpn
				? `<span class="sc-pill is-gold">驾驶员武器</span>`
				: `<span class="sc-pill is-cyan">驾驶员装备</span>`;
		const chips = [
			isWpn && g.range?.length ? `<span class="sc-chip is-rng">${scEsc(scRangeText(g.range))}</span>` : "",
			isWpn && g.damage?.length ? `<span class="sc-chip is-dmg">${scEsc(scDmgText(g.damage))}</span>` : "",
			scTagsHtml(g.tags, book),
		].filter(Boolean).join("");
		return `
		<article class="sc-item-card ${g.pet ? "is-pet" : ""}" style="--card-accent:${accent}">
			<div class="sc-item-head">
				<div class="sc-item-title">
					<div class="sc-item-title-line">
						<strong>${scEsc(g.zh_name)}</strong>
						${pillHtml}
					</div>
					<small>${scEsc(g.name)}${g.pdf_page ? ` · 原书 P.${g.pdf_page}` : ""}</small>
				</div>
				<div class="sc-item-tools">
					<button type="button" class="sc-copy-mini" data-sc="copyItem" data-kind="gear" data-id="${scEsc(g.id)}">复制</button>
				</div>
			</div>
			${chips ? `<div class="sc-stat-chips">${chips}</div>` : ""}
			${g.effect ? `<div class="sc-rule-body">${scRichHtml(g.effect)}</div><div class="sc-item-lore">${scLoreHtml(g.description)}</div>` : `<div class="sc-rule-body">${scLoreHtml(g.description)}</div>`}
		</article>`;
	};

	const downtimeHtml = filteredDt.length ? `
		<section class="sc-section-group">
			<div class="sc-group-banner" style="--maker:#e8b85b">
				<strong>休整动作（Downtime Actions）</strong>
				<span>${filteredDt.length} 项 · 可在休整阶段选用</span>
			</div>
			<div class="sc-talents-list">
				${filteredDt.map(d => `
					<article class="sc-item-card sc-downtime-card" style="--card-accent:#e8b85b">
						<div class="sc-item-head sc-downtime-head">
							<div class="sc-item-title">
								<div class="sc-item-title-line">
									<strong>${scEsc(d.zh_name)}</strong>
									<span class="sc-pill is-gold">休整动作 · DOWNTIME</span>
								</div>
								<small>${scEsc(d.name)}${d.pdf_page ? ` · 原书 P.${d.pdf_page}` : ""}</small>
							</div>
							<div class="sc-item-tools">
								<button type="button" class="sc-copy-mini" data-sc="copyItem" data-kind="downtime" data-id="${scEsc(d.id)}">复制</button>
							</div>
						</div>
						<div class="sc-rule-body">${scRichHtml(d.html)}</div>
					</article>
				`).join("")}
			</div>
		</section>` : "";

	return tagsBanner + filterBar +
		downtimeHtml +
		(wpnRows.length ? `<section class="sc-section-group"><div class="sc-group-banner" style="--maker:#e8b85b"><strong>驾驶员武器（Pilot Weapons）</strong><span>${wpnRows.length} 件</span></div><div class="sc-cards-grid">${wpnRows.map(cardHtml).join("")}</div></section>` : "") +
		(stdRows.length ? `<section class="sc-section-group"><div class="sc-group-banner" style="--maker:#6ec1e4"><strong>驾驶员装备（Pilot Gear）</strong><span>${stdRows.length} 件</span></div><div class="sc-cards-grid">${stdRows.map(cardHtml).join("")}</div></section>` : "") +
		(petRows.length ? `<section class="sc-section-group"><div class="sc-group-banner" style="--maker:#57c7a5"><strong>星际宠物（Pets）</strong><span>${petRows.length} 种 · 无战斗属性，同一时间至多随行 1 只</span></div><div class="sc-cards-grid">${petRows.map(cardHtml).join("")}</div></section>` : "");
}

function scRenderLightbox(book) {
	if (!scState.lightboxFrameId || !book) return `<div id="scLightbox" class="sc-lightbox" hidden></div>`;
	const allFrames = book.frames || [];
	const idx = allFrames.findIndex(f => f.id === scState.lightboxFrameId);
	const f = allFrames[idx];
	if (!f) return `<div id="scLightbox" class="sc-lightbox" hidden></div>`;
	const prev = idx > 0 ? allFrames[idx - 1] : null;
	const next = idx < allFrames.length - 1 ? allFrames[idx + 1] : null;
	const mc = scMakerColor(f.source, book);
	return `
	<div id="scLightbox" class="sc-lightbox" role="dialog" aria-modal="true" aria-label="${scEsc(f.zh_name)}原画预览" data-sc="lightboxBg">
		<div class="sc-lb-box" style="--maker:${scEsc(mc)}">
			<div class="sc-lb-head">
				<div>
					<span class="sc-maker-badge" style="margin-right:8px">${scEsc(f.source)}</span>
					<b>${scEsc(f.zh_name)}</b><small>${scEsc(f.name)}${f.origin_faction ? ` · ${scEsc(f.origin_faction)}` : ""}</small>
				</div>
				<button type="button" class="sc-btn" data-sc="closeLightbox" aria-label="关闭大图">✕ 关闭</button>
			</div>
			<div class="sc-lb-img-wrap">
				<img src="${scEsc(f.image)}" alt="${scEsc(f.zh_name)} (${scEsc(f.name)})">
			</div>
			<div class="sc-lb-foot">
				<span>${scEsc(f.license_note || "")}${f.pdf_page ? ` · 原书第 ${f.pdf_page} 页` : ""}（${idx + 1} / ${allFrames.length}）</span>
				<div class="row" style="margin:0;gap:6px">
					<button type="button" class="sc-btn" data-sc="openLightbox" data-id="${scEsc(prev?.id || "")}" ${prev ? "" : "disabled"}>← 上一台</button>
					<button type="button" class="sc-btn" data-sc="openLightbox" data-id="${scEsc(next?.id || "")}" ${next ? "" : "disabled"}>下一台 →</button>
				</div>
			</div>
		</div>
	</div>`;
}

// ---------- 主入口：渲染扩展展示库页签 ----------
function renderShowcase() {
	const data = scData();
	const books = data.books || [];
	if (!books.length) {
		return `<section class="sc-root"><div class="sc-empty"><b>扩展展示库暂未收录内容</b><p>可在 source/showcase/ 下添加书目数据后重新构建。</p></div></section>`;
	}
	const book = scCurrentBook();
	const sections = scBookSections(book);
	if (!sections.some(s => s.id === scState.section)) scState.section = sections[0]?.id || "frames";

	// 汇总全库统计（支持多册扩展）
	const totFrames = books.reduce((n, b) => n + (b.counts?.frames || b.frames?.length || 0), 0);
	const totCbs = books.reduce((n, b) => n + (b.counts?.core_bonuses || b.core_bonuses?.length || 0), 0);
	const totTalents = books.reduce((n, b) => n + (b.counts?.talents || b.talents?.length || 0), 0);
	const totExos = books.reduce((n, b) => n + (b.counts?.exotics || 0), 0);
	const totGear = books.reduce((n, b) => n + (b.counts?.pilot_gear || b.pilot_gear?.length || 0), 0);

	// 当存在关键词搜索时，计算各分类实时命中数
	const words = scSearchWords();
	const hitCounts = {
		frames: (book.frames || []).filter(f => scFrameMatchesQuery(f, words, book)).length,
		core_bonuses: (book.core_bonuses || []).filter(c => scCbMatchesQuery(c, words)).length,
		talents: (book.talents || []).filter(t => scTalentMatchesQuery(t, words)).length,
		exotics: scAllBookExotics(book).filter(e => scExoMatchesQuery(e, book, words)).length,
		pilot_gear: (book.pilot_gear || []).filter(g => scGearMatchesQuery(g, words)).length + (book.downtime_actions || []).filter(d => scDowntimeMatchesQuery(d, words)).length,
	};

	const heroHtml = `
	<header class="sc-hero">
		<div class="sc-hero-top">
			<div>
				<p class="sc-eyebrow">COMP/CON ARCHIVE · EXPANSION SHOWCASE</p>
				<div class="sc-hero-title-row">
					<h1>✦ 扩展展示库</h1>
					<span class="sc-readonly-pill">仅作展示与团内分享 · 不纳入正式车卡</span>
				</div>
				<p class="sc-hero-sub">收录 GM 暂不并入正式车卡选项、但希望分享给玩家完整阅读与参考的第三方机甲扩展与奇异设定。完整保留官方立绘、全套基础数值、特性、核心系统、I–III 级牌照装备、天赋与原文风味文本，支持一键复制条文分享。</p>
			</div>
			<div class="sc-hero-kpis">
				<div class="sc-kpi"><b>${books.length}</b><span>收录册数</span></div>
				<div class="sc-kpi"><b>${totFrames}</b><span>展示机甲</span></div>
				<div class="sc-kpi"><b>${totCbs}</b><span>核心奖励</span></div>
				${totTalents ? `<div class="sc-kpi"><b>${totTalents}</b><span>驾驶员天赋</span></div>` : ""}
				<div class="sc-kpi"><b>${totExos}</b><span>奇异装备</span></div>
				<div class="sc-kpi"><b>${totGear}</b><span>装备与宠物</span></div>
			</div>
		</div>
	</header>`;

	const shelfHtml = `
	<section class="sc-shelf" aria-label="扩展展示库书架">
		${books.map(b => {
			const active = b.id === book.id;
			const c = b.counts || {};
			return `
			<div class="sc-book-card ${active ? "is-active" : ""} ${books.length > 1 ? "is-clickable" : ""}" style="--book-accent:${scEsc(b.accent || "#6ec1e4")}" ${books.length > 1 ? `data-sc="selectBook" data-id="${scEsc(b.id)}" role="button" tabindex="0"` : ""}>
				${b.cover_image ? `<div class="sc-book-thumb"><img src="${scEsc(b.cover_image)}" alt="${scEsc(b.name)}"></div>` : ""}
				<div class="sc-book-body">
					<div class="sc-book-head">
						<div class="sc-book-title">
							<strong>《${scEsc(b.name)}》</strong>
							<small>${scEsc(b.en || "")}</small>
						</div>
						<span class="sc-book-meta">作者：${scEsc(b.author || "—")} · v${scEsc(b.version || "1.0")}</span>
					</div>
					<p class="sc-book-summary">${scEsc(b.summary || b.subtitle || "")}</p>
					<div class="sc-book-pills">
						${c.frames ? `<span class="sc-pill is-cyan">${c.frames} 台机甲（含原画）</span>` : ""}
						${(!c.core_bonuses && !c.talents && !c.exotics && !c.pilot_gear && c.license_gear) ? `<span class="sc-pill is-teal">${c.license_gear} 项独立牌照装备</span>` : ""}
						${c.extra_rules ? `<span class="sc-pill is-warn">${c.extra_rules} 项附加规则</span>` : ""}
						${c.core_bonuses ? `<span class="sc-pill is-gold">${c.core_bonuses} 项核心奖励</span>` : ""}
						${c.talents ? `<span class="sc-pill is-gold">${c.talents} 项天赋</span>` : ""}
						${c.exotics ? `<span class="sc-pill is-violet">${c.exotics} 项奇异装备</span>` : ""}
						${c.pilot_gear ? `<span class="sc-pill is-teal">${c.pilot_gear} 项装备${c.pets ? `（含 ${c.pets} 宠物）` : ""}${c.downtime_actions ? ` + ${c.downtime_actions} 休整` : ""}</span>` : ""}
					</div>
				</div>
			</div>`;
		}).join("")}
	</section>`;

	const mfrBannerHtml = (book.manufacturers || []).map(m => `
		<div class="sc-mfr-intro-card" style="--maker:${scEsc(m.color || "#6ec1e4")}">
			<div class="sc-mfr-intro-head">
				<span class="sc-maker-badge">${scEsc(m.id)}</span>
				<b>${scEsc(m.name)}</b>
				${m.en ? `<small>${scEsc(m.en)}</small>` : ""}
			</div>
			${m.quote ? `<blockquote class="sc-mfr-quote">${scEsc(m.quote)}</blockquote>` : ""}
		</div>
	`).join("");

	const epigraphHtml = book.epigraph ? `
		<blockquote class="sc-epigraph" style="--book-accent:${scEsc(book.accent || "#6ec1e4")}">
			${(book.epigraph.lines || []).map(l => `<p>${scEsc(l)}</p>`).join("")}
			${book.epigraph.attribution ? `<footer>${scEsc(book.epigraph.attribution)}</footer>` : ""}
		</blockquote>` : "";

	const creditsHtml = book.credits ? `
		<div class="sc-credits-box">
			<div class="sc-credits-title">制作人员与版权声明 · CREDITS</div>
			${(book.credits.rows || []).length ? `<div class="sc-credits-grid">${book.credits.rows.map(r => `
				<div class="sc-credits-row"><b>${scEsc(r.label)}</b><span>${scEsc(r.value)}</span></div>
			`).join("")}</div>` : ""}
			${book.credits.acknowledgements ? `<p class="sc-credits-ack"><b>特别鸣谢：</b>${scEsc(book.credits.acknowledgements)}</p>` : ""}
			${book.credits.legal ? `<p class="sc-credits-legal">${scEsc(book.credits.legal)}</p>` : ""}
		</div>` : "";

	const introSummarySuffix = (book.factions || []).length
		? `（${book.factions.length} 个工场/派系，点击可直接筛选对应机甲）`
		: `（含${[book.epigraph ? "卷首语" : "", "导言与设计意图", book.credits ? "制作人员" : ""].filter(Boolean).join("、")}）`;

	const introHtml = (book.intro_paragraphs?.length || book.factions?.length || book.manufacturers?.length || book.epigraph || book.credits) ? `
	<details class="sc-book-intro" data-sc-intro="1" ${scState.introOpen ? "open" : ""}>
		<summary>
			<span>◈ 《${scEsc(book.name)}》收录说明与世界观背景${introSummarySuffix}</span>
			<span class="muted">${scState.introOpen ? "收起" : "展开阅读"}</span>
		</summary>
		<div class="sc-intro-body">
			${epigraphHtml}
			${mfrBannerHtml}
			${(book.intro_paragraphs || []).map(p => `<p>${scEsc(p)}</p>`).join("")}
			${(book.factions || []).length ? `<div class="sc-factions-grid">${book.factions.map(fc => `
				<button type="button" class="sc-faction-chip" data-sc="jumpFaction" data-val="${scEsc(fc.id)}">
					<div><b>${scEsc(fc.name)}</b><small>${scEsc(fc.en || "")}</small></div>
					<span>${scEsc(fc.note)}</span>
				</button>
			`).join("")}</div>` : ""}
			${creditsHtml}
		</div>
	</details>` : "";

	const navBarHtml = `
	<div class="sc-nav-bar">
		<div class="sc-sec-tabs" role="tablist" aria-label="本册内容分类">
			${sections.map(sec => {
				const on = sec.id === scState.section;
				const hit = hitCounts[sec.id];
				const badgeText = words.length ? `${hit}/${sec.total}` : `${sec.total}`;
				return `<button type="button" role="tab" aria-selected="${on}" class="sc-sec-tab ${on ? "on" : ""}" data-sc="section" data-val="${sec.id}">
					<span>${scEsc(sec.label)}</span>
					<span class="sc-sec-cnt ${words.length && hit > 0 ? "has-hit" : ""}">${badgeText}</span>
				</button>`;
			}).join("")}
		</div>
		<div class="sc-search-wrap">
			<input type="search" id="scSearchInput" data-sc-search="1" value="${scEsc(scState.q)}" placeholder="搜索本册机甲、牌照装备、天赋、奇异装备、宠物或设定…" aria-label="搜索扩展展示库">
			<button type="button" class="sc-btn" data-sc="clearSearch" aria-label="清空搜索"${scState.q ? "" : " hidden"}>✕</button>
		</div>
	</div>`;

	const bodyHtml = scRenderCurrentSectionBody(book);

	return `<section class="sc-root" id="showcaseRoot" aria-label="扩展展示库">${heroHtml}${shelfHtml}${introHtml}${navBarHtml}<div id="scBody">${bodyHtml}</div>${scRenderLightbox(book)}</section>`;
}

function scRenderCurrentSectionBody(book) {
	if (scState.section === "frames") return scRenderFramesSection(book);
	if (scState.section === "core_bonuses") return scRenderCoreBonusesSection(book);
	if (scState.section === "talents") return scRenderTalentsSection(book);
	if (scState.section === "exotics") return scRenderExoticsSection(book);
	if (scState.section === "pilot_gear") return scRenderPilotGearSection(book);
	return "";
}

function scUpdateSearchResults() {
	if (typeof tab !== "undefined" && tab !== "showcase") return;
	const root = document.getElementById("showcaseRoot");
	const bodyEl = document.getElementById("scBody");
	const book = scCurrentBook();
	if (!root || !bodyEl || !book) return scRerender({ keepSearchFocus: true });
	const words = scSearchWords();
	const allExos = scAllBookExotics(book);
	const hitCounts = {
		frames: (book.frames || []).filter(f => scFrameMatchesQuery(f, words, book)).length,
		core_bonuses: (book.core_bonuses || []).filter(c => scCbMatchesQuery(c, words)).length,
		talents: (book.talents || []).filter(t => scTalentMatchesQuery(t, words)).length,
		exotics: allExos.filter(e => scExoMatchesQuery(e, book, words)).length,
		pilot_gear: (book.pilot_gear || []).filter(g => scGearMatchesQuery(g, words)).length + (book.downtime_actions || []).filter(d => scDowntimeMatchesQuery(d, words)).length,
	};
	const totals = {
		frames: (book.frames || []).length,
		core_bonuses: (book.core_bonuses || []).length,
		talents: (book.talents || []).length,
		exotics: allExos.length,
		pilot_gear: (book.pilot_gear || []).length + (book.downtime_actions || []).length,
	};
	root.querySelectorAll('.sc-sec-tab[data-sc="section"]').forEach(btn => {
		const id = btn.dataset.val;
		const badge = btn.querySelector(".sc-sec-cnt");
		if (!badge || !(id in hitCounts)) return;
		badge.textContent = words.length ? `${hitCounts[id]}/${totals[id]}` : `${totals[id]}`;
		badge.classList.toggle("has-hit", words.length > 0 && hitCounts[id] > 0);
	});
	const clearBtn = root.querySelector('.sc-search-wrap [data-sc="clearSearch"]');
	if (clearBtn) clearBtn.hidden = !scState.q;
	bodyEl.innerHTML = scRenderCurrentSectionBody(book);
	if (typeof highlightTerms === "function") highlightTerms(bodyEl);
}

// ---------- 局部刷新（保持搜索框焦点与滚动稳定） ----------
function scRerender(opts = {}) {
	if (typeof tab !== "undefined" && tab !== "showcase") return;
	const app = document.getElementById("app");
	if (!app) return;
	const keepFocus = opts.keepSearchFocus && document.activeElement?.id === "scSearchInput";
	const selStart = keepFocus ? document.activeElement.selectionStart : null;
	app.innerHTML = renderShowcase();
	const bodyEl = document.getElementById("scBody");
	if (typeof highlightTerms === "function") highlightTerms(bodyEl || app);
	if (keepFocus) {
		const inp = document.getElementById("scSearchInput");
		if (inp) {
			inp.focus({ preventScroll: true });
			if (selStart != null && typeof inp.setSelectionRange === "function") inp.setSelectionRange(selStart, selStart);
		}
	}
	if (opts.scrollDossier) {
		const d = document.querySelector("[data-sc-dossier]");
		if (d && typeof d.scrollIntoView === "function") d.scrollIntoView({ behavior: "smooth", block: "start" });
	}
}

function scCopyText(text, label) {
	const okMsg = `已复制「${label}」完整规则与背景文本到剪贴板，可直接发给玩家。`;
	const flash = (msg, kind) => {
		if (typeof notify === "function") notify(scEsc(msg), kind);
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
	let scComposing = false;
	document.addEventListener("compositionstart", e => {
		if (e.target?.dataset?.scSearch) scComposing = true;
	});
	document.addEventListener("compositionend", e => {
		if (e.target?.dataset?.scSearch) {
			scComposing = false;
			scState.q = e.target.value;
			scUpdateSearchResults();
		}
	});
	document.addEventListener("input", e => {
		if (e.target?.dataset?.scSearch) {
			if (scComposing || e.isComposing) return;
			scState.q = e.target.value;
			scUpdateSearchResults();
		}
	});
	document.addEventListener("change", e => {
		const k = e.target?.dataset?.scSel;
		if (!k) return;
		scState[k] = e.target.value;
		scRerender();
	});
	document.addEventListener("toggle", e => {
		if (e.target?.dataset?.scIntro) {
			scState.introOpen = !!e.target.open;
		}
	}, true);
	document.addEventListener("click", e => {
		const el = e.target?.closest?.("[data-sc]");
		if (!el) return;
		const act = el.dataset.sc;
		const book = scCurrentBook();
		if (!book) return;
		switch (act) {
			case "selectBook":
				scState.bookId = el.dataset.id;
				scState.section = "frames";
				scState.selectedFrameId = "";
				scState.licRank = 0;
				scState.maker = ""; scState.role = ""; scState.faction = "";
				scState.cbMaker = ""; scState.exoKind = "all"; scState.exoTag = ""; scState.gearKind = "all";
				scState.lightboxFrameId = ""; scState.introOpen = false;
				scRerender();
				break;
			case "section":
				scState.section = el.dataset.val;
				scRerender();
				break;
			case "clearSearch":
				scState.q = "";
				scRerender();
				break;
			case "maker":
				scState.maker = el.dataset.val;
				scRerender();
				break;
			case "frameView":
				scState.frameView = el.dataset.val;
				scRerender();
				break;
			case "selectFrame":
				if (el.dataset.id) {
					scState.selectedFrameId = el.dataset.id;
					scState.licRank = 0;
					scRerender({ scrollDossier: window.innerWidth <= 960 });
				}
				break;
			case "openFrameDossier":
				if (el.dataset.id) {
					scState.selectedFrameId = el.dataset.id;
					scState.licRank = 0;
					scState.frameView = "split";
					scRerender({ scrollDossier: true });
				}
				break;
			case "licRank":
				scState.licRank = Number(el.dataset.val) || 0;
				scRerender();
				break;
			case "jumpLicense": {
				const sec = document.getElementById("scLicenseSection");
				if (sec && typeof sec.scrollIntoView === "function") sec.scrollIntoView({ behavior: "smooth", block: "start" });
				break;
			}
			case "copyLicItem": {
				const f = (book.frames || []).find(x => x.id === el.dataset.frame);
				const lic = scFrameLicenseData(f, book);
				const allLic = lic ? [...lic.ranks[1], ...lic.ranks[2], ...lic.ranks[3]] : [];
				const found = allLic.find(x => x.it.id === el.dataset.id);
				if (found) {
					const it = found.it;
					const nm = scItemZhName(it);
					const copyObj = {
						...it,
						zh_name: nm,
						effect: it.effect || (typeof Z === "object" && Z?.gms?.[it.name]?.html) || "",
						description: scItemLoreText(it),
					};
					const hdr = `【${f.zh_name} · ${lic.inherited ? `沿用「${lic.baseNameZh}」` : ""}牌照 ${["", "I", "II", "III"][found.rank]} 级】`;
					scCopyText(hdr + "\n" + scItemPlainText(found.kind, copyObj, book, { isLicense: true }), nm);
				}
				break;
			}
			case "jumpFaction":
				scState.section = "frames";
				scState.faction = el.dataset.val || "";
				scState.maker = "";
				scState.role = "";
				scRerender();
				break;
			case "cbMaker":
				scState.cbMaker = el.dataset.val;
				scRerender();
				break;
			case "exoKind":
				scState.exoKind = el.dataset.val;
				scRerender();
				break;
			case "exoTag":
				scState.exoTag = el.dataset.val;
				scRerender();
				break;
			case "gearKind":
				scState.gearKind = el.dataset.val;
				scRerender();
				break;
			case "resetFilters":
				scState.q = ""; scState.maker = ""; scState.role = ""; scState.faction = "";
				scRerender();
				break;
			case "openLightbox":
				if (el.dataset.id) {
					scState.lightboxFrameId = el.dataset.id;
					scRerender();
				}
				break;
			case "closeLightbox":
				scState.lightboxFrameId = "";
				scRerender();
				break;
			case "lightboxBg":
				if (e.target === el) {
					scState.lightboxFrameId = "";
					scRerender();
				}
				break;
			case "copyFrame": {
				const f = (book.frames || []).find(x => x.id === el.dataset.id);
				if (f) scCopyText(scFramePlainText(f, book), `${f.source} ${f.zh_name}`);
				break;
			}
			case "copyItem": {
				const kind = el.dataset.kind, id = el.dataset.id;
				let it = null;
				if (kind === "cb") it = (book.core_bonuses || []).find(x => x.id === id);
				else if (kind === "talent") it = (book.talents || []).find(x => x.id === id);
				else if (kind === "downtime") it = (book.downtime_actions || []).find(x => x.id === id);
				else if (kind === "gear") it = (book.pilot_gear || []).find(x => x.id === id);
				else if (kind === "weapon") it = (book.exotics?.weapons || []).find(x => x.id === id);
				else if (kind === "system") it = (book.exotics?.systems || []).find(x => x.id === id);
				else if (kind === "mod") it = (book.exotics?.mods || []).find(x => x.id === id);
				if (it) scCopyText(scItemPlainText(kind, it, book), it.zh_name || it.name);
				break;
			}
		}
	});
	document.addEventListener("keydown", e => {
		if ((e.key === "Enter" || e.key === " ") && e.target?.matches?.('[role="button"][data-sc]')) {
			e.preventDefault();
			e.target.click();
			return;
		}
		if (!scState.lightboxFrameId) return;
		if (e.key === "Escape") {
			scState.lightboxFrameId = "";
			scRerender();
		} else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
			const book = scCurrentBook();
			const list = book?.frames || [];
			const idx = list.findIndex(f => f.id === scState.lightboxFrameId);
			if (idx < 0) return;
			const nextIdx = e.key === "ArrowLeft" ? idx - 1 : idx + 1;
			if (nextIdx >= 0 && nextIdx < list.length) {
				scState.lightboxFrameId = list[nextIdx].id;
				scRerender();
			}
		}
	});
}

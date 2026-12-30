"use strict";
// Foundry VTT 模组（lancer-cn）共用元数据、实体目录与源码结构扫描器。
// 供 tools/fvtt-locate.js（快速定位）与 tools/lint-fvtt.js（静态检查）共用。

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const SRC_MJS = path.join(ROOT, "source", "fvtt", "module", "scripts", "lancer-cn.mjs");
const TEST_MJS = path.join(ROOT, "tools", "test-fvtt-module.js");
const SYMBOL_MAP_PATH = path.join(ROOT, "source", "fvtt", "module", "symbol-map.json");

const readJsonSafe = p => {
	if (!fs.existsSync(p)) return null;
	try { return JSON.parse(fs.readFileSync(p, "utf8")); } catch { return null; }
};

const asArr = v => (Array.isArray(v) ? v : v && typeof v === "object" ? [v] : []);

// 生命周期阶段顺序（用于输出分组）
const PHASE_ORDER = [
	"配置与别名",
	"射程与选目标",
	"守望与反应",
	"核心协议(CP)",
	"攻击门禁与掷骰流程",
	"攻击后结算与非攻卡",
	"伤害计算与结算预览",
	"聊天卡按钮(Rider)生成",
	"豁免检定与对抗",
	"聊天卡按钮点击分发",
	"状态与回合/场景周期",
	"基础动作与受限",
	"机甲表战术栏UI",
	"战术栏按钮点击分发",
	"Socket跨权限同步",
	"辅助函数",
	"测试导出",
];

function classifyPhase(lineNum, fnName, lineText, totalLines, constByName = null) {
	if (lineNum >= totalLines - 160 && /\bLancerCN\b|^\t[a-zA-Z_$]/.test(lineText)) return "测试导出";
	if (!fnName) {
		const inConst = name => {
			const c = constByName?.get?.(name);
			return Boolean(c && lineNum >= c.start && lineNum <= c.end);
		};
		if (inConst("ALLOWED_SOCKET_COMBAT_STATE_KEYS") || inConst("ALLOWED_SOCKET_MSG_FLAGS") || /ALLOWED_SOCKET_/.test(lineText)) return "Socket跨权限同步";
		if (inConst("CP_PROFILES") || /CP_PROFILES/.test(lineText)) return "核心协议(CP)";
		if (inConst("BASIC_ACTIONS") || /BASIC_ACTIONS/.test(lineText)) return "基础动作与受限";
		return "配置与别名";
	}
	if (/^(?:patchWeaponRangeTemplate|attackReach|openTargetPicker|buildTargetPanel|refreshTargetPanel|hoverSensor|computeSensor)/i.test(fnName)) return "射程与选目标";
	if (/^(?:onOverwatch|onPreUpdateTokenOverwatch|consumeReaction|findDefenderReactionActor|weaponCanOverwatch|reactionBudget|canReact)/i.test(fnName)) return "守望与反应";
	if (/^(?:executeCoreAction|renderCoreControlHTML|activateCore|deactivateCore|endCorePower|getCoreState|setCoreState|isCoreActiveOn|cpAttack|cpStat|syncWhiteWitch|syncSherman|syncBarbarossa|syncLycan|syncManticore|onCorePower)/i.test(fnName)) return "核心协议(CP)";
	if (/^(?:patchLancerFlows|injectDamageFlowBonuses|onTalentItemChanged|itemBenefitsFromTalents|itemBenefitsFromCoreBonuses|weaponUsesModBonuses|computeAttackAccuracy|collectAccuracyMods)/i.test(fnName)) return "攻击门禁与掷骰流程";
	if (/^(?:onCreateChatMessage|handleNonAttackTalentOrSystemCard|autoApplyCardStatuses)/i.test(fnName)) return "攻击后结算与非攻卡";
	if (/^(?:previewDamageCalc|patchTrueblackDamageCalc|decorateDamageCard|applyDamageCompat|sumAppliedDamage|actorHasHeatResistance|absorbHeatBySmokestack)/i.test(fnName)) return "伤害计算与结算预览";
	if (/^(?:collectWeaponAttackRiders|analyzeCard|parseCardSaves|parseCardStatuses|parseNonAttackDamage)/i.test(fnName)) return "聊天卡按钮(Rider)生成";
	if (/^(?:executeCardSave|startGrappleContest|endGrapple|findActiveGrappleFor|startJockey|resolveContest)/i.test(fnName)) return "豁免检定与对抗";
	if (/^(?:executeCardRider|buildCardAutomationHTML|onRenderChatMessage|executeFieldAnalystReaction)/i.test(fnName)) return "聊天卡按钮点击分发";
	if (/^(?:onUpdateCombatTurnEnd|onDeleteCombat|onFullRepair|ensureCombatTurnState|onActorGainedStatus|handleOvershieldDepletion|getCombatState|setCombatState|patchCombatStateCompat)/i.test(fnName)) return "状态与回合/场景周期";
	if (/^(?:beginBasicAction|onPreCreateBasicCard|renderBasicActions|renderLimited|syncPrototypeWeapon)/i.test(fnName)) return "基础动作与受限";
	if (/^(?:renderTalentControlHTML|collectSheetItemActions|onRenderActorSheet|onRenderItemSheet|injectActionTab)/i.test(fnName)) return "机甲表战术栏UI";
	if (/^(?:executeTalentSheetAction)/i.test(fnName)) return "战术栏按钮点击分发";
	if (/^(?:handleModuleSocketMessage|updateMessageFlagCompat|applyOvershieldCompat|grantBoundOvershield)/i.test(fnName)) return "Socket跨权限同步";
	return "辅助函数";
}

// 从 lancer-cn.mjs 中解析顶层 function 与 const 范围（按 0 缩进 `^}` 精确闭合）
function parseTopLevelDecls(lines) {
	const fns = [];
	const consts = [];
	for (let i = 0; i < lines.length; i++) {
		const line = lines[i];
		const fm = line.match(/^(?:async\s+)?function\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*\(/);
		if (fm) {
			const start = i + 1;
			let end = start;
			if (!(/\{\s*.*\}\s*$/.test(line) && !line.trimEnd().endsWith("{"))) {
				for (let j = i + 1; j < lines.length; j++) {
					if (/^\}/.test(lines[j])) { end = j + 1; break; }
				}
			}
			fns.push({ name: fm[1], start, end });
			continue;
		}
		const cm = line.match(/^const\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*=/);
		if (cm) {
			const start = i + 1;
			let end = start;
			if (!/;\s*(?:\/\/.*)?$/.test(line)) {
				for (let j = i + 1; j < lines.length; j++) {
					if (/^[\}\]\)]+;/.test(lines[j])) { end = j + 1; break; }
				}
			}
			consts.push({ name: cm[1], start, end });
		}
	}
	return { fns, consts };
}

// 解析形如 fnName(arg1, { key1: ..., key2: ... }) 的第 2 个参数对象字面量的顶层键
function extractCallObjectTopKeys(code, fnNames) {
	const keys = new Map(); // key -> [{ line, fn }]
	const lineStarts = [0];
	for (let i = 0; i < code.length; i++) if (code[i] === "\n") lineStarts.push(i + 1);
	const lineOf = idx => {
		let lo = 0, hi = lineStarts.length - 1;
		while (lo < hi) {
			const mid = (lo + hi + 1) >> 1;
			if (lineStarts[mid] <= idx) lo = mid; else hi = mid - 1;
		}
		return lo + 1;
	};
	for (const fnName of fnNames) {
		const re = new RegExp(`\\b${fnName}\\s*\\(`, "g");
		let m;
		while ((m = re.exec(code))) {
			let i = m.index + m[0].length;
			let depth = 0, inStr = null, esc = false;
			while (i < code.length) {
				const c = code[i];
				if (inStr) {
					if (esc) esc = false; else if (c === "\\") esc = true; else if (c === inStr) inStr = null;
				} else if (c === "/" && code[i + 1] === "/") {
					while (i < code.length && code[i] !== "\n") i++;
					continue;
				} else if (c === "/" && code[i + 1] === "*") {
					i += 2; while (i < code.length && !(code[i] === "*" && code[i + 1] === "/")) i++; i += 2; continue;
				} else if (c === '"' || c === "'" || c === "`") inStr = c;
				else if (c === "(" || c === "[" || c === "{") depth++;
				else if (c === ")" || c === "]" || c === "}") { if (depth === 0) break; depth--; }
				else if (c === "," && depth === 0) { i++; break; }
				i++;
			}
			while (i < code.length && /\s/.test(code[i])) i++;
			if (code[i] !== "{") continue;
			const ln = lineOf(m.index);
			i++;
			let objDepth = 1, expectKey = true;
			inStr = null; esc = false;
			while (i < code.length && objDepth > 0) {
				const c = code[i];
				if (inStr) {
					if (esc) esc = false; else if (c === "\\") esc = true; else if (c === inStr) inStr = null;
					i++; continue;
				}
				if (c === "/" && code[i + 1] === "/") { while (i < code.length && code[i] !== "\n") i++; continue; }
				if (c === "/" && code[i + 1] === "*") { i += 2; while (i < code.length && !(code[i] === "*" && code[i + 1] === "/")) i++; i += 2; continue; }
				if (c === '"' || c === "'" || c === "`") { inStr = c; i++; continue; }
				if (objDepth === 1 && expectKey) {
					if (/\s/.test(c)) { i++; continue; }
					if (c === "}") { objDepth--; break; }
					if (c === "." && code.slice(i, i + 3) === "...") { expectKey = false; i += 3; continue; }
					const km = code.slice(i).match(/^([A-Za-z_$][A-Za-z0-9_$]*)\s*(?::|,|\})/);
					if (km) {
						const k = km[1];
						if (!keys.has(k)) keys.set(k, []);
						keys.get(k).push(ln);
						i += k.length;
						while (i < code.length && /\s/.test(code[i])) i++;
						if (code[i] === ":") { i++; expectKey = false; }
						else if (code[i] === ",") { i++; expectKey = true; }
						continue;
					}
					expectKey = false;
				}
				if (c === "{" || c === "[" || c === "(") objDepth++;
				else if (c === "}" || c === "]" || c === ")") objDepth--;
				else if (c === "," && objDepth === 1) expectKey = true;
				i++;
			}
		}
	}
	return keys;
}

// 逐行去除注释（保留行数一致，且不受正则字面量中引号的影响）
function stripCommentsPreserveLines(code) {
	const ls = code.split(/\r?\n/);
	const out = new Array(ls.length);
	for (let li = 0; li < ls.length; li++) {
		const line = ls[li];
		if (/^\s*\/\//.test(line)) { out[li] = ""; continue; }
		if (!line.includes("//") && !line.includes("/*")) { out[li] = line; continue; }
		let res = "";
		let i = 0, inStr = null, esc = false, inRe = false, inClass = false;
		while (i < line.length) {
			const c = line[i];
			if (inStr) {
				res += c;
				if (esc) esc = false;
				else if (c === "\\") esc = true;
				else if (c === inStr) inStr = null;
				i++; continue;
			}
			if (inRe) {
				res += c;
				if (esc) esc = false;
				else if (c === "\\") esc = true;
				else if (c === "[") inClass = true;
				else if (c === "]") inClass = false;
				else if (c === "/" && !inClass) inRe = false;
				i++; continue;
			}
			if (c === "/" && line[i + 1] === "/") break;
			if (c === "/" && line[i + 1] === "*") {
				const end = line.indexOf("*/", i + 2);
				if (end >= 0) { res += " ".repeat(end + 2 - i); i = end + 2; continue; }
				break;
			}
			if (c === '"' || c === "'" || c === "`") { inStr = c; res += c; i++; continue; }
			if (c === "/") {
				const prev = res.trimEnd();
				const lastCh = prev[prev.length - 1];
				if (!lastCh || "([{:;,=!?&|+-*%^~<>".includes(lastCh) || /\b(?:return|case|throw|in|of|typeof|void|delete|new)$/.test(prev)) {
					inRe = true; res += c; i++; continue;
				}
			}
			res += c; i++;
		}
		out[li] = res;
	}
	return out.join("\n");
}

// 提取源码中声明的 alias 表（如 TALENT_LID_ALIASES / SYSTEM_LID_ALIASES）
function parseAliasTable(src, constName) {
	const re = new RegExp(`const\\s+${constName}\\s*=\\s*\\{([\\s\\S]*?)\\n\\};`);
	const m = src.match(re);
	const groups = [];
	if (!m) return groups;
	for (const lm of m[1].matchAll(/^\s*([a-z0-9_]+)\s*:\s*\[([^\]]+)\]/gm)) {
		const items = [...lm[2].matchAll(/["']([^"']+)["']/g)].map(x => x[1]);
		if (items.length) groups.push([lm[1], ...items]);
	}
	return groups;
}

// 加载全库实体目录（车卡器核心 + 扩展 + 异域 + NPC + FVTT 官方/第三方 LCP + 合成 ID + 别名）
function loadCatalog(srcText = null) {
	const entries = new Map(); // id -> { id, kind, en, zh, pack, aliases: Set, parents: Set, children: Set, subNames: Set }
	const strVal = v => (typeof v === "string" ? v : (v && typeof v === "object" && typeof v.name === "string" ? v.name : ""));
	const addEntry = (id, kind, en, zh, pack) => {
		if (!id || typeof id !== "string") return;
		const enStr = strVal(en);
		const zhStr = strVal(zh);
		const cur = entries.get(id);
		if (!cur) {
			entries.set(id, { id, kind: kind || "", en: enStr, zh: zhStr, pack: pack || "", aliases: new Set([id]), parents: new Set(), children: new Set(), subNames: new Set() });
		} else {
			if (!cur.en && enStr) cur.en = enStr;
			if (!cur.zh && zhStr) cur.zh = zhStr;
			if (!cur.kind && kind) cur.kind = kind;
			if (!cur.pack && pack) cur.pack = pack;
		}
	};
	const addSubName = (id, name) => {
		const s = strVal(name).trim();
		if (!s || s.length < 2 || s.length > 40) return;
		const e = entries.get(id);
		if (e) e.subNames.add(s);
	};
	const linkParentChild = (parentId, childId) => {
		if (!parentId || !childId || parentId === childId) return;
		const p = entries.get(parentId), c = entries.get(childId);
		if (!p || !c) return;
		for (const pa of p.aliases) {
			const pe = entries.get(pa);
			if (pe) pe.children.add(childId);
		}
		for (const ca of c.aliases) {
			const ce = entries.get(ca);
			if (ce) ce.parents.add(parentId);
		}
	};
	const linkAlias = (a, b) => {
		if (!a || !b || a === b) return;
		if (!entries.has(a) && entries.has(b)) {
			const e = entries.get(b);
			addEntry(a, e.kind, e.en, e.zh, e.pack);
		} else if (entries.has(a) && !entries.has(b)) {
			const e = entries.get(a);
			addEntry(b, e.kind, e.en, e.zh, e.pack);
		}
		if (entries.has(a) && entries.has(b)) {
			const ea = entries.get(a), eb = entries.get(b);
			const union = new Set([...ea.aliases, ...eb.aliases]);
			const parentsUnion = new Set([...ea.parents, ...eb.parents]);
			const childrenUnion = new Set([...ea.children, ...eb.children]);
			const subUnion = new Set([...ea.subNames, ...eb.subNames]);
			for (const id of union) {
				const e = entries.get(id);
				if (e) {
					e.aliases = union;
					e.parents = parentsUnion;
					e.children = childrenUnion;
					e.subNames = subUnion;
					if (!e.zh) e.zh = ea.zh || eb.zh;
					if (!e.en) e.en = ea.en || eb.en;
					if (!e.kind) e.kind = ea.kind || eb.kind;
				}
			}
		}
	};

	// 1. 车卡器 LANCER_DATA + 所有 *-data.js + LANCER_EXOTICS + LANCER_NPC_DATA
	const ctx = vm.createContext({ window: {} });
	vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/js/data.js"), "utf8"), ctx);
	for (const f of fs.readdirSync(path.join(ROOT, "assets/js")).filter(x => x.endsWith("-data.js") && x !== "faq-data.js")) {
		try { vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/js", f), "utf8"), ctx); } catch { /* ignore */ }
	}
	const D = ctx.window.LANCER_DATA || {};
	const zhMaps = D.zh || {};
	// 规范化中英文查找键（兼容弯引号 ’ vs 直引号 '、大小写差异，如 Death’s Head ↔ Death's Head）
	const normZhKey = s => String(s || "").trim().replace(/[’‘`]/g, "'").replace(/[“”]/g, '"').toLowerCase();
	const buildZhIndex = obj => {
		const idx = new Map();
		if (!obj || typeof obj !== "object") return idx;
		for (const [k, v] of Object.entries(obj)) idx.set(normZhKey(k), v);
		return idx;
	};
	const zhIdx = {
		frames: buildZhIndex(zhMaps.frames),
		talents: buildZhIndex(zhMaps.talents),
		cb: buildZhIndex(zhMaps.cb),
		gear: buildZhIndex(zhMaps.gear),
		gms: buildZhIndex(zhMaps.gms),
		tags: buildZhIndex(zhMaps.tags),
		skills: buildZhIndex(zhMaps.skills),
		bg: buildZhIndex(zhMaps.bg),
		makers: buildZhIndex(zhMaps.makers),
	};
	const lookupZhObj = (mapList, it) => {
		for (const mp of mapList) {
			if (!mp) continue;
			const v = mp.get(normZhKey(it.id)) ?? mp.get(normZhKey(it.name));
			if (v !== undefined) return v;
		}
		return null;
	};
	const CJK_RE = /[\u4e00-\u9fff]/;
	const kindCols = [
		["frames", "frame", [zhIdx.frames]],
		["weapons", "weapon", [zhIdx.gms]],
		["systems", "system", [zhIdx.gms]],
		["mods", "mod", [zhIdx.gms]],
		["talents", "talent", [zhIdx.talents]],
		["core_bonuses", "core_bonus", [zhIdx.cb]],
		["pilot_gear", "pilot_gear", [zhIdx.gear]],
		["tags", "tag", [zhIdx.tags]],
		["skills", "skill", [zhIdx.skills]],
		["backgrounds", "background", [zhIdx.bg]],
		["statuses", "status", []],
		["professional_licenses", "professional_license", []],
		["manufacturers", "manufacturer", [zhIdx.makers]],
	];
	for (const [col, kind, zmaps] of kindCols) {
		for (const it of D[col] || []) {
			const zhObj = lookupZhObj(zmaps, it);
			const zhFromMap = strVal(zhObj);
			const zh = it.zh_name || zhFromMap || (CJK_RE.test(it.name || "") ? it.name : "");
			addEntry(it.id, kind, it.name || "", zh, it.pack || it.book_id || "core");
			// 索引子动作、天赋阶级名、核心系统名、骨架特性、部署物与效果子标题（如 水蛭地雷、跳扑、真黑神盾、木偶系统）
			for (const a of asArr(it.actions)) { addSubName(it.id, a?.name); addSubName(it.id, a?.zh_name); }
			for (const d of asArr(it.deployables)) { addSubName(it.id, d?.name); addSubName(it.id, d?.zh_name); }
			for (const rk of asArr(it.ranks)) { addSubName(it.id, rk?.name); addSubName(it.id, rk?.zh_name); }
			if (zhObj && typeof zhObj === "object" && Array.isArray(zhObj.ranks)) {
				for (const rk of zhObj.ranks) addSubName(it.id, rk?.name);
			}
			if (it.core_system) {
				addSubName(it.id, it.core_system.name);
				addSubName(it.id, it.core_system.active_name);
				addSubName(it.id, it.core_system.passive_name);
				for (const a of [...asArr(it.core_system.active_actions), ...asArr(it.core_system.passive_actions)]) {
					addSubName(it.id, a?.name);
				}
			}
			for (const tr of asArr(it.traits)) addSubName(it.id, tr?.name);
			if (typeof it.effect === "string" && it.effect.includes("<b>")) {
				// 捕获 <p><b>子选项名</b>（<i>...</i>） 或 <div class="blk"><b>子选项名</b>
				for (const bm of it.effect.matchAll(/(?:<p>|<div[^>]*>)\s*<b>([^<]{2,24})<\/b>\s*(?:[（(]|<)/g)) {
					addSubName(it.id, bm[1].replace(/[：:]$/, ""));
				}
			}
			// build-lcp.js L982：带 profiles 的改装另导出附带武器 mw_<slug>_data，并与原改装关联别名
			if (kind === "mod" && Array.isArray(it.profiles) && it.profiles.length) {
				const base = it.id.replace(/^wm_/, "");
				for (let i = 0; i < it.profiles.length; i++) {
					const synId = `mw_${base}${it.profiles.length > 1 ? `_${i + 1}` : ""}_data`;
					addEntry(synId, "weapon", `${it.name || base} (Attached Weapon)`, `${zh || it.name}（附带武器）`, it.pack || "professional");
					linkAlias(it.id, synId);
				}
			}
		}
	}
	const E = ctx.window.LANCER_EXOTICS || {};
	for (const [col, kind] of [["weapons", "weapon"], ["systems", "system"], ["mods", "mod"], ["pilot_gear", "pilot_gear"]]) {
		for (const it of E[col] || []) addEntry(it.id, kind, it.name || "", it.zh_name || "", "exotic:" + (it.pack || ""));
	}

	// 2. source/npc/*.json（含 core-npcs 顶层及 books-npcs / ext-npcs 的 books[] 嵌套结构、en_name 与父子特性关联）
	for (const f of ["core-npcs.json", "books-npcs.json", "ext-npcs.json"]) {
		const j = readJsonSafe(path.join(ROOT, "source/npc", f));
		if (!j) continue;
		const addNpcGroup = (arr, kind, packLabel) => {
			for (const o of arr || []) {
				if (!o?.id) continue;
				const oEn = o.en_name || o.en || (!CJK_RE.test(o.name || "") ? (o.name || "") : "");
				const oZh = o.zh_name || (CJK_RE.test(o.name || "") ? o.name : "");
				addEntry(o.id, kind, oEn, oZh, packLabel);
				let n = 0;
				for (const feat of [...(o.base || []), ...(o.optional || [])]) {
					if (!feat) continue;
					n++;
					const fid = feat.id || (
						o.id.replace(/^npc[ct]_cn_/, "npcf_cn_")
							.replace(/^npcc_x_/, "npcf_x_")
							.replace(/^npct_x_/, "npcf_x_t") + "_" + n
					);
					const fEn = feat.en_name || feat.en || (!CJK_RE.test(feat.name || "") ? (feat.name || "") : "");
					const fZh = feat.zh_name || (CJK_RE.test(feat.name || "") ? feat.name : "");
					addEntry(fid, "npc_feature", fEn, fZh, `${packLabel}:${o.id}`);
					linkParentChild(o.id, fid);
					addSubName(o.id, fZh || fEn);
				}
			}
		};
		if (Array.isArray(j)) {
			addNpcGroup(j, "npc", "npc:" + f);
		} else if (Array.isArray(j.books)) {
			for (const bk of j.books) {
				const pLabel = bk.pack || bk.book || ("npc:" + f);
				addNpcGroup(bk.classes, "npc_class", pLabel);
				addNpcGroup(bk.templates, "npc_template", pLabel);
			}
		} else {
			addNpcGroup(j.classes, "npc_class", "npc:" + f);
			addNpcGroup(j.templates, "npc_template", "npc:" + f);
			for (const ft of j.features || []) {
				if (!ft?.id) continue;
				const fEn = ft.en_name || ft.en || (!CJK_RE.test(ft.name || "") ? (ft.name || "") : "");
				const fZh = ft.zh_name || (CJK_RE.test(ft.name || "") ? ft.name : "");
				addEntry(ft.id, "npc_feature", fEn, fZh, "npc:" + f);
			}
		}
	}

	// 3. source/fvtt/{core,official,thirdparty}/**/*.json
	const pendingNpcLinks = [];
	const scanFvttDir = (dir, tag) => {
		if (!fs.existsSync(dir)) return;
		for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
			const full = path.join(dir, e.name);
			if (e.isDirectory()) scanFvttDir(full, tag + "/" + e.name);
			else if (e.name.endsWith(".json")) {
				const arr = readJsonSafe(full);
				if (!Array.isArray(arr)) continue;
				const kind = e.name.replace(/\.json$/, "").replace(/s$/, "");
				for (const it of arr) {
					if (!it?.id) continue;
					const itEn = it.en_name || (!CJK_RE.test(it.name || "") ? (it.name || "") : "");
					const itZh = it.zh_name || (CJK_RE.test(it.name || "") ? it.name : "");
					addEntry(it.id, kind, itEn, itZh, tag);
					if (Array.isArray(it.base_features) || Array.isArray(it.optional_features)) {
						pendingNpcLinks.push([it.id, [...(it.base_features || []), ...(it.optional_features || [])]]);
					}
				}
			}
		}
	};
	scanFvttDir(path.join(ROOT, "source/fvtt/core"), "fvtt-core");
	scanFvttDir(path.join(ROOT, "source/fvtt/official"), "fvtt-official");
	scanFvttDir(path.join(ROOT, "source/fvtt/thirdparty"), "fvtt-thirdparty");
	for (const [parentId, featIds] of pendingNpcLinks) {
		for (const fid of featIds) linkParentChild(parentId, fid);
	}

	// 4. zh-overrides* & zh-npc.json 补中文名与官方 NPC 特性 ID
	for (const zf of ["zh-overrides-core.json", "zh-overrides.json", "zh-overrides-thirdparty.json", "zh-npc.json"]) {
		const j = readJsonSafe(path.join(ROOT, "source/fvtt", zf));
		if (!j) continue;
		for (const [k, v] of Object.entries(j)) {
			if (k.startsWith("_") || !v || typeof v !== "object") continue;
			if (typeof v.name === "string") {
				if (entries.has(k)) { if (!entries.get(k).zh) entries.get(k).zh = v.name; }
				else if (/^npc[fct]_/.test(k)) addEntry(k, k.startsWith("npcf_") ? "npc_feature" : "npc_template", "", v.name, zf);
			}
			for (const [subId, subVal] of Object.entries(v)) {
				if (subVal && typeof subVal === "object" && typeof subVal.name === "string") {
					if (entries.has(subId) && !entries.get(subId).zh) entries.get(subId).zh = subVal.name;
				}
			}
		}
	}

	// 5. official-map.json / thirdparty-map.json 双向关联
	for (const mf of ["official-map.json", "thirdparty-map.json"]) {
		const map = readJsonSafe(path.join(ROOT, "source/fvtt", mf));
		if (!map) continue;
		for (const [srcId, dstId] of Object.entries(map)) linkAlias(srcId, dstId);
	}

	// 6. Foundry 内置通用标签 & 源码别名表（TALENT_LID_ALIASES / SYSTEM_LID_ALIASES）
	addEntry("tg_biological", "tag", "Biological", "生物", "fvtt-system");
	addEntry("npcf_cn_biological", "npc_feature", "Biological", "生物", "fvtt-system");
	const code = srcText ?? (fs.existsSync(SRC_MJS) ? fs.readFileSync(SRC_MJS, "utf8") : "");
	for (const tbl of ["TALENT_LID_ALIASES", "SYSTEM_LID_ALIASES"]) {
		for (const grp of parseAliasTable(code, tbl)) {
			for (let i = 1; i < grp.length; i++) linkAlias(grp[0], grp[i]);
		}
	}

	// 7. 自动关联父子装备关系（天赋 integrated/special_equipment、核心奖励 integrated、骨架内建武器/系统）
	for (const t of D.talents || []) {
		for (const rk of t.ranks || []) {
			for (const cid of [...asArr(rk.integrated), ...asArr(rk.special_equipment)]) {
				linkParentChild(t.id, cid);
			}
		}
	}
	for (const cb of D.core_bonuses || []) {
		for (const cid of asArr(cb.integrated)) linkParentChild(cb.id, cid);
	}
	for (const f of D.frames || []) {
		for (const cid of [...asArr(f.core_system?.integrated), ...asArr(f.traits).flatMap(tr => asArr(tr?.integrated))]) {
			linkParentChild(f.id, cid);
		}
	}

	const norm = s => String(s || "").toLowerCase().replace(/[\s/_\-·•「」『』“”"'()（）:：,，.。]+/g, "");

	function search(query) {
		const q = String(query || "").trim();
		if (!q) return [];
		const qLow = q.toLowerCase();
		const qNorm = norm(q);
		// 去重：同一别名组优先返回主条目（优先标准 ID，其次车卡器 ID）
		const scoreMap = new Map();
		for (const e of entries.values()) {
			let score = 0;
			if (e.id.toLowerCase() === qLow) score = 100;
			else if (e.zh && e.zh.toLowerCase() === qLow) score = 95;
			else if (e.en && e.en.toLowerCase() === qLow) score = 92;
			else if (norm(e.id) === qNorm || (e.zh && norm(e.zh) === qNorm) || (e.en && norm(e.en) === qNorm)) score = 88;
			else if (e.subNames?.size && [...e.subNames].some(sn => sn.toLowerCase() === qLow || norm(sn) === qNorm)) score = 82;
			else if (e.id.toLowerCase().includes(qLow)) score = 70;
			else if (e.zh && e.zh.toLowerCase().includes(qLow)) score = 68;
			else if (e.en && e.en.toLowerCase().includes(qLow)) score = 65;
			else if (qNorm.length >= 2 && (norm(e.id).includes(qNorm) || norm(e.zh).includes(qNorm) || norm(e.en).includes(qNorm))) score = 55;
			else if (qNorm.length >= 2 && e.subNames?.size && [...e.subNames].some(sn => sn.toLowerCase().includes(qLow) || norm(sn).includes(qNorm))) score = 50;
			if (score > 0) scoreMap.set(e.id, { entry: e, score });
		}
		// 按别名组合并，仅保留每组最高分条目
		const seenGroups = new Set();
		const sorted = [...scoreMap.values()].sort((a, b) => b.score - a.score || a.entry.id.length - b.entry.id.length || a.entry.id.localeCompare(b.entry.id));
		const out = [];
		for (const item of sorted) {
			const groupKey = [...item.entry.aliases].sort().join("|");
			if (seenGroups.has(groupKey)) continue;
			seenGroups.add(groupKey);
			out.push(item);
		}
		return out;
	}

	return { entries, search, norm };
}

// 扫描 lancer-cn.mjs 与 test-fvtt-module.js 的完整结构与接线符号
function scanFvttSource(srcPath = SRC_MJS, testPath = TEST_MJS) {
	const src = fs.readFileSync(srcPath, "utf8");
	const lines = src.split(/\r?\n/);
	const cleanSrc = stripCommentsPreserveLines(src);
	const cleanLines = cleanSrc.split(/\r?\n/);

	const { fns, consts } = parseTopLevelDecls(lines);
	const fnByName = new Map(fns.map(f => [f.name, f]));
	const constByName = new Map(consts.map(c => [c.name, c]));

	// 行号 -> 所属顶层函数（二分查找）
	const fnAtLine = lineNum => {
		let lo = 0, hi = fns.length - 1;
		while (lo <= hi) {
			const mid = (lo + hi) >> 1;
			if (lineNum < fns[mid].start) hi = mid - 1;
			else if (lineNum > fns[mid].end) lo = mid + 1;
			else return fns[mid];
		}
		return null;
	};
	const sliceFn = name => {
		const f = fnByName.get(name);
		return f ? lines.slice(f.start - 1, f.end).join("\n") : "";
	};
	const sliceCleanFn = name => {
		const f = fnByName.get(name);
		return f ? cleanLines.slice(f.start - 1, f.end).join("\n") : "";
	};
	const sliceConst = name => {
		const c = constByName.get(name);
		return c ? cleanLines.slice(c.start - 1, c.end).join("\n") : "";
	};

	// 1. LID 字面量出现位置（仅扫非注释代码；兼容点号/连字符/大小写/变音字母及扩展 NPC 前缀）
	const LID_RE = /["'`]((?:t|mw|ms|mf|cb|wm|pg|tg|sk|bg|npcf|npct|npcc|gmsccc_npcf|gmsccc_npcc|gmsccc_npct|liminal_npcf|liminalspace_npc|liminalspace_elitenpc|NWW_npc)_[A-Za-z0-9_.\-äöüÄÖÜ]+)["'`]/g;
	const lids = new Map(); // lid -> [{ line, fn, phase, text }]
	for (let i = 0; i < cleanLines.length; i++) {
		const cl = cleanLines[i];
		if (!cl.includes("_")) continue;
		for (const m of cl.matchAll(LID_RE)) {
			const id = m[1];
			const fn = fnAtLine(i + 1)?.name || null;
			const phase = classifyPhase(i + 1, fn, lines[i], lines.length, constByName);
			if (!lids.has(id)) lids.set(id, []);
			lids.get(id).push({ line: i + 1, fn, phase, text: lines[i].trim() });
		}
	}

	// 1b. 正则 / startsWith LID 前缀匹配模式（如 /^mw_prototype_/i、/^ms_walking_armory_/、/^ms_technophile_[123]$/）
	const lidRegexHits = [];
	const LID_REGEX_LIT_RE = /\/(\^?(?:t|mw|ms|mf|cb|wm|pg|npcf|npct|npcc)_[A-Za-z0-9_.\-\\[\]()|?+*^$]+)\/([gimsuy]*)/g;
	const LID_STARTSWITH_RE = /\.startsWith\(\s*["']((?:t|mw|ms|mf|cb|wm|pg|npcf|npct|npcc)_[A-Za-z0-9_.\-]+)["']\s*\)/g;
	for (let i = 0; i < cleanLines.length; i++) {
		const cl = cleanLines[i];
		if (!cl.includes("_")) continue;
		const fnObj = fnAtLine(i + 1);
		const fn = fnObj?.name || null;
		const phase = classifyPhase(i + 1, fn, lines[i], lines.length, constByName);
		for (const m of cl.matchAll(LID_REGEX_LIT_RE)) {
			try {
				const re = new RegExp(m[1], m[2].replace(/[gy]/g, ""));
				lidRegexHits.push({ line: i + 1, fn, fnRange: fnObj ? [fnObj.start, fnObj.end] : null, phase, regexText: `/${m[1]}/${m[2]}`, re, text: lines[i].trim() });
			} catch { /* ignore invalid regex */ }
		}
		for (const m of cl.matchAll(LID_STARTSWITH_RE)) {
			const prefix = m[1];
			const escP = prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
			lidRegexHits.push({ line: i + 1, fn, fnRange: fnObj ? [fnObj.start, fnObj.end] : null, phase, regexText: `startsWith("${prefix}")`, re: new RegExp(`^${escP}`), text: lines[i].trim() });
		}
	}

	// 2. Socket 白名单
	const allowedSocketCombatKeys = new Set(
		[...sliceConst("ALLOWED_SOCKET_COMBAT_STATE_KEYS").matchAll(/["']([^"']+)["']/g)].map(m => m[1]),
	);
	const allowedSocketMsgFlags = new Set(
		[...sliceConst("ALLOWED_SOCKET_MSG_FLAGS").matchAll(/["']([^"']+)["']/g)].map(m => m[1]),
	);

	// 3. patchCombatStateCompat & setCombatState 顶层写入键
	const patchCombatStateKeys = extractCallObjectTopKeys(cleanSrc, ["patchCombatStateCompat"]);
	const setCombatStateKeys = extractCallObjectTopKeys(cleanSrc, ["setCombatState"]);

	// 4. combatState 直接读取（getCombatState(...).KEY）与全源码写入点检测
	const combatStateDirectReads = new Map();
	for (let i = 0; i < cleanLines.length; i++) {
		for (const m of cleanLines[i].matchAll(/getCombatState\([^)]*\)\s*\??\.\s*([A-Za-z_$][A-Za-z0-9_$]*)/g)) {
			const k = m[1];
			if (!combatStateDirectReads.has(k)) combatStateDirectReads.set(k, []);
			combatStateDirectReads.get(k).push(i + 1);
		}
	}
	const combatStateAllWrites = new Set();
	for (const k of patchCombatStateKeys.keys()) combatStateAllWrites.add(k);
	for (const k of setCombatStateKeys.keys()) combatStateAllWrites.add(k);
	// 同时补充 `obj.key = ...`、`patch.key = ...`、`{ key: ... }` 形式
	for (const m of cleanSrc.matchAll(/\b([A-Za-z_$][A-Za-z0-9_$]*)\s*:(?!:)/g)) combatStateAllWrites.add(m[1]);
	for (const m of cleanSrc.matchAll(/\.([A-Za-z_$][A-Za-z0-9_$]*)\s*=(?!=)/g)) combatStateAllWrites.add(m[1]);

	// 5. updateMessageFlagCompat 调用
	const updateMessageFlagKeys = new Map();
	for (let i = 0; i < cleanLines.length; i++) {
		for (const m of cleanLines[i].matchAll(/updateMessageFlagCompat\s*\([^,]+,\s*["']([^"']+)["']/g)) {
			if (!updateMessageFlagKeys.has(m[1])) updateMessageFlagKeys.set(m[1], []);
			updateMessageFlagKeys.get(m[1]).push(i + 1);
		}
	}

	// 6. Rider 按钮：生成 vs executeCardRider 分发
	const ridersRendered = new Map(); // kind -> [line]
	for (let i = 0; i < cleanLines.length; i++) {
		const cl = cleanLines[i];
		for (const m of cl.matchAll(/\briders\.push\(\s*\{[^}]*\bkind:\s*["']([^"'${}]+)["']/g)) {
			if (!ridersRendered.has(m[1])) ridersRendered.set(m[1], []);
			ridersRendered.get(m[1]).push(i + 1);
		}
		for (const m of cl.matchAll(/data-lancer-cn-rider=["']([^"'${}]+)["']/g)) {
			if (!ridersRendered.has(m[1])) ridersRendered.set(m[1], []);
			ridersRendered.get(m[1]).push(i + 1);
		}
	}
	const riderCleanBody = sliceCleanFn("executeCardRider");
	const ridersHandledExact = new Set([
		...[...riderCleanBody.matchAll(/riderKind\s*===\s*["']([^"']+)["']/g)].map(m => m[1]),
		...[...riderCleanBody.matchAll(/\[([^\]]+)\]\.includes\(\s*riderKind\s*\)/g)].flatMap(m => [...m[1].matchAll(/["']([^"']+)["']/g)].map(x => x[1])),
	]);
	const ridersHandledPrefix = new Set(
		[...riderCleanBody.matchAll(/(?:String\(riderKind\)|riderKind)\.startsWith\(\s*["']([^"']+)["']\s*\)/g)].map(m => m[1]),
	);

	// 7. 战术栏按钮：data-lancer-cn-talent-act vs executeTalentSheetAction
	const talentActsRendered = new Map();
	for (let i = 0; i < cleanLines.length; i++) {
		for (const m of cleanLines[i].matchAll(/data-lancer-cn-talent-act=["']([^"'${}]+)["']/g)) {
			if (!talentActsRendered.has(m[1])) talentActsRendered.set(m[1], []);
			talentActsRendered.get(m[1]).push(i + 1);
		}
	}
	const talCleanBody = sliceCleanFn("executeTalentSheetAction");
	const talentActsHandledExact = new Set([
		...[...talCleanBody.matchAll(/\b(?:kind|act)\s*===\s*["']([^"']+)["']/g)].map(m => m[1]),
		...[...talCleanBody.matchAll(/\[([^\]]+)\]\.includes\(\s*(?:kind|act)\s*\)/g)].flatMap(m => [...m[1].matchAll(/["']([^"']+)["']/g)].map(x => x[1])),
	]);
	const talentActsHandledPrefix = new Set(
		[...talCleanBody.matchAll(/\b(?:kind|act)\.startsWith\(\s*["']([^"']+)["']\s*\)/g)].map(m => m[1]),
	);

	// 8. 核心协议按钮：CP_PROFILES[].buttons[].act + data-lancer-cn-cp-act vs executeCoreAction
	const cpActsRendered = new Map();
	const cpProfilesConst = constByName.get("CP_PROFILES");
	const cpProfiles = new Map(); // frameLid -> { start, end, buttons: [] }
	if (cpProfilesConst) {
		let curFrame = null;
		for (let ln = cpProfilesConst.start; ln <= cpProfilesConst.end; ln++) {
			const cl = cleanLines[ln - 1];
			const fm = cl.match(/^\t["']?(mf_[A-Za-z0-9_.\-äöüÄÖÜ]+)["']?\s*:\s*\{/);
			if (fm) {
				curFrame = fm[1];
				cpProfiles.set(curFrame, { start: ln, end: ln, buttons: [] });
			} else if (curFrame) {
				cpProfiles.get(curFrame).end = ln;
			}
			for (const am of cl.matchAll(/\bact:\s*["']([^"'${}]+)["']/g)) {
				const raw = am[1];
				if (!cpActsRendered.has(raw)) cpActsRendered.set(raw, []);
				cpActsRendered.get(raw).push(ln);
				if (curFrame) cpProfiles.get(curFrame).buttons.push(raw);
			}
		}
	}
	for (let i = 0; i < cleanLines.length; i++) {
		for (const m of cleanLines[i].matchAll(/data-lancer-cn-cp-act=["']([^"'${}]+)["']/g)) {
			if (!cpActsRendered.has(m[1])) cpActsRendered.set(m[1], []);
			cpActsRendered.get(m[1]).push(i + 1);
		}
	}
	const cpCleanBody = sliceCleanFn("executeCoreAction");
	const cpActsHandledExact = new Set([
		...[...cpCleanBody.matchAll(/\bact\s*===\s*["']([^"']+)["']/g)].map(m => m[1]),
		...[...cpCleanBody.matchAll(/\[([^\]]+)\]\.includes\(\s*act\s*\)/g)].flatMap(m => [...m[1].matchAll(/["']([^"']+)["']/g)].map(x => x[1])),
	]);
	const cpActsHandledPrefix = new Set(
		[...cpCleanBody.matchAll(/\bact\.startsWith\(\s*["']([^"']+)["']\s*\)/g)].map(m => m[1]),
	);

	// 9. data-lancer-cn-* 属性渲染 vs 查询
	const dataAttrsRendered = new Map();
	const dataAttrsQueried = new Map();
	for (let i = 0; i < cleanLines.length; i++) {
		const cl = cleanLines[i];
		for (const m of cl.matchAll(/data-lancer-cn-([a-z0-9-]+)(?=\s*=|[\s>])/g)) {
			if (/\[data-lancer-cn-/.test(cl.slice(Math.max(0, m.index - 2), m.index + 16))) continue;
			if (!dataAttrsRendered.has(m[1])) dataAttrsRendered.set(m[1], []);
			dataAttrsRendered.get(m[1]).push(i + 1);
		}
		for (const m of cl.matchAll(/\[data-lancer-cn-([a-z0-9-]+)/g)) {
			if (!dataAttrsQueried.has(m[1])) dataAttrsQueried.set(m[1], []);
			dataAttrsQueried.get(m[1]).push(i + 1);
		}
		for (const m of cl.matchAll(/(?:\bdataset|\bd)\??\.lancerCn([A-Z][A-Za-z0-9]*)/g)) {
			const kebab = m[1].replace(/[A-Z]/g, c => "-" + c.toLowerCase()).replace(/^-/, "");
			if (!dataAttrsQueried.has(kebab)) dataAttrsQueried.set(kebab, []);
			dataAttrsQueried.get(kebab).push(i + 1);
		}
		for (const m of cl.matchAll(/getAttribute\(["']data-lancer-cn-([a-z0-9-]+)["']\)/g)) {
			if (!dataAttrsQueried.has(m[1])) dataAttrsQueried.set(m[1], []);
			dataAttrsQueried.get(m[1]).push(i + 1);
		}
	}

	// 9b. getTalentConfig / setTalentConfig 读写键 + data-lancer-cn-talent-sel 下拉框扫描
	const talentConfigReads = new Map(); // key -> [line]
	const addTcRead = (k, ln) => {
		if (!k || ["length", "keys", "entries", "values", "hasOwnProperty", "toString"].includes(k)) return;
		if (!talentConfigReads.has(k)) talentConfigReads.set(k, []);
		const arr = talentConfigReads.get(k);
		if (arr[arr.length - 1] !== ln) arr.push(ln);
	};
	for (let i = 0; i < cleanLines.length; i++) {
		for (const m of cleanLines[i].matchAll(/getTalentConfig\([^)]*\)\s*\??\.\s*([A-Za-z_$][A-Za-z0-9_$]*)/g)) {
			addTcRead(m[1], i + 1);
		}
	}
	for (const fn of fns) {
		const fnLines = cleanLines.slice(fn.start - 1, fn.end);
		const varNames = new Set();
		for (const l of fnLines) {
			const vm1 = l.match(/(?:const|let|var)\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*=\s*(?:[^=]*\?\s*)?getTalentConfig\(/);
			if (vm1) varNames.add(vm1[1]);
		}
		if (!varNames.size) continue;
		const vRe = new RegExp(`\\b(?:${[...varNames].join("|")})\\s*\\??\\.\\s*([A-Za-z_$][A-Za-z0-9_$]*)`, "g");
		for (let idx = 0; idx < fnLines.length; idx++) {
			for (const m of fnLines[idx].matchAll(vRe)) addTcRead(m[1], fn.start + idx);
		}
	}

	const talentConfigSetDirect = extractCallObjectTopKeys(cleanSrc, ["setTalentConfig"]);
	const talentConfigPatchWrites = new Map(); // cfgPatch.k = ... / cfgUpdate.k = ...
	const addMapLine = (mp, k, ln) => {
		if (!mp.has(k)) mp.set(k, []);
		mp.get(k).push(ln);
	};
	for (let i = 0; i < cleanLines.length; i++) {
		for (const m of cleanLines[i].matchAll(/\b(?:cfgPatch|cfgUpdate)\.([A-Za-z_$][A-Za-z0-9_$]*)\s*=(?!=)/g)) {
			addMapLine(talentConfigPatchWrites, m[1], i + 1);
		}
	}
	const talentConfigToggleWrites = new Map();
	for (let i = 0; i < cleanLines.length; i++) {
		for (const m of cleanLines[i].matchAll(/\baddToggle\(\s*["']([A-Za-z_$][A-Za-z0-9_$]*)["']/g)) {
			addMapLine(talentConfigToggleWrites, m[1], i + 1);
		}
		for (const m of cleanLines[i].matchAll(/data-lancer-cn-talent-act=["']toggle:([A-Za-z_$][A-Za-z0-9_$]*)["']/g)) {
			addMapLine(talentConfigToggleWrites, m[1], i + 1);
		}
	}

	// data-lancer-cn-talent-sel 下拉框渲染（区分精确字段与模板前缀）
	const talentSelRenderedExact = new Map(); // field -> [line]
	const talentSelRenderedPrefix = new Map(); // prefix (e.g. "varDmgType:") -> [line]
	for (let i = 0; i < cleanLines.length; i++) {
		const cl = cleanLines[i];
		for (const m of cl.matchAll(/data-lancer-cn-talent-sel=["']([^"']+)["']/g)) {
			const raw = m[1];
			if (raw.includes("${")) {
				const pref = raw.slice(0, raw.indexOf("${"));
				if (pref) addMapLine(talentSelRenderedPrefix, pref, i + 1);
			} else {
				addMapLine(talentSelRenderedExact, raw, i + 1);
			}
		}
	}

	// executeTalentSheetAction 中 if (act === "select" ...) 块的特判分支与默认 setTalentConfig 回退
	const talentSelSpecialExact = new Set();
	const talentSelSpecialPrefix = new Set();
	let talentSelHasDefaultSetConfig = false;
	const selBlockMatch = talCleanBody.match(/if\s*\(\s*act\s*===\s*["']select["'][\s\S]*?\n\t\}/);
	if (selBlockMatch) {
		const selBlock = selBlockMatch[0];
		for (const m of selBlock.matchAll(/value\.field[^=]*===\s*["']([^"']+)["']/g)) talentSelSpecialExact.add(m[1]);
		for (const m of selBlock.matchAll(/value\.field[^)]*\)\.startsWith\(\s*["']([^"']+)["']\s*\)/g)) talentSelSpecialPrefix.add(m[1]);
		talentSelHasDefaultSetConfig = /setTalentConfig\(\s*actor\s*,\s*\{\s*\[\s*value\.field\s*\]\s*:\s*value\.val\s*\}\s*\)/.test(selBlock);
	}
	const talentSelListenerWired = /querySelectorAll\(\s*["']\[data-lancer-cn-talent-sel\]["']\s*\)/.test(cleanSrc) &&
		/executeTalentSheetAction\([^)]*["']select["']/.test(cleanSrc);

	// 10. 测试文件行数组
	const testSrc = fs.existsSync(testPath) ? fs.readFileSync(testPath, "utf8") : "";
	const testLines = testSrc ? testSrc.split(/\r?\n/) : [];

	// 搜索任意符号列表在源码或测试中的命中行
	function findSymbolsInSource(symbols) {
		const syms = [...new Set(symbols.filter(Boolean))];
		if (!syms.length) return [];
		const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		const re = new RegExp(`(?<![A-Za-z0-9_$-])(?:${syms.map(esc).join("|")})(?![A-Za-z0-9_$-])`, "g");
		const hits = [];
		for (let i = 0; i < lines.length; i++) {
			const cl = cleanLines[i];
			re.lastIndex = 0;
			const matched = new Set();
			let m;
			while ((m = re.exec(cl))) matched.add(m[0]);
			if (!matched.size) continue;
			const fnObj = fnAtLine(i + 1);
			const fn = fnObj?.name || null;
			const phase = classifyPhase(i + 1, fn, lines[i], lines.length, constByName);
			hits.push({
				line: i + 1,
				fn,
				fnRange: fnObj ? [fnObj.start, fnObj.end] : null,
				phase,
				matched: [...matched],
				text: lines[i].trim(),
			});
		}
		return hits;
	}

	function findSymbolsInTests(symbols) {
		const syms = [...new Set(symbols.filter(Boolean))];
		if (!syms.length || !testLines.length) return [];
		const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		const re = new RegExp(`(?<![A-Za-z0-9_$-])(?:${syms.map(esc).join("|")})(?![A-Za-z0-9_$-])`, "g");
		const hits = [];
		for (let i = 0; i < testLines.length; i++) {
			re.lastIndex = 0;
			const matched = new Set();
			let m;
			while ((m = re.exec(testLines[i]))) matched.add(m[0]);
			if (!matched.size) continue;
			hits.push({ line: i + 1, matched: [...matched], text: testLines[i].trim() });
		}
		return hits;
	}

	function findRegexHitsForIds(ids) {
		const idList = [...new Set((ids || []).filter(Boolean))];
		if (!idList.length) return [];
		const out = [];
		for (const item of lidRegexHits) {
			if (idList.some(id => item.re.test(id))) {
				out.push({
					line: item.line,
					fn: item.fn,
					fnRange: item.fnRange,
					phase: item.phase,
					matched: [item.regexText],
					text: item.text,
				});
			}
		}
		return out;
	}

	return {
		src, lines, cleanSrc, cleanLines, testLines,
		fns, consts, fnByName, constByName, fnAtLine, sliceFn, sliceCleanFn, sliceConst,
		lids, lidRegexHits, allowedSocketCombatKeys, allowedSocketMsgFlags,
		patchCombatStateKeys, setCombatStateKeys, combatStateDirectReads, combatStateAllWrites,
		updateMessageFlagKeys,
		ridersRendered, ridersHandledExact, ridersHandledPrefix,
		talentActsRendered, talentActsHandledExact, talentActsHandledPrefix,
		cpActsRendered, cpActsHandledExact, cpActsHandledPrefix, cpProfiles,
		dataAttrsRendered, dataAttrsQueried,
		talentConfigReads, talentConfigSetDirect, talentConfigPatchWrites, talentConfigToggleWrites,
		talentSelRenderedExact, talentSelRenderedPrefix, talentSelSpecialExact, talentSelSpecialPrefix,
		talentSelHasDefaultSetConfig, talentSelListenerWired,
		findSymbolsInSource, findSymbolsInTests, findRegexHitsForIds,
	};
}

function loadSymbolMap(mapPath = SYMBOL_MAP_PATH) {
	return readJsonSafe(mapPath) || { _topics: {}, entities: {} };
}

// 汇总 lancer-cn.mjs 中全部可追踪符号（状态键 / 消息标记 / 聊天卡 Rider / 战术栏动作 / 核心动作）
function collectTrackableSymbols(scan) {
	const map = new Map(); // baseSym -> Set<category>
	const add = (sym, catName) => {
		if (!sym || sym.length < 3) return;
		const base = sym.split(":")[0];
		if (!map.has(base)) map.set(base, new Set());
		map.get(base).add(catName);
	};
	for (const k of scan.allowedSocketCombatKeys) add(k, "combatState");
	for (const k of scan.patchCombatStateKeys.keys()) add(k, "combatState");
	for (const k of scan.setCombatStateKeys.keys()) add(k, "combatState");
	for (const k of scan.combatStateDirectReads.keys()) add(k, "combatState");
	for (const k of scan.allowedSocketMsgFlags) add(k, "msgFlag");
	for (const k of scan.updateMessageFlagKeys.keys()) add(k, "msgFlag");
	for (const k of scan.ridersRendered.keys()) add(k, "rider");
	for (const k of scan.ridersHandledExact) add(k, "rider");
	for (const k of scan.talentActsRendered.keys()) add(k, "talentAct");
	for (const k of scan.talentActsHandledExact) add(k, "talentAct");
	for (const k of scan.cpActsRendered.keys()) add(k, "cpAct");
	for (const k of scan.cpActsHandledExact) add(k, "cpAct");
	return map;
}

// 判断是否为「官方付费英文核心 NPC LCP」专属特性 ID（因版权未入库，仅限核心规则书职业/模板英文后缀）
// 仓库自有/已入库扩展 NPC 前缀（npcf_cn_*、npcf_x_*、npcf_tokolosh_*、npcf_nkala_*、gmsccc_npcf_*、liminal_npcf_* 等）绝不豁免
const OFFICIAL_CORE_EN_NPCF_SUFFIX_RE = /_(?:ultra|veteran|elite|grunt|pirate|exotic|monstrosity|commander|mercenary|rpv|ship|sentinel|archer|assault|aegis|assassin|barricade|bastion|berserker|bombard|breacher|cataphract|demolisher|engineer|goliath|hive|hornet|mirage|operator|priest|pyro|rainmaker|ronin|scourer|scout|seeder|sniper|specter|support|witch|squad)$/;
const REPO_MANAGED_NPCF_PREFIX_RE = /^npcf_(?:cn|x|tokolosh|nkala)_/;
function isOfficialCoreEnNpcf(id) {
	if (!id || typeof id !== "string") return false;
	if (id === "npcf_biological") return true;
	if (!id.startsWith("npcf_")) return false;
	if (REPO_MANAGED_NPCF_PREFIX_RE.test(id)) return false;
	return OFFICIAL_CORE_EN_NPCF_SUFFIX_RE.test(id);
}

module.exports = {
	ROOT, SRC_MJS, TEST_MJS, SYMBOL_MAP_PATH, PHASE_ORDER,
	loadCatalog, scanFvttSource, loadSymbolMap, collectTrackableSymbols, classifyPhase, isOfficialCoreEnNpcf,
};

#!/usr/bin/env node
"use strict";
// 仓库不变量可执行检查器（替代 CLAUDE.md / docs/*.md 中的可机械化规则）：
// 1. 根目录与资源路径规范（禁止根目录残留 JS/CSS/临时截图，所有路径须兼容 GitHub Pages 相对路径且大小写精确匹配）
// 2. index.html 脚本加载顺序、未注册扩展包拦截与冷启动读档提升函数（function declaration）检查
// 3. 全库 ID 唯一性、标签合法性、骨架规则书映射、变体/内建/牌照引用隔离与 100% itemBookId 覆盖
// 4. 核心规则书 v3.5 术语红线与术语库防误标边界检查
// 5. 机甲图鉴 220 张正式透明 PNG 真实 Alpha 通道 & 展示库磁盘文件头/大小写校验 & 零数据串扰
// 6. 冻结上游快照（source/faq/upstream.md）完整性校验 & 全部网页/文档本地链接防断链检查
// 7. Foundry VTT 模组（lancer-cn.mjs）静态检查与符号定位表覆盖率校验（tools/lint-fvtt.js）

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");
const coreV35 = require("./core-v35");

const ROOT = path.join(__dirname, "..");
const UPSTREAM_FAQ_SHA256 = "3f6a1931bdcbd87fb195a2820aa73fe5bdb1e6e85263e04192f420d75892eb65";

const errors = [];
let checks = 0;
function check(ok, msg) {
	checks++;
	if (!ok) errors.push(msg);
}

// 精确大小写文件存在校验（防 Windows 通过但 Linux / GitHub Pages 404）
function existsCaseSensitive(relPath) {
	const parts = relPath.replace(/\\/g, "/").split("/").filter(Boolean);
	let cur = ROOT;
	for (const seg of parts) {
		if (!fs.existsSync(cur)) return false;
		const entries = fs.readdirSync(cur);
		if (!entries.includes(seg)) return false;
		cur = path.join(cur, seg);
	}
	return fs.existsSync(cur);
}

// 1. 根目录资源整洁性检查
{
	const rootEntries = fs.readdirSync(ROOT);
	const strayRootAssets = rootEntries.filter(f => /\.(js|css)$/i.test(f) || f === "system-library-preview.png");
	check(strayRootAssets.length === 0, `根目录禁止保留网页脚本/样式或临时截图副本：${strayRootAssets.join(", ")}`);
}

// 2. index.html 脚本/样式相对路径、存在性、大小写与加载顺序检查
const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const scriptSrcs = [...indexHtml.matchAll(/<script\s+[^>]*src="([^"]+)"/gi)].map(m => m[1]);
const linkHrefs = [...indexHtml.matchAll(/<link\s+[^>]*href="([^"]+)"/gi)].map(m => m[1]);
const anchorHrefs = [...indexHtml.matchAll(/<a\s+[^>]*href="([^"]+)"/gi)].map(m => m[1]);

{
	for (const asset of [...scriptSrcs, ...linkHrefs]) {
		check(!/^(?:\/|https?:|file:)/i.test(asset), `index.html 必须使用相对路径以兼容 GitHub Pages 子路径：${asset}`);
		check(existsCaseSensitive(asset), `index.html 引用资源不存在或大小写不匹配：${asset}`);
	}
	for (const href of anchorHrefs) {
		if (/^(?:https?:|mailto:|#)/i.test(href)) continue;
		const clean = href.split("#")[0].split("?")[0];
		if (!clean) continue;
		check(existsCaseSensitive(clean), `index.html 站内链接目标不存在：${href}`);
	}

	const idxOf = rel => scriptSrcs.indexOf(rel);
	const requiredOrder = [
		"assets/js/data.js",
		"assets/js/frame-books.js",
		"assets/js/exotics-data.js",
		"assets/js/showcase-data.js",
		"assets/js/compendium-art.js",
		"assets/js/equipment-lore.js",
		"assets/js/wizard.js",
		"assets/js/cardexport.js",
		"assets/js/rules.js",
		"assets/js/glossary.js",
		"assets/js/ui.js",
		"assets/js/system-library.js",
		"assets/js/frame-catalog.js",
		"assets/js/battlemap.js",
		"assets/js/lore-codex.js",
		"assets/js/exotics.js",
		"assets/js/showcase.js",
		"assets/js/compendium.js",
		"assets/js/ux-upgrades.js",
		"assets/js/app.js",
		"assets/js/foundry-export.js",
	];
	for (const r of requiredOrder) check(idxOf(r) >= 0, `index.html 缺少核心脚本：${r}`);
	for (let i = 1; i < requiredOrder.length; i++) {
		const prev = requiredOrder[i - 1], cur = requiredOrder[i];
		if (idxOf(prev) >= 0 && idxOf(cur) >= 0) {
			check(idxOf(prev) < idxOf(cur), `index.html 脚本顺序错误：${prev} 必须在 ${cur} 之前`);
		}
	}

	// 所有模块化正式扩展 *-data.js 必须在 data.js 之后、frame-books.js 之前加载，且带有自动生成头注释
	const nonExpData = new Set(["exotics-data.js", "showcase-data.js", "faq-data.js", "npc-data.js"]);
	const expDataFiles = fs.readdirSync(path.join(ROOT, "assets/js"))
		.filter(f => f.endsWith("-data.js") && !nonExpData.has(f))
		.sort();
	for (const f of expDataFiles) {
		const rel = `assets/js/${f}`;
		const pos = idxOf(rel);
		check(pos > idxOf("assets/js/data.js") && pos < idxOf("assets/js/frame-books.js"),
			`扩展数据包 ${rel} 必须在 index.html 中位于 data.js 之后、frame-books.js 之前`);
		const head = fs.readFileSync(path.join(ROOT, rel), "utf8").slice(0, 120);
		check(/自动生成/.test(head), `扩展数据包 ${rel} 缺少自动生成头注释（应由 tools/build-*.js 构建）`);
	}

	// app.js 读档期依赖的函数必须为函数声明（可变量提升，禁止改成 const/let）
	const appSrc = fs.readFileSync(path.join(ROOT, "assets/js/app.js"), "utf8");
	for (const fnName of ["licenseFrames", "talentBudget"]) {
		check(new RegExp(`^function\\s+${fnName}\\s*\\(`, "m").test(appSrc),
			`assets/js/app.js 中 ${fnName} 必须为顶层 function 声明（load() 冷启动阶段即调用）`);
	}
}

// 3. 真实按 index.html 顺序冷启动加载全部脚本（带已保存 LL12 + 变体 + K/KCA 私人家教 + 模块化扩展存档）
const savedPilot = {
	pilots: [{
		id: "lint_cold_boot",
		name: "冷启动校验员",
		ll: 12,
		background: "bg_nobility",
		hase: { hull: 4, agi: 4, sys: 4, eng: 2 },
		triggers: [
			{ id: "sk_assault", custom: "", val: 6 },
			{ id: "sk_apply_fists_to_faces", custom: "", val: 6 },
			{ id: "sk_hack_or_fix", custom: "", val: 6 },
			{ id: "sk_survive", custom: "", val: 6 },
		],
		licenses: { mf_sr_kelly: 3, mf_sr_sulphur: 3, mf_kkca_emerald_scimitar: 3, mf_ode_clio: 3 },
		coreBonuses: ["cb_kkca_private_tutor", "cb_sr_expedition_harness", "cb_superior_by_design", "cb_universal_compatibility"],
		talents: { t_sr_petardier: 3, t_sr_arsonist: 3, t_ace: 3, t_vanguard: 3, t_brutal: 3, t_skirmisher: 2 },
		mechs: [{ id: "m_lint", name: "测试机", frame: "mf_sr_kelly", loadout: {}, systems: ["ms_sr_fatigue_field"] }],
		activeMech: 0,
	}],
	current: "lint_cold_boot",
	ignoreLimits: false,
};

function bootIndexRuntime() {
	const storage = new Map([["lancer-builder-v1", JSON.stringify(savedPilot)]]);
	const mkEl = () => ({
		innerHTML: "", textContent: "", value: "", hidden: false, disabled: false,
		dataset: {}, style: {},
		classList: { toggle() {}, add() {}, remove() {}, contains() { return false; } },
		addEventListener() {}, removeEventListener() {}, setAttribute() {}, removeAttribute() {},
		append() {}, appendChild() {}, prepend() {}, remove() {}, insertAdjacentHTML() {},
		querySelector() { return null; }, querySelectorAll() { return []; },
		closest() { return null; }, focus() {}, click() {},
	});
	const els = new Map();
	const loc = { hash: "", search: "", href: "http://localhost:8765/", origin: "http://localhost:8765", pathname: "/" };
	const ctx = vm.createContext({
		console, setTimeout, clearTimeout, requestAnimationFrame: fn => fn(),
		Blob, URL, Intl, location: loc, history: { replaceState() {}, pushState() {} },
		localStorage: { getItem: k => storage.get(k) || null, setItem: (k, v) => storage.set(k, v), removeItem: k => storage.delete(k) },
		document: {
			body: mkEl(),
			documentElement: mkEl(),
			addEventListener() {},
			createElement: () => { const e = mkEl(); e.querySelector = () => mkEl(); return e; },
			getElementById(id) { if (!els.has(id)) els.set(id, mkEl()); return els.get(id); },
			querySelector() { return null; },
			querySelectorAll() { return []; },
		},
		window: { scrollTo() {}, addEventListener() {}, location: loc, history: { replaceState() {}, pushState() {} }, innerWidth: 1440, innerHeight: 950 },
		navigator: {},
		confirm: () => true,
		alert: () => {},
	});
	// 仅加载正式车卡/图鉴脚本（跳过需要真实 DOM 节点的 npc-library / npc-builder 无害检查）
	const skipBoot = new Set(["assets/js/npc-data.js", "assets/js/npc-library.js", "assets/js/npc-classes.js", "assets/js/npc-builder.js"]);
	const zhFrameOwner = new Map();
	let preAppChecked = false;
	for (const rel of scriptSrcs) {
		if (skipBoot.has(rel)) continue;
		if (rel === "assets/js/app.js") {
			// 消融回归防线：验证 ui.js / system-library.js 等前置脚本在 app.js 尚未加载时已零异常完成冷启动求值
			check(vm.runInContext("typeof highlightTerms === 'function' && typeof getGlossary === 'function'", ctx), "app.js 加载前 ui.js / glossary.js 未就绪");
			preAppChecked = true;
		}
		try {
			vm.runInContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), ctx, { filename: rel });
		} catch (e) {
			check(false, `按 index.html 顺序冷启动加载 ${rel} 抛出异常：${e.message}`);
			return null;
		}
		// 消融回归防线：禁止任何后续扩展数据包覆写既有 D.zh.frames[name] 译名（防同名变体如 Drake 污染核心骨架）
		if (rel === "assets/js/data.js" || rel.endsWith("-data.js")) {
			const zf = ctx.window?.LANCER_DATA?.zh?.frames;
			if (zf && typeof zf === "object") {
				for (const [enName, zhVal] of Object.entries(zf)) {
					if (!zhVal) continue;
					const prev = zhFrameOwner.get(enName);
					if (prev && prev.val !== zhVal) {
						check(false, `${rel} 覆写了 D.zh.frames[${JSON.stringify(enName)}]（原 ${prev.src}="${prev.val}" -> 现 "${zhVal}"）；同名变体请仅设自身 zh_name`);
					} else if (!prev) {
						zhFrameOwner.set(enName, { val: zhVal, src: rel });
					}
				}
			}
		}
	}
	check(preAppChecked, "index.html 未按预期在 ui.js 之后加载 assets/js/app.js");
	check(true, "index.html cold boot ok");
	return ctx;
}

const ctx = bootIndexRuntime();

if (ctx) {
	const run = code => vm.runInContext(code, ctx);
	const D = run("D");
	const E = run("window.LANCER_EXOTICS");
	const SC = run("window.LANCER_SHOWCASE");
	const ART = run("window.LANCER_COMPENDIUM_ART");

	// 4. 全库 ID 唯一性、隔离、标签、骨架书目、变体、内建装备与 itemBookId 检查
	{
		const seen = new Map();
		const collections = [
			["D.manufacturers", D.manufacturers],
			["D.tags", D.tags],
			["D.frames", D.frames],
			["D.weapons", D.weapons],
			["D.systems", D.systems],
			["D.mods", D.mods],
			["D.core_bonuses", D.core_bonuses],
			["D.talents", D.talents],
			["D.pilot_gear", D.pilot_gear],
			["E.weapons", E.weapons],
			["E.systems", E.systems],
			["E.mods", E.mods],
			["E.pilot_gear", E.pilot_gear],
		];
		for (const [col, list] of collections) {
			for (const item of list || []) {
				check(!!item.id, `${col} 存在缺少 id 的条目`);
				if (seen.has(item.id)) check(false, `重复 ID "${item.id}" 同时出现在 ${seen.get(item.id)} 与 ${col}`);
				else seen.set(item.id, col);
			}
		}

		// 展示库严格隔离，禁止渗入 LANCER_DATA 或 LANCER_EXOTICS
		const scLeaks = [
			...D.frames, ...D.weapons, ...D.systems, ...D.mods, ...D.core_bonuses, ...D.talents, ...D.pilot_gear,
		].filter(x => /^(?:sc_|ir_|thm_|moff|cbb_iridia_)/.test(x.id) || ["stellar_codex", "iridia", "thy_hubris_manifest"].includes(x.book_id));
		check(scLeaks.length === 0, `展示库条目泄漏至正式车卡库：${scLeaks.map(x => x.id).join(", ")}`);

		const bookIds = new Set((D.frame_books || []).map(b => b.id));
		const frameById = new Map(D.frames.map(f => [f.id, f]));
		const validTags = new Set(D.tags.map(t => t.id));
		const itemById = new Map([...D.weapons, ...D.systems, ...D.mods].map(x => [x.id, x]));

		const checkTagList = (tags, owner) => {
			for (const t of tags || []) {
				check(validTags.has(t.id), `${owner} 引用了未定义标签 "${t.id}"`);
			}
		};

		for (const f of D.frames) {
			check(!!f.book_id && bookIds.has(f.book_id), `骨架 ${f.id} 缺少合法 book_id（请在 frame-books.js 登记）`);
			check(!!f.book_group && !!f.pack && f.pack !== "所有扩展", `骨架 ${f.id} 缺少细分 book_group / pack`);
			if (f.variant_of) {
				const base = frameById.get(f.variant_of);
				check(!!base && !base.variant_of, `变体骨架 ${f.id} 的 variant_of="${f.variant_of}" 未指向合法标准骨架`);
				if (f.variant_of === "mf_standard_pattern_i_everest") {
					check((f.license_level || 0) === 0, `GMS 埃弗勒斯变体 ${f.id} 的 license_level 必须为 0`);
				}
			}
			checkTagList(f.core_system?.tags, f.id);
			for (const id of [...(f.core_system?.integrated || []), ...(f.traits || []).flatMap(t => t.integrated || [])]) {
				const it = itemById.get(id);
				check(!!it, `骨架 ${f.id} 引用的内建装备 "${id}" 不存在`);
				if (it) check(!it.source, `骨架内建装备 "${id}" 不应设置 source（防止泄漏进普通选装列表）`);
			}
		}

		for (const cb of D.core_bonuses) {
			for (const id of cb.integrated || []) {
				const it = itemById.get(id);
				check(!!it, `核心奖励 ${cb.id} 引用的内建装备 "${id}" 不存在`);
				if (it) check(!it.source, `核心奖励内建装备 "${id}" 不应设置 source`);
			}
		}
		for (const t of D.talents) {
			for (const rk of t.ranks || []) {
				for (const id of [...(rk.integrated || []), ...(rk.special_equipment || [])]) {
					check(itemById.has(id), `天赋 ${t.id} 引用的装备 "${id}" 不存在`);
				}
			}
		}

		// 检查全部正式武器/系统/改装的标签合法性、精确规则书映射与 license_id 归属
		const asArr = v => (Array.isArray(v) ? v : v && typeof v === "object" ? [v] : []);
		for (const it of [...D.weapons, ...D.systems, ...D.mods]) {
			checkTagList(it.tags, it.id);
			checkTagList(it.added_tags, it.id);
			for (const pf of asArr(it.profiles)) checkTagList(pf.tags, `${it.id}.profile`);
			for (const a of asArr(it.actions)) checkTagList(a.tags, `${it.id}.action`);
			for (const d of asArr(it.deployables)) checkTagList(d.tags, `${it.id}.deployable`);
			const bid = run(`itemBookId(${JSON.stringify(it)})`);
			check(bid && bid !== "other_ext", `正式装备 ${it.id} (${it.pack || it.source || ""}) 的 itemBookId() 回落至 "${bid}"，请在 ui.js ITEM_PACK_TO_BOOK 或 ITEM_BOOK_OVERRIDES 补齐`);
			if (it.license_id) {
				const resolved = run(`licenseOf(${JSON.stringify(it)})?.id`);
				check(resolved === it.license_id, `装备 ${it.id} 的 licenseOf() 解析为 "${resolved}" 而非 license_id="${it.license_id}"`);
			}
		}

		// 校验同名标准骨架优先于变体骨架，且 D.zh.frames 不被同名变体覆写（通用防线，覆盖 Subutai / Kelly 及未来全部同名变体）
		check(run("FRAME_BY_NAME['subutai']?.id") === "bnf_subutai", "FRAME_BY_NAME['subutai'] 必须指向标准骨架 bnf_subutai");
		check(run("FRAME_BY_NAME['kelly']?.id") === "mf_sr_kelly", "FRAME_BY_NAME['kelly'] 必须指向标准骨架 mf_sr_kelly");
		const byEnName = new Map();
		for (const f of D.frames) {
			const k = String(f.name || "").trim().toLowerCase();
			if (!k) continue;
			if (!byEnName.has(k)) byEnName.set(k, []);
			byEnName.get(k).push(f);
		}
		for (const [enKey, list] of byEnName) {
			if (list.length < 2) continue;
			const stds = list.filter(f => !f.variant_of);
			const vars = list.filter(f => f.variant_of);
			if (stds.length === 1 && vars.length >= 1) {
				const mappedId = run(`FRAME_BY_NAME[${JSON.stringify(enKey)}]?.id`);
				check(mappedId === stds[0].id, `同名骨架 "${enKey}" 的 FRAME_BY_NAME 被变体遮蔽（实际=${mappedId}，应为标准骨架 ${stds[0].id}）`);
			}
		}

		// 消融回归防线：全部模块化扩展数据包必须同步接入 tools/test-rules.js、tools/test-compendium.js 与对应 tools/build-*.js
		const nonExpBundles = new Set(["exotics-data.js", "faq-data.js", "npc-data.js", "showcase-data.js"]);
		const rulesTestSrc = fs.readFileSync(path.join(ROOT, "tools/test-rules.js"), "utf8");
		const compTestSrc = fs.readFileSync(path.join(ROOT, "tools/test-compendium.js"), "utf8");
		for (const f of fs.readdirSync(path.join(ROOT, "assets/js")).filter(x => x.endsWith("-data.js") && !nonExpBundles.has(x))) {
			const slug = f.replace(/-data\.js$/, "");
			check(fs.existsSync(path.join(ROOT, "tools", `build-${slug}.js`)), `扩展包 assets/js/${f} 缺少配套构建脚本 tools/build-${slug}.js`);
			check(rulesTestSrc.includes(`assets/js/${f}`), `扩展包 assets/js/${f} 未同步加入 tools/test-rules.js`);
			check(compTestSrc.includes(`assets/js/${f}`), `扩展包 assets/js/${f} 未同步加入 tools/test-compendium.js`);
		}

		// 消融回归防线：只读数值/可用性查询函数不得原地修改入参 p/m，且装甲叠加须严格封顶 4
		const roRes = JSON.parse(run(`JSON.stringify((() => {
			const p = blankPilot();
			p.ll = 6; p.background = D.backgrounds[0].id;
			p.coreBonuses = ['cb_sloped_plating', 'cb_ext_ic_heavy_plating'];
			const m1 = blankMech('mf_drake');
			const m2 = { id: 'probe_ro', name: 'probe', frame: 'mf_drake', systems: [] };
			p.mechs = [m1];
			db = { pilots: [p], current: p.id, ignoreLimits: false };
			const before1 = JSON.stringify({ p, m1 });
			const st1 = mechStats(p, m1);
			mechStatBreakdown(p, m1);
			integratedOf(FRAMES.mf_drake, p, m1);
			frameAvailable(p, FRAMES.mf_drake);
			const mut1 = JSON.stringify({ p, m1 }) !== before1;
			const before2 = JSON.stringify(m2);
			const st2 = mechStats(p, m2);
			const mut2 = JSON.stringify(m2) !== before2;
			return { mut1, mut2, armor1: st1.armor, armor2: st2.armor };
		})())`));
		check(!roRes.mut1 && !roRes.mut2, `只读核心查询函数（mechStats/mechStatBreakdown/integratedOf/frameAvailable）原地修改了入参对象：${JSON.stringify(roRes)}`);
		check(roRes.armor1 === 4 && roRes.armor2 === 4, `装甲叠加未严格封顶 4：${JSON.stringify(roRes)}`);
	}

	// 5. v3.5 术语红线与术语库防误标检查
	{
		const dataJson = JSON.stringify(D);
		for (const term of coreV35.spec.terms) {
			if (term.from === "判定" || term.from === "危险区") continue; // 规则文本允许白名单复合词，已在 build 阶段做语境边界替换
			check(!dataJson.includes(term.from), `window.LANCER_DATA 中残留旧译术语 "${term.from}"（应为 "${term.to}"）`);
		}
		const bannedPhrases = ["防备（Brace）", "完全维修", "过度杀伤", "过量杀伤", "巴尔巴罗萨", "巴罗尔", "米诺陶洛斯", "脱离接触"];
		for (const bp of bannedPhrases) {
			check(!dataJson.includes(bp), `window.LANCER_DATA 中残留非 v3.5 禁用短语 "${bp}"`);
		}

		const glTerms = run("GLOSSARY_SRC.filter(g => !g.stop).map(g => g.t)");
		check(new Set(glTerms).size === glTerms.length, "GLOSSARY_SRC 存在重复术语名");
		for (const tagId of ["tg_unique", "tg_dr_recoil"]) {
			check(run(`GLOSSARY_STRICT_TAGS.includes(${JSON.stringify(tagId)})`), `GLOSSARY_STRICT_TAGS 缺少易误标标签 ${tagId}`);
		}
		for (const sel of [".fc-sort-pill", ".adv-filter-bar", ".tag-filter-bar", ".mc-kicker-tag", ".sc-kicker-tag"]) {
			check(run(`TERM_SKIP.includes(${JSON.stringify(sel)})`), `TERM_SKIP 缺少界面徽章/筛选选择器 ${sel}`);
		}

		// 验证常见易误标短语不会被术语高亮正则误命中（stop 短语返回 i === -1 视为安全放行）
		const falsePositiveSamples = ["被动能力", "后坐力", "锁定该武器", "自动扫描", "移动能力", "反应炉"];
		for (const sample of falsePositiveSamples) {
			const hit = run(`(() => {
				const G = getGlossary();
				G.re.lastIndex = 0;
				let m;
				while ((m = G.re.exec(${JSON.stringify(sample)}))) {
					const idx = G.matchIndex ? G.matchIndex(m) : m.slice(1).findIndex(x => x !== undefined);
					const entryIdx = G.byIdx ? G.byIdx[idx] : -1;
					if (entryIdx >= 0) return G.list[entryIdx]?.term || G.list[entryIdx]?.t || m[0];
				}
				return null;
			})()`);
			check(hit === null, `术语高亮对普通短语 "${sample}" 产生了误标（命中 "${hit}"）`);
		}
	}

	// 6. 图鉴 220 张正式透明 PNG（真实二进制 Alpha 通道）与展示库磁盘立绘/大小写检查
	{
		const artEntries = Object.entries(ART || {});
		check(artEntries.length >= 220, `LANCER_COMPENDIUM_ART 数量异常：${artEntries.length}`);
		for (const [fid, info] of artEntries) {
			check(!info.path.startsWith("/"), `图鉴立绘 ${fid} 路径不得以 / 开头：${info.path}`);
			check(info.path.endsWith(".png"), `正式机甲图鉴立绘 ${fid} 必须为 .png：${info.path}`);
			check(existsCaseSensitive(info.path), `图鉴立绘文件缺失或大小写不匹配：${info.path}`);
			if (existsCaseSensitive(info.path)) {
				const buf = fs.readFileSync(path.join(ROOT, info.path));
				const isPng = buf[0] === 137 && buf[1] === 80 && buf[2] === 78 && buf[3] === 71;
				const colorType = buf[25];
				const hasRealAlpha = colorType === 4 || colorType === 6 || (colorType === 3 && buf.includes(Buffer.from("tRNS")));
				check(isPng && hasRealAlpha && info.hasAlpha === true, `正式机甲立绘 ${fid} (${info.path}) 不是合法透明 PNG（colorType=${colorType}）`);
			}
		}

		for (const bk of SC?.books || []) {
			for (const fr of bk.frames || []) {
				if (!fr.art) continue;
				check(!fr.art.startsWith("/") && existsCaseSensitive(fr.art), `展示库立绘缺失或大小写不匹配：${fr.art}`);
			}
		}
		const artRaw = fs.readFileSync(path.join(ROOT, "assets/js/compendium-art.js"), "utf8");
		check(!artRaw.includes("NO IMAGE DATA"), "compendium-art.js 中发现 NO IMAGE DATA 占位图");
	}
}

// 7. 冻结上游 FAQ 快照校验 & 全部现存 Markdown 本地链接防断链检查
{
	const faqHash = crypto.createHash("sha256").update(fs.readFileSync(path.join(ROOT, "source/faq/upstream.md"))).digest("hex");
	check(faqHash === UPSTREAM_FAQ_SHA256, `source/faq/upstream.md 是冻结的 GPL-3.0 上游快照，已被意外修改（SHA-256=${faqHash}）`);

	const mdFiles = [];
	const walkMd = dir => {
		for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
			if ([".git", "node_modules", "dist"].includes(e.name)) continue;
			const full = path.join(dir, e.name);
			if (e.isDirectory()) walkMd(full);
			else if (e.name.endsWith(".md") && path.relative(ROOT, full).replace(/\\/g, "/") !== "source/faq/upstream.md") {
				mdFiles.push(full);
			}
		}
	};
	walkMd(ROOT);
	for (const full of mdFiles) {
		const relMd = path.relative(ROOT, full).replace(/\\/g, "/");
		const content = fs.readFileSync(full, "utf8");
		for (const m of content.matchAll(/\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
			const target = m[1];
			if (/^(?:https?:|mailto:|#|file:)/i.test(target)) continue;
			const clean = decodeURIComponent(target.split("#")[0].split("?")[0]);
			if (!clean) continue;
			const resolved = path.relative(ROOT, path.resolve(path.dirname(full), clean)).replace(/\\/g, "/");
			if (resolved.startsWith("..")) continue; // 仓库外部参考链接（如 ../foundryvtt-lancer）跳过
			check(existsCaseSensitive(resolved), `文档断链：${relMd} -> ${target}（解析路径 ${resolved} 不存在）`);
		}
	}
}

// 8. Foundry VTT 模组静态不变量与符号定位表校验
{
	const { runFvttLint } = require("./lint-fvtt");
	const fvttRes = runFvttLint();
	checks += fvttRes.checks;
	for (const err of fvttRes.errors) errors.push(`[lint-fvtt] ${err}`);
}

if (errors.length) {
	console.error(`FAIL lint-repo：${checks} 项检查中 ${errors.length} 项失败：`);
	for (const err of errors) console.error("  ✗", err);
	process.exit(1);
}
console.log(`PASS lint-repo：${checks} 项仓库不变量与链接检查全部通过`);

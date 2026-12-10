"use strict";

// 📖 机甲图鉴（Mech Compendium）全量回归与双形态 UI 校验测试：
// 1) 正式车卡器完全隔离（208 正式骨架 / 23 规则书 / 17 异域包 136 项不受图鉴聚合展示库影响）
// 2) 全量 263 部机甲（208 正式 + 55 展示库）× 26 本书目完整聚合，231 张本地立绘真实存在且具备合法 PNG/JPEG 魔数头（全部 55 部官方机甲 100% 透明去背立绘），32 部纯文字机甲零无效图片引用
// 3) 逐台渲染全部 263 部机甲精读档案与纯文本导出：
//    - 有图机甲严格渲染画册双栏展台（.mc-stage-art / data-mc-layout="illustrated"），绝不渲染 .mc-stage-text
//    - 无图机甲严格渲染军工规格书纯文字头图（.mc-stage-text / data-mc-layout="editorial"），绝不出现空图框或 .mc-stage-art
//    - 零未展开模板（{grit}）、零 [object Object]、零误转义 &lt;b&gt;/&lt;p&gt;、零原始 tg_ 标签 ID、零中英同名重复副标题
//    - 基础面板、骨架特性、核心系统、内建武器/系统、I–III 级牌照装备（含 GMS LL0 通用目录与康格多核心奖励）与风味文本齐全
// 4) 卡片总览双形态独立组件（.mc-grid-art + .mc-grid-text 自动分展区）、左侧目录双形态条目、按书本/分组/厂商/定位/图文/类型筛选、搜索反查与 Lightbox 翻页

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");

function createRuntime() {
	const store = {};
	const el = () => ({
		innerHTML: "", textContent: "", value: "", checked: false, className: "", title: "", hidden: false, open: false,
		dataset: {}, style: {},
		classList: { toggle() {}, add() {}, remove() {} },
		setAttribute() {}, getAttribute() { return ""; },
		querySelector() { return null; }, querySelectorAll() { return []; },
		closest() { return null; }, focus() {}, scrollIntoView() {},
	});
	const els = {};
	const docListeners = {};
	const document = {
		body: el(), activeElement: null,
		getElementById: id => (els[id] = els[id] || el()),
		querySelector: () => null, querySelectorAll: () => [],
		addEventListener(type, fn) { (docListeners[type] = docListeners[type] || []).push(fn); },
		dispatchEvent(type, evt) { for (const fn of docListeners[type] || []) fn(evt); },
		createElement: () => el(),
	};
	const window = {
		document, scrollY: 0, innerWidth: 1440,
		addEventListener() {}, removeEventListener() {},
		scrollTo() {}, matchMedia: () => ({ matches: false }),
	};
	const ctx = vm.createContext({
		window, document,
		localStorage: { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = String(v); } },
		navigator: { clipboard: { writeText: () => Promise.resolve() } },
		confirm: () => true, alert() {},
		URL: { createObjectURL: () => "", revokeObjectURL() {} },
		Blob: class {}, setTimeout, clearTimeout, console,
	});
	window.localStorage = ctx.localStorage;
	window.navigator = ctx.navigator;

	const scripts = [
		"assets/js/data.js",
		"assets/js/intercorp-data.js",
		"assets/js/tmt-data.js",
		"assets/js/liminal-space-data.js",
		"assets/js/gms-crisis-core-data.js",
		"assets/js/mfecane-data.js",
		"assets/js/dead-rings-data.js",
		"assets/js/grimm-sons-data.js",
		"assets/js/wfz-data.js",
		"assets/js/odeon-data.js",
		"assets/js/new-wild-west-data.js",
		"assets/js/sixth-voice-data.js",
		"assets/js/short-rim-data.js",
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
	for (const s of scripts) {
		vm.runInContext(fs.readFileSync(path.join(ROOT, s), "utf8"), ctx, { filename: s });
	}
	return { ctx, els, run: code => vm.runInContext(code, ctx) };
}

const { run, els } = createRuntime();
let passed = 0;
function test(name, fn) {
	fn();
	console.log("PASS", name);
	passed++;
}

test("Formal character builder remains 100% isolated after loading compendium & artwork manifest", () => {
	assert.equal(run("D.frames.length"), 266);
	assert.equal(run("D.frame_books.length"), 27);
	assert.equal(run("window.LANCER_EXOTICS.packs.length"), 18);
	assert.equal(run("allExoticEntries().length"), 154);
	assert.equal(run("Object.keys(window.LANCER_COMPENDIUM_ART).length"), 220);
	assert.equal(run("D.frames.some(f => f.id.startsWith('sc_mf_') || f.id.startsWith('ir_mf_') || f.id.startsWith('thm_mf_'))"), false);
});

test("Compendium catalog aggregates all 321 mechs across 30 books (275 illustrated + 46 text-only) and verifies every artwork file on disk", () => {
	const stats = JSON.parse(run("JSON.stringify(mcBuildCatalog().stats)"));
	assert.deepEqual(stats, {
		total: 321,
		formal: 266,
		showcase: 55,
		art: 275,
		text: 46,
		books: 30,
	});

	// 校验全部 275 张本地立绘真实存在且为合法 PNG / JPEG
	const artList = JSON.parse(run("JSON.stringify(mcBuildCatalog().entries.filter(e => e.hasArt).map(e => ({ uid: e.uid, id: e.id, official: e.official, hasAlpha: e.art.hasAlpha, path: e.art.path })))"));
	assert.equal(artList.length, 275);
	for (const a of artList) {
		const abs = path.join(ROOT, a.path);
		assert.equal(fs.existsSync(abs), true, `Missing artwork file for ${a.uid}: ${a.path}`);
		const hdr = fs.readFileSync(abs).subarray(0, 8);
		const isPng = hdr[0] === 137 && hdr[1] === 80 && hdr[2] === 78 && hdr[3] === 71;
		const isJpg = hdr[0] === 0xff && hdr[1] === 0xd8 && hdr[2] === 0xff;
		assert.equal(isPng || isJpg, true, `Invalid PNG/JPEG header for ${a.uid}: ${a.path}`);
	}
	// 校验全部 220 部正式图鉴有图机甲（含 55 部官方机甲、33 部阈限空间机甲及 43 部新增三书机甲）均为透明去背 PNG
	const formalArt = JSON.parse(run("JSON.stringify(mcBuildCatalog().entries.filter(e => !e.isShowcase && e.hasArt).map(e => ({ id: e.id, book: e.book_id, official: e.official, hasAlpha: e.art?.hasAlpha, path: e.art?.path })))"));
	assert.equal(formalArt.length, 220);
	assert.equal(formalArt.filter(x => x.official).length, 55);
	assert.equal(formalArt.filter(x => x.book === "liminal_space").length, 33);
	assert.equal(formalArt.filter(x => x.book === "odeon").length, 18);
	assert.equal(formalArt.filter(x => x.book === "new_wild_west").length, 9);
	assert.equal(formalArt.filter(x => x.book === "sixth_voice").length, 16);
	for (const f of formalArt) {
		assert.equal(f.hasAlpha, true, `Formal mech should be transparent PNG: ${f.id}`);
		assert.equal(f.path.endsWith(".png"), true, `Formal mech should be .png: ${f.id}`);
	}
	const lsLeftoverJpgs = fs.readdirSync(path.join(ROOT, "assets/img/compendium/liminal_space")).filter(n => n.endsWith(".jpg"));
	assert.deepEqual(lsLeftoverJpgs, []);

	// 校验各书目图文分布（含新增三书：奥德翁 18/19、新狂野西部 9/11、第六之声 16/17）
	const bookStats = JSON.parse(run("JSON.stringify(Object.fromEntries(mcBuildCatalog().books.map(b => [b.id, { t: b.total, a: b.artCount, tx: b.textCount }])))"));
	assert.deepEqual(bookStats.core, { t: 29, a: 29, tx: 0 });
	assert.deepEqual(bookStats.wallflower, { t: 5, a: 5, tx: 0 });
	assert.deepEqual(bookStats.osr, { t: 1, a: 1, tx: 0 });
	assert.deepEqual(bookStats.dustgrave, { t: 2, a: 2, tx: 0 });
	assert.deepEqual(bookStats.iphigenia, { t: 4, a: 4, tx: 0 });
	assert.deepEqual(bookStats.coldcore, { t: 6, a: 0, tx: 6 });
	assert.deepEqual(bookStats.lrbt, { t: 4, a: 0, tx: 4 });
	assert.deepEqual(bookStats.gms_crisis_core, { t: 1, a: 0, tx: 1 });
	assert.deepEqual(bookStats.dead_rings, { t: 11, a: 2, tx: 9 });
	assert.deepEqual(bookStats.suldan, { t: 18, a: 14, tx: 4 });
	assert.deepEqual(bookStats.castor_pollux, { t: 12, a: 5, tx: 7 });
	assert.deepEqual(bookStats.odeon, { t: 19, a: 18, tx: 1 });
	assert.deepEqual(bookStats.new_wild_west, { t: 11, a: 9, tx: 2 });
	assert.deepEqual(bookStats.sixth_voice, { t: 17, a: 16, tx: 1 });
	assert.deepEqual(bookStats.short_rim, { t: 11, a: 0, tx: 11 });
	assert.deepEqual(bookStats["sc:stellar_codex"], { t: 20, a: 20, tx: 0 });
	assert.deepEqual(bookStats["sc:iridia"], { t: 30, a: 30, tx: 0 });
	assert.deepEqual(bookStats["sc:thy_hubris_manifest"], { t: 5, a: 5, tx: 0 });
});

test("Every single one of the 321 mechs renders cleanly with strict Illustrated vs Text-Only UI separation, full license/lore, and zero dirty artifacts", () => {
	const report = JSON.parse(run(`(() => {
		const cat = mcBuildCatalog();
		const issues = [];
		let artRendered = 0, textRendered = 0;
		for (const e of cat.entries) {
			const html = mcRenderDossier(e, cat, cat.entries);
			if (e.hasArt) {
				artRendered++;
				if (!html.includes('mc-stage-art is-illustrated')) issues.push('missing-art-stage:' + e.uid);
				if (html.includes('mc-stage-text is-editorial')) issues.push('leaked-text-stage:' + e.uid);
				if (!html.includes(e.art.path)) issues.push('missing-art-src:' + e.uid);
			} else {
				textRendered++;
				if (!html.includes('mc-stage-text is-editorial')) issues.push('missing-text-stage:' + e.uid);
				if (html.includes('mc-stage-art is-illustrated')) issues.push('leaked-art-stage:' + e.uid);
				if (html.includes('<img ')) issues.push('unexpected-img-in-text-dossier:' + e.uid);
			}
			// 校验基础面板、骨架背景、特性、核心系统、牌照区
			if (!html.includes(e.zh_name)) issues.push('missing-name:' + e.uid);
			if (!html.includes('mc-lore-card')) issues.push('missing-lore-card:' + e.uid);
			if (!html.includes('骨架特性（Frame Traits）')) issues.push('missing-traits:' + e.uid);
			if (!html.includes('核心系统：')) issues.push('missing-core:' + e.uid);
			if (!html.includes('id="mcLicenseSection"')) issues.push('missing-license-section:' + e.uid);
			// 校验无脏字符/未解析模板/裸标签
			if (html.includes('[object Object]')) issues.push('obj-obj:' + e.uid);
			if (/&lt;\\/?(br|p|b|i|em|strong|code|span|div|ul|ol|li)\\b/i.test(html)) issues.push('escaped-html:' + e.uid);
			if (/\\{(grit|evasion|edef|speed)\\}/i.test(html)) issues.push('raw-stat-placeholder:' + e.uid);
			if (/\\btg_(moff|thm|sc|dr|gs|wfz|ic|ls)_/.test(html)) issues.push('raw-tag-id:' + e.uid);
			// 校验全库 263 部机甲规则正文无已知非 v3.5 术语漏译
			if (/(?:执行|进行)(?:<b>)?防备|防备（Brace）|躲藏（Hidden）|藏匿（Hide）|匿迹（Hide）|脱离接触|过度杀伤|过量杀伤|打出暴击|巴尔巴罗萨|巴罗尔|米诺陶洛斯|完全维修/.test(html)) issues.push('non-v35-term:' + e.uid);
			// 校验无同名重复副标题 <b>X</b><small>X</small>
			const dupRe = /<b>([^<]+)<\\/b><small>\\1<\\/small>/;
			if (dupRe.test(html)) issues.push('dup-title:' + e.uid + ':' + html.match(dupRe)[1]);
			// 校验左侧目录项双形态
			const rHtml = mcRenderRosterItem(e, e.uid);
			if (e.hasArt && (!rHtml.includes('mc-roster-item is-illustrated') || !rHtml.includes('<img '))) issues.push('roster-art:' + e.uid);
			if (!e.hasArt && (!rHtml.includes('mc-roster-item is-editorial') || rHtml.includes('<img '))) issues.push('roster-text:' + e.uid);
			// 校验纯文本复制导出
			const txt = mcFramePlainText(e);
			if (!txt.includes(e.zh_name) || txt.includes('[object Object]')) issues.push('plain-txt:' + e.uid);
		}
		return JSON.stringify({ artRendered, textRendered, issues });
	})()`));
	assert.equal(report.artRendered, 275);
	assert.equal(report.textRendered, 46);
	assert.deepEqual(report.issues, []);
});

test("Compendium tab bypasses wizard/pageIntro and verifies key specialized mechs (Everest GMS gear, Barbarossa 4-mode rail, Kanggeduo CB, Coldcore text-only, Dead Rings mixed, Draugr showcase)", () => {
	run("P().wizard = 'intro'; tab = 'compendium'; render();");
	const html = els.app.innerHTML;
	assert.equal(html.includes("id=\"compendiumRoot\""), true);
	assert.equal(html.includes("📖 机甲图鉴"), true);
	assert.equal(html.includes("page-intro"), false);
	assert.equal(html.includes("<b>321</b><span>全部机甲</span>"), true);
	assert.equal(html.includes("<b>30</b><span>收录书目</span>"), true);
	assert.equal(html.includes("<b>275</b><span>含官方立绘</span>"), true);
	assert.equal(html.includes("<b>46</b><span>纯文字档案</span>"), true);

	// 1. 埃弗勒斯（有图 + GMS LL0 免费通用武器/系统目录）
	run("mcState.selectedId = 'formal:mf_standard_pattern_i_everest'; mcState.gmsTab = 'weapon';");
	const evHtml = run("renderCompendium()");
	assert.equal(evHtml.includes("assets/img/compendium/core/mf_standard_pattern_i_everest.png"), true);
	assert.equal(evHtml.includes("GMS 通用装备目录（LL0 免费可用"), true);
	assert.equal(evHtml.includes("GMS 武器 (37)"), true);
	assert.equal(evHtml.includes("GMS 系统 (20)"), true);
	assert.equal(evHtml.includes("突击步枪"), true);

	// 1b. 黑胡子（验证含 <br> 的核心规则书风味背景被正确转为独立 <p> 段落，绝无转义 &lt;br&gt;）
	run("mcState.selectedId = 'formal:mf_blackbeard';");
	const bbHtml = run("renderCompendium()");
	assert.equal(bbHtml.includes("&lt;br&gt;"), false);
	assert.equal(bbHtml.includes("</p><p>黑胡子系列包括两条产品线"), true);

	// 2. 巴巴罗萨（核心内建 4 模式末日导轨 + I–III 级牌照武器与风味文本）
	run("mcState.selectedId = 'formal:mf_barbarossa';");
	const barbHtml = run("renderCompendium()");
	assert.equal(barbHtml.includes("末日导轨"), true);
	assert.equal(barbHtml.includes("末日骰：4"), true);
	assert.equal(barbHtml.includes("末日骰：1"), true);
	assert.equal(barbHtml.includes("攻城炮"), true);

	// 3. 康格多（无图纯文字规格书布局 + 核心奖励「康格多底盘」解锁卡）
	run("mcState.selectedId = 'formal:mf_ext_kanggeduo';");
	const kgHtml = run("renderCompendium()");
	assert.equal(kgHtml.includes("mc-stage-text is-editorial"), true);
	assert.equal(kgHtml.includes("康格多底盘"), true);
	assert.equal(kgHtml.includes("解锁途径与核心奖励规则"), true);

	// 4. 冷核圆形竞技场（纯文字书目：6 部全为 .is-editorial，卡片总览只渲染 .mc-grid-text 不渲染 .mc-grid-art）
	run("mcState.bookId = 'coldcore'; mcState.bookGroup = 'thirdparty'; mcState.viewMode = 'grid';");
	const ccHtml = run("renderCompendium()");
	assert.equal(ccHtml.includes("mc-grid-text"), true);
	assert.equal(ccHtml.includes("mc-grid-art"), false);
	assert.equal(ccHtml.includes("祖母绿弯刀"), true);
	assert.equal(ccHtml.includes("提泽纳剑"), true);

	// 5. 死环实地指南（图文混合书目：2 有图 + 9 纯文字，卡片总览自动分展区渲染 .mc-grid-art 与 .mc-grid-text！）
	run("mcState.bookId = 'dead_rings'; mcState.bookGroup = 'thirdparty'; mcState.viewMode = 'grid';");
	const drHtml = run("renderCompendium()");
	assert.equal(drHtml.includes("官方立绘展区"), true);
	assert.equal(drHtml.includes("纯文字战术规格档案"), true);
	assert.equal(drHtml.includes("mc-grid-art"), true);
	assert.equal(drHtml.includes("mc-grid-text"), true);
	assert.equal(drHtml.includes("mf_dr_anckarstrom.png"), true);
	assert.equal(drHtml.includes("mf_dr_oswald.png"), true);

	// 6. 展示库书目《荷鲁斯：傲慢显圣 2.0》（带附加规则条 + 尸鬼专属牌照 + 展示库非车卡提示）
	run("mcState.bookId = 'sc:thy_hubris_manifest'; mcState.bookGroup = 'showcase'; mcState.viewMode = 'split'; mcState.selectedId = 'sc:thm_mf_draugr';");
	const thmHtml = run("renderCompendium()");
	assert.equal(thmHtml.includes("展示库 · 不纳入车卡"), true);
	assert.equal(thmHtml.includes("伤害：感染（INFECTION）"), true);
	assert.equal(thmHtml.includes("瘟疫级 NHP"), true);
	assert.equal(thmHtml.includes("热度2（自身）"), true);

	// 7. 跨 26 册搜索（搜牌照装备「塞赫麦特」命中黑胡子与展示库胭红；搜「纯文字」模式只命中 32 部）
	run("mcState.bookId = ''; mcState.bookGroup = ''; mcState.artMode = 'all'; mcState.q = '塞赫麦特';");
	const searchHits = JSON.parse(run("JSON.stringify(mcBuildCatalog().entries.filter(e => mcMatches(e, mcSearchWords())).map(e => e.uid))"));
	assert.equal(searchHits.includes("formal:mf_blackbeard"), true);
	assert.equal(searchHits.includes("sc:sc_mf_carmine"), true);

	run("mcState.q = ''; mcState.artMode = 'text';");
	assert.equal(run("mcBuildCatalog().entries.filter(e => mcMatches(e, [])).length"), 46);
	run("mcState.artMode = 'art';");
	assert.equal(run("mcBuildCatalog().entries.filter(e => mcMatches(e, [])).length"), 275);

	// 8. Lightbox 仅在有图机甲打开且支持上下翻页
	run("mcState.artMode = 'all'; mcState.lightboxId = 'formal:mf_blackbeard';");
	const lbHtml = run("renderCompendium()");
	assert.equal(lbHtml.includes("id=\"mcLightbox\""), true);
	assert.equal(lbHtml.includes("mf_blackbeard.png"), true);
	run("mcState.lightboxId = '';");

	// 9. 图鉴可重复挂载点筛选（含 2 主、2 重、超重、内建与完全一致切换）
	run("mcState.mounts = ['Main', 'Main']; mcState.mountExact = false;");
	assert.equal(run("mcBuildCatalog().entries.filter(e => mcMatches(e, [])).length"), 34);
	const m2Html = run("renderCompendium()");
	assert.equal(m2Html.includes("mc-mount-filter-host"), true);
	assert.equal(m2Html.includes("×2"), true);
	assert.equal(m2Html.includes("mc-roster-mounts"), true);

	run("mcState.mounts = ['Heavy', 'Heavy']; mcState.mountExact = false;");
	assert.equal(run("mcBuildCatalog().entries.filter(e => mcMatches(e, [])).length"), 0);
	assert.equal(run("renderCompendium()").includes("2 个及以上常规重型挂载点"), true);

	run("mcState.mounts = ['Superheavy']; mcState.mountExact = false;");
	assert.deepEqual(JSON.parse(run("JSON.stringify(mcBuildCatalog().entries.filter(e => mcMatches(e, [])).map(e => e.uid))")), ["formal:mf_nww_details"]);

	run("mcState.mounts = ['Flex', 'Flex', 'Flex', 'Flex']; mcState.mountExact = false;");
	assert.deepEqual(JSON.parse(run("JSON.stringify(mcBuildCatalog().entries.filter(e => mcMatches(e, [])).map(e => e.uid))")), ["sc:sc_mf_unicorn"]);

	run("mcState.mounts = ['Main', 'Main']; mcState.mountExact = true;");
	assert.equal(run("mcBuildCatalog().entries.filter(e => mcMatches(e, [])).every(e => e.mounts.length === 2 && e.mounts.every(x => x === 'Main'))"), true);

	run("mcState.mounts = ['Heavy', 'Integrated']; mcState.mountExact = false;");
	const hiUids = JSON.parse(run("JSON.stringify(mcBuildCatalog().entries.filter(e => mcMatches(e, [])).map(e => e.uid))"));
	assert.equal(hiUids.includes("formal:mf_ext_caliban"), true);
	assert.equal(hiUids.includes("formal:mf_standard_pattern_i_everest"), false);
	run("mcState.mounts = []; mcState.mountExact = false;");

	// 10. 图鉴体型多选、属性速筛与数值排序
	run("mcState.sizes = ['0.5', '3']; mcState.flags = ['efficient'];");
	const advUids = JSON.parse(run("JSON.stringify(mcFilterAndSort(mcBuildCatalog(), []).map(e => ({ s: e.stats.size, eff: !!e.core_system?.efficient })))"));
	assert.equal(advUids.length > 0 && advUids.every(x => (x.s === 0.5 || x.s === 3) && x.eff), true);
	run("mcState.sizes = []; mcState.flags = []; mcState.sort = 'speed_desc';");
	const speedSorted = JSON.parse(run("JSON.stringify(mcFilterAndSort(mcBuildCatalog(), []).slice(0, 5).map(e => e.stats.speed))"));
	assert.equal(speedSorted[0] >= speedSorted[1] && speedSorted[1] >= speedSorted[4], true);
	const sortedRender = run("renderCompendium()");
	assert.equal(sortedRender.includes("按「速度 高→低」排序"), true);
	assert.equal(sortedRender.includes("fc-sort-pill"), true);
	run("mcState.sort = ''; mcState.advOpen = false;");
});

test("Compendium search preserves IME composition (Chinese input) and updates #mcBody without destroying #mcSearchInput", () => {
	const res = JSON.parse(run(`JSON.stringify((() => {
		tab = "compendium";
		mcState.q = "";
		const app = document.getElementById("app");
		const root = document.getElementById("compendiumRoot");
		const body = document.getElementById("mcBody");
		const cnt = { innerHTML: "" };
		const clearBtn = { hidden: true };
		const resetBtn = { hidden: true };
		root.querySelector = sel => sel === ".mc-match-count" ? cnt
			: sel.includes("clearSearch") ? clearBtn
			: sel.includes("resetAll") ? resetBtn
			: null;
		app.innerHTML = "__SENTINEL_UNTOUCHED__";
		body.innerHTML = "";
		const inp = { id: "mcSearchInput", dataset: { mcSearch: "1" }, value: "", closest() { return null; } };

		// 1) 模拟中文输入法组词过程：compositionstart + input(isComposing=true) 不应触发筛选或重建 #app
		document.dispatchEvent("compositionstart", { target: inp });
		inp.value = "naerxun";
		document.dispatchEvent("input", { target: inp, isComposing: true });
		const midQ = mcState.q;
		const midBody = body.innerHTML;
		const appUntouchedMid = app.innerHTML === "__SENTINEL_UNTOUCHED__";

		// 2) 模拟中文上屏：compositionend 立即以「纳尔逊」局部刷新 #mcBody，且不重建 #app（不销毁输入框）
		inp.value = "纳尔逊";
		document.dispatchEvent("compositionend", { target: inp });
		const endQ = mcState.q;
		const hasNelson = body.innerHTML.includes("纳尔逊");
		const appUntouchedEnd = app.innerHTML === "__SENTINEL_UNTOUCHED__";
		const clearShown = clearBtn.hidden === false;
		const resetShown = resetBtn.hidden === false;
		const cntHtml = cnt.innerHTML;

		// 3) 模拟直接输入与清空：局部刷新并隐藏清除按钮
		inp.value = "";
		document.dispatchEvent("input", { target: inp, isComposing: false });
		const clearedHidden = clearBtn.hidden === true && mcState.q === "";
		return { midQ, midBodyEmpty: midBody === "", appUntouchedMid, endQ, hasNelson, appUntouchedEnd, clearShown, resetShown, cntHtml, clearedHidden };
	})())`));
	assert.equal(res.midQ, "");
	assert.equal(res.midBodyEmpty, true);
	assert.equal(res.appUntouchedMid, true);
	assert.equal(res.endQ, "纳尔逊");
	assert.equal(res.hasNelson, true);
	assert.equal(res.appUntouchedEnd, true);
	assert.equal(res.clearShown, true);
	assert.equal(res.resetShown, true);
	assert.equal(res.cntHtml.includes("命中 <b>") && !res.cntHtml.includes("命中 <b>0</b>"), true);
	assert.equal(res.clearedHidden, true);
});

console.log(`\ntest-compendium：${passed} 项检查全部通过`);

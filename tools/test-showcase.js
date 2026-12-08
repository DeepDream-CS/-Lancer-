"use strict";

// ✦ 扩展展示库（非车卡分享页签）全量回归测试（含《星海法典 1.5.1》《伊瑞迪亚实地指南 1.7.1》与《荷鲁斯：傲慢显圣 2.0》）：
// 1) 正式车卡器完全隔离（208 骨架 / 23 规则书 / 17 异域包 136 项，无任何展示库条目混入）
// 2) 三册书目数据结构完整性（55 机甲全含本地立绘、120 项独立牌照装备、22 核心奖励、4 天赋 12 阶、50 奇异装备、27 装备与宠物、1 休整动作、2 项附加规则）
// 3) v3.5 术语零违规 + 完整多段背景、卷首语/制作人员、附加规则（感染/跨厂商变体）、多模式内建武器、被动核心反应、同册/核心变体牌照继承与特殊细节保留
// 4) 全分类（机甲骨架/核心奖励/驾驶员天赋/奇异装备/装备宠物与休整）、双栏精读/全展画廊、55 台机甲档案、三书切换与复制导出零报错
// 5) 历史存档平滑迁移（旧存档若曾含星海法典条目，读档自动降级不崩溃）

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");

function createRuntime(saved) {
	const store = saved ? { "lancer-builder-v1": JSON.stringify(saved) } : {};
	const el = () => ({
		innerHTML: "", textContent: "", value: "", checked: false, className: "", title: "", hidden: false, open: false,
		dataset: {}, style: {},
		classList: { toggle() {}, add() {}, remove() {} },
		setAttribute() {}, getAttribute() { return ""; },
		querySelector() { return null; }, querySelectorAll() { return []; },
		closest() { return null; }, focus() {}, scrollIntoView() {},
	});
	const els = {};
	const document = {
		body: el(), activeElement: null,
		getElementById: id => (els[id] = els[id] || el()),
		querySelector: () => null, querySelectorAll: () => [],
		addEventListener() {}, createElement: () => el(),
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

test("Formal Character Builder cleanly isolated from Stellar Codex (266 frames / 27 books / 18 exotic packs 154 entries)", () => {
	assert.equal(run("D.frames.length"), 266);
	assert.equal(run("D.frame_books.length"), 27);
	assert.equal(run("D.frames.some(f => f.id.startsWith('mf_sc_') || f.id.startsWith('ir_mf_') || f.id.startsWith('thm_mf_') || f.book_id === 'stellar_codex' || f.book_id === 'iridia' || f.book_id === 'thy_hubris_manifest')"), false);
	assert.equal(run("D.core_bonuses.some(c => c.id.startsWith('cb_sc_') || c.id.startsWith('cbb_iridia_'))"), false);
	assert.equal(run("D.talents.some(t => t.id.startsWith('mofft_'))"), false);
	assert.equal(run("D.pilot_gear.some(g => g.id.startsWith('pg_sc_') || g.id.startsWith('pg_moff_') || g.pet)"), false);
	assert.equal(run("D.weapons.some(w => w.id.startsWith('mw_sc_') || w.id.startsWith('moff_') || w.id.startsWith('thm_mw_'))"), false);
	assert.equal(run("D.systems.some(s => s.id.startsWith('moff_') || s.id.startsWith('thm_ms_'))"), false);
	assert.equal(run("D.tags.some(t => t.id === 'tg_sc_pet' || t.id.startsWith('tg_thm_'))"), false);
	assert.equal(run("window.LANCER_EXOTICS.packs.length"), 18);
	assert.equal(run("window.LANCER_EXOTICS.packs.some(pk => pk.id === 'stellar_codex' || pk.id === 'iridia' || pk.id === 'thy_hubris_manifest')"), false);
	assert.equal(run("allExoticEntries().length"), 154);
	// 正式驾驶员页不显示空的「星际宠物」栏位
	const pilotHtml = run("renderPilot(P())");
	assert.equal(pilotHtml.includes("星际宠物"), false);
});

test("Showcase bundle schema, Stellar Codex full counts, and all 20 PNG mech artworks verified on disk", () => {
	assert.equal(run("window.LANCER_SHOWCASE.version"), 1);
	assert.equal(run("window.LANCER_SHOWCASE.books.length"), 3);
	const counts = JSON.parse(run("JSON.stringify(window.LANCER_SHOWCASE.books.find(b => b.id === 'stellar_codex').counts)"));
	assert.deepEqual(counts, {
		frames: 20,
		license_gear: 0,
		core_bonuses: 13,
		exotics: 32,
		exotic_weapons: 8,
		exotic_systems: 23,
		exotic_mods: 1,
		pilot_gear: 14,
		pets: 6,
		downtime_actions: 0,
		licenses: 0,
		talents: 0,
		manufacturers: 0,
		tags: 1,
		extra_rules: 0,
	});
	// 四大厂商各 5 台
	const byMaker = JSON.parse(run(`JSON.stringify(window.LANCER_SHOWCASE.books[0].frames.reduce((a,f)=>{a[f.source]=(a[f.source]||0)+1;return a;},{}))`));
	assert.deepEqual(byMaker, { "IPS-N": 5, SSC: 5, HORUS: 5, HA: 5 });

	// 校验全部 20 台机甲 PNG 真实存在且具备合法 PNG 魔数头
	const imgs = JSON.parse(run("JSON.stringify(window.LANCER_SHOWCASE.books[0].frames.map(f => f.image))"));
	assert.equal(imgs.length, 20);
	for (const rel of imgs) {
		const abs = path.join(ROOT, rel);
		assert.equal(fs.existsSync(abs), true, `Missing artwork: ${rel}`);
		const hdr = fs.readFileSync(abs).subarray(0, 8);
		assert.deepEqual([...hdr], [137, 80, 78, 71, 13, 10, 26, 10], `Invalid PNG header: ${rel}`);
	}
});

test("Full content fidelity & v3.5 calibration (multi-paragraph lore, integrated weapon, 5 mounts, drones, 1d6 table, footnotes)", () => {
	const raw = run("JSON.stringify(window.LANCER_SHOWCASE)");
	for (const bad of ["轻掩护", "重掩护", "躲藏（Hidden）", "防备（Brace）", "脱离接触", "瀑布失控", "反应堆熔毁", "加农炮", "杂兵", "执照", "哈里森军械库", "哈里森", "过度杀伤", "过量杀伤", "完全维修", "通用兼容", "暮翼", "鬼面天蛾", "丧服蝶", "白女巫", "德雷克", "九头蛇", "巴罗尔", "巴尔巴罗萨", "眩晕瀑流炮", "定身", "擒抱", "打出暴击"]) {
		assert.equal(raw.includes(bad), false, `Found non-v3.5 term: ${bad}`);
	}
	assert.equal(raw.includes("勇气真正地"), true, "Protected quote 勇气真正地 preserved");

	// 关键全量内容核对
	assert.equal(run("window.LANCER_SHOWCASE.books[0].frames.find(f=>f.slug==='bonny').core_system.integrated_weapons[0].zh_name"), "远程部署弹射器");
	assert.equal(run("window.LANCER_SHOWCASE.books[0].frames.find(f=>f.slug==='unicorn').mounts.length"), 5);
	assert.equal(run("window.LANCER_SHOWCASE.books[0].frames.find(f=>f.slug==='dove').core_system.efficient"), false);
	assert.equal(run("window.LANCER_SHOWCASE.books[0].frames.find(f=>f.slug==='dove').core_system.deployables[0].name"), "执事无人机");
	assert.equal(run("window.LANCER_SHOWCASE.books[0].frames.find(f=>f.slug==='cerise').core_system.note.includes('寰宇兼容')"), true);
	assert.equal(run("window.LANCER_SHOWCASE.books[0].frames.find(f=>f.slug==='verne').core_system.description.split('\\n\\n').length"), 5);
	assert.equal(run("window.LANCER_SHOWCASE.books[0].frames.find(f=>f.slug==='nightingale').core_system.description.split('\\n\\n').length"), 4);
	assert.equal(run("window.LANCER_SHOWCASE.books[0].exotics.systems.find(s=>s.id==='ms_exo_sc_minuet_vp').description.split('\\n\\n').length"), 3);
	assert.equal(run("window.LANCER_SHOWCASE.books[0].exotics.systems.find(s=>s.id==='ms_exo_sc_environmental_microshaper').effect.includes('sc-mini-tbl')"), true);
	assert.equal(run("window.LANCER_SHOWCASE.books[0].core_bonuses.filter(c=>c.counts_as_exotic).length"), 5);
	assert.equal(run("window.LANCER_SHOWCASE.books[0].tags[0].id"), "tg_sc_pet");
});

test("Showcase tab renders all 4 sections, split & gallery views, all 20 dossiers, filters, lightbox, and copy text cleanly", () => {
	// 切到展示库页签（即便处于引导车卡模式也能直接打开，且不显示驾驶员 pageIntro）
	run("P().wizard = 'intro'; tab = 'showcase'; render();");
	const initHtml = els.app.innerHTML;
	assert.equal(initHtml.includes("扩展展示库"), true);
	assert.equal(initHtml.includes("仅作展示与团内分享"), true);
	assert.equal(initHtml.includes("星海法典 1.5.1"), true);
	assert.equal(initHtml.includes("page-intro"), false);
	assert.equal(initHtml.includes("assets/img/showcase/stellar-codex/bonny.png"), true);
	assert.equal(initHtml.includes("远程部署弹射器"), true);

	// 逐台渲染全部 20 台机甲完整精读档案 + 纯文本分享（同时断言无被误转义的 &lt;b&gt; 标签，且全部 20 台均完整载入 6 件原牌照 I–III 级装备）
	const all20Ok = run(`(() => {
		const bk = scCurrentBook();
		for (const f of bk.frames) {
			scState.selectedFrameId = f.id;
			scState.licRank = 0;
			const lic = scFrameLicenseData(f, bk);
			if (!lic || !lic.inherited || lic.ranks[1].length !== 2 || lic.ranks[2].length !== 2 || lic.ranks[3].length !== 2) return 'lic:' + f.id;
			const html = renderShowcase();
			if (!html.includes(f.zh_name) || !html.includes(f.image) || !html.includes(f.core_system.name)) return f.id;
			if (!html.includes('scLicenseSection') || !html.includes('牌照 I 级') || !html.includes('牌照 II 级') || !html.includes('牌照 III 级')) return 'licHtml:' + f.id;
			if (html.includes('&lt;b&gt;') || html.includes('&lt;p&gt;') || html.includes('-------') || html.includes('[object Object]')) return 'escaped-html:' + f.id;
			const txt = scFramePlainText(f, bk);
			if (!txt.includes(f.zh_name) || !txt.includes(f.core_system.name) || !txt.includes('牌照 I–III 级装备') || txt.includes('[object Object]')) return 'txt:' + f.id;
		}
		return 'OK';
	})()`);
	assert.equal(all20Ok, "OK");

	// 抽检关键牌照武器（多模式攻城炮）、NHP（塞赫麦特/诺亚）、改装（过穿螺旋弹）、部署物（锻炉二型）与按牌照装备反查机甲
	run("scState.selectedFrameId = 'sc_mf_tomyris'; scState.licRank = 3;");
	const tomHtml = run("renderShowcase()");
	assert.equal(tomHtml.includes("攻城炮"), true);
	assert.equal(tomHtml.includes("攻城模式"), true);
	assert.equal(tomHtml.includes("直射模式"), true);
	assert.equal(tomHtml.includes("牌照 I 级 (2)"), true);
	run("scState.licRank = 0;");

	run("scState.selectedFrameId = 'sc_mf_carmine';");
	const carmHtml = run("renderShowcase()");
	assert.equal(carmHtml.includes("塞赫麦特级NHP"), true);
	assert.equal(carmHtml.includes("纳米碳剑"), true);

	run("scState.selectedFrameId = 'sc_mf_libra';");
	const libHtml = run("renderShowcase()");
	assert.equal(libHtml.includes("过穿螺旋弹"), true);

	// 跨牌照装备搜索：搜「塞赫麦特」命中胭红，搜「诺亚」命中夜莺
	assert.equal(run("scCurrentBook().frames.filter(f => scFrameMatchesQuery(f, ['塞赫麦特'], scCurrentBook())).map(f => f.slug).join()"), "carmine");
	assert.equal(run("scCurrentBook().frames.filter(f => scFrameMatchesQuery(f, ['诺亚'], scCurrentBook())).map(f => f.slug).join()"), "nightingale");

	// 未来扩展测试：独立非变体展示机甲自带 f.license_gear 时可直接渲染专属 I/II/III 级牌照区
	const ownLicOk = run(`(() => {
		const dummy = {
			id: 'sc_dummy', zh_name: '测试独立机', name: 'Test Frame', source: 'GMS',
			license_gear: [
				{ rank: 1, kind: 'weapon', id: 'w1', zh_name: '测试步枪', name: 'Test Rifle', mount: 'Main', type: 'Rifle', range: [{ type: 'Range', val: 10 }], damage: [{ type: 'Kinetic', val: '1d6' }] },
				{ rank: 2, kind: 'system', id: 's2', zh_name: '测试护盾', name: 'Test Shield', type: 'Shield', sp: 2, effect: '获得 <b>3 护盾</b>。' },
				{ rank: 3, kind: 'mod', id: 'm3', zh_name: '测试改装', name: 'Test Mod', sp: 1, allowed_types: ['Rifle'], effect: '测试效果。' },
			],
		};
		const html = scRenderLicenseSection(dummy, scCurrentBook());
		return html.includes('专属牌照 I–III 级附带装备') && html.includes('测试步枪') && html.includes('测试护盾') && html.includes('测试改装') && !html.includes('&lt;b&gt;');
	})()`);
	assert.equal(ownLicOk, true);

	// 全展画廊模式 + 厂商/工场筛选
	run("scState.frameView = 'gallery'; scState.faction = 'ADY';");
	const galHtml = run("scRenderFramesSection(scCurrentBook())");
	assert.equal(galHtml.includes("sc-gallery-grid"), true);
	assert.equal(galHtml.includes("胭红"), true);
	assert.equal(galHtml.includes("赭黄"), true);
	assert.equal(galHtml.includes("邦妮"), false);
	run("scState.faction = ''; scState.frameView = 'split';");

	// 核心奖励分类（13 项，含 5 项 GMS 奇异核心奖励）
	run("scState.section = 'core_bonuses';");
	const cbHtml = run("renderShowcase()");
	assert.equal(cbHtml.includes("破障结构改装"), true);
	assert.equal(cbHtml.includes("吞噬虚空之课"), true);
	assert.equal(cbHtml.includes("植生科技底盘"), true);
	assert.equal(cbHtml.includes("硬光盾壁"), true);
	assert.equal(cbHtml.includes("GMS 奇异核心奖励"), true);
	assert.equal(cbHtml.includes("&lt;b&gt;"), false);

	// 奇异装备分类（32 项：8 武器 / 23 系统 / 1 改装）
	run("scState.section = 'exotics';");
	const exoHtml = run("renderShowcase()");
	assert.equal(exoHtml.includes("晕眩瀑流炮"), true);
	assert.equal(exoHtml.includes("递归武装"), true);
	assert.equal(exoHtml.includes("“小步舞曲”虚拟人格"), true);
	assert.equal(exoHtml.includes("微境生态塑形弹"), true);
	assert.equal(exoHtml.includes("sc-mini-tbl"), true);
	assert.equal(exoHtml.includes("“实体”级主控单元"), true);
	assert.equal(exoHtml.includes("&lt;b&gt;"), false);

	// 驾驶员装备与星际宠物分类（14 项 + 自定义标签说明）
	run("scState.section = 'pilot_gear';");
	const gearHtml = run("renderShowcase()");
	assert.equal(gearHtml.includes("自定义规则标签：宠物"), true);
	assert.equal(gearHtml.includes("时景镜"), true);
	assert.equal(gearHtml.includes("虚空幼龙"), true);
	assert.equal(gearHtml.includes("微光狐"), true);

	// 原画大图 Lightbox + 搜索跨分类命中计数
	run("scState.section = 'frames'; scState.q = '棱镜'; scState.lightboxFrameId = 'sc_mf_nightingale';");
	const lbHtml = run("renderShowcase()");
	assert.equal(lbHtml.includes("id=\"scLightbox\""), true);
	assert.equal(lbHtml.includes("nightingale.png"), true);
	assert.equal(lbHtml.includes("has-hit"), true);
	run("scState.q = ''; scState.lightboxFrameId = '';");
});

test("Showcase Book #2 (Field Guide to Iridia 1.7.1) full data integrity & all 30 artworks verified on disk", () => {
	const counts = JSON.parse(run("JSON.stringify(window.LANCER_SHOWCASE.books.find(b => b.id === 'iridia').counts)"));
	assert.deepEqual(counts, {
		frames: 30,
		license_gear: 114,
		core_bonuses: 9,
		exotics: 18,
		exotic_weapons: 3,
		exotic_systems: 15,
		exotic_mods: 0,
		pilot_gear: 13,
		pets: 6,
		downtime_actions: 1,
		licenses: 0,
		talents: 4,
		manufacturers: 1,
		tags: 1,
		extra_rules: 0,
	});
	const byMaker = JSON.parse(run(`JSON.stringify(window.LANCER_SHOWCASE.books.find(b=>b.id==='iridia').frames.reduce((a,f)=>{a[f.source]=(a[f.source]||0)+1;return a;},{}))`));
	assert.deepEqual(byMaker, { IRIDIA: 22, "IPS-N": 2, SSC: 2, HORUS: 2, HA: 2 });

	// 校验全部 30 张伊瑞迪亚官方立绘存在且具备合法 PNG 或 JPEG 魔数头
	const imgs = JSON.parse(run("JSON.stringify(window.LANCER_SHOWCASE.books.find(b=>b.id==='iridia').frames.map(f => f.image))"));
	assert.equal(imgs.length, 30);
	for (const rel of imgs) {
		const abs = path.join(ROOT, rel);
		assert.equal(fs.existsSync(abs), true, `Missing Iridia artwork: ${rel}`);
		const hdr = fs.readFileSync(abs).subarray(0, 8);
		const isPng = hdr[0] === 137 && hdr[1] === 80 && hdr[2] === 78 && hdr[3] === 71;
		const isJpg = hdr[0] === 0xff && hdr[1] === 0xd8 && hdr[2] === 0xff;
		assert.equal(isPng || isJpg, true, `Invalid image header for ${rel}`);
	}
});

test("Showcase Book #2 (Iridia) renders all 30 dossiers (standalone/same-book/Big4 variants), talents, CBs, exotics, pilot gear & downtime cleanly", () => {
	// 切换至第 2 册《伊瑞迪亚实地指南 1.7.1》
	run("scState.bookId = 'iridia'; scState.section = 'frames'; scState.selectedFrameId = ''; scState.licRank = 0; scState.maker = ''; scState.role = ''; scState.faction = ''; scState.cbMaker = ''; scState.q = '';");
	const irInitHtml = run("renderShowcase()");
	// 全库汇总 KPI（3 册 / 55 机甲 / 22 核心奖励 / 4 天赋 / 50 奇异装备 / 27 装备与宠物）
	assert.equal(irInitHtml.includes("伊瑞迪亚实地指南 1.7.1"), true);
	assert.equal(irInitHtml.includes("伊瑞迪亚魔工坊"), true);
	assert.equal(irInitHtml.includes("#d234eb"), true);
	assert.equal(irInitHtml.includes("<b>3</b><span>收录册数</span>"), true);
	assert.equal(irInitHtml.includes("<b>55</b><span>展示机甲</span>"), true);
	assert.equal(irInitHtml.includes("<b>22</b><span>核心奖励</span>"), true);
	assert.equal(irInitHtml.includes("<b>4</b><span>驾驶员天赋</span>"), true);
	assert.equal(irInitHtml.includes("<b>50</b><span>奇异装备</span>"), true);
	assert.equal(irInitHtml.includes("<b>27</b><span>装备与宠物</span>"), true);

	// 逐台渲染伊瑞迪亚全部 30 台机甲档案，校验独立牌照(19)、同册变体(7)、四大巨头变体(4)均完整载入 6 件 I–III 级牌照装备，且零转义污染/裸标签
	const all30Ok = run(`(() => {
		const bk = scCurrentBook();
		if (bk.id !== 'iridia') return 'wrong-book';
		let ownCnt = 0, sameBookVarCnt = 0, coreVarCnt = 0;
		for (const f of bk.frames) {
			scState.selectedFrameId = f.id;
			scState.licRank = 0;
			const lic = scFrameLicenseData(f, bk);
			if (!lic || lic.ranks[1].length !== 2 || lic.ranks[2].length !== 2 || lic.ranks[3].length !== 2) return 'lic:' + f.id;
			if (!lic.inherited) ownCnt++;
			else if (f.base_frame_id.startsWith('ir_mf_')) sameBookVarCnt++;
			else coreVarCnt++;
			const html = renderShowcase();
			if (!html.includes(f.zh_name) || !html.includes(f.image) || !html.includes(f.core_system.name)) return 'missing:' + f.id;
			if (!html.includes('scLicenseSection') || !html.includes('牌照 I 级') || !html.includes('牌照 II 级') || !html.includes('牌照 III 级')) return 'licHtml:' + f.id;
			if (html.includes('&lt;b&gt;') || html.includes('&lt;p&gt;') || html.includes('tg_moff_') || html.includes('[射程 5]') || html.includes('[object Object]')) return 'bad-html:' + f.id;
			const txt = scFramePlainText(f, bk);
			if (!txt.includes(f.zh_name) || !txt.includes(f.core_system.name) || !txt.includes('牌照 I–III 级装备') || txt.includes('[object Object]')) return 'txt:' + f.id;
		}
		if (ownCnt !== 19 || sameBookVarCnt !== 7 || coreVarCnt !== 4) return 'split:' + ownCnt + '/' + sameBookVarCnt + '/' + coreVarCnt;
		return 'OK';
	})()`);
	assert.equal(all30Ok, "OK");

	// 抽检关键机制：阿斯特赖亚被动反应、龙息 3 模式、风暴之刃 3 模式、玫瑰枫蛾继承珠弄蝶、露娜/贞德高效反应核心、塞勒涅伴随无人机
	run("scState.selectedFrameId = 'ir_mf_astraea';");
	const astHtml = run("renderShowcase()");
	assert.equal(astHtml.includes("狂热者的干预"), true);
	assert.equal(astHtml.includes("无次数限制"), true);
	assert.equal(astHtml.includes("守护者之矛"), true);
	assert.equal(astHtml.includes("泽洛斯级 NHP"), true);

	run("scState.selectedFrameId = 'ir_mf_astraea-dragon';");
	const drgHtml = run("renderShowcase()");
	assert.equal(drgHtml.includes("沿用「阿斯特赖亚」牌照"), true);
	assert.equal(drgHtml.includes("3 种射击模式"), true);
	assert.equal(drgHtml.includes("1 层充能"), true);
	assert.equal(drgHtml.includes("3 层充能"), true);
	assert.equal(drgHtml.includes("符文盾"), true);

	run("scState.selectedFrameId = 'ir_mf_nemesis-champion';");
	const chpHtml = run("renderShowcase()");
	assert.equal(chpHtml.includes("风暴之刃"), true);
	assert.equal(chpHtml.includes("啸风架势"), true);
	assert.equal(chpHtml.includes("轰雷架势"), true);
	assert.equal(chpHtml.includes("炽电架势"), true);

	run("scState.selectedFrameId = 'ir_mf_rosy-maple';");
	const rmHtml = run("renderShowcase()");
	assert.equal(rmHtml.includes("沿用「珠弄蝶」牌照"), true);
	assert.equal(rmHtml.includes("面纱步枪"), true);
	assert.equal(rmHtml.includes("神经刺"), true);
	assert.equal(rmHtml.includes("绿洲墙"), true);
	assert.equal(rmHtml.includes("目标陷入受损状态，直到其下一回合结束。"), true);
	assert.equal(rmHtml.includes("[object Object]"), false);

	run("scState.selectedFrameId = 'ir_mf_jeanne';");
	const jnHtml = run("renderShowcase()");
	assert.equal(jnHtml.includes("沿用「拿破仑」牌照"), true);
	assert.equal(jnHtml.includes("高效（Efficient）"), true);
	assert.equal(jnHtml.includes("寰宇兼容"), true);

	run("scState.selectedFrameId = 'ir_mf_selene';");
	const selHtml = run("renderShowcase()");
	assert.equal(selHtml.includes("沿用「倪克斯」牌照"), true);
	assert.equal(selHtml.includes("伴随无人机"), true);
	assert.equal(selHtml.includes("HP 5 + 毅力"), true);

	// 伊瑞迪亚核心奖励（IRIDIA 6 + 常规 GMS 3，不可误标为 GMS 奇异核心奖励）
	run("scState.section = 'core_bonuses';");
	const irCbHtml = run("renderShowcase()");
	assert.equal(irCbHtml.includes("IRIDIA 伊瑞迪亚魔工坊"), true);
	assert.equal(irCbHtml.includes("喜马拉雅结构强化"), true);
	assert.equal(irCbHtml.includes("微光屏障"), true);
	assert.equal(irCbHtml.includes("GMS 奇异核心奖励"), false);

	// 驾驶员天赋（4 项 12 阶，含符文集 I–III 内建系统与白银百夫长互斥提示）
	run("scState.section = 'talents';");
	const talHtml = run("renderShowcase()");
	assert.equal(talHtml.includes("虔信者"), true);
	assert.equal(talHtml.includes("符文施法者"), true);
	assert.equal(talHtml.includes("符文集 I"), true);
	assert.equal(talHtml.includes("符文集 III"), true);
	assert.equal(talHtml.includes("内建天赋系统"), true);
	assert.equal(talHtml.includes("白银百夫长"), true);
	assert.equal(talHtml.includes("百手巨人"), true);
	assert.equal(talHtml.includes("结界塑形师"), true);
	assert.equal(talHtml.includes("收容圣盾"), true);
	assert.equal(talHtml.includes("&lt;b&gt;"), false);
	const talTxt = run("scItemPlainText('talent', scCurrentBook().talents[1], scCurrentBook())");
	assert.equal(talTxt.includes("符文施法者") && talTxt.includes("符文集 III"), true);

	// 奇异装备（3 武器 + 15 系统，含榴弹快速动作与震荡地雷）
	run("scState.section = 'exotics';");
	const irExoHtml = run("renderShowcase()");
	assert.equal(irExoHtml.includes("折射光刃"), true);
	assert.equal(irExoHtml.includes("弑神巢房"), true);
	assert.equal(irExoHtml.includes("以太长枪"), true);
	assert.equal(irExoHtml.includes("震荡榴弹"), true);
	assert.equal(irExoHtml.includes("射程 5 · 溅射 2"), true);
	assert.equal(irExoHtml.includes("地雷"), true);
	assert.equal(irExoHtml.includes("&lt;b&gt;"), false);

	// 驾驶员武器、装备、宠物与休整动作（参与圣礼）
	run("scState.section = 'pilot_gear';");
	const irGearHtml = run("renderShowcase()");
	assert.equal(irGearHtml.includes("参与圣礼"), true);
	assert.equal(irGearHtml.includes("PARTAKE IN LITURGY"), true);
	assert.equal(irGearHtml.includes("流变匕首"), true);
	assert.equal(irGearHtml.includes("威胁 1"), true);
	assert.equal(irGearHtml.includes("2 能量"), true);
	assert.equal(irGearHtml.includes("记忆小瓶"), true);
	assert.equal(irGearHtml.includes("忆视"), true);
	assert.equal(irGearHtml.includes("魂晶"), true);
	assert.equal(irGearHtml.includes("侏儒幻蜥"), true);
	assert.equal(irGearHtml.includes("沃拉克斯蜂"), true);
	const dtTxt = run("scItemPlainText('downtime', scCurrentBook().downtime_actions[0], scCurrentBook())");
	assert.equal(dtTxt.includes("参与圣礼") && dtTxt.includes("20+"), true);

	// 切回星海法典时状态复位且无残余 talents 页签错误
	run("scState.bookId = 'stellar_codex'; scState.section = 'talents';");
	const backHtml = run("renderShowcase()");
	assert.equal(backHtml.includes("星海法典 1.5.1"), true);
	assert.equal(run("scState.section"), "frames");
});

test("Showcase Book #3 (HORUS: Thy Hubris Manifest 2.0) full data integrity & all 6 PNG artworks verified on disk", () => {
	const counts = JSON.parse(run("JSON.stringify(window.LANCER_SHOWCASE.books.find(b => b.id === 'thy_hubris_manifest').counts)"));
	assert.deepEqual(counts, {
		frames: 5,
		license_gear: 6,
		core_bonuses: 0,
		exotics: 0,
		exotic_weapons: 0,
		exotic_systems: 0,
		exotic_mods: 0,
		pilot_gear: 0,
		pets: 0,
		downtime_actions: 0,
		licenses: 0,
		talents: 0,
		manufacturers: 0,
		tags: 3,
		extra_rules: 2,
	});
	const byMaker = JSON.parse(run(`JSON.stringify(window.LANCER_SHOWCASE.books.find(b=>b.id==='thy_hubris_manifest').frames.reduce((a,f)=>{a[f.source]=(a[f.source]||0)+1;return a;},{}))`));
	assert.deepEqual(byMaker, { HORUS: 5 });

	// 校验封面 + 5 台机甲 PNG 全部真实存在且具备合法 PNG 魔数头
	const imgs = JSON.parse(run("(() => { const b = window.LANCER_SHOWCASE.books.find(x => x.id === 'thy_hubris_manifest'); return JSON.stringify([b.cover_image, ...b.frames.map(f => f.image)]); })()"));
	assert.equal(imgs.length, 6);
	for (const rel of imgs) {
		const abs = path.join(ROOT, rel);
		assert.equal(fs.existsSync(abs), true, `Missing Thy Hubris Manifest artwork: ${rel}`);
		const hdr = fs.readFileSync(abs).subarray(0, 8);
		assert.deepEqual([...hdr], [137, 80, 78, 71, 13, 10, 26, 10], `Invalid PNG header for ${rel}`);
	}
});

test("Showcase Book #3 (Thy Hubris Manifest 2.0) renders intro/epigraph/credits, extra rules, all 5 HORUS dossiers, Draugr license, cross-manufacturer variants, search & copy cleanly", () => {
	run("scState.bookId = 'thy_hubris_manifest'; scState.section = 'frames'; scState.selectedFrameId = ''; scState.licRank = 0; scState.maker = ''; scState.role = ''; scState.faction = ''; scState.q = ''; scState.introOpen = true; scState.lightboxFrameId = '';");
	const thmInitHtml = run("renderShowcase()");
	// 简介卷首语、制作人员与无“0 个工场/派系”残留
	assert.equal(thmInitHtml.includes("荷鲁斯：傲慢显圣 2.0"), true);
	assert.equal(thmInitHtml.includes("0 个工场/派系"), false);
	assert.equal(thmInitHtml.includes("恶魔城"), true);
	assert.equal(thmInitHtml.includes("Porter “Cornylius” Botterud"), true);
	assert.equal(thmInitHtml.includes("@SinfullSaint"), true);
	assert.equal(thmInitHtml.includes("Cracking Catherine"), true);
	// 常驻附加规则条（感染 + 跨厂商变体规则）
	assert.equal(thmInitHtml.includes("sc-rules-strip"), true);
	assert.equal(thmInitHtml.includes("伤害：感染（INFECTION）"), true);
	assert.equal(thmInitHtml.includes("跨厂商变体骨架与牌照等级规则"), true);

	// 逐台渲染全部 5 台机甲档案，校验 1 套独立牌照（尸鬼）+ 4 台核心变体（鬼面蛾/珠弄蝶/萨拉丁/纳尔逊）均完整载入 6 件 I–III 级装备，零裸标签与错误转义
	const all5Ok = run(`(() => {
		const bk = scCurrentBook();
		if (bk.id !== 'thy_hubris_manifest') return 'wrong-book';
		let ownCnt = 0, varCnt = 0;
		for (const f of bk.frames) {
			scState.selectedFrameId = f.id;
			scState.licRank = 0;
			const lic = scFrameLicenseData(f, bk);
			if (!lic || lic.ranks[1].length !== 2 || lic.ranks[2].length !== 2 || lic.ranks[3].length !== 2) return 'lic:' + f.id;
			if (!lic.inherited) ownCnt++;
			else varCnt++;
			const html = renderShowcase();
			if (!html.includes(f.zh_name) || !html.includes(f.image) || !html.includes(f.core_system.name)) return 'missing:' + f.id;
			if (!html.includes('scLicenseSection') || !html.includes('牌照 I 级') || !html.includes('牌照 II 级') || !html.includes('牌照 III 级')) return 'licHtml:' + f.id;
			if (html.includes('&lt;b&gt;') || html.includes('&lt;p&gt;') || html.includes('tg_thm_') || html.includes('tg_heat_self') || html.includes('[object Object]')) return 'bad-html:' + f.id;
			const txt = scFramePlainText(f, bk);
			if (!txt.includes(f.zh_name) || !txt.includes(f.core_system.name) || !txt.includes('牌照 I–III 级装备') || txt.includes('[object Object]')) return 'txt:' + f.id;
		}
		if (ownCnt !== 1 || varCnt !== 4) return 'split:' + ownCnt + '/' + varCnt;
		return 'OK';
	})()`);
	assert.equal(all5Ok, "OK");

	// 尸鬼：专属 I–III 级牌照（注射钻机 重型长枪 受限4 / 瘟疫级 NHP 诛灭宿主 热度2（自身）/ 食腐兽 10 行诗 / 疫病 & 隔离检疫 & 扎根）
	run("scState.selectedFrameId = 'thm_mf_draugr';");
	const drHtml = run("renderShowcase()");
	assert.equal(drHtml.includes("专属牌照 I–III 级附带装备"), true);
	assert.equal(drHtml.includes("求生执念"), true);
	assert.equal(drHtml.includes("高效（Efficient）"), true);
	assert.equal(drHtml.includes("注射钻机"), true);
	assert.equal(drHtml.includes("重型长枪"), true);
	assert.equal(drHtml.includes("受限4"), true);
	assert.equal(drHtml.includes("瘟疫级 NHP"), true);
	assert.equal(drHtml.includes("Pestilence-Class NHP"), true);
	assert.equal(drHtml.includes("诛灭宿主"), true);
	assert.equal(drHtml.includes("热度2（自身）"), true);
	assert.equal(drHtml.includes("卑微君王，困此胎房"), true);
	assert.equal(drHtml.includes("抱病战鬼，食腐恶兽"), true);
	assert.equal(drHtml.includes("锚定固守"), true);
	assert.equal(drHtml.includes("孤立"), true);
	assert.equal(drHtml.includes("群聚"), true);
	assert.equal(drHtml.includes("4600"), true);
	// 验证复制文本包含独立牌照装备的动作与自身热度标签
	const drTxt = run("scFramePlainText(scCurrentBook().frames[0], scCurrentBook())");
	assert.equal(drTxt.includes("重型长枪") && drTxt.includes("诛灭宿主") && drTxt.includes("热度2（自身）") && drTxt.includes("锚定固守"), true);
	const pestTxt = run("scItemPlainText('system', scCurrentBook().frames[0].license_gear[5], scCurrentBook(), { isLicense: true })");
	assert.equal(pestTxt.includes("牌照装备") && pestTxt.includes("诛灭宿主") && pestTxt.includes("热度2（自身）"), true);

	// 报丧女妖：核心被动「被动 · 快速动作」、鬼面蛾继承牌照、跨厂商荷鲁斯变体说明、CM1 音频日志 & 苔藓博士报告
	run("scState.selectedFrameId = 'thm_mf_banshee';");
	const banHtml = run("renderShowcase()");
	assert.equal(banHtml.includes("沿用「鬼面蛾」牌照"), true);
	assert.equal(banHtml.includes("sc-lic-cross-note"), true);
	assert.equal(banHtml.includes("被动 · 快速动作"), true);
	assert.equal(banHtml.includes("苔藓博士"), true);
	assert.equal(banHtml.includes("数据日志恢复：CM1"), true);

	// 厄里倪厄斯：大小 1/2、核心被动「被动 · 反应 · 1/轮」、核心主动「主动 · 无需动作 · 1 CP」、高效核心、珠弄蝶继承牌照
	run("scState.selectedFrameId = 'thm_mf_erinyes';");
	const eriHtml = run("renderShowcase()");
	assert.equal(eriHtml.includes("沿用「珠弄蝶」牌照"), true);
	assert.equal(eriHtml.includes("被动 · 反应 · 1/轮"), true);
	assert.equal(eriHtml.includes("主动 · 无需动作 · 1 CP"), true);
	assert.equal(eriHtml.includes("DHIYED 观测"), true);
	assert.equal(eriHtml.includes("卡巴利亚-A-03"), true);

	// 克拉肯：大小 2、4 项骨架特性、萨拉丁继承牌照
	run("scState.selectedFrameId = 'thm_mf_kraken';");
	const krkHtml = run("renderShowcase()");
	assert.equal(krkHtml.includes("沿用「萨拉丁」牌照"), true);
	assert.equal(krkHtml.includes("共 4 项特性"), true);
	assert.equal(krkHtml.includes("无尽黑海"), true);
	assert.equal(krkHtml.includes("深潮教会"), true);

	// 纳克拉维：核心内建武器「强酸倾泻」（主冲击、爆发 1、? 能量、热度1（自身）且不重复显示副标题）、纳尔逊继承牌照
	run("scState.selectedFrameId = 'thm_mf_nuckelavee';");
	const nukHtml = run("renderShowcase()");
	assert.equal(nukHtml.includes("沿用「纳尔逊」牌照"), true);
	assert.equal(nukHtml.includes("强酸倾泻"), true);
	assert.equal(nukHtml.includes("<small>强酸倾泻</small>"), false);
	assert.equal(nukHtml.includes("主冲击"), true);
	assert.equal(nukHtml.includes("爆发 1"), true);
	assert.equal(nukHtml.includes("? 能量"), true);
	assert.equal(nukHtml.includes("热度1（自身）"), true);
	assert.equal(nukHtml.includes("亡者绝望抓挠之手"), true);

	// 搜索尸鬼牌照动作名（诛灭宿主 / 孤立 / 萎缩）可精准反查尸鬼
	assert.equal(run("scCurrentBook().frames.filter(f => scFrameMatchesQuery(f, ['诛灭宿主'], scCurrentBook())).map(f => f.slug).join()"), "draugr");
	assert.equal(run("scCurrentBook().frames.filter(f => scFrameMatchesQuery(f, ['孤立'], scCurrentBook())).map(f => f.slug).join()"), "draugr");
	assert.equal(run("scCurrentBook().frames.filter(f => scFrameMatchesQuery(f, ['萎缩'], scCurrentBook())).map(f => f.slug).join()"), "draugr");

	// Lightbox 在无 origin_faction 时不显示末尾多余的 " · "
	run("scState.lightboxFrameId = 'thm_mf_draugr';");
	const thmLbHtml = run("renderShowcase()");
	assert.equal(thmLbHtml.includes("<small>Draugr</small>"), true);
	assert.equal(thmLbHtml.includes("<small>Draugr · </small>"), false);
	run("scState.lightboxFrameId = ''; scState.introOpen = false;");
});

test("Legacy browser save containing migrated Stellar Codex IDs normalizes cleanly without crashing", () => {
	const realExoId = run("window.LANCER_EXOTICS.weapons[0].id");
	const warn = JSON.parse(run(`(() => {
		const w = [];
		const p = normalizePilot({
			name: '旧档测试员', ll: 6,
			coreBonuses: ['cb_sc_floratech_chassis', 'cb_auto_stabilizing_hardpoints'],
			exoticUnlocked: ['ms_exo_sc_void_emblem', ${JSON.stringify(realExoId)}],
			gear: { armor: '', weapons: ['', ''], items: ['pg_sc_chronoscope', '', ''], pet: 'pg_sc_pet_voidwyrm' },
			mechs: [{ name: '旧邦妮', frame: 'mf_sc_bonny', systems: ['ms_exo_sc_void_emblem'] }],
		}, w);
		return JSON.stringify({ frame: p.mechs[0].frame, cbs: p.coreBonuses, exo: p.exoticUnlocked, pet: p.gear.pet, warnCount: w.length });
	})()`));
	assert.equal(warn.frame, "mf_standard_pattern_i_everest");
	assert.deepEqual(warn.cbs, ["cb_auto_stabilizing_hardpoints"]);
	assert.deepEqual(warn.exo, [realExoId]);
	assert.equal(warn.pet, "");
	assert.equal(warn.warnCount >= 4, true);
});

console.log(`\ntest-showcase：${passed} 项检查全部通过`);

#!/usr/bin/env node
"use strict";
// 《格林父子公司》（Grimm & Sons 中文版）全链路自动化测试
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert/strict");

const ROOT = path.join(__dirname, "..");

function createRuntime(saved) {
	const storage = new Map(saved ? [["lancer-builder-v1", JSON.stringify(saved)]] : []);
	const el = () => ({ innerHTML: "", classList: { toggle() {}, add() {}, remove() {} }, querySelectorAll() { return []; }, value: "", style: {} });
	const elements = new Map();
	const ctx = vm.createContext({
		console, setTimeout, clearTimeout, Blob, URL,
		localStorage: { getItem: k => storage.get(k) || null, setItem: (k, v) => storage.set(k, v) },
		document: {
			body: el(),
			addEventListener() {},
			getElementById(id) { if (!elements.has(id)) elements.set(id, el()); return elements.get(id); },
			querySelectorAll() { return []; },
		},
		window: { scrollTo() {}, addEventListener() {} },
		navigator: {},
		confirm: () => true,
	});
	const files = [
		"assets/js/data.js",
		"assets/js/intercorp-data.js",
		"assets/js/tmt-data.js",
		"assets/js/liminal-space-data.js",
		"assets/js/gms-crisis-core-data.js",
		"assets/js/mfecane-data.js",
		"assets/js/dead-rings-data.js",
		"assets/js/grimm-sons-data.js",
		"assets/js/wfz-data.js",
		"assets/js/stellar-codex-data.js",
		"assets/js/frame-books.js",
		"assets/js/exotics-data.js",
		"assets/js/equipment-lore.js",
		"assets/js/wizard.js",
		"assets/js/cardexport.js",
		"assets/js/rules.js",
		"assets/js/glossary.js",
		"assets/js/ui.js",
		"assets/js/frame-catalog.js",
		"assets/js/system-library.js",
		"assets/js/battlemap.js",
		"assets/js/lore-codex.js",
		"assets/js/exotics.js",
		"assets/js/ux-upgrades.js",
		"assets/js/app.js",
		"assets/js/foundry-export.js",
	];
	for (const f of files) {
		vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
	}
	return code => vm.runInContext(code, ctx);
}

const run = createRuntime();
let passed = 0;
function test(name, fn) {
	try {
		fn();
		console.log("PASS", name);
		passed++;
	} catch (e) {
		console.error("FAIL", name, e);
		process.exitCode = 1;
	}
}

run(`
function fixture(ll = 0, frame = EVEREST) {
	const p = blankPilot();
	p.ll = ll;
	p.name = "格林测试";
	p.background = D.backgrounds[0].id;
	p.triggers = D.skills.slice(0, 4).map(s => ({ id: s.id, custom: "", val: 2 }));
	p.hase.hull = 2;
	p.talents = Object.fromEntries(D.talents.slice(0, 3).map(t => [t.id, 1]));
	p.mechs = [blankMech(frame)];
	db = { pilots: [p], current: p.id, ignoreLimits: false };
	return p;
}
var p = fixture(), m = p.mechs[0];
`);

test("Grimm & Sons bundle: G&S maker, 2 new tags (Exceed reused cleanly), 6 CBs, 10 frames, 61 mech items, Book #22", () => {
	assert.equal(run("D.manufacturers.length"), 16);
	assert.equal(run("D.frames.length"), 228);
	assert.equal(run("D.frame_books.length"), 24);
	assert.deepEqual({ ...run(`(() => {
		const mk = D.manufacturers.find(m => m.id === 'G&S');
		const gsFrames = D.frames.filter(f => f.book_id === 'grimm_sons');
		const gsCbs = D.core_bonuses.filter(c => c.source === 'G&S');
		const gsWeps = D.weapons.filter(w => w.pack === '格林父子公司');
		const gsSys = D.systems.filter(s => s.pack === '格林父子公司');
		const gsMods = D.mods.filter(md => md.pack === '格林父子公司');
		const exceedCount = getGlossary().list.filter(g => g.term === '过载X').length;
		const eachLic2 = gsFrames.every(f => [1, 2, 3].every(lv =>
			[...D.weapons, ...D.systems, ...D.mods].filter(x => x.license === f.name && x.license_level === lv).length === 2
		));
		return {
			makerOk: !!mk && mk.name === '格林父子公司' && Z.makers['G&S'] === '格林父子公司',
			framesLen: gsFrames.length,
			cbsLen: gsCbs.length,
			allCbZhOk: gsCbs.every(c => !!Z.cb[nk(c.name)]?.name) && plain('cb', CBS.cb_gs_clanners_pride) === '氏族之傲',
			wepsLen: gsWeps.length,
			sysLen: gsSys.length,
			modsLen: gsMods.length,
			tagsOk: !!TAGS.tg_gs_slide && !!TAGS.tg_gs_emplacement && !!TAGS.tg_dr_exceed && exceedCount === 1,
			booksOk: gsFrames.every(f => f.book_group === 'thirdparty' && f.official === false && f.pdf_page > 0),
			eachLic2,
		};
	})()`) }, {
		makerOk: true,
		framesLen: 10,
		cbsLen: 6,
		allCbZhOk: true,
		wepsLen: 19,
		sysLen: 38,
		modsLen: 4,
		tagsOk: true,
		booksOk: true,
		eachLic2: true,
	});
});

test("G&S Core Bonuses: 3-rank gating, Rockstansky Bulk non-stacking HP vs other CBs (stacks with systems), BENIMBLE +2 Speed", () => {
	assert.deepEqual({ ...run(`(() => {
		p = fixture(6); m = p.mechs[0];
		p.licenses = { mf_gs_john_henry: 2 };
		const lockedAt2 = !cbEligible(p, CBS.cb_gs_rockstansky_bulk, 1);
		p.licenses = { mf_gs_john_henry: 3 };
		const unlockedAt3 = cbEligible(p, CBS.cb_gs_rockstansky_bulk, 1);
		const baseHp = mechStats(p, m).hp;
		const baseSpd = mechStats(p, m).speed;
		// Rockstansky Bulk alone -> +2 HP
		p.coreBonuses = ['cb_gs_rockstansky_bulk'];
		const hpRockOnly = mechStats(p, m).hp;
		// Rockstansky Bulk + Personalizations (system +2 HP) -> +4 HP (stacks with systems!)
		m.systems = ['ms_personalizations'];
		const hpRockPlusSys = mechStats(p, m).hp;
		m.systems = [];
		// Rockstansky Bulk + IPS-N Reinforced Frame (+5 HP CB) -> +5 HP (does NOT stack +2 with other CB HP!)
		p.coreBonuses = ['cb_gs_rockstansky_bulk', 'cb_reinforced_frame'];
		const hpRockPlusRf = mechStats(p, m).hp;
		const bdRows = mechStatBreakdown(p, m).hp.rows.map(r => r[0]);
		// Rockstansky Bulk + DFG Reinforced Backup (+2 HP CB) -> +2 HP (does NOT stack!)
		p.coreBonuses = ['cb_gs_rockstansky_bulk', 'cb_ls_reinforced_backup'];
		const hpRockPlusDfg = mechStats(p, m).hp;
		// BENIMBLE Tread System -> +2 Speed
		p.coreBonuses = ['cb_gs_benimble_tread_system'];
		const spdBenimble = mechStats(p, m).speed;
		// BIGFOOT Impact Bracing -> Play Sheet Protocol bucket
		p.coreBonuses = ['cb_gs_bigfoot_impact_bracing'];
		const bigfootProto = collectActionSheet(p, m).protocol.some(a => a.title.includes('大脚怪') || a.body.includes('震地踏步'));
		return {
			lockedAt2,
			unlockedAt3,
			rockOnlyDelta: hpRockOnly - baseHp,
			rockPlusSysDelta: hpRockPlusSys - baseHp,
			rockPlusRfDelta: hpRockPlusRf - baseHp,
			rfBreakdownClean: bdRows.some(l => l.includes('强化骨架')) && !bdRows.some(l => l.includes('罗克斯坦斯基')),
			rockPlusDfgDelta: hpRockPlusDfg - baseHp,
			benimbleDelta: spdBenimble - baseSpd,
			bigfootProto,
		};
	})()`) }, {
		lockedAt2: true,
		unlockedAt3: true,
		rockOnlyDelta: 2,
		rockPlusSysDelta: 4,
		rockPlusRfDelta: 5,
		rfBreakdownClean: true,
		rockPlusDfgDelta: 2,
		benimbleDelta: 2,
		bigfootProto: true,
	});
});

test("John Henry integrated 2-profile Rail-Driver, Jack Efficient + Slide ext_rules, Noel Red Revenant 5+grit HP", () => {
	assert.deepEqual({ ...run(`(() => {
		// John Henry integrated Rail-Driver (2 profiles, not in general dropdown)
		p = fixture(4, 'mf_gs_john_henry'); m = p.mechs[0];
		const jhInt = integratedOf(FRAMES.mf_gs_john_henry, p, m);
		const rd = jhInt.find(x => x.id === 'mw_gs_rail_driver');
		const rdOrigin = weaponOrigin(WEAPONS.mw_gs_rail_driver).text;
		const rdNotAvail = !itemAvailable(fixture(0), WEAPONS.mw_gs_rail_driver);
		// Jack Efficient + Slide ext_rules
		const jackNote = extRulesNote(FRAMES.mf_gs_jack);
		const jackEff = !!FRAMES.mf_gs_jack.core_system.efficient && framePreviewHtml(p, FRAMES.mf_gs_jack).includes('高效 · 场景结束时返还 1 CP');
		// Noel Red Revenant dynamic HP: LL4 grit=2 -> 5+2=7
		p = fixture(4, 'mf_gs_noel'); m = p.mechs[0];
		STAT_CTX = makeStatCtx(p, m);
		const noelHtml = actsHtml(FRAMES.mf_gs_noel.core_system);
		STAT_CTX = {};
		// Bunyan BABE Drone & Jet Axe Knockback X
		const babeHtml = actsHtml(FRAMES.mf_gs_bunyan.core_system);
		const jetAxeTags = tagsPlain(WEAPONS.mw_gs_jet_axe.tags);
		return {
			rdIntegrated: !!rd && rd.profiles.length === 2 && !rd.source,
			rdOriginOk: rdOrigin.includes('约翰·亨利'),
			rdNotAvail,
			jackSlideNote: jackNote.includes('滑移') && jackNote.includes('高效'),
			jackEff,
			noelDynamicHp: noelHtml.includes('7 HP') && noelHtml.includes('赤色亡魂'),
			babeOk: babeHtml.includes('巴贝无人机') && babeHtml.includes('20 HP'),
			jetAxeKbX: jetAxeTags.includes('击退X') && jetAxeTags.includes('杀绝'),
		};
	})()`) }, {
		rdIntegrated: true,
		rdOriginOk: true,
		rdNotAvail: true,
		jackSlideNote: true,
		jackEff: true,
		noelDynamicHp: true,
		babeOk: true,
		jetAxeKbX: true,
	});
});

test("4 G&S Weapon Mods restrictions & added tags, 1-SP Anti-Hyperfauna Rifle, 2 AI systems, and 4 Grenade/Mine Curveball +2", () => {
	assert.deepEqual({ ...run(`(() => {
		p = fixture(6); m = p.mechs[0];
		p.licenses = { mf_gs_volk: 3, mf_gs_anansi: 3, mf_gs_orlando: 3, mf_gs_jack: 3, mf_gs_scheherazade: 3, mf_gs_dorothy: 3 };
		const bh = MODS.wm_gs_bushwhacker_underhook;
		const lb = MODS.wm_gs_labyrinth_bore_silencer;
		const rs = MODS.wm_gs_radar_shot;
		const br = MODS.wm_gs_belt_of_roland;
		const modsOk =
			canModify(WEAPONS.mw_tactical_melee_weapon, bh, {}, m) && !canModify(WEAPONS.mw_assault_rifle, bh, {}, m) &&
			canModify(WEAPONS.mw_assault_rifle, lb, {}, m) && !canModify(WEAPONS.mw_shotgun, lb, {}, m) &&
			canModify(WEAPONS.mw_assault_rifle, rs, {}, m) && canModify(WEAPONS.mw_shotgun, rs, {}, m) && !canModify(WEAPONS.mw_tactical_melee_weapon, rs, {}, m) &&
			canModify(WEAPONS.mw_tactical_melee_weapon, br, {}, m) && canModify(WEAPONS.mw_heavy_melee_weapon, br, {}, m) &&
			!canModify(WEAPONS.mw_tactical_knife, br, {}, m) && !canModify(WEAPONS.mw_assault_rifle, br, {}, m);
		const brProf = effectiveProfile(WEAPONS.mw_tactical_melee_weapon, null, br, p, m);
		const brThrown = brProf.tags.some(t => t.id === 'tg_thrown' && t.val === 5);
		// 1-SP Anti-Hyperfauna Rifle charges SP cleanly
		const sp0 = mechStats(p, m).spUsed;
		m.loadout.m2 = { slots: [{ w: 'mw_gs_anti_hyperfauna_rifle' }], link: '' };
		const ahrSpDelta = mechStats(p, m).spUsed - sp0;
		// 2 AI systems (Scathach Demi-Intellect & Dinazade NHP) enforce AI cap
		m.systems = ['ms_gs_scathach_demi_intellect', 'ms_gs_dinazade_nhp'];
		const aiOver = mechAiSummary(p, m).used === 2 && loadoutChecks(p, m).some(c => c[1].includes('AI 数量超限'));
		// Curveball +2 charges on all 4 G&S grenade/mine charge systems
		p.coreBonuses = ['cb_piof_curveball'];
		const chargeSystems = ['ms_gs_ardent_charges', 'ms_gs_trick_charges', 'ms_gs_sandstorm_charges', 'ms_gs_mirror_logic_charges'];
		const curveballOk = chargeSystems.every(id => {
			const s = SYSTEMS[id];
			const base = s.tags.find(t => t.id === 'tg_limited').val;
			const eff = limitedTags(s.tags, p, m, s).find(t => t.id === 'tg_limited').val;
			return eff === base + 2;
		});
		// Exceed tag on Molten Driver (1) and Shot-Saber (2)
		const exceedTagsOk = tagsPlain(WEAPONS.mw_gs_molten_driver.tags).includes('过载1') && tagsPlain(WEAPONS.mw_gs_shot_saber.tags).includes('过载2');
		return { modsOk, brThrown, ahrSpDelta, aiOver, curveballOk, exceedTagsOk };
	})()`) }, {
		modsOk: true,
		brThrown: true,
		ahrSpDelta: 1,
		aiOver: true,
		curveballOk: true,
		exceedTagsOk: true,
	});
});

test("v3.5 terminology clean, glossary highlights Slide/Emplacement/Exceed, and all 10 frames render end-to-end", () => {
	const raw = fs.readFileSync(path.join(ROOT, "assets/js/grimm-sons-data.js"), "utf8");
	for (const banned of ["定身", "眩晕", "震慑", "强韧", "攻击骰", "挂载位", "散弹枪", "勇气", "完全修理", "完全修复", "完整修复", "伙伴礼宾单元", "擒抱", "短休", "长休"]) {
		assert(!raw.includes(banned), `Found banned term "${banned}" in grimm-sons-data.js`);
	}
	assert.deepEqual({ ...run(`(() => {
		const terms = s => { const G = getGlossary(), out = []; G.re.lastIndex = 0; let m; while ((m = G.re.exec(s))) { const i = G.byIdx[m.findIndex((x, k) => k > 0 && x !== undefined) - 1]; if (i >= 0) out.push(G.list[i].term); } return out; };
		const hits = terms('获得滑移、阵地架设与过载2，可冲撞、擒拿或受身。');
		const glossaryOk = ['滑移', '阵地架设', '过载X', '冲撞', '擒拿', '受身'].every(t => hits.includes(t));
		const gsIds = D.frames.filter(f => f.book_id === 'grimm_sons').map(f => f.id);
		const renderAll = gsIds.length === 10 && gsIds.every(id => {
			p = fixture(6, id);
			db.ignoreLimits = true;
			const ok = renderMech(p).includes(frameName(FRAMES[id])) && renderPlaySheet(p).length > 0 && sheetText(p).length > 0;
			const fvtt = foundryPilotData(p);
			return ok && !!fvtt && fvtt.mechs.length === 1;
		});
		db.ignoreLimits = false;
		const gsLore = window.LANCER_LORE_CODEX.visibleLoreEntries({ cat: '', q: '格林父子', maker: '', src: '', ownedOnly: false, mergeShared: true }, p);
		const qlHit = quickLookupSearch('约翰·亨利', 'frame').some(x => x.id === 'mf_gs_john_henry') &&
			quickLookupSearch('山鲁佐德', 'frame').some(x => x.id === 'mf_gs_scheherazade') &&
			quickLookupSearch('罗克斯坦斯基', 'cb').some(x => x.id === 'cb_gs_rockstansky_bulk');
		return { glossaryOk, renderAll, loreCountOk: gsLore.length >= 10, qlHit };
	})()`) }, {
		glossaryOk: true,
		renderAll: true,
		loreCountOk: true,
		qlHit: true,
	});
});

console.log(`\ntest-grimm-sons：${passed} 项检查全部通过`);

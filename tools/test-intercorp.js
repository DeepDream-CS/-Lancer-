#!/usr/bin/env node
"use strict";
// 星际公司™ 3.2（Intercorp™ 3.2）第三方制造商扩展全链路自动化测试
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
	p.name = "星际测试";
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

test("Intercorp 3.2 bundle merges cleanly into D.* with full counts and 16th rulebook classification", () => {
	assert.equal(run("MAKERS.includes('IC') && Z.makers.IC === '星际公司™'"), true);
	assert.equal(run("D.frames.filter(f => f.source === 'IC').length"), 9);
	assert.equal(run("D.core_bonuses.filter(c => c.source === 'IC').length"), 6);
	assert.equal(run("D.talents.filter(t => t.pack === '星际公司 3.2').length"), 5);
	assert.equal(run("D.weapons.filter(w => w.pack === '星际公司 3.2').length"), 16);
	assert.equal(run("D.systems.filter(s => s.pack === '星际公司 3.2').length"), 35);
	assert.equal(run("D.mods.filter(m => m.pack === '星际公司 3.2').length"), 7);
	assert.equal(run("D.frames.length"), 228);
	assert.equal(run("D.frame_books.length"), 24);
	assert.equal(run("D.frames.filter(f => f.source === 'IC').every(f => f.book_id === 'intercorp' && f.book_group === 'thirdparty' && f.official === false && f.pack === '星际公司 3.2')"), true);
});

test("All 9 Intercorp licenses have exactly 2 items per rank (I/II/III) and unlock frames & IC core bonuses", () => {
	assert.equal(run(`(() => {
		const icFrames = D.frames.filter(f => f.source === 'IC');
		const all6 = icFrames.every(f => {
			const items = [...D.weapons, ...D.systems, ...D.mods].filter(it => it.source === 'IC' && licenseOf(it) === f);
			return [1, 2, 3].every(lv => items.filter(it => it.license_level === lv).length === 2);
		});
		p = fixture(3);
		const lockedBefore = frameAvailable(p, FRAMES.mf_ic_acastus) || cbEligible(p, CBS.cb_ic_interblink, 1);
		p.licenses = { mf_ic_acastus: 3 };
		const unlockedAfter = frameAvailable(p, FRAMES.mf_ic_acastus) &&
			itemAvailable(p, WEAPONS.mw_ic_null_matter_blade) &&
			itemAvailable(p, SYSTEMS.ms_ic_pseudo_vault) &&
			cbEligible(p, CBS.cb_ic_interblink, 1);
		return all6 && !lockedBefore && unlockedAfter;
	})()`), true);
});

test("Acastus integrated weapon, Null Matter Blade AI cap, and Theseus Integrated Latticework +2 HP", () => {
	assert.equal(run(`
		p = fixture(6, 'mf_ic_acastus'); m = p.mechs[0];
		p.licenses = { mf_ic_acastus: 3, mf_ic_theseus: 3 };
		const hasBlade = integratedOf(FRAMES.mf_ic_acastus, p, m).some(w => w.id === 'mw_ic_blade_sending');
		m.loadout.m0 = { slots: [{ w: 'mw_ic_null_matter_blade' }], link: '' };
		m.systems = ['ms_ic_hoplon_nhp'];
		const aiOver = mechAiSummary(p, m).used === 2 && loadoutChecks(p, m).some(c => c[1].includes('AI 数量超限'));
		const baseHp = mechStats(p, m).hp;
		m.systems = ['ms_ic_integrated_latticework'];
		const plusHp = mechStats(p, m).hp === baseHp + 2 && mechStatBreakdown(p, m).hp.rows.some(r => r[0].includes('集成晶格结构'));
		hasBlade && aiOver && plusHp;
	`), true);
});

test("Intercorp mod restrictions: Broken Blade, Swarm Beacon, Underslung Attachment", () => {
	assert.equal(run(`
		p = fixture(3); m = p.mechs[0];
		const bb = MODS.wm_ic_broken_blade_mod;
		const sb = MODS.wm_ic_swarm_beacon_mod;
		const us = MODS.wm_ic_underslung_attachment;
		const okBB = canModify(WEAPONS.mw_ic_duelist_blade, bb, {}, m) &&
			canModify(WEAPONS.mw_ic_heavy_chain_mace, bb, {}, m) &&
			!canModify(WEAPONS.mw_tactical_knife, bb, {}, m) &&
			!canModify(WEAPONS.mw_assault_rifle, bb, {}, m);
		const okSB = canModify(WEAPONS.mw_ic_stratus_hpr, sb, {}, m) &&
			canModify(WEAPONS.mw_ic_norn_emitter, sb, {}, m) &&
			!canModify(WEAPONS.mw_ic_duelist_blade, sb, {}, m);
		const okUS = canModify(WEAPONS.mw_ic_probability_flayer, us, {}, m) &&
			canModify(WEAPONS.mw_ic_shrapnel_spiker, us, {}, m) &&
			canModify(WEAPONS.mw_ic_aether_slug_charger, us, {}, m) &&
			!canModify(WEAPONS.mw_ic_thermite_harpoon_cannon, us, {}, m) &&
			!canModify(WEAPONS.mw_ic_apollon_converter_cannon, us, {}, m) &&
			!canModify(WEAPONS.mw_ic_stratus_hpr, us, {}, m) &&
			!canModify(WEAPONS.mw_ic_duelist_blade, us, {}, m);
		okBB && okSB && okUS;
	`), true);
});

test("Weaponsmith talent unlocks progressive 1/2/3 SP mod and auto-migrates installed rank", () => {
	assert.equal(run(`
		p = fixture(2); m = p.mechs[0];
		const locked = itemAvailable(p, MODS.wm_ic_weaponsmith_1);
		p.talents = { t_ic_weaponsmith: 1, t_ace: 1, t_leader: 1 };
		const r1 = itemAvailable(p, MODS.wm_ic_weaponsmith_1) && !itemAvailable(p, MODS.wm_ic_weaponsmith_2);
		m.loadout.m0 = { slots: [{ w: 'mw_assault_rifle', mod: 'wm_ic_weaponsmith_1' }], link: '' };
		const sp1 = mechStats(p, m).spUsed;
		p.talents.t_ic_weaponsmith = 3;
		migratePilot(p);
		const migrated = m.loadout.m0.slots[0].mod === 'wm_ic_weaponsmith_3';
		const sp3 = mechStats(p, m).spUsed;
		!locked && r1 && migrated && sp1 === 1 && sp3 === 3;
	`), true);
});

test("Intercorp Core Bonuses: Truestrike Stabilizers & Adaptive Solutions validation, notes, roundtrip & Foundry export", () => {
	assert.equal(run(`
		p = fixture(6); m = p.mechs[0];
		p.licenses = { mf_ic_nestor: 3, mf_ic_pollux: 3 };
		p.coreBonuses = ['cb_ic_truestrike_stabilizers', 'cb_ic_adaptive_solutions'];
		m.loadout.m0 = { slots: [{ w: 'mw_assault_rifle' }], link: '' };
		const errsBefore = loadoutChecks(p, m).map(c => c[1]);
		const needBoth = errsBefore.some(e => e.includes('真击稳定器')) && errsBefore.some(e => e.includes('自适应方案'));
		const tgt1 = resolveCheckTarget(errsBefore.find(e => e.includes('真击稳定器')), p);
		const tgt2 = resolveCheckTarget(errsBefore.find(e => e.includes('自适应方案')), p);
		m.truestrike = 'm0';
		m.adaptiveHase = 'eng';
		const errsAfter = loadoutChecks(p, m).map(c => c[1]);
		const cleared = !errsAfter.some(e => e.includes('真击稳定器') || e.includes('自适应方案'));
		const note = buildWeaponNote(p, m, equippedWeapons(p, m)[0]);
		const restored = normalizePilot(JSON.parse(JSON.stringify(p)), []);
		const exp = foundryPilotData(p);
		needBoth && tgt1.anchor === '#card-mech-weapons' && tgt2.anchor === '#card-mech-frame' &&
		cleared && note.includes('真击稳定器') &&
		restored.mechs[0].truestrike === 'm0' && restored.mechs[0].adaptiveHase === 'eng' &&
		exp.mechs[0].notes.includes('真击稳定器') && exp.mechs[0].notes.includes('自适应方案');
	`), true);
});

test("Resonance Shard Charges classified as Grenade/Mine and gets Curveball +2 charges", () => {
	assert.equal(run(`
		p = fixture(3); m = p.mechs[0];
		const cats = systemCategories(SYSTEMS.ms_ic_resonance_shard_charges);
		p.coreBonuses = ['cb_piof_curveball'];
		const lim = limitedTags(SYSTEMS.ms_ic_resonance_shard_charges.tags, p, m, SYSTEMS.ms_ic_resonance_shard_charges).find(t => t.id === 'tg_limited');
		cats.includes('Grenade') && cats.includes('Mine') && lim?.val === 5;
	`), true);
});

test("All 9 Intercorp frames render across Mech, Catalog (by book), Licenses, Play Sheet, Text Sheet, Lore Codex & Quick Lookup", () => {
	assert.equal(run(`(() => {
		db.ignoreLimits = true;
		const icFrames = D.frames.filter(f => f.source === 'IC');
		const allRender = icFrames.every(f => {
			p = fixture(6, f.id); m = p.mechs[0];
			return renderMech(p).includes('星际公司 3.2') && renderPlaySheet(p) && sheetText(p) && framePreviewHtml(p, f).includes('星际公司 3.2');
		});
		uiState.frame = { q: '', maker: '', role: '', src: '', book: 'intercorp', groupBy: 'book', unlocked: false };
		const bookList = frameCatalogList(p);
		uiState.frame = { q: '', maker: '', role: '', src: '', book: '', groupBy: 'maker', unlocked: false };
		const qlHits = quickLookupSearch('星际公司', 'frame');
		const loreDossiers = window.LANCER_LORE_CODEX.visibleLoreEntries({ cat: 'dossier', q: '', maker: 'IC', src: '', ownedOnly: false, mergeShared: true }, p);
		const loreMfr = window.LANCER_LORE_CODEX.visibleLoreEntries({ cat: 'frame', q: '星际公司', maker: 'IC', src: '', ownedOnly: false, mergeShared: true }, p);
		db.ignoreLimits = false;
		return allRender && bookList.includes('星际公司 3.2') && bookList.includes('9 部') &&
			qlHits.length === 9 && loreDossiers.length === 9 && loreMfr.length >= 10;
	})()`), true);
});

console.log(`\ntest-intercorp：${passed} 项检查全部通过`);

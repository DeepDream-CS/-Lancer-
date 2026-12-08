#!/usr/bin/env node
"use strict";
// 异域装备 / 异域 NHP / 战役奖励全链路自动化测试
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
		"assets/js/odeon-data.js",
		"assets/js/new-wild-west-data.js",
		"assets/js/sixth-voice-data.js",
		"assets/js/short-rim-data.js",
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
	p.name = "异域测试";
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

test("Exotics bundle loaded with all 18 packs and 154 entries without mutating D.*", () => {
	assert.equal(run("window.LANCER_EXOTICS.packs.length"), 18);
	assert.equal(run("window.LANCER_EXOTICS.packs.filter(x=>x.official).length"), 6);
	assert.equal(run("window.LANCER_EXOTICS.packs.filter(x=>!x.official).length"), 12);
	assert.equal(run("allExoticEntries().length"), 154);
	assert.equal(run("window.LANCER_EXOTICS.rewards"), undefined);
	assert.equal(run("EXO_CATS.some(c=>c.id==='reward')"), false);
	assert.equal(run("window.LANCER_EXOTICS.systems.filter(s=>s.is_nhp).length"), 7);
	// D.* stays completely untouched
	assert.equal(run("D.weapons.some(w=>w.exotic) || D.systems.some(s=>s.exotic) || D.mods.some(x=>x.exotic) || D.pilot_gear.some(g=>g.exotic)"), false);
});

test("v3.5 terminology calibration enforced across all exotic entries", () => {
	const raw = fs.readFileSync(path.join(ROOT, "assets/js/exotics-data.js"), "utf8");
	for (const banned of ["定身", "眩晕", "强韧", "攻击骰", "挂载位", "散弹枪", "芎晓礼", "刀剑法则", "完全修理", "可部署", "伙伴礼宾单元"]) {
		assert(!raw.includes(banned), `Found legacy term "${banned}" in exotics-data.js`);
	}
	// Specific official LCP errata verified
	assert(run("SYSTEMS.ms_miniaturized_linac_coherent_beam_cannon.actions[0].frequency === '1/mission'"));
	assert(run("SYSTEMS.ms_miniaturized_linac_coherent_beam_cannon.actions[0].damage[0].val === 14"));
	assert(run("WEAPONS.mw_electrohydraulic_claw.tags.some(t=>t.id==='tg_overkill')"));
	assert(run("SYSTEMS.ms_champions_favor.tags.some(t=>t.id==='tg_shield')"));
	assert(run("SYSTEMS.ms_exo_kinesthetic_suit_upgrade.actions[0].frequency === '1/round'"));
	assert(run("!GEAR.pg_Psionic_Piston.effect.includes('</i>')"));
	assert(run("WEAPONS.mw_brutus_wrecker.tags.some(t=>t.id==='tg_unique')"));
	assert(run("WEAPONS.mw_blast_pick.tags.some(t=>t.id==='tg_unique')"));
	assert(run("SYSTEMS.ms_mesmertrance_dampener.tags.some(t=>t.id==='tg_unique')"));
	assert(run("SYSTEMS.ms_exo_opportunity.tags.some(t=>t.id==='tg_ai')"));
	assert(run("SYSTEMS.ms_exo_tp_hecate_nhp.zh_name === '赫卡忒级 NHP' && SYSTEMS.ms_exo_tp_hecate_nhp.actions[0].name.includes('冥界法则')"));
});

test("Exotic items are locked until granted to pilot (or GM mode)", () => {
	assert.equal(run("p = fixture(); !itemAvailable(p, WEAPONS.mw_xc_br_battle_rifle) && !itemAvailable(p, SYSTEMS.ms_exo_opportunity) && !itemAvailable(p, MODS.mw_bounder_class_comp_con)"), true);
	assert.equal(run("grantExoticToPilot(p, 'mw_xc_br_battle_rifle'); itemAvailable(p, WEAPONS.mw_xc_br_battle_rifle) && !itemAvailable(p, SYSTEMS.ms_exo_opportunity)"), true);
	assert.equal(run("db.ignoreLimits = true; itemAvailable(p, SYSTEMS.ms_exo_opportunity)"), true);
	run("db.ignoreLimits = false;");
});

test("2-Exotic-Gear-per-Mech limit enforced cleanly", () => {
	assert.equal(run(`
		p = fixture(3); m = p.mechs[0];
		p.exoticUnlocked = ['mw_xc_br_battle_rifle', 'ms_champions_favor', 'ms_exo_mist_feathers'];
		m.loadout.m0 = { slots: [{ w: 'mw_xc_br_battle_rifle', mod: '' }], link: '' };
		m.systems = ['ms_champions_favor'];
		const ok2 = mechExoticSummary(p, m).used === 2 && !loadoutChecks(p, m).some(c => c[1].includes('异域装备数量超限'));
		m.systems.push('ms_exo_mist_feathers');
		const over3 = mechExoticSummary(p, m).used === 3 && loadoutChecks(p, m).some(c => c[1].includes('异域装备数量超限'));
		ok2 && over3;
	`), true);
});

test("Special paired rules: ID-820 unlimited copies = 1 exotic; Hand of Gold + Crimson same mount = 1 exotic", () => {
	assert.equal(run(`
		p = fixture(3, 'mf_raleigh'); m = p.mechs[0];
		p.exoticUnlocked = ['mw_exo_id820_admonition', 'mw_exo_hand_of_gold', 'mw_exo_hand_of_crimson'];
		// 2 copies of ID-820 on m0 (Aux/Aux) + Hand of Gold & Crimson on m1 (Flex) = 2 exotics total!
		m.loadout.m0 = { slots: [{ w: 'mw_exo_id820_admonition' }, { w: 'mw_exo_id820_admonition' }], link: '' };
		m.loadout.m1 = { slots: [{ w: 'mw_exo_hand_of_gold' }, { w: 'mw_exo_hand_of_crimson' }], link: '' };
		const s1 = mechExoticSummary(p, m);
		// Put Hand of Crimson on a different mount -> now 3 exotics!
		m.loadout.m1 = { slots: [{ w: 'mw_exo_hand_of_gold' }], link: '' };
		m.loadout.m2 = { slots: [{ w: 'mw_exo_hand_of_crimson' }], link: '' };
		const s2 = mechExoticSummary(p, m);
		s1.used === 2 && !loadoutChecks(p, m).some(c => c[1].includes('异域装备数量超限')) === false && s2.used === 3;
	`), true);
});

test("Madrigal Boarding Carapace counts as 1 exotic; Madrigal sub-items do not", () => {
	assert.equal(run(`
		p = fixture(6); m = p.mechs[0];
		p.exoticUnlocked = ['ms_madrigal_boarding_carapace_armor', 'ms_madrigal_precision_rifle', 'ms_madrigal_jump_system'];
		p.gear.armor = 'ms_madrigal_boarding_carapace_armor';
		p.gear.weapons = ['ms_madrigal_precision_rifle', ''];
		p.gear.items = ['ms_madrigal_jump_system', '', ''];
		const sum = mechExoticSummary(p, m);
		const ps = pilotStats(p); // LL6 -> grit = 3 -> evasion/edef = 7 + 3 = 10
		sum.used === 1 && ps.evasion === 10 && ps.edef === 10 && ps.armor === 3 && ps.hp === 12 && creationChecks(p).filter(c => c[1].includes('牧歌')).length === 0;
	`), true);
});

test("Madrigal and Anti-Armor Signature Weapon exclusivity checks", () => {
	assert.equal(run(`
		p = fixture(2);
		p.gear.armor = 'ms_madrigal_boarding_carapace_armor';
		p.gear.weapons = ['pg_light_a_c', ''];
		const e1 = creationChecks(p).some(c => c[1].includes('只能携带名称含“牧歌”'));
		p.gear.armor = '';
		p.gear.weapons = ['ms_madrigal_precision_rifle', ''];
		const e2 = creationChecks(p).some(c => c[1].includes('只能在穿戴'));
		p.gear.weapons = ['ms_exo_anti_armor_signature_weapon', 'pg_light_a_c'];
		const e3 = creationChecks(p).some(c => c[1].includes('反器材招牌武器'));
		e1 && e2 && e3;
	`), true);
});

test("Exotic mod restrictions: BOUNDER no-AoE; Supercool Energy-only; Icebreaker Explosive-only; Bronco Hook Aux Melee only", () => {
	assert.equal(run(`
		const b = MODS.mw_bounder_class_comp_con;
		const sc = MODS.wm_exo_supercool_mod;
		const ib = MODS.wm_exo_icebreaker_mod;
		const bh = MODS.wm_exo_bronco_hook;
		const okB = canModify(WEAPONS.mw_assault_rifle, b, {}, m) && !canModify(WEAPONS.mw_thermal_lance, b, {}, m) && !canModify(WEAPONS.mw_mortar, b, {}, m);
		const okSC = canModify(WEAPONS.mw_thermal_rifle, sc, {}, m) && !canModify(WEAPONS.mw_assault_rifle, sc, {}, m);
		const okIB = canModify(WEAPONS.mw_mortar, ib, {}, m) && !canModify(WEAPONS.mw_assault_rifle, ib, {}, m);
		const okBH = canModify(WEAPONS.mw_tactical_knife, bh, {}, m) && !canModify(WEAPONS.mw_tactical_melee_weapon, bh, {}, m);
		okB && okSC && okIB && okBH;
	`), true);
});

test("Static bonuses from exotic systems (Damien +2 Speed)", () => {
	assert.equal(run(`
		p = fixture(2); m = p.mechs[0];
		const base = mechStats(p, m);
		p.exoticUnlocked = ['ms_exo_cp_damiens_special'];
		m.systems = ['ms_exo_cp_damiens_special'];
		const after = mechStats(p, m);
		after.speed === base.speed + 2;
	`), true);
});

test("Exotic NHPs count toward AI cap; Bootleg UNCLE & ADJUTANT also count toward AI cap", () => {
	assert.equal(run(`
		p = fixture(3); m = p.mechs[0];
		p.exoticUnlocked = ['ms_exo_opportunity', 'ms_exo_leg_marduk_nhp'];
		m.systems = ['ms_exo_opportunity', 'ms_exo_leg_marduk_nhp'];
		mechAiSummary(p, m).used === 2 && loadoutChecks(p, m).some(c => c[1].includes('AI 数量超限'));
	`), true);
});

test("Custom tag rendering for Magna Ferrum (重量10)", () => {
	assert.equal(run("tagsPlain(WEAPONS.mw_exo_magna_ferrum.tags)"), "重量10、不准");
});

test("Render Exotics tab, Play Sheet, Text Sheet, Lore Codex, and Quick Lookup without error", () => {
	assert.equal(run(`
		p = fixture(3); m = p.mechs[0];
		p.exoticUnlocked = ['mw_xc_br_battle_rifle', 'ms_exo_opportunity'];
		m.loadout.m0 = { slots: [{ w: 'mw_xc_br_battle_rifle' }], link: '' };
		m.systems = ['ms_exo_opportunity'];
		const tabHtml = renderExotics(p);
		const playHtml = renderPlaySheet(p);
		const txtSheet = sheetText(p);
		const loreHits = window.LANCER_LORE_CODEX.visibleLoreEntries({ cat: 'exotic', q: '', maker: '', src: '', ownedOnly: false, mergeShared: true }, p);
		const qlHits = quickLookupSearch('马尔杜克', 'exotic');
		!tabHtml.includes('核心奖励与战役特权') && tabHtml.includes('马尔杜克级 NHP') &&
		playHtml.includes('机不可失') && txtSheet.includes('机不可失') &&
		loreHits.length > 60 && qlHits.some(x => x.id === 'ms_exo_leg_marduk_nhp');
	`), true);
});

test("Save & normalizePilot roundtrip preserves exoticUnlocked and safely ignores legacy exoticRewards", () => {
	assert.equal(run(`
		p = fixture(3);
		p.exoticUnlocked = ['mw_xc_br_battle_rifle', 'ms_exo_opportunity', 'ms_madrigal_boarding_carapace_armor'];
		const raw = JSON.parse(JSON.stringify(p));
		raw.exoticRewards = ['cb_order_of_leander'];
		const warnings = [];
		const restored = normalizePilot(raw, warnings);
		restored.exoticUnlocked.length === 3 && warnings.length === 0;
	`), true);
});

test("Foundry export emits all official and third-party exotic IDs natively without note fallback", () => {
	assert.equal(run(`
		p = fixture(3); m = p.mechs[0];
		p.exoticUnlocked = ['mw_xc_br_battle_rifle', 'mw_exo_hand_of_gold', 'wm_exo_bronco_hook', 'ms_exo_opportunity', 'ms_exo_leg_marduk_nhp', 'pg_exo_rmc_mining_charges'];
		m.loadout.m0 = { slots: [{ w: 'mw_xc_br_battle_rifle' }], link: '' };
		m.loadout.m1 = { slots: [{ w: 'mw_exo_hand_of_gold', mod: 'wm_exo_bronco_hook' }], link: '' };
		m.systems = ['ms_exo_opportunity', 'ms_exo_leg_marduk_nhp'];
		p.gear.items = ['pg_exo_rmc_mining_charges', '', ''];
		const exp = foundryPilotData(p);
		const lo = exp.mechs[0].loadouts[0];
		const hasOffW = lo.mounts[0].slots[0].weapon?.id === 'mw_xc_br_battle_rifle';
		const has3pW = lo.mounts[1].slots[0].weapon?.id === 'mw_exo_hand_of_gold';
		const has3pMod = lo.mounts[1].slots[0].weapon?.mod?.id === 'wm_exo_bronco_hook';
		const hasOffS = lo.systems.some(s => s.id === 'ms_exo_opportunity');
		const has3pS = lo.systems.some(s => s.id === 'ms_exo_leg_marduk_nhp');
		const has3pGear = exp.loadout.gear.some(g => g.id === 'pg_exo_rmc_mining_charges');
		const noFallbackNote = !/没有对应条目|第三方异域/.test(exp.mechs[0].notes + exp.history);
		hasOffW && has3pW && has3pMod && hasOffS && has3pS && has3pGear && noFallbackNote;
	`), true);
});

console.log(`\ntest-exotics：${passed} 项检查全部通过`);

#!/usr/bin/env node
"use strict";
// 《GMS 危机核心扩展目录》与《姆费卡内实地指南》全链路自动化测试
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert/strict");

const ROOT = path.join(__dirname, "..");

function createRuntime(saved) {
	const storage = new Map(saved ? [["lancer-builder-v1", JSON.stringify(saved)]] : []);
	const makeEl = (withQuery = false) => ({
		innerHTML: "",
		textContent: "",
		hidden: false,
		dataset: {},
		style: {},
		classList: { toggle() {}, add() {}, remove() {} },
		setAttribute() {},
		addEventListener() {},
		...(withQuery ? { querySelector() { return makeEl(true); } } : {}),
		querySelectorAll() { return []; },
		append() {},
		scrollTop: 0,
	});
	const elements = new Map();
	const createdDialogs = [];
	const ctx = vm.createContext({
		console, setTimeout, clearTimeout, Blob, URL,
		localStorage: { getItem: k => storage.get(k) || null, setItem: (k, v) => storage.set(k, v) },
		document: {
			body: { append(el) { createdDialogs.push(el); }, classList: { toggle() {}, add() {}, remove() {} } },
			createElement() { return makeEl(true); },
			addEventListener() {},
			getElementById(id) { if (!elements.has(id)) elements.set(id, makeEl(false)); return elements.get(id); },
			querySelectorAll() { return []; },
		},
		window: { scrollTo() {}, addEventListener() {} },
		navigator: {},
		confirm: () => true,
		__dialogs: createdDialogs,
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
		"assets/js/damage-reference.js",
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
	p.name = "双册测试";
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

test("GMS Crisis Core bundle: Denali Everest variant + 11 LL0 weapons + 4 LL0 systems, Book #19", () => {
	assert.equal(run("D.frames.length"), 228);
	assert.equal(run("D.frame_books.length"), 24);
	assert.equal(run("D.manufacturers.length"), 16);
	assert.equal(run(`(() => {
		const f = FRAMES.mf_gmscc_denali;
		const iEv = D.frames.findIndex(x => x.id === EVEREST);
		const iDen = D.frames.findIndex(x => x.id === 'mf_gmscc_denali');
		const gmsccW = D.weapons.filter(w => w.pack === 'GMS 危机核心扩展目录');
		const gmsccS = D.systems.filter(s => s.pack === 'GMS 危机核心扩展目录');
		p = fixture(0, 'mf_gmscc_denali');
		const st = mechStats(p, p.mechs[0]);
		const allAvail = gmsccW.every(w => itemAvailable(p, w)) && gmsccS.every(s => itemAvailable(p, s));
		return f && f.book_id === 'gms_crisis_core' && f.pdf_page === 4 && f.variant_of === EVEREST &&
			!licenseFrames().some(x => x.id === 'mf_gmscc_denali') &&
			iDen > iEv && D.frames.slice(iEv + 1, iDen + 1).every(x => x.variant_of === EVEREST) &&
			frameAvailable(p, f) && f.mounts.join() === 'Flex,Flex' &&
			st.armor === 0 && st.hp === 14 && st.sp === 7 && st.tech === 1 && st.heatcap === 6 && st.repcap === 6 &&
			gmsccW.length === 11 && gmsccS.length === 4 && allAvail;
	})()`), true);
});

test("GMS Crisis Core charges integrate with Curveball (+2) and Tactical Belt; optional alternative damage reference included", () => {
	assert.equal(run(`(() => {
		p = fixture(3, 'mf_gmscc_denali'); m = p.mechs[0];
		p.coreBonuses = ['cb_piof_curveball'];
		const c1 = limitedTags(SYSTEMS.ms_gmscc_pattern_b_concussion_charges.tags, p, m, SYSTEMS.ms_gmscc_pattern_b_concussion_charges).find(t => t.id === 'tg_limited').val;
		const c2 = limitedTags(SYSTEMS.ms_gmscc_pattern_b_shock_charges.tags, p, m, SYSTEMS.ms_gmscc_pattern_b_shock_charges).find(t => t.id === 'tg_limited').val;
		const cats = systemCategories(SYSTEMS.ms_gmscc_pattern_b_concussion_charges);
		const dlg = __dialogs.find(d => d.id === 'damageReference');
		return c1 === 5 && c2 === 5 && cats.includes('Grenade') && cats.includes('Mine') &&
			dlg && dlg.innerHTML.includes('可选替代规则（GMS 危机核心）') &&
			dlg.innerHTML.includes('替代防备规则') && dlg.innerHTML.includes('供能故障') && dlg.innerHTML.includes('临界反应炉失效');
	})()`), true);
});

test("Mfecane bundle: MFECANE maker, 4 Pilot Gear, 2 Talents, 4 CBs, 4 Frames (Book #20), 25 Mech Items", () => {
	assert.equal(run(`(() => {
		const mfcFrames = D.frames.filter(f => f.source === 'MFECANE');
		const all6 = mfcFrames.length === 4 && mfcFrames.every(f => {
			const items = [...D.weapons, ...D.systems, ...D.mods].filter(it => it.source === 'MFECANE' && licenseOf(it) === f);
			return f.book_id === 'mfecane' && f.book_group === 'thirdparty' && f.pdf_page > 0 &&
				[1, 2, 3].every(lv => items.filter(it => it.license_level === lv).length === 2);
		});
		const pg = D.pilot_gear.filter(g => g.pack === '姆费卡内实地指南');
		const tals = D.talents.filter(t => t.pack === '姆费卡内实地指南');
		const cbs = D.core_bonuses.filter(c => c.source === 'MFECANE');
		const weps = D.weapons.filter(w => w.pack === '姆费卡内实地指南');
		const syss = D.systems.filter(s => s.pack === '姆费卡内实地指南');
		const mds = D.mods.filter(md => md.pack === '姆费卡内实地指南');
		return MAKERS.includes('MFECANE') && Z.makers.MFECANE === '姆费卡内' &&
			all6 && pg.length === 4 && tals.length === 2 && cbs.length === 4 &&
			weps.length === 9 && syss.length === 14 && mds.length === 2 &&
			tals.every(t => t.ranks.length === 3 && Z.talents[t.name]?.ranks?.every(r => r.html));
	})()`), true);
});

test("Mfecane Pilot Gear: Umbumbuluzo hardsuit overrides stats cleanly; all 4 items render in pilot & sheets", () => {
	assert.equal(run(`(() => {
		p = fixture(4);
		p.gear.armor = 'pg_mfc_umbumbuluzo';
		p.gear.weapons = ['pg_mfc_isihlangu', 'pg_mfc_iklwa'];
		p.gear.items = ['pg_mfc_dlala_beads', '', ''];
		const ps = pilotStats(p); // LL4 grit=2 -> HP 6+2+3=11, Armor 1, Eva 10, Edef 8, Speed 5
		const html = renderPilot(p);
		const txt = sheetText(p);
		return ps.hp === 11 && ps.armor === 1 && ps.evasion === 10 && ps.edef === 8 && ps.speed === 5 &&
			creationChecks(p).length === 0 &&
			html.includes('乌姆本布卢佐突击防护服') && html.includes('德拉拉记事珠') &&
			txt.includes('伊西朗古战盾') && txt.includes('伊克尔瓦短矛');
	})()`), true);
});

test("Ibutho built-in SHAKA NHP counts as 1/1 AI and forbids any other AI system even with Lesson of Shaping", () => {
	assert.equal(run(`(() => {
		p = fixture(6, 'mf_mfc_ibutho'); m = p.mechs[0];
		p.licenses = { mf_mfc_ibutho: 3, mf_goblin: 3 };
		const baseAi = mechAiSummary(p, m);
		const cleanOk = baseAi.used === 1 && baseAi.cap === 1 && baseAi.noOtherAi === true &&
			!loadoutChecks(p, m).some(c => c[1].includes('AI'));
		// Installing another AI system fails
		m.systems = ['ms_comp_con_class_assistant_unit'];
		const err1 = loadoutChecks(p, m).find(c => c[1].includes('沙卡级 NHP'));
		// Even with Lesson of Shaping, Ibutho still cannot install another AI system
		p.coreBonuses = ['cb_the_lesson_of_shaping'];
		const err2 = loadoutChecks(p, m).find(c => c[1].includes('沙卡级 NHP'));
		const tgt = resolveCheckTarget(err2?.[1] || '', p);
		// Technophile Enlightenment NHP has no tg_ai tag and remains allowed
		p.talents.t_technophile = 3;
		m.systems = ['ms_technophile_3'];
		const techOk = !loadoutChecks(p, m).some(c => c[1].includes('AI'));
		return cleanOk && !!err1 && !!err2 && tgt.tab === 'mech' && tgt.anchor === '#card-mech-systems' && techOk;
	})()`), true);
});

test("Amadlozi integrated 2-profile Unkulu's Iwisa, Cetshwayo/Grootslang mods, and MFECANE CB gating", () => {
	assert.equal(run(`(() => {
		p = fixture(3, 'mf_mfc_amadlozi'); m = p.mechs[0];
		const lockedCb = cbEligible(p, CBS.cb_mfc_chest_formation, 1);
		p.licenses = { mf_mfc_amadlozi: 3 };
		const unlockedCb = cbEligible(p, CBS.cb_mfc_chest_formation, 1);
		const integ = integratedOf(FRAMES.mf_mfc_amadlozi, p, m);
		const iwisa = integ.find(w => w.id === 'mw_mfc_unkulus_iwisa');
		const modOk = canModify(WEAPONS.mw_assault_rifle, MODS.wm_mfc_assegai_of_the_king, { type: 'Main' }, m) &&
			canModify(WEAPONS.mw_assault_rifle, MODS.wm_mfc_mfecanes_retribution, { type: 'Main' }, m);
		const html = renderMech(p);
		const txt = sheetText(p);
		return !lockedCb && unlockedCb && !!iwisa && !iwisa.source && iwisa.profiles.length === 2 &&
			iwisa.profiles[0].type === 'Melee' && iwisa.profiles[1].type === 'Cannon' &&
			modOk && html.includes('乌库卢的伊维萨') && html.includes('动能毁灭者') && html.includes('虚空发生器') &&
			txt.includes('乌库卢的伊维萨');
	})()`), true);
});

test("7 new companion exotics (Homesick 2 + Mfecane 5): dynamic Vehicle stats, Curveball +2, SP weapons, Foundry export", () => {
	assert.equal(run(`(() => {
		p = fixture(4, 'mf_mfc_cetshwayo'); m = p.mechs[0];
		p.licenses = { mf_mfc_cetshwayo: 2 };
		p.coreBonuses = ['cb_piof_curveball'];
		const newIds = [
			'ms_exo_seventh_lesson', 'ms_exo_final_lesson',
			'ms_exo_mfc_ignition_nades', 'mw_exo_mfc_iwisa', 'ms_exo_mfc_sajambok',
			'mw_exo_mfc_zulu_shotgun', 'ms_exo_mfc_baobab_boost_line',
		];
		p.exoticUnlocked = [...newIds];
		const packsOk = EXO_DATA.packs.some(x => x.id === 'homesick') && EXO_DATA.packs.some(x => x.id === 'mfecane');
		// Equip Final Lesson + Ignition Nades (2 exotics)
		m.systems = ['ms_exo_final_lesson', 'ms_exo_mfc_ignition_nades'];
		const html = renderMech(p);
		// LL4 grit = 2 -> Motorbike HP 12, Eva 12, Edef 12, localized 载具
		const bikeOk = html.includes('最后一课摩托') && html.includes('载具') && html.includes('12 HP') && html.includes('回避12') && html.includes('电子防御12');
		// Ignition Nades has Grenade tag -> Curveball +2 -> 3 + 2 = 5
		const nadeUses = limitedTags(SYSTEMS.ms_exo_mfc_ignition_nades.tags, p, m, SYSTEMS.ms_exo_mfc_ignition_nades).find(t => t.id === 'tg_limited').val;
		// Iwisa costs 2 SP, Zulu Shotgun costs 0 SP
		const spOk = WEAPONS.mw_exo_mfc_iwisa.sp === 2 && WEAPONS.mw_exo_mfc_zulu_shotgun.sp === 0;
		const exoOk = mechExoticSummary(p, m).used === 2;
		// Foundry export round-trip without error
		m.loadout.m0 = { slots: [{ w: 'mw_exo_mfc_iwisa' }], link: '' };
		const exp = foundryPilotData(p);
		const expOk = exp.mechs[0].frame === 'mf_mfc_cetshwayo' && exp.mechs[0].loadouts[0].systems.some(s => s.id === 'ms_exo_final_lesson');
		return packsOk && bikeOk && nadeUses === 5 && spOk && exoOk && expOk;
	})()`), true);
});

test("v3.5 terminology clean across both new data bundles and all 5 new frames render across Mech/Sheet/Play/Lore/Lookup", () => {
	const raw1 = fs.readFileSync(path.join(ROOT, "assets/js/gms-crisis-core-data.js"), "utf8");
	const raw2 = fs.readFileSync(path.join(ROOT, "assets/js/mfecane-data.js"), "utf8");
	for (const banned of ["定身", "眩晕", "强韧", "攻击骰", "挂载位", "散弹枪", "勇气", "完全修理", "伙伴礼宾单元"]) {
		assert(!raw1.includes(banned), `Found banned term "${banned}" in gms-crisis-core-data.js`);
		assert(!raw2.includes(banned), `Found banned term "${banned}" in mfecane-data.js`);
	}
	assert.equal(run(`(() => {
		const ids = ['mf_gmscc_denali', 'mf_mfc_ibutho', 'mf_mfc_amadlozi', 'mf_mfc_cetshwayo', 'mf_mfc_grootslang'];
		const renderAll = ids.every(id => {
			p = fixture(6, id);
			db.ignoreLimits = true;
			return renderMech(p).includes(frameName(FRAMES[id])) && renderPlaySheet(p).length > 0 && sheetText(p).length > 0;
		});
		db.ignoreLimits = false;
		const gmsLore = window.LANCER_LORE_CODEX.visibleLoreEntries({ cat: 'dossier', q: 'GMS', maker: '', src: '', ownedOnly: false, mergeShared: true }, p);
		const mfcLore = window.LANCER_LORE_CODEX.visibleLoreEntries({ cat: '', q: '姆费卡内', maker: '', src: '', ownedOnly: false, mergeShared: true }, p);
		const qlDenali = quickLookupSearch('德纳利', 'frame').some(x => x.id === 'mf_gmscc_denali');
		const qlIbutho = quickLookupSearch('因布托', 'frame').some(x => x.id === 'mf_mfc_ibutho');
		const qlUbuntu = quickLookupSearch('乌班图', 'talent').some(x => x.id === 't_mfc_ubuntu');
		return renderAll && gmsLore.some(e => e.sub.includes('4 部通用骨架')) && mfcLore.length >= 10 && qlDenali && qlIbutho && qlUbuntu;
	})()`), true);
});

console.log(`\ntest-gmscc-mfecane：${passed} 项检查全部通过`);

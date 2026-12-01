#!/usr/bin/env node
"use strict";
// 《死环实地指南》（Field Guide to the Dead Rings v1.26/1.27）全链路自动化测试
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
	p.name = "死环测试";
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

test("Dead Rings bundle: AF maker, 3 tags, 3 conditions, 10 pilot gear, 5 talents, 16 CBs, 11 frames, Book #21", () => {
	assert.equal(run("D.manufacturers.length"), 16);
	assert.equal(run("D.frames.length"), 228);
	assert.equal(run("D.frame_books.length"), 24);
	assert.equal(run(`(() => {
		const drFrames = D.frames.filter(f => f.pack === '死环实地指南');
		const stdFrames = drFrames.filter(f => !f.variant_of);
		const varFrames = drFrames.filter(f => !!f.variant_of);
		const all6 = stdFrames.length === 8 && stdFrames.every(f => {
			const items = [...D.weapons, ...D.systems, ...D.mods].filter(it => it.pack === '死环实地指南' && it.source && licenseOf(it) === f);
			return [1, 2, 3].every(lv => items.filter(it => it.license_level === lv).length === 2);
		});
		return MAKERS.includes('AF') && Z.makers.AF === '阿纳克雷顿制造厂' &&
			['tg_dr_keen','tg_dr_exceed','tg_dr_recoil'].every(id => !!TAGS[id]) &&
			['踉跄','易伤','剥甲'].every(t => D.ext_rules.some(r => r.term === t)) &&
			D.pilot_gear.filter(g => g.pack === '死环实地指南').length === 10 &&
			D.talents.filter(t => t.pack === '死环实地指南').length === 5 &&
			D.core_bonuses.filter(c => c.pack === '死环实地指南').length === 16 &&
			D.core_bonuses.filter(c => c.source === 'AF').length === 6 &&
			drFrames.length === 11 && stdFrames.length === 8 && varFrames.length === 3 &&
			drFrames.every(f => f.book_id === 'dead_rings' && f.book_group === 'thirdparty' && f.pdf_page > 0) &&
			D.weapons.filter(w => w.pack === '死环实地指南').length === 21 &&
			D.systems.filter(s => s.pack === '死环实地指南').length === 33 &&
			D.mods.filter(md => md.pack === '死环实地指南').length === 4 &&
			all6;
	})()`), true);
});

test("3 Big Four variants (Asp/Atlas, Varag/Goblin, Freyberg/Barbarossa) splice after base family & enforce mutex", () => {
	assert.equal(run(`(() => {
		const pairs = [
			['mf_ext_atlas', 'mf_dr_asp'],
			['mf_goblin', 'mf_dr_varag'],
			['mf_barbarossa', 'mf_dr_freyberg'],
		];
		return pairs.every(([baseId, varId]) => {
			const iBase = D.frames.findIndex(f => f.id === baseId);
			const iVar = D.frames.findIndex(f => f.id === varId);
			const inFamily = iBase >= 0 && iVar > iBase && D.frames.slice(iBase + 1, iVar + 1).every(f => f.variant_of === baseId);
			p = fixture(2);
			const locked = frameAvailable(p, FRAMES[varId]);
			p.licenses = { [baseId]: 2 };
			const unlocked = frameAvailable(p, FRAMES[varId]);
			const noOwnLic = !licenseFrames().some(f => f.id === varId);
			p.mechs = [blankMech(baseId), blankMech(varId)];
			const mutexErr = checks(p).some(c => c[0] === 'err' && c[1].includes('互斥'));
			return inFamily && !locked && unlocked && noOwnLic && mutexErr;
		});
	})()`), true);
});

test("Artificer talent grants exclusive 0-SP integrated Prototype Drone I/II/III", () => {
	assert.equal(run(`(() => {
		p = fixture(3); m = p.mechs[0];
		p.talents = { t_dr_artificer: 1 };
		const r1 = integratedOf(FRAMES[m.frame], p, m).filter(x => x.talent_id === 't_dr_artificer').map(x => x.id).join();
		const notManual = !itemAvailable(p, SYSTEMS.ms_dr_prototype_drone_1);
		p.talents.t_dr_artificer = 3;
		const r3 = integratedOf(FRAMES[m.frame], p, m).filter(x => x.talent_id === 't_dr_artificer').map(x => x.id).join();
		const html = renderMech(p);
		return r1 === 'ms_dr_prototype_drone_1' && notManual && r3 === 'ms_dr_prototype_drone_3' && html.includes('原型无人机 III') && html.includes('额外调校');
	})()`), true);
});

test("Core Bonuses: Extra Storage (+2 SP/+1 Tech), Lesson of Diffusion (Drone min 12), Redeye & Lightning integrated, Drink of the Gods mount", () => {
	assert.equal(run(`(() => {
		p = fixture(6, 'mf_dr_bresci'); m = p.mechs[0];
		p.licenses = { mf_dr_bresci: 3, mf_dr_oswald: 3 };
		const base = mechStats(p, m);
		// Extra Storage (+2 SP, +1 Tech)
		p.coreBonuses = ['cb_dr_extra_storage'];
		const st1 = mechStats(p, m);
		const extraOk = st1.sp === base.sp + 2 && st1.tech === base.tech + 1;
		// Lesson of Diffusion raises Titan Drone (6/6) -> 12/12
		p.coreBonuses = ['cb_dr_lesson_of_diffusion'];
		m.systems = ['ms_dr_titan_drone'];
		const diffHtml = renderMech(p);
		const diffOk = diffHtml.includes('回避12') && diffHtml.includes('电子防御12');
		// Redeye Bulwarks + Lightning In A Bottle integrated gear
		p.coreBonuses = ['cb_dr_redeye_bulwarks', 'cb_dr_lightning_in_a_bottle'];
		const ints = integratedOf(FRAMES[m.frame], p, m).map(x => x.id);
		const origOk = weaponOrigin(WEAPONS.mw_dr_skysplitter_tesla_cannon).text.includes('瓶中闪电') &&
			systemLibraryAvailable(SYSTEMS.ms_dr_hardlight_parrying_shield, p);
		// Drink of the Gods mount selection & validation & roundtrip
		p.coreBonuses = ['cb_dr_drink_of_the_gods'];
		const errMissing = loadoutChecks(p, m).find(c => c[1].includes('诸神甘露'));
		const tgt = resolveCheckTarget(errMissing?.[1] || '', p);
		m.drinkMount = 'm0';
		m.loadout.m0 = { slots: [{ w: 'mw_assault_rifle' }], link: '' };
		const okAssigned = !loadoutChecks(p, m).some(c => c[1].includes('诸神甘露'));
		const note = buildWeaponNote(p, m, { w: WEAPONS.mw_assault_rifle, mount: mountsOf(p, m)[0], i: 0 });
		const restored = normalizePilot(JSON.parse(JSON.stringify(p)), []);
		return extraOk && diffOk && ints.includes('ms_dr_hardlight_parrying_shield') && ints.includes('mw_dr_skysplitter_tesla_cannon') &&
			origOk && !!errMissing && tgt.tab === 'mech' && tgt.anchor === '#card-mech-weapons' &&
			okAssigned && note.includes('诸神甘露') && note.includes('5 HP') && restored.mechs[0].drinkMount === 'm0';
	})()`), true);
});

test("Frame traits: Bresci (+2 Deployable/Drone Armor + Steelweaver dynamic stats), Freyberg (Loading ranged -> Nexus + Smart), Czolgosz Efficient", () => {
	assert.equal(run(`(() => {
		// Bresci +2 Armor on deployables/drones + Steelweaver dynamic stats
		p = fixture(4, 'mf_dr_bresci'); m = p.mechs[0];
		p.licenses = { mf_dr_bresci: 3 };
		m.systems = ['ms_dr_disruption_field_generator', 'ms_dr_barbed_autosweeper'];
		const bHtml = renderMech(p);
		const bresciOk = bHtml.includes('织钢者无人机') && bHtml.includes('12 HP') && bHtml.includes('装甲2');
		// Freyberg: Loading ranged becomes Nexus + Smart; non-loading does not
		p = fixture(2, 'mf_dr_freyberg'); m = p.mechs[0];
		p.licenses = { mf_barbarossa: 2 };
		const amrTypes = mechWeaponTypes(WEAPONS.mw_anti_materiel_rifle, m);
		const amrProf = effectiveProfile(WEAPONS.mw_anti_materiel_rifle, null, null, p, m);
		const arTypes = mechWeaponTypes(WEAPONS.mw_assault_rifle, m);
		const arProf = effectiveProfile(WEAPONS.mw_assault_rifle, null, null, p, m);
		const freyNote = buildWeaponNote(p, m, { w: WEAPONS.mw_anti_materiel_rifle, mount: mountsOf(p, m)[1], i: 0 });
		const freyOk = amrTypes.includes('Nexus') && amrProf.tags.some(t => t.id === 'tg_smart') &&
			!arTypes.includes('Nexus') && !arProf.tags.some(t => t.id === 'tg_smart') && freyNote.includes('集群被甲');
		// Czolgosz Efficient core + extRulesNote (无形 + 踉跄)
		const czNote = extRulesNote(FRAMES.mf_dr_czolgosz);
		const czOk = FRAMES.mf_dr_czolgosz.core_system.efficient === true && czNote.includes('高效') && czNote.includes('无形') && czNote.includes('踉跄');
		return bresciOk && freyOk && czOk;
	})()`), true);
});

test("4 AF Weapon Mods restrictions & added tags/range work accurately", () => {
	assert.equal(run(`(() => {
		p = fixture(6); m = p.mechs[0];
		const ps = MODS.wm_dr_probability_stabilizer;
		const or = MODS.wm_dr_overclock_receiver;
		const bm = MODS.wm_dr_behemoth_modifications;
		const gb = MODS.wm_dr_guillotine_bladefall_mod;
		const okPs = canModify(WEAPONS.mw_assault_rifle, ps, {}, m) && !canModify(WEAPONS.mw_mortar, ps, {}, m);
		const okOr = canModify(WEAPONS.mw_assault_rifle, or, {}, m) &&
			!canModify(WEAPONS.mw_tactical_melee_weapon, or, {}, m) &&
			!canModify(WEAPONS.mw_cyclone_pulse_rifle, or, {}, m) &&
			!canModify(WEAPONS.mw_anti_materiel_rifle, or, {}, m) && // already Accurate
			!canModify(WEAPONS.mw_dr_hailstorm_carbine, or, {}, m);  // already Recoil
		const orProf = effectiveProfile(WEAPONS.mw_assault_rifle, null, or, p, m);
		const okOrEff = orProf.range.find(r => r.type === 'Range').val === 13 &&
			orProf.tags.some(t => t.id === 'tg_accurate') && orProf.tags.some(t => t.id === 'tg_dr_recoil');
		const okBm = canModify(WEAPONS.mw_assault_rifle, bm, {}, m) && !canModify(WEAPONS.mw_pistol, bm, {}, m) && !canModify(WEAPONS.mw_tactical_melee_weapon, bm, {}, m);
		const okGb = canModify(WEAPONS.mw_tactical_melee_weapon, gb, {}, m) && !canModify(WEAPONS.mw_assault_rifle, gb, {}, m);
		const gbProf = effectiveProfile(WEAPONS.mw_tactical_melee_weapon, null, gb, p, m);
		const okGbEff = gbProf.tags.some(t => t.id === 'tg_dr_keen' && t.val === 1) && gbProf.tags.some(t => t.id === 'tg_dr_recoil');
		return okPs && okOr && okOrEff && okBm && okGb && okGbEff;
	})()`), true);
});

test("10 Dead Rings Pilot Gear + 4 GMS LL0 items + 9 Exotics/LCP weapons (incl. Core Crusher no_limited_bonus & Oil Drinker dual type)", () => {
	assert.deepEqual({ ...run(`(() => {
		// Pilot armor stat override & valid LL0 pilot gear check
		const q0 = fixture(0);
		q0.gear.armor = 'pg_dr_shuttle_raider_hardsuit';
		q0.gear.weapons = ['pg_dr_repeater_rifle', 'pg_dr_shotblade'];
		q0.gear.items = ['pg_dr_booster_board', 'pg_dr_flashflare_lens', 'pg_dr_emergency_shielding'];
		const ps0 = pilotStats(q0); // LL0 grit=0 -> HP 6+2=8, Armor 2, Eva 6, Edef 6, Speed 4
		const pilot0Ok = ps0.hp === 8 && ps0.armor === 2 && ps0.evasion === 6 && ps0.edef === 6 && ps0.speed === 4 && creationChecks(q0).length === 0;
		// 4 GMS LL0 items available at LL0
		const gmsOk = ['mw_dr_predator_nexus', 'mw_dr_heavy_assault_shotgun', 'mw_dr_tactical_rifle'].every(id => itemAvailable(q0, WEAPONS[id])) &&
			itemAvailable(q0, SYSTEMS.ms_dr_type_1_repair_shielding);
		// LL4 pilot with ENG 6 + Integrated Ammo Feeds + Shuttle Raider Hardsuit
		p = fixture(4); m = p.mechs[0];
		p.hase.eng = 6; p.coreBonuses = ['cb_integrated_ammo_feeds'];
		p.gear.armor = 'pg_dr_shuttle_raider_hardsuit';
		const ps4 = pilotStats(p); // LL4 grit=2 -> HP 6+2+2=10
		const pilot4Ok = ps4.hp === 10 && ps4.armor === 2 && ps4.evasion === 6 && ps4.edef === 6 && ps4.speed === 4;
		// 9 Exotics in dead_rings pack
		const drExos = allExoticEntries().filter(x => x.it.pack === 'dead_rings').map(x => x.it);
		p.exoticUnlocked = drExos.map(x => x.id);
		// Core Crusher ignores ENG & Core Bonus limited charges; does not count as exotic
		const ccUses = limitedTags(WEAPONS.mw_exo_dr_core_crusher.tags, p, m, WEAPONS.mw_exo_dr_core_crusher).find(t => t.id === 'tg_limited').val;
		const odTypes = mechWeaponTypes(WEAPONS.mw_exo_dr_oil_drinker_nanite_blade, m);
		const skNoMod = !canModify(WEAPONS.mw_exo_dr_verta_terric_skewer, MODS.wm_stabilizer_mod, { type: 'Heavy' }, m);
		const rupKeen = tagsPlain(WEAPONS.mw_exo_dr_rupture_thermal_rifle.tags).includes('锐利1');
		m.loadout.m0 = { slots: [{ w: 'mw_exo_dr_oil_drinker_nanite_blade' }], link: '' };
		m.loadout.m2 = { slots: [{ w: 'mw_exo_dr_core_crusher' }], link: '' };
		m.systems = ['ms_exo_dr_adherent_comp_con', 'ms_exo_dr_detritus_plating'];
		// 2 exotic systems + 2 unclassified weapons (counts_as_exotic: false) -> exotic used === 2, AI used === 1
		return {
			pilot0Ok,
			pilot4Ok,
			gmsOk,
			drLen: drExos.length,
			allAvail: drExos.every(it => itemAvailable(p, it)),
			ccUses,
			odDual: odTypes.includes('Melee') && odTypes.includes('Nexus'),
			skNoMod,
			rupKeen,
			exoUsed: mechExoticSummary(p, m).used,
			aiUsed: mechAiSummary(p, m).used,
		};
	})()`) }, {
		pilot0Ok: true,
		pilot4Ok: true,
		gmsOk: true,
		drLen: 9,
		allAvail: true,
		ccUses: 3,
		odDual: true,
		skNoMod: true,
		rupKeen: true,
		exoUsed: 2,
		aiUsed: 1,
	});
});

test("Glossary strictness (后坐力 not tagged as 后坐), v3.5 clean terms, and all 11 frames render end-to-end", () => {
	const raw = fs.readFileSync(path.join(ROOT, "assets/js/dead-rings-data.js"), "utf8");
	for (const banned of ["定身", "眩晕", "震慑", "强韧", "攻击骰", "挂载位", "散弹枪", "勇气", "完全修理", "完全修复", "完整修复", "伙伴礼宾单元"]) {
		assert(!raw.includes(banned), `Found banned term "${banned}" in dead-rings-data.js`);
	}
	assert.equal(run(`(() => {
		const terms = s => { const G = getGlossary(), out = []; G.re.lastIndex = 0; let m; while ((m = G.re.exec(s))) { const i = G.byIdx[m.findIndex((x, k) => k > 0 && x !== undefined) - 1]; if (i >= 0) out.push(G.list[i].term); } return out; };
		const noRecoilFalse = !terms('但由于抛射钨杆的推力极大，后坐力也相当可观。').includes('后坐');
		const tagHits = terms('该武器获得锐利2、后坐，并令目标陷入踉跄、易伤与剥甲状态。');
		const glossaryOk = noRecoilFalse && ['锐利X', '后坐', '踉跄', '易伤', '剥甲'].every(t => tagHits.includes(t));
		const drIds = D.frames.filter(f => f.book_id === 'dead_rings').map(f => f.id);
		const renderAll = drIds.length === 11 && drIds.every(id => {
			p = fixture(6, id);
			db.ignoreLimits = true;
			return renderMech(p).includes(frameName(FRAMES[id])) && renderPlaySheet(p).length > 0 && sheetText(p).length > 0;
		});
		db.ignoreLimits = false;
		const afLore = window.LANCER_LORE_CODEX.visibleLoreEntries({ cat: '', q: '阿纳克雷顿', maker: '', src: '', ownedOnly: false, mergeShared: true }, p);
		const qlHit = quickLookupSearch('安卡斯特伦', 'frame').some(x => x.id === 'mf_dr_anckarstrom') &&
			quickLookupSearch('巧匠', 'talent').some(x => x.id === 't_dr_artificer');
		return glossaryOk && renderAll && afLore.length >= 10 && qlHit;
	})()`), true);
});

console.log(`\ntest-dead-rings：${passed} 项检查全部通过`);

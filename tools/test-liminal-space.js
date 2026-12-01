#!/usr/bin/env node
"use strict";
// 《阈限空间实地指南：玩家资料》（Field Guide: Liminal Space 中文版）第三方制造商扩展全链路自动化测试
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
	p.name = "阈限空间测试";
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

test("Liminal Space bundle merges cleanly: 3 makers, 19 CBs, 33 frames (24 std + 9 var), 149 items, 18th rulebook", () => {
	assert.equal(run("['DFG','MOI','MO&S'].every(id => MAKERS.includes(id) && !!Z.makers[id] && !!MAKER_COLOR[id])"), true);
	assert.equal(run("D.manufacturers.length"), 16);
	assert.equal(run("D.core_bonuses.filter(c => c.pack === '阈限空间实地指南').length"), 19);
	assert.equal(run("D.core_bonuses.filter(c => c.source === 'DFG').length"), 6);
	assert.equal(run("D.core_bonuses.filter(c => c.source === 'MOI').length"), 7);
	assert.equal(run("D.core_bonuses.filter(c => c.source === 'MO&S').length"), 6);
	assert.equal(run("D.frames.filter(f => f.pack === '阈限空间实地指南').length"), 33);
	assert.equal(run("D.frames.filter(f => f.pack === '阈限空间实地指南' && !f.variant_of).length"), 24);
	assert.equal(run("D.frames.filter(f => f.pack === '阈限空间实地指南' && !!f.variant_of).length"), 9);
	assert.equal(run("D.weapons.filter(w => w.pack === '阈限空间实地指南').length"), 55);
	assert.equal(run("D.systems.filter(s => s.pack === '阈限空间实地指南').length"), 88);
	assert.equal(run("D.mods.filter(md => md.pack === '阈限空间实地指南').length"), 6);
	assert.equal(run("D.frames.length"), 228);
	assert.equal(run("D.frame_books.length"), 24);
	assert.equal(run("D.frames.filter(f => f.pack === '阈限空间实地指南').every(f => f.book_id === 'liminal_space' && f.book_group === 'thirdparty' && f.official === false)"), true);
	// Morgan (TMT IPS-N) and Morgana (Liminal Space MOI) coexist without frame name collision
	assert.equal(run("FRAMES.bnf_morgan.name === 'Morgan' && FRAMES.mf_ls_morgana.name === 'Morgana' && frameName(FRAMES.bnf_morgan) === '摩根' && frameName(FRAMES.mf_ls_morgana) === '摩根'"), true);
});

test("All 9 Liminal Space variant frames splice right after base frames, share LL2 license, and enforce mutual exclusion", () => {
	assert.equal(run(`(() => {
		const pairs = [
			['mf_ls_avarice', 'mf_ls_temperance'],
			['mf_ls_lust', 'mf_ls_charity'],
			['mf_ls_wrath', 'mf_ls_justice'],
			['mf_ls_houdini', 'mf_ls_mk1_houdini'],
			['mf_ls_solomon', 'mf_ls_flamel'],
			['mf_ls_morgana', 'mf_ls_ozymandias'],
			['mf_ls_carmilla', 'mf_ls_tepes'],
			['mf_ls_frankenstein', 'mf_ls_jack'],
			['mf_ls_holiday', 'mf_ls_kelly'],
		];
		return pairs.every(([baseId, varId]) => {
			const iBase = D.frames.findIndex(f => f.id === baseId);
			const iVar = D.frames.findIndex(f => f.id === varId);
			p = fixture(2);
			const locked = frameAvailable(p, FRAMES[varId]);
			p.licenses = { [baseId]: 2 };
			const unlocked = frameAvailable(p, FRAMES[baseId]) && frameAvailable(p, FRAMES[varId]);
			const noOwnLic = !licenseFrames().some(f => f.id === varId);
			p.mechs = [blankMech(baseId), blankMech(varId)];
			const mutexErr = checks(p).some(c => c[0] === 'err' && c[1].includes('互斥'));
			return iBase >= 0 && iVar === iBase + 1 && !locked && unlocked && noOwnLic && mutexErr;
		});
	})()`), true);
});

test("All 24 standard licenses have 2 items per rank I–III and manufacturer CB thresholds work", () => {
	assert.equal(run(`(() => {
		const lsLics = D.frames.filter(f => f.book_id === 'liminal_space' && !f.variant_of);
		const allSix = lsLics.length === 24 && lsLics.every(f => {
			const items = [...D.weapons, ...D.systems, ...D.mods].filter(it => it.pack === '阈限空间实地指南' && it.source && licenseOf(it) === f);
			return [1, 2, 3].every(lv => items.filter(it => it.license_level === lv).length === 2);
		});
		p = fixture(6);
		p.licenses = { mf_ls_acedia: 2 };
		const dfgBlocked = !cbEligible(p, CBS.cb_ls_miniaturization, 1);
		p.licenses = { mf_ls_acedia: 3 };
		const dfgOk = cbEligible(p, CBS.cb_ls_miniaturization, 1);
		const moiBlocked = !cbEligible(p, CBS.cb_ls_hygromanteia, 1);
		p.licenses = { mf_ls_acedia: 3, mf_ls_solomon: 3 };
		const moiOk = cbEligible(p, CBS.cb_ls_hygromanteia, 1);
		return allSix && dfgBlocked && dfgOk && moiBlocked && moiOk;
	})()`), true);
});

test("Core Bonuses: Miniaturization (-1 Size min 0.5 + Fomorian cancel) & Reinforced Backup Systems (+2 HP, +1 RepCap)", () => {
	assert.equal(run(`(() => {
		p = fixture(6, 'mf_ls_rasputin'); m = p.mechs[0]; // base size 3
		const s3 = mechStats(p, m).size;
		p.coreBonuses = ['cb_ls_miniaturization'];
		const s2 = mechStats(p, m).size;
		p.coreBonuses = ['cb_ls_miniaturization', 'cb_fomorian_frame'];
		const s3Cancel = mechStats(p, m).size;

		// Size 1 -> 0.5, Size 0.5 -> stays 0.5
		p = fixture(6, EVEREST); m = p.mechs[0];
		p.coreBonuses = ['cb_ls_miniaturization'];
		const evHalf = mechStats(p, m).size;

		p = fixture(6, 'mf_ls_charity'); m = p.mechs[0]; // base size 0.5
		p.coreBonuses = ['cb_ls_miniaturization'];
		const chHalf = mechStats(p, m).size;
		const bdNote = mechStatBreakdown(p, m).size.note;

		// Reinforced Backup Systems (+2 HP, +1 RepCap)
		p = fixture(6, EVEREST); m = p.mechs[0];
		const baseSt = mechStats(p, m);
		p.coreBonuses = ['cb_ls_reinforced_backup_systems'];
		const rbsSt = mechStats(p, m);
		return s3 === 3 && s2 === 2 && s3Cancel === 3 && evHalf === 0.5 && chHalf === 0.5 && bdNote === '' &&
			rbsSt.hp === baseSt.hp + 2 && rbsSt.repcap === baseSt.repcap + 1;
	})()`), true);
});

test("Core Bonuses: Additional Device Rails (+1 SP & 2nd mod) & Narrowband Targeting", () => {
	assert.equal(run(`(() => {
		p = fixture(6, EVEREST); m = p.mechs[0];
		p.licenses = { mf_ls_acedia: 3, mf_ls_gluttony: 3 };
		const spBase = mechStats(p, m).sp;
		p.coreBonuses = ['cb_ls_additional_device_rails', 'cb_ls_narrowband_targeting'];
		const spPlus = mechStats(p, m).sp;
		m.loadout.m0 = { slots: [{ w: 'mw_assault_rifle', mod: 'wm_ls_cupid_mod', mod2: 'wm_ls_white_phosphorus_rounds' }], link: '' };
		// Before designating extraModSlot / narrowband: errors appear
		const preErrs = loadoutChecks(p, m).map(c => c[1]);
		const needExtra = preErrs.some(t => t.includes('附加设备导轨'));
		const needNarrow = preErrs.some(t => t.includes('窄带瞄准'));
		const mod2Blocked = preErrs.some(t => t.includes('第二模组'));

		// Designate both on m0|0 and add Aux on same mount (using Main/Aux frame)
		p = fixture(6, 'mf_ls_holiday'); m = p.mechs[0];
		p.licenses = { mf_ls_acedia: 3, mf_ls_gluttony: 3, mf_ls_holiday: 2 };
		p.coreBonuses = ['cb_ls_additional_device_rails', 'cb_ls_narrowband_targeting'];
		m.loadout.m0 = { slots: [{ w: 'mw_assault_rifle', mod: 'wm_ls_cupid_mod', mod2: 'wm_ls_white_phosphorus_rounds' }, { w: 'mw_pistol' }], link: '' };
		m.extraModSlot = 'm0|0';
		m.narrowband = 'm0|0';
		const postErrs = loadoutChecks(p, m);
		const spUsed = mechStats(p, m).spUsed; // 1 + 2 = 3 (no discount)
		const mainNote = buildWeaponNote(p, m, { w: WEAPONS.mw_assault_rifle, mount: { type: 'Main/Aux', key: 'm0' }, i: 0 });
		const auxNote = buildWeaponNote(p, m, { w: WEAPONS.mw_pistol, mount: { type: 'Main/Aux', key: 'm0' }, i: 1 });

		// Duplicate mod still rejected
		m.loadout.m0.slots[0].mod2 = 'wm_ls_cupid_mod';
		const dupErr = loadoutChecks(p, m).some(c => c[1].includes('不能重复安装同一模组'));

		// Foundry export records both
		m.loadout.m0.slots[0].mod2 = 'wm_ls_white_phosphorus_rounds';
		const fNote = foundryPilotData(p).mechs[0].notes;
		return spPlus === spBase + 1 && needExtra && needNarrow && mod2Blocked &&
			postErrs.length === 0 && spUsed === 3 &&
			mainNote.includes('附加设备导轨') && mainNote.includes('窄带瞄准') &&
			auxNote.includes('无法独立开火') && dupErr &&
			fNote.includes('附加设备导轨') && fNote.includes('窄带瞄准');
	})()`), true);
});

test("Core Bonus: MOI Hygromanteia (+2 Drone Eva/E-Def, Deployable min Armor 3)", () => {
	assert.equal(run(`(() => {
		p = fixture(6, 'mf_ls_medea'); m = p.mechs[0];
		p.licenses = { mf_ls_medea: 3, mf_ls_nimue: 3 };
		m.systems = ['ms_ls_hydromancy_blinkspace_inundator'];
		const beforeHtml = renderMech(p);
		p.coreBonuses = ['cb_ls_hygromanteia'];
		const afterHtml = renderMech(p);

		// Medea base eva=8, edef=12 -> Aries Drone shows 回避8 · 电子防御12 before, 回避10 · 电子防御14 after
		// Drone Factory (Deployable, armor 0) -> no armor before, 装甲3 after
		// Lake Rift (Deployable, armor 2) -> 装甲2 before, 装甲3 after
		// Solomon Belial Drone (eva 6, edef 10+grit=13) -> eva 8, edef 15 after
		const p2 = fixture(6, 'mf_ls_solomon'); const m2 = p2.mechs[0];
		p2.coreBonuses = ['cb_ls_hygromanteia'];
		const solHtml = renderMech(p2);

		// Phenex Drone is a Drone (not Deployable), so gets +2 Eva/E-Def (12/12) and NOT Armor 3
		const p3 = fixture(6, 'mf_ls_solomon'); const m3 = p3.mechs[0];
		p3.licenses = { mf_ls_solomon: 3 };
		m3.systems = ['ms_ls_phenex_drone'];
		p3.coreBonuses = ['cb_ls_hygromanteia'];
		const phenexHtml = renderMech(p3);
		return beforeHtml.includes('回避8 · 电子防御12') && beforeHtml.includes('装甲2') && !beforeHtml.includes('装甲3') &&
			afterHtml.includes('回避10 · 电子防御14') && afterHtml.includes('装甲3') &&
			solHtml.includes('回避8 · 电子防御15') &&
			phenexHtml.includes('回避12 · 电子防御12') &&
			!actsHtml(SYSTEMS.ms_ls_phenex_drone).includes('装甲3');
	})()`), true);
});

test("Integrated gear & moddable Potentia Cane (Mk1 Houdini), plus no double-HP on Flamel/Frankenstein", () => {
	assert.equal(run(`(() => {
		// 4 integrated weapons + 1 Charity integrated system
		const pairs = [
			['mf_ls_wrath', 'mw_ls_aggression'],
			['mf_ls_mk1_houdini', 'mw_ls_potentia_cane'],
			['mf_ls_solomon', 'mw_ls_goetia'],
			['mf_ls_donner', 'mw_ls_carrion_chirurgeon_claws'],
			['mf_ls_charity', 'ms_ls_charity_expanded_compartment'],
		];
		const intOk = pairs.every(([fid, iid]) => {
			p = fixture(3, fid); m = p.mechs[0];
			return integratedOf(FRAMES[fid], p, m).some(x => x.id === iid);
		});

		// Flamel & Frankenstein base HP 10 already baked in Personalizations
		p = fixture(0, 'mf_ls_flamel'); m = p.mechs[0]; p.hase.hull = 0;
		const flHp = mechStats(p, m).hp === 10;
		p = fixture(0, 'mf_ls_frankenstein'); m = p.mechs[0]; p.hase.hull = 0;
		const frHp = mechStats(p, m).hp === 10;

		// Mk1 Houdini Potentia Cane modding + Additional Device Rails 2nd mod + AI mod cap + roundtrip
		p = fixture(6, 'mf_ls_mk1_houdini'); m = p.mechs[0];
		p.licenses = { mf_ls_houdini: 2, mf_ls_acedia: 3, mf_ls_sloth: 1 };
		const cane = WEAPONS.mw_ls_potentia_cane;
		const intMt = { type: 'Integrated', key: 'integrated', noMods: true };
		const canMeleeMod = canModify(cane, MODS.wm_ls_concussive_composites, intMt, m);
		const noRangedMod = !canModify(cane, MODS.wm_ls_hydrostatic_induction_mod, intMt, m);
		const otherIntBlocked = !canModify(WEAPONS.mw_ls_aggression, MODS.wm_ls_cupid_mod, intMt, m);

		m.integratedMods = { mw_ls_potentia_cane: { mod: 'wm_ls_concussive_composites', mod2: '' } };
		const sp1 = mechStats(p, m).spUsed; // 1 SP
		const mechHtml = renderMech(p);
		const sheetStr = sheetText(p);
		const rows = weaponRows(p, m);
		const playHtml = renderPlaySheet(p);
		const fOut = foundryPilotData(p);
		const saved = normalizePilot(JSON.parse(JSON.stringify(p)), []);

		// With Additional Device Rails on integrated|mw_ls_potentia_cane
		p.coreBonuses = ['cb_ls_additional_device_rails'];
		m.extraModSlot = 'integrated|mw_ls_potentia_cane';
		m.integratedMods.mw_ls_potentia_cane.mod2 = 'wm_ls_cupid_mod';
		const sp2 = mechStats(p, m).spUsed; // 1 + 1 = 2 SP
		const ok2 = loadoutChecks(p, m).length === 0;

		// AI mod (Uncle) on Potentia Cane counts toward AI cap
		db.ignoreLimits = true;
		m.integratedMods.mw_ls_potentia_cane.mod = 'wm_uncle_class_comp_con';
		m.systems = ['ms_ls_legion_class_nhp'];
		const aiOver = mechAiSummary(p, m).used === 2 && loadoutChecks(p, m).some(c => c[1].includes('AI 数量超限'));
		db.ignoreLimits = false;

		return intOk && flHp && frHp && canMeleeMod && noRangedMod && otherIntBlocked &&
			sp1 === 1 && mechHtml.includes('data-act="intMod"') && sheetStr.includes('震荡复合材料') &&
			rows.some(r => r[0] === '势能手杖' && r[5].includes('震荡复合材料')) &&
			playHtml.includes('震荡复合材料') && fOut.mechs[0].notes.includes('势能手杖') &&
			saved.mechs[0].integratedMods.mw_ls_potentia_cane.mod === 'wm_ls_concussive_composites' &&
			sp2 === 2 && ok2 && aiOver;
	})()`), true);
});

test("5 Frame weapon traits: Acedia, Lust, Justice, Holiday, and Rasputin (Layering + No Hands)", () => {
	assert.equal(run(`(() => {
		// 1. Acedia: Main/Heavy/Superheavy Ranged -> +tg_ordnance & +3 Range; Aux Ranged / Melee unaffected
		p = fixture(3, 'mf_ls_acedia'); m = p.mechs[0];
		const acMain = effectiveProfile(WEAPONS.mw_assault_rifle, null, null, p, m);
		const acAux = effectiveProfile(WEAPONS.mw_pistol, null, null, p, m);
		const acMelee = effectiveProfile(WEAPONS.mw_tactical_melee_weapon, null, null, p, m);
		const acOk = acMain.range.find(r => r.type === 'Range')?.val === 13 && acMain.tags.some(t => t.id === 'tg_ordnance') &&
			acAux.range.find(r => r.type === 'Range')?.val === 5 && !acAux.tags.some(t => t.id === 'tg_ordnance') &&
			!acMelee.tags.some(t => t.id === 'tg_ordnance');

		// 2. Lust: all mounted weapons gain Smart
		p = fixture(3, 'mf_ls_lust'); m = p.mechs[0];
		const lustOk = effectiveProfile(WEAPONS.mw_assault_rifle, null, null, p, m).tags.some(t => t.id === 'tg_smart') &&
			effectiveProfile(WEAPONS.mw_tactical_melee_weapon, null, null, p, m).tags.some(t => t.id === 'tg_smart');

		// 3. Justice: all Ranged gain Threat >= 3; Melee unchanged
		p = fixture(3, 'mf_ls_justice'); m = p.mechs[0];
		const jR = effectiveProfile(WEAPONS.mw_assault_rifle, null, null, p, m);
		const jM = effectiveProfile(WEAPONS.mw_tactical_melee_weapon, null, null, p, m);
		const jusOk = jR.range.find(r => r.type === 'Threat')?.val === 3 && jM.range.find(r => r.type === 'Threat')?.val === 1;

		// 4. Holiday: Main CQB Range>=1 gets +2; Aux CQB sharing mount with greater-range Main adopts Main's effective Range
		p = fixture(3, 'mf_ls_holiday'); m = p.mechs[0];
		m.loadout.m0 = { slots: [{ w: 'mw_shotgun' }, { w: 'mw_pistol' }], link: '' };
		const hMain = effectiveProfile(WEAPONS.mw_shotgun, null, null, p, m, { mount: { type: 'Main/Aux', key: 'm0' }, i: 0 });
		const hAux = effectiveProfile(WEAPONS.mw_pistol, null, null, p, m, { mount: { type: 'Main/Aux', key: 'm0' }, i: 1 });
		// Shotgun base Range 5 -> +2 = 7; Pistol base Range 5 -> adopts Shotgun's 7!
		// With Assault Rifle (Range 10) on Main -> Pistol adopts Range 10!
		m.loadout.m1 = { slots: [{ w: 'mw_assault_rifle' }, { w: 'mw_pistol' }], link: '' };
		const hAux10 = effectiveProfile(WEAPONS.mw_pistol, null, null, p, m, { mount: { type: 'Main/Aux', key: 'm1' }, i: 1 });
		const hNote = buildWeaponNote(p, m, { w: WEAPONS.mw_pistol, mount: { type: 'Main/Aux', key: 'm1' }, i: 1 });
		const holOk = hMain.range.find(r => r.type === 'Range')?.val === 7 &&
			hAux.range.find(r => r.type === 'Range')?.val === 7 &&
			hAux10.range.find(r => r.type === 'Range')?.val === 10 &&
			hNote.includes('神枪补偿器') && hNote.includes('射程 10');

		// 5. Rasputin: Range +current Size (3 -> +3, Miniaturized to 2 -> +2); No Hands rejects Melee & Spartoi Blade
		p = fixture(6, 'mf_ls_rasputin'); m = p.mechs[0];
		p.licenses = { mf_ls_rasputin: 2, mf_ls_medea: 1 };
		const r3 = effectiveProfile(WEAPONS.mw_assault_rifle, null, null, p, m).range.find(r => r.type === 'Range')?.val;
		p.coreBonuses = ['cb_ls_miniaturization'];
		const r2 = effectiveProfile(WEAPONS.mw_assault_rifle, null, null, p, m).range.find(r => r.type === 'Range')?.val;
		m.loadout.m1 = { slots: [{ w: 'mw_ls_spartoi_blade' }], link: '' };
		const noMeleeErr = loadoutChecks(p, m).some(c => c[1].includes('无机械手'));
		const pickCands = equipPickerCandidates({ mode: 'weapon', mountKey: 'm1', slotIdx: 0, q: '', size: '', type: '', src: '', avail: false, fitSp: false }, p, m);
		const noMeleeInPicker = !pickCands.some(w => w.id === 'mw_tactical_melee_weapon');
		const raspOk = r3 === 13 && r2 === 12 && noMeleeErr && noMeleeInPicker;

		return acOk && lustOk && jusOk && holOk && raspOk;
	})()`), true);
});

test("Earthshaker min_size 2, Spartoi Blade dual Melee/Nexus, 6 Mods, 3 SP weapons, and all 7 AI items", () => {
	assert.equal(run(`(() => {
		// Earthshaker Module: Size 2 Sloth OK, Size 1 Everest ERR, Size 2 Sloth shrunk to 1 via Miniaturization ERR!
		p = fixture(6, 'mf_ls_sloth'); m = p.mechs[0];
		p.licenses = { mf_ls_sloth: 2 };
		m.systems = ['ms_ls_earthshaker_module'];
		const slothOk = !loadoutChecks(p, m).some(c => c[1].includes('仅可安装于大小'));
		p.coreBonuses = ['cb_ls_miniaturization'];
		const slothShrunkErr = loadoutChecks(p, m).some(c => c[1].includes('仅可安装于大小 2'));

		// Spartoi Blade dual type Melee + Nexus accepts BOTH Melee-only mod & Ranged Kinetic mod
		p = fixture(6, EVEREST); m = p.mechs[0];
		const sb = WEAPONS.mw_ls_spartoi_blade;
		const sbDual = canModify(sb, MODS.wm_ls_concussive_composites, {}, m) &&
			canModify(sb, MODS.wm_ls_conduction_rounds, {}, m) &&
			canModify(sb, MODS.wm_ls_hydrostatic_induction_mod, {}, m) &&
			!canModify(WEAPONS.mw_tactical_melee_weapon, MODS.wm_ls_hydrostatic_induction_mod, {}, m) &&
			!canModify(WEAPONS.mw_thermal_rifle, MODS.wm_ls_conduction_rounds, {}, m) &&
			canModify(WEAPONS.mw_assault_rifle, MODS.wm_ls_conduction_rounds, {}, m) &&
			canModify(WEAPONS.mw_assault_rifle, MODS.wm_ls_overwhelm_inhibitors, {}, m) &&
			!canModify(WEAPONS.mw_pistol, MODS.wm_ls_overwhelm_inhibitors, {}, m);

		// 3 SP-costing weapons
		const spWeaponsOk = WEAPONS.mw_ls_claiomh_solais.sp === 2 &&
			WEAPONS.mw_ls_precision_plasma_channel.sp === 1 &&
			WEAPONS.mw_ls_threaded_climbing_axe.sp === 1;

		// All 7 AI items (6 systems + 1 weapon Claiomh Solais)
		const aiSysIds = [
			'ms_ls_legion_class_nhp', 'ms_ls_munin_class_nhp', 'ms_ls_change_class_nhp',
			'ms_ls_kannon_class_nhp', 'ms_ls_mordred_class_nhp', 'ms_ls_persephone_class_nhp',
		];
		const allAiTagged = aiSysIds.every(id => SYSTEMS[id]?.tags?.some(t => t.id === 'tg_ai')) &&
			WEAPONS.mw_ls_claiomh_solais.tags.some(t => t.id === 'tg_ai');
		p = fixture(6, EVEREST); m = p.mechs[0];
		p.licenses = { mf_ls_nimue: 3, mf_ls_envy: 3 };
		m.loadout.m0 = { slots: [{ w: 'mw_ls_claiomh_solais' }], link: '' };
		m.systems = ['ms_ls_munin_class_nhp'];
		const aiWeaponCounts = mechAiSummary(p, m).used === 2 && loadoutChecks(p, m).some(c => c[1].includes('AI 数量超限'));

		return slothOk && slothShrunkErr && sbDual && spWeaponsOk && allAiTagged && aiWeaponCounts;
	})()`), true);
});

test("All 33 Liminal Space frames render across Mech, Catalog, Licenses, Play Sheet, Text Sheet, Lore Codex, Quick Lookup & Foundry", () => {
	assert.equal(run(`(() => {
		db.ignoreLimits = true;
		const lsFrames = D.frames.filter(f => f.book_id === 'liminal_space');
		const allRender = lsFrames.length === 33 && lsFrames.every(f => {
			p = fixture(6, f.id); m = p.mechs[0];
			return renderMech(p).includes('阈限空间实地指南') && renderPlaySheet(p) && sheetText(p) && framePreviewHtml(p, f).includes('阈限空间实地指南');
		});
		uiState.frame = { q: '', maker: '', role: '', src: '', book: 'liminal_space', groupBy: 'book', unlocked: false };
		const bookList = frameCatalogList(p);
		uiState.frame = { q: '', maker: '', role: '', src: '', book: '', groupBy: 'maker', unlocked: false };
		uxState.lic = { q: '', maker: '', book: 'liminal_space', selected: false };
		const lsLics = licenseFrames().filter(f => licenseMatches(f, p));
		uxState.lic = { q: '', maker: '', book: '', selected: false };
		const ql = quickLookupSearch('阈限空间', 'frame');
		const qlCb = quickLookupSearch('水占灵仪', 'cb');
		const loreFrameTab = window.LANCER_LORE_CODEX.visibleLoreEntries({ cat: 'frame', q: '', maker: '', src: '', ownedOnly: false, mergeShared: true }, p);
		const codexMakers = ['DFG', 'MOI', 'MO&S'].every(id => loreFrameTab.some(e => e.kindLabel === '厂商档案' && e.maker === id));
		const codexFrames = window.LANCER_LORE_CODEX.visibleLoreEntries({ cat: 'frame', q: '阈限空间', maker: '', src: '', ownedOnly: false, mergeShared: true }, p).filter(e => e.kindLabel !== '厂商档案').length;
		const codexDossiers = window.LANCER_LORE_CODEX.visibleLoreEntries({ cat: 'dossier', q: '阈限空间', maker: '', src: '', ownedOnly: false, mergeShared: true }, p).length;
		// Check jump targets
		const jt1 = resolveCheckTarget('机甲「测试」：请为附加设备导轨指定一件可改装的武器', p).anchor === '#card-mech-weapons';
		const jt2 = resolveCheckTarget('机甲「测试」：撼地模块 仅可安装于大小 2 或更大的机甲（当前大小 1）', p).anchor === '#card-mech-systems';
		const jt3 = resolveCheckTarget('机甲「测试」：龙牙兵刃 为近战武器，骨架特征「无机械手」禁止挂载近战武器', p).anchor === '#card-mech-weapons';
		// Weapon table multi-type matching for Spartoi Blade
		Object.assign(weaponTableState, { q: '龙牙兵刃', mount: '', type: 'Nexus', src: '', avail: false });
		const wtNexus = D.weapons.filter(w => weaponTableMatches(w, p)).some(w => w.id === 'mw_ls_spartoi_blade');
		Object.assign(weaponTableState, { q: '龙牙兵刃', mount: '', type: 'Melee', src: '', avail: false });
		const wtMelee = D.weapons.filter(w => weaponTableMatches(w, p)).some(w => w.id === 'mw_ls_spartoi_blade');
		Object.assign(weaponTableState, { q: '', mount: '', type: '', src: '', avail: false });

		const fOut = foundryPilotData(p);
		db.ignoreLimits = false;
		const res = { allRender, hasTitle: bookList.includes('阈限空间实地指南'), has33: bookList.includes('33 部'),
			lsLics: lsLics.length, ql: ql.length, qlCb: qlCb.length,
			codexMakers, codexFrames, codexDossiers, jt1, jt2, jt3, wtNexus, wtMelee, fMechs: fOut.mechs.length };
		if (!(res.allRender && res.hasTitle && res.has33 && res.lsLics === 24 && res.ql === 33 && res.qlCb >= 1 &&
			res.codexMakers && res.codexFrames === 33 && res.codexDossiers === 24 && res.jt1 && res.jt2 && res.jt3 && res.wtNexus && res.wtMelee && res.fMechs === 1)) {
			console.error('DEBUG Test 10:', res);
			return false;
		}
		return true;
	})()`), true);
});

console.log(`${passed} Liminal Space tests passed.`);

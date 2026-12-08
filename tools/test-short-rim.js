#!/usr/bin/env node
"use strict";
// 《短环带实地指南》（Field Guide: The Short Rim V2.1.1 玩家资料 中文版）全链路自动化测试
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert/strict");

const ROOT = path.join(__dirname, "..");

function createRuntime() {
	const storage = new Map();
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
		"assets/js/showcase-data.js",
		"assets/js/compendium-art.js",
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
		"assets/js/showcase.js",
		"assets/js/compendium.js",
		"assets/js/ux-upgrades.js",
		"assets/js/app.js",
		"assets/js/foundry-export.js",
	];
	for (const f of files) vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
	return code => vm.runInContext(code, ctx);
}

const run = createRuntime();
let passed = 0;
function test(name, fn) {
	try { fn(); console.log("PASS", name); passed++; }
	catch (e) { console.error("FAIL", name, e); process.exitCode = 1; }
}

run(`
function fixture(ll = 0, frame = EVEREST) {
	const p = blankPilot();
	p.ll = ll;
	p.name = "短环带测试";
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

test("Short Rim bundle: FS maker, 2 talents, 6 FS CBs, 11 frames, 25W/40S/4M, exact 66 licensed items & 100% itemBookId", () => {
	assert.deepEqual(JSON.parse(run(`JSON.stringify((() => {
		const srF = D.frames.filter(f => f.book_id === 'short_rim');
		const srW = D.weapons.filter(w => w.pack === '短环带实地指南');
		const srS = D.systems.filter(s => s.pack === '短环带实地指南');
		const srM = D.mods.filter(md => md.pack === '短环带实地指南');
		const srAll = [...srW, ...srS, ...srM];
		const eachLic2 = srF.every(f => [1, 2, 3].every(lv =>
			srAll.filter(x => x.license_id === f.id && x.license_level === lv).length === 2
		));
		return {
			makersTotal: D.manufacturers.length,
			framesTotal: D.frames.length,
			booksTotal: D.frame_books.length,
			fsOk: !!D.manufacturers.find(m => m.id === 'FS') && Z.makers.FS === '边疆方案',
			tals: D.talents.filter(t => t.pack === '短环带实地指南').length,
			cbs: D.core_bonuses.filter(c => c.source === 'FS').length,
			frames: srF.length,
			bigFourFrames: srF.filter(f => ['IPS-N', 'SSC', 'HORUS', 'HA'].includes(f.source)).length,
			fsFrames: srF.filter(f => f.source === 'FS').length,
			weps: srW.length,
			integWeps: srW.filter(w => !w.source).length,
			sys: srS.length,
			talentSys: srS.filter(s => s.talent_item).length,
			mods: srM.length,
			licensedTotal: srAll.filter(x => !!x.source).length,
			eachLic2,
			allPagesOk: srF.every(f => f.pdf_page > 0 && f.book_short === '短环带'),
			allBookIdOk: srAll.every(x => itemBookId(x) === 'short_rim'),
		};
	})())`)), {
		makersTotal: 20, framesTotal: 266, booksTotal: 27,
		fsOk: true, tals: 2, cbs: 6, frames: 11, bigFourFrames: 4, fsFrames: 7,
		weps: 25, integWeps: 2, sys: 40, talentSys: 1, mods: 4, licensedTotal: 66,
		eachLic2: true, allPagesOk: true, allBookIdOk: true,
	});
});

test("Short Rim mechanics: Expedition Harness (+1 repcap), Petardier II Grenade Toolkit (0 SP, Limited 6+ENG/2), Hereward & Hickok integrated weapons, Sulphur Command/Control Network", () => {
	assert.deepEqual(JSON.parse(run(`JSON.stringify((() => {
		// 1. Expedition Harness +1 repcap + breakdown entry
		p = fixture(3, 'mf_sr_hereward'); m = p.mechs[0];
		p.licenses = { mf_sr_hereward: 3 };
		const baseRep = mechStats(p, m).repcap;
		p.coreBonuses = ['cb_sr_expedition_harness'];
		const repDelta = mechStats(p, m).repcap - baseRep;
		const repBreak = mechStatBreakdown(p, m).repcap.rows.some(([lbl, val]) => lbl.includes('远征背负架') && val === '+1');
		const herewardInt = integratedOf(FRAMES[m.frame], p, m).some(w => w.id === 'mw_sr_banner_pike');

		// 2. Hickok VK1 Vajra integrated weapon
		p = fixture(3, 'mf_sr_hickok'); m = p.mechs[0];
		p.licenses = { mf_sr_hickok: 3 };
		const hickokInt = integratedOf(FRAMES[m.frame], p, m).some(w => w.id === 'mw_sr_vk1_vajra');

		// 3. Petardier R2 grants ms_sr_grenade_toolkit via integratedOf, scales Limited with ENG, persists at R3
		p = fixture(4, 'mf_sr_roberts'); m = p.mechs[0];
		p.hase = { hull: 0, agi: 0, sys: 0, eng: 4 };
		p.talents = { t_sr_petardier: 1, t_sr_arsonist: 1, [D.talents[0].id]: 1 };
		const hasAtR1 = integratedOf(FRAMES[m.frame], p, m).some(s => s.id === 'ms_sr_grenade_toolkit');
		p.talents.t_sr_petardier = 2;
		const hasAtR2 = integratedOf(FRAMES[m.frame], p, m).some(s => s.id === 'ms_sr_grenade_toolkit');
		const libAvailR2 = systemLibraryAvailable(SYSTEMS.ms_sr_grenade_toolkit, p);
		const playLimR2 = collectLimitedTrackers(p, m).find(x => x.key === 'int_ms_sr_grenade_toolkit');
		p.talents.t_sr_petardier = 3;
		const hasAtR3 = integratedOf(FRAMES[m.frame], p, m).some(s => s.id === 'ms_sr_grenade_toolkit');

		// 4. Sulphur Command/Control Network scales drone_evasion & drone_edef by SYS
		p = fixture(6, 'mf_sr_sulphur'); m = p.mechs[0];
		p.licenses = { mf_sr_sulphur: 3 };
		p.hase = { hull: 2, agi: 0, sys: 4, eng: 2 };
		m.systems = ['ms_sr_siren_drone', 'ms_sr_blackout_drone'];
		const ctxSul = makeStatCtx(p, m);
		STAT_CTX = ctxSul;
		const sirenHtml = actsHtml(SYSTEMS.ms_sr_siren_drone);
		STAT_CTX = {};

		return {
			repDelta, repBreak, herewardInt, hickokInt,
			hasAtR1, hasAtR2, libAvailR2, toolkitMaxEng4: playLimR2?.max, hasAtR3,
			sulphurDroneEva: ctxSul.drone_evasion, sulphurDroneEdef: ctxSul.drone_edef,
			sirenShows14: sirenHtml.includes('回避14') && sirenHtml.includes('电子防御14'),
		};
	})())`)), {
		repDelta: 1, repBreak: true, herewardInt: true, hickokInt: true,
		hasAtR1: false, hasAtR2: true, libAvailR2: true, toolkitMaxEng4: 8, hasAtR3: true,
		sulphurDroneEva: 4, sulphurDroneEdef: 4, sirenShows14: true,
	});
});

test("Short Rim weapon mods, multi-profile weapons, Variable damage & Kelly (FS vs MO&S) isolation", () => {
	assert.deepEqual(JSON.parse(run(`JSON.stringify((() => {
		const mt = { type: 'Main', key: 'm0' };
		const mtH = { type: 'Heavy', key: 'm1' };
		const mDummy = blankMech(EVEREST);
		// 1. All 4 mod restriction rules
		const shatterBlocksMelee = !canModify(WEAPONS.mw_sr_retractable_urumi, MODS.wm_sr_shattershot_submunitions, mt, mDummy);
		const shatterAllowsRanged = canModify(WEAPONS.mw_sr_battery_cannon, MODS.wm_sr_shattershot_submunitions, mt, mDummy);
		const rockletsMeleeOnly = canModify(WEAPONS.mw_sr_retractable_urumi, MODS.wm_sr_booster_rocklets, mt, mDummy)
			&& !canModify(WEAPONS.mw_sr_heavy_revolver, MODS.wm_sr_booster_rocklets, mt, mDummy);
		const jauntMeleeOnly = canModify(WEAPONS.mw_sr_knuckle_repulsors, MODS.wm_sr_jaunt_key, mt, mDummy)
			&& !canModify(WEAPONS.mw_sr_heavy_revolver, MODS.wm_sr_jaunt_key, mt, mDummy);
		const overchargerSingleOk = canModify(WEAPONS.mw_sr_heavy_revolver, MODS.wm_sr_overcharger_rifling, mt, mDummy)
			&& canModify(WEAPONS.mw_sr_trapper_dmr, MODS.wm_sr_overcharger_rifling, mtH, mDummy)
			&& canModify(WEAPONS.mw_sr_battery_cannon, MODS.wm_sr_overcharger_rifling, mt, mDummy);
		const overchargerBlocks = !canModify(WEAPONS.mw_sr_aura_projector, MODS.wm_sr_overcharger_rifling, mt, mDummy) // Burst 1 AoE
			&& !canModify(WEAPONS.mw_sr_piercer_nexus, MODS.wm_sr_overcharger_rifling, mt, mDummy) // Nexus + Line 3
			&& !canModify(WEAPONS.mw_sr_detonator_spike, MODS.wm_sr_overcharger_rifling, mt, mDummy) // Launcher
			&& !canModify(WEAPONS.mw_sr_retractable_urumi, MODS.wm_sr_overcharger_rifling, mt, mDummy); // Melee

		// 2. Multi-profile & Variable damage helpers
		const shilTypes = weaponAllTypes(WEAPONS.mw_sr_shillelagh_cannon).sort();
		const coachProfiles = WEAPONS.mw_sr_coachgun.profiles.length;
		const trapperDmgs = weaponAllDamageTypes(WEAPONS.mw_sr_trapper_dmr);

		// 3. Kelly collision isolation (FS mf_sr_kelly standard vs MO&S mf_ls_kelly variant of mf_ls_holiday)
		p = fixture(3, EVEREST);
		p.licenses = { mf_ls_holiday: 3 };
		const holUnlocksMosKelly = frameAvailable(p, FRAMES.mf_ls_kelly);
		const holDoesNotUnlockFsKelly = !frameAvailable(p, FRAMES.mf_sr_kelly);
		const holDoesNotUnlockFsKellyWep = !itemAvailable(p, WEAPONS.mw_sr_bushranger_shotgun);
		p.licenses = { mf_sr_kelly: 3 };
		const fsUnlocksFsKelly = frameAvailable(p, FRAMES.mf_sr_kelly);
		const fsDoesNotUnlockMosKelly = !frameAvailable(p, FRAMES.mf_ls_kelly);
		const fsUnlocksAll6 = [...D.weapons, ...D.systems, ...D.mods].filter(x => x.license_id === 'mf_sr_kelly').every(x => itemAvailable(p, x));
		const licOfBushranger = licenseOf(WEAPONS.mw_sr_bushranger_shotgun)?.id;

		// 4. Compendium Short Rim book (11 pure-text frames, Kelly license isolation)
		const cat = mcBuildCatalog();
		const srBook = cat.books.find(b => b.id === 'short_rim');
		const fsKellyEntry = cat.entries.find(e => e.uid === 'formal:mf_sr_kelly');
		const mosKellyEntry = cat.entries.find(e => e.uid === 'formal:mf_ls_kelly');
		const srDossiersClean = cat.entries.filter(e => e.book_id === 'short_rim').every(e => {
			const h = mcRenderDossier(e, cat, cat.entries);
			return !e.hasArt && h.includes('mc-stage-text is-editorial') && !h.includes('<img ') && h.includes(e.zh_name) && !h.includes('[object Object]');
		});

		return {
			shatterBlocksMelee, shatterAllowsRanged, rockletsMeleeOnly, jauntMeleeOnly,
			overchargerSingleOk, overchargerBlocks,
			shilTypes, coachProfiles, trapperDmgs,
			holUnlocksMosKelly, holDoesNotUnlockFsKelly, holDoesNotUnlockFsKellyWep,
			fsUnlocksFsKelly, fsDoesNotUnlockMosKelly, fsUnlocksAll6, licOfBushranger,
			srBookTotal: srBook?.total, srBookArt: srBook?.artCount, srBookText: srBook?.textCount,
			fsKellyLicTotal: fsKellyEntry?.licenseData?.total,
			fsKellyHasBushranger: fsKellyEntry?.licenseData?.ranks?.[2]?.some(x => x.it.id === 'mw_sr_bushranger_shotgun'),
			mosKellyBase: mosKellyEntry?.base_frame_zh,
			srDossiersClean,
		};
	})())`)), {
		shatterBlocksMelee: true, shatterAllowsRanged: true, rockletsMeleeOnly: true, jauntMeleeOnly: true,
		overchargerSingleOk: true, overchargerBlocks: true,
		shilTypes: ["CQB", "Melee"], coachProfiles: 2, trapperDmgs: ["Variable"],
		holUnlocksMosKelly: true, holDoesNotUnlockFsKelly: true, holDoesNotUnlockFsKellyWep: true,
		fsUnlocksFsKelly: true, fsDoesNotUnlockMosKelly: true, fsUnlocksAll6: true, licOfBushranger: "mf_sr_kelly",
		srBookTotal: 11, srBookArt: 0, srBookText: 11,
		fsKellyLicTotal: 6, fsKellyHasBushranger: true, mosKellyBase: "霍利迪",
		srDossiersClean: true,
	});
});

console.log(`\ntest-short-rim：${passed} 项检查全部通过`);

#!/usr/bin/env node
"use strict";
// 《奥德翁实地指南》（The Field Guide to Odeon V1.5 中文版）全链路自动化测试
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
	p.name = "奥德翁测试";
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

test("Odeon bundle: PPMC & AZAI makers, Rhythm tag, Entranced ext_rule, 7 std gear, 2 talents, 12 CBs, 19 frames, 40W/69S/3M, 18 exotics", () => {
	assert.equal(run("D.manufacturers.length"), 20);
	assert.equal(run("D.frames.length"), 266);
	assert.equal(run("D.frame_books.length"), 27);
	assert.deepEqual({ ...run(`(() => {
		const odeFrames = D.frames.filter(f => f.book_id === 'odeon');
		const std = odeFrames.filter(f => !f.variant_of);
		const vars = odeFrames.filter(f => !!f.variant_of);
		const eachLic2 = std.every(f => [1, 2, 3].every(lv =>
			[...D.weapons, ...D.systems, ...D.mods].filter(x => x.license === f.name && x.license_level === lv).length === 2
		));
		const exoOde = allExoticEntries().filter(x => x.it.pack === 'odeon');
		const exemptOde = exoOde.filter(x => x.it.counts_as_exotic === false);
		const gl = getGlossary();
		return {
			ppmcOk: !!D.manufacturers.find(m => m.id === 'PPMC') && Z.makers.PPMC === '扶柩者',
			azaiOk: !!D.manufacturers.find(m => m.id === 'AZAI') && Z.makers.AZAI === '飞天财阀',
			rhythmTag: !!TAGS.tg_ode_rhythm && TAGS.tg_ode_rhythm.name === '节拍',
			entrancedGlossary: gl.list.some(g => g.term === '入迷') && gl.list.some(g => g.term === '节拍'),
			stdPg: D.pilot_gear.filter(g => g.pack === '奥德翁实地指南').length,
			tals: D.talents.filter(t => t.pack === '奥德翁实地指南').length,
			cbsPpmc: D.core_bonuses.filter(c => c.source === 'PPMC').length,
			cbsAzai: D.core_bonuses.filter(c => c.source === 'AZAI').length,
			frames: odeFrames.length,
			stdLen: std.length,
			varLen: vars.length,
			weps: D.weapons.filter(w => w.pack === '奥德翁实地指南').length,
			sys: D.systems.filter(s => s.pack === '奥德翁实地指南').length,
			mods: D.mods.filter(md => md.pack === '奥德翁实地指南').length,
			eachLic2,
			exoLen: exoOde.length,
			exemptLen: exemptOde.length,
			stetindFreeAtLL0: frameAvailable(fixture(0), FRAMES.mf_ode_stetind) && !licenseFrames().some(f => f.id === 'mf_ode_stetind'),
			dropsDmg: WEAPONS.mw_ode_drops_of_jupiter.damage[0].val,
			phlegethonSp: SYSTEMS.ms_ode_phlegethon_class_nhp.sp,
			frankieAi: SYSTEMS.ms_ode_frankie_class_nhp.tags.some(t => t.id === 'tg_ai'),
		};
	})()`) }, {
		ppmcOk: true, azaiOk: true, rhythmTag: true, entrancedGlossary: true,
		stdPg: 7, tals: 2, cbsPpmc: 6, cbsAzai: 6,
		frames: 19, stdLen: 18, varLen: 1,
		weps: 40, sys: 69, mods: 3,
		eachLic2: true, exoLen: 18, exemptLen: 3,
		stetindFreeAtLL0: true, dropsDmg: "1d3+2", phlegethonSp: 2, frankieAi: true,
	});
});

test("Odeon CBs: Blinkspace Arsenal reserve mounts & no dup Heavy, Swan Song save cap 18, Entourage integrated Nexus", () => {
	assert.deepEqual({ ...run(`(() => {
		p = fixture(6, 'mf_ode_oseberg'); m = p.mechs[0];
		p.licenses = { mf_ode_oseberg: 3, mf_ode_clio: 3 };
		p.coreBonuses = ['cb_ode_blinkspace_arsenal', 'cb_ode_entourage'];
		const mts = mountsOf(p, m);
		const hasReserve = mts.some(x => x.key === 'bs_flex' && x.reserve) && mts.some(x => x.key === 'bs_heavy' && x.reserve);
		const hasEntourageInt = integratedOf(FRAMES[m.frame], p, m).some(w => w.id === 'mw_ode_entourage_nexus');
		// Duplicate Heavy across active & reserve triggers error
		m.loadout = {
			m2: { slots: [{ w: 'mw_heavy_machine_gun', mod: '' }], link: '' },
			bs_heavy: { slots: [{ w: 'mw_heavy_machine_gun', mod: '' }], link: '' },
		};
		const dupHeavyErr = loadoutChecks(p, m).some(([lv, txt]) => lv === 'err' && txt.includes('重复的重型武器'));
		m.loadout.bs_heavy.slots[0].w = 'mw_heavy_melee_weapon';
		const distinctHeavyOk = !loadoutChecks(p, m).some(([lv, txt]) => lv === 'err' && txt.includes('重复的重型武器'));
		// Reserve mount rejected by Auto-Stabilizing Hardpoints
		p.coreBonuses.push('cb_auto_stabilizing_hardpoints');
		m.stabilized = 'bs_heavy';
		const stabReserveErr = loadoutChecks(p, m).some(([lv, txt]) => lv === 'err' && txt.includes('自稳定承力点'));
		// Swan Song: +1 save below 18, capped at 18 above
		p = fixture(3, 'mf_ode_oseberg'); m = p.mechs[0]; // base save 10 + grit 2 = 12
		p.licenses = { mf_ode_clio: 3 };
		const saveBefore = mechStats(p, m).save;
		p.coreBonuses = ['cb_ode_swan_song'];
		const saveAfter = mechStats(p, m).save;
		p = fixture(12, 'mf_ode_erato'); m = p.mechs[0]; // base save 11 + grit 6 = 17
		p.licenses = { mf_ode_erato: 3, mf_goblin: 3 };
		p.coreBonuses = ['cb_the_lesson_of_the_open_door', 'cb_ode_swan_song']; // 17 + 2 = 19 -> Swan Song adds 0!
		const saveOver18 = mechStats(p, m).save;
		p.coreBonuses = ['cb_ode_swan_song']; // 17 + 1 = 18
		const saveAt18 = mechStats(p, m).save;
		return { hasReserve, hasEntourageInt, dupHeavyErr, distinctHeavyOk, stabReserveErr, saveBefore, saveAfter, saveAt18, saveOver18 };
	})()`) }, {
		hasReserve: true, hasEntourageInt: true, dupHeavyErr: true, distinctHeavyOk: true, stabReserveErr: true,
		saveBefore: 12, saveAfter: 13, saveAt18: 18, saveOver18: 19,
	});
});

test("Odeon Frame & Weapon hooks: Clio Heavy-in-Main/Aux (+1 SP), Stetind Enkelhet & Reg. Power Cycle, Hecatoncheires SMG min-0 SP mod, Exempt Cybernetics", () => {
	assert.deepEqual({ ...run(`(() => {
		// 1. Clio Blood on the Dance Floor
		p = fixture(2, 'mf_ode_clio'); m = p.mechs[0];
		p.licenses = { mf_ode_clio: 2 };
		const mt = mountsOf(p, m)[0]; // Main/Aux
		const acc0 = slotAccepts(mt, 0, [], m);
		m.loadout = { m0: { slots: [{ w: 'mw_heavy_machine_gun', mod: '' }], link: '' } };
		const acc1AfterHeavy = slotAccepts(mt, 1, m.loadout.m0.slots, m);
		const clioSp = mechStats(p, m).spUsed;
		const clioNoErr = loadoutChecks(p, m).filter(([lv]) => lv === 'err').length === 0;

		// 2. Stetind Enkelhet (2 empty mounts -> +2 armor, +2 HP) + Regenerative Power Cycle
		p = fixture(2, 'mf_ode_stetind'); m = p.mechs[0]; // base HP 6 + grit 1 + hull*2(4) = 11; base armor 0; base SP 5+1=6; base speed 4, save 11, sensor 10
		const stEmpty = mechStats(p, m);
		m.loadout = { m0: { slots: [{ w: 'mw_assault_rifle', mod: '' }], link: '' } };
		const stOneFilled = mechStats(p, m);
		m.stetindSpSpeed = 2; m.stetindSpSave = 3; m.stetindSpSensor = 1; // total 6 <= spare 6
		const stAllocOk = mechStats(p, m);
		const allocErrOk = !loadoutChecks(p, m).some(([lv, t]) => lv === 'err' && t.includes('再生能量循环'));
		m.stetindSpSensor = 2; // total 7 > spare 6
		const allocOverErr = loadoutChecks(p, m).some(([lv, t]) => lv === 'err' && t.includes('再生能量循环'));

		// 3. Hecatoncheires SMG: 1-SP mod costs 0 SP (mod_sp_min: 0)
		p = fixture(3, 'mf_ode_calais'); m = p.mechs[0];
		p.licenses = { mf_ode_calais: 3 };
		m.loadout = { m0: { slots: [{ w: 'mw_ode_hecatoncheires_smg', mod: 'mm_ode_can_opener_concussive_rounds' }], link: '' } };
		const hecModSp = mechStats(p, m).spUsed;

		// 4. Exempt Pallbearer cybernetics don't consume exotic cap, while Inhumation + Motuserpens do
		p = fixture(2); m = p.mechs[0];
		p.exoticUnlocked = ['pg_exo_ode_swarm_limb', 'pg_exo_ode_integrated_weapon', 'pg_exo_ode_mellos_piton_driver', 'pg_exo_ode_motuserpens', 'ms_exo_ode_inhumation'];
		p.gear.items = ['pg_exo_ode_swarm_limb', 'pg_exo_ode_integrated_weapon', 'pg_exo_ode_mellos_piton_driver'];
		const exoExemptUsed = mechExoticSummary(p, m).used;
		p.gear.items[0] = 'pg_exo_ode_motuserpens';
		m.systems = ['ms_exo_ode_inhumation'];
		const exoCountedUsed = mechExoticSummary(p, m).used;

		return {
			clioAllowsHeavy: acc0.includes('Heavy') && !acc0.includes('Superheavy'),
			clioHidesAux: acc1AfterHeavy.length === 0,
			clioSp, clioNoErr,
			stEmptyHp: stEmpty.hp, stEmptyArmor: stEmpty.armor,
			stOneHp: stOneFilled.hp, stOneArmor: stOneFilled.armor,
			stAllocSpeed: stAllocOk.speed, stAllocSave: stAllocOk.save, stAllocSensor: stAllocOk.sensor,
			allocErrOk, allocOverErr,
			hecModSp, exoExemptUsed, exoCountedUsed,
		};
	})()`) }, {
		clioAllowsHeavy: true, clioHidesAux: true, clioSp: 1, clioNoErr: true,
		stEmptyHp: 13, stEmptyArmor: 2, stOneHp: 12, stOneArmor: 1,
		stAllocSpeed: 6, stAllocSave: 14, stAllocSensor: 11,
		allocErrOk: true, allocOverErr: true,
		hecModSp: 0, exoExemptUsed: 0, exoCountedUsed: 2,
	});
});

console.log(`\ntest-odeon：${passed} 项检查全部通过`);

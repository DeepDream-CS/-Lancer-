#!/usr/bin/env node
"use strict";
// 《第六之声》（The Sixth Voice 中文版）全链路自动化测试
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
	p.name = "第六之声测试";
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

test("Sixth Voice bundle: 17 frames (8 std + 9 var incl. M/K2), 22W/23S/6M, exact 48 licensed items & variant adjacency", () => {
	assert.deepEqual({ ...run(`(() => {
		const svF = D.frames.filter(f => f.book_id === 'sixth_voice');
		const std = svF.filter(f => !f.variant_of);
		const vars = svF.filter(f => !!f.variant_of);
		const eachLic2 = std.every(f => [1, 2, 3].every(lv =>
			[...D.weapons, ...D.systems, ...D.mods].filter(x => x.license === f.name && x.license_level === lv).length === 2
		));
		const variantsAdjacent = vars.every(vf => {
			const iBase = D.frames.findIndex(f => f.id === vf.variant_of);
			const iVar = D.frames.findIndex(f => f.id === vf.id);
			if (iBase < 0 || iVar <= iBase) return false;
			for (let k = iBase + 1; k < iVar; k++) if (D.frames[k].variant_of !== vf.variant_of) return false;
			return true;
		});
		return {
			frames: svF.length,
			stdLen: std.length,
			varLen: vars.length,
			weps: D.weapons.filter(w => w.pack === '第六之声').length,
			sys: D.systems.filter(s => s.pack === '第六之声').length,
			mods: D.mods.filter(md => md.pack === '第六之声').length,
			eachLic2,
			variantsAdjacent,
			mk2FreeAtLL0: frameAvailable(fixture(0), FRAMES.mf_sv_mk2) && !licenseFrames().some(f => f.id === 'mf_sv_mk2'),
			fitzTrimmed: FRAMES.mf_sv_fitzgerald.name === 'Fitzgerald',
			twoEfficient: FRAMES.mf_sv_maidens_blush.core_system.efficient === true && FRAMES.mf_sv_black_mountain.core_system.efficient === true,
			blackMtnNoGritFalse: !FRAMES.mf_sv_black_mountain.no_grit_hp,
		};
	})()`) }, {
		frames: 17, stdLen: 8, varLen: 9, weps: 22, sys: 23, mods: 6,
		eachLic2: true, variantsAdjacent: true, mk2FreeAtLL0: true,
		fitzTrimmed: true, twoEfficient: true, blackMtnNoGritFalse: true,
	});
});

test("Sixth Voice collision safety & rules hooks: Subutai vs TMT bnf_subutai, Ripper Mod strips AP, Hazard Weight of Fire, Primrose/Gloire range, Naga/Leoleth notes", () => {
	assert.deepEqual({ ...run(`(() => {
		// 1. Subutai collision safety
		const subByNameId = FRAME_BY_NAME['subutai'].id;
		p = fixture(3); p.licenses = { bnf_subutai: 3 };
		const tmtSubutaiGearAllUnlocked = [...D.weapons, ...D.systems, ...D.mods].filter(x => x.license === 'Subutai').every(x => itemAvailable(p, x));
		const tmtSubutaiGearCount = [...D.weapons, ...D.systems, ...D.mods].filter(x => x.license === 'Subutai').length;
		p = fixture(2); p.licenses = { mf_barbarossa: 2 };
		const svSubutaiUnlockedViaBarbarossa = frameAvailable(p, FRAMES.mf_sv_subutai);
		const diversionOrigin = weaponOrigin(WEAPONS.mw_sv_diversion_rail).text;

		// 2. Ripper Mod strips tg_ap from AP weapon
		p = fixture(3, 'mf_sv_fitzgerald'); m = p.mechs[0];
		p.licenses = { mf_sv_fitzgerald: 3 };
		const carronade = WEAPONS.mw_sv_rapier_class_carronade;
		const hadApBefore = carronade.tags.some(t => t.id === 'tg_ap');
		const pfRipper = effectiveProfile(carronade, null, MODS.mm_sv_ripper_mod, p, m);
		const hasApAfter = pfRipper.tags.some(t => t.id === 'tg_ap');
		const ripperNote = buildWeaponNote(p, m, { w: carronade, mount: mountsOf(p, m)[0], i: 0, mods: [MODS.mm_sv_ripper_mod] }).includes('撕裂者改装');

		// 3. Hazard Weight of Fire (+ceil(Grit/2) Reliable on non-Auxiliary only)
		p = fixture(6, 'mf_sv_hazard'); m = p.mechs[0]; // LL6 -> Grit 3 -> +2 Reliable
		const mtHeavy = mountsOf(p, m)[2];
		const pfPanic = effectiveProfile(WEAPONS.mw_sv_panic_breaker, null, null, p, m, { mount: mtHeavy, i: 0 }); // base Reliable 4 -> 6
		const panicRel = pfPanic.tags.find(t => t.id === 'tg_reliable')?.val;
		const pfAux = effectiveProfile(WEAPONS.mw_pistol, null, null, p, m, { mount: mountsOf(p, m)[0], i: 0 }); // Aux -> untouched!
		const auxRel = pfAux.tags.find(t => t.id === 'tg_reliable')?.val;

		// 4. Primrose (+1 Threat Heavy/SH Melee) + DDMR (+1 Threat) & Gloire (+2 Range CQB)
		p = fixture(3, 'mf_sv_primrose'); m = p.mechs[0];
		const pfFalcata = effectiveProfile(WEAPONS.mw_sv_acrasial_falcata, null, MODS.mm_sv_ddmr, p, m); // base Threat 3 + 1 trait + 1 DDMR = 5
		const falcataThreat = pfFalcata.range.find(r => r.type === 'Threat')?.val;
		p = fixture(2, 'mf_sv_gloire'); m = p.mechs[0];
		const pfShotgun = effectiveProfile(WEAPONS.mw_shotgun, null, null, p, m); // base Range 5 + 2 = 7
		const gloireRange = pfShotgun.range.find(r => r.type === 'Range')?.val;

		// 5. Naga Smart 18+ crit note & Leoleth +2 diff ranged note
		p = fixture(2, 'mf_sv_naga'); m = p.mechs[0];
		const nagaNote = buildWeaponNote(p, m, { w: WEAPONS.mw_sv_shimmering_blade, mount: mountsOf(p, m)[0], i: 0 }).includes('18+');
		p = fixture(2, 'mf_sv_leoleth'); m = p.mechs[0];
		const leoNote = buildWeaponNote(p, m, { w: WEAPONS.mw_assault_rifle, mount: mountsOf(p, m)[0], i: 0 }).includes('+2 难度');

		return {
			subByNameId, tmtSubutaiGearAllUnlocked, tmtSubutaiGearCount, svSubutaiUnlockedViaBarbarossa, diversionOrigin,
			hadApBefore, hasApAfter, ripperNote,
			panicRel, auxRel, falcataThreat, gloireRange, nagaNote, leoNote,
		};
	})()`) }, {
		subByNameId: "bnf_subutai", tmtSubutaiGearAllUnlocked: true, tmtSubutaiGearCount: 6,
		svSubutaiUnlockedViaBarbarossa: true, diversionOrigin: "内建：速不台（第六之声）",
		hadApBefore: true, hasApAfter: false, ripperNote: true,
		panicRel: 6, auxRel: 1, falcataThreat: 5, gloireRange: 7, nagaNote: true, leoNote: true,
	});
});

console.log(`\ntest-sixth-voice：${passed} 项检查全部通过`);

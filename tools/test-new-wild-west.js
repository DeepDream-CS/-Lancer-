#!/usr/bin/env node
"use strict";
// 《新狂野西部》（New Wild West V1.1.10 中文版）全链路自动化测试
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
	p.name = "新西部测试";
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

test("NWW bundle: SCRAPPER maker (no Smartfire), 3 talents, 6 CBs, 11 frames, 27W/43S/2M, exact 66 licensed items & audit fixes", () => {
	assert.deepEqual({ ...run(`(() => {
		const nwwF = D.frames.filter(f => f.book_id === 'new_wild_west');
		const eachLic2 = nwwF.every(f => [1, 2, 3].every(lv =>
			[...D.weapons, ...D.systems, ...D.mods].filter(x => x.license === f.name && x.license_level === lv).length === 2
		));
		return {
			scrapperOk: !!D.manufacturers.find(m => m.id === 'SCRAPPER') && Z.makers.SCRAPPER === '拾荒者',
			noSmartfireMfr: !D.manufacturers.some(m => m.id === 'Smartfire'),
			smartfireLoreKept: D.manufacturers.find(m => m.id === 'SCRAPPER').description.includes('智火公司'),
			tals: D.talents.filter(t => t.pack === '新狂野西部').length,
			cbs: D.core_bonuses.filter(c => c.source === 'SCRAPPER').length,
			frames: nwwF.length,
			weps: D.weapons.filter(w => w.pack === '新狂野西部').length,
			sys: D.systems.filter(s => s.pack === '新狂野西部').length,
			mods: D.mods.filter(md => md.pack === '新狂野西部').length,
			eachLic2,
			ravenNoDupTag: WEAPONS.mw_nww_raven_nexus.tags.filter(t => t.id === 'tg_accurate').length === 1,
			targetSwarmQuickTech: SYSTEMS.ms_nww_targeting_swarm.actions[0].activation === 'Quick Tech' && SYSTEMS.ms_nww_targeting_swarm.actions[0].tech_attack === true,
			botflyNoRecall: SYSTEMS.ms_nww_botfly_drone.deployables[0].recall === 'None',
			threeEfficientCores: ['mf_nww_details', 'mf_nww_midnight', 'mf_nww_onion'].every(id => FRAMES[id].core_system.efficient === true),
			disambiguatedReady: SYSTEMS.ms_nww_ready_for_anything.zh_name === '万全准备',
			nickelNoNull: !JSON.stringify(FRAMES.mf_nww_nickel).includes('null'),
			midnightActiveOk: FRAMES.mf_nww_midnight.core_system.active_effect.includes('8 点燃烧'),
		};
	})()`) }, {
		scrapperOk: true, noSmartfireMfr: true, smartfireLoreKept: true,
		tals: 3, cbs: 6, frames: 11, weps: 27, sys: 43, mods: 2,
		eachLic2: true, ravenNoDupTag: true, targetSwarmQuickTech: true,
		botflyNoRecall: true, threeEfficientCores: true, disambiguatedReady: true,
		nickelNoNull: true, midnightActiveOk: true,
	});
});

test("NWW mechanics: Foil Cladding (+1 repcap), External Rigging (+2 SP), Ballistics-Oriented Design (Junk Launcher), Broken Smartfire (tg_smart), Dime (+1 limited), Details Superheavy & Zola empty mechtype", () => {
	assert.deepEqual(JSON.parse(run(`JSON.stringify((() => {
		p = fixture(6, 'mf_nww_dime'); m = p.mechs[0];
		p.licenses = { mf_nww_dime: 3, mf_nww_details: 3 };
		const baseRep = mechStats(p, m).repcap;
		const baseSp = mechStats(p, m).sp;
		const dimeLimited = mechStats(p, m).limited; // 0 ENG + 1 from WANT NOT = 1
		p.coreBonuses = ['cb_nww_foil_cladding', 'cb_nww_external_rigging', 'cb_nww_ballistics_oriented_design', 'cb_nww_broken_smartfire'];
		const repDelta = mechStats(p, m).repcap - baseRep;
		const spDelta = mechStats(p, m).sp - baseSp;
		const hasJunkLauncher = integratedOf(FRAMES[m.frame], p, m).some(w => w.id === 'mw_nww_junk_launcher');
		// Broken Smartfire unset -> error; set to m0 -> adds tg_smart
		const smartfireMissingErr = loadoutChecks(p, m).some(([lv, t]) => lv === 'err' && t.includes('残损智火'));
		m.smartfireMount = 'm0';
		m.loadout = { m0: { slots: [{ w: 'mw_assault_rifle', mod: '' }], link: '' } };
		const mt0 = mountsOf(p, m)[0];
		const pf = effectiveProfile(WEAPONS.mw_assault_rifle, null, null, p, m, { mount: mt0, i: 0 });
		const smartfireInjected = pf.tags.some(t => t.id === 'tg_smart');
		const smartfireNote = buildWeaponNote(p, m, { w: WEAPONS.mw_assault_rifle, mount: mt0, i: 0 }).includes('残损智火');
		const smartfireOk = !loadoutChecks(p, m).some(([lv, t]) => lv === 'err' && t.includes('残损智火'));

		// Details native Superheavy mount targets both Main mounts cleanly
		p = fixture(3, 'mf_nww_details'); m = p.mechs[0];
		p.licenses = { mf_nww_details: 3 };
		const detMounts = mountsOf(p, m);
		const shTargets = superheavyLinkTargets(detMounts, detMounts[2]).map(x => x.key);

		// Zola empty mechtype renders cleanly
		const zolaRole = frameRoles(FRAMES.mf_nww_zola);
		return { repDelta, spDelta, dimeLimited, hasJunkLauncher, smartfireMissingErr, smartfireInjected, smartfireNote, smartfireOk, shTargets, zolaRole };
	})())`)), {
		repDelta: 1, spDelta: 2, dimeLimited: 1, hasJunkLauncher: true,
		smartfireMissingErr: true, smartfireInjected: true, smartfireNote: true, smartfireOk: true,
		shTargets: ["m0", "m1"], zolaRole: "未指定（测试版）",
	});
});

console.log(`\ntest-new-wild-west：${passed} 项检查全部通过`);

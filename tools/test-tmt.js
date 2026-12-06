#!/usr/bin/env node
"use strict";
// 《特尔克机甲与科技》（Terk Mech & Tech v0.19.0.0）四大厂牌第三方扩展全链路自动化测试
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
	p.name = "特尔克测试";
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

test("TMT v0.19.0.0 bundle merges cleanly with exact counts and 17th rulebook classification", () => {
	assert.equal(run("D.frames.filter(f => f.pack === '特尔克机甲与科技').length"), 20);
	assert.equal(run("D.frames.filter(f => f.pack === '特尔克机甲与科技' && f.source === 'IPS-N').length"), 6);
	assert.equal(run("D.frames.filter(f => f.pack === '特尔克机甲与科技' && f.source === 'SSC').length"), 3);
	assert.equal(run("D.frames.filter(f => f.pack === '特尔克机甲与科技' && f.source === 'HORUS').length"), 4);
	assert.equal(run("D.frames.filter(f => f.pack === '特尔克机甲与科技' && f.source === 'HA').length"), 7);
	assert.equal(run("D.weapons.filter(w => w.pack === '特尔克机甲与科技').length"), 41);
	assert.equal(run("D.systems.filter(s => s.pack === '特尔克机甲与科技').length"), 75);
	assert.equal(run("D.mods.filter(md => md.pack === '特尔克机甲与科技').length"), 5);
	assert.equal(run("D.frames.length"), 208);
	assert.equal(run("D.frame_books.length"), 23);
	assert.equal(run("D.frames.filter(f => f.pack === '特尔克机甲与科技').every(f => f.book_id === 'tmt' && f.book_group === 'thirdparty' && f.official === false && f.pdf_page > 0)"), true);
});

test("Mordred variant frame splices right after Arthur, shares Arthur LL2 license, and has no separate license", () => {
	assert.equal(run(`(() => {
		const idxA = D.frames.findIndex(f => f.id === 'bnf_arthur');
		const idxM = D.frames.findIndex(f => f.id === 'bnf_mordred');
		p = fixture(2);
		const locked = frameAvailable(p, FRAMES.bnf_mordred);
		p.licenses = { bnf_arthur: 2 };
		const unlocked = frameAvailable(p, FRAMES.bnf_arthur) && frameAvailable(p, FRAMES.bnf_mordred);
		const noOwnLic = !licenseFrames().some(f => f.id === 'bnf_mordred');
		return idxA >= 0 && idxM === idxA + 1 && !locked && unlocked && noOwnLic && FRAMES.bnf_mordred.variant_of === 'bnf_arthur';
	})()`), true);
});

test("All 19 TMT licenses have 2 items per rank I/II/III, numeric SP, and proper unlocking", () => {
	assert.equal(run(`(() => {
		const tmtLics = D.frames.filter(f => f.book_id === 'tmt' && !f.variant_of);
		const allSix = tmtLics.length === 19 && tmtLics.every(f => {
			const items = [...D.weapons, ...D.systems, ...D.mods].filter(it => it.pack === '特尔克机甲与科技' && it.source && licenseOf(it) === f);
			return [1, 2, 3].every(lv => items.filter(it => it.license_level === lv).length === 2);
		});
		const allNumSp = [...D.weapons, ...D.systems, ...D.mods].filter(it => it.pack === '特尔克机甲与科技').every(it => it.sp == null || typeof it.sp === 'number');
		p = fixture(3, 'bnf_arthur'); m = p.mechs[0];
		p.licenses = { bnf_arthur: 3 };
		m.systems = ['bns_ultracharger', 'bns_avalon_generator'];
		m.loadout.m1 = { slots: [{ w: 'bnw_clarent', mod: 'bnm_autonomous_edge_alignment' }], link: '' };
		const spOk = mechStats(p, m).spUsed === 7; // 2 + 3 + 2
		return allSix && allNumSp && spOk;
	})()`), true);
});

test("All 7 TMT integrated core weapons and 4 Efficient core systems work properly", () => {
	assert.equal(run(`(() => {
		const pairs = [
			['bnf_dragontail', 'bnw_thermobaric_cloud_deployment_rail'],
			['bnf_painted_lady', 'bnw_redrose_guided_javelin_array'],
			['bnf_geryon', 'bnw_serrated_sun_wormhole_stabilizer'],
			['bnf_arthur', 'bnw_x_caliber_plasmacore'],
			['bnf_kishka', 'bnw_angler_missile'],
			['bnf_yermak', 'bnw_y898_icebreaker_salvager_array'],
			['bnf_togo', 'bnw_chain_claws'],
		];
		const intOk = pairs.every(([fid, wid]) => {
			p = fixture(3, fid); m = p.mechs[0];
			const w = WEAPONS[wid];
			return integratedOf(FRAMES[fid], p, m).some(x => x.id === wid) &&
				weaponOrigin(w).key === 'integrated' &&
				!itemAvailable(p, w);
		});
		const effIds = ['bnf_dragontail', 'bnf_dulius', 'bnf_arthur', 'bnf_subutai'];
		const effOk = effIds.every(id => FRAMES[id].core_system.efficient === true) &&
			D.frames.filter(f => f.book_id === 'tmt' && f.core_system.efficient).length === 4;
		return intOk && effOk;
	})()`), true);
});

test("All 9 TMT AI systems count toward AI cap while Sacrificial Spear does not", () => {
	assert.equal(run(`(() => {
		const aiIds = ['bnai_legion_compcon', 'bnai_ravana_nhp', 'bnai_change_nhp', 'bnai_veles_nhp', 'bnt_ur_packet', 'bnai_thor_nhp', 'bnai_astraeus_nhp', 'bnai_cliodhna_nhp', 'bnai_svarog_nhp'];
		const allTagged = aiIds.every(id => SYSTEMS[id] && (SYSTEMS[id].tags || []).some(t => t.id === 'tg_ai'));
		p = fixture(6, 'bnf_dagon'); m = p.mechs[0];
		p.licenses = { bnf_dagon: 3, bnf_dulius: 3 };
		m.loadout.m1 = { slots: [{ w: 'bnw_sacrificial_spear' }], link: '' };
		m.systems = ['bnt_ur_packet'];
		const okOneAi = mechAiSummary(p, m).used === 1 && !loadoutChecks(p, m).some(c => c[1].includes('AI 数量超限'));
		m.systems = ['bnt_ur_packet', 'bnai_legion_compcon'];
		const overTwoAi = mechAiSummary(p, m).used === 2 && loadoutChecks(p, m).some(c => c[1].includes('AI 数量超限'));
		return allTagged && okOneAi && overTwoAi;
	})()`), true);
});

test("TMT mod restrictions & effects: Carbine Conversion Kit and MK3 Beam Diffuser", () => {
	assert.equal(run(`(() => {
		p = fixture(6); m = p.mechs[0];
		const cck = MODS.bnm_carbine_conversion_kit;
		const mk3 = MODS.bnm_mk3_beam_diffuser;
		const inaccRifle = D.weapons.find(w => w.type === 'Rifle' && (w.tags || []).some(t => t.id === 'tg_inaccurate'));
		const cckOk = canModify(WEAPONS.mw_assault_rifle, cck, {}, m) &&
			(!inaccRifle || !canModify(inaccRifle, cck, {}, m)) &&
			!canModify(WEAPONS.mw_tactical_melee_weapon, cck, {}, m);
		const cckProf = effectiveProfile(WEAPONS.mw_assault_rifle, null, cck, p, m);
		const cckThr = cckProf.range.find(r => r.type === 'Threat')?.val === 3 && cckProf.tags.some(t => t.id === 'tg_inaccurate');
		const cckNote = buildWeaponNote(p, m, { w: WEAPONS.mw_assault_rifle, mount: { type: 'Main', key: 'm0' }, i: 0, mod: cck, mods: [cck] }).includes('CQB');

		// MK3 Beam Diffuser: allows Energy Range & Energy Line, rejects Kinetic, Energy Cone/Blast/Burst, and Melee
		const mk3Ok = canModify(WEAPONS.mw_thermal_rifle, mk3, {}, m) &&
			canModify(WEAPONS.mw_thermal_lance, mk3, {}, m) &&
			!canModify(WEAPONS.mw_assault_rifle, mk3, {}, m) &&
			!canModify(WEAPONS.bnw_arc_suppressor, mk3, {}, m) &&
			!canModify(WEAPONS.bnw_fusion_pike, mk3, {}, m);
		const mk3NoteLine = buildWeaponNote(p, m, { w: WEAPONS.mw_thermal_lance, mount: { type: 'Heavy', key: 'm2' }, i: 0, mod: mk3, mods: [mk3] });
		const mk3NoteRng = buildWeaponNote(p, m, { w: WEAPONS.mw_thermal_rifle, mount: { type: 'Main', key: 'm0' }, i: 0, mod: mk3, mods: [mk3] });
		const restrTxt = modRestrictionsText(cck) + ' | ' + modRestrictionsText(mk3);
		return cckOk && cckThr && cckNote && mk3Ok &&
			mk3NoteLine.includes('锥形 5') && mk3NoteRng.includes('锥形 3') &&
			restrTxt.includes('不可用于带有：不准') && restrTxt.includes('锥形、爆发、溅射');
	})()`), true);
});

test("Painted Lady Guided Blade, Frundsberg At Arm's Length, and Togo Chain Blades mount synergy", () => {
	assert.equal(run(`(() => {
		p = fixture(6, 'bnf_painted_lady'); m = p.mechs[0];
		const th2 = effectiveProfile(WEAPONS.bnw_th2_tomahawk, null, null, p, m);
		const plOk = th2.tags.some(t => t.id === 'tg_smart') && th2.tags.some(t => t.id === 'tg_seeking') &&
			!effectiveProfile(WEAPONS.bnw_clarent, null, null, p, m).tags.some(t => t.id === 'tg_smart');

		p = fixture(6, 'bnf_frundsberg'); m = p.mechs[0];
		const pike = effectiveProfile(WEAPONS.bnw_fusion_pike, null, null, p, m);
		const frOk = pike.tags.find(t => t.id === 'tg_knockback')?.val === 3;

		p = fixture(6, 'bnf_togo'); m = p.mechs[0];
		m.loadout.m0 = { slots: [{ w: 'bnw_chain_glaive' }, { w: 'bnw_chain_blades' }], link: '' };
		const cbNote = buildWeaponNote(p, m, { w: WEAPONS.bnw_chain_glaive, mount: { type: 'Main/Aux', key: 'm0' }, i: 0 });
		return plOk && frOk && cbNote.includes('链刃') && cbNote.includes('杀绝');
	})()`), true);
});

test("TMT grenades/mines categorization, Curveball bonus, and localized deployable types", () => {
	assert.equal(run(`(() => {
		p = fixture(3, 'bnf_rat_king'); m = p.mechs[0];
		p.coreBonuses = ['cb_piof_curveball'];
		const cat1 = systemCategories(SYSTEMS.bns_catalyst_charges);
		const cat2 = systemCategories(SYSTEMS.bns_corrosive_charges);
		const cat3 = systemCategories(SYSTEMS.bns_phase_charges);
		const cat4 = systemCategories(SYSTEMS.bns_sapper_kit);
		const lim = limitedTags(SYSTEMS.bns_catalyst_charges.tags, p, m, SYSTEMS.bns_catalyst_charges).find(t => t.id === 'tg_limited');
		const rkHtml = renderMech(p);
		const depTrap = actsHtml(SYSTEMS.bnd_claptrap);
		const depSub = actsHtml(SYSTEMS.bnd_osun_subaltern_squad);
		const depAmmo = actsHtml(SYSTEMS.bnd_powder_monkey_ammo_depot);
		return cat1.includes('Grenade') && cat1.includes('Mine') &&
			cat2.includes('Grenade') && cat2.includes('Mine') &&
			cat3.includes('Grenade') && cat3.includes('Mine') &&
			cat4.includes('Mine') && lim?.val === 5 &&
			rkHtml.includes('回避12') && !rkHtml.includes('{evasion}') &&
			depTrap.includes('陷阱') && !depTrap.includes('>Trap') &&
			depSub.includes('次级体班组') && !depSub.includes('Subaltern Squad') &&
			depAmmo.includes('弹药库') && !depAmmo.includes('Ammo Depot');
	})()`), true);
});

test("All 20 TMT frames render across Mech, Catalog (by book), Licenses, Play Sheet, Text Sheet, Lore Codex, Quick Lookup & Foundry export", () => {
	assert.equal(run(`(() => {
		db.ignoreLimits = true;
		const tmtFrames = D.frames.filter(f => f.book_id === 'tmt');
		const allRender = tmtFrames.every(f => {
			p = fixture(6, f.id); m = p.mechs[0];
			return renderMech(p).includes('特尔克机甲与科技') && renderPlaySheet(p) && sheetText(p) && framePreviewHtml(p, f).includes('特尔克机甲与科技');
		});
		uiState.frame = { q: '', maker: '', role: '', src: '', book: 'tmt', groupBy: 'book', unlocked: false };
		const bookList = frameCatalogList(p);
		uiState.frame = { q: '', maker: '', role: '', src: '', book: '', groupBy: 'maker', unlocked: false };
		uxState.lic = { q: '', maker: '', book: 'tmt', selected: false };
		const tmtLics = licenseFrames().filter(f => licenseMatches(f, p));
		uxState.lic = { q: '', maker: '', book: '', selected: false };
		const qlHits = quickLookupSearch('特尔克', 'frame');
		const loreDossiers = window.LANCER_LORE_CODEX.visibleLoreEntries({ cat: 'dossier', q: '特尔克', maker: '', src: '', ownedOnly: false, mergeShared: true }, p);
		const loreWeapons = window.LANCER_LORE_CODEX.visibleLoreEntries({ cat: 'weapon', q: '特尔克机甲与科技', maker: '', src: '', ownedOnly: false, mergeShared: true }, p);
		p = fixture(6, 'bnf_mordred'); m = p.mechs[0];
		p.licenses = { bnf_arthur: 3 };
		const exp = foundryPilotData(p);
		const restored = normalizePilot(JSON.parse(JSON.stringify(p)), []);
		db.ignoreLimits = false;
		return allRender && bookList.includes('特尔克机甲与科技') && bookList.includes('20 部') &&
			tmtLics.length === 19 && qlHits.length === 20 &&
			loreDossiers.length === 19 && loreWeapons.length >= 30 &&
			exp.mechs[0].frame === 'bnf_mordred' && restored.mechs[0].frame === 'bnf_mordred';
	})()`), true);
});

test("TMT bundle enforces v3.5 core terminology (Brace = 受身, zero 防备/定身/眩晕/俯卧/擒抱/藏匿)", () => {
	const raw = fs.readFileSync(path.join(ROOT, "assets/js/tmt-data.js"), "utf8");
	for (const banned of ["防备", "定身", "眩晕", "俯卧", "擒抱", "藏匿", "躲藏（Hidden）", "脱离接触", "完全维修"]) {
		assert.equal(raw.includes(banned), false, `Found non-v3.5 term "${banned}" in tmt-data.js`);
	}
	assert.equal(run("SYSTEMS.bns_interjection_weave.effect.includes('执行受身')"), true);
	assert.equal(run("SYSTEMS.bns_full_chassis_reinforcement.effect.includes('进行受身')"), true);
	assert.equal(run("FRAMES.bnf_dulius.traits[1].description.includes('执行受身')"), true);
	assert.equal(run("FRAMES.bnf_suleiman.core_system.passive_effect.includes('进行受身')"), true);
});

console.log(`\ntest-tmt：${passed} 项检查全部通过`);

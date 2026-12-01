#!/usr/bin/env node
"use strict";
// 《星海法典 1.5.1》（Stellar Codex 1.5.1 中文版）全链路自动化测试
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
	p.name = "星海测试";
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

test("Stellar Codex bundle: 1 tag, 13 CBs (8 Big Four + 5 GMS Exotic), 20 Alt Frames (Book #24), 1 integrated weapon, 14 Pilot Gear & Pets, 32 Exotics (Pack #18)", () => {
	assert.equal(run("D.manufacturers.length"), 16);
	assert.equal(run("D.frames.length"), 228);
	assert.equal(run("D.frame_books.length"), 24);
	assert.deepEqual({ ...run(`(() => {
		const scFrames = D.frames.filter(f => f.book_id === 'stellar_codex');
		const scCbs = D.core_bonuses.filter(c => c.pack === '星海法典 1.5.1');
		const scGear = D.pilot_gear.filter(g => g.pack === '星海法典 1.5.1');
		const scIntW = D.weapons.filter(w => w.pack === '星海法典 1.5.1');
		const scExo = allExoticEntries().filter(e => e.it.pack === 'stellar_codex');
		const allGrouped = scFrames.every(f => {
			const iBase = D.frames.findIndex(x => x.id === f.variant_of);
			const iCur = D.frames.findIndex(x => x.id === f.id);
			if (iBase < 0 || iCur <= iBase) return false;
			for (let k = iBase + 1; k < iCur; k++) {
				if (D.frames[k].variant_of !== f.variant_of) return false;
			}
			return true;
		});
		const effCount = scFrames.filter(f => f.core_system?.efficient).length;
		return {
			tagOk: !!TAGS.tg_sc_pet && TAGS.tg_sc_pet.name === '宠物',
			framesLen: scFrames.length,
			byMaker: ['IPS-N','SSC','HORUS','HA'].map(mk => scFrames.filter(f => f.source === mk).length).join(','),
			allVariant: scFrames.every(f => !!f.variant_of && !licenseFrames().some(lf => lf.id === f.id)),
			allGrouped,
			effCount,
			doveNotEff: !FRAMES.mf_sc_dove.core_system.efficient,
			cbsLen: scCbs.length,
			cbsExotic: scCbs.filter(c => c.counts_as_exotic).length,
			allCbZhOk: D.core_bonuses.every(c => !!Z.cb[nk(c.name)]?.name),
			allFrameZhOk: D.frames.every(f => !!Z.frames[nk(f.name)]),
			gearLen: scGear.filter(g => !g.pet).length,
			petsLen: scGear.filter(g => g.pet).length,
			intWLen: scIntW.length,
			exoPackOk: window.LANCER_EXOTICS.packs.length === 18 && window.LANCER_EXOTICS.packs.some(pk => pk.id === 'stellar_codex'),
			exoCounts: ['weapon','system','mod'].map(k => scExo.filter(e => e.kind === k).length).join(','),
			booksOk: scFrames.every(f => f.book_group === 'thirdparty' && f.official === false && f.pdf_page > 0),
		};
	})()`) }, {
		tagOk: true,
		framesLen: 20,
		byMaker: "5,5,5,5",
		allVariant: true,
		allGrouped: true,
		effCount: 19,
		doveNotEff: true,
		cbsLen: 13,
		cbsExotic: 5,
		allCbZhOk: true,
		allFrameZhOk: true,
		gearLen: 8,
		petsLen: 6,
		intWLen: 1,
		exoPackOk: true,
		exoCounts: "8,23,1",
		booksOk: true,
	});
});

test("Core Bonuses: Lesson of Devouring Void (+2 SP + Protocol), 5 GMS Exotic Core Bonuses count toward 2-Exotic-Gear cap & show badge", () => {
	assert.deepEqual({ ...run(`(() => {
		p = fixture(9); m = p.mechs[0];
		const baseSp = mechStats(p, m).sp;
		p.licenses = { mf_pegasus: 3 };
		const horusUnlocked = cbEligible(p, CBS.cb_sc_lesson_of_the_devouring_void, 1);
		p.coreBonuses = ['cb_sc_lesson_of_the_devouring_void'];
		const spDelta = mechStats(p, m).sp - baseSp;
		const protoHit = collectActionSheet(p, m).protocol.some(a => a.title.includes('吞噬虚空之课'));

		// 5 GMS Exotic Core Bonuses count toward 2-exotic limit!
		p.coreBonuses = ['cb_sc_floratech_chassis', 'cb_sc_hardlight_shield'];
		const exo2 = mechExoticSummary(p, m);
		const okAt2 = exo2.used === 2 && !loadoutChecks(p, m).some(c => c[1].includes('异域装备数量超限'));
		p.exoticUnlocked = ['ms_exo_sc_void_emblem'];
		m.systems = ['ms_exo_sc_void_emblem'];
		const exo3 = mechExoticSummary(p, m);
		const overAt3 = exo3.used === 3 && loadoutChecks(p, m).some(c => c[1].includes('异域装备数量超限'));
		const cbCardHasExoTag = progressParts(p).cbs.includes('cb_sc_floratech_chassis') && progressParts(p).cbs.includes('奇异装备');
		return { horusUnlocked, spDelta, protoHit, okAt2, overAt3, cbCardHasExoTag };
	})()`) }, {
		horusUnlocked: true,
		spDelta: 2,
		protoHit: true,
		okAt2: true,
		overAt3: true,
		cbCardHasExoTag: true,
	});
});

test("Alt Frame mechanics: Bonny (+5 deployable/drone HP + integrated Catapult), Unicorn (5 mounts), Dove (Seneschal dynamic stats), Tomyris (Hyperdense Munitions Knockback 1/2), Azure/Sable/Cerise license gating", () => {
	assert.deepEqual({ ...run(`(() => {
		// Bonny: integrated Remote Deployment Catapult + System Link (+5 deployable/drone HP)
		p = fixture(4, 'mf_sc_bonny'); m = p.mechs[0];
		p.licenses = { mf_ext_kidd: 2 };
		const bonnyUnlocked = frameAvailable(p, FRAMES.mf_sc_bonny);
		const bonnyInt = integratedOf(FRAMES.mf_sc_bonny, p, m).some(w => w.id === 'mw_sc_remote_deployment_catapult');
		const catOrigin = weaponOrigin(WEAPONS.mw_sc_remote_deployment_catapult).text;
		m.systems = ['ms_turret_drones'];
		STAT_CTX = makeStatCtx(p, m);
		const turretHtml = actsHtml(SYSTEMS.ms_turret_drones); // base 5 HP + 5 from System Link = 10 HP
		STAT_CTX = {};

		// Unicorn: 5 mounts
		const unicornMounts = mountsOf(fixture(4, 'mf_sc_unicorn'), blankMech('mf_sc_unicorn')).length;

		// Dove: Seneschal Drone dynamic HP 8 + grit (LL4 grit=2 -> 10 HP), evasion = mech evasion
		p = fixture(4, 'mf_sc_dove'); m = p.mechs[0];
		p.hase.agi = 2; // Dove evasion 7 + 2 = 9
		STAT_CTX = makeStatCtx(p, m);
		const doveHtml = actsHtml(FRAMES.mf_sc_dove.core_system);
		STAT_CTX = {};

		// Tomyris: Hyperdense Munitions -> Assault Rifle gains Knockback 1; Anti-Materiel Rifle (Loading) gains Knockback 2; Melee unchanged
		p = fixture(4, 'mf_sc_tomyris'); m = p.mechs[0];
		const arKb = effectiveProfile(WEAPONS.mw_assault_rifle, null, null, p, m).tags.find(t => t.id === 'tg_knockback')?.val;
		const amrKb = effectiveProfile(WEAPONS.mw_anti_materiel_rifle, null, null, p, m).tags.find(t => t.id === 'tg_knockback')?.val;
		const meleeKb = effectiveProfile(WEAPONS.mw_tactical_melee_weapon, null, null, p, m).tags.find(t => t.id === 'tg_knockback');

		// Expansion base licenses (Emperor -> Azure, White Witch -> Sable, Lich -> Cerise)
		const pExp = fixture(6);
		pExp.licenses = { mf_ext_emperor: 2, mf_ext_white_witch: 2, mf_ext_lich: 2 };
		const expVariantsUnlock = frameAvailable(pExp, FRAMES.mf_sc_azure) && frameAvailable(pExp, FRAMES.mf_sc_sable) && frameAvailable(pExp, FRAMES.mf_sc_cerise);
		// Azure uses normal Grit HP (not Emperor's Storm Shield no_grit_hp)
		pExp.mechs = [blankMech('mf_sc_azure')];
		const azureGritHp = mechStats(pExp, pExp.mechs[0]).hp === 8 + LV(6).grit + pExp.hase.hull * 2;

		return {
			bonnyUnlocked,
			bonnyInt,
			catOriginOk: catOrigin.includes('邦妮'),
			bonnySystemLinkHp: turretHtml.includes('10 HP'),
			unicornMounts,
			doveSeneschalOk: doveHtml.includes('10 HP') && doveHtml.includes('回避9'),
			arKb,
			amrKb,
			meleeNoKb: !meleeKb,
			expVariantsUnlock,
			azureGritHp,
		};
	})()`) }, {
		bonnyUnlocked: true,
		bonnyInt: true,
		catOriginOk: true,
		bonnySystemLinkHp: true,
		unicornMounts: 5,
		doveSeneschalOk: true,
		arKb: 1,
		amrKb: 2,
		meleeNoKb: true,
		expVariantsUnlock: true,
		azureGritHp: true,
	});
});

test("32 Stellar Codex Exotics & 14 Pilot Gear/Pets: ENTITY mod (Melee-only + Overkill + AI), MINUET (AI), Recursion Weapon (no_mods/no_core_bonus/1SP), Microshaper (Grenade), dedicated Pet slot roundtrip", () => {
	assert.deepEqual({ ...run(`(() => {
		p = fixture(6); m = p.mechs[0];
		p.exoticUnlocked = ['mw_exo_sc_recursion_weapon', 'wm_exo_sc_entity_comp_con', 'ms_exo_sc_minuet_vp', 'ms_exo_sc_environmental_microshaper'];

		// Recursion Weapon: 1 SP, no_mods, no_core_bonus
		const rec = WEAPONS.mw_exo_sc_recursion_weapon;
		const recChecks = rec.sp === 1 && !canModify(rec, MODS.wm_thermal_charge, { type: 'Main' }, m) && rec.no_core_bonus === true;

		// ENTITY-Class Comp/Con: 3 SP, Melee only, adds Overkill, counts toward AI cap
		const ent = MODS.wm_exo_sc_entity_comp_con;
		const entModOk = ent.sp === 3 && canModify(WEAPONS.mw_tactical_melee_weapon, ent, { type: 'Main' }, m) &&
			!canModify(WEAPONS.mw_assault_rifle, ent, { type: 'Main' }, m) &&
			effectiveProfile(WEAPONS.mw_tactical_melee_weapon, null, ent, p, m).tags.some(t => t.id === 'tg_overkill');

		// ENTITY mod + MINUET VP = 2 AI (exceeds 1 AI cap) & 2 Exotic Gear (passes 2 Exotic cap)
		m.loadout.m0 = { slots: [{ w: 'mw_tactical_melee_weapon', mod: 'wm_exo_sc_entity_comp_con' }], link: '' };
		m.systems = ['ms_exo_sc_minuet_vp'];
		const aiAndExoOk = mechAiSummary(p, m).used === 2 && loadoutChecks(p, m).some(c => c[1].includes('AI 数量超限')) &&
			mechExoticSummary(p, m).used === 2 && !loadoutChecks(p, m).some(c => c[1].includes('异域装备数量超限'));

		// Environmental Microshaper recognized as Grenade (Tactical Belt eligible)
		const microGrenade = systemCategories(SYSTEMS.ms_exo_sc_environmental_microshaper).includes('Grenade') &&
			beltEligible(SYSTEMS.ms_exo_sc_environmental_microshaper);

		// Pilot Gear & dedicated Pet slot roundtrip
		p.gear.items = ['pg_sc_chronoscope', 'pg_sc_grav_handle', 'pg_sc_infinite_toolbox'];
		p.gear.pet = 'pg_sc_pet_voidwyrm';
		const normP = normalizePilot(JSON.parse(JSON.stringify(p)), []);
		const badPetP = normalizePilot({ ...JSON.parse(JSON.stringify(p)), gear: { ...p.gear, pet: 'pg_sc_chronoscope' } }, []);
		const pilotHtml = renderPilot(normP);
		const textSheet = sheetText(normP);
		const fvtt = foundryPilotData(normP);

		return {
			recChecks,
			entModOk,
			aiAndExoOk,
			microGrenade,
			petRoundtrip: normP.gear.pet === 'pg_sc_pet_voidwyrm' && badPetP.gear.pet === '',
			petInUi: pilotHtml.includes('星际宠物') && pilotHtml.includes('虚空幼龙'),
			petInSheetAndFvtt: textSheet.includes('虚空幼龙') && fvtt.history.includes('星际宠物：虚空幼龙'),
		};
	})()`) }, {
		recChecks: true,
		entModOk: true,
		aiAndExoOk: true,
		microGrenade: true,
		petRoundtrip: true,
		petInUi: true,
		petInSheetAndFvtt: true,
	});
});

test("v3.5 terminology clean (quote 勇气真正地 preserved), and all 20 Alt Frames render end-to-end", () => {
	const raw = fs.readFileSync(path.join(ROOT, "assets/js/stellar-codex-data.js"), "utf8");
	assert(raw.includes("勇气真正地"), "Lesson of the Infinite Gaze flavor quote must stay intact");
	const stripped = raw.replace(/勇气真正地/g, "");
	for (const banned of ["定身", "眩晕", "震慑", "强韧", "攻击骰", "挂载位", "散弹枪", "勇气", "轻掩护", "重掩护", "匿迹", "瀑布失控", "炉心熔解", "加农炮", "杂兵", "执照", "完全修理", "完全修复", "完整修复", "伙伴礼宾单元", "擒抱", "短休", "长休", "巴罗尔", "德雷克", "鬼面天蛾", "丧服蝶", "白女巫", "九头蛇", "哈里森军械库"]) {
		assert(!stripped.includes(banned), `Found banned term "${banned}" in stellar-codex-data.js`);
	}
	assert.deepEqual({ ...run(`(() => {
		const scIds = D.frames.filter(f => f.book_id === 'stellar_codex').map(f => f.id);
		const renderAll = scIds.length === 20 && scIds.every(id => {
			p = fixture(6, id);
			db.ignoreLimits = true;
			const ok = renderMech(p).includes(frameName(FRAMES[id])) && renderPlaySheet(p).length > 0 && sheetText(p).length > 0;
			const fvtt = foundryPilotData(p);
			return ok && !!fvtt && fvtt.mechs.length === 1;
		});
		db.ignoreLimits = false;
		const qlHit = quickLookupSearch('托米丽司', 'frame').some(x => x.id === 'mf_sc_tomyris') &&
			quickLookupSearch('吞噬虚空之课', 'cb').some(x => x.id === 'cb_sc_lesson_of_the_devouring_void') &&
			quickLookupSearch('小步舞曲', 'exotic').some(x => x.id === 'ms_exo_sc_minuet_vp') &&
			quickLookupSearch('晕眩瀑流炮', 'exotic').some(x => x.id === 'mw_exo_sc_vertigo_cascade');
		const scLore = window.LANCER_LORE_CODEX.visibleLoreEntries({ cat: '', q: '星海法典', maker: '', src: '', ownedOnly: false, mergeShared: true }, p);
		return { renderAll, qlHit, loreOk: scLore.length >= 20 };
	})()`) }, {
		renderAll: true,
		qlHit: true,
		loreOk: true,
	});
});

console.log(`\ntest-stellar-codex：${passed} 项检查全部通过`);

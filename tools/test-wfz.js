#!/usr/bin/env node
"use strict";
// 《扎莱夫斯基兵工厂》（Waffenfabrik Zalewski 中文版）全链路自动化测试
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
	p.name = "扎氏测试";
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

test("Wa.Zal bundle: WA.ZAL maker, Serjeant talent, 6 CBs, 17 frames (12 std + 5 var), 21W/47S/9M, Book #23", () => {
	assert.equal(run("D.manufacturers.length"), 16);
	assert.equal(run("D.frames.length"), 228);
	assert.equal(run("D.frame_books.length"), 24);
	assert.deepEqual({ ...run(`(() => {
		const mk = D.manufacturers.find(m => m.id === 'WA.ZAL');
		const wfzFrames = D.frames.filter(f => f.book_id === 'waffenfabrik_zalewski');
		const stdFrames = wfzFrames.filter(f => !f.variant_of);
		const varFrames = wfzFrames.filter(f => !!f.variant_of);
		const wfzCbs = D.core_bonuses.filter(c => c.source === 'WA.ZAL');
		const wfzTals = D.talents.filter(t => t.pack === '扎莱夫斯基兵工厂');
		const wfzWeps = D.weapons.filter(w => w.pack === '扎莱夫斯基兵工厂');
		const wfzSys = D.systems.filter(s => s.pack === '扎莱夫斯基兵工厂');
		const wfzMods = D.mods.filter(md => md.pack === '扎莱夫斯基兵工厂');
		const eachLic2 = stdFrames.every(f => [1, 2, 3].every(lv =>
			[...D.weapons, ...D.systems, ...D.mods].filter(x => x.license === f.name && x.license_level === lv).length === 2
		));
		const variantsAdjacent = varFrames.every(vf => {
			const iBase = D.frames.findIndex(f => f.id === vf.variant_of);
			const iVar = D.frames.findIndex(f => f.id === vf.id);
			return iBase >= 0 && iVar === iBase + 1;
		});
		const allCbZhOk = D.core_bonuses.every(c => !!Z.cb[nk(c.name)]?.name) && wfzCbs.every(c => !!Z.cb[nk(c.name)]?.name);
		const allFrameZhOk = D.frames.every(f => !!Z.frames[nk(f.name)]) && wfzFrames.every(f => !!Z.frames[nk(f.name)]);
		return {
			makerOk: !!mk && mk.name === '扎莱夫斯基兵工厂' && Z.makers['WA.ZAL'] === '扎莱夫斯基兵工厂',
			talOk: wfzTals.length === 1 && wfzTals[0].id === 't_wfz_serjeant' && plain('talent', wfzTals[0]) === '军士长',
			framesLen: wfzFrames.length,
			stdLen: stdFrames.length,
			varLen: varFrames.length,
			cbsLen: wfzCbs.length,
			wepsLen: wfzWeps.length,
			sysLen: wfzSys.length,
			modsLen: wfzMods.length,
			eachLic2,
			variantsAdjacent,
			noVarLicense: varFrames.every(vf => !licenseFrames().some(lf => lf.id === vf.id)),
			booksOk: wfzFrames.every(f => f.book_group === 'thirdparty' && f.official === false && f.pdf_page > 0),
			allCbZhOk,
			allFrameZhOk,
		};
	})()`) }, {
		makerOk: true,
		talOk: true,
		framesLen: 17,
		stdLen: 12,
		varLen: 5,
		cbsLen: 6,
		wepsLen: 21,
		sysLen: 47,
		modsLen: 9,
		eachLic2: true,
		variantsAdjacent: true,
		noVarLicense: true,
		booksOk: true,
		allCbZhOk: true,
		allFrameZhOk: true,
	});
});

test("WA.ZAL Core Bonuses: 3-rank gating, Simplified Systems (+2 HP), ERA (0-SP integrated, ignores ENG), Aftermarket Upgrades, Depleted Uranium Protocol", () => {
	assert.deepEqual({ ...run(`(() => {
		p = fixture(6); m = p.mechs[0];
		p.licenses = { mf_wfz_brown_goose: 2 };
		const lockedAt2 = !cbEligible(p, CBS.cb_wfz_simplified_systems, 1);
		p.licenses = { mf_wfz_brown_goose: 3 };
		const unlockedAt3 = cbEligible(p, CBS.cb_wfz_simplified_systems, 1);
		const baseHp = mechStats(p, m).hp;
		p.coreBonuses = ['cb_wfz_simplified_systems'];
		const hpDelta = mechStats(p, m).hp - baseHp;

		// Explosive Reactive Armour: auto-integrated 0-SP ms_wfz_era, ignores ENG=6 limited bonus (stays 3)
		p.hase.eng = 6;
		p.coreBonuses = ['cb_wfz_explosive_reactive_armour'];
		const integIds = integratedOf(FRAMES[m.frame], p, m).map(x => x.id);
		const eraSys = SYSTEMS.ms_wfz_era;
		const eraLimEng6 = limitedTags(eraSys.tags, p, m, eraSys).find(t => t.id === 'tg_limited')?.val;
		const eraOrigin = weaponOrigin(eraSys).text;
		const eraNotManual = !itemAvailable(p, eraSys);
		const eraLibAvail = systemLibraryAvailable(eraSys, p);
		const eraSpUsed = mechStats(p, m).spUsed;

		// Depleted Uranium Components -> Play Sheet Protocol bucket
		p.coreBonuses = ['cb_wfz_depleted_uranium_components'];
		const duProto = collectActionSheet(p, m).protocol.some(a => a.title.includes('贫铀组件'));

		// Aftermarket Upgrades: removes trait index & suppresses rule hook
		p = fixture(6, 'mf_wfz_blue_lake'); m = p.mechs[0];
		p.licenses = { mf_wfz_blue_lake: 3, mf_wfz_black_ambassador: 3 };
		p.coreBonuses = ['cb_wfz_aftermarket_upgrades', 'cb_sloped_plating'];
		const blueLakeArmorBase = mechStats(p, m).armor; // Forced 0 by 柔性机体 even with Sloped Plating!
		const flexibleIdx = FRAMES.mf_wfz_blue_lake.traits.findIndex(t => t.name === '柔性机体');
		m.aftermarketTrait = String(flexibleIdx);
		const blueLakeArmorRemoved = mechStats(p, m).armor; // Now 1 from Sloped Plating!
		const removedNoteHtml = frameRulesHtml(FRAMES.mf_wfz_blue_lake, 'current', m);
		const removedNoteOk = removedNoteHtml.includes('售后改装已移除：柔性机体') && !mechTraits(m).some(t => t.name === '柔性机体');

		return {
			lockedAt2,
			unlockedAt3,
			hpDelta,
			eraIntegrated: integIds.includes('ms_wfz_era'),
			eraLimEng6,
			eraOriginOk: eraOrigin.includes('爆炸反应装甲'),
			eraNotManual,
			eraLibAvail,
			eraSpUsed,
			duProto,
			blueLakeArmorBase,
			blueLakeArmorRemoved,
			removedNoteOk,
		};
	})()`) }, {
		lockedAt2: true,
		unlockedAt3: true,
		hpDelta: 2,
		eraIntegrated: true,
		eraLimEng6: 3,
		eraOriginOk: true,
		eraNotManual: true,
		eraLibAvail: true,
		eraSpUsed: 0,
		duProto: true,
		blueLakeArmorBase: 0,
		blueLakeArmorRemoved: 1,
		removedNoteOk: true,
	});
});

test("KS series mechanics: Blue Lake (+1 Melee Threat & Armor 0), Orange Worm (Simple Processors, Modular Armaments, core-only mods, dual Rocket Rifle), KS-2 integrated, KS-6.V Efficient", () => {
	assert.deepEqual({ ...run(`(() => {
		// KS-5 Blue Lake: 弹性伸缩 adds +1 Threat to Melee weapons (Tactical Melee Weapon 1 -> 2), Blister Charges gets Curveball +2
		p = fixture(6, 'mf_wfz_blue_lake'); m = p.mechs[0];
		const meleeThreat = effectiveProfile(WEAPONS.mw_tactical_melee_weapon, null, null, p, m).range.find(r => r.type === 'Threat')?.val;
		const rifleThreat = effectiveProfile(WEAPONS.mw_assault_rifle, null, null, p, m).range.find(r => r.type === 'Threat');
		p.coreBonuses = ['cb_piof_curveball'];
		const blisterLim = limitedTags(SYSTEMS.ms_wfz_blister_charges.tags, p, m, SYSTEMS.ms_wfz_blister_charges).find(t => t.id === 'tg_limited')?.val;

		// KS-7 Orange Worm: 简易处理器 (+1 SP per AI system), 模块化武装 (duplicate unique mods OK on different mounts, >1 mod on same mount rejected), 2 frame_only mods
		p = fixture(6, 'mf_wfz_orange_worm'); m = p.mechs[0];
		p.licenses = { mf_wfz_orange_worm: 3, mf_wfz_yellow_hypothesis: 3 };
		const sp0 = mechStats(p, m).spUsed;
		m.systems = ['ms_comp_con_class_assistant_unit']; // 2 SP AI -> +1 SP = 3 SP on KS-7
		const aiSpOnKs7 = mechStats(p, m).spUsed - sp0;
		// Frame-only mods available on KS-7, blocked on Everest
		const coreModsOnKs7 = itemAvailable(p, MODS.wm_wfz_multispectral_suppressor, m) && itemAvailable(p, MODS.wm_wfz_paint_warheads, m) &&
			canModify(WEAPONS.mw_assault_rifle, MODS.wm_wfz_multispectral_suppressor, { type: 'Main' }, m) &&
			itemOptions(p, [MODS.wm_wfz_multispectral_suppressor], '', () => true, m).includes('核心专属 · KS-7 橙虫');
		const evMech = blankMech(EVEREST);
		const coreModsBlockedOnEv = !itemAvailable(p, MODS.wm_wfz_multispectral_suppressor, evMech) && !canModify(WEAPONS.mw_assault_rifle, MODS.wm_wfz_multispectral_suppressor, { type: 'Main' }, evMech);
		// Duplicate unique mod across two mounts allowed on KS-7 (no Unique error)
		m.systems = [];
		m.loadout.m0 = { slots: [{ w: 'mw_assault_rifle', mod: 'wm_wfz_basebleed_rounds' }], link: '' };
		m.loadout.m1 = { slots: [{ w: 'mw_assault_rifle', mod: 'wm_wfz_basebleed_rounds' }], link: '' };
		const dupUniqueModAllowed = !checks(p).some(c => c[1].includes('独特装备不能重复'));
		// Same mount having 2 mods (e.g. Flex with 2 Aux weapons both modded) rejected by 模块化武装
		m.loadout.m0 = { slots: [{ w: 'mw_pistol', mod: 'wm_wfz_basebleed_rounds' }, { w: 'mw_pistol', mod: 'wm_wfz_paint_warheads' }], link: '' };
		const twoModsOneMountRejected = loadoutChecks(p, m).some(c => c[1].includes('模块化武装'));
		// Oberth Rocket Rifle dual type Launcher/Rifle
		const oberthDual = mechWeaponTypes(WEAPONS.mw_wfz_oberth_rocket_rifle, m).join('/') === 'Launcher/Rifle' &&
			canModify(WEAPONS.mw_wfz_oberth_rocket_rifle, MODS.wm_wfz_wire_guide_systems, { type: 'Main' }, m);

		// KS-2 Pink Disk integrated Vistula Volley Howitzer & KS-6.V Basalt Tower Efficient
		const ks2Int = integratedOf(FRAMES.mf_wfz_pink_disk, fixture(4, 'mf_wfz_pink_disk'), blankMech('mf_wfz_pink_disk')).some(w => w.id === 'mw_wfz_vistula_volley_howitzer');
		const ks6vEff = !!FRAMES.mf_wfz_basalt_tower.core_system.efficient && framePreviewHtml(p, FRAMES.mf_wfz_basalt_tower).includes('高效 · 场景结束时返还 1 CP');

		return {
			meleeThreat,
			rifleNoThreatAdded: !rifleThreat,
			blisterLim,
			aiSpOnKs7,
			coreModsOnKs7,
			coreModsBlockedOnEv,
			dupUniqueModAllowed,
			twoModsOneMountRejected,
			oberthDual,
			ks2Int,
			ks6vEff,
		};
	})()`) }, {
		meleeThreat: 2,
		rifleNoThreatAdded: true,
		blisterLim: 5,
		aiSpOnKs7: 3,
		coreModsOnKs7: true,
		coreModsBlockedOnEv: true,
		dupUniqueModAllowed: true,
		twoModsOneMountRejected: true,
		oberthDual: true,
		ks2Int: true,
		ks6vEff: true,
	});
});

test("TR / SS series mechanics: TR-8 Distributed Grid + Internal Hardpoint, TR-8A integrated, TR-9 Heavy Drone Frames (+2 Armor/+1 Evasion), TR-10/10S Analog Core, TR-11 Sawn-Off, TR-12 Chain Rotor/Svejk/SS-12 Efficient", () => {
	assert.deepEqual({ ...run(`(() => {
		// TR-8 Black Ambassador: 分布式电网 (max 2 SP) + 内置挂点 (-1 SP & +1 charge on 1 Grenade/Mine)
		p = fixture(6, 'mf_wfz_black_ambassador'); m = p.mechs[0];
		p.licenses = { mf_wfz_black_ambassador: 3, mf_ext_sunzi: 3 };
		m.systems = ['ms_ext_blink_charges']; // 3 SP, Grenade/Mine, Limited 3
		const gridBlocks3Sp = loadoutChecks(p, m).some(c => c[1].includes('分布式电网'));
		m.wfzHardpointSys = 'ms_ext_blink_charges'; // -1 SP -> 2 SP, Limited 3 -> 4!
		const hardpointPassesGrid = !loadoutChecks(p, m).some(c => c[1].includes('分布式电网'));
		const hardpointSp = mechStats(p, m).spUsed;
		const hardpointLim = limitedTags(SYSTEMS.ms_ext_blink_charges.tags, p, m, SYSTEMS.ms_ext_blink_charges).find(t => t.id === 'tg_limited')?.val;
		// Removing 分布式电网 via Aftermarket Upgrades also allows 3-SP non-grenade systems
		p.coreBonuses = ['cb_wfz_aftermarket_upgrades'];
		m.wfzHardpointSys = '';
		m.systems = ['ms_sekhmet_class_nhp']; // 3 SP non-grenade
		const gridBlocksSekhmet = loadoutChecks(p, m).some(c => c[1].includes('分布式电网'));
		m.aftermarketTrait = String(FRAMES.mf_wfz_black_ambassador.traits.findIndex(t => t.name === '分布式电网'));
		const aftermarketBypassesGrid = !loadoutChecks(p, m).some(c => c[1].includes('分布式电网'));

		// TR-8A Black Sun integrated Pulsar-Class Energy Projector
		const tr8aInt = integratedOf(FRAMES.mf_wfz_black_sun, fixture(4, 'mf_wfz_black_sun'), blankMech('mf_wfz_black_sun')).some(w => w.id === 'mw_wfz_pulsar_energy_projector');

		// TR-9 Green Praise: 重型无人机骨架 adds +2 Armor / +1 Evasion to both drones (Fence Drones) & deployables (Mole Miner Turret)
		p = fixture(6, 'mf_wfz_green_praise'); m = p.mechs[0];
		m.systems = ['ms_wfz_heavy_drone_frames', 'ms_wfz_fence_drones', 'ms_wfz_mole_miner_turret'];
		STAT_CTX = makeStatCtx(p, m);
		const fenceHtml = actsHtml(SYSTEMS.ms_wfz_fence_drones);
		const moleHtml = actsHtml(SYSTEMS.ms_wfz_mole_miner_turret);
		STAT_CTX = {};
		const tr9DroneBuffOk = fenceHtml.includes('装甲2') && fenceHtml.includes('回避11') && moleHtml.includes('装甲2') && moleHtml.includes('回避6');

		// TR-10 Indigo Dream & TR-10S Navy Projection: 模拟核心 forbids AI systems unless removed via Aftermarket Upgrades
		p = fixture(6, 'mf_wfz_indigo_dream'); m = p.mechs[0];
		m.systems = ['ms_wfz_babka_comp_con'];
		const tr10BlocksAi = loadoutChecks(p, m).some(c => c[1].includes('模拟核心'));
		m.aftermarketTrait = String(FRAMES.mf_wfz_indigo_dream.traits.findIndex(t => t.name === '模拟核心'));
		const tr10AftermarketAllowsAi = !loadoutChecks(p, m).some(c => c[1].includes('模拟核心'));
		const p10s = fixture(6, 'mf_wfz_navy_projection');
		p10s.mechs[0].systems = ['ms_wfz_svejk_nhp'];
		const tr10sBlocksAi = loadoutChecks(p10s, p10s.mechs[0]).some(c => c[1].includes('模拟核心'));

		// TR-11 Jade Clipper: 锯短枪管 (Sawn-Off) -> Threat 3, Overkill, halved Range (Assault Rifle 10 -> 5, Mortar 15 -> 8)
		p = fixture(6); m = p.mechs[0];
		const sawn = MODS.wm_wfz_sawn_off;
		const sawnAr = effectiveProfile(WEAPONS.mw_assault_rifle, null, sawn, p, m);
		const sawnMortar = effectiveProfile(WEAPONS.mw_mortar, null, sawn, p, m);
		const sawnOk = canModify(WEAPONS.mw_assault_rifle, sawn, { type: 'Main' }, m) &&
			!canModify(WEAPONS.mw_heavy_machine_gun, sawn, { type: 'Heavy' }, m) &&
			sawnAr.range.find(r => r.type === 'Range')?.val === 5 &&
			sawnAr.range.find(r => r.type === 'Threat')?.val === 3 &&
			sawnAr.tags.some(t => t.id === 'tg_overkill') &&
			sawnMortar.range.find(r => r.type === 'Range')?.val === 8;

		// TR-12 Yellow Hypothesis: Blinkspace Chain Rotor (dual Launcher/Melee), Paracausal Form Projector (2 SP), Svejk NHP (AI cap), SS-12 Efficient
		const tr12ChainDual = mechWeaponTypes(WEAPONS.mw_wfz_blinkspace_chain_rotor, m).join('/') === 'Launcher/Melee';
		const tr12PfpSp = WEAPONS.mw_wfz_paracausal_form_projector.sp === 2;
		m.systems = ['ms_wfz_svejk_nhp', 'ms_wfz_babka_comp_con'];
		const tr12AiCap = mechAiSummary(p, m).used === 2 && loadoutChecks(p, m).some(c => c[1].includes('AI 数量超限'));
		const ss12Eff = !!FRAMES.mf_wfz_seafoam_printer.core_system.efficient;

		return {
			gridBlocks3Sp,
			hardpointPassesGrid,
			hardpointSp,
			hardpointLim,
			gridBlocksSekhmet,
			aftermarketBypassesGrid,
			tr8aInt,
			tr9DroneBuffOk,
			tr10BlocksAi,
			tr10AftermarketAllowsAi,
			tr10sBlocksAi,
			sawnOk,
			tr12ChainDual,
			tr12PfpSp,
			tr12AiCap,
			ss12Eff,
		};
	})()`) }, {
		gridBlocks3Sp: true,
		hardpointPassesGrid: true,
		hardpointSp: 2,
		hardpointLim: 4,
		gridBlocksSekhmet: true,
		aftermarketBypassesGrid: true,
		tr8aInt: true,
		tr9DroneBuffOk: true,
		tr10BlocksAi: true,
		tr10AftermarketAllowsAi: true,
		tr10sBlocksAi: true,
		sawnOk: true,
		tr12ChainDual: true,
		tr12PfpSp: true,
		tr12AiCap: true,
		ss12Eff: true,
	});
});

test("v3.5 terminology clean (proper nouns Violet Courage & 承认的勇气 preserved), and all 17 frames render end-to-end", () => {
	const raw = fs.readFileSync(path.join(ROOT, "assets/js/wfz-data.js"), "utf8");
	assert(raw.includes("紫罗兰勇气"), "Violet Courage proper noun must stay intact");
	assert(raw.includes("承认的勇气"), "Incendiary Projector flavor quote must stay intact");
	const stripped = raw.replace(/紫罗兰勇气/g, "").replace(/承认的勇气/g, "");
	for (const banned of ["定身", "眩晕", "震慑", "强韧", "攻击骰", "挂载位", "散弹枪", "勇气", "防备", "藏匿", "巴罗尔", "完全修理", "完全修复", "完整修复", "伙伴礼宾单元", "擒抱", "短休", "长休"]) {
		assert(!stripped.includes(banned), `Found banned term "${banned}" in wfz-data.js`);
	}
	assert.deepEqual({ ...run(`(() => {
		const wfzIds = D.frames.filter(f => f.book_id === 'waffenfabrik_zalewski').map(f => f.id);
		const renderAll = wfzIds.length === 17 && wfzIds.every(id => {
			p = fixture(6, id);
			db.ignoreLimits = true;
			const ok = renderMech(p).includes(frameName(FRAMES[id])) && renderPlaySheet(p).length > 0 && sheetText(p).length > 0;
			const fvtt = foundryPilotData(p);
			return ok && !!fvtt && fvtt.mechs.length === 1;
		});
		db.ignoreLimits = false;
		const wfzLore = window.LANCER_LORE_CODEX.visibleLoreEntries({ cat: '', q: '扎莱夫斯基', maker: '', src: '', ownedOnly: false, mergeShared: true }, p);
		const qlHit = quickLookupSearch('紫罗兰勇气', 'frame').some(x => x.id === 'mf_wfz_violet_courage') &&
			quickLookupSearch('海沫打印者', 'frame').some(x => x.id === 'mf_wfz_seafoam_printer') &&
			quickLookupSearch('军士长', 'talent').some(x => x.id === 't_wfz_serjeant') &&
			quickLookupSearch('爆炸反应装甲', 'cb').some(x => x.id === 'cb_wfz_explosive_reactive_armour');
		return { renderAll, loreCountOk: wfzLore.length >= 12, qlHit };
	})()`) }, {
		renderAll: true,
		loreCountOk: true,
		qlHit: true,
	});
});

console.log(`\ntest-wfz：${passed} 项检查全部通过`);

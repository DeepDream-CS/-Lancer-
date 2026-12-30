#!/usr/bin/env node
"use strict";
// Foundry VTT 模组（lancer-cn）自动定位与符号索引工具：
// 解决单文件 3.9 万行 + 横切分散导致排查天赋/武器/系统/骨架 bug 慢的问题。
//
// 用法：
//   node tools/fvtt-locate.js 猎人                 # 按中文名定位（输出全生命周期行号 + 测试区间）
//   node tools/fvtt-locate.js D/D 288              # 按英文名/带空格名定位
//   node tools/fvtt-locate.js mw_hhs_155_cannibal  # 按 LID 定位
//   node tools/fvtt-locate.js dd288Charged         # 按状态键/标记/按钮动作/函数名反向定位
//   node tools/fvtt-locate.js 守望                 # 按系统主题（守望/擒拿/骑乘/受身/投掷/层流等）定位
//   node tools/fvtt-locate.js --all 无人机         # 显示全部候选匹配
//   node tools/fvtt-locate.js --full 食人族        # 展开全部命中行（不折叠同函数邻近行）
//   node tools/fvtt-locate.js --json t_hunter      # JSON 输出（供脚本/自动化调用）
//   node tools/fvtt-locate.js --stats              # 输出目录与符号索引覆盖率统计
//   node tools/fvtt-locate.js --sync-map           # 自动补全/更新 source/fvtt/module/symbol-map.json

const fs = require("fs");
const path = require("path");
const meta = require("./fvtt-meta");

// 系统级通用主题（不属于单个天赋/武器/系统的基础设施与通用机制）
const DEFAULT_TOPICS = {
	overwatch: {
		name: "守望与反应体系",
		keywords: ["守望", "overwatch", "反应", "reaction", "威胁", "准备动作"],
		patterns: [/^reactionsUsedTurn$/, /^usedOverwatch/, /^overwatch/, /^noReactions/, /^preparedAction$/, /^eyeOfMidnight/, /^prospectorNoReaction/],
		functions: ["onPreUpdateTokenOverwatch", "onOverwatchTokenUpdate", "consumeReaction", "weaponCanOverwatch", "findDefenderReactionActor"],
	},
	brace: {
		name: "受身与抗性",
		keywords: ["受身", "brace"],
		patterns: [/^usedBrace/, /^brace/, /^bracedUntil/],
		functions: ["clearBraceResistances"],
	},
	heat_resistance: {
		name: "热度抗性与冷源吸收",
		keywords: ["热抗性", "热度抗性", "抗热", "heat resistance", "自热"],
		patterns: [],
		functions: ["actorHasHeatResistance", "applyHeatResistanceDelta", "runWithPreResistedHeat"],
	},
	cover_aura: {
		name: "掩护区与跟随掩护圈",
		keywords: ["掩护区", "掩护圈", "跟随掩护", "cover aura", "软性掩护", "硬性掩护"],
		patterns: [],
		functions: ["coverFor", "applyCover", "isCoverSourceIncapacitated", "inferDeployableCoverSpec", "syncBoundCoverRegionForToken", "setTokenCoverAura"],
	},
	grapple: {
		name: "擒拿与对抗",
		keywords: ["擒拿", "grapple", "对抗", "contest"],
		patterns: [/^grapple/, /^contest$/],
		functions: ["startGrappleContest", "endGrapple", "findActiveGrappleFor", "isGrappleImmobilized"],
	},
	jockey: {
		name: "步战骑乘",
		keywords: ["骑乘", "jockey", "步战"],
		patterns: [/^jockey/],
		functions: [],
	},
	thrown: {
		name: "投掷武器闭环",
		keywords: ["投掷", "thrown", "拾回", "retrieve"],
		patterns: [/^thrown/, /^retrieveThrown/, /^pickupThrown/],
		functions: ["retrieveThrownWeapon", "weaponTrackKey"],
	},
	turn_lifecycle: {
		name: "回合与场景生命周期",
		keywords: ["回合", "场景", "round", "turn", "状态清除", "充能", "全面维修"],
		patterns: [/^(?:roundKey|turnKey|movedThisTurn|boostedThisTurn|disengagedThisTurn|usedLockOnThisTurn|weaponsFiredThisTurn|attackedOrForcedSaveThisTurn|affectedHostileThisTurn|damagedBySinceLastTurnEnd|turnEndClear|appliedStatusesUndone|saveResults|npcRechargePrompt|firedHeavyOrSuperheavyThisTurn|noFlyUntilTurnEnd|noFlyTurnsLeft|flewWithTypeIFlightThisTurn|armorLockUntilTurnEnd)$/],
		functions: ["ensureCombatTurnState", "onUpdateCombatTurnEnd", "onDeleteCombat", "onFullRepair"],
	},
	core_power: {
		name: "机甲核心协议(CP)",
		keywords: ["核心", "cp", "core power", "高效", "返还", "核心能量"],
		patterns: [/^(?:deactivate|sceneEnd|counterDelta|freeBoost|fireIntegrated|toggleAllResist|cpDamageMod|universalCompat|tournamentHardening|placeBurst3|placeBurst4|isEfficientCore)$/],
		functions: ["executeCoreAction", "renderCoreControlHTML", "endCorePower", "deactivateCoreEffect"],
	},
	damage_and_cards: {
		name: "伤害结算与通用卡片动作",
		keywords: ["伤害", "damage", "豁免", "save", "物件", "掩护", "聊天卡"],
		patterns: [/^(?:damageMod|objectDamage|extraCharDamage|placeSmokeCover|placeCaltropZone|tpQuickCard|spawnHorosConstruct|prepareCard|extCounterfireDone|genericSelf|skipAutoScan|selfDmg|extraDmg)$/],
		functions: ["previewDamageCalc", "patchTrueblackDamageCalc", "decorateDamageCard", "executeCardSave", "executeCardRider"],
	},
	cascade: {
		name: "AI 层流检定",
		keywords: ["层流", "cascade", "nhp"],
		patterns: [/^cascadingTalentNhps$/],
		functions: ["executeCascadeCheck", "onCascadeButtonClick"],
	},
	npc_features: {
		name: "NPC 特征与模板",
		keywords: ["npc", "老兵", "超体", "怪形", "哨兵", "海盗", "低等兵", "异种"],
		patterns: [/^ultraJuggernaut/, /^veteranHacker/, /^usedVeteran/, /^assassinDenial/],
		functions: [],
	},
	tactical_bar: {
		name: "机甲表战术栏通用操作",
		keywords: ["战术栏", "天赋骰", "tactical", "dice", "动作页签"],
		patterns: [/^(?:dieDec|dieInc|select|toggle|config|reset|setAmmo|clearAmmo|bindWeapon|clearBind|setVarDmg)$/],
		functions: ["renderTalentControlHTML", "executeTalentSheetAction", "collectSheetItemActions"],
	},
};

// 显式人工校准归属（优先级高于自动挖掘，用于命名缩写或跨系统引用容易歧义的符号）
const CURATED_OVERRIDES = {
	ms_aggressive_system_sync: ["excommunicateByUuid", "excommunicateDc", "usedExcommunicateRound", "prometheusChainByUuid", "prometheusChainDc", "syncEscapeExcommunicate", "syncEscapePrometheus"],
	ms_h0r_os_system_upgrade_i: ["ejectPowerCoresHitScene"],
	ms_h0r_os_system_upgrade_iii: ["celestialShackles", "celestialShacklesTargetUuid", "celestialShacklesTargetName", "celestialShacklesSnap"],
	"ms___scorpion_v70.1": ["scorpionCounter", "scorpionCounterDone", "scorpionSavePrompt"],
	t_iconoclast: ["transcendActive", "transcendTurnsLeft", "memeticSpark"],
	t_ext_junker: ["gammaFlooded", "gammaFloodedTurnsLeft", "usedJunkerGammaRound", "junkerRodPrompt"],
	cb_the_lesson_of_the_open_door: ["usedOpenDoorSave"],
	ms_ch_ogun: ["chOgunTurnsLeft", "ogunMasterPrompt"],
	ms_hunter_logic_suite: ["stalkPreyByUuid"],
	ms_noah_class_nhp: ["noahDiluvianTurnsLeft", "noahDeflect", "noahDeflectDone", "noahRetaliate"],
	ms_piof_overgrowth_charges: ["piofLeechByUuid", "piofLeechDc", "escapePiofLeech"],
	ms_viral_logic_suite: ["banishActive", "banishHeatDealt", "banishTurnsLeft", "banishByUuid"],
	ms_ext_em_induction_welder: ["emWeldedDc", "escapeEmWeld"],
	mf_minotaur: ["mazeState"],
	mf_napoleon: ["hasTrueblack", "trueblack"],
	ms_custom_paint_job: ["usedCustomPaintJob", "toggleCustomPaint"],
	ms_ch_saboteur: ["chSaboteurTargetUuid", "chSaboteurTargetName", "chSaboteurDroneTokenId", "usedChSaboteurExecScene", "usedChSaboteurOptRound", "chSaboteurDisruptTurnsLeft", "saboteurContestCard", "saboteurActionPrompt", "saboteurMountContest", "saboteurOptionChoice"],
	mw_d_d_288: ["dd288Charging", "dd288Charged", "dd288ObjectDestroy", "dd288DebrisBlast", "dd288Discharge", "dischargeDd288"],
	mw_hhs_155_cannibal: ["cannibalShells", "cannibalReloadBlastPrompt", "cannibalShellsOf"],
	t_leader: ["leaderArm", "leaderDamageReduction", "leaderDieCard", "leaderGive", "leaderOrderPrompt", "leaderReduceDmg", "leaderRest", "leaderReturn", "pendingLeaderDamageReduction"],
	t_walking_armory: ["walkingArmoryAmmo"],
	t_crack_shot: ["steadyAim", "usedCrackShotZeroIn", "watchThisArmed", "crackShotWatchThis"],
	ms_osiris_class_nhp: ["osirisGate", "osirisResetGate", "usedOsirisRound"],
	ms_sisyphus_class_nhp: ["sisyphusRolls", "sisyphusTurnsLeft", "sisyphusPendingSub"],
	ms_smokestack_heatsink: ["smokestackHeat", "absorbHeatBySmokestack", "findSmokestackFor"],
	ms_purifying_code: ["purifyingCode"],
	ms_emergency_repair_module: ["emergencyRepairFullHealPending", "emergencyRepairStructReduce", "emergencyRepairPrompt"],
	t_spaceborn: ["spacebornBullied", "spacebornBulliedTurnsLeft", "usedSpacebornSeaLegsRound", "usedSpacebornBulliedRound", "spacebornFreeMoveTurn", "spacebornEva"],
	t_exemplar: ["exemplarMarkUuid", "exemplarMarkedByUuid", "exemplarDuelTargetUuid", "exemplarDuelByUuid", "exemplarDuelTempPaused", "usedExemplarValiantRound", "usedExemplarPunishmentRound", "usedExemplarMarkTurn"],
	t_ext_gladiator: ["gladiatorActiveCombo", "gladiatorUsedCount", "gladiatorUsedOpts", "gladiatorTauntDiffTurnsLeft", "gladiatorTauntHull", "gladiatorTauntAgi", "gladiatorTauntEng"],
	t_engineer: ["configurePrototype", "syncPrototype", "toggleProtoMeleeShield", "prototypeCfg", "engineerRemoveShield", "prototypeReconfigPrompt", "prototypeWeaponConfig", "syncPrototypeWeaponOnMech"],
	t_house_guard: ["houseGuardShield", "usedHouseGuardShieldRound"],
	t_hacker: ["disableLifeSupport", "hackSlashLocked", "jamCockpit", "snowcrashHeat"],
	ms_neurospike: ["shrikeCodeTurnsLeft", "mirageInvisibleUuid", "mirageTurnsLeft"],
	ms_jäger_kunst_i: ["jagerKunstLoopCard", "jagerKunstPrompt", "jagerKunstContest"],
	ms_piof_parvati_nhp: ["piofParvatiWeaponId", "piofParvatiWeaponName", "usedPiofParvatiSwarmRound", "piofParvatiSwarm", "piofParvatiSwarmPrompt", "escapePiofSwarm"],
	ms_piof_frost_explosives: ["piofGlacierSpawnIce"],
	ms_piof_overgrowth_explosives: ["piofBrambleDc", "escapePiofBramble"],
	ms_ext_ifrit_entangler: ["mobiusAnchorByUuid", "mobiusAnchorCasterName", "mobiusAnchorDc", "mobiusAnchorTargetUuid", "breakMobiusAnchorByCaster"],
	ms_pl_kkca_guard: ["plGuardPrompt", "usedPlGuardScene", "plGuardTempShield", "plKkcaGuard"],
	ms_turret_drones: ["turretDroneDone"],
	ms_kkca_rps_world_guard: ["kkcaWorldGuardStaggerTurnsLeft", "kkcaWorldGuardThreatActive", "usedKkcaWorldGuardRound", "kkcaWorldGuardPrompt"],
	mw_pl_kkca_oath: ["kkcaOathParry", "usedKkcaOathParryRound"],
	ms_kkca_valkyrie_weave: ["kkcaValkyrie", "kkcaValkyriePrompt"],
	ms_ch_serpent_fang: ["chViperStrikePrompt", "chSerpentTrapTurnsLeft"],
	ms_hacker_invade_placeholder: [], // 占位防误匹配
};
delete CURATED_OVERRIDES.ms_hacker_invade_placeholder;

function canonicalLidOf(id, cat, lidUsageCount) {
	const e = cat.entries.get(id);
	if (!e || !e.aliases || e.aliases.size <= 1) return id;
	const list = [...e.aliases].filter(x => !x.startsWith("npcf_") || x.startsWith("npcf_cn_"));
	list.sort((a, b) => {
		const aRealT = a.startsWith("t_") && !a.startsWith("t_ext_") ? 1 : 0;
		const bRealT = b.startsWith("t_") && !b.startsWith("t_ext_") ? 1 : 0;
		if (e.kind === "talent" && aRealT !== bRealT) return bRealT - aRealT;
		const ca = lidUsageCount.get(a) || 0, cb = lidUsageCount.get(b) || 0;
		if (cb !== ca) return cb - ca;
		return a.length - b.length || a.localeCompare(b);
	});
	return list[0] || id;
}

// 检测符号携带的显式扩展包前缀（用于防跨包误归属，如 piof* 不得归入 ms_kkca_* 或 ms_ext_*）
function detectSymbolPackPrefix(sym) {
	const m = String(sym || "").match(/^(?:used|escape|toggle)?(ch|kkca|piof|pl)([A-Z])/i);
	if (!m) return null;
	// 确认前缀后面确实是大写驼峰边界（排除如 chainWheel / charge / clear / plasma / place 等普通词）
	const prefixEnd = m.index + m[0].length - 1;
	const pxRaw = sym.slice(prefixEnd - m[1].length, prefixEnd);
	const nextCh = sym[prefixEnd];
	if (!/[A-Z]/.test(nextCh)) return null;
	// 若以小写开头，必须是精确的包前缀（ch/kkca/piof/pl）紧跟大写字母
	const px = pxRaw.toLowerCase();
	if (px === "pl" && /^(?:place|plasma|plate)/i.test(sym)) return null;
	if (px === "ch" && /^(?:chain|charge|check|choose|chrono)/i.test(sym)) return null;
	return px;
}

const NPC_SYM_RE = /^(?:used)?(?:npc|ultra|veteran|grunt|pirate|argus|feign|monstrosity|sentinel|assassin|tookEnergy)/i;

// 挖掘/同步 source/fvtt/module/symbol-map.json（只存符号归属，绝不存行号，永不过期）
function buildSymbolMap(scan, cat, existingMap = null, { keepExisting = false } = {}) {
	const lidUsageCount = new Map();
	for (const [id, hits] of scan.lids) lidUsageCount.set(id, hits.length);
	const canon = id => canonicalLidOf(id, cat, lidUsageCount);

	const trackable = meta.collectTrackableSymbols(scan);
	const symList = [...trackable.keys()].sort();

	// 1. 先加载主题与显式校准表
	const topicsOut = {};
	const symToTopic = new Map();
	for (const [tid, def] of Object.entries(DEFAULT_TOPICS)) {
		topicsOut[tid] = { name: def.name, keywords: def.keywords, symbols: new Set(def.functions || []) };
	}
	const entities = new Map(); // lid -> Set<sym>
	const symAssigned = new Map(); // sym -> owner ("topic:xxx" | lid)

	const assignEntity = (lid, sym) => {
		const cid = canon(lid);
		if (!entities.has(cid)) entities.set(cid, new Set());
		entities.get(cid).add(sym);
		symAssigned.set(sym, cid);
	};

	// 显式校准优先（仅保留源码中真实存在的符号）
	const presentInSrc = sym => new RegExp(`(?<![A-Za-z0-9_$])${sym.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![A-Za-z0-9_$])`).test(scan.src);
	for (const [lid, syms] of Object.entries(CURATED_OVERRIDES)) {
		for (const s of syms) {
			if (presentInSrc(s)) assignEntity(lid, s);
		}
	}

	// 可选保留旧映射（默认重挖以清理旧版词干碰撞误归属，人工校准统一沉淀在 CURATED_OVERRIDES）
	if (keepExisting && existingMap?.entities) {
		for (const [lid, syms] of Object.entries(existingMap.entities)) {
			if (!cat.entries.has(lid)) continue;
			for (const s of syms || []) {
				if (!symAssigned.has(s) && presentInSrc(s)) assignEntity(lid, s);
			}
		}
	}

	// 2. 主题模式归类
	for (const sym of symList) {
		if (symAssigned.has(sym)) continue;
		for (const [tid, def] of Object.entries(DEFAULT_TOPICS)) {
			if (def.patterns.some(re => re.test(sym))) {
				topicsOut[tid].symbols.add(sym);
				symAssigned.set(sym, `topic:${tid}`);
				symToTopic.set(sym, tid);
				break;
			}
		}
	}

	// 3. CP_PROFILES 按钮直接归属对应骨架
	for (const [frameLid, prof] of scan.cpProfiles) {
		for (const raw of prof.buttons) {
			const base = raw.split(":")[0];
			if (!symAssigned.has(base)) assignEntity(frameLid, base);
		}
	}

	// 4. 自动挖掘剩余符号（代码行 + 注释内 LID 共现 + 词干/中文名匹配 + 扩展包前缀与 NPC 防串门禁）
	const LID_ANY_RE = /\b((?:t|mw|ms|mf|cb|wm|pg|npcf)_[A-Za-z0-9_.\-äöüÄÖÜ]+)\b/g;
	const lineLids = scan.lines.map(l => {
		const set = new Set();
		for (const m of l.matchAll(LID_ANY_RE)) {
			if (m[1] === "npc_feature") continue;
			if (cat.entries.has(m[1]) || m[1].startsWith("npcf_")) set.add(canon(m[1]));
		}
		return [...set];
	});

	const activeLids = [...new Set([...scan.lids.keys()].filter(id => id !== "npc_feature" && !id.startsWith("tg_") && !id.startsWith("sk_")).map(canon))];
	// 停用词表：排除高频通用战斗词、规则术语、装备类型与 NPC 模板泛词，避免词干碰撞导致误归属
	const STOP_WORDS = new Set([
		"ext", "pl", "ch", "kkca", "piof", "dr", "sr", "gs", "ic", "ode", "nww", "ls", "tmt", "sv", "wfz",
		"mf", "mw", "ms", "cb", "wm", "pg", "npcf", "cn", "class", "nhp", "the", "of", "and", "for", "with",
		"gun", "rifle", "cannon", "blade", "sword", "lance", "shield", "drone", "charges", "charge", "system",
		"module", "array", "protocol", "field", "unit", "kit", "mod", "heavy", "light", "auto", "mk", "standard",
		"pattern", "weapon", "armor", "pilot", "mech", "frame", "mine", "mines", "bomb", "grenade", "turret",
		"melee", "ranged", "range", "attack", "damage", "heat", "burn", "blast", "burst", "cone", "line", "smoke",
		"laser", "plasma", "shock", "energy", "kinetic", "explosive", "wall", "zone", "aura", "cloak", "stealth",
		"cover", "repair", "speed", "jump", "flight", "hover", "move", "boost", "grapple", "prone", "slow", "stun",
		"lock", "mark", "shot", "fire", "strike", "pulse", "beam", "chain", "echo", "mirror", "clone", "anchor",
		"mode", "stance", "ammo", "fuel", "core", "power", "tech", "save", "check", "free", "quick", "full",
		"bonus", "extra", "efficient", "swarm", "counter", "overwatch", "brace", "target", "ally", "enemy",
		"round", "turn", "scene", "super", "ultra", "veteran", "elite", "grunt", "pirate", "exotic", "commander",
		"monstrosity", "supreme", "superior", "deadly", "living", "sight", "reflex", "impact", "steel", "faint",
		"signal", "hack", "hacker", "mirage", "viper", "valkyrie", "parvati", "glacier", "bramble", "guard",
	]);
	const lidStems = new Map();
	for (const id of activeLids) {
		const e = cat.entries.get(id);
		const rawTokens = new Set();
		for (const a of (e?.aliases || [id])) {
			const body = a.replace(/^(?:t|mw|ms|mf|cb|wm|pg|npcf_cn|npcf)_/, "");
			const compact = body.replace(/[^a-z0-9]/gi, "").toLowerCase();
			if (compact.length >= 5 && !STOP_WORDS.has(compact)) rawTokens.add(compact);
			for (const p of body.toLowerCase().split(/[^a-z0-9]+/)) {
				if (p.length >= 4 && !STOP_WORDS.has(p)) rawTokens.add(p);
			}
		}
		if (e?.en) {
			const enCompact = e.en.toLowerCase().replace(/[^a-z0-9]/g, "");
			if (enCompact.length >= 5 && !STOP_WORDS.has(enCompact)) rawTokens.add(enCompact);
			for (const p of e.en.toLowerCase().split(/[^a-z0-9]+/)) {
				if (p.length >= 4 && !STOP_WORDS.has(p)) rawTokens.add(p);
			}
		}
		lidStems.set(id, { tokens: [...rawTokens], zh: e?.zh || "" });
	}

	const allowedCsRange = scan.constByName.get("ALLOWED_SOCKET_COMBAT_STATE_KEYS");
	const allowedFlagRange = scan.constByName.get("ALLOWED_SOCKET_MSG_FLAGS");
	const inAllowedSet = ln =>
		(allowedCsRange && ln >= allowedCsRange.start && ln <= allowedCsRange.end) ||
		(allowedFlagRange && ln >= allowedFlagRange.start && ln <= allowedFlagRange.end);

	const remaining = symList.filter(s => !symAssigned.has(s));
	const symToLines = new Map();
	if (remaining.length) {
		const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		const bigRe = new RegExp(`(?<![A-Za-z0-9_$])(?:${[...remaining].sort((a, b) => b.length - a.length).map(esc).join("|")})(?![A-Za-z0-9_$])`, "g");
		for (let i = 0; i < scan.cleanLines.length; i++) {
			const ln = i + 1;
			if (inAllowedSet(ln)) continue;
			const cl = scan.cleanLines[i];
			bigRe.lastIndex = 0;
			let m;
			while ((m = bigRe.exec(cl))) {
				const s = m[0];
				if (!symToLines.has(s)) symToLines.set(s, []);
				const arr = symToLines.get(s);
				if (arr[arr.length - 1] !== ln) arr.push(ln);
			}
		}
	}

	const unmapped = [];
	for (const sym of remaining) {
		const symLow = sym.toLowerCase();
		const symPack = detectSymbolPackPrefix(sym);
		const isNpcSym = NPC_SYM_RE.test(sym);
		const hits = symToLines.get(sym) || [];
		const scores = new Map();
		const allowCandidate = lid => {
			if (lid.startsWith("npcf_") && !isNpcSym) return false;
			if (symPack && !new RegExp(`_${symPack}_`).test(lid)) return false;
			return true;
		};
		const addScore = (lid, pts) => {
			if (!allowCandidate(lid)) return;
			scores.set(lid, (scores.get(lid) || 0) + pts);
		};

		for (const ln of hits) {
			const fn = scan.fnAtLine(ln);
			const minLn = Math.max(1, fn ? fn.start : 1, ln - 14);
			const maxLn = Math.min(scan.lines.length, fn ? fn.end : scan.lines.length, ln + 3);
			const baseIndent = scan.lines[ln - 1].match(/^\t*/)[0].length;
			for (let j = ln; j >= minLn; j--) {
				const dist = ln - j;
				const ind = scan.lines[j - 1].match(/^\t*/)[0].length;
				if (dist > 0 && ind > baseIndent + 1) continue;
				const lidsHere = lineLids[j - 1];
				if (lidsHere.length > 0 && lidsHere.length <= 4) {
					const w = dist === 0 ? 12 : Math.max(1, 9 - dist);
					for (const lid of lidsHere) addScore(lid, w / lidsHere.length);
					if (ind < baseIndent && dist <= 6) break;
				}
			}
			for (let j = ln + 1; j <= maxLn; j++) {
				const lidsHere = lineLids[j - 1];
				if (lidsHere.length > 0 && lidsHere.length <= 2) {
					for (const lid of lidsHere) addScore(lid, 2);
				}
			}
			const ctxText = scan.lines.slice(Math.max(0, ln - 4), Math.min(scan.lines.length, ln + 2)).join(" ");
			for (const [lid, info] of lidStems) {
				if (info.zh && info.zh.length >= 2 && ctxText.includes(info.zh)) {
					addScore(lid, info.zh.length >= 3 ? 6 : 2);
				}
			}
		}
		for (const [lid, info] of lidStems) {
			let bestTok = 0;
			for (const tok of info.tokens) {
				if (symLow.includes(tok)) bestTok = Math.max(bestTok, tok.length);
			}
			if (bestTok >= 5) addScore(lid, bestTok * 2.5);
			else if (bestTok === 4) addScore(lid, 5);
		}
		const ranked = [...scores.entries()].sort((a, b) => b[1] - a[1]);
		if (ranked.length && ranked[0][1] >= 8) {
			assignEntity(ranked[0][0], sym);
		} else {
			unmapped.push(sym);
		}
	}

	// 5. 自动把专属辅助函数（函数名含唯一实体长词干）一并纳入，避开通用系统函数与 NPC 误抢
	const topicFns = new Set(Object.values(topicsOut).flatMap(t => [...t.symbols]));
	for (const fn of scan.fns) {
		if (topicFns.has(fn.name) || symAssigned.has(fn.name)) continue;
		const phase = meta.classifyPhase(fn.start, fn.name, scan.lines[fn.start - 1], scan.lines.length, scan.constByName);
		if (phase !== "辅助函数" && phase !== "核心协议(CP)") continue;
		if (fn.end - fn.start > 120) continue; // 跳过超大总控函数
		const fnLow = fn.name.toLowerCase();
		const fnPack = detectSymbolPackPrefix(fn.name);
		const isNpcFn = NPC_SYM_RE.test(fn.name);
		let matchedLid = null;
		let matchCount = 0;
		for (const [lid, info] of lidStems) {
			if (lid.startsWith("npcf_") && !isNpcFn) continue;
			if (fnPack && !new RegExp(`_${fnPack}_`).test(lid)) continue;
			if (info.tokens.some(t => t.length >= 6 && fnLow.includes(t))) {
				matchedLid = lid;
				matchCount++;
			}
		}
		if (matchCount === 1 && matchedLid) {
			assignEntity(matchedLid, fn.name);
		}
	}

	// 整理排序输出
	const finalTopics = {};
	for (const tid of Object.keys(topicsOut).sort()) {
		finalTopics[tid] = {
			name: topicsOut[tid].name,
			keywords: topicsOut[tid].keywords,
			symbols: [...topicsOut[tid].symbols].filter(presentInSrc).sort(),
		};
	}
	const finalEntities = {};
	for (const lid of [...entities.keys()].sort()) {
		const syms = [...entities.get(lid)].filter(presentInSrc).sort();
		if (syms.length) finalEntities[lid] = syms;
	}
	return {
		map: {
			_说明: "FVTT 模组符号归属索引（不含行号，行号由 tools/fvtt-locate.js 实时扫描生成）。新增状态键/按钮动作/消息标记后运行 node tools/fvtt-locate.js --sync-map 更新，并由 tools/lint-fvtt.js 校验零遗漏与零陈旧。",
			_topics: finalTopics,
			entities: finalEntities,
		},
		unmapped,
	};
}

// 合并邻近行号成区间（便于直接 read_file）
function clusterLineRanges(lineNums, gap = 25) {
	const sorted = [...new Set(lineNums)].sort((a, b) => a - b);
	if (!sorted.length) return [];
	const out = [[sorted[0], sorted[0]]];
	for (let i = 1; i < sorted.length; i++) {
		const last = out[out.length - 1];
		if (sorted[i] - last[1] <= gap) last[1] = sorted[i];
		else out.push([sorted[i], sorted[i]]);
	}
	return out;
}

// 定位单个实体或主题并返回结构化结果（自动整合正则前缀匹配与父子装备关系）
function locateTarget({ title, id, kind, pack, aliases, symbols, parents = [], children = [], regexIds = [], extraSearchIds = [], scan, full }) {
	const searchTokens = [...new Set([...(aliases || []), ...(extraSearchIds || []), ...(symbols || [])])];
	const litHits = scan.findSymbolsInSource(searchTokens);
	const regexHits = scan.findRegexHitsForIds([...(aliases || []), ...(regexIds || [])]);
	const regexPatterns = [...new Set(regexHits.flatMap(h => h.matched))].sort();

	// 按行号合并字面量命中与正则前缀命中
	const byLine = new Map();
	for (const h of litHits) byLine.set(h.line, { ...h, matched: [...h.matched] });
	for (const h of regexHits) {
		if (byLine.has(h.line)) {
			const cur = byLine.get(h.line);
			for (const m of h.matched) if (!cur.matched.includes(m)) cur.matched.push(m);
		} else {
			byLine.set(h.line, { ...h, matched: [...h.matched] });
		}
	}
	const srcHits = [...byLine.values()].sort((a, b) => a.line - b.line);
	const testHits = scan.findSymbolsInTests(searchTokens);

	// 专属辅助函数（函数名本身命中符号）
	const dedicatedFns = [];
	const symSet = new Set(searchTokens);
	for (const fn of scan.fns) {
		if (symSet.has(fn.name)) {
			dedicatedFns.push({ name: fn.name, start: fn.start, end: fn.end });
		}
	}

	// 按生命周期阶段 -> 所属函数分组
	const byPhase = new Map();
	for (const h of srcHits) {
		if (!byPhase.has(h.phase)) byPhase.set(h.phase, new Map());
		const fnKey = h.fn ? `${h.fn} (L${h.fnRange[0]}-L${h.fnRange[1]})` : "(顶层)";
		const fnMap = byPhase.get(h.phase);
		if (!fnMap.has(fnKey)) fnMap.set(fnKey, []);
		fnMap.get(fnKey).push(h);
	}

	const phases = [];
	for (const ph of meta.PHASE_ORDER) {
		if (!byPhase.has(ph)) continue;
		const groups = [];
		for (const [fnLabel, items] of byPhase.get(ph)) {
			const picked = full ? items : condenseHits(items);
			groups.push({ fnLabel, count: items.length, hits: picked });
		}
		phases.push({ phase: ph, groups });
	}

	// 测试区间合并
	const testClusters = clusterLineRanges(testHits.map(h => h.line), 30).map(([s, e]) => {
		const sample = testHits.find(h => h.line >= s && h.line <= e);
		return { start: s, end: e, count: testHits.filter(h => h.line >= s && h.line <= e).length, sample: sample?.text || "" };
	});

	return {
		title, id, kind, pack,
		aliases: [...new Set(aliases || [])],
		parents,
		children,
		regexPatterns,
		symbols: [...new Set(symbols || [])],
		dedicatedFns,
		totalSourceHits: srcHits.length,
		phases,
		totalTestHits: testHits.length,
		testClusters,
	};
}

// 同一函数内若命中很多相邻行，保留代表性行（跨度 > 4 行或命中不同符号时保留）
function condenseHits(items) {
	if (items.length <= 6) return items;
	const out = [];
	let lastLine = -999;
	let lastSig = "";
	for (const it of items) {
		const sig = it.matched.join(",");
		if (it.line - lastLine > 4 || sig !== lastSig) {
			out.push(it);
			lastLine = it.line;
			lastSig = sig;
		}
	}
	return out;
}

function printReport(res) {
	const header = res.id
		? `=== ${res.title} (${res.id})${res.kind ? ` [${res.kind}${res.pack ? ` · ${res.pack}` : ""}]` : ""} ===`
		: `=== [主题] ${res.title} ===`;
	console.log(header);
	if (res.aliases.length > 1) console.log(`别名 ID: ${res.aliases.join(", ")}`);
	if (res.parents?.length) console.log(`所属父条目: ${res.parents.join(" | ")}`);
	if (res.children?.length) console.log(`附带子装备: ${res.children.join(" | ")}`);
	if (res.regexPatterns?.length) console.log(`正则匹配模式: ${res.regexPatterns.join(", ")}`);
	if (res.symbols.length) console.log(`关联符号 (${res.symbols.length}): ${res.symbols.join(", ")}`);
	if (res.dedicatedFns.length) {
		console.log(`专属函数: ${res.dedicatedFns.map(f => `${f.name} (L${f.start}-L${f.end})`).join(" | ")}`);
	}
	console.log(`源码命中: ${res.totalSourceHits} 行 | 测试命中: ${res.totalTestHits} 行\n`);

	if (!res.phases.length) {
		console.log("（lancer-cn.mjs 中未找到直接引用：该条目可能走通用规则流程，未写特判）");
	}
	for (const ph of res.phases) {
		console.log(`【${ph.phase}】`);
		for (const g of ph.groups) {
			console.log(`  ▸ ${g.fnLabel}（${g.count} 处）`);
			for (const h of g.hits) {
				const snippet = h.text.length > 110 ? h.text.slice(0, 107) + "..." : h.text;
				console.log(`      L${String(h.line).padEnd(6)} ${snippet}`);
			}
		}
	}

	if (res.testClusters.length) {
		console.log(`\n【测试用例 tools/test-fvtt-module.js】`);
		for (const c of res.testClusters) {
			const range = c.start === c.end ? `L${c.start}` : `L${c.start}-L${c.end}`;
			const sample = c.sample.length > 95 ? c.sample.slice(0, 92) + "..." : c.sample;
			console.log(`  ▸ ${range.padEnd(14)}（${c.count} 处） ${sample}`);
		}
	}
}

function main() {
	const rawArgs = process.argv.slice(2);
	const flags = new Set(rawArgs.filter(a => a.startsWith("--")));
	const terms = rawArgs.filter(a => !a.startsWith("--"));

	const scan = meta.scanFvttSource();
	const cat = meta.loadCatalog(scan.src);
	const symMap = meta.loadSymbolMap();

	if (flags.has("--sync-map")) {
		const { map, unmapped } = buildSymbolMap(scan, cat, symMap, { keepExisting: flags.has("--keep-existing") });
		fs.writeFileSync(meta.SYMBOL_MAP_PATH, JSON.stringify(map, null, "\t") + "\n", "utf8");
		const entCount = Object.keys(map.entities).length;
		const entSyms = Object.values(map.entities).reduce((a, b) => a + b.length, 0);
		const topicSyms = Object.values(map._topics).reduce((a, b) => a + b.symbols.length, 0);
		console.log(`已生成 ${path.relative(meta.ROOT, meta.SYMBOL_MAP_PATH)}：${entCount} 个实体（${entSyms} 符号）+ ${Object.keys(map._topics).length} 个系统主题（${topicSyms} 符号），未归属 ${unmapped.length} 个。`);
		if (unmapped.length) console.log("未归属符号：", unmapped.join(", "));
		return;
	}

	if (flags.has("--stats")) {
		const trackable = meta.collectTrackableSymbols(scan);
		const mapped = new Set();
		for (const t of Object.values(symMap._topics || {})) for (const s of t.symbols || []) mapped.add(s);
		for (const syms of Object.values(symMap.entities || {})) for (const s of syms || []) mapped.add(s);
		const unmapped = [...trackable.keys()].filter(s => !mapped.has(s)).sort();
		console.log(`FVTT 模组索引统计：`);
		console.log(`  源码行数: ${scan.lines.length}（顶层函数 ${scan.fns.length} 个）`);
		console.log(`  测试行数: ${scan.testLines.length}`);
		console.log(`  全库目录条目: ${cat.entries.size}（源码实际引用 LID: ${scan.lids.size}）`);
		console.log(`  可追踪符号: ${trackable.size} | 已归属: ${trackable.size - unmapped.length} | 未归属: ${unmapped.length}`);
		console.log(`  symbol-map 实体数: ${Object.keys(symMap.entities || {}).length} | 系统主题数: ${Object.keys(symMap._topics || {}).length}`);
		if (unmapped.length) console.log(`  未归属符号: ${unmapped.join(", ")}`);
		return;
	}

	const query = terms.join(" ").trim();
	if (!query) {
		console.log("用法：node tools/fvtt-locate.js <中文名|英文名|LID|符号名|主题> [--all] [--full] [--json]");
		console.log("维护：node tools/fvtt-locate.js --sync-map | --stats");
		process.exit(0);
	}

	const qLow = query.toLowerCase();
	const qNorm = cat.norm(query);
	const full = flags.has("--full");
	const showAll = flags.has("--all");
	const asJson = flags.has("--json");

	// 反向查 symbol-map：符号 -> 归属实体或主题
	const symToOwners = new Map();
	for (const [tid, tdef] of Object.entries(symMap._topics || {})) {
		for (const s of tdef.symbols || []) {
			if (!symToOwners.has(s.toLowerCase())) symToOwners.set(s.toLowerCase(), []);
			symToOwners.get(s.toLowerCase()).push({ type: "topic", id: tid, sym: s });
		}
	}
	for (const [lid, syms] of Object.entries(symMap.entities || {})) {
		for (const s of syms || []) {
			if (!symToOwners.has(s.toLowerCase())) symToOwners.set(s.toLowerCase(), []);
			symToOwners.get(s.toLowerCase()).push({ type: "entity", id: lid, sym: s });
		}
	}

	const targets = [];

	const fmtBrief = lid => {
		const ent = cat.entries.get(lid);
		if (!ent) return lid;
		const nm = ent.zh && ent.en && ent.zh !== ent.en ? `${ent.zh} / ${ent.en}` : (ent.zh || ent.en || lid);
		return `${nm} (${lid})`;
	};
	const enrichEntityMeta = (e, baseSyms = []) => {
		const aliasList = e ? [...e.aliases] : [];
		const parentsList = e ? [...e.parents] : [];
		const childrenList = e ? [...e.children] : [];
		const syms = new Set(baseSyms);
		for (const a of aliasList) {
			for (const s of symMap.entities?.[a] || []) syms.add(s);
		}
		// 若子装备（如原型武器 mw_prototype_1）自身未单列符号，自动继承其父天赋/核心奖励的符号与同源正则
		if (parentsList.length && syms.size === 0 && e?.kind !== "npc_feature") {
			for (const pid of parentsList) {
				const pe = cat.entries.get(pid);
				for (const pa of pe ? [...pe.aliases] : [pid]) {
					for (const s of symMap.entities?.[pa] || []) syms.add(s);
				}
			}
		}
		// NPC 职业/模板自动纳入源码中实际引用到的子特性 ID 及其映射符号（如搜「暴风雨」直接命中 npcf_x_ss_2_5）
		const extraSearchIds = [];
		if (e && (e.kind === "npc_class" || e.kind === "npc_template")) {
			for (const cid of childrenList) {
				if (scan.lids.has(cid)) extraSearchIds.push(cid);
				for (const s of symMap.entities?.[cid] || []) syms.add(s);
			}
		}
		const regexIds = [...aliasList, ...childrenList];
		return {
			aliases: aliasList,
			parents: parentsList.map(fmtBrief),
			children: childrenList.map(fmtBrief),
			regexIds,
			extraSearchIds,
			symbols: [...syms],
		};
	};

	// 1. 精确命中反向符号表
	if (symToOwners.has(qLow)) {
		for (const hit of symToOwners.get(qLow)) {
			if (hit.type === "topic") {
				const tdef = symMap._topics[hit.id];
				targets.push({
					title: `${tdef.name}（命中符号 ${hit.sym}）`,
					id: `topic:${hit.id}`,
					kind: "topic",
					pack: "system",
					aliases: [],
					symbols: [hit.sym, ...(tdef.symbols || [])],
					score: 120,
				});
			} else {
				const e = cat.entries.get(hit.id);
				const metaInfo = enrichEntityMeta(e, symMap.entities[hit.id] || []);
				targets.push({
					title: `${e?.zh || e?.en || hit.id}（命中符号 ${hit.sym}）`,
					id: hit.id,
					kind: e?.kind || "",
					pack: e?.pack || "",
					...metaInfo,
					aliases: metaInfo.aliases.length ? metaInfo.aliases : [hit.id],
					score: 120,
				});
			}
		}
	}

	// 2. 命中系统主题关键词
	for (const [tid, tdef] of Object.entries(symMap._topics || {})) {
		const kws = [tid, tdef.name, ...(tdef.keywords || [])];
		let sc = 0;
		for (const kw of kws) {
			if (kw.toLowerCase() === qLow || cat.norm(kw) === qNorm) sc = Math.max(sc, 98);
			else if (kw.toLowerCase().includes(qLow) || (qNorm.length >= 2 && cat.norm(kw).includes(qNorm))) sc = Math.max(sc, 72);
		}
		if (sc > 0 && !targets.some(t => t.id === `topic:${tid}`)) {
			targets.push({
				title: tdef.name,
				id: `topic:${tid}`,
				kind: "topic",
				pack: "system",
				aliases: [],
				symbols: tdef.symbols || [],
				score: sc,
			});
		}
	}

	// 3. 命中实体目录（含所有别名、父子装备与正则前缀匹配）
	const catHits = cat.search(query);
	for (const { entry: e, score } of catHits) {
		const metaInfo = enrichEntityMeta(e);
		const hasCode = metaInfo.aliases.some(a => scan.lids.has(a))
			|| (metaInfo.extraSearchIds?.length > 0)
			|| metaInfo.symbols.length > 0
			|| scan.findRegexHitsForIds(metaInfo.regexIds).length > 0;
		const boosted = score + (hasCode ? 10 : 0);
		if (targets.some(t => t.id === e.id || (t.aliases && t.aliases.includes(e.id)))) continue;
		const title = e.zh && e.en && e.zh !== e.en ? `${e.zh} / ${e.en}` : (e.zh || e.en || e.id);
		targets.push({
			title,
			id: e.id,
			kind: e.kind,
			pack: e.pack,
			...metaInfo,
			score: boosted,
		});
	}

	targets.sort((a, b) => b.score - a.score || (b.symbols.length - a.symbols.length) || a.id.localeCompare(b.id));

	// 4. 若目录与主题都未命中，按原始标识符/关键字直接扫源码与测试
	if (!targets.length) {
		const rawRes = locateTarget({ title: `原始搜索：${query}`, id: "", kind: "raw", pack: "", aliases: [], symbols: [query], scan, full });
		if (asJson) console.log(JSON.stringify(rawRes, null, 2));
		else printReport(rawRes);
		return;
	}

	const picked = showAll ? targets.slice(0, 10) : [targets[0]];
	const reports = picked.map(t => locateTarget({ ...t, scan, full }));

	if (asJson) {
		console.log(JSON.stringify({ query, candidates: targets.slice(0, 10).map(t => ({ id: t.id, title: t.title, kind: t.kind, score: t.score })), results: reports }, null, 2));
		return;
	}

	for (let i = 0; i < reports.length; i++) {
		if (i > 0) console.log("\n" + "-".repeat(72) + "\n");
		printReport(reports[i]);
	}

	if (!showAll && targets.length > 1) {
		const others = targets.slice(1, 9).map(t => `${t.title}(${t.id})`).join(" | ");
		console.log(`\n其他候选（共 ${targets.length} 项，加 --all 展开）：${others}`);
	}
}

if (require.main === module) main();

module.exports = { buildSymbolMap, locateTarget, DEFAULT_TOPICS, detectSymbolPackPrefix };

#!/usr/bin/env node
"use strict";
// Foundry VTT 模组（lancer-cn）静态检查器：
// 1. 顶层函数边界完整性与关键分发器存在性
// 2. 源码全部 LID 合法性（防拼写错误导致天赋/武器/系统/骨架静默失效）
// 3. Socket 跨权限状态键白名单闭环（patchCombatStateCompat ↔ ALLOWED_SOCKET_COMBAT_STATE_KEYS）
// 4. Socket 跨权限消息标记白名单闭环（updateMessageFlagCompat ↔ ALLOWED_SOCKET_MSG_FLAGS）
// 5. UI 按钮/下拉框动作与事件分发双向配对（CP_PROFILES / cp-act / rider / talent-act / talent-sel / data-lancer-cn-*）
// 6. combatState & talentConfig 读写对称性检查（防只读不写 typo / 漏写消耗 / 写了未读配置）
// 7. 定位符号表 source/fvtt/module/symbol-map.json 100% 覆盖、零陈旧与防跨包误归属校验
//
// 用法：
//   node tools/lint-fvtt.js          # 运行全部强不变量检查（接入 lint-repo.js）
//   node tools/lint-fvtt.js --audit  # 额外输出建议项审计（如白名单中未引用键、只写未读元数据键）

const fs = require("fs");
const vm = require("vm");
const meta = require("./fvtt-meta");

// 纯展示型 data-lancer-cn-* 属性（仅作渲染标记或显示占位，不绑定事件查询）
const DISPLAY_ONLY_DATA_ATTRS = new Set(["limited-count", "tdie-val"]);

function runFvttLint({ audit = false } = {}) {
	const errors = [];
	const warnings = [];
	let checks = 0;
	const check = (ok, msg) => {
		checks++;
		if (!ok) errors.push(msg);
	};

	const scan = meta.scanFvttSource();
	const cat = meta.loadCatalog(scan.src);

	// 1. 源码语法、顶层函数边界、防同名函数覆盖与关键分发器存在性
	{
		try {
			new vm.Script(scan.src, { filename: "source/fvtt/module/scripts/lancer-cn.mjs" });
			check(true, "lancer-cn.mjs 语法解析通过");
		} catch (e) {
			check(false, `lancer-cn.mjs 存在 JS 语法错误：${e.message}`);
		}
		check(scan.fns.length >= 500, `lancer-cn.mjs 顶层函数数量异常：${scan.fns.length}`);
		let overlaps = 0;
		const fnCount = new Map();
		for (let i = 0; i < scan.fns.length; i++) {
			const f = scan.fns[i];
			fnCount.set(f.name, (fnCount.get(f.name) || 0) + 1);
			if (i > 0 && f.start <= scan.fns[i - 1].end) overlaps++;
		}
		const dupFns = [...fnCount.entries()].filter(([, c]) => c > 1).map(([n, c]) => `${n}×${c}`);
		check(dupFns.length === 0, `lancer-cn.mjs 存在同名顶层函数（后者会静默覆盖前者）：${dupFns.join("、")}`);
		check(overlaps === 0, `lancer-cn.mjs 存在 ${overlaps} 处顶层函数闭合边界异常（请检查 0 缩进花括号）`);
		for (const fnName of ["executeCoreAction", "executeCardRider", "executeTalentSheetAction", "handleModuleSocketMessage"]) {
			check(scan.fnByName.has(fnName), `lancer-cn.mjs 缺少关键分发函数 ${fnName}`);
		}
		for (const cName of ["ALLOWED_SOCKET_COMBAT_STATE_KEYS", "ALLOWED_SOCKET_MSG_FLAGS", "CP_PROFILES"]) {
			check(scan.constByName.has(cName), `lancer-cn.mjs 缺少关键常量表 ${cName}`);
		}
		// 防止超大事件分发器内误加重复分支（死代码）
		for (const [fnName, varName] of [
			["executeCoreAction", "act"],
			["executeCardRider", "riderKind"],
			["executeTalentSheetAction", "kind"],
		]) {
			const body = scan.sliceCleanFn(fnName);
			const seen = new Map();
			const re = new RegExp(`^\\tif\\s*\\(\\s*${varName}\\s*===\\s*["']([^"']+)["']\\s*\\)`, "gm");
			for (const m of body.matchAll(re)) seen.set(m[1], (seen.get(m[1]) || 0) + 1);
			const dups = [...seen.entries()].filter(([, c]) => c > 1).map(([k, c]) => `${k}×${c}`);
			check(dups.length === 0, `${fnName} 存在重复的精确分支（后者为死代码）：${dups.join("、")}`);
		}
		// 防止 CP_PROFILES 出现重复骨架键
		const cpBlock = scan.sliceConst("CP_PROFILES");
		const cpSeen = new Map();
		for (const m of cpBlock.matchAll(/^\t["']?(mf_[A-Za-z0-9_.\-äöüÄÖÜ]+)["']?\s*:/gm)) {
			cpSeen.set(m[1], (cpSeen.get(m[1]) || 0) + 1);
		}
		const dupCp = [...cpSeen.entries()].filter(([, c]) => c > 1).map(([k, c]) => `${k}×${c}`);
		check(dupCp.length === 0, `CP_PROFILES 存在重复骨架键：${dupCp.join("、")}`);
	}

	// 2. LID 存在性检查（仅豁免 Foundry 物品类型 npc_feature 与未入库的官方付费英文核心 NPC 特性 ID）
	{
		const badLids = [];
		for (const [id, hits] of scan.lids) {
			if (id === "npc_feature") continue;
			if (cat.entries.has(id)) continue;
			if (meta.isOfficialCoreEnNpcf(id)) continue;
			badLids.push(`${id} (L${hits.slice(0, 3).map(h => h.line).join(",")})`);
		}
		check(badLids.length === 0, `lancer-cn.mjs 引用了目录中不存在的 LID（疑似拼写错误）：${badLids.join("、")}`);
	}

	// 3. Socket combatState 白名单闭环
	{
		const missing = [];
		for (const [k, ls] of scan.patchCombatStateKeys) {
			if (!scan.allowedSocketCombatKeys.has(k)) {
				missing.push(`${k} (L${ls.slice(0, 3).join(",")})`);
			}
		}
		check(missing.length === 0, `patchCombatStateCompat 写入的以下键未登记在 ALLOWED_SOCKET_COMBAT_STATE_KEYS（跨权限经 GM Socket 转发将被静默丢弃）：${missing.join("、")}`);
	}

	// 4. Socket 消息标记白名单闭环
	{
		const missing = [];
		for (const [k, ls] of scan.updateMessageFlagKeys) {
			if (!scan.allowedSocketMsgFlags.has(k)) {
				missing.push(`${k} (L${ls.slice(0, 3).join(",")})`);
			}
		}
		check(missing.length === 0, `updateMessageFlagCompat 写入的以下标记未登记在 ALLOWED_SOCKET_MSG_FLAGS（非消息拥有者点击按钮时将被静默丢弃）：${missing.join("、")}`);
	}

	// 5. UI 按钮动作与事件分发双向配对
	{
		// 5a. 核心协议按钮（CP_PROFILES + data-lancer-cn-cp-act ↔ executeCoreAction）
		const badCp = [];
		for (const [raw, ls] of scan.cpActsRendered) {
			const head = raw.split(":")[0];
			const matched = scan.cpActsHandledExact.has(raw) || scan.cpActsHandledExact.has(head) ||
				[...scan.cpActsHandledPrefix].some(p => raw.startsWith(p) || head.startsWith(p));
			if (!matched) badCp.push(`${raw} (L${ls[0]})`);
		}
		check(badCp.length === 0, `CP_PROFILES / data-lancer-cn-cp-act 渲染了 executeCoreAction 未处理的动作：${badCp.join("、")}`);

		// 5b. 聊天卡 Rider 按钮（riders.push / data-lancer-cn-rider ↔ executeCardRider）
		const badRider = [];
		for (const [k, ls] of scan.ridersRendered) {
			const matched = scan.ridersHandledExact.has(k) || [...scan.ridersHandledPrefix].some(p => k.startsWith(p));
			if (!matched) badRider.push(`${k} (L${ls[0]})`);
		}
		check(badRider.length === 0, `聊天卡渲染了 executeCardRider 未处理的 riderKind：${badRider.join("、")}`);

		// 5c. 机甲表战术栏按钮（data-lancer-cn-talent-act ↔ executeTalentSheetAction）
		const badTal = [];
		for (const [raw, ls] of scan.talentActsRendered) {
			const head = raw.split(":")[0];
			const matched = scan.talentActsHandledExact.has(raw) || scan.talentActsHandledExact.has(head) ||
				[...scan.talentActsHandledPrefix].some(p => raw.startsWith(p) || head.startsWith(p));
			if (!matched) badTal.push(`${raw} (L${ls[0]})`);
		}
		check(badTal.length === 0, `机甲表渲染了 executeTalentSheetAction 未处理的 talent-act：${badTal.join("、")}`);

		// 5d. data-lancer-cn-talent-sel 下拉框渲染 ↔ executeTalentSheetAction("select") 分支与消费闭环
		check(scan.talentSelListenerWired, "缺少 [data-lancer-cn-talent-sel] 事件监听或未路由至 executeTalentSheetAction(..., 'select', ...)");
		const badSelExact = [];
		for (const [field, ls] of scan.talentSelRenderedExact) {
			const handledSpecial = scan.talentSelSpecialExact.has(field) ||
				[...scan.talentSelSpecialPrefix].some(p => field.startsWith(p));
			const handledDefault = scan.talentSelHasDefaultSetConfig && scan.talentConfigReads.has(field);
			if (!handledSpecial && !handledDefault) badSelExact.push(`${field} (L${ls[0]})`);
		}
		check(badSelExact.length === 0, `data-lancer-cn-talent-sel 渲染了既无特判分支又未被 getTalentConfig 消费的字段：${badSelExact.join("、")}`);

		const badSelPrefix = [];
		for (const [pref, ls] of scan.talentSelRenderedPrefix) {
			const matched = [...scan.talentSelSpecialPrefix].some(p => pref.startsWith(p) || p.startsWith(pref));
			if (!matched) badSelPrefix.push(`${pref} (L${ls[0]})`);
		}
		check(badSelPrefix.length === 0, `data-lancer-cn-talent-sel 动态前缀在 executeTalentSheetAction("select") 中缺少对应 startsWith 分支：${badSelPrefix.join("、")}`);

		const deadSelSpecial = [];
		for (const sp of scan.talentSelSpecialExact) {
			if (!scan.talentSelRenderedExact.has(sp)) deadSelSpecial.push(sp);
		}
		for (const sp of scan.talentSelSpecialPrefix) {
			const hasRender = [...scan.talentSelRenderedPrefix.keys()].some(r => r.startsWith(sp) || sp.startsWith(r)) ||
				[...scan.talentSelRenderedExact.keys()].some(r => r.startsWith(sp));
			if (!hasRender) deadSelSpecial.push(sp);
		}
		check(deadSelSpecial.length === 0, `executeTalentSheetAction("select") 包含源码未渲染的死分支：${deadSelSpecial.join("、")}`);

		// 5e. data-lancer-cn-* 属性渲染与查询双向配对
		const renderOnly = [...scan.dataAttrsRendered.keys()]
			.filter(k => !DISPLAY_ONLY_DATA_ATTRS.has(k) && !scan.dataAttrsQueried.has(k))
			.sort();
		const queryOnly = [...scan.dataAttrsQueried.keys()]
			.filter(k => !scan.dataAttrsRendered.has(k))
			.sort();
		check(renderOnly.length === 0, `data-lancer-cn-* 属性已渲染但未见任何事件查询（若为纯展示请在 DISPLAY_ONLY_DATA_ATTRS 声明）：${renderOnly.join("、")}`);
		check(queryOnly.length === 0, `data-lancer-cn-* 属性有事件查询但源码中未见渲染：${queryOnly.join("、")}`);
	}

	// 6. combatState 与 talentConfig 读写对称性检查（防拼写 typo / 漏写消耗 / 写了未消费）
	{
		const readOnly = [];
		for (const [k, ls] of scan.combatStateDirectReads) {
			if (!scan.combatStateAllWrites.has(k)) {
				readOnly.push(`${k} (L${ls.slice(0, 3).join(",")})`);
			}
		}
		check(readOnly.length === 0, `getCombatState(...).<key> 读取了源码中从未写入的字段（疑似拼写错误或漏写消耗标记）：${readOnly.join("、")}`);

		// 6b. getTalentConfig ↔ setTalentConfig 双向对称性
		const tcWrites = new Map();
		const recordTcWrite = (k, ls) => {
			if (!tcWrites.has(k)) tcWrites.set(k, []);
			for (const ln of ls) tcWrites.get(k).push(ln);
		};
		for (const [k, ls] of scan.talentConfigSetDirect) recordTcWrite(k, ls);
		for (const [k, ls] of scan.talentConfigPatchWrites) recordTcWrite(k, ls);
		for (const [k, ls] of scan.talentConfigToggleWrites) recordTcWrite(k, ls);
		for (const [field, ls] of scan.talentSelRenderedExact) {
			const handledSpecial = scan.talentSelSpecialExact.has(field) ||
				[...scan.talentSelSpecialPrefix].some(p => field.startsWith(p));
			if (!handledSpecial && scan.talentSelHasDefaultSetConfig) recordTcWrite(field, ls);
		}
		const tcReadOnly = [];
		for (const [k, ls] of scan.talentConfigReads) {
			if (!tcWrites.has(k)) tcReadOnly.push(`${k} (L${ls.slice(0, 3).join(",")})`);
		}
		const tcWriteOnly = [];
		for (const [k, ls] of tcWrites) {
			if (!scan.talentConfigReads.has(k)) tcWriteOnly.push(`${k} (L${ls.slice(0, 3).join(",")})`);
		}
		check(tcReadOnly.length === 0, `getTalentConfig 读取了源码中从未写入的字段（疑似拼写错误或缺少 UI/setter）：${tcReadOnly.join("、")}`);
		check(tcWriteOnly.length === 0, `setTalentConfig / toggle / select 写入了源码中从未通过 getTalentConfig 读取的字段：${tcWriteOnly.join("、")}`);
	}

	// 7. symbol-map.json 索引完整性、零陈旧与 100% 覆盖校验
	{
		check(fs.existsSync(meta.SYMBOL_MAP_PATH), "缺少 source/fvtt/module/symbol-map.json（请运行 node tools/fvtt-locate.js --sync-map 生成）");
		if (fs.existsSync(meta.SYMBOL_MAP_PATH)) {
			const symMap = meta.loadSymbolMap();
			const trackable = meta.collectTrackableSymbols(scan);
			const mappedSyms = new Set();
			const staleLids = [];
			const staleSyms = [];
			const packMismatches = [];
			const symOwnerMap = new Map();
			const recordOwner = (s, owner) => {
				if (!symOwnerMap.has(s)) symOwnerMap.set(s, []);
				symOwnerMap.get(s).push(owner);
			};
			const { detectSymbolPackPrefix } = require("./fvtt-locate");
			const presentInSrc = sym => new RegExp(`(?<![A-Za-z0-9_$])${sym.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![A-Za-z0-9_$])`).test(scan.src);

			for (const [tid, tdef] of Object.entries(symMap._topics || {})) {
				for (const s of tdef.symbols || []) {
					mappedSyms.add(s);
					recordOwner(s, `topic:${tid}`);
					if (!presentInSrc(s)) staleSyms.push(`topic:${tid}.${s}`);
				}
			}
			for (const [lid, syms] of Object.entries(symMap.entities || {})) {
				if (!cat.entries.has(lid) && !meta.isOfficialCoreEnNpcf(lid)) staleLids.push(lid);
				for (const s of syms || []) {
					mappedSyms.add(s);
					recordOwner(s, lid);
					if (!presentInSrc(s)) staleSyms.push(`${lid}.${s}`);
					const px = detectSymbolPackPrefix(s);
					if (px && !new RegExp(`_${px}_`).test(lid)) packMismatches.push(`${s} -> ${lid}`);
				}
			}
			const dupOwners = [...symOwnerMap.entries()].filter(([, arr]) => arr.length > 1).map(([s, arr]) => `${s} (${arr.join(" & ")})`);
			const unmapped = [...trackable.keys()].filter(s => !mappedSyms.has(s)).sort();
			check(staleLids.length === 0, `symbol-map.json 包含不存在的 LID：${staleLids.slice(0, 15).join("、")}`);
			check(staleSyms.length === 0, `symbol-map.json 包含源码中已不存在的陈旧符号（请运行 node tools/fvtt-locate.js --sync-map）：${staleSyms.slice(0, 15).join("、")}`);
			check(packMismatches.length === 0, `symbol-map.json 存在扩展包前缀跨包误归属：${packMismatches.slice(0, 15).join("、")}`);
			check(dupOwners.length === 0, `symbol-map.json 存在重复归属的符号（同一符号不应同时归属多个实体或主题）：${dupOwners.slice(0, 15).join("、")}`);
			check(unmapped.length === 0, `lancer-cn.mjs 新增了 ${unmapped.length} 个未归属符号（请运行 node tools/fvtt-locate.js --sync-map）：${unmapped.slice(0, 20).join("、")}`);
		}
	}

	// 可选审计信息（--audit）
	if (audit) {
		const csConst = scan.constByName.get("ALLOWED_SOCKET_COMBAT_STATE_KEYS");
		const srcWithoutCsSet = csConst
			? scan.lines.filter((_, idx) => idx + 1 < csConst.start || idx + 1 > csConst.end).join("\n")
			: scan.src;
		const unusedSocketCs = [...scan.allowedSocketCombatKeys].filter(k => !new RegExp(`\\b${k}\\b`).test(srcWithoutCsSet)).sort();
		if (unusedSocketCs.length) warnings.push(`ALLOWED_SOCKET_COMBAT_STATE_KEYS 中有 ${unusedSocketCs.length} 个未在其余源码引用的预留键：${unusedSocketCs.join(", ")}`);

		const msgConst = scan.constByName.get("ALLOWED_SOCKET_MSG_FLAGS");
		const srcWithoutMsgSet = msgConst
			? scan.lines.filter((_, idx) => idx + 1 < msgConst.start || idx + 1 > msgConst.end).join("\n")
			: scan.src;
		const unusedSocketFlags = [...scan.allowedSocketMsgFlags].filter(k => !new RegExp(`\\b${k}\\b`).test(srcWithoutMsgSet)).sort();
		if (unusedSocketFlags.length) warnings.push(`ALLOWED_SOCKET_MSG_FLAGS 中有 ${unusedSocketFlags.length} 个未在其余源码引用的预留键：${unusedSocketFlags.join(", ")}`);
	}

	return { checks, errors, warnings };
}

if (require.main === module) {
	const audit = process.argv.includes("--audit");
	const { checks, errors, warnings } = runFvttLint({ audit });
	if (warnings.length) {
		console.log(`AUDIT lint-fvtt（建议项 ${warnings.length} 条）：`);
		for (const w of warnings) console.log("  !", w);
	}
	if (errors.length) {
		console.error(`FAIL lint-fvtt：${checks} 项静态检查中 ${errors.length} 项失败：`);
		for (const e of errors) console.error("  ✗", e);
		process.exit(1);
	}
	console.log(`PASS lint-fvtt：${checks} 项 FVTT 静态检查与索引校验全部通过`);
}

module.exports = { runFvttLint };

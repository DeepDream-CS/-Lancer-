"use strict";
// 检查 tools/build-lcp.js 生成的两个 Foundry 内容包（扩展内容、核心规则书）：
// - zip 能解开，清单合法（Foundry 只收 v2 LCP），dist 中的文件是最新构建结果
// - 枚举值、动作频率都是 Foundry v3.1.3 数据模型接受的值（不合法会让整批条目导入失败）
// - 牌照、内建装备、标签引用都能找到
// - id 不重复，新条目不会意外覆盖核心或官方条目
// - 映射表与补译表没有失效项；几处代表性条目的转换结果
// 用法：node tools/test-lcp.js

const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const { build, zip, lcpFiles, ENUM, CORE_KINDS, PACKS, freqOk } = require("./build-lcp");

const ROOT = path.join(__dirname, "..");
let failures = 0, checks = 0;
const ok = (cond, msg) => { checks++; if (!cond) { failures++; console.error("✗ " + msg); } };

// ---- 解 zip（只支持 build-lcp 写出的 deflate / store）
function unzip(buf) {
	const files = {};
	const eocd = buf.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
	const count = buf.readUInt16LE(eocd + 10);
	let p = buf.readUInt32LE(eocd + 16);
	for (let i = 0; i < count; i++) {
		const method = buf.readUInt16LE(p + 10), crc = buf.readUInt32LE(p + 16), csize = buf.readUInt32LE(p + 20);
		const nlen = buf.readUInt16LE(p + 28), xlen = buf.readUInt16LE(p + 30), clen = buf.readUInt16LE(p + 32), off = buf.readUInt32LE(p + 42);
		const name = buf.slice(p + 46, p + 46 + nlen).toString("utf8");
		const lnlen = buf.readUInt16LE(off + 26), lxlen = buf.readUInt16LE(off + 28);
		const raw = buf.slice(off + 30 + lnlen + lxlen, off + 30 + lnlen + lxlen + csize);
		const data = method === 8 ? zlib.inflateRawSync(raw) : raw;
		ok((zlib.crc32(data) >>> 0) === crc, `${name} CRC 校验失败`);
		files[name] = data.toString("utf8");
		p += 46 + nlen + xlen + clen;
	}
	return files;
}

const readJson = f => JSON.parse(fs.readFileSync(f, "utf8"));
const results = Object.fromEntries(Object.keys(PACKS).map(id => [id, build(id)]));

// ---- 参照数据：Foundry 的 lancer-data、官方补充书快照、车卡器的 lancer-data 副本、两个内容包
const known = Object.fromEntries(CORE_KINDS.map(k => [k, new Set()]));
const coreIds = new Set(), officialIds = new Set(), tagIds = new Set();
const addDir = (dir, set) => {
	for (const k of CORE_KINDS) {
		const f = path.join(dir, k + ".json");
		if (!fs.existsSync(f)) continue;
		for (const x of readJson(f)) { if (k === "tags") tagIds.add(x.id); else known[k].add(x.id); set.add(x.id); }
	}
};
addDir(path.join(ROOT, "source/lancer-data"), coreIds);
addDir(path.join(ROOT, "source/fvtt/core"), coreIds);
const offDir = path.join(ROOT, "source/fvtt/official");
for (const pack of fs.readdirSync(offDir)) addDir(path.join(offDir, pack), officialIds);
for (const { out } of Object.values(results)) for (const k of CORE_KINDS) for (const x of out[k] || []) (k === "tags" ? tagIds : known[k]).add(x.id);
const frameIds = known.frames;
const equipIds = new Set([...known.weapons, ...known.systems, ...known.mods, ...known.pilot_gear]);

const CJK = /[㐀-鿿]/;
const hasText = s => typeof s === "string" && s.trim().length > 0;
const integratedOk = (list, where) => { for (const id of list || []) ok(equipIds.has(id), `${where} 内建装备找不到：${id}`); };

// ---- 递归检查动作、伤害、射程、标签、部署物
// coerce：官方数据里的武器类型、伤害 / 射程类型由 Foundry 的 restrict_enum 修正，不会导致导入失败
function walk(o, where, coerce = false) {
	if (Array.isArray(o)) return o.forEach((v, i) => walk(v, `${where}[${i}]`, coerce));
	if (!o || typeof o !== "object") return;
	if ("frequency" in o) ok(freqOk(o.frequency), `${where} 频率「${o.frequency}」Foundry 无法解析`);
	for (const f of ["activation", "deactivation", "recall", "redeploy"])
		// 空字符串出现在官方数据里，Foundry 照常导入
		if (typeof o[f] === "string" && o[f] !== "") ok(ENUM.activation.includes(o[f]), `${where}.${f} 不合法：${o[f]}`);
	for (const d of o.damage || []) if (d && typeof d === "object" && !coerce) ok(ENUM.damage.includes(d.type) || ENUM.damage.includes(String(d.type)[0].toUpperCase() + String(d.type).slice(1)), `${where} 伤害类型不合法：${d.type}`);
	for (const r of o.range || []) if (r && typeof r === "object" && !coerce) ok(ENUM.range.includes(r.type), `${where} 射程类型不合法：${r.type}`);
	for (const t of Array.isArray(o.tags) ? o.tags : []) ok(tagIds.has(t.id), `${where} 标签不存在：${t.id}`);
	for (const t of Array.isArray(o.added_tags) ? o.added_tags : []) ok(tagIds.has(t.id), `${where} 附加标签不存在：${t.id}`);
	for (const d of Array.isArray(o.deployables) ? o.deployables : []) ok(typeof d.name === "string" && d.name.trim() && typeof d.type === "string", `${where} 部署物缺少名称或类型`);
	for (const [k, v] of Object.entries(o)) if (v && typeof v === "object") walk(v, `${where}.${k}`, coerce);
}

function checkPack(packId) {
	const { out, audit, P } = results[packId];
	const kinds = P.kinds;
	const label = `[${packId}]`;

	// zip 往返与 dist 中的文件
	const files = unzip(zip(lcpFiles(out, P)));
	const manifest = JSON.parse(files["lcp_manifest.json"]);
	ok(["name", "author", "version"].every(k => typeof manifest[k] === "string" && manifest[k]), `${label} 清单需要字符串 name / author / version`);
	ok(!manifest.v3, `${label} Foundry 不接受 v3 LCP`);
	for (const k of kinds) if (out[k].length) ok(JSON.parse(files[`${k}.json`]).length === out[k].length, `${label} ${k}.json 条目数与构建结果不一致`);
	const lcpPath = path.join(ROOT, "dist/fvtt", P.lcp);
	ok(fs.existsSync(lcpPath), `${label} 缺少 dist/fvtt/${P.lcp}，请运行 node tools/build-lcp.js`);
	if (fs.existsSync(lcpPath)) {
		const disk = unzip(fs.readFileSync(lcpPath));
		ok(Object.keys(files).every(f => disk[f] === files[f]), `${label} dist 中的 LCP 不是最新构建结果，请重新运行 node tools/build-lcp.js`);
	}

	// id
	const overlaidTargets = new Set([...audit.overlaid.map(o => o.target), ...(audit.thirdpartyOverlaid || []).map(o => o.target)]);
	const seen = new Set();
	for (const k of kinds) for (const x of out[k]) {
		ok(typeof x.id === "string" && x.id, `${label} ${k} 条目缺少 id`);
		ok(!seen.has(x.id), `${label} id 重复：${x.id}`);
		seen.add(x.id);
		if (!overlaidTargets.has(x.id) && k !== "tags") ok(!coreIds.has(x.id) && !officialIds.has(x.id), `${label} 新条目 ${x.id} 与核心或官方条目同 id，会覆盖它`);
	}
	for (const k of kinds) for (const x of out[k]) walk(x, x.id, overlaidTargets.has(x.id));

	// 部署物会被建成 Foundry 角色：这些数值不是非负整数会让整批导入报错（LancerActor validation errors）
	const depInt = ["armor", "evasion", "edef", "heatcap", "save", "speed"];
	const depWalk = (o, id) => {
		if (Array.isArray(o)) return o.forEach(v => depWalk(v, id));
		if (!o || typeof o !== "object") return;
		for (const [key, v] of Object.entries(o)) {
			if (key === "deployables" && Array.isArray(v)) for (const d of v) {
				for (const f of depInt) if (d[f] !== undefined) ok(Number.isInteger(d[f]) && d[f] >= 0, `${label} ${id} 部署物「${d.name}」的 ${f} 必须是非负整数，实际 ${JSON.stringify(d[f])}`);
				if (d.size !== undefined) ok(typeof d.size === "number" && d.size >= 0.5, `${label} ${id} 部署物「${d.name}」的大小不合法：${JSON.stringify(d.size)}`);
				if (d.hp !== undefined) ok(/^\s*\d+(\s*[+*-]\s*(\d+|\{(grit|ll)\}))*\s*$/.test(String(d.hp)), `${label} ${id} 部署物「${d.name}」的 HP 不是数字或公式：${JSON.stringify(d.hp)}`);
			}
			if (typeof v === "object") depWalk(v, id);
		}
	};
	for (const k of kinds) for (const x of out[k]) depWalk(x, x.id);

	for (const f of out.frames) {
		ok(hasText(f.name), `${f.id} 缺少名称`);
		ok((f.mechtype || []).every(t => ENUM.mechType.includes(t)), `${f.id} 定位不合法：${f.mechtype}`);
		ok((f.mounts || []).length > 0 && f.mounts.every(t => ENUM.mount.includes(t)), `${f.id} 挂载点不合法：${f.mounts}`);
		ok(f.stats && ["hp", "evasion", "edef", "heatcap", "sp", "speed", "save", "size"].every(s => typeof f.stats[s] === "number"), `${f.id} 骨架数值不完整`);
		ok(f.core_system && hasText(f.core_system.name), `${f.id} 缺少核心系统`);
		ok(!f.license_id || frameIds.has(f.license_id), `${f.id} 牌照骨架找不到：${f.license_id}`);
		integratedOk(f.core_system.integrated, f.id + " 核心系统");
		for (const t of f.traits || []) integratedOk(t.integrated, f.id + " 特性");
	}
	for (const k of ["weapons", "systems", "mods"]) for (const x of out[k]) {
		ok(hasText(x.name), `${x.id} 缺少名称`);
		if (x.license_id) ok(frameIds.has(x.license_id) || /^pl_/.test(x.license_id), `${x.id} 牌照找不到：${x.license_id}`);
		integratedOk(x.integrated, x.id);
	}
	for (const w of out.weapons) {
		ok(ENUM.weaponSize.includes(w.mount), `${w.id} 挂载不合法：${w.mount}`);
		const coerce = overlaidTargets.has(w.id);
		if (w.type && !coerce) ok(ENUM.weaponType.includes(w.type), `${w.id} 武器类型不合法：${w.type}`);
		for (const pf of w.profiles || []) if (pf.type && !coerce) ok(ENUM.weaponType.includes(pf.type), `${w.id} 数据组类型不合法：${pf.type}`);
	}
	for (const s of out.systems) ok(ENUM.systemType.includes(s.type), `${s.id} 系统类型不合法：${s.type}`);
	for (const m of out.mods) {
		ok((m.allowed_types || []).every(t => ENUM.weaponType.includes(t)), `${m.id} 适用类型不合法`);
		ok((m.allowed_sizes || []).every(t => ENUM.weaponSize.includes(t)), `${m.id} 适用尺寸不合法`);
	}
	for (const t of out.talents) {
		ok(hasText(t.name) && Array.isArray(t.ranks) && t.ranks.length > 0, `${t.id} 天赋等级缺失`);
		for (const r of t.ranks || []) ok(hasText(r.name) && hasText(r.description), `${t.id} 天赋等级缺少名称或说明`);
		for (const r of t.ranks || []) integratedOk(r.integrated, t.id);
	}

	// 车卡器独有字段与说明块不应留在内容包里
	const builderOnly = ["ext", "pack", "zh_name", "variant_of", "talent_item", "professional_license", "active_deployables", "special_equipment",
		"exotic", "counts_as_exotic", "exotic_pair_same_mount", "no_bonus_damage", "madrigal_suit", "allowed_damage_types"];
	for (const k of kinds) for (const x of out[k]) {
		const json = JSON.stringify(x);
		for (const f of builderOnly) ok(!json.includes(`"${f}":`), `${x.id} 残留车卡器字段 ${f}`);
		ok(!json.includes('class=\\"blk'), `${x.id} 残留车卡器说明块（.blk）`);
	}

	// 覆盖的官方与第三方条目要换成车卡器的名称
	for (const o of [...audit.overlaid, ...(audit.thirdpartyOverlaid || [])]) {
		const item = out[o.kind].find(x => x.id === o.target);
		ok(item && item.name === o.name, `${o.target} 覆盖后名称应为「${o.name}」：${item && item.name}`);
	}
	ok(audit.mapErrors.length === 0, `${label} 映射或补译表有错误：\n  ` + audit.mapErrors.join("\n  "));
	return results[packId];
}

// ---- 扩展内容
{
	const { out, audit } = checkPack("ext");
	// NPC 模板与特性（官方补充书数据 + zh-npc.json）
	const offNpc = { npc_templates: [], npc_features: [] };
	for (const pack of fs.readdirSync(offDir)) for (const k of Object.keys(offNpc)) { const f = path.join(offDir, pack, k + ".json"); if (fs.existsSync(f)) offNpc[k].push(...readJson(f)); }
	const lcpFilesExt = unzip(fs.readFileSync(path.join(ROOT, "dist/fvtt", PACKS.ext.lcp)));
	for (const k of Object.keys(offNpc)) {
		const offIds = new Set(offNpc[k].map(o => o.id));
		// 车卡器「NPC 构筑」的条目另外检查（见下文）
		const got = (out[k] || []).filter(x => offIds.has(x.id));
		ok(got.length === offNpc[k].length && got.length > 0, `${k} 官方条目应全部导出（${got.length} / ${offNpc[k].length}）`);
		ok(lcpFilesExt[`${k}.json`] && JSON.parse(lcpFilesExt[`${k}.json`]).length === (out[k] || []).length, `扩展包应包含 ${k}.json`);
		for (const x of got) {
			const o = offNpc[k].find(y => y.id === x.id);
			ok(CJK.test(x.name), `${k} ${x.id} 名称应为中文：${x.name}`);
			for (const f of ["type", "weapon_type", "damage", "range", "tags", "base_features", "optional_features", "attack_bonus", "accuracy", "uses", "recharge"])
				ok(JSON.stringify(x[f]) === JSON.stringify(o[f]), `${k} ${x.id} 的 ${f} 应与官方相同（Foundry 依赖英文枚举与数值）`);
			for (const f of ["effect", "description", "on_hit", "trigger"]) if (/[A-Za-z]{4,}/.test(String(o[f] || "").replace(/<[^>]+>/g, ""))) ok(CJK.test(x[f] || ""), `${k} ${x.id} 的 ${f} 应为中文`);
		}
	}
	const tplZh = Object.fromEntries((out.npc_templates || []).filter(t => offNpc.npc_templates.some(o => o.id === t.id)).map(t => [offNpc.npc_templates.find(o => o.id === t.id).name, t.name]));
	for (const ft of out.npc_features || []) if (ft.origin?.type === "Template" && ft.origin.name && offNpc.npc_features.some(o => o.id === ft.id)) ok(Object.values(tplZh).includes(ft.origin.name), `NPC 特性 ${ft.id} 的来源模板名应为中文：${ft.origin.name}`);

	// 自动生成的动作按钮（说明块 + source/fvtt/ext-actions.json）
	ok(audit.autoActions.length >= 80, `扩展条目应自动生成动作按钮（实际 ${audit.autoActions.length}）`);
	const sysById = id => out.systems.find(s => s.id === id);
	const white = sysById("ms_ext_comet_white_star");
	ok(white?.actions?.length === 2 && white.actions.every(a => a.activation === "Invade") && !/blk|中继协议/.test(white.effect), "白星信号拦截器的两个入侵选项应转成动作，并从效果文字中移除");
	const shield = sysById("ms_ch_shield_array")?.actions?.[0];
	ok(shield?.activation === "Reaction" && shield.frequency === "1/Round" && /远程攻击/.test(shield.trigger || ""), "盾牌阵列无人机的反应应带频率与触发");
	ok(sysById("ms_ext_gas_grenade_dispenser")?.actions?.[0]?.activation === "Quick", "正文里的快速动作（瓦斯榴弹抛洒器）应生成按钮");
	ok(out.frames.find(f => f.id === "mf_ext_red_admiral")?.traits[1]?.actions?.[0]?.activation === "Reaction", "骨架特征里的反应（赤蛱蝶「截剑流拔刀术」）应生成按钮");
	ok(!(sysById("ms_ch_swallow")?.actions || []).length, "ext-actions.json 中写成 [] 的条目不加动作");
	// 附带武器数据的改装 → 另导出可直接攻击的附带武器
	const under = out.weapons.find(w => w.id === "mw_pl_underslung_data");
	ok(under && under.name === "下挂式冲击器（附带武器）" && under.mount === "Auxiliary" && under.type === "Launcher" && under.damage[0]?.val === 5 && under.range[0]?.val === 3, "下挂式冲击器应另导出为附带武器（副武器发射器，射程 3，5 爆炸）");
	ok(under && under.tags.some(t => t.id === "tg_ap") && under.tags.some(t => t.id === "tg_loading") && under.no_bonus && under.no_core_bonus && under.sp === 0, "附带武器：穿甲、装填，不受其他改装与核心奖励影响，0 SP");
	ok(under && under.license_id === "pl_ips_vanguard" && /离散|散裂/.test(under.on_hit), "附带武器沿用改装的牌照，命中效果取自改装说明");
	// 犹大漏洞是命中后的追加动作（自由动作），不是快速科技
	const judas = sysById("ms_ext_judas_exploit")?.actions?.[0];
	ok(judas?.activation === "Free" && judas.frequency === "1/Scene" && /命中/.test(judas.trigger || ""), "犹大漏洞应为带触发的自由动作");
	// 2026-11-09 动作推断复核（FVTT-ACTION-INFERENCE-REVIEW）：频率属于哪个动作、按钮按操作拆分
	const acts = (list) => (list || []).map(a => `${a.name}|${a.activation}|${a.frequency || ""}`);
	ok(!acts(sysById("ms_piof_cicada_chatter")?.actions).some(s => s.endsWith("1/Scene")) && acts(sysById("ms_piof_cicada_chatter")?.actions).includes("集中噪音|Quick|"), "蝉鸣叨叨：1/场景限制的是受影响角色，动作本身不设频率");
	ok(JSON.stringify(acts(sysById("ms_ch_seismic_pulse")?.actions)) === JSON.stringify(["激活脉冲场|Protocol|", "震碎地形|Quick|1/Round"]), "地震脉冲场：激活为协定，1/轮属于震碎地形");
	ok(acts(sysById("ms_ch_saboteur")?.actions).includes("执行骑乘选项|Free|1/Round") && acts(sysById("ms_ch_saboteur")?.actions).includes("部署并骑乘|Quick|"), "破坏者无人机：1/轮属于自由动作的骑乘选项");
	const plating = sysById("ms_kkca_transdomain_plating")?.actions || [];
	ok(plating.length === 2 && plating[1].activation === "Reaction" && /被攻击命中/.test(plating[1].trigger), "跨域镀层：自毁抵消的反应触发是「你被命中」");
	ok(acts(sysById("ms_ext_unsigned_surrender")?.actions).join() === "插旗坚守|Quick|,停止坚守|Protocol|", "拒签投降书：启动为快速动作，协定是停止");
	const orni = out.frames.find(f => f.id === "mf_ext_ornithoptera");
	ok(/推、拉、击退或伏卧/.test(orni?.traits[0]?.actions?.[0]?.trigger || "") && /紧缚/.test(orni?.core_system?.passive_actions?.[0]?.detail || ""), "鸟翼蝶：丝之舞的触发、单丝线轴的三个效果完整");
	const anise = out.frames.find(f => f.id === "mf_piof_star_anise")?.core_system?.passive_actions || [];
	ok(anise.map(a => `${a.name}|${a.activation}`).join() === "部署建筑项目|Quick,藤蔓传送|Free,拆除项目|Quick", "八角：部署为快速动作，自由动作只是藤蔓传送");
	// 说明文字里写了数值的部署物（source/fvtt/ext-deployables.json）
	const depOf = (list, name) => (list || []).find(d => d.name === name);
	const night = depOf(sysById("ms_ch_nightjar")?.deployables, "夜莺无人机");
	ok(night && night.type === "Drone" && night.size === 0.5 && night.hp === 5 && night.evasion === 10 && night.edef === 10, "夜莺无人机应成为部署物（大小 1/2，5 HP，10 回避 / 电子防御）");
	const tower = depOf(sysById("ms_ext_agrippa_tower")?.deployables, "休克桥塔");
	ok(tower && tower.size === 1 && tower.hp === 10 && tower.evasion === 5 && tower.edef === undefined && /电子防御/.test(tower.detail), "休克桥塔：原文没写电子防御时不补，说明里提示");
	const anchor = depOf(out.frames.find(f => f.id === "mf_ch_retiarius")?.core_system?.deployables, "锚点装置");
	ok(anchor && anchor.instances === 3 && anchor.size === 0.5 && anchor.hp === 10, "网斗士核心的锚点装置：一次部署 3 个");
	const extDeps = readJson(path.join(ROOT, "source/fvtt/ext-deployables.json"));
	for (const [id, list] of Object.entries(extDeps)) {
		if (id.startsWith("_")) continue;
		ok(audit.added.some(a => a.id === id), `ext-deployables.json 的 ${id} 应是扩展包新增的条目`);
		for (const d of list) {
			ok(["Deployable", "Drone", "Mine"].includes(d.type) && CJK.test(d.name) && CJK.test(d.detail), `ext-deployables.json 的 ${id}「${d.name}」类型、名称或说明不合法`);
			ok(d.type === "Mine" || (d.hp !== undefined && d.evasion !== undefined), `ext-deployables.json 的 ${id}「${d.name}」应写明 HP 与回避（照原文）`);
		}
	}
	const extActions = readJson(path.join(ROOT, "source/fvtt/ext-actions.json"));
	const activations = ["Quick", "Full", "Free", "Reaction", "Protocol", "Quick Tech", "Full Tech", "Invade"];
	for (const [id, list] of Object.entries(extActions)) {
		if (id.startsWith("_")) continue;
		ok(audit.added.some(a => a.id === id), `ext-actions.json 的 ${id} 应是扩展包新增的条目（覆盖官方的条目保留官方动作）`);
		for (const a of list) {
			ok(a.name && CJK.test(a.name) && a.detail, `ext-actions.json 的 ${id} 动作缺少中文名称或说明`);
			ok(activations.includes(a.activation), `ext-actions.json 的 ${id}「${a.name}」类型不合法：${a.activation}`);
			ok(freqOk(a.frequency), `ext-actions.json 的 ${id}「${a.name}」频率不合法：${a.frequency}`);
		}
	}
	ok(!out.frames.some(f => f.id === "mf_ext_chomolungma"), "珠穆朗玛不应再以车卡器 id 导出");
	const chomo = out.frames.find(f => f.id === "mf_chomolungma");
	ok(chomo && chomo.name === "珠穆朗玛" && chomo.stats.sp === 7, "珠穆朗玛应覆盖官方 mf_chomolungma");
	const bligh = out.frames.find(f => f.id === "mf_ext_bligh");
	ok(bligh && bligh.license_id === "mf_kidd", "布莱（基德变体）的牌照应指向官方 mf_kidd");
	const gilgaRifle = out.weapons.find(w => w.id === "mw_legionnaire_battle_rifle");
	ok(gilgaRifle && gilgaRifle.license_id === "mf_gilgamesh", "军团战士战斗步枪应挂在官方吉尔伽美什牌照下");
	const crew = out.weapons.find(w => w.id === "mw_ext_crew_sword");
	ok(crew && crew.mount === "Main" && /无人机武器/.test(crew.effect + crew.description), "无人机武器改为 Main 挂载并写明说明");
	const misdirect = JSON.stringify(out.systems.find(s => s.id === "ms_piof_smoke_generator") || {});
	ok(!misdirect.includes('"frequency":"X/'), "X/轮 频率应改写进说明");
	const tutor = out.core_bonuses.find(c => c.id === "cb_kkca_private_tutor");
	ok(tutor && /车卡器说明/.test(tutor.effect || tutor.description), "私人家教应注明需手动处理");
	const kang = out.frames.find(f => f.id === "mf_ext_kanggeduo");
	ok(kang && /康格多底盘/.test(kang.description), "康格多应注明需要核心奖励");
	const plItem = out.weapons.find(w => w.id === "mw_pl_buckler");
	ok(plItem && plItem.license_id === "pl_ips_vanguard" && /专业牌照/.test(plItem.effect + plItem.description), "专业牌照装备应注明专业牌照");
	ok(audit.overlaid.length === 166, `扩展包应覆盖 166 个官方条目（含 56 项官方异域、ms_spaceborn_1 与 tg_efficient），实际 ${audit.overlaid.length}`);
	ok(audit.thirdpartyOverlaid.length === 1178, `扩展包应映射 1178 个第一+二+三批第三方 LCP 条目，实际 ${audit.thirdpartyOverlaid.length}`);
	// 第一批第三方扩展包关键条目与修正校验
	ok(out.frames.find(f => f.id === "GMSC_frames_denali")?.license_id === "mf_standard_pattern_i_everest", "德纳利变体骨架牌照应指向 mf_standard_pattern_i_everest");
	ok(out.frames.find(f => f.id === "ic_atalanta")?.core_system?.activation === "Full", "阿塔兰忒核心激活应归一化为 Full");
	ok(out.frames.find(f => f.id === "ic_coronus")?.stats?.speed === 4 && out.frames.find(f => f.id === "ic_coronus")?.stats?.edef === 9, "科罗诺斯应保留 LCP 3.2 原值 speed=4 / edef=9");
	ok(out.weapons.find(w => w.id === "interpoint_marker_spike")?.damage?.[0]?.type === "Kinetic", "标桩钉（interpoint_marker_spike）伤害类型应保持合法 Kinetic");
	ok(out.core_bonuses.find(c => c.id === "wz_cb_depleted_uranium_components")?.actions?.[0]?.activation === "Protocol", "贫铀组件 Actions 应修正为小写 actions 且激活类型为 Protocol");
	ok(out.frames.filter(f => f.source === "WAZAL").length === 0 && out.frames.filter(f => f.source === "WA.ZAL").length === 17, "扎莱夫斯基 17 台骨架厂商代号应统一为 WA.ZAL");
	ok(out.tags.some(t => t.id === "tg_gs_exceed") && out.tags.some(t => t.id === "tg_gs_slide") && out.tags.some(t => t.id === "tg_gs_emplacement") && out.tags.some(t => t.id === "tg_heavyweight") && out.tags.some(t => t.id === "tg_spool"), "第一批自定义标签 tg_gs_exceed / tg_gs_slide / tg_gs_emplacement / tg_heavyweight / tg_spool 应全部导出");
	ok(sysById("short-rim_ms_petardier-II") && sysById("short-rim_ms_petardier-III"), "榴弹兵天赋内建系统 short-rim_ms_petardier-II / III 应汉化导出");
	ok(sysById("wz-golden-egg-subaltern-printer") && CJK.test(sysById("wz-golden-egg-subaltern-printer").name), "金蛋下级机体打印机应汉化导出");
	for (const sfx of ["1A", "1B", "1C", "2A", "2B", "2C", "3A", "3B", "3C"]) {
		ok(sysById(`ms_weaponsmith_${sfx}`) && CJK.test(sysById(`ms_weaponsmith_${sfx}`).name), `武器匠记录系统 ms_weaponsmith_${sfx} 应汉化导出`);
	}
	ok(sysById("ms_exo_seventh_lesson") && sysById("ms_exo_final_lesson"), "思乡病 2 项异域系统应完整导出");
	// 第二批第三方扩展包关键条目校验（姆费卡内 / 新狂野西部 / 死环）
	ok(out.frames.find(f => f.id === "MFC_IBUTHO")?.source === "MFECANE" && out.frames.filter(f => f.source === "MFC").length === 0, "姆费卡内厂商代号应统一为 MFECANE");
	ok(sysById("mfc_shaka_class_nhp") && sysById("mfc_shaka_class_nhp").name === "沙卡级 NHP", "沙卡级 NHP 应汉化导出");
	ok(out.pilot_gear.some(g => g.id === "mfc_Umbumuluzo") && out.pilot_gear.some(g => g.id === "mfc_Isihlangu"), "姆费卡内补充包 4 项驾驶员装备应映射导出");
	ok(out.frames.some(f => f.id === "NWW_frames_nickel") && out.talents.some(t => t.id === "NWW_talents_sacrifice"), "新狂野西部骨架与天赋应映射导出");
	ok(sysById("DeadRings_systems_prototype_drone")?.deployables?.[0]?.name === "原型无人机（工匠）", "工匠天赋原型无人机应改名避免与 I/II/III 冲突");
	for (const tier of ["1", "2", "3"]) {
		const roman = { 1: "I", 2: "II", 3: "III" }[tier];
		ok(sysById(`ms_dr_prototype_drone_${tier}`)?.deployables?.[0]?.name === `原型无人机 ${roman}`, `原型无人机 ${roman} 部署物名应区分`);
	}
	ok(out.tags.some(t => t.id === "tg_dr_keen") && out.tags.some(t => t.id === "tg_dr_exceed") && out.tags.some(t => t.id === "tg_dr_recoil") && !out.tags.some(t => t.id.startsWith("DeadRings_tags_")), "死环标签应统一归并为 tg_dr_keen / tg_dr_exceed / tg_dr_recoil");
	const drSt = out.statuses || [];
	ok(drSt.length === 4 && ["踉跄", "易伤", "剥甲", "入迷"].every(n => drSt.some(s => s.name === n)), "扩展包 statuses.json 应包含死环 3 项与奥德翁 1 项中文状况（踉跄 / 易伤 / 剥甲 / 入迷）");
	const iwisa = out.weapons.find(w => w.id === "mfc_iwisa");
	ok(iwisa && iwisa.source === "EXOTIC" && /【车卡器说明】/.test(iwisa.effect || ""), "伊维萨战锤映射第三方 LCP 后应保留 EXOTIC 来源与车卡器说明");
	// 第三批第三方扩展包关键条目校验（特尔克机甲与科技 / 奥德翁 / 阈限空间）
	ok(out.frames.some(f => f.id === "bnf_arthur") && out.frames.some(f => f.id === "bnf_subutai"), "特尔克机甲与科技骨架应映射导出");
	ok(out.frames.some(f => f.id === "aza_clio") && out.tags.some(t => t.id === "tg_ode_rhythm") && !out.tags.some(t => t.id === "fgto_rhythm_tag"), "奥德翁骨架与归并后的节拍标签 tg_ode_rhythm 应正确导出");
	ok(out.frames.filter(f => f.source === "DOWNFALL").length === 0 && out.frames.filter(f => f.source === "MO & S").length === 0, "阈限空间厂商代号应统一为 DFG / MO&S");
	ok(out.weapons.some(w => w.id === "liminal_downfall_wrath_alltheguns") && out.weapons.some(w => w.id === "liminalspace_moi_solomon_infernalstrength"), "阈限空间内建武器 alltheguns / infernalstrength 应汉化导出");
	ok(sysById("mos_frankenstein_personalizations") && sysById("liminalspace_flamel_personalizations"), "阈限空间内建个性化系统应汉化导出");
	const chomoNote = out.frames.find(f => f.id === "mf_chomolungma")?.description || "";
	ok(/GMS 变体骨架：牌照等级 0 起即可使用/.test(chomoNote) && !/牌照等级 2 可用/.test(chomoNote), "GMS 变体骨架（珠穆朗玛 / 萨加玛塔）不应误标牌照等级 2");
	const atlas = out.frames.find(f => f.id === "mf_atlas");
	ok(atlas && /猎人/.test(atlas.traits?.[1]?.name || "") && atlas.traits?.[1]?.actions?.[0]?.activation === "Reaction", "阿特拉斯蛾第 2 项特征名称应与官方「猎人回避」反应对齐");
	const kidd = out.frames.find(f => f.id === "mf_kidd");
	ok(kidd && /能量|导流|重路由/.test(kidd.traits?.[1]?.name || "") && kidd.traits?.[1]?.actions?.[0]?.activation === "Quick", "基德第 2 项特征名称应与官方「能量导流」快速动作对齐");
	const icono = out.talents.find(t => t.id === "t_iconoclast");
	ok(icono && !/哪些动作可以触发/.test(icono.ranks?.[1]?.actions?.[0]?.detail || ""), "偶像破坏者 II「内化火花」动作说明不应混入阅读说明 FAQ 块");
	const orator = out.talents.find(t => t.id === "mf_orator");
	ok(orator && orator.ranks?.[1]?.counters?.[0]?.min === 0, "演说家计数器下限 min 应修正为 0");
	const qLog = out.core_bonuses.find(c => c.id === "cb_ext_quality_logistics");
	ok(qLog && /<i>/.test(qLog.description || "") && /<ul>/.test(qLog.effect || "") && qLog.actions?.[0]?.activation === "Quick", "扩展核心奖励「高品质后勤」应保留斜体风味、HTML 列表与快速动作按钮");
	const shockClaws = out.weapons.find(w => w.id === "mw_integrated_shock_claws");
	ok(shockClaws && !shockClaws.effect, "官方顶层 effect 为空的装备（电震利爪等）覆盖后不应向顶层重复写入整段规则");
	const omniPlate = out.systems.find(s => s.id === "ms_omnibus_plate");
	ok(omniPlate && /射程2/.test(omniPlate.deployables?.[0]?.detail || ""), "万用基板等单部署物官方装备应保留完整部署物规则说明");
	const evaSys = out.systems.find(s => s.id === "ms_spaceborn_1");
	ok(evaSys && evaSys.name === "太空民 EVA" && evaSys.actions?.[0]?.name === "EVA 推进", "太空民内建系统 ms_spaceborn_1 应完整汉化导出");
	const effTag = (out.tags || []).find(t => t.id === "tg_efficient");
	ok(effTag && effTag.name === "高效" && CJK.test(effTag.description || ""), "官方扩展标签 tg_efficient 应汉化导出");
	const cometHound = out.weapons.find(w => w.id === "mw_ext_comet_hound");
	ok(
		cometHound && /射程5/.test(cometHound.effect || "") && /射程5/.test(cometHound.actions?.[0]?.detail || ""),
		"猎兔犬巢房（mw_ext_comet_hound）正文与自由动作按钮均应包含「射程5且视线内」限定"
	);
	const cometMoth = out.frames.find(f => f.id === "mf_ext_comet_moth");
	ok(
		cometMoth && cometMoth.core_system?.active_name === "天眼" && /你所处高度高于他们的/.test(cometMoth.core_system?.active_effect || ""),
		"彗尾蛾（mf_ext_comet_moth）核心主动「天眼」应校准为按相对高度与感应/视线判定的自由动作"
	);
	// 全部 154 项异域装备（56 官方覆盖 + 98 第三方新增，含思乡病/姆费卡内/死环/奥德翁）与自定义标签 tg_exo_heavy_weight 完整入包校验
	{
		const vm = require("vm");
		const exoCtx = { window: {} };
		vm.runInNewContext(fs.readFileSync(path.join(ROOT, "assets/js/exotics-data.js"), "utf8"), exoCtx);
		const EXO = exoCtx.window.LANCER_EXOTICS;
		const exoKinds = ["weapons", "systems", "mods", "pilot_gear"];
		const exoTotal = exoKinds.reduce((n, k) => n + EXO[k].length, 0);
		ok(exoTotal === 154, `异域数据应含 154 条（实际 ${exoTotal}）`);
		const overlaidSet = new Set(audit.overlaid.map(o => o.target));
		const tpOverlaidSet = new Set(audit.thirdpartyOverlaid.map(o => o.id));
		const addedSet = new Set(audit.added.map(a => a.id));
		const tpMap = JSON.parse(fs.readFileSync(path.join(ROOT, "source/fvtt/thirdparty-map.json"), "utf8"));
		for (const k of exoKinds) {
			for (const e of EXO[k]) {
				const mappedId = tpMap[e.id] || e.id;
				const got = out[k].find(x => x.id === mappedId);
				ok(got && CJK.test(got.name), `异域 ${k} ${e.id}（${mappedId}）应以中文名导出到扩展 LCP（实际 ${got?.name}）`);
				if (e.official) ok(overlaidSet.has(e.id), `官方异域 ${e.id} 应计入覆盖官方条目`);
				else ok(addedSet.has(e.id) || tpOverlaidSet.has(e.id), `第三方异域 ${e.id} 应计入新增或第三方映射条目`);
				if (k === "pilot_gear") ok(!got?.source, `异域驾驶员装备 ${e.id} 不应带 source 字段`);
				else ok(got?.source === "EXOTIC", `异域 ${k} ${e.id} 的 source 应归一为 EXOTIC（实际 ${got?.source}）`);
			}
		}
		ok(audit.english.length === 0, `扩展包导入全部异域装备后不应存在残留英文（实际 ${audit.english.length}）`);
		const hwTag = (out.tags || []).find(t => t.id === "tg_exo_heavy_weight");
		ok(hwTag && hwTag.name === "重量{VAL}" && CJK.test(hwTag.description), "扩展包应导出自定义异域标签 tg_exo_heavy_weight（重量{VAL}）");
		const magna = out.weapons.find(w => w.id === "mw_exo_magna_ferrum");
		ok(magna && magna.tags.some(t => t.id === "tg_exo_heavy_weight" && t.val === 10 && !t.name), "玛格纳·费鲁姆应以标准标签引用 tg_exo_heavy_weight=10");
		const woe = out.weapons.find(w => w.id === "mw_exo_woe_wind");
		ok(woe && woe.no_bonus === true, "悲恸之风（mw_exo_woe_wind）应转换 no_bonus_damage → Foundry no_bonus: true");
		const changeling = out.weapons.find(w => w.id === "mw_exo_iam_acr4_changeling");
		ok(changeling && changeling.damage?.[0]?.val === "1d6+6", "ACR-4 调换儿在 LCP 中应使用可掷占位公式 1d6+6 以免未启模组时掷骰崩溃");
		const uco = out.weapons.find(w => w.id === "mw_exo_unidentified_combat_object");
		ok(uco && uco.range?.[0]?.val === 1 && uco.damage?.[0]?.val === "1d6+1", "不明战斗对象在 LCP 中应将 ??? 占位修正为合法整数射程 1 与可掷公式 1d6+1");
		const tem = sysById("ms_exo_tem_static_charges");
		ok(tem && tem.deployables?.[0]?.name === "T.E.M. 放电地雷", "T.E.M. 静电炸药的部署物应更名为 T.E.M. 放电地雷避免与电离炸药重名覆盖");
		const champ = sysById("ms_champions_favor");
		ok(champ && champ.type === "Shield" && champ.tags.some(t => t.id === "tg_shield"), "冠军之恩典覆盖官方后应保留 Shield 类型与 tg_shield 标签");
		const snap = sysById("ms_exo_snapdragon_launcher");
		const mesm = sysById("ms_mesmertrance_dampener");
		ok(snap?.actions?.length === 1 && mesm?.actions?.length === 1, "骁龙发射装置与梅斯默迷幻阻尼器覆盖官方后应补齐可执行动作按钮");
		const ent = sysById("ms_entangled_co-consciousness_rig");
		ok(ent && CJK.test(ent.actions?.[0]?.description || ""), "纠缠共感中控动作风味描述应已汉化无残留英文");
	}
}

// ---- 核心规则书
{
	const { out, audit, untouched } = checkPack("core");
	ok(untouched.length === 0, "Foundry lancer-data 中的核心条目应全部覆盖：" + untouched.map(u => u.id).join(", "));
	ok(audit.added.every(a => a.kind === "tags"), "核心包只应新增标签：" + audit.added.filter(a => a.kind !== "tags").map(a => a.id).join(", "));
	const monarch = out.frames.find(f => f.id === "mf_monarch");
	ok(monarch && monarch.name === "金斑蝶", "Monarch 应使用 v3.5 译名「金斑蝶」");
	// 状态与状况：Foundry 用 id 或 icon 生成 lid 覆盖已有条目，icon / type 必须与官方一致
	const baseStatuses = readJson(path.join(ROOT, "source/fvtt/core/statuses.json"));
	const st = out.statuses || [];
	ok(st.length === baseStatuses.length, `状态与状况应全部导出（${st.length} / ${baseStatuses.length}）`);
	for (const b of baseStatuses) {
		const s = st.find(x => x.icon === b.icon);
		ok(s && s.type === b.type && s.exclusive === b.exclusive, `状态 ${b.name} 的 icon / type / exclusive 应与官方一致`);
		ok(s && CJK.test(s.name) && CJK.test(s.terse) && CJK.test(s.effects) && !/[A-Za-z]{4,}/.test(s.effects.replace(/<[^>]+>/g, "")), `状态 ${b.name} 的名称、简述与说明应为中文`);
		ok(s && ["Status", "Condition", "Effect"].includes(s.type), `状态 ${b.name} 的类型不合法`);
	}
	ok(st.find(s => s.icon === "stunned")?.name === "晕眩" && st.find(s => s.icon === "downandout")?.name === "昏迷", "晕眩、昏迷（Down and Out）按术语库命名");
	const unzipped = unzip(fs.readFileSync(path.join(ROOT, "dist/fvtt", PACKS.core.lcp)));
	ok(unzipped["statuses.json"] && JSON.parse(unzipped["statuses.json"]).length === st.length, "核心包应包含 statuses.json");
	// 模组的状态图标名应与状态条目同名
	const cnFlat = readJson(path.join(ROOT, "source/fvtt/module/cn-flat.json"));
	const iconKey = { "danger-zone": "dangerzone", "shut-down": "shutdown", "lock-on": "lockon", slow: "slow" };
	for (const s of st) {
		const k = `lancer.statusIconsNames.${iconKey[s.icon] || s.icon}`;
		if (k in cnFlat) ok(cnFlat[k] === s.name, `模组状态图标名 ${k}「${cnFlat[k]}」应与状态条目「${s.name}」一致`);
	}
	const barb = out.weapons.find(w => w.id === "mw_barbarossa_integrated");
	ok(barb && barb.mount === "Ship-class", "巴巴罗萨内建武器应保留 Ship-class 挂载");
	const cb = out.core_bonuses.find(c => c.id === "cb_auto_stabilizing_hardpoints");
	ok(cb && /^<p><i>/.test(cb.description) && CJK.test(cb.effect) && !/<i>/.test(cb.effect), "核心奖励的风味与效果应分开，且效果为中文");
	ok(out.core_bonuses.every(c => CJK.test(c.effect || "")), "核心奖励效果都应为中文：" + out.core_bonuses.filter(c => !CJK.test(c.effect || "")).map(c => c.id).join(", "));
	ok(out.skills.length === 22 && out.skills.every(s => CJK.test(s.name) && CJK.test(s.detail)), "技能名称与说明应为中文");
	ok(out.talents.every(t => t.ranks.every(r => CJK.test(r.name) && CJK.test(r.description))), "天赋等级名称与说明应为中文");
	const ace = out.talents.find(t => t.id === "t_ace");
	const supersonic = ace?.ranks[2].actions.find(a => a.activation === "Reaction");
	ok(supersonic && supersonic.name === "超音速" && CJK.test(supersonic.trigger), "王牌「超音速」反应应换成中文名称与触发");
	const ap = out.tags.find(t => t.id === "tg_ap");
	ok(ap && CJK.test(ap.name) && CJK.test(ap.description), "标签应为中文");
	for (const tid of ["tg_accurate", "tg_inaccurate", "tg_overkill"]) {
		const tg = out.tags.find(t => t.id === tid);
		ok(tg && !String(tg.name).includes("{VAL}") && !String(tg.description).includes("{VAL}"), `无参数标签 ${tid} 的名称与说明不应残留 {VAL}：${tg?.name} / ${tg?.description}`);
	}
	const depTag = out.tags.find(t => t.id === "tg_deployable");
	ok(depTag && !/每级大小拥有回避\s*5/.test(String(depTag.description)), `可展开标签 tg_deployable 回避固定为 5，不应写作按大小倍增：${depTag?.description}`);
	ok(out.frames.every(f => CJK.test(f.name) && f.traits.every(t => CJK.test(t.name))), "核心骨架与特性名称应为中文");
	ok(["weapons", "systems", "mods", "pilot_gear"].every(k => out[k].every(x => CJK.test(x.name))), "核心装备名称应为中文");
	// 核心包沿用 Foundry 的 lancer-data 数值，除非车卡器有意改动
	const ar = out.weapons.find(w => w.id === "mw_assault_rifle");
	const arBase = readJson(path.join(ROOT, "source/fvtt/core/weapons.json")).find(w => w.id === "mw_assault_rifle");
	ok(ar && JSON.stringify(ar.damage) === JSON.stringify(arBase.damage) && JSON.stringify(ar.tags) === JSON.stringify(arBase.tags), "突击步枪数值应与 Foundry 的 lancer-data 相同");
}

// ---- 补译表：HTML 标签与数字要与英文原文一致；术语要用车卡器 / v3.5 的写法
{
	const getPath = (o, p) => p.replace(/\[(\d+)\]/g, ".$1").split(".").reduce((x, k) => (x == null ? x : x[k]), o);
	const tagsOf = s => (String(s).match(/<\/?[a-z]+[^>]*>/gi) || []).map(t => t.replace(/\s.*>/, ">").toLowerCase()).sort().join("");
	const numsOf = s => String(s).replace(/<[^>]+>/g, "").match(/\d+(\.\d+)?/g) || [];
	// 英文原文自身标签残缺（结尾 "</ul" 缺 ">"），译文补全了列表；德川核心主动协同英文 lancer-data 笔误写 "+1 Threat"，按原书正文修正为 "+2威胁"
	const TAG_EXEMPT = new Set(["t_juggernaut|ranks[2].synergies[0].detail"]);
	const NUM_EXEMPT = new Set(["mf_tokugawa|core_system.active_synergies[0].detail"]);
	// 与车卡器用法不一致的写法 → 应改为
	const TERMS = [[/精准/, "准度"], [/重击(?!弹)/, "会心一击"], [/维修值/, "维修"], [/(?<!猎人)闪避/, "回避（阿特拉斯蛾特性「猎人闪避」除外）"], [/生命值/, "HP"],
		[/躲藏状态/, "匿迹状态"], [/干扰状态/, "受扰状态"], [/闪烁空间/, "瞬空"], [/免费动作/, "自由动作"], [/核心加成/, "核心奖励"], [/超量护盾/, "护盾（Overshield）"]];
	const base = {};
	const addBase = dir => { for (const k of CORE_KINDS) { const f = path.join(dir, k + ".json"); if (fs.existsSync(f)) for (const x of readJson(f)) base[x.id] = x; } };
	addBase(path.join(ROOT, "source/fvtt/core"));
	for (const pack of fs.readdirSync(offDir)) addBase(path.join(offDir, pack));
	const tpDir = path.join(ROOT, "source/fvtt/thirdparty");
	if (fs.existsSync(tpDir)) for (const pack of fs.readdirSync(tpDir)) {
		addBase(path.join(tpDir, pack));
		const sf = path.join(tpDir, pack, "statuses.json");
		if (fs.existsSync(sf)) for (const x of readJson(sf)) base[x.id || `st_${String(x.name || "").trim().toLowerCase().replace(/\s+/g, "_")}`] = x;
	}
	for (const pack of fs.readdirSync(offDir)) for (const k of ["npc_templates", "npc_features"]) { const f = path.join(offDir, pack, k + ".json"); if (fs.existsSync(f)) for (const x of readJson(f)) base[x.id] = x; }
	for (const file of ["zh-overrides.json", "zh-overrides-thirdparty.json", "zh-overrides-core.json", "zh-npc.json"]) {
		const f = path.join(ROOT, "source/fvtt", file);
		if (!fs.existsSync(f)) continue;
		const ov = readJson(f);
		delete ov._说明;
		for (const [id, fields] of Object.entries(ov)) for (const [p, zh] of Object.entries(fields)) {
			if (typeof zh !== "string") continue;
			const where = `${file} ${id} ${p}`;
			for (const [re, to] of TERMS) ok(!re.test(zh), `${where}：「${zh.match(re)?.[0]}」应写作「${to}」`);
			const en = base[id] && (getPath(base[id], p) ?? (p.startsWith("actions[") ? getPath(base[id], "A" + p.slice(1)) : undefined));
			if (typeof en !== "string") continue;
			if (!TAG_EXEMPT.has(`${id}|${p}`)) ok(tagsOf(en) === tagsOf(zh), `${where}：HTML 标签与英文原文不一致（原文 ${tagsOf(en) || "无"}，译文 ${tagsOf(zh) || "无"}）`);
			const zhNums = new Set(numsOf(zh));
			const lost = NUM_EXEMPT.has(`${id}|${p}`) ? [] : numsOf(en).filter(x => !zhNums.has(x));
			ok(!lost.length, `${where}：译文缺少原文数字 ${lost.join("、")}`);
		}
	}
}

// ---- 车卡器「NPC 构筑」的职业 / 模板 / 特性：核心规则书在核心包，官方模组与第三方书在扩展包
{
	const vm = require("vm");
	const ctx = { window: {} };
	vm.runInNewContext(fs.readFileSync(path.join(ROOT, "assets/js/npc-classes.js"), "utf8"), ctx);
	const C = ctx.window.LANCER_NPC_CLASSES;
	const coreTags = new Set(readJson(path.join(ROOT, "source/fvtt/core/tags.json")).map(t => t.id));
	const STAT_KEYS = ["activations", "armor", "hp", "evade", "edef", "heatcap", "speed", "sensor", "save", "hull", "agility", "systems", "engineering", "size", "structure", "stress"];
	const allIds = new Set();
	for (const packId of ["core", "ext"]) {
		const { out } = results[packId];
		const files = unzip(fs.readFileSync(path.join(ROOT, "dist/fvtt", PACKS[packId].lcp)));
		const inPack = o => (packId === "core" ? o.pack === "核心规则书" : o.pack !== "核心规则书" && o.pack !== "尘墓");
		const wantClasses = C.classes.filter(inPack), wantTemplates = C.templates.filter(inPack);
		const mineIds = new Set([...wantClasses, ...wantTemplates].flatMap(o => [o.id, ...o.base.map(f => f.id), ...o.optional.map(f => f.id)]));
		const only = list => (list || []).filter(x => mineIds.has(x.id));
		const classes = only(out.npc_classes), templates = only(out.npc_templates), features = only(out.npc_features);
		ok(wantClasses.length > 0 && wantClasses.every(c => classes.some(x => x.id === c.id)), `${packId} 包应包含全部 ${wantClasses.length} 个车卡器 NPC 职业`);
		ok(wantTemplates.every(t => templates.some(x => x.id === t.id)), `${packId} 包应包含全部 ${wantTemplates.length} 个车卡器 NPC 模板`);
		for (const k of ["npc_classes", "npc_templates", "npc_features"]) ok(files[`${k}.json`] && JSON.parse(files[`${k}.json`]).length === (out[k] || []).length, `${packId} 包的 LCP 应包含 ${k}.json`);
		const featIds = new Set(features.map(f => f.id));
		for (const x of [...classes, ...templates, ...features]) { ok(!allIds.has(x.id), `NPC id 重复：${x.id}`); allIds.add(x.id); ok(CJK.test(x.name) || x.name === "RPV", `NPC ${x.id} 名称应为中文`); }
		for (const c of classes) {
			for (const k of STAT_KEYS) ok(Array.isArray(c.stats[k]) && c.stats[k].length === 3 && c.stats[k].every(Number.isFinite), `职业 ${c.name} 数值 ${k} 应为三个层级的数字`);
			ok(c.stats.size.every(s => s >= 0.5), `职业 ${c.name} 大小至少 1/2`);
			ok(c.info && typeof c.info.flavor === "string" && typeof c.info.tactics === "string", `职业 ${c.name} 有 info`);
		}
		for (const o of [...classes, ...templates]) for (const id of [...o.base_features, ...o.optional_features]) ok(featIds.has(id), `${o.name} 引用的特性 ${id} 应在同一个包里`);
		for (const f of features) {
			const w = `NPC 特性 ${f.name}（${f.id}）`;
			ok(["Trait", "System", "Reaction", "Weapon", "Tech"].includes(f.type), w + " 类型");
			ok(["Class", "Template"].includes(f.origin?.type) && f.origin.name, w + " 来源");
			for (const t of f.tags) ok(coreTags.has(t.id) && (t.val === undefined || typeof t.val === "number" || /^\{\d+\/\d+\/\d+\}$/.test(t.val)), `${w} 标签 ${t.id}=${t.val}`);
			for (const blk of [f.bonus, f.override]) if (blk) for (const [k, v] of Object.entries(blk)) ok(STAT_KEYS.includes(k) && Number.isFinite(v), `${w} 加成 ${k}=${v}（Foundry 只取一个数值）`);
			if (f.type === "Weapon") {
				ok(f.damage.every(d => ENUM.damage.includes(d.type) && d.damage.length === 3), `${w} 伤害类型与三个层级`);
				ok(f.range.every(r => ENUM.range.includes(r.type) && Number.isInteger(r.val)), `${w} 射程`);
				ok([f.accuracy, f.attack_bonus].every(a => a.length === 3 && a.every(Number.isInteger)), `${w} 准度 / 攻击加值`);
			}
			if (f.type === "Reaction") ok(typeof f.trigger === "string" && f.trigger, `${w} 触发`);
			if (f.type === "Tech") {
				ok(["Quick", "Full"].includes(f.tech_type), `${w} 科技类型`);
				// 只有真正的科技攻击才带加值字段，否则 Foundry 会把豁免类科技当成攻击
				ok(("attack_bonus" in f) === ("accuracy" in f), `${w} 攻击加值与准度同时出现或同时省略`);
			}
		}
	}
	// 不与官方 NPC 数据或其他内容包条目撞 id
	const offNpcIds = new Set();
	for (const pack of fs.readdirSync(offDir)) for (const k of ["npc_templates", "npc_features"]) { const f = path.join(offDir, pack, k + ".json"); if (fs.existsSync(f)) for (const x of readJson(f)) offNpcIds.add(x.id); }
	ok([...allIds].every(id => !offNpcIds.has(id)), "车卡器 NPC 条目不应与官方 NPC 数据重名（尘墓模板由官方数据导出）");
	const assault = results.core.out.npc_classes.find(c => c.id === "npcc_cn_assault");
	ok(JSON.stringify(assault.stats.hp) === "[15,18,21]" && assault.role === "突击", "突击手的数值与角色");
	const rifle = results.core.out.npc_features.find(f => f.name === "重型突击步枪");
	ok(JSON.stringify(rifle.damage) === JSON.stringify([{ type: "Kinetic", damage: [6, 8, 10] }]) && rifle.tags[0].val === "{2/3/4}", "重型突击步枪的伤害与层级标签");
	const sap = results.core.out.npc_features.find(f => f.id === "npcf_cn_assassin_6");
	ok(sap && sap.type === "Tech" && !("attack_bonus" in sap), "暗杀者「闷棍」是豁免类科技，不带攻击加值");
}

console.log(`test-lcp：${checks} 项检查，${failures ? failures + " 项失败" : "全部通过"}（扩展：覆盖官方 ${results.ext.audit.overlaid.length}、对接第三方 ${results.ext.audit.thirdpartyOverlaid.length}、新增 ${results.ext.audit.added.length}；核心：覆盖 ${results.core.audit.overlaid.length}、新增标签 ${results.core.audit.added.length}）`);
process.exitCode = failures ? 1 : 0;

"use strict";
// 检查 Foundry 模组「LANCER 中文」（tools/build-fvtt-module.js）：
// - 译文覆盖系统 lang/en.json 的全部键，占位符与 HTML 一致，术语与车卡器一致
// - 清单：语言代码 cn、只对 LANCER 系统生效、脚本与清单链接
// - 骨架插图脚本：在模拟的 Foundry 环境中运行两个钩子
// - dist 中的模组文件是最新构建结果
// 用法：node tools/test-fvtt-module.js

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const zlib = require("zlib");
const { build, flatten } = require("./build-fvtt-module");

const ROOT = path.join(__dirname, "..");
let failures = 0, checks = 0;
const ok = (cond, msg) => { checks++; if (!cond) { failures++; console.error("✗ " + msg); } };

const { files, problems, manifest, art, lang, en, cn, hc, snapshot, hardcoded, reference } = build();
const file = name => files.find(f => f[0] === name)?.[1];

// ---- 译文
ok(problems.length === 0, "译文问题：\n  " + problems.join("\n  "));
const flatLang = flatten(lang);
ok(Object.keys(flatLang).length === Object.keys(flatten(en)).length, "生成的 lang/cn.json 键数应与英文相同");
const CJK = /[㐀-鿿]/;
const allowLatin = /^(NPC|HP|LL|SP|RPV|IPS-N|SSC|FADE斗篷|LANCER.*|默认：#[0-9a-f]+|.*\{.*\}.*|\/\/.*)$/;
for (const [k, v] of Object.entries(cn)) if (!CJK.test(v)) ok(allowLatin.test(v), `${k} 没有中文：${v}`);
// 与车卡器不一致的写法（同 test-lcp.js 的补译检查）
const TERMS = [[/精准/, "准度"], [/会心(?!一击|伤害)|暴击/, "会心一击 / 会心"], [/闪避/, "回避"], [/生命值/, "HP"], [/维修值/, "维修"],
	[/躲藏状态/, "匿迹"], [/干扰(?!信号)/, "受扰"], [/免费动作/, "自由动作"], [/核心加成/, "核心奖励"], [/超量护盾/, "护盾"], [/过载/, "超频"]];
for (const [k, v] of Object.entries(cn)) for (const [re, to] of TERMS) if (re !== TERMS[1][0] || !/attack\.crit$/.test(k)) ok(!re.test(v), `${k}：「${v.match(re)?.[0]}」应写作「${to}」`);
const expect = {
	"TYPES.Item.frame": "骨架", "TYPES.Item.core_bonus": "核心奖励", "TYPES.Item.license": "牌照",
	"lancer.common-sheet.shortStats.grit": "毅力", "lancer.common-sheet.shortStats.evasion": "回避",
	"lancer.common-sheet.shortStats.overcharge": "超频", "lancer.statusIconsNames.jammed": "受扰",
	"lancer.statusIconsNames.hidden": "匿迹", "lancer.statusIconsNames.shredded": "离散", "lancer.statusIconsNames.dangerzone": "超温危域",
	"lancer.tables.structure.title.glancing": "擦身而过", "lancer.tables.overheat.title.meltdown": "炉心熔解",
	"lancer.statusIconsNames.trueblack": "真黑神盾", "lancer.statusIconsNames.camus_razor": "加缪之锋",
};
for (const [k, v] of Object.entries(expect)) ok(cn[k] === v, `${k} 应为「${v}」，实际「${cn[k]}」`);
ok(cn["lancer.chat-card.title.defense-hit"].includes("{defense}"), "占位符 {defense} 应保留");
ok(/@LancerID\[stunned\]/.test(cn["lancer.tables.structure.description.direct.2"]), "@LancerID 引用应保留");

// ---- 清单
ok(manifest.id === "lancer-cn" && /^\d+\.\d+\.\d+$/.test(manifest.version), "清单 id / 版本");
const lng = manifest.languages?.[0];
ok(lng && lng.lang === "cn" && lng.system === "lancer" && lng.path === "lang/cn.json", "语言应为 cn，只对 lancer 系统生效（与 foundry_chn 使用同一代码）");
ok(manifest.relationships?.systems?.some(s => s.id === "lancer"), "清单应声明依赖 lancer 系统");
ok(manifest.esmodules?.every(s => file(s)), "esmodules 中的脚本都应打包");
ok(manifest.manifest?.endsWith("/dist/fvtt/lancer-cn/module.json") && manifest.download?.endsWith("/dist/fvtt/lancer-cn.zip"), "清单链接应指向 dist/fvtt 下的模组文件");
ok(String(manifest.compatibility?.minimum) === "13", "兼容 Foundry v13");

// ---- 骨架插图表
ok(Object.keys(art).length >= 60, `骨架插图应覆盖官方骨架（实际 ${Object.keys(art).length}）`);
ok(Object.values(art).every(p => /^systems\/lancer\/assets\/retrograde-minis\/[^"]+\.png$/.test(p)), "插图路径应指向系统自带的 Retrograde Minis");
const forkAssets = path.join(ROOT, "..", "foundryvtt-lancer", "public", "assets", "retrograde-minis");
if (fs.existsSync(forkAssets)) for (const p of new Set(Object.values(art))) ok(fs.existsSync(path.join(forkAssets, path.basename(p))), `插图文件不存在：${p}`);
for (const [id, name] of [["mf_monarch", "MONARCH"], ["mf_standard_pattern_i_everest", "GMS"], ["mf_chomolungma", "GMS"], ["mf_ext_nemo", "NELSON"], ["mf_sunzi", "SUNZI"]])
	ok(art[id]?.includes(name), `${id} 的插图应为 ${name}`);
ok(!art.mf_ext_hubble, "没有官方插图的扩展骨架不应分配插图");

// ---- 钩子脚本：模拟 Foundry
const script = file("scripts/lancer-cn.mjs");
ok(script && !script.includes("/*FRAME_ART*/"), "插图表应已写入脚本");
// 中文界面的版面修正（2026-11-09 用户截图：伤害面板目标卡）
ok(/injectStyle\("lancer-cn-ui-fix", UI_FIX_STYLE\)/.test(script), "中文界面启用时注入版面修正样式");
ok(/\.damage-input-container \{ grid-template-columns: min-content minmax\(4em, 4\.8em\) minmax\(4em, 1fr\)/.test(script), "伤害类型下拉框不再固定 12ch，数值框至少 4em");
ok(/\.lancer-hit-quality-radio-label \{ white-space: nowrap; \}/.test(script), "会心 / 命中 / 未命中不换行");
ok(script.includes('"\\u{1F782}": "▸", "\\u{1F780}": "◂"'), "目标名两侧的 🞂 / 🞀 换成常见字形 ▸ / ◂（中文字体没有原字形，显示成方框）");
let ctx;
function runHooks() {
	const hooks = {};
	ctx = {
		Hooks: { on: (n, fn) => { hooks[n] = fn; }, once: (n, fn) => { const k = "once:" + n; const prev = hooks[k]; hooks[k] = prev ? (...a) => { prev(...a); return fn(...a); } : fn; } },
		game: { user: { id: "u1" } },
		foundry: { utils: { hasProperty: (o, p) => p.split(".").reduce((x, k) => (x && k in x ? x[k] : undefined), o) !== undefined } },
		MutationObserver: class { observe() {} },
		// window 级监听（六边形墙体 / 掩护格的涂画）
		windowListeners: {},
		addEventListener(type, fn, opts) { (ctx.windowListeners[type] ||= []).push({ fn, opts }); },
	};
	vm.createContext(ctx);
	vm.runInContext(script, ctx);
	return hooks;
}
const hooks = runHooks();
ok(typeof hooks.preCreateItem === "function" && typeof hooks.updateActor === "function", "脚本应注册 preCreateItem 与 updateActor");
ok(typeof hooks["once:i18nInit"] === "function", "脚本应在 i18nInit 时启用写死英文的翻译");

// ---- 写死的英文（模板与代码中不经语言文件的文字）
ok(!script.includes("/*HARDCODED*/"), "写死英文的词典应已写入脚本");
const hcText = hc.text;
const translated = Object.values(hcText).filter(v => v !== null).length;
ok(Object.keys(snapshot).length >= 600, `扫描快照应覆盖模板与代码中的写死英文（实际 ${Object.keys(snapshot).length} 条）`);
ok(translated / Object.keys(snapshot).length > 0.85, `大部分写死英文应有译文（实际 ${translated} / ${Object.keys(snapshot).length}）`);
const hcValues = [];
for (const [k, v] of Object.entries(hcText)) {
	if (v === null) continue;
	if (typeof v === "string") hcValues.push([k, v]);
	else for (const [pk, pv] of Object.entries(v.pieces)) hcValues.push([pk, pv]);
}
for (const sel of Object.values(hc.context)) for (const [k, v] of Object.entries(sel)) hcValues.push([k, v]);
const latinOk = /^(|HP|ID：?|LID：?|SP|\{x\} SP|Lancer Initiative|Powered by Lancer|\{x\}\{x\} HP)$/;
// 「精准」是 Accurate 标签在车卡器中的名称，不是准度（Accuracy）
const TAG_NAMES = new Set(["Accurate (+1)"]);
// 伤害面板的命中选项「Crit」与语言文件的 CRIT 同样简写为「会心」
const SHORT_CRIT = new Set(["Crit"]);
for (const [k, v] of hcValues) {
	if (!CJK.test(v)) ok(latinOk.test(v), `写死英文「${k}」的译文没有中文：${v}`);
	for (const [re, to] of TERMS) if (!(TAG_NAMES.has(k) && re === TERMS[0][0]) && !(SHORT_CRIT.has(k) && re === TERMS[1][0])) ok(!re.test(v), `写死英文「${k}」：「${v.match(re)?.[0]}」应写作「${to}」`);
}
const words = hardcoded.words;
for (const [k, v] of Object.entries(words)) for (const [re, to] of TERMS) ok(!re.test(v), `枚举词 ${k}：「${v.match(re)?.[0]}」应写作「${to}」`);
const tr = ctx.LancerCN.translate;
const cases = [
	["MAIN/AUX", "主/副"], ["  MAIN RIFLE\n ", "主步枪"], ["Quick Tech", "快速科技"], ["USE QUICK TECH", "使用快速科技"],
	["Size 2", "大小 2"], ["Weapon 雷霆炮 is not loaded!", "武器雷霆炮未装填！"], ["Main/Aux Weapon Mount", "主/副武器挂载点"],
	["雷霆炮 // MAIN CANNON", "雷霆炮 // 主大炮"], ["攻击 - QUICK", "攻击 - 快速动作"],
	["Raven took 5", "Raven受到 5"], ["Raven took 0 damage!", "Raven受到 0 点伤害！"], ["(8 total) damage!", "（共 8）点伤害！"],
	["-5 HP", "-5 HP"], ["+2 Heat", "+2 热度"], ["-1 Overshield", "-1 护盾"],
	["TIER 2 突击 :: 精英", "等阶 2 突击 :: 精英"], ["Raven has taken structure damage!", "Raven受到了结构伤害！"],
	["Raven has taken reactor damage!", "Raven受到了压力伤害！"], ["A pilot can't be stabilized!", "驾驶员无法稳住阵脚！"],
	["IMPORT 机甲 FOR 玩家?", "要为玩家导入机甲吗？"], ["// Quick TECH ATTACK //", "// 快速科技攻击 //"], ["// TECH //", "// 科技 //"],
	["Main Rifle // 突击 Class Feature", "主步枪 // 突击职业特性"], ["Main Cannon // 工业机甲 Template Feature", "主大炮 // 工业机甲模板特性"], ["Insert Heavy weapon", "装入重型武器"],
	["Are you sure you want to fully repair the mech \"Raven\"?", "确定要全面维修机甲“Raven”吗？"],
	["The", ""], ["Armor", "护甲"], ["E-DEF", "电子防御"], ["Stunned", "晕眩"],
	["// Weapon Destruction //", "// 武器摧毁 //"],
	["// System Destruction //", "// 系统摧毁 //"],
	["// Equipment Destruction //", "// 装备摧毁 //"],
	["// FULL REPAIR //", "// 全面维修 //"],
	["// 埃弗勒斯 HAS STABILIZED //", "// 埃弗勒斯已稳住阵脚 //"],
	["// 埃弗勒斯 is OVERCHARGING //", "// 埃弗勒斯正在超频 //"],
	["// 攻击 VS EVASION //", "// 攻击 VS 回避 //"],
	["// 攻击 VS E-DEF //", "// 攻击 VS 电子防御 //"],
	["Structure Damage -- 埃弗勒斯", "结构伤害 -- 埃弗勒斯"],
	["Stress Damage -- 埃弗勒斯", "压力伤害 -- 埃弗勒斯"],
	["Burn Damage -- 埃弗勒斯", "燃烧伤害 -- 埃弗勒斯"],
	["HULL -- 埃弗勒斯", "机体 -- 埃弗勒斯"],
	["BURN :: ENG -- 埃弗勒斯", "燃烧 :: 工程 -- 埃弗勒斯"],
	["The shackles remain intact, for now.", "枷锁暂时完好无损。"],
	["MY SHACKLES LOOSE, MY CHAINS UNBOUND!", "吾之枷锁已松，吾之锁链已断！"],
	["OUR SHACKLES LOOSE, OUR CHAINS UNBOUND!", "吾等枷锁已松，吾等锁链已断！"],
	["Impaired", "受损"], ["IMPAIRED", "受损"], ["STUNNED", "晕眩"], ["EXPOSED", "暴露"],
];
for (const [s, want] of cases) { const got = tr(s); ok(got === want, `translate(${JSON.stringify(s)}) 应为 ${JSON.stringify(want)}，实际 ${JSON.stringify(got)}`); }
for (const s of ["Raven", "Bandana", "Damage roll button not in chat message", "伤害", "My custom note about the fight", "Raven took", "12", ""])
	ok(tr(s) === null, `${JSON.stringify(s)} 不应翻译，实际 ${JSON.stringify(tr(s))}`);
ok(tr("Armor", { closest: sel => (sel === ".scan-stat-item" ? {} : null) }) === "装甲", "扫描卡中的 Armor 是装甲数值");
// 长句式优先：「{x} took {x} damage!」先于「{x} took {x}」
const pat = hardcoded.patterns.map(p => p[0]);
ok(pat.indexOf("{x} took {x} damage!") < pat.indexOf("{x} took {x}"), "句式应按固定文字由长到短排列");
const mkItem = (type, lid, img) => { const it = { type, img, system: { lid }, updated: null }; it.updateSource = d => { it.updated = d; }; return it; };
let it = mkItem("frame", "mf_monarch", "systems/lancer/assets/icons/frame.svg"); hooks.preCreateItem(it);
ok(it.updated?.img === art.mf_monarch, "新建骨架条目时应补上插图");
it = mkItem("frame", "mf_monarch", "worlds/my/art.png"); hooks.preCreateItem(it);
ok(!it.updated, "自定义图片不应被替换");
it = mkItem("mech_weapon", "mf_monarch", ""); hooks.preCreateItem(it);
ok(!it.updated, "非骨架条目不处理");
it = mkItem("frame", "mf_ext_hubble", ""); hooks.preCreateItem(it);
ok(!it.updated, "没有插图的骨架不处理");
const mkActor = (img, token, lid = "mf_monarch") => {
	const frame = { type: "frame", system: { lid } };
	const a = { type: "mech", img, prototypeToken: { texture: { src: token } }, system: { loadout: { frame: { value: frame } } }, items: [frame], calls: [] };
	a.items.find = fn => [frame].find(fn);
	a.update = async d => { a.calls.push(d); };
	return a;
};
(async () => {
	let a = mkActor("systems/lancer/assets/icons/mech.svg", "systems/lancer/assets/icons/mech.svg");
	await hooks.updateActor(a, { system: { loadout: { frame: "abc" } } }, {}, "u1");
	ok(a.calls[0]?.img === art.mf_monarch && a.calls[0]["prototypeToken.texture.src"] === art.mf_monarch, "换骨架后应设置机甲头像与指示物图片");
	a = mkActor("worlds/my/mech.png", "systems/lancer/assets/icons/mech.svg");
	await hooks.updateActor(a, { system: { loadout: { frame: "abc" } } }, {}, "u1");
	ok(a.calls[0] && !("img" in a.calls[0]) && a.calls[0]["prototypeToken.texture.src"] === art.mf_monarch, "自定义头像不替换，默认指示物图片仍替换");
	a = mkActor("systems/lancer/assets/icons/mech.svg", "systems/lancer/assets/icons/mech.svg");
	await hooks.updateActor(a, { system: { loadout: { frame: "abc" } } }, {}, "someone-else");
	ok(a.calls.length === 0, "只由发起更新的客户端处理");
	await hooks.updateActor(a, { name: "x" }, {}, "u1");
	ok(a.calls.length === 0, "没有更换骨架的更新不处理");
	a = mkActor(art.mf_monarch, art.mf_monarch);
	await hooks.updateActor(a, { system: { loadout: { frame: "abc" } } }, {}, "u1");
	ok(a.calls.length === 0, "已是正确插图时不重复更新（避免更新循环）");

	// ---- 车卡器资料（专业牌照、扩展厂商、骨架牌照改名）：模拟 Foundry 合集包
	ok(!script.includes("/*REFERENCE*/"), "车卡器资料应已写入脚本");
	ok(reference.professional.length === 21 && reference.professional.every(p => p.items.length === 2), "21 张专业牌照，各有两件装备");
	ok(reference.professional.every(p => p.items.every(it => it.level === p.rank)), "专业牌照装备等级应等于牌照等级");
	ok(reference.makers.map(m => m.id).sort().join() === "AF,AZAI,C&H,DFG,FS,G&S,IC,K/KCA,MFECANE,MO&S,MOI,PI-OF,PPMC,SCRAPPER,WA.ZAL" && reference.makers.every(m => m.description && m.frames.length), "扩展厂商：15 家（含 AZAI / DFG / MO&S / MOI / PPMC），含说明与骨架");
	ok(reference.rules.length >= 3 && reference.rules.every(r => CJK.test(r)), "专业牌照规则说明");
	const log = { create: [], update: [], jcreate: [], jdelete: [], notes: [], menus: [], settings: {}, settingValues: {} };
	const mkPack = (collection, index, extra = {}) => ({
		collection, locked: false, index, docs: [],
		folders: { find: fn => (extra.folders || []).find(fn) },
		getIndex: async () => index.map(e => ({ ...e })),
		async getDocuments() { return this.docs; },
		async configure(c) { this.locked = c.locked; },
	});
	const pilotItems = mkPack("world.pilot-items", [
		{ _id: "L1", type: "license", name: "MONARCH", system: { lid: "lic_mf_monarch", key: "mf_monarch" } },
		{ _id: "L2", type: "license", name: "旧名", system: { lid: "lic_pl_ips_vanguard", key: "pl_ips_vanguard" } },
		{ _id: "S1", type: "skill", name: "技能", system: { lid: "sk_x" } },
	], { folders: [{ id: "FOLD", getFlag: (s, k) => (s === "lancer" && k === "entrytype" ? "license" : undefined) }] });
	const mechItems = mkPack("world.mech-items", [
		{ _id: "F1", type: "frame", name: "金斑蝶", system: { lid: "mf_monarch" } },
		{ _id: "W1", type: "mech_weapon", name: "弹道臂盾", system: { lid: "mw_pl_buckler" } },
	]);
	const packs = new Map([["world.pilot-items", pilotItems], ["world.mech-items", mechItems]]);
	let journalPack = null;
	Object.assign(ctx, {
		game: { user: { id: "u1", isGM: true }, system: { id: "lancer" }, packs, settings: { registerMenu: (m, k, cfg) => log.menus.push({ m, k, cfg }), register: (m, k, cfg) => { log.settings[`${m}.${k}`] = cfg; }, get: (m, k) => log.settingValues[`${m}.${k}`] ?? log.settings[`${m}.${k}`]?.default } },
		ui: { notifications: { info: s => log.notes.push(["info", s]), warn: s => log.notes.push(["warn", s]), error: s => log.notes.push(["error", s]) } },
		CONFIG: {
			Item: { documentClass: { createDocuments: async (a, o) => log.create.push({ a, o }), updateDocuments: async (a, o) => log.update.push({ a, o }) } },
			JournalEntry: { documentClass: { createDocuments: async (a, o) => log.jcreate.push({ a, o }), deleteDocuments: async (a, o) => log.jdelete.push({ a, o }) } },
		},
		foundry: { ...ctx.foundry, documents: { collections: { CompendiumCollection: { createCompendium: async meta => { journalPack = mkPack(`world.${meta.name}`, []); journalPack.meta = meta; packs.set(journalPack.collection, journalPack); return journalPack; } } } } },
	});
	hooks["once:init"]();
	ok(log.menus.length === 2 && log.menus.map(m => m.k).sort().join(",") === "importBattleMap,importReference" && log.menus.every(m => m.m === "lancer-cn" && m.cfg.restricted && typeof m.cfg.type === "function"), "应注册仅 GM 可用的「导入车卡器资料」与「导入车卡器地图」设置按钮");
	const importReference = ctx.LancerCN.importReference;
	ctx.game.user.isGM = false;
	await importReference();
	ok(log.create.length === 0 && log.notes.at(-1)?.[0] === "warn", "非 GM 不能导入");
	ctx.game.user.isGM = true;
	const res = await importReference();
	const created = log.create[0]?.a || [];
	const updated = log.update[0]?.a || [];
	ok(res && created.length === 20 && created.every(d => d.type === "license" && d.folder === "FOLD" && d.system.key.startsWith("pl_") && d.system.lid === `lic_${d.system.key}`), "应新建 20 张专业牌照（另一张已存在），放进牌照文件夹");
	ok(log.create[0]?.o.pack === "world.pilot-items", "专业牌照写入驾驶员物品合集包");
	const micro = created.find(d => d.system.key === "pl_ssc_micro_monarch");
	ok(micro?.name === "微型金斑蝶" && micro.system.curr_rank === 2 && micro.system.manufacturer === "SSC", "专业牌照的名称、等级与厂商");
	ok(updated.some(u => u._id === "L2" && u.name === "先遣兵"), "已存在的专业牌照按 lid 更新");
	ok(updated.some(u => u._id === "L1" && u.name === "金斑蝶"), "英文骨架牌照改为骨架的中文名");
	ok(!updated.some(u => u._id === "S1"), "非牌照条目不改");
	ok(journalPack?.meta.type === "JournalEntry" && journalPack.meta.label === "车卡器资料", "应建立「车卡器资料」日志合集包");
	const journals = log.jcreate[0]?.a || [];
	const pro = journals.find(j => j.name === "专业牌照");
	const makers = journals.find(j => j.name === "扩展厂商");
	ok(pro?.pages.length === 22 && makers?.pages.length === 15, "日志：专业牌照（规则说明 + 21 页）、扩展厂商（15 页）");
	const vanguard = pro?.pages.find(p => p.name.startsWith("先遣兵"));
	ok(vanguard?.text.content.includes("@UUID[Compendium.world.mech-items.Item.W1]{弹道臂盾}"), "牌照页的装备链接到合集包中的条目");
	ok(vanguard?.text.content.includes("先遣兵 I") && /<b>厂商<\/b>：IPS-N/.test(vanguard?.text.content), "牌照页列出厂商与等级");
	ok(makers?.pages.every(p => p.text.content.includes("<h2>骨架牌照</h2>")), "厂商页列出骨架");
	// 再运行一次：删除模组旧日志后重建，不重复建合集包
	journalPack.docs = journals.map((j, i) => ({ id: "J" + i, getFlag: (m, k) => (m === "lancer-cn" && k === "key" ? j.flags["lancer-cn"].key : undefined) }));
	const compendiumBefore = journalPack;
	await importReference();
	ok(log.jdelete[0]?.a.join() === "J0,J1" && journalPack === compendiumBefore, "重复运行时替换模组生成的日志");
	packs.delete("world.mech-items");
	const n = log.create.length;
	await importReference();
	ok(log.create.length === n && /内容包/.test(log.notes.at(-1)?.[1]), "没有导入内容包时提示先导入");

	// ---- 掩护区与危险地形（区域行为）：模拟 Foundry 的 RegionBehaviorType 与区域事件
	ok(manifest.documentTypes?.RegionBehavior?.cover && typeof manifest.documentTypes.RegionBehavior.cover === "object", "清单应声明区域行为子类型 cover（lancer-cn.cover）");
	ok(manifest.documentTypes?.RegionBehavior?.dangerous && typeof manifest.documentTypes.RegionBehavior.dangerous === "object", "清单应声明区域行为子类型 dangerous（lancer-cn.dangerous）");
	{
		class FakeField { constructor(o) { Object.assign(this, o); } }
		Object.assign(ctx, {
			CONST: { REGION_EVENTS: { TOKEN_ENTER: "tokenEnter", TOKEN_EXIT: "tokenExit", TOKEN_MOVE_IN: "tokenMoveIn", TOKEN_TURN_END: "tokenTurnEnd", BEHAVIOR_ACTIVATED: "behaviorActivated", BEHAVIOR_DEACTIVATED: "behaviorDeactivated" } },
			foundry: { ...ctx.foundry, data: { fields: { StringField: FakeField, NumberField: FakeField }, regionBehaviors: { RegionBehaviorType: class {} } } },
		});
		ctx.CONFIG.RegionBehavior = { dataModels: {}, typeIcons: {}, typeLabels: {} };
		hooks["once:init"]();
		const Behavior = ctx.CONFIG.RegionBehavior.dataModels["lancer-cn.cover"];
		const Dangerous = ctx.CONFIG.RegionBehavior.dataModels["lancer-cn.dangerous"];
		ok(typeof Behavior === "function" && typeof Dangerous === "function", "init 时应注册区域行为 lancer-cn.cover 与 lancer-cn.dangerous");
		ok(ctx.CONFIG.RegionBehavior.typeIcons["lancer-cn.cover"] && ctx.CONFIG.RegionBehavior.typeIcons["lancer-cn.dangerous"], "区域行为应有图标");
		// 显示名：Foundry 按语言键 TYPES.RegionBehavior.lancer-cn.<type> 逐层查找；当前语言与英文后备都要有
		const setProperty = (o, key, v) => { const ks = key.split("."); let x = o; for (const k of ks.slice(0, -1)) x = x[k] ??= {}; x[ks.at(-1)] = v; };
		ctx.game.i18n = { lang: "en", translations: {}, _fallback: {} };
		ctx.foundry.utils = { ...ctx.foundry.utils, setProperty };
		hooks["once:i18nInit"]();
		const label = t => t?.TYPES?.RegionBehavior?.["lancer-cn"]?.cover;
		const dLabel = t => t?.TYPES?.RegionBehavior?.["lancer-cn"]?.dangerous;
		ok(label(ctx.game.i18n.translations) === "LANCER 掩护区" && label(ctx.game.i18n._fallback) === "LANCER 掩护区", "区域行为类型的中文名应写入语言键 TYPES.RegionBehavior.lancer-cn.cover");
		ok(dLabel(ctx.game.i18n.translations) === "LANCER 危险地形" && dLabel(ctx.game.i18n._fallback) === "LANCER 危险地形", "危险地形中文名应写入语言键 TYPES.RegionBehavior.lancer-cn.dangerous");
		const schema = Behavior.defineSchema();
		ok(schema.cover && Object.keys(schema.cover.choices).join() === "soft,hard" && schema.cover.initial === "soft", "掩护区可选软性 / 硬性，默认软性");
		const dSchema = Dangerous.defineSchema();
		ok(dSchema.damage?.initial === 5 && dSchema.damageType?.initial === "Kinetic" && Object.keys(dSchema.damageType.choices).join() === "Kinetic,Energy,Explosive,Burn,Heat", "危险地形默认 5 点动能伤害，可选动能 / 能量 / 爆炸 / 燃烧 / 热度");
		const mkActor = () => { const a = { statuses: new Set(), calls: 0 }; a.toggleStatusEffect = async (id, { active }) => { a.calls++; if (active) a.statuses.add(id); else a.statuses.delete(id); }; return a; };
		const mkRegion = (cover, disabled = false) => ({ behaviors: [{ type: "lancer-cn.cover", disabled, system: { cover } }], tokens: [] });
		const me = { isSelf: true }, other = { isSelf: false };
		const ev = (name, token, region, user = me) => Behavior.events[name].call({ region }, { name, data: { token }, region, user });
		const soft = mkRegion("soft"), hard = mkRegion("hard"), off = mkRegion("hard", true);
		const actor = mkActor();
		const tok = { actor, regions: new Set() };
		// 进入软性掩护区（事件触发时 token.regions 可能尚未更新，用 include 补上）
		await ev("tokenEnter", tok, soft);
		ok(actor.statuses.has("cover_soft") && !actor.statuses.has("cover_hard"), "进入软性掩护区：获得软性掩护");
		tok.regions.add(soft);
		await ev("tokenEnter", tok, hard);
		tok.regions.add(hard);
		ok(actor.statuses.has("cover_hard") && !actor.statuses.has("cover_soft"), "同时在软性与硬性掩护区：取硬性掩护");
		await ev("tokenExit", tok, hard);
		tok.regions.delete(hard);
		ok(actor.statuses.has("cover_soft") && !actor.statuses.has("cover_hard"), "离开硬性区、仍在软性区：改回软性掩护");
		await ev("tokenExit", tok, soft);
		tok.regions.delete(soft);
		ok(!actor.statuses.has("cover_soft") && !actor.statuses.has("cover_hard"), "离开全部掩护区：去掉掩护");
		const calls = actor.calls;
		await ev("tokenEnter", tok, soft, other);
		ok(actor.calls === calls && !actor.statuses.size, "其他客户端收到的事件不处理（避免重复更新）");
		tok.regions.add(off);
		await ev("tokenEnter", tok, soft);
		ok(actor.statuses.has("cover_soft") && !actor.statuses.has("cover_hard"), "停用的掩护区不计入");
		const before = actor.calls;
		await ev("tokenEnter", tok, soft);
		ok(actor.calls === before, "状态已正确时不重复切换");
		// 画好区域 / 启用行为：区域里已有的指示物
		const a2 = mkActor(), a3 = mkActor();
		const t2 = { actor: a2, regions: new Set() }, t3 = { actor: a3, regions: new Set() };
		hard.tokens = [t2, t3];
		await ev("behaviorActivated", null, hard);
		ok(a2.statuses.has("cover_hard") && a3.statuses.has("cover_hard"), "启用掩护区时，区域内已有的指示物获得掩护");
		t2.regions.add(hard); t3.regions.add(hard);
		await ev("behaviorDeactivated", null, hard);
		ok(!a2.statuses.size && !a3.statuses.size, "停用掩护区时去掉区域内指示物的掩护");
		ok(await ev("tokenEnter", { actor: null, regions: new Set() }, soft) === undefined, "没有角色的指示物不报错");

		// 危险地形事件与一键工程检定
		const chatCards = [];
		const prevCM = ctx.ChatMessage;
		ctx.ChatMessage = { getSpeaker: ({ actor: a }) => ({ alias: a?.name }), create: async d => { chatCards.push(d); return d; } };
		const dActor = { uuid: "Actor.M1", name: "珠穆朗玛", isOwner: true };
		const dTok = { name: "珠穆朗玛", actor: dActor };
		await Dangerous.events.tokenMoveIn.call({ damage: 5, damageType: "Kinetic" }, { name: "tokenMoveIn", data: { token: dTok }, user: me });
		ok(chatCards.length === 1 && /进入了危险地形/.test(chatCards[0].content) && /5 点动能伤害/.test(chatCards[0].content) && chatCards[0].content.includes('data-lancer-cn-eng-check="Actor.M1"'), "进入危险地形发送提醒卡与工程检定按钮");
		await Dangerous.events.tokenTurnEnd.call({ damage: 4, damageType: "Heat" }, { name: "tokenTurnEnd", data: { token: dTok }, user: me });
		ok(chatCards.length === 2 && /结束回合/.test(chatCards[1].content) && /4 点热度/.test(chatCards[1].content), "在危险地形结束回合可提示热度");
		await Dangerous.events.tokenMoveIn.call({ damage: 5, damageType: "Kinetic" }, { name: "tokenMoveIn", data: { token: dTok }, user: other });
		ok(chatCards.length === 2, "其他客户端收到危险地形事件不重复发卡");
		let engFlowArgs = null;
		ctx.fromUuid = async u => (u === "Actor.M1" ? dActor : null);
		ctx.game.lancer = { flows: new Map([["StatRollFlow", class { constructor(uuid, args) { this.state = { data: {} }; engFlowArgs = { uuid, args }; } async begin(d) { engFlowArgs.began = d; } }]]) };
		ctx.LancerCN.onDangerousCheckClick({
			target: { closest: sel => (sel === "[data-lancer-cn-eng-check]" ? { dataset: { lancerCnEngCheck: "Actor.M1" } } : null) },
			preventDefault() {}, stopPropagation() {}, stopImmediatePropagation() {},
		});
		await new Promise(r => setTimeout(r, 0));
		ok(engFlowArgs?.uuid === "Actor.M1" && engFlowArgs.began?.path === "system.eng", "点击工程检定按钮发起 StatRollFlow(system.eng)");
		ctx.ChatMessage = prevCM;
	}

	// ---- 六边形墙体：模拟场景与六角网格
	{
		ok(log.settings["lancer-cn.hexWallBlocksSight"]?.default === false && log.settings["lancer-cn.hexWallBlocksSight"].scope === "world", "应注册世界设置「六边形墙体阻挡视线」，默认关闭");
		Object.assign(ctx.CONST, { WALL_SENSE_TYPES: { NONE: 0, NORMAL: 20 }, WALL_MOVEMENT_TYPES: { NONE: 0, NORMAL: 20 }, DRAWING_FILL_TYPES: { SOLID: 1 } });
		// 尖顶六边形，中心 (100,100)，半径 50
		const hexAt = (cx, cy) => Array.from({ length: 6 }, (_, i) => ({ x: cx + 50 * Math.cos(Math.PI / 3 * i - Math.PI / 2), y: cy + 50 * Math.sin(Math.PI / 3 * i - Math.PI / 2) }));
		const { walls, drawing } = ctx.LancerCN.hexWallData(hexAt(100, 100), "0,0");
		ok(walls.length === 6 && walls.every(w => w.move === 20 && w.sight === 0 && w.light === 0 && w.c.length === 4), "一格墙体 = 6 段只阻挡移动的墙");
		ok(walls.every((w, i) => w.c[2] === walls[(i + 1) % 6].c[0] && w.c[3] === walls[(i + 1) % 6].c[1]), "6 段墙首尾相连，围住整个格子");
		ok(walls.every(w => w.flags["lancer-cn"].hexWall === "0,0") && drawing.flags["lancer-cn"].hexWall === "0,0", "墙与图形都带格子标记，便于移除");
		ok(drawing.shape.type === "p" && drawing.shape.points.length === 12 && drawing.fillType === 1 && drawing.fillAlpha > 0.5 && drawing.locked, "图形是锁定的实心六边形");
		ok(drawing.shape.points.every((v, i) => v >= 0 && v <= (i % 2 ? drawing.shape.height : drawing.shape.width)), "图形顶点坐标相对左上角");
		ok(ctx.LancerCN.hexWallData(hexAt(0, 0), "k", { blockSight: true }).walls.every(w => w.sight === 20 && w.light === 20), "开启设置后同时阻挡视线与光照");
		// 放置 / 移除
		const mkDoc = (data, id) => ({ ...data, id, getFlag: (m, k) => data.flags?.[m]?.[k] });
		const scene = { walls: [], drawings: [], n: 0 };
		scene.createEmbeddedDocuments = async (type, list) => { const arr = type === "Wall" ? scene.walls : scene.drawings; for (const d of list) arr.push(mkDoc(d, `${type}${scene.n++}`)); };
		scene.deleteEmbeddedDocuments = async (type, ids) => { const k = type === "Wall" ? "walls" : "drawings"; scene[k] = scene[k].filter(d => !ids.includes(d.id)); };
		const grid = { getOffset: p => ({ i: Math.round(p.y / 100), j: Math.round(p.x / 100) }), getVertices: o => hexAt(o.j * 100, o.i * 100) };
		log.settingValues["lancer-cn.hexWallBlocksSight"] = false;
		ok(await ctx.LancerCN.setHexWall(scene, grid, { x: 100, y: 100 }, "add") === "add" && scene.walls.length === 6 && scene.drawings.length === 1, "点击空格子：放置墙体与图形");
		ok(await ctx.LancerCN.setHexWall(scene, grid, { x: 110, y: 95 }, "add") === null && scene.walls.length === 6, "同一格不重复放置");
		await ctx.LancerCN.setHexWall(scene, grid, { x: 200, y: 100 }, "add");
		ok(scene.walls.length === 12 && scene.drawings.length === 2, "相邻格子各自放置");
		ok(await ctx.LancerCN.setHexWall(scene, grid, { x: 100, y: 100 }, "remove") === "remove" && scene.walls.length === 6 && scene.drawings.length === 1 && scene.walls.every(w => w.flags["lancer-cn"].hexWall === "1,2"), "移除只删这一格，相邻格子的墙保留");
		ok(await ctx.LancerCN.setHexWall(scene, grid, { x: 900, y: 900 }, "remove") === null, "空格子移除时什么都不做");
		// 工具按钮：只给 GM，放在「墙壁」工具栏
		const gmControls = { walls: { tools: { select: {}, walls: {} } }, tokens: { tools: {} } };
		ctx.game.user.isGM = true;
		hooks.getSceneControlButtons(gmControls);
		const tool = gmControls.walls.tools.lancerHexWall;
		ok(tool && tool.name === "lancerHexWall" && /六边形墙体/.test(tool.title) && tool.icon && !tool.toggle && !tool.button, "GM 的「墙壁」工具栏应有「六边形墙体」工具");
		const playerControls = { walls: { tools: {} } };
		ctx.game.user.isGM = false;
		hooks.getSceneControlButtons(playerControls);
		ok(!playerControls.walls.tools.lancerHexWall, "玩家没有这个工具");
		ctx.game.user.isGM = true;

		// 涂画的指针处理：在 window 捕获阶段拦截，墙壁图层收不到按下 / 拖动 / 松开（否则会拉出一道直线墙）
		for (const t of ["pointerdown", "pointermove", "pointerup", "pointercancel"]) {
			const l = (ctx.windowListeners[t] || [])[0];
			ok(l && l.opts?.capture === true, `${t} 应在 window 上以捕获阶段监听`);
		}
		const view = { id: "board" };
		ctx.canvas = { scene, grid, app: { canvas: view }, canvasCoordinatesFromClient: p => ({ x: p.x, y: p.y }) };
		ctx.ui = { ...(ctx.ui || {}), controls: { control: { name: "walls" }, tool: { name: "lancerHexWall" } } };
		const fire = (type, x, y, extra = {}) => {
			const ev = { type, clientX: x, clientY: y, button: 0, buttons: type === "pointerup" ? 0 : 1, target: view, stopped: false, prevented: false,
				stopImmediatePropagation() { this.stopped = true; }, preventDefault() { this.prevented = true; }, ...extra };
			for (const { fn } of ctx.windowListeners[type]) fn(ev);
			return ev;
		};
		const settle = () => new Promise(r => setTimeout(r, 0));
		scene.walls = []; scene.drawings = [];
		const down = fire("pointerdown", 100, 100);
		const move = fire("pointermove", 200, 100);
		const up = fire("pointerup", 200, 100);
		await settle(); await settle();
		ok(down.stopped && down.prevented && move.stopped && up.stopped, "涂画中的按下、拖动、松开都被拦下，墙壁图层不会开始画直线墙");
		ok(scene.walls.length === 12 && scene.drawings.length === 2, "按住拖动：经过的两格各放一整格墙体，没有多出的直线墙");
		ok(!fire("pointermove", 300, 100, { buttons: 0 }).stopped, "松开后的移动不再拦截");
		ok(!fire("pointerdown", 300, 100, { target: { id: "sidebar" } }).stopped, "按在界面上（不是画布）时不拦截");
		ok(!fire("pointerdown", 300, 100, { button: 2 }).stopped, "右键（平移视图）不拦截");
		// 只剩图形的格子（墙被别的方式删掉）：点它就移除图形，而不是当作空格子
		scene.walls = scene.walls.filter(w => w.flags["lancer-cn"].hexWall !== "1,1");
		ok(scene.drawings.some(d => d.flags["lancer-cn"].hexWall === "1,1"), "准备：1,1 只剩图形");
		fire("pointerdown", 100, 100); fire("pointerup", 100, 100);
		await settle(); await settle();
		ok(!scene.drawings.some(d => d.flags["lancer-cn"].hexWall === "1,1"), "点只剩图形的格子：图形被移除");
		// 拖动移除：从有墙体的格子按下，经过的格子都移除墙和图形
		fire("pointerdown", 100, 100); fire("pointerup", 100, 100); await settle(); await settle();
		ok(scene.walls.length === 12 && scene.drawings.length === 2, "准备：两格墙体");
		fire("pointerdown", 100, 100); fire("pointermove", 200, 100); fire("pointerup", 200, 100);
		await settle(); await settle();
		ok(scene.walls.length === 0 && scene.drawings.length === 0, "从墙体按下拖动：经过的格子墙和图形都删掉");
		// 用 Foundry 自己的墙壁工具删掉一格的墙：最后一段删掉时顺带删图形
		await ctx.LancerCN.setHexWall(scene, grid, { x: 100, y: 100 }, "add");
		const removed = scene.walls.splice(0, 6);
		ok(typeof hooks.deleteWall === "function", "应注册 deleteWall 钩子");
		for (const w of removed) hooks.deleteWall({ ...w, parent: scene }, {}, "u1");
		await settle();
		ok(scene.drawings.length === 0, "墙被别的方式删光时，图形一起删掉，不留色块");
		await ctx.LancerCN.setHexWall(scene, grid, { x: 100, y: 100 }, "add");
		hooks.deleteWall({ ...scene.walls[0], parent: scene }, {}, "u1");
		await settle();
		ok(scene.drawings.length === 1, "还剩其他墙段时不删图形");
		hooks.deleteWall({ ...scene.walls[0], parent: scene }, {}, "other");
		ok(scene.drawings.length === 1, "别的用户删的墙由那位用户处理");
		scene.walls = []; scene.drawings = [];
		ctx.ui.controls = { control: { name: "tokens" }, tool: { name: "select" } };
		ok(!fire("pointerdown", 100, 100).stopped, "没选涂画工具时不拦截");

		// 掩护格：点击格子加入本场景的软性 / 硬性掩护区
		ctx.CONST.REGION_VISIBILITY = { LAYER: 0, GAMEMASTER: 1, ALWAYS: 2 };
		scene.regions = [];
		scene.createEmbeddedDocuments = async (type, list) => {
			if (type !== "Region") return;
			for (const d of list) {
				const r = { ...d, id: `Region${scene.n++}`, getFlag: (m, k) => d.flags?.[m]?.[k] };
				r.update = async u => { Object.assign(r, u); r.updates = (r.updates || 0) + 1; };
				scene.regions.push(r);
			}
		};
		scene.deleteEmbeddedDocuments = async (type, ids) => { if (type === "Region") scene.regions = scene.regions.filter(r => !ids.includes(r.id)); };
		const { setCoverCell, coverCellHas } = ctx.LancerCN;
		ok(await setCoverCell(scene, grid, { x: 100, y: 100 }, "soft", "add") === "add" && scene.regions.length === 1, "第一个软性掩护格：建立软性掩护区");
		const softRegion = scene.regions[0];
		ok(softRegion.visibility === 2 && softRegion.behaviors?.[0]?.type === "lancer-cn.cover" && softRegion.behaviors[0].system.cover === "soft", "掩护区所有人可见，并带「LANCER 掩护区」行为（软性）");
		ok(softRegion.shapes[0].type === "polygon" && softRegion.shapes[0].points.length === 12, "掩护格是整格六边形");
		await setCoverCell(scene, grid, { x: 200, y: 100 }, "soft", "add");
		ok(scene.regions.length === 1 && softRegion.shapes.length === 2, "后续的软性掩护格加进同一个区域");
		ok(await setCoverCell(scene, grid, { x: 205, y: 98 }, "soft", "add") === null && softRegion.shapes.length === 2, "同一格不重复加入");
		ok(coverCellHas(scene, grid, { x: 100, y: 100 }, "soft") && !coverCellHas(scene, grid, { x: 100, y: 100 }, "hard"), "能判断格子是否已在软性 / 硬性掩护区");
		await setCoverCell(scene, grid, { x: 100, y: 100 }, "hard", "add");
		ok(scene.regions.length === 2 && scene.regions[1].behaviors[0].system.cover === "hard" && scene.regions[1].color !== softRegion.color, "硬性掩护格是另一个区域，颜色不同");
		ok(await setCoverCell(scene, grid, { x: 100, y: 100 }, "soft", "remove") === "remove" && softRegion.shapes.length === 1, "移除一个软性掩护格，只删这一格");
		await setCoverCell(scene, grid, { x: 200, y: 100 }, "soft", "remove");
		ok(scene.regions.length === 1 && scene.regions[0].behaviors[0].system.cover === "hard", "软性掩护格全部移除后删除该区域，硬性区域保留");
		// 困难地形格与危险地形格 + 顶点顺序不同的同格多边形识别
		const { setTerrainCell, terrainCellHas } = ctx.LancerCN;
		ok(await setTerrainCell(scene, grid, { x: 100, y: 100 }, "difficult", "add") === "add", "点击格子加入困难地形区");
		const diffReg = scene.regions.find(r => r.getFlag("lancer-cn", "terrainCells") === "difficult");
		ok(diffReg && diffReg.behaviors[0].type === "modifyMovementCost" && diffReg.behaviors[0].system.difficulties.walk === 2, "困难地形格使用 modifyMovementCost（walk: 2）");
		ok(await setTerrainCell(scene, grid, { x: 200, y: 100 }, "dangerous", "add") === "add", "点击格子加入危险地形区");
		const dangReg = scene.regions.find(r => r.getFlag("lancer-cn", "terrainCells") === "dangerous");
		ok(dangReg && dangReg.behaviors[0].type === "lancer-cn.dangerous" && dangReg.behaviors[0].system.damage === 5, "危险地形格使用 lancer-cn.dangerous");
		// 把顶点循环移位（模拟车卡器静态场景 JSON 不同的起始顶点顺序）：仍应识别为同一格并能移除
		const p0 = diffReg.shapes[0].points;
		diffReg.shapes[0].points = [...p0.slice(4), ...p0.slice(0, 4)];
		ok(terrainCellHas(scene, grid, { x: 100, y: 100 }, "difficult"), "起始顶点顺序不同的同一六角格也能识别");
		ok(await setTerrainCell(scene, grid, { x: 100, y: 100 }, "difficult", "remove") === "remove" && !scene.regions.some(r => r.getFlag("lancer-cn", "terrainCells") === "difficult"), "可正常移除静态导入的困难地形格");

		const regionControls = { walls: { tools: {} }, regions: { tools: { select: {} } } };
		hooks.getSceneControlButtons(regionControls);
		ok(/软性掩护格/.test(regionControls.regions.tools.lancerCoverSoft?.title) && /硬性掩护格/.test(regionControls.regions.tools.lancerCoverHard?.title), "GM 的「区域」工具栏应有软性 / 硬性掩护格工具");
		ok(/困难地形格/.test(regionControls.regions.tools.lancerTerrainDifficult?.title) && /危险地形格/.test(regionControls.regions.tools.lancerTerrainDangerous?.title), "GM 的「区域」工具栏应有困难 / 危险地形格工具");
		ok(regionControls.walls.tools.lancerHexWall && !regionControls.walls.tools.lancerCoverSoft && !regionControls.walls.tools.lancerTerrainDifficult, "墙体工具在墙壁栏，掩护与地形工具在区域栏");
	}

	// ---- 导入车卡器战斗地图（parseBattleMap / importBattleMap / clearUnitMarkers / addMapImportButton）
	{
		const L = ctx.LancerCN;
		ctx.CONST.GRID_TYPES = { GRIDLESS: 0, SQUARE: 1, HEXODDR: 2, HEXEVENR: 3, HEXODDQ: 4, HEXEVENQ: 5 };
		const rawMap = {
			v: 1, minQ: 0, minR: 0, w: 6, h: 5, round: 2,
			cells: {
				"1,1": { terrain: "障碍物", color: "#202a38" },
				"2,1": { terrain: "软性掩护", color: "#3b82c4" },
				"2,2": { terrain: "硬性掩护", color: "#c4703b" },
				"3,1": { terrain: "困难地形", color: "#7d8c38" },
				"3,2": { terrain: "危险地形", color: "#c93b3b", text: "电弧池" },
				"4,1": { terrain: "自定义", color: "#44aa88" },
				"9,9": { terrain: "障碍物", color: "#202a38" }, // 范围外
			},
			units: [
				{ id: "u1", name: "黑胡子", kind: "玩家", color: "#529be8", size: "1", q: 0, r: 1, hp: 12, max: 12, armor: 1, states: [] },
				{ id: "u2", name: "巨像", kind: "敌方", color: "#d95b68", size: "2", q: 4, r: 2, hp: 20, max: 20, armor: 2, states: [] },
			],
			lines: [{ a: { q: 0, r: 0 }, b: { q: 3, r: 3 }, color: "#ffd166" }],
		};
		// 同时校验车卡器 BattleMap.toFoundry 产出的场景 JSON 也能被 parseBattleMap 读取
		const bmCtx = vm.createContext({
			console, setTimeout, clearTimeout, Blob, URL,
			localStorage: { getItem: () => null, setItem() {} },
			document: { body: { append() {} }, addEventListener() {}, getElementById: () => ({ value: "10" }), querySelectorAll: () => [], createElement: () => ({ addEventListener() {}, click() {} }) },
			window: { addEventListener() {} }, confirm: () => true,
		});
		vm.runInContext("var E = s => String(s ?? ''), P = () => ({ mechs: [{}], activeMech: 0 }), mechStats = () => ({ hp: 10, armor: 0, size: 1 });", bmCtx);
		const BattleMap = vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/js/battlemap.js"), "utf8") + "\nBattleMap;", bmCtx);
		const exportedSceneJson = JSON.stringify(BattleMap.toFoundry(rawMap, { name: "车卡器直出场景" }));

		const p1 = L.parseBattleMap(JSON.stringify(rawMap));
		const p2 = L.parseBattleMap(exportedSceneJson);
		ok(p1.map.w === 6 && p1.map.round === 2 && /第 2 轮/.test(p1.name), "parseBattleMap 可解析车卡器原始地图备份 JSON");
		ok(p2.name === "车卡器直出场景" && p2.map.w === 6 && !p2.map.cells["9,9"], "parseBattleMap 可解析车卡器「导出到 Foundry」生成的场景 JSON");
		let badThrew = false;
		try { L.parseBattleMap('{"hello":1}'); } catch { badThrew = true; }
		ok(badThrew, "无效 JSON 结构应报错拒绝");

		const mkSceneObj = init => {
			const s = {
				...init, walls: [], drawings: [], regions: [], n: 1, viewed: false,
				grid: L.makeHexGrid(init.grid?.type ?? 4, init.grid?.size ?? 100),
				getFlag(m, k) { return this.flags?.[m]?.[k]; },
				async setFlag(m, k, v) { this.flags ??= {}; this.flags[m] ??= {}; this.flags[m][k] = v; },
				async update(u) {
					if ("grid.type" in u) { this.grid = L.makeHexGrid(u["grid.type"], this.grid?.size || 100); }
					Object.assign(this, u);
				},
				async view() { this.viewed = true; },
				async createEmbeddedDocuments(type, list) {
					const key = type === "Wall" ? "walls" : type === "Drawing" ? "drawings" : "regions";
					for (const d of list) {
						const doc = { ...d, id: `${type}_${this.n++}`, getFlag: (m, fk) => d.flags?.[m]?.[fk] };
						if (type === "Region") doc.update = async u => { Object.assign(doc, u); };
						this[key].push(doc);
					}
				},
				async deleteEmbeddedDocuments(type, ids) {
					const key = type === "Wall" ? "walls" : type === "Drawing" ? "drawings" : "regions";
					this[key] = this[key].filter(d => !ids.includes(d.id));
				},
			};
			return s;
		};
		const createdScenes = [];
		ctx.CONFIG.Scene = { documentClass: { create: async data => { const s = mkSceneObj(data); createdScenes.push(s); return s; } } };

		ctx.game.user.isGM = false;
		ok(await L.importBattleMap(rawMap) === null && log.notes.at(-1)?.[0] === "warn", "非 GM 不能导入车卡器地图");
		ctx.game.user.isGM = true;

		// 1. 新建独立场景
		const rNew = await L.importBattleMap(exportedSceneJson, { mode: "new" });
		const sc = rNew?.scene;
		ok(sc && sc.name === "车卡器直出场景" && sc.viewed && sc.grid.type === 4 && sc.padding === 0 && sc.tokenVision === false, "新建场景模式：按文件名称建立平顶六角格场景并切换视图");
		ok(sc.walls.length === 6 && sc.regions.length === 4, "新建场景包含 6 段障碍物墙体与 4 类地形/掩护区域");
		// 涂画工具与导入的场景无缝衔接：Foundry v13 HexagonalGrid 中 i=行(r)、j=列(q)，故 (q=3,r=1) 对应 { i: 1, j: 3 }
		const pt31 = sc.grid.getCenterPoint({ i: 1, j: 3 });
		ok(L.terrainCellHas(sc, sc.grid, pt31, "difficult") && !L.terrainCellHas(sc, sc.grid, pt31, "dangerous"), "导入后的区域可直接用涂画工具继续编辑（{ i: 行, j: 列 } 与 BattleMap.toFoundry 完全对齐）");
		// 部署标记清除：只删单位标记（1 个 S1 + 3 格 S2 占地 + 1 个 S2 圆标 = 5 个），保留墙体图形、涂色格、标注和画线
		const drawBefore = sc.drawings.length;
		const cleared = await L.clearUnitMarkers(sc);
		ok(cleared === 5 && sc.drawings.length === drawBefore - 5 && !sc.drawings.some(d => d.getFlag("lancer-cn", "unitMarker")) && sc.drawings.some(d => d.getFlag("lancer-cn", "cellText")), "clearUnitMarkers 只清除单位部署标记，保留地形色块、文字标注与画线");

		// 2. 铺到当前场景（含底图保留、手动区域合并、奇数列 minQ=-3 奇偶对齐与重复导入替换）
		const bgScene = mkSceneObj({ name: "带底图的战场", grid: { type: 1, size: 120 }, flags: {} });
		// GM 手工放一个非导入图形与一个已有软性掩护格
		await bgScene.createEmbeddedDocuments("Drawing", [{ x: 10, y: 10, shape: { type: "r", width: 20, height: 20 }, flags: {} }]);
		const hex120 = L.makeHexGrid(5, 120);
		await L.setCoverCell({ ...bgScene, grid: hex120 }, hex120, hex120.getCenterPoint({ i: 5, j: 4 }), "soft", "add");
		const oddMap = { ...rawMap, minQ: -3 }; // 奇数列起始
		await L.importBattleMap(oddMap, { mode: "current", scene: bgScene, setHexGrid: true, includeUnits: true });
		ok(bgScene.grid.type === 5, "铺到方格场景且勾选自动切换时，网格按 minQ=-3 切为偶数列下移平顶六角格（type=5）");
		const softReg = bgScene.regions.find(r => r.getFlag("lancer-cn", "coverCells") === "soft");
		ok(softReg && softReg.shapes.length === 2, "已有手动软性掩护区时，把导入的掩护格合并进同一区域而不丢失原格子");
		// 再铺到奇数列下移（HEXODDQ=4）的场景且不切换网格：origin.j（列偏移）应自动偏移 +1 以保持相邻列上下错位一致
		const fixedHexScene = mkSceneObj({ name: "固定 HEXODDQ 底图", grid: { type: 4, size: 100 }, flags: {} });
		await L.importBattleMap(oddMap, { mode: "current", scene: fixedHexScene, setHexGrid: false });
		// oddMap 中障碍物在 q=1,r=1，minQ=-3 → q-minQ=4；因 HEXODDQ 在 j=0 时不移、而 minQ=-3 在车卡器中下移，origin.j 应偏移为 1，故障碍物落在 i=1(行), j=5(列)
		ok(fixedHexScene.walls.length === 6 && fixedHexScene.walls[0].getFlag("lancer-cn", "hexWall") === "1,5", "在 HEXODDQ 场景铺奇数列地图时自动偏移 1 列对齐六角格上下错位：" + fixedHexScene.walls[0]?.getFlag("lancer-cn", "hexWall"));
		// 重复导入并开启 replaceImported：旧导入内容被替换，不会翻倍，GM 手工图形保留
		await L.importBattleMap({ ...oddMap, cells: { "1,1": { terrain: "障碍物", color: "#202a38" } }, units: [], lines: [] }, { mode: "current", scene: bgScene, setHexGrid: false, replaceImported: true });
		ok(bgScene.walls.length === 6 && bgScene.drawings.filter(d => !d.getFlag("lancer-cn", "mapImport")).length === 1 && !bgScene.drawings.some(d => d.getFlag("lancer-cn", "unitMarker")), "重复导入替换旧导入内容，不重复叠加墙体且保留 GM 手工图形");

		// 3. 场景侧栏按钮（renderSceneDirectory）
		const headerActions = {
			kids: [],
			ownerDocument: { createElement: tag => ({ tag, style: {}, dataset: {}, listeners: {}, addEventListener(t, fn) { this.listeners[t] = fn; } }) },
			querySelector(sel) { return sel === ".lancer-cn-import-map" ? this.kids.find(k => k.className === "lancer-cn-import-map") : null; },
			append(el) { this.kids.push(el); },
		};
		const dirHtml = { querySelector: sel => (sel === ".header-actions" ? headerActions : null) };
		hooks.renderSceneDirectory({}, dirHtml);
		hooks.renderSceneDirectory({}, dirHtml);
		ok(headerActions.kids.length === 1 && /导入车卡器地图/.test(headerActions.kids[0].innerHTML), "GM 的场景目录顶部应插入一个「导入车卡器地图」按钮且不重复插入");
		const playerHeader = { ...headerActions, kids: [] };
		ctx.game.user.isGM = false;
		hooks.renderSceneDirectory({}, { querySelector: sel => (sel === ".header-actions" ? playerHeader : null) });
		ok(playerHeader.kids.length === 0, "非 GM 不显示场景目录导入按钮");
		ctx.game.user.isGM = true;
	}

	// ---- 攻击时选目标
	{
		const L = ctx.LancerCN;
		const view = { id: "board" };
		for (const k of ["targetPicker", "targetClearStale", "targetAutoPick"]) {
			const s = log.settings[`lancer-cn.${k}`];
			ok(s && s.scope === "client" && s.default === true && /[一-鿿]/.test(s.name), `应注册客户端设置 ${k}（默认开启）`);
		}
		for (const n of ["BasicAttackFlow", "WeaponAttackFlow", "TechAttackFlow", "DamageRollFlow"])
			ok(typeof hooks[`lancer.preFlow.${n}`] === "function" && typeof hooks[`lancer.postFlow.${n}`] === "function", `应监听 ${n} 的开始与结束`);
		ok((ctx.windowListeners.pointerdown || []).length >= 2 && ctx.windowListeners.pointerdown.every(l => l.opts?.capture), "点地图锁定也在 window 捕获阶段");

		// 场景：方格，每格 100；指示物所占格子 → 中心点
		const cells = (i, j, n = 1) => { const r = []; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) r.push({ i: i + a, j: j + b }); return r; };
		ctx.CONST.TOKEN_DISPOSITIONS = { SECRET: -2, HOSTILE: -1, NEUTRAL: 0, FRIENDLY: 1 };
		const targets = new Set();
		ctx.game.user.targets = targets;
		ctx.game.user.isGM = false;
		const mkTok = (id, disp, i, j, n = 1, extra = {}) => {
			const t = {
				id, name: id, actor: { img: id + ".png" }, visible: true, center: { x: j * 100 + 50, y: i * 100 + 50 },
				document: { name: id, disposition: disp, hidden: false, texture: { src: id + ".webp" }, getOccupiedGridSpaceOffsets: () => cells(i, j, n) },
				bounds: { contains: (x, y) => x >= j * 100 && x < (j + n) * 100 && y >= i * 100 && y < (i + n) * 100 },
				setTarget(on) { on ? targets.add(t) : targets.delete(t); },
				...extra,
			};
			return t;
		};
		const me = mkTok("我", 1, 0, 0);
		const near = mkTok("近敌", -1, 0, 3);
		const far = mkTok("远敌", -1, 0, 12);
		const big = mkTok("大型敌", -1, 5, 0, 2); // 占 5..6 行
		const ally = mkTok("友军", 1, 1, 1);
		const hiddenFoe = mkTok("隐藏敌", -1, 0, 2, 1, { visible: false });
		const placeables = [me, near, far, big, ally, hiddenFoe];
		ctx.canvas = {
			scene: {}, app: { canvas: view },
			grid: {
				isGridless: false, distance: 1,
				getCenterPoint: o => ({ x: o.j * 100, y: o.i * 100 }), getOffset: p => ({ i: Math.floor(p.y / 100), j: Math.floor(p.x / 100) }),
				measurePath: ([p, q]) => ({ spaces: Math.max(Math.abs(p.x - q.x), Math.abs(p.y - q.y)) / 100 }),
			},
			tokens: { placeables, controlled: [me], get: id => placeables.find(t => t.id === id) },
			canvasCoordinatesFromClient: p => ({ x: p.x, y: p.y }),
		};
		const actor = { system: { sensor_range: 8 } };
		me.actor = actor;
		ok(L.tokenDistance(me, near) === 3 && L.tokenDistance(me, big) === 5, "距离按双方所占格子最近的一格算（大型单位按最近的格子）");
		class WeaponAttackFlow { constructor(range) { this.state = { actor, item: { name: "重型突击步枪", currentProfile: () => ({ range }) }, data: {} }; } }
		class TechAttackFlow { constructor() { this.state = { actor, item: null, data: { title: "科技攻击" } }; } }
		class DamageRollFlow { constructor(hits) { this.state = { actor, item: { name: "链斧" }, data: { hit_results: hits } }; } }
		const r = L.attackReach(new WeaponAttackFlow([{ type: "Range", val: 10 }, { type: "Blast", val: 1 }]));
		ok(r.reach === 10 && r.label === "射程 10 / 溅射 1", "武器射程取射程 / 威胁等的最大值，溅射不算可达距离");
		ok(L.attackReach(new WeaponAttackFlow([{ type: "Threat", val: 1 }])).reach === 1, "近战按威胁");
		ok(L.attackReach(new TechAttackFlow()).reach === 8 && L.attackReach(new TechAttackFlow()).label === "感应 8", "科技攻击按感应");
		const rows = L.targetCandidates({ token: me, reach: 10, lastIds: [] });
		ok(rows.map(x => x.name).join(",") === "近敌,大型敌,远敌,友军", "候选：敌方在前按距离排序，友方在后；看不见的指示物不列出");
		ok(rows.find(x => x.name === "近敌").inRange === true && rows.find(x => x.name === "远敌").inRange === false, "标出是否在射程内");
		const html = L.targetPanelHTML({ title: "攻击：重型突击步枪", rangeLabel: "射程 10" }, rows);
		ok(/敌方/.test(html) && /友方/.test(html) && /射程外/.test(html) && /3 格/.test(html) && /已选 0 个/.test(html), "面板分组、距离、射程与已选数量");
		ok(L.targetPanelHTML({ title: "<b>x</b>" }, []).includes("&lt;b&gt;"), "面板文字已转义");

		// 开始攻击：射程内恰好一个敌人时自动选中
		const f1 = new WeaponAttackFlow([{ type: "Range", val: 4 }]);
		hooks["lancer.preFlow.WeaponAttackFlow"](f1);
		ok(L.targetSession()?.flow === f1, "开始攻击时打开目标面板");
		ok(targets.size === 1 && targets.has(near), "射程内只有一个敌人：自动选中");
		// 点地图：面板开着时点指示物 = 锁定 / 取消锁定
		const click = (x, y, extra = {}) => { const ev = { type: "pointerdown", button: 0, clientX: x, clientY: y, target: view, stopped: false, stopImmediatePropagation() { this.stopped = true; }, preventDefault() {}, ...extra }; L.onTargetPointer(ev); return ev; };
		const c1 = click(1250, 50);
		ok(c1.stopped && targets.has(far), "点地图上的指示物：锁定，图层收不到这次点击");
		ok(click(1250, 50).stopped && !targets.has(far), "再点一次：取消锁定");
		ok(!click(50, 50).stopped && !targets.has(me), "点自己的指示物：照常选中，不锁定");
		ok(!click(950, 950).stopped, "点空地：照常处理");
		ok(!click(1250, 50, { shiftKey: true }).stopped, "按住修饰键时不接管");
		hooks["lancer.postFlow.WeaponAttackFlow"](f1, true);
		ok(L.targetSession() === null, "攻击结束后关闭面板");
		ok(!click(350, 50).stopped, "面板关闭后点地图照常处理");
		// 下一次攻击：目标还是上次那几个 → 清掉；射程内有两个敌人 → 不自动选
		const f2 = new WeaponAttackFlow([{ type: "Range", val: 10 }]);
		hooks["lancer.preFlow.WeaponAttackFlow"](f2);
		ok(targets.size === 0, "锁定的仍是上一次攻击的目标：开始新攻击时清除；射程内有多个敌人时不自动选");
		ok(L.targetCandidates(L.targetSession()).find(x => x.name === "近敌").last, "上一次攻击的目标标为「上次」");
		hooks["lancer.postFlow.WeaponAttackFlow"](f2, false);
		// 玩家改过目标后不清
		targets.add(far);
		const f3 = new WeaponAttackFlow([{ type: "Range", val: 10 }]);
		hooks["lancer.preFlow.WeaponAttackFlow"](f3);
		ok(targets.size === 1 && targets.has(far), "目标在上次攻击后改过：不清除");
		hooks["lancer.postFlow.WeaponAttackFlow"](f3, true);
		// 从攻击卡掷伤害：已有命中结果，不弹面板；单独掷伤害时弹
		hooks["lancer.preFlow.DamageRollFlow"](new DamageRollFlow([{ target: near }]));
		ok(L.targetSession() === null, "从攻击卡掷伤害（已有命中结果）不弹面板");
		const fd = new DamageRollFlow([]);
		hooks["lancer.preFlow.DamageRollFlow"](fd);
		ok(L.targetSession()?.kind === "DamageRollFlow" && targets.has(far), "单独掷伤害时弹面板，不清除、不自动选");
		hooks["lancer.postFlow.DamageRollFlow"](fd, true);
		// 关闭设置
		log.settingValues["lancer-cn.targetPicker"] = false;
		hooks["lancer.preFlow.TechAttackFlow"](new TechAttackFlow());
		ok(L.targetSession() === null, "关闭设置后不弹面板");
		log.settingValues["lancer-cn.targetPicker"] = true;
		ctx.game.user.isGM = true;
	}

	// ---- 命中后一键施加状态
	{
		ok(manifest.socket === true, "清单应开启 socket（玩家请 GM 施加状态）");
		const { statusesIn, attackTexts, onRenderChatMessage } = ctx.LancerCN;
		const S = (t, strict) => statusesIn(t, { strict }).join();
		const cases = [
			["目标必须通过机体豁免，否则陷入受损状态，直到其下一回合结束。", false, "impaired"],
			["目标必须通过机体豁免否则伏卧。豁免失败的目标将离散直到他们下一回合结束。", false, "shredded,prone"],
			["该武器可以在受扰下使用。", true, ""],
			["旋转期间，这武器获得可靠3，但你陷入缓慢状态。", true, ""],
			["攻击处于伏卧、固定或晕眩状态的角色时，额外造成 1d6 伤害。", true, ""],
			["若目标被锁定，该武器获得击退2。", true, ""],
			["以一个快速动作，你可以锁定该武器。", true, ""],
			["自动扫描目标锁定，在成功识别时发射圆盘。", true, ""],
			["目标同时被锁定。", true, "lockon"],
			["任何未命中你的近战攻击，都会迫使攻击者进行机体豁免，否则伏卧。", true, ""],
			["可以消耗锁定，使该攻击 +1 准度。", false, ""],
			["The target must pass a HULL save or become Slowed.", false, "slow"],
		];
		for (const [t, strict, want] of cases) ok(S(t, strict) === want, `statusesIn(${JSON.stringify(t)}) 应为「${want}」，实际「${S(t, strict)}」`);
		const weapon = { system: { active_profile: { on_hit: "目标必须通过机体豁免否则缓慢。", effect: "你可以在受扰下使用该武器。" }, profiles: [] } };
		ok(attackTexts(weapon).map(t => `${t.strict}`).join() === "false,true", "命中效果整段看，效果说明按句筛选");
		// 渲染聊天卡并点击：自己的目标直接施加，别人的目标交给 GM
		const mkActorS = owner => { const a = { isOwner: owner, statuses: new Set() }; a.toggleStatusEffect = async (id, { active }) => { if (active) a.statuses.add(id); }; return a; };
		const own = mkActorS(true), npc = mkActorS(false), missed = mkActorS(true);
		const tokens = { "Scene.s.Token.a": { actor: own }, "Scene.s.Token.b": { actor: npc }, "Scene.s.Token.c": { actor: missed }, "Item.w": weapon };
		const emitted = [];
		const notes = [];
		Object.assign(ctx, {
			fromUuidSync: uuid => tokens[uuid] ?? null,
			HTMLElement: class {},
		});
		ctx.game = { ...ctx.game, user: { isGM: false }, users: { activeGM: { isSelf: false } }, socket: { emit: (ch, msg) => emitted.push([ch, msg]), on: (ch, fn) => { ctx.__socket = fn; } } };
		ctx.ui = { notifications: { info: s => notes.push(s), warn: s => notes.push("warn:" + s) } };
		// 简易 DOM
		let inserted = "", clickHandler = null;
		const row = { addEventListener: (t, fn) => { clickHandler = fn; } };
		const content = { insertAdjacentHTML: (pos, h) => { inserted = h; }, querySelector: sel => (sel === ".lancer-cn-status-row" ? row : null) };
		const root = { querySelector: sel => (sel === ".message-content" ? content : null) };
		const message = { isAuthor: true, getFlag: (s, k) => (s === "lancer" && k === "attackData" ? { attackerItemUuid: "Item.w", targets: [{ uuid: "Scene.s.Token.a", hit: true }, { uuid: "Scene.s.Token.b", crit: true }, { uuid: "Scene.s.Token.c", hit: false }] } : undefined) };
		onRenderChatMessage(message, [root]);
		ok(/data-lancer-cn-status="slow"/.test(inserted) && !/jammed/.test(inserted) && /命中效果/.test(inserted), "攻击卡应出现「缓慢」按钮，不出现「受扰」");
		await clickHandler({ target: { closest: () => ({ dataset: { lancerCnStatus: "slow" } }) } });
		ok(own.statuses.has("slow") && !missed.statuses.has("slow"), "点击后施加到命中的目标，未命中的不施加");
		ok(!npc.statuses.has("slow") && emitted.length === 1 && emitted[0][0] === "module.lancer-cn" && emitted[0][1].uuid === "Scene.s.Token.b" && emitted[0][1].status === "slow", "没有权限的目标通过 socket 请 GM 施加");
		ok(notes.some(s => /2 个目标/.test(s)), "提示施加了几个目标");
		// GM 端 socket
		hooks["once:ready"]?.();
		ok(typeof ctx.__socket === "function", "ready 时应监听模组 socket");
		ctx.game.users.activeGM.isSelf = true;
		npc.isOwner = true;
		await ctx.__socket({ action: "applyStatus", uuid: "Scene.s.Token.b", status: "slow" });
		ok(npc.statuses.has("slow"), "GM 收到请求后施加状态");
		await ctx.__socket({ action: "applyStatus", uuid: "Scene.s.Token.b", status: "burn" });
		ok(!npc.statuses.has("burn"), "只接受规定的状态");
		// 没有攻击数据、或文字里没有状态的卡不加按钮
		inserted = "";
		onRenderChatMessage({ isAuthor: true, getFlag: () => undefined }, [root]);
		ok(!inserted, "非攻击卡不加按钮");
		tokens["Item.w"] = { system: { active_profile: { on_hit: "造成 2 额外伤害。" }, profiles: [] } };
		onRenderChatMessage(message, [root]);
		ok(!inserted, "命中效果里没有状态时不加按钮");
		onRenderChatMessage({ ...message, isAuthor: false }, [root]);
		ok(!inserted, "不是攻击者也不是 GM 时不显示按钮");
	}

	// ---- 指示物名字与浮动文字（2026-11-11）
	{
		const L = ctx.LancerCN;
		const s = log.settings["lancer-cn.tokenNames"];
		ok(s && s.scope === "world" && s.config && s.default === "always" && s.choices?.keep && s.choices.hover && s.choices.always, "应注册世界设置「指示物显示名字」，默认始终显示");
		ok(log.settings["lancer-cn.floatingNumbersOn"]?.scope === "client" && log.settings["lancer-cn.floatingNumbersOn"].config === false, "浮动伤害数字的一次性开启标记是隐藏的客户端设置");
		ok(typeof hooks.preCreateToken === "function", "应监听 preCreateToken");
		ctx.CONST.TOKEN_DISPLAY_MODES = { NONE: 0, CONTROL: 10, OWNER_HOVER: 20, HOVER: 30, OWNER: 40, ALWAYS: 50 };
		const mkDoc = displayName => ({ displayName, updateSource(d) { Object.assign(this, d); } });
		let d = mkDoc(0);
		hooks.preCreateToken(d);
		ok(d.displayName === 50, "默认：新放上的指示物始终显示名字");
		log.settingValues["lancer-cn.tokenNames"] = "hover";
		d = mkDoc(0); hooks.preCreateToken(d);
		ok(d.displayName === 30, "选「悬停时」：显示模式为 HOVER");
		log.settingValues["lancer-cn.tokenNames"] = "keep";
		d = mkDoc(10); hooks.preCreateToken(d);
		ok(d.displayName === 10, "选「不改」：保留角色的指示物设置");

		// 已放好的指示物：只由在线的 GM 改，只改不一致的
		log.settingValues["lancer-cn.tokenNames"] = "always";
		const sceneUpdates = [];
		const mkScene = (id, list) => ({ id, tokens: list, updateEmbeddedDocuments: async (t, u) => {
			sceneUpdates.push([id, t, JSON.parse(JSON.stringify(u))]);
			for (const x of u) Object.assign(list.find(tk => tk.id === x._id), { displayName: x.displayName });
		} });
		ctx.game.scenes = [mkScene("s1", [{ id: "a", displayName: 0 }, { id: "b", displayName: 50 }]), mkScene("s2", [{ id: "c", displayName: 30 }]), mkScene("s3", [])];
		ctx.game.users = { activeGM: { isSelf: false } };
		ok(await L.applyTokenNames() === 0 && !sceneUpdates.length, "不是负责的 GM 时不改已有指示物");
		ctx.game.users.activeGM.isSelf = true;
		const n = await L.applyTokenNames();
		ok(n === 2 && sceneUpdates.length === 2 && sceneUpdates.every(([, t]) => t === "Token") && JSON.stringify(sceneUpdates.map(([id, , u]) => [id, u])) === JSON.stringify([["s1", [{ _id: "a", displayName: 50 }]], ["s2", [{ _id: "c", displayName: 50 }]]]), "GM 把各场景里不一致的指示物改成始终显示");
		log.settingValues["lancer-cn.tokenNames"] = "keep";
		sceneUpdates.length = 0;
		ok(await L.applyTokenNames() === 0 && !sceneUpdates.length, "「不改」时不动已有指示物");
		ok(typeof s.onChange === "function", "改设置时同步已有指示物");

		// 第一次载入：打开 LANCER 的浮动伤害数字（只一次），GM 同步已有指示物（只一次）
		log.settingValues["lancer-cn.tokenNames"] = "always";
		ctx.game.scenes[0].tokens[0].displayName = 0;
		sceneUpdates.length = 0;
		const sets = [];
		ctx.game.settings.set = async (m, k, v) => { sets.push(`${m}.${k}=${v}`); log.settingValues[`${m}.${k}`] = v; };
		await L.setupNamesAndNumbers();
		ok(sets.includes("lancer.floatingNumbers=true") && sets.includes("lancer-cn.floatingNumbersOn=true"), "第一次载入时打开 LANCER 的浮动伤害数字");
		ok(sets.includes("lancer-cn.tokenNamesApplied=true") && sceneUpdates.length === 1, "第一次启用时 GM 同步已有指示物");
		log.settingValues["lancer.floatingNumbers"] = false; // 玩家之后自己关掉
		sets.length = 0; sceneUpdates.length = 0;
		await L.setupNamesAndNumbers();
		ok(!sets.length && !sceneUpdates.length, "之后不再改玩家的设置，也不再批量改指示物");

		// 浮动文字：状态改成醒目的样式，数值照旧翻译
		const shown = [];
		class InterfaceCanvasGroup { createScrollingText(o, c, opt) { shown.push([c, opt]); } }
		ctx.foundry.canvas = { groups: { InterfaceCanvasGroup } };
		L.patchScrollingText();
		L.patchScrollingText();
		const ig = new InterfaceCanvasGroup();
		ig.createScrollingText({}, "+(缓慢)", { fontSize: 28, direction: 1 });
		ig.createScrollingText({}, "-(掩护 - 软性)", { fontSize: 28 });
		ig.createScrollingText({}, "+2 Heat", { fontSize: 28 });
		ok(shown.length === 3, "重复包装不会重复显示");
		ok(shown[0][0] === "+ 缓慢" && shown[0][1].fontSize === 32 && shown[0][1].fill === 0xffd34d && shown[0][1].direction === 1, "获得状态：「+ 缓慢」，加大、黄色，保留原来的方向");
		ok(shown[1][0] === "- 掩护 - 软性" && shown[1][1].fill === 0xb4b4b4, "去掉状态：「- 掩护 - 软性」，灰色");
		ok(shown[2][0] === "+2 热度" && shown[2][1].fontSize === 28, "数值变化照旧翻译，不改样式");
	}

	// ---- 基础动作、受限次数、文字里的骰子（2026-11-11）
	{
		const L = ctx.LancerCN;
		const B = L.BASIC_ACTIONS;
		const keysOf = t => Object.keys(B).filter(k => B[k].actors.includes(t)).join();
		ok(keysOf("mech") === "fragment,lockon,bolster,grapple,breakGrapple,ram,improvised,hide,search,overwatch,brace,standUp,disengage,prepare,shutDown,bootUp,selfDestruct,eject,mountDismount", "机甲的基础动作完整覆盖核心规则书动作表（含守望）");
		ok(keysOf("npc") === "breakGrapple,overwatch,standUp,disengage,prepare,npcInvade,npcLockon,npcGrapple,npcRam,npcHide,npcSearch,npcImprovised,npcStabilize", "NPC 的基础动作覆盖专属动作与通用挣脱/守望/起身/脱离/准备");
		ok(keysOf("pilot") === "standUp,disengage,prepare,mountDismount,pilotJockey,pilotPatch,pilotReload,pilotHide,pilotSearch", "驾驶员的基础动作覆盖步战骑乘/包扎/装填/躲藏/搜索及通用动作");
		ok(B.npcInvade.flow === "TechAttackFlow" && B.npcInvade.invade && B.npcInvade.statuses.join() === "impaired" && /以系统对抗电子防御/.test(B.npcInvade.effect), "NPC 入侵：只有受损，没有缓慢");
		ok(["npcGrapple", "npcRam", "npcImprovised"].every(k => B[k].effect.includes("+1/2/3 加值")) && B.npcRam.statuses.join() === "prone", "NPC 擒拿、冲撞、权宜攻击照录 +1/2/3 加值");
		ok([1, 2, 3, 9].map(t => B.npcImprovised.damage({ system: { tier: t } })[0].val).join() === "3,4,6,6", "NPC 权宜攻击按层级 3/4/6 伤害");
		ok(B.npcImprovised.kind === "完整动作" && B.npcStabilize.kind === "完整动作" && ["npcHide", "npcSearch", "npcGrapple", "npcRam"].every(k => B[k].kind === "快速动作"), "NPC 动作的快速 / 完整分类");
		ok(!/npcStabilize|npcHide/.test(L.basicActionsHTML("mech")) && /data-lancer-cn-basic="npcStabilize"/.test(L.basicActionsHTML("npc")) && !/data-lancer-cn-basic="fragment"/.test(L.basicActionsHTML("npc")), "机甲与 NPC 各显示自己的按钮");
		ok(B.fragment.flow === "TechAttackFlow" && B.fragment.invade && B.fragment.statuses.join() === "impaired,slow" && /受损/.test(B.fragment.effect) && /2 热度/.test(B.fragment.effect), "破碎讯号：入侵（科技攻击），命中受损且缓慢");
		ok(B.grapple.kind === "快速动作" && B.ram.kind === "快速动作" && B.improvised.kind === "完整动作", "擒拿、冲撞是快速动作，权宜攻击是完整动作");
		ok(B.ram.statuses.join() === "prone" && B.grapple.statuses.length === 0 && B.improvised.damage()[0].val === "1d6" && B.improvised.damage()[0].type === "Kinetic", "冲撞施加伏卧；权宜攻击 1d6 动能");
		ok([B.grapple, B.ram, B.improvised].every(d => d.flow === "BasicAttackFlow" && d.reach === 1), "擒拿、冲撞、权宜攻击是邻接的近战攻击");
		ok(L.attackReach({ lancerCnBasic: "ram", state: {} }).reach === 1, "目标面板按邻接标射程");
		const html = L.basicActionsHTML();
		ok(["fragment", "lockon", "grapple", "ram", "improvised"].every(k => html.includes(`data-lancer-cn-basic="${k}"`)) && /基础动作/.test(html), "机甲表的基础动作卡片");

		// 卡片位置：只认「战斗工具」按钮栏里的基础攻击按钮（毅力卡片上也有一个，1.8.0 曾插到那里）
		{
			const placed = [];
			const mkCard = name => ({ insertAdjacentHTML: (pos, h) => placed.push([name, pos, h]) });
			const gritBtn = { closest: () => mkCard("毅力") }, gridBtn = { closest: () => mkCard("战斗工具") };
			const btnEl = { dataset: { lancerCnBasic: "npcHide" }, onclick: null };
			const sheetRoot = {
				dataset: {}, addEventListener() {}, querySelectorAll: sel => (sel.includes("[data-lancer-cn-basic]") ? [btnEl] : []),
				querySelector: sel => (sel === ".lancer-cn-basic" ? (placed.length ? { insertAdjacentHTML() {} } : null)
					: sel.includes('[data-flow-type="BasicAttack"]') ? (sel.includes(".lancer-flow-button-grid") ? gridBtn : gritBtn) : null),
			};
			ctx.HTMLElement = class {};
			L.onRenderActorSheet({ actor: { type: "npc", isOwner: true } }, [sheetRoot]);
			ok(placed.length === 1 && placed[0][0] === "战斗工具" && placed[0][1] === "afterend" && /npcStabilize/.test(placed[0][2]), "基础动作卡片插在「战斗工具」卡片之后，不在毅力卡片");
			ok(typeof btnEl.onclick === "function", "按钮直接绑定点击（1.8.2：表单根元素上的委托在实际 Foundry 中无反应）");
			ok(/a\.onclick = onDiceClick/.test(script) && /event\.lancerCnDice/.test(script), "骰子链接自己也绑定点击，与 window 监听不会重复掷");
			ok(/for \(const h of \["init", "setup"\]\) Hooks\.once\(h/.test(script) && /refreshDiceLimited\(\);/.test(script), "受限上限补丁在 init / setup / ready 都会套用，ready 时重算");
		}

		// 发起：标题经 begin(data) 传入；攻击卡记上动作
		const begun = [];
		class FakeFlow {
			constructor(uuid, data) { this.uuid = uuid; this.state = { data: { title: data.title, invade: !!data.invade, effect: data.effect, extra: 1 } }; }
			async begin(data) { begun.push({ name: this.constructor.name, flow: this, data }); L.onPreCreateBasicCard(this.msg); return true; }
		}
		class TechAttackFlow extends FakeFlow {}
		class BasicAttackFlow extends FakeFlow {}
		const damageFlows = [];
		class DamageRollFlow { constructor(uuid, data) { damageFlows.push({ uuid, data }); } async begin() { return true; } }
		ctx.game.lancer = { flows: new Map([["TechAttackFlow", TechAttackFlow], ["BasicAttackFlow", BasicAttackFlow], ["DamageRollFlow", DamageRollFlow]]) };
		const mech = { uuid: "Actor.m", type: "mech", name: "测试机甲", isOwner: true };
		const sourced = [];
		const mkMsg = (attackerUuid, item) => ({ flags: { lancer: { attackData: { attackerUuid, attackerItemUuid: item } } }, updateSource(u) { sourced.push(u); } });
		FakeFlow.prototype.msg = mkMsg("Actor.m");
		await L.beginBasicAction(mech, "fragment");
		let b = begun.at(-1);
		ok(b.name === "TechAttackFlow" && b.data.title === "破碎讯号（快速科技）" && b.data.invade === true && /破碎讯号/.test(b.data.effect) && b.data.extra === 1, "破碎讯号以科技攻击发起，begin 时带快速科技标题、入侵与说明");
		ok(L.translate("INVADE :: 破碎讯号（快速科技）") === "入侵 :: 破碎讯号（快速科技）", "破碎讯号聊天卡标题同时标明入侵类别与快速科技消耗且不重复入侵前缀");
		ok(b.flow.lancerCnBasic === "fragment", "flow 上记下基础动作");
		ok(sourced.length === 1 && sourced[0]["flags.lancer-cn.basicAction"] === "fragment", "攻击卡记上基础动作");
		await L.beginBasicAction(mech, "improvised");
		b = begun.at(-1);
		ok(b.name === "BasicAttackFlow" && b.data.title === "权宜攻击" && !b.data.invade, "权宜攻击以基础攻击发起");
		sourced.length = 0;
		L.onPreCreateBasicCard(mkMsg("Actor.m"));
		ok(!sourced.length, "动作结束后不再给其他卡片记标记");
		FakeFlow.prototype.msg = mkMsg("Actor.m", "Item.w");
		await L.beginBasicAction(mech, "ram");
		ok(!sourced.length, "带物品的攻击卡不记基础动作");

		// 聊天卡：冲撞给伏卧按钮
		let inserted = "";
		const content = { insertAdjacentHTML: (pos, h) => { inserted = h; }, querySelector: sel => (sel === ".lancer-cn-status-row" ? { addEventListener() {} } : null) };
		const root = { querySelector: sel => (sel === ".message-content" ? content : null) };
		ctx.game.user = { isGM: true };
		const ramMsg = { isAuthor: true, getFlag: (s, k) => (s === "lancer" && k === "attackData" ? { attackerUuid: "Actor.m", targets: [] } : s === "lancer-cn" && k === "basicAction" ? "ram" : undefined) };
		L.onRenderChatMessage(ramMsg, [root]);
		ok(/data-lancer-cn-status="prone"/.test(inserted), "冲撞的攻击卡出现「伏卧」按钮");
		inserted = "";
		L.onRenderChatMessage({ ...ramMsg, getFlag: (s, k) => (s === "lancer-cn" ? "fragment" : ramMsg.getFlag(s, k)) }, [root]);
		ok(/data-lancer-cn-status="impaired"/.test(inserted) && /data-lancer-cn-status="slow"/.test(inserted), "破碎讯号的攻击卡出现「受损」「缓慢」按钮");

		// NPC：锁定当前目标、躲藏、搜索、稳住阵脚
		{
			const cards = [];
			ctx.ChatMessage = { getSpeaker: o => ({ actor: o?.actor?.name }), create: async d => cards.push(d) };
			ctx.escHtml = undefined;
			const statusesOf = {};
			const mkTokActor = (id, owner) => { const a = { isOwner: owner, statuses: new Set() }; a.toggleStatusEffect = async (sid, { active }) => { active ? a.statuses.add(sid) : a.statuses.delete(sid); }; statusesOf[id] = a; return a; };
			const tA = mkTokActor("Scene.s.Token.x", true), tB = mkTokActor("Scene.s.Token.y", false);
			const prevSync = ctx.fromUuidSync;
			ctx.fromUuidSync = uuid => (statusesOf[uuid] ? { actor: statusesOf[uuid] } : prevSync(uuid));
			const emitted = [];
			ctx.game.socket = { emit: (ch, m) => emitted.push(m) };
			ctx.game.users = { activeGM: { isSelf: false } };
			ctx.ui = { notifications: { info() {}, warn: w => cards.push({ warn: w }), error() {} } };
			const npc = mkTokActor("npc", true);
			Object.assign(npc, { uuid: "Actor.n", type: "npc", name: "NPC", system: { tier: 2, heat: { value: 3 } } });
			ctx.game.user = { isGM: true, targets: new Set() };
			ok(await L.beginBasicAction(npc, "npcLockon") === false && cards.at(-1).warn, "没有目标时提示先选目标");
			ctx.game.user.targets = new Set([{ name: "甲", document: { uuid: "Scene.s.Token.x" } }, { name: "乙", document: { uuid: "Scene.s.Token.y" } }]);
			await L.beginBasicAction(npc, "npcLockon");
			ok(tA.statuses.has("lockon") && emitted.some(m => m.uuid === "Scene.s.Token.y" && m.status === "lockon"), "锁定：自己的目标直接加，别人的请 GM 加");
			ok(/锁定/.test(cards.at(-1).content) && /甲、乙/.test(cards.at(-1).content), "锁定发说明卡，列出目标");
			await L.beginBasicAction(npc, "npcHide");
			ok(npc.statuses.has("hidden") && /匿迹/.test(cards.at(-1).content), "躲藏：自己获得匿迹");
			const statFlows = [];
			ctx.game.lancer.flows.set("StatRollFlow", class { constructor(u, d) { this.state = { data: { ...d, roll_str: "1d20" } }; } async begin(d) { statFlows.push(d); return true; } });
			await L.beginBasicAction(npc, "npcSearch");
			ok(statFlows.at(-1)?.path === "system.sys" && /搜索/.test(statFlows.at(-1).title), "搜索：系统检定");
			// 稳住阵脚
			npc.statuses.add("exposed");
			const updates = [];
			npc.update = async u => { updates.push(u); npc.system.heat.value = 0; };
			npc.items = [
				{ id: "w1", name: "加农炮", type: "npc_feature", system: { loaded: false, tags: [{ is_loading: true }] } },
				{ id: "w2", name: "步枪", type: "npc_feature", system: { loaded: true, tags: [{ is_loading: true }] } },
				{ id: "w3", name: "刀", type: "npc_feature", system: { loaded: false, tags: [] } },
			];
			npc.updateEmbeddedDocuments = async (t, u) => updates.push([t, u]);
			await L.beginBasicAction(npc, "npcStabilize");
			ok(updates[0]["system.heat.value"] === 0 && !npc.statuses.has("exposed"), "稳住阵脚：热度归零、清除暴露");
			ok(JSON.stringify(updates[1]) === JSON.stringify(["Item", [{ _id: "w1", "system.loaded": true }]]), "稳住阵脚：只填装未填装的装填武器");
			ok(/加农炮/.test(cards.at(-1).content) && /热度归零/.test(cards.at(-1).content), "稳住阵脚发说明卡");
			ctx.fromUuidSync = prevSync;
			ctx.game.user = { isGM: true };
		}

		// 权宜攻击掷伤害：拦下系统按钮，预填 1d6 动能
		const tokenObj = { id: "tok" };
		const impMsg = { getFlag: (s, k) => (s === "lancer" ? { attackerUuid: "Actor.m", targets: [{ uuid: "Scene.s.Token.t", hit: true, total: 15 }] } : k === "basicAction" ? "improvised" : undefined) };
		ctx.game.messages = { get: id => (id === "M1" ? impMsg : id === "M2" ? ramMsg : null) };
		ctx.fromUuid = async uuid => (uuid === "Actor.m" ? mech : null);
		ctx.fromUuidSync = uuid => (uuid === "Scene.s.Token.t" ? { object: tokenObj } : null);
		let stopped = 0;
		const ev = id => ({ target: { closest: sel => (sel === ".lancer-damage-flow" ? { closest: () => ({ dataset: { messageId: id } }) } : null) }, preventDefault() {}, stopPropagation() { stopped++; }, stopImmediatePropagation() {} });
		L.onBasicDamageClick(ev("M1"));
		await new Promise(r => setTimeout(r, 0));
		const df = damageFlows.at(-1);
		ok(stopped === 1 && df && df.data.damage[0].val === "1d6" && df.data.damage[0].type === "Kinetic" && df.data.hit_results[0].target === tokenObj && df.data.has_normal_hit, "权宜攻击的伤害按钮预填 1d6 动能，命中目标照旧");
		L.onBasicDamageClick(ev("M2"));
		ok(stopped === 1, "其他攻击卡的伤害按钮交给系统");
		ok((ctx.windowListeners.click || []).filter(l => l.opts?.capture).length >= 2, "伤害按钮与骰子链接在 window 捕获阶段监听");

		// 掷骰式受限：上限按掷出的结果 + 受限加值
		ok(script.includes('const has = new RegExp(DICE_IN_TEXT.source, "i")'), "骰子链接：判断用不带 g 的正则（matchAll 沿用 lastIndex 会漏掉第一个骰子，2026-11-11 浏览器检查发现）");
		ok(L.isDiceFormula("1d6+2") && L.isDiceFormula("2d6") && !L.isDiceFormula("3") && !L.isDiceFormula(3), "识别掷骰式受限值");
		class Item { prepareFinalAttributes() { this.system.uses.max = 1; } getTags() { return this.tags; } getFlag(m, k) { return this.flags?.[m]?.[k]; } }
		ctx.CONFIG = { ...ctx.CONFIG, Item: { ...ctx.CONFIG?.Item, documentClass: Item } };
		hooks["once:setup"]();
		L.patchLimitedMax();
		const proto = new Item();
		Object.assign(proto, { name: "原型武器 I", tags: [{ is_limited: true, val: "1d6+2" }], system: { uses: { value: 0, max: 0 } }, actor: { type: "mech", system: { loadout: { limited_bonus: 2 } } } });
		proto.prepareFinalAttributes();
		ok(proto.system.uses.max === 0, "没掷过时上限为 0");
		proto.flags = { "lancer-cn": { limitedRoll: 5 } };
		proto.prepareFinalAttributes();
		ok(proto.system.uses.max === 7, "上限 = 掷出的 5 + 受限加值 2");
		const plain = Object.assign(new Item(), { tags: [{ is_limited: true, val: "3" }], system: { uses: { max: 0 } } });
		plain.prepareFinalAttributes();
		ok(plain.system.uses.max === 1, "数字受限值不改（交给系统）");
		const rolls = [];
		ctx.Roll = class { constructor(f) { this.formula = f; } async evaluate() { this.total = 4; return this; } async toMessage(d) { rolls.push([this.formula, d.flavor]); } };
		ctx.ChatMessage = { getSpeaker: o => ({ actor: o?.actor?.name }) };
		const upd = [];
		proto.update = async u => upd.push(u);
		ok(await L.rollLimited(proto) === 6 && rolls.at(-1)[0] === "1d6+2" && /原型武器 I/.test(rolls.at(-1)[1]) && upd.at(-1)["flags.lancer-cn.limitedRoll"] === 4 && upd.at(-1)["system.uses"] === 6, "掷受限次数：记下结果并回满（4 + 2）");

		// 文字里的受限
		const frame = { id: "F", type: "frame", name: "孙子", system: { core_system: { passive_name: "霎间锚点（快速动作，受限3）", passive_effect: "霎间锚点（大小1/2，标签：可展开，受限3）。" }, traits: [] }, getTags: () => [] };
		const sys = { id: "S", type: "mech_system", name: "“诡术师”干扰套组", system: { effect: "", actions: [{ name: "隐没", detail: "（受限 1）你消失在全息编码中。" }] }, getTags: () => [] };
		const tagged = { id: "T", type: "mech_system", name: "猎犬", system: { effect: "群聚动力学 完整动作，受限 1" }, getTags: () => [{ is_limited: true, val: "1" }] };
		const talent = { id: "K", type: "talent", name: "工兵", system: { curr_rank: 2, ranks: [{ name: "一", description: "<p><b>弹药库</b>（0 SP、受限6、每回合1次）</p>" }, { name: "二", description: "爆破者工具箱 0SP，4 受限1/回合" }, { name: "三", description: "受限2" }] }, getTags: () => null };
		const fc = L.textLimitedOf(frame);
		ok(fc.length === 1 && fc[0].label === "孙子 · 霎间锚点" && fc[0].max === "3", "骨架核心系统的受限：一个计数器（重复写的合并）");
		const sc = L.textLimitedOf(sys);
		ok(sc.length === 1 && sc[0].label === "“诡术师”干扰套组 · 隐没" && sc[0].max === "1", "系统动作的受限");
		ok(L.textLimitedOf(tagged).length === 0, "已有受限标签的物品由系统计数");
		ok(L.textLimitedOf(talent).length === 0, "天赋里的装备摘要与「受限1/回合」不计；未解锁的等级不计");
		const flags = {};
		const mech2 = { type: "mech", items: [frame, sys, tagged], system: { pilot: { value: { itemTypes: { talent: [talent] } } } },
			getFlag: (m, k) => k.split(".").reduce((o, x) => o?.[x], flags[m]), setFlag: async (m, k, v) => { const [a, b] = k.split("."); ((flags[m] ||= {})[a] ||= {})[b] = v; },
			unsetFlag: async (m, k) => { const [a, b] = k.split("."); delete flags[m]?.[a]?.[b]; } };
		const counters = L.textCounters(mech2);
		ok(counters.length === 2, "机甲的文字受限：骨架与系统各一个");
		ok(JSON.stringify(L.counterState(mech2, counters[0])) === '{"max":3,"value":3}', "默认回满");
		await mech2.setFlag("lancer-cn", `counters.${counters[0].key}`, { value: 1 });
		ok(L.counterState(mech2, counters[0]).value === 1, "记下剩余次数");
		await L.resetCounters(mech2);
		ok(L.counterState(mech2, counters[0]).value === 3, "全部回满");

		// 全面维修：重掷掷骰式受限、回满文字受限
		const pilotActor = { type: "pilot", isOwner: true, items: [], system: { active_mech: { value: { ...mech2, isOwner: true, items: [proto, frame, sys] } } } };
		await pilotActor.system.active_mech.value.setFlag("lancer-cn", `counters.${counters[1].key}`, { value: 0 });
		const nRolls = rolls.length;
		await L.onFullRepair({ state: { actor: pilotActor } }, true);
		ok(rolls.length === nRolls + 1 && L.counterState(mech2, counters[1]).value === 1, "全面维修后重掷原型武器的受限，文字受限回满");
		await L.onFullRepair({ state: { actor: pilotActor } }, false);
		ok(rolls.length === nRolls + 1, "全面维修取消时不处理");
	}

	// ---- 战斗自动化（1.10.0）：自动挂异常与撤销、豁免检定与减半联动、非攻击掷伤害与模板、跨权限护甲抗性结算与预览、Flow 补完、回合结束清异常、抗性开关
	{
		const L = ctx.LancerCN;
		ok(manifest.version === "1.38.0", "清单版本应为 1.38.0");
		for (const k of ["autoApplyStatus", "crossPermDamage", "autoDangerZone", "turnEndPrompt", "overwatchPrompt", "autoDeployableCover"]) {
			const cfg = log.settings[`lancer-cn.${k}`];
			ok(cfg && cfg.scope === "world" && cfg.config === true && cfg.default === true, `应注册世界设置 ${k}（默认开启）`);
		}

		// 1. 攻击卡分类：严格区分无条件命中、无条件暴击与豁免前置状态
		const wpn = {
			name: "重型磁轨炮",
			system: {
				active_profile: {
					on_hit: "目标伏卧，且你可以将其击退 1。",
					on_crit: "目标陷入晕眩直到其下一回合结束。",
					effect: "命中时，目标必须通过机体豁免，否则受损。你可以在受扰下使用该武器。",
				},
			},
		};
		const cls = L.classifyAttackCard(wpn, null, 13);
		ok(cls.autoHitStatuses.join(",") === "prone", "无条件命中状态只收「伏卧」（忽略后续击退选项与豁免后的受损）");
		ok(cls.autoCritStatuses.join(",") === "stunned", "无条件会心状态只收「晕眩」");
		ok(cls.saves.length === 1 && cls.saves[0].key === "hull" && cls.saves[0].dc === 13 && cls.saves[0].failStatuses.join(",") === "impaired", "豁免前置的「受损」归入机体豁免失败状态，不提前自动施加");
		ok(cls.allStatuses.sort().join(",") === "impaired,prone,stunned", "手动状态列表仍保留全部目标状态");
		const npcColonCls = L.classifyAttackCard({ system: { effect: "命中：目标受到锁定。会心：目标陷入固定。" } }, null, 12);
		ok(npcColonCls.autoHitStatuses.join(",") === "lockon" && npcColonCls.autoCritStatuses.join(",") === "immobilized", "识别 NPC 武器「命中：受到锁定」与「会心：陷入固定」写法");
		const halfAltSave = L.parseSavesInText("区域内的角色必须通过敏捷豁免，否则受到 2d6 爆炸伤害，成功的话受到一半伤害。", { dc: 12 });
		ok(halfAltSave.length === 1 && halfAltSave[0].key === "agi" && halfAltSave[0].halfOnSuccess === true, "识别「成功的话受到一半伤害」为豁免成功减半");

		// 2. 自动挂异常 + 消除消耗的锁定 + 「↩ 撤销状态」（不误删原有状态）
		const mkAutoActor = (name, isOwner, initStatuses = [], extra = {}) => {
			const a = {
				uuid: `Actor.${name}`, name, type: extra.type ?? "mech", isOwner,
				statuses: new Set(initStatuses),
				system: {
					save: extra.save ?? 12, tier: extra.tier ?? 1,
					armor: extra.armor ?? 0, burn: extra.burn ?? 0,
					hp: { value: extra.hp ?? 12, max: extra.hpMax ?? 12 },
					overshield: { value: extra.overshield ?? 0 },
					heat: { value: extra.heat ?? 0, max: extra.heatMax ?? 6 },
					structure: { value: extra.structure ?? 4, max: extra.structureMax ?? 4 },
					stress: { value: extra.stress ?? 4, max: extra.stressMax ?? 4 },
					hull: 2, agi: 1, sys: 0, eng: -1,
					statuses: {}, resistances: {},
				},
				updates: [],
				async toggleStatusEffect(id, { active }) { active ? a.statuses.add(id) : a.statuses.delete(id); },
				async update(u) { a.updates.push(u); for (const [k, v] of Object.entries(u)) { if (k === "system.heat.value") a.system.heat.value = v; if (k === "system.hp.value") a.system.hp.value = v; } },
			};
			return a;
		};
		const attacker = mkAutoActor("攻击者", true, [], { save: 14 });
		const hitOwned = mkAutoActor("甲", true, ["prone", "lockon"]); // 原本已伏卧且被锁定
		const critNpc = mkAutoActor("乙", false, ["lockon"], { type: "npc", armor: 2 }); // 非拥有者 NPC，被锁定且会心命中
		const missNpc = mkAutoActor("丙", true, []);
		const docMap = {
			"Actor.攻击者": attacker,
			"Item.rail": wpn,
			"Scene.s.Token.a": { uuid: "Scene.s.Token.a", name: "甲", actor: hitOwned, object: { id: "tokA", name: "甲", actor: hitOwned, document: { uuid: "Scene.s.Token.a" } } },
			"Scene.s.Token.b": { uuid: "Scene.s.Token.b", name: "乙", actor: critNpc, object: { id: "tokB", name: "乙", actor: critNpc, document: { uuid: "Scene.s.Token.b" } } },
			"Scene.s.Token.c": { uuid: "Scene.s.Token.c", name: "丙", actor: missNpc, object: { id: "tokC", name: "丙", actor: missNpc, document: { uuid: "Scene.s.Token.c" } } },
		};
		ctx.fromUuidSync = u => docMap[u] ?? null;
		ctx.fromUuid = async u => docMap[u] ?? null;
		const socketSent = [];
		const chatCreated = [];
		ctx.ChatMessage = { getSpeaker: o => ({ actor: o?.actor?.name }), create: async d => { chatCreated.push(d); return d; } };
		ctx.ui = { notifications: { info() {}, warn() {}, error() {} } };
		ctx.game = {
			...ctx.game,
			user: { id: "u1", isGM: false, targets: new Set() },
			users: { activeGM: { isSelf: false } },
			messages: new Map(),
			socket: {
				emit: (ch, m) => socketSent.push([ch, m]),
				on: (ch, fn) => { ctx.__gmSocket = fn; },
			},
		};
		hooks["once:ready"]?.();

		const mkFlagMsg = (id, initFlags, { isAuthor = true, content = "", speaker = undefined } = {}) => {
			const store = JSON.parse(JSON.stringify(initFlags));
			const m = {
				id, isAuthor, content, speaker, flags: store,
				getFlag: (scope, key) => store?.[scope]?.[key],
				setFlag: async (scope, key, val) => { (store[scope] ||= {})[key] = val; },
				update: async u => { if ("content" in u) m.content = u.content; },
			};
			ctx.game.messages.set(id, m);
			return m;
		};

		const atkMsg = mkFlagMsg("atk1", {
			lancer: {
				attackData: {
					attackerUuid: "Actor.攻击者",
					attackerItemUuid: "Item.rail",
					targets: [
						{ uuid: "Scene.s.Token.a", hit: true, crit: false, setConditions: { lockon: false } },
						{ uuid: "Scene.s.Token.b", hit: true, crit: true, setConditions: { lockon: false } },
						{ uuid: "Scene.s.Token.c", hit: false, crit: false },
					],
				},
			},
		});
		await L.onCreateChatMessage(atkMsg, {}, "u1");
		ok(!hitOwned.statuses.has("lockon"), "消耗锁定后：拥有者的目标直接移除锁定状态");
		ok(!hitOwned.statuses.has("stunned") && hitOwned.statuses.has("prone"), "普通命中不施加会心专属的「晕眩」");
		ok(socketSent.some(([, m]) => m.action === "removeStatus" && m.uuid === "Scene.s.Token.b" && m.status === "lockon"), "非拥有者目标消耗锁定时通过 socket 请求 GM 移除锁定");
		ok(socketSent.some(([, m]) => m.action === "applyStatus" && m.uuid === "Scene.s.Token.b" && m.status === "prone") && socketSent.some(([, m]) => m.action === "applyStatus" && m.uuid === "Scene.s.Token.b" && m.status === "stunned"), "会心命中的非拥有者目标通过 socket 自动施加「伏卧」与「晕眩」");
		const appliedRec = atkMsg.getFlag("lancer-cn", "appliedStatuses");
		ok(appliedRec.length === 1 && appliedRec[0].uuid === "Scene.s.Token.b" && appliedRec[0].statuses.join(",") === "prone,stunned", "只记录本次新挂上的状态（甲原本已有伏卧，不计入可撤销记录）");

		// GM 执行队列请求后，测试「↩ 撤销状态」
		ctx.game.users.activeGM.isSelf = true;
		critNpc.isOwner = true;
		for (const [, m] of socketSent) await ctx.__gmSocket(m);
		ok(!critNpc.statuses.has("lockon") && critNpc.statuses.has("prone") && critNpc.statuses.has("stunned"), "GM 端正确执行跨权限移除锁定与施加异常");
		socketSent.length = 0;
		ctx.game.users.activeGM.isSelf = false;
		critNpc.isOwner = false;
		await L.undoAppliedStatuses(atkMsg);
		ok(hitOwned.statuses.has("prone"), "撤销状态不会误删目标原本就有的「伏卧」");
		ok(socketSent.filter(([, m]) => m.action === "removeStatus" && m.uuid === "Scene.s.Token.b").map(([, m]) => m.status).sort().join(",") === "prone,stunned", "撤销状态对新挂上的状态发出移除请求");
		ok(atkMsg.getFlag("lancer-cn", "appliedStatusesUndone") === true, "卡片标记为已撤销");

		// 3. 自身增益 / 抗性识别与自动施加 vs 盟友增益不误加给自己
		const selfBrace = L.selfStatusesIn("直到你的下一回合结束，你获得对所有伤害的抗性，并进入隐形。");
		ok(selfBrace.auto.length === 6 && selfBrace.auto.includes("resistance_kinetic") && selfBrace.auto.includes("resistance_burn") && selfBrace.auto.includes("invisible"), "识别自身全伤害抗性（5 种抗性）与隐形为自动增益");
		const allyBuff = L.selfStatusesIn("选择感应内的一个盟友，使其获得支援与动能抗性。");
		ok(allyBuff.auto.length === 0 && allyBuff.manual.sort().join(",") === "bolster,resistance_kinetic", "针对盟友的增益归入手动按钮，不自动误加给自己");
		const nonSelfInv = L.selfStatusesIn("目标无法受益于匿迹和隐形。地雷是隐形的，直到触发。");
		ok(nonSelfInv.auto.length === 0 && nonSelfInv.manual.length === 0, "否定受益句与地雷隐形描述不会误判为自身获得隐形");

		const sysItem = { uuid: "Item.brace", documentName: "Item", name: "准备招架", actor: attacker, parent: attacker, system: { effect: "直到你的下一回合结束，你获得对所有伤害的抗性。" } };
		docMap["Item.brace"] = sysItem;
		const sysMsg = mkFlagMsg("sys1", {}, { content: `<div class="card" data-uuid="Item.brace"><div class="lancer-header">准备招架</div><div class="effect-text">直到你的下一回合结束，你获得对所有伤害的抗性。</div></div>` });
		await L.onCreateChatMessage(sysMsg, {}, "u1");
		ok(L.RESIST_IDS.every(id => attacker.statuses.has(id)), "系统卡自动为自身挂上全部五种抗性");
		await L.undoAppliedStatuses(sysMsg);
		ok(L.RESIST_IDS.every(id => !attacker.statuses.has(id)), "系统卡撤销状态后清除自动挂上的五种抗性");

		// 4. 豁免解析、受击玩家视角按钮可见性、掷豁免自动挂异常与成功减半记录
		const svMulti = L.parseSavesInText("目标必须通过机体豁免否则伏卧。豁免失败的目标将离散直到他们下一回合结束。", { dc: 15 });
		ok(svMulti.length === 1 && svMulti[0].key === "hull" && svMulti[0].dc === 15 && svMulti[0].failStatuses.join(",") === "prone,shredded", "跨句识别豁免失败的多个状态");
		const svHalf = L.parseSavesInText("溅射 2 内的角色必须通过敏捷豁免，否则受到 2d6 爆炸伤害，豁免成功则伤害减半。", { dc: 12 });
		ok(svHalf.length === 1 && svHalf[0].key === "agi" && svHalf[0].halfOnSuccess === true, "识别豁免成功伤害减半");
		ok(L.parseSavesInText("你的机体豁免获得 +1 准度。").length === 0 && L.parseSavesInText("未命中你的近战攻击迫使攻击者通过机体豁免，否则伏卧。").length === 0, "忽略被动豁免加值与未命中反制句");

		// 非作者（受击玩家）也能在 GM 发的卡片上看到豁免按钮，但看不到攻击者的施加状态按钮
		const nadeItem = {
			uuid: "Item.nade", documentName: "Item", name: "破片手雷", actor: critNpc, parent: critNpc,
			system: { effect: "投掷 5，溅射 2。区域内的角色必须通过敏捷豁免，受到 2d6 爆炸伤害并伏卧，豁免成功则伤害减半且不伏卧；物件和地形受到 10 AP 爆炸伤害。" },
		};
		critNpc.system.save = 13;
		docMap["Item.nade"] = nadeItem;
		const nadeMsg = mkFlagMsg("nade1", {}, {
			isAuthor: false,
			content: `<div class="card" data-uuid="Item.nade"><div class="lancer-header">破片手雷</div><div class="effect-text">${nadeItem.system.effect}</div></div>`,
		});
		let nadeInserted = "";
		const nadeRoot = { querySelector: sel => (sel === ".message-content" ? { insertAdjacentHTML: (_p, h) => { nadeInserted = h; }, querySelector: () => ({ addEventListener() {} }) } : null) };
		L.onRenderChatMessage(nadeMsg, [nadeRoot]);
		ok(/data-lancer-cn-save="0"/.test(nadeInserted) && /敏捷豁免 DC 13/.test(nadeInserted) && !/data-lancer-cn-nonatk-dmg/.test(nadeInserted), "受击玩家在 GM 卡片上能看到豁免按钮，不显示发起者的掷伤害按钮");

		// 执行豁免：甲掷出 9（失败 → 自动挂伏卧），丙掷出 16（成功 → 记录减半）
		const defVictim1 = mkAutoActor("受害甲", true, []);
		const defVictim2 = mkAutoActor("受害乙", true, []);
		docMap["Scene.s.Token.v1"] = { uuid: "Scene.s.Token.v1", name: "受害甲", actor: defVictim1, object: { id: "tv1", name: "受害甲", actor: defVictim1, document: { uuid: "Scene.s.Token.v1" } } };
		docMap["Scene.s.Token.v2"] = { uuid: "Scene.s.Token.v2", name: "受害乙", actor: defVictim2, object: { id: "tv2", name: "受害乙", actor: defVictim2, document: { uuid: "Scene.s.Token.v2" } } };
		let nextStatRoll = 9;
		ctx.game.lancer = {
			flows: new Map([
				["StatRollFlow", class {
					constructor(u, d) { this.uuid = u; this.state = { data: { ...d } }; }
					async begin(d) { this.state.data = { ...d, result: { roll: { total: nextStatRoll } } }; return true; }
				}],
			]),
		};
		ctx.canvas = { ...ctx.canvas, tokens: { ...ctx.canvas?.tokens, controlled: [{ uuid: "Scene.s.Token.v1", name: "受害甲", actor: defVictim1, document: { uuid: "Scene.s.Token.v1" } }] } };
		const nadeInfo = L.analyzeCard(nadeMsg);
		socketSent.length = 0;
		chatCreated.length = 0;
		await L.executeCardSave(nadeMsg, nadeInfo.saves[0]);
		ok(defVictim1.statuses.has("prone"), "豁免失败后自动挂上对应异常（伏卧）");
		ok(chatCreated.at(-1)?.flags?.["lancer-cn"]?.appliedStatuses?.[0]?.statuses?.includes("prone"), "豁免结果卡附带自动挂状态记录（支持撤销）");
		ok(socketSent.some(([, m]) => m.action === "recordSaveResults" && m.messageId === "nade1"), "非作者客户端掷豁免后通过 socket 将豁免结果写回原卡片");
		// 模拟 GM 同步回原卡，再让受害乙掷出 16 通过豁免
		ctx.game.users.activeGM.isSelf = true;
		for (const [, m] of socketSent) await ctx.__gmSocket(m);
		ctx.game.users.activeGM.isSelf = false;
		nextStatRoll = 16;
		ctx.canvas.tokens.controlled = [{ uuid: "Scene.s.Token.v2", name: "受害乙", actor: defVictim2, document: { uuid: "Scene.s.Token.v2" } }];
		socketSent.length = 0;
		await L.executeCardSave(nadeMsg, nadeInfo.saves[0]);
		ctx.game.users.activeGM.isSelf = true;
		for (const [, m] of socketSent) await ctx.__gmSocket(m);
		ok(!defVictim2.statuses.has("prone") && nadeMsg.getFlag("lancer-cn", "saveResults")["Scene.s.Token.v2"]?.passed === true, "豁免成功不挂异常并记录通过结果");

		// 5. 非攻击伤害解析、以 actor.uuid 发起 DamageRollFlow 并携带减半名单、范围模板放置
		ok(nadeInfo.nonAttackDamage?.damage?.length === 1 && nadeInfo.nonAttackDamage.damage[0].val === "2d6" && nadeInfo.nonAttackDamage.damage[0].type === "Explosive" && nadeInfo.nonAttackDamage.ap === false, "非攻击伤害解析：提取角色受到的 2d6 爆炸，排除纯物件/地形的 10 AP");
		const npcTierDmg = L.parseNonAttackDamage("目标受到 6/8/10 穿甲能量伤害。", { system: { tier: 2 } });
		ok(npcTierDmg?.damage?.[0]?.val === "8" && npcTierDmg.damage[0].type === "Energy" && npcTierDmg.ap === true, "NPC 非攻击伤害按层级选取 T2 数值并识别穿甲");
		ok(L.parseNonAttackDamage("清除 4 热度。你承受 2 热度。") === null, "清除热度与纯自身承受热度不误判为攻击伤害");
		ok(nadeInfo.aoeRanges.length === 1 && nadeInfo.aoeRanges[0].type === "Blast" && nadeInfo.aoeRanges[0].val === 2, "解析卡片文字中的溅射 2 模板");

		const nonAtkDmgCalls = [];
		ctx.game.lancer.flows.set("DamageRollFlow", class {
			constructor(u, d) { nonAtkDmgCalls.push({ uuid: u, data: d }); }
			async begin() { return true; }
		});
		critNpc.isOwner = true;
		ctx.game.user.targets = new Set();
		await L.rollNonAttackDamage(nadeMsg, nadeInfo);
		const lastDmgCall = nonAtkDmgCalls.at(-1);
		ok(lastDmgCall?.uuid === critNpc.uuid && lastDmgCall.data.damage[0].val === "2d6" && lastDmgCall.data.lancerCnHalfUuids.join(",") === "Scene.s.Token.v2", "非攻击掷伤害以 actor.uuid 发起（兼容 NPC 特性与驾驶员装备），并把豁免成功目标放入减半列表");

		let templateTargeted = null;
		ctx.game.lancer.canvas = {
			WeaponRangeTemplate: {
				fromRange: (r, tok) => ({ range: r, tok, placeTemplate: async () => ({ id: "tmpl1", setFlag: async () => {} }) }),
			},
		};
		ctx.game.lancer.targetsFromTemplate = id => { templateTargeted = id; };
		const placedDoc = await L.placeAoETemplate("Blast", 2, null);
		ok(placedDoc?.id === "tmpl1" && templateTargeted === "tmpl1", "放置范围模板后自动调用系统 targetsFromTemplate 锁定覆盖目标");

		// 6. 护甲 / 穿甲 / 暴露 / 离散 / 抗性 / 护盾结算预览数学 + 跨权限结算与撤销
		const tank = mkAutoActor("重装", false, ["resistance_kinetic"], { armor: 3, overshield: 2, hp: 10 });
		let pv = L.previewDamageCalc(tank, [{ type: "Kinetic", amount: 5 }, { type: "Energy", amount: 4 }]);
		// 防御方优先：3 点护甲先扣无抗性的 4 能量 → 剩 1 能量；5 动能无剩余护甲，抗性减半向上取整 ceil(5/2)=3 → 共 4 点先扣 2 护盾 → HP -2
		ok(pv.overshieldUsed === 2 && pv.hpLoss === 2, "结算预览：护甲优先扣非抗性伤害、抗性向上取整减半、先扣护盾再扣 HP");
		pv = L.previewDamageCalc(tank, [{ type: "Kinetic", amount: 5 }], { ap: true });
		// 穿甲无视 3 护甲 → ceil(5/2)=3 → 扣 2 护盾剩 1 HP
		ok(pv.overshieldUsed === 2 && pv.hpLoss === 1 && pv.notes.some(n => /穿甲/.test(n)), "结算预览：穿甲无视护甲但仍受抗性影响");
		const expTarget = mkAutoActor("暴露靶", false, ["exposed"], { armor: 2, hp: 10 });
		pv = L.previewDamageCalc(expTarget, [{ type: "Kinetic", amount: 4 }]);
		ok(pv.hpLoss === 6, "结算预览：暴露先翻倍（4×2=8）再减护甲（8-2=6）");
		const shredTarget = mkAutoActor("离散靶", false, ["shredded", "resistance_kinetic"], { armor: 3, hp: 10 });
		pv = L.previewDamageCalc(shredTarget, [{ type: "Kinetic", amount: 5 }]);
		ok(pv.hpLoss === 5, "结算预览：离散无视护甲与抗性");
		const heatless = mkAutoActor("步兵", false, [], { armor: 1, hp: 6, heatMax: 0 });
		heatless.hasHeatcap = () => false;
		pv = L.previewDamageCalc(heatless, [{ type: "Heat", amount: 4 }]);
		ok(pv.hpLoss === 3 && pv.heatGain === 0, "结算预览：无热度上限单位受到的热度转为能量伤害并受护甲减免");

		// 跨权限点击 .lancer-damage-apply 与 .lancer-damage-undo
		const bossNpc = mkAutoActor("首领", false, [], { type: "npc", armor: 2, hp: 20, overshield: 3, heat: 2, burn: 1 });
		let bossCalcArgs = null;
		bossNpc.damageCalc = async (applied, opts) => { bossCalcArgs = { applied, opts }; };
		docMap["Scene.s.Token.boss"] = { uuid: "Scene.s.Token.boss", actor: bossNpc };
		docMap["Actor.首领"] = bossNpc;
		const dmgMsg = mkFlagMsg("dmg1", {
			lancer: {
				damageData: {
					ap: true, paracausal: false,
					targetDamageResults: [{ target: "Scene.s.Token.boss", damage: [{ type: "Kinetic", amount: 7 }, { type: "Burn", amount: 2 }], ap: true, paracausal: false }],
				},
			},
		});
		ctx.game.users = { activeGM: { isSelf: false } };
		socketSent.length = 0;
		const applyGroup = {
			dataset: { target: "Scene.s.Token.boss", addBurn: "true" },
			querySelector: sel => (sel === "select" ? { value: "0.5" } : null),
		};
		const applyBtnEl = {
			closest: sel => (sel === ".lancer-damage-button-group" ? applyGroup : sel === ".chat-message" ? { dataset: { messageId: "dmg1" } } : null),
		};
		let applyStopped = false;
		L.onCrossPermDamageClick({
			target: { closest: sel => (sel === ".lancer-damage-apply" ? applyBtnEl : null) },
			preventDefault() {}, stopPropagation() { applyStopped = true; }, stopImmediatePropagation() {},
		});
		ok(applyStopped && socketSent.length === 1 && socketSent[0][1].action === "applyDamage" && socketSent[0][1].multiple === 0.5 && socketSent[0][1].ap === true, "玩家对非拥有者 NPC 点击应用伤害时拦截并经 socket 转发给 GM");
		ctx.game.users.activeGM.isSelf = true;
		await ctx.__gmSocket(socketSent[0][1]);
		ok(bossCalcArgs && bossCalcArgs.applied.Kinetic === 7 && bossCalcArgs.applied.Burn === 2 && bossCalcArgs.opts.multiple === 0.5 && bossCalcArgs.opts.ap === true, "GM 收到请求后调用目标原生 damageCalc 结算");

		// 跨权限撤销伤害
		const appliedChatMsg = mkFlagMsg("undo1", {}, { content: `<div class="flexrow"><span>首领 took 5 damage!</span><a class="lancer-button lancer-damage-undo"></a></div>` });
		ctx.game.users.activeGM.isSelf = false;
		socketSent.length = 0;
		const undoBtnEl = {
			dataset: { uuid: "Actor.首领", overshieldDelta: "2", hpDelta: "4", burnDelta: "1", heatDelta: "2", addBurn: "true" },
			closest: sel => (sel === ".chat-message" ? { dataset: { messageId: "undo1" } } : null),
		};
		L.onCrossPermDamageClick({
			target: { closest: sel => (sel === ".lancer-damage-undo" ? undoBtnEl : null) },
			preventDefault() {}, stopPropagation() {}, stopImmediatePropagation() {},
		});
		ok(socketSent.length === 1 && socketSent[0][1].action === "undoDamage", "玩家点击撤销非拥有者伤害时经 socket 转发给 GM");
		ctx.game.users.activeGM.isSelf = true;
		await ctx.__gmSocket(socketSent[0][1]);
		ok(bossNpc.updates.at(-1)?.["system.hp.value"] === 24 && bossNpc.updates.at(-1)?.["system.overshield.value"] === 5 && bossNpc.updates.at(-1)?.["system.burn"] === 0 && bossNpc.updates.at(-1)?.["system.heat.value"] === 0, "GM 撤销伤害后恢复 HP、护盾、燃烧与热度");
		ok(/strikethrough/.test(appliedChatMsg.content) && !/lancer-damage-undo/.test(appliedChatMsg.content), "撤销后伤害提示卡加上删除线并移除撤销按钮");

		// 7. patchLancerFlows：减半联动、NPC 致命 / 额外致命、稳住阵脚清状况、结构与过热表状态 + 1 压力 NPC 扣热
		ctx.Roll = class {
			constructor(f) { this.formula = f; }
			async evaluate() {
				const m = String(this.formula).match(/^(\d+)d6$/);
				this.total = m ? Number(m[1]) * 4 : 4;
				return this;
			}
			async getTooltip() { return ""; }
		};
		const stepMap = new Map([
			["rollReliable", async state => { state._reliableRan = true; return true; }],
			["rollCritDamage", async state => {
				state.data.crit_damage_results = state.data.damage_results;
				for (const hr of state.data.hit_results) {
					if (hr.crit) state.data.targets.push({ target: hr.target, damage: [{ type: "Kinetic", amount: 6 }], hit: true, crit: true, half_damage: false });
				}
				return true;
			}],
			["applyStabilizeUpdates", async state => {
				state.data.description = state.data.option2 === "ClearOwnCond"
					? "<ul><li>Cool</li><li>Mech has selected to clear own condition. Please clear manually.</li></ul>"
					: "<ul><li>Cool</li><li>Mech has selected to clear an allied condition. Please clear manually.</li></ul>";
				return true;
			}],
			["printStructureCard", async state => {
				const m = mkFlagMsg("str1", {});
				m.updateSource = u => { for (const [k, v] of Object.entries(u)) if (k === "flags.lancer-cn.tableStatuses") m.flags["lancer-cn"] = { tableStatuses: v }; };
				L.onPreCreateBasicCard(m);
				await L.onCreateChatMessage(m, {}, "u1");
				state._card = m;
				return true;
			}],
			["printOverheatCard", async state => {
				const m = mkFlagMsg("ovh1", {});
				m.updateSource = u => { for (const [k, v] of Object.entries(u)) if (k === "flags.lancer-cn.tableStatuses") m.flags["lancer-cn"] = { tableStatuses: v }; };
				L.onPreCreateBasicCard(m);
				await L.onCreateChatMessage(m, {}, "u1");
				state._card = m;
				return true;
			}],
		]);
		ctx.game.lancer.flowSteps = stepMap;
		L.patchLancerFlows();
		L.patchLancerFlows(); // 幂等

		// 7a. rollReliable：豁免成功减半目标自动勾选 halfDamage
		const relState = { data: { lancerCnHalfUuids: ["Scene.s.Token.v2"], damage_hud_data: { targets: [{ targetUuid: "Scene.s.Token.v1", halfDamage: false }, { targetUuid: "Scene.s.Token.v2", halfDamage: false }] } } };
		await stepMap.get("rollReliable")(relState);
		ok(relState.data.damage_hud_data.targets[0].halfDamage === false && relState.data.damage_hud_data.targets[1].halfDamage === true, "rollReliable 自动将通过减半豁免的目标设为 halfDamage");

		// 7b. NPC 致命 / 额外致命
		const ultraNpc = mkAutoActor("超体海盗", true, [], { type: "npc", tier: 2 });
		ultraNpc.items = [
			{ type: "npc_feature", name: "致命", system: { lid: "npcf_cn_ultra_3" } },
			{ type: "npc_feature", name: "额外致命", system: { lid: "npcf_cn_ultra_21" } },
			{ type: "npc_feature", name: "致命游戏", system: { lid: "npcf_cn_monstrosity_2" } }, // 不应计入
		];
		ok(L.countNpcDeadlyDice(ultraNpc) === 3, "T2 超体拥有「致命」(+1d6) 与「额外致命」(+2d6) 共 +3d6，不误算「致命游戏」");
		ultraNpc.system.tier = 3;
		ok(L.countNpcDeadlyDice(ultraNpc) === 4, "T3 超体「致命」+「额外致命」共 +4d6");
		const normalResults = [{ d_type: "Kinetic", roll: { total: 6 } }];
		const critState = {
			actor: ultraNpc,
			data: {
				has_normal_hit: true, has_crit_hit: true,
				damage_results: normalResults, crit_damage_results: [],
				damage_hud_data: { targets: [{ targetUuid: "Scene.s.Token.a" }] },
				hit_results: [{ target: { document: { uuid: "Scene.s.Token.a" } }, hit: true, crit: true }],
				targets: [],
			},
		};
		await stepMap.get("rollCritDamage")(critState);
		ok(critState.data.damage_results.length === 1 && critState.data.crit_damage_results.length === 2 && critState.data.crit_damage_results[1].roll.formula === "4d6", "NPC 会心时只向 crit_damage_results 追加 4d6 致命伤害，不污染普通命中结果");
		ok(critState.data.targets[0].damage.reduce((s, d) => s + d.amount, 0) === 22, "会心目标伤害总值包含致命额外伤害（6 + 4×4 = 22）");

		// 7c. 机甲稳住阵脚：清除自身状况与邻接友军状况
		const stabMech = mkAutoActor("兰斯洛特", true, ["jammed", "exposed"]); // exposed 是状态，jammed 是状况
		docMap[stabMech.uuid] = stabMech;
		const stabOwnState = { actor: stabMech, data: { option1: "Cool", option2: "ClearOwnCond", description: "" } };
		await stepMap.get("applyStabilizeUpdates")(stabOwnState);
		ok(!stabMech.statuses.has("jammed") && /已清除自身状况：<b>受扰<\/b>/.test(stabOwnState.data.description), "机甲稳住阵脚：自动清除自身唯一的状况（受扰）并更新说明");

		const stabAlly = mkAutoActor("友方机甲", true, ["slow"]);
		docMap["Scene.s.Token.ally"] = { uuid: "Scene.s.Token.ally", name: "友方机甲", actor: stabAlly };
		ctx.game.user.targets = new Set([{ uuid: "Scene.s.Token.ally", name: "友方机甲", actor: stabAlly, document: { uuid: "Scene.s.Token.ally" } }]);
		const stabOtherState = { actor: stabMech, data: { option1: "Cool", option2: "ClearOtherCond", description: "" } };
		await stepMap.get("applyStabilizeUpdates")(stabOtherState);
		ok(!stabAlly.statuses.has("slow") && /友方机甲/.test(stabOtherState.data.description), "机甲稳住阵脚：自动清除目标友军的状况（缓慢）");
		ctx.game.user.targets = new Set();

		// 7d. 结构与过热表状态映射 + 1 压力 NPC 过热扣减热度上限
		ok(L.structureOutcomeStatuses("lancer.tables.structure.description.glancing", 3).join() === "impaired"
			&& L.structureOutcomeStatuses("lancer.tables.structure.description.direct.3plus", 3).join() === "stunned"
			&& L.structureOutcomeStatuses("lancer.tables.structure.description.crushing", 2).join() === "downandout"
			&& L.structureOutcomeStatuses("lancer.tables.structureMonstrosity.description.dismember", 2).join() === "slow"
			&& L.structureOutcomeStatuses("lancer.tables.structureMonstrosity.description.powerful", 2).join() === "prone", "结构伤害表与怪形结构表的自动状态映射正确");
		const strActor = mkAutoActor("结构受创机", true, []);
		docMap[strActor.uuid] = strActor;
		const strState = { actor: strActor, data: { desc: "lancer.tables.structure.description.direct.3plus", remStruct: 3 } };
		await stepMap.get("printStructureCard")(strState);
		ok(strActor.statuses.has("stunned") && strState._card.getFlag("lancer-cn", "appliedStatuses")?.[0]?.statuses?.includes("stunned"), "结构卡打印时自动挂上晕眩并写入可撤销记录");

		const oneStressNpc = mkAutoActor("普通敌兵", true, [], { type: "npc", stress: 1, stressMax: 1, heat: 8, heatMax: 6 });
		docMap[oneStressNpc.uuid] = oneStressNpc;
		const ovhState = { actor: oneStressNpc, data: { desc: "lancer.tables.overheat.description.destabilized", remStress: 1 } };
		await stepMap.get("printOverheatCard")(ovhState);
		ok(oneStressNpc.system.heat.value === 2 && oneStressNpc.statuses.has("exposed"), "1 压力上限 NPC 过热后自动扣除热度上限（8-6=2）并挂上暴露");

		// 8. 数值变化自动状态（超温危域、无结构失能）、回合结束清异常提醒（不含交战）、角色表抗性开关栏
		const dzMech = mkAutoActor("高热机", true, [], { heat: 3, heatMax: 6, structure: 4, structureMax: 4 });
		await L.onUpdateActorStatus(dzMech, { system: { heat: { value: 3 } } }, {}, "u1");
		ok(dzMech.statuses.has("dangerzone"), "热度达到上限一半（3/6）时自动挂上超温危域");
		dzMech.system.heat.value = 2;
		await L.onUpdateActorStatus(dzMech, { system: { heat: { value: 2 } } }, {}, "u1");
		ok(!dzMech.statuses.has("dangerzone"), "热度降到一半以下（2/6）时自动解除超温危域");
		dzMech.system.hp.value = 0;
		await L.onUpdateActorStatus(dzMech, { system: { hp: { value: 0 } } }, {}, "u1");
		ok(!dzMech.statuses.has("downandout"), "仍有剩余结构的机甲 HP 归零时不提前挂失能（交由结构检定决定）");
		const gruntNpc = mkAutoActor("杂兵", true, [], { type: "npc", hp: 0, structure: 0, structureMax: 0 });
		await L.onUpdateActorStatus(gruntNpc, { system: { hp: { value: 0 } } }, {}, "u1");
		ok(gruntNpc.statuses.has("downandout"), "无结构上限单位 HP 归零时自动挂上失能");

		// 回合结束清异常提醒：只提示到期状况/增益，不碰锁定/伏卧，也不含交战自动检测
		ok(!L.EXPIRABLE_STATUS_IDS.includes("engaged") && !L.EXPIRABLE_STATUS_IDS.includes("lockon") && !L.EXPIRABLE_STATUS_IDS.includes("prone"), "回合结束提醒列表不包含交战、锁定、伏卧");
		const turnActor = mkAutoActor("回合机", true, ["impaired", "slow", "lockon", "prone"]);
		docMap[turnActor.uuid] = turnActor;
		ctx.game.users = { activeGM: { isSelf: true } };
		ctx.game.user.isGM = true;
		chatCreated.length = 0;
		const combatMock = {
			previous: { combatantId: "c1" },
			current: { combatantId: "c2" },
			combatants: [{ id: "c1", name: "回合机", actor: turnActor, token: { uuid: turnActor.uuid } }],
		};
		combatMock.combatants.get = id => combatMock.combatants.find(c => c.id === id);
		await L.onUpdateCombatTurnEnd(combatMock, { turn: 1 }, { direction: 1 });
		const turnCardData = chatCreated.at(-1)?.flags?.["lancer-cn"]?.turnEndClear;
		ok(turnCardData && turnCardData.statuses.join(",") === "impaired,slow", "回合结束提醒卡只列出受损与缓慢，保留锁定与伏卧");
		const turnMsg = mkFlagMsg("turn1", { "lancer-cn": { turnEndClear: turnCardData } });
		let turnRowClick = null, turnHtml = "";
		const turnRoot = { querySelector: sel => (sel === ".message-content" ? { insertAdjacentHTML: (_p, h) => { turnHtml = h; }, querySelector: () => ({ addEventListener: (_t, fn) => { turnRowClick = fn; } }) } : null) };
		L.onRenderChatMessage(turnMsg, [turnRoot]);
		ok(/data-lancer-cn-turn-toggle="impaired"/.test(turnHtml) && /全部清除/.test(turnHtml), "回合结束提醒卡渲染逐项清除与全部清除按钮");
		await turnRowClick({ target: { closest: sel => (sel === "[data-lancer-cn-turn-toggle]" ? { dataset: { lancerCnTurnToggle: "impaired" } } : null) } });
		ok(!turnActor.statuses.has("impaired") && turnActor.statuses.has("slow"), "点击单项清除受损");
		await turnRowClick({ target: { closest: sel => (sel === "[data-lancer-cn-turn-toggle]" ? { dataset: { lancerCnTurnToggle: "impaired" } } : null) } });
		ok(turnActor.statuses.has("impaired"), "误点后再次点击可恢复该状态");
		await turnRowClick({ target: { closest: sel => (sel === "[data-lancer-cn-turn-clear-all]" ? { dataset: { lancerCnTurnClearAll: "1" } } : null) } });
		ok(!turnActor.statuses.has("impaired") && !turnActor.statuses.has("slow") && turnActor.statuses.has("lockon"), "点击全部清除后清掉到期状态，保留锁定");

		// 角色表抗性开关栏
		const resActor = mkAutoActor("抗性机", true, []);
		const resHtml = L.resistancesHTML(resActor);
		ok(/抗性开关/.test(resHtml) && L.RESIST_IDS.every(id => resHtml.includes(`data-lancer-cn-resist="${id}"`)) && resHtml.includes('data-lancer-cn-resist="all"'), "角色表抗性开关栏包含五种抗性与全抗性按钮");
		await L.toggleActorResistance(resActor, "resistance_kinetic");
		ok(resActor.statuses.has("resistance_kinetic"), "单项切换开启抗性");
		await L.toggleActorResistance(resActor, "all");
		ok(L.RESIST_IDS.every(id => resActor.statuses.has(id)), "点击全抗性开启全部五种抗性");
		await L.toggleActorResistance(resActor, "all");
		ok(L.RESIST_IDS.every(id => !resActor.statuses.has(id)), "全部开启时再点全抗性一键全部关闭");

		// ---- 基础动作补齐、擒拿后续对抗与步战驾驶员动作（1.11.0）
		{
			let msgSeq = 1;
			ctx.ChatMessage = {
				getSpeaker: o => ({ actor: o?.actor?.name }),
				create: async d => {
					const m = mkFlagMsg(`v11_${msgSeq++}`, d.flags ?? {}, { isAuthor: true, content: d.content ?? "" });
					m.speaker = d.speaker;
					chatCreated.push(m);
					return m;
				},
			};
			const mkV11Actor = (name, isOwner, initStatuses = [], extra = {}) => {
				const a = mkAutoActor(name, isOwner, initStatuses, extra);
				const flagStore = {};
				a.system.size = extra.size ?? 1;
				a.system.grit = extra.grit ?? 0;
				a.system.mounted = extra.mounted ?? false;
				a.system.pilot = extra.pilot ? { value: extra.pilot } : null;
				a.items = extra.items ?? [];
				a.getFlag = (scope, key) => flagStore?.[scope]?.[key];
				a.setFlag = async (scope, key, val) => { (flagStore[scope] ||= {})[key] = val; };
				a.unsetFlag = async (scope, key) => { if (flagStore[scope]) delete flagStore[scope][key]; };
				const origUpdate = a.update.bind(a);
				a.update = async u => {
					await origUpdate(u);
					if ("system.mounted" in u) a.system.mounted = u["system.mounted"];
				};
				a.updateEmbeddedDocuments = async (_type, arr) => {
					for (const u of arr) {
						const it = a.items.find(x => x.id === u._id);
						if (it && "system.loaded" in u) it.system.loaded = u["system.loaded"];
					}
				};
				return a;
			};

			// 1. 合成肌肉网（FAQ 2fce3f）与体型判定
			const smnMech = mkV11Actor("黑胡子", true, [], {
				size: 1,
				items: [{ id: "smn", name: "合成肌肉网", system: { lid: "ms_synthetic_muscle_netting" } }],
			});
			const halfMech = mkV11Actor("半格SMN", true, [], {
				size: 0.5,
				items: [{ id: "smn2", name: "合成肌肉织网", system: {} }],
			});
			const normalS1 = mkV11Actor("普通S1", true, [], { size: 1 });
			ok(L.effectiveGrappleSize(normalS1, 2, { isGrappler: true }) === 1, "无合成肌肉网时有效擒拿体型等于基础体型");
			ok(L.effectiveGrappleSize(smnMech, 3, { isGrappler: true }) === 3, "合成肌肉网主动擒拿更大目标时视为与目标同体型");
			ok(L.effectiveGrappleSize(smnMech, 1, { isGrappler: true }) === 2, "合成肌肉网主动擒拿同体型或更小目标时视为体型 +1");
			ok(L.effectiveGrappleSize(halfMech, 0.5, { isGrappler: true }) === 1, "体型 1/2 搭载合成肌肉网主动擒拿同体型时提升至体型 1");
			ok(L.effectiveGrappleSize(smnMech, 2, { isGrappler: false }) === 1, "合成肌肉网在被动被擒拿时不放大体型（FAQ 2fce3f）");

			// 2. 擒拿完整生命周期：同体型初始控场（FAQ 0d9e7e）→ 回合结束/稳住阵脚跳过固定（FAQ b0f8e4）→ 争抢主导翻转 → 挣脱平局胜出
			const grapAtt = mkV11Actor("擒拿甲", true, [], { size: 1 });
			const grapDef = mkV11Actor("擒拿乙", true, ["impaired"], { size: 1 });
			docMap["Actor.擒拿甲"] = grapAtt;
			docMap["Scene.s.Token.gAtt"] = { uuid: "Scene.s.Token.gAtt", name: "擒拿甲", actor: grapAtt, object: { id: "tgA", name: "擒拿甲", actor: grapAtt, document: { uuid: "Scene.s.Token.gAtt" } } };
			docMap["Scene.s.Token.gDef"] = { uuid: "Scene.s.Token.gDef", name: "擒拿乙", actor: grapDef, object: { id: "tgD", name: "擒拿乙", actor: grapDef, document: { uuid: "Scene.s.Token.gDef" } } };
			grapAtt.token = { uuid: "Scene.s.Token.gAtt", name: "擒拿甲" };
			grapDef.token = { uuid: "Scene.s.Token.gDef", name: "擒拿乙" };

			const grapMsg = mkFlagMsg("grap1", {
				"lancer-cn": { basicAction: "grapple" },
				lancer: {
					attackData: {
						attackerUuid: "Actor.擒拿甲",
						targets: [{ uuid: "Scene.s.Token.gDef", hit: true, crit: false }],
					},
				},
			});
			await L.onCreateChatMessage(grapMsg, {}, "u1");
			const gs0 = grapMsg.getFlag("lancer-cn", "grappleState");
			ok(gs0?.active === true && gs0.sameSize === true && gs0.controller === "attacker", "同体型擒拿命中：记录激活擒拿，攻击方取得初始控制权");
			ok(grapDef.statuses.has("immobilized") && !grapAtt.statuses.has("immobilized"), "同体型擒拿命中：防御方自动挂上固定，攻击方不固定");
			ok(grapMsg.getFlag("lancer-cn", "appliedStatuses")?.[0]?.statuses?.includes("immobilized"), "擒拿自动挂固定支持撤销记录");
			ok(L.isGrappleImmobilized(grapDef, "Scene.s.Token.gDef") === true && L.isGrappleImmobilized(grapAtt, "Scene.s.Token.gAtt") === false, "isGrappleImmobilized 准确区分受控固定方与主导方");

			// 回合结束清异常与机甲稳住阵脚都不应清掉擒拿造成的固定
			const grapCombat = {
				previous: { combatantId: "cg1" },
				current: { combatantId: "cg2" },
				combatants: [{ id: "cg1", name: "擒拿乙", actor: grapDef, token: { uuid: "Scene.s.Token.gDef" } }],
			};
			grapCombat.combatants.get = id => grapCombat.combatants.find(c => c.id === id);
			await L.onUpdateCombatTurnEnd(grapCombat, { turn: 1 }, { direction: 1 });
			const grapTurnClear = chatCreated.at(-1)?.getFlag?.("lancer-cn", "turnEndClear");
			ok(grapTurnClear?.statuses?.join(",") === "impaired", "回合结束清异常提醒跳过因擒拿控场持续存在的固定，只列受损");

			let stabRan = false;
			const stabSteps = new Map([["applyStabilizeUpdates", async () => { stabRan = true; return true; }]]);
			ctx.game.lancer = { flows: new Map(), flowSteps: stabSteps };
			L.patchLancerFlows();
			await stabSteps.get("applyStabilizeUpdates")({ actor: grapDef, data: { option2: "ClearOwnCond" } });
			ok(stabRan && grapDef.statuses.has("immobilized") && !grapDef.statuses.has("impaired"), "机甲稳住阵脚选择清除状况时保留因擒拿持续的固定（FAQ b0f8e4）");

			// 渲染擒拿卡按钮栏
			let grapBarHtml = "";
			const grapRoot = { querySelector: sel => (sel === ".message-content" ? { insertAdjacentHTML: (_p, h) => { grapBarHtml = h; }, querySelector: () => ({ addEventListener() {} }) } : null) };
			L.onRenderChatMessage(grapMsg, [grapRoot]);
			ok(/data-lancer-cn-grapple="break"/.test(grapBarHtml) && /data-lancer-cn-grapple="control"/.test(grapBarHtml) && /data-lancer-cn-grapple="end"/.test(grapBarHtml), "同体型擒拿卡生成挣脱擒拿、争抢主导与结束擒拿三个按钮");

			// 争抢主导：防御方掷出 17 vs 攻击方 12 → 主导权翻转，攻击方陷入固定、防御方解除固定
			let rollQueue = [17, 12];
			ctx.game.lancer = {
				flows: new Map([
					["StatRollFlow", class {
						constructor(u, d) { this.uuid = u; this.state = { data: { ...d } }; }
						async begin(d) { this.state.data = { ...d, result: { roll: { total: rollQueue.shift() ?? 10 } } }; return true; }
					}],
				]),
				flowSteps: new Map(),
			};
			ctx.canvas = { ...ctx.canvas, tokens: { controlled: [] } };
			const ctrlContestMsg = await L.startGrappleContest(grapMsg, "control", "defender");
			ok(ctrlContestMsg?.getFlag("lancer-cn", "contest")?.kind === "grappleControl", "发起同体型擒拿争抢主导对抗检定卡");
			await L.respondToContest(ctrlContestMsg, "hull");
			const gsFlipped = grapMsg.getFlag("lancer-cn", "grappleState");
			ok(gsFlipped.controller === "defender" && grapAtt.statuses.has("immobilized") && !grapDef.statuses.has("immobilized"), "争抢主导胜出后翻转主导权并自动交换双方的固定状态");

			// 挣脱擒拿（防御方通过角色表 breakGrapple 发起，测试平局 14 vs 14 发起方胜出 → 结束擒拿并解除受控方固定）
			rollQueue = [14, 14];
			const defBreakMsg = await L.beginBasicAction(grapDef, "breakGrapple");
			ok(defBreakMsg?.getFlag("lancer-cn", "contest")?.kind === "grappleBreak", "防御方点角色表挣脱擒拿自动定位当前擒拿并发起 grappleBreak 对抗卡");
			await L.respondToContest(defBreakMsg, "hull");
			ok(grapMsg.getFlag("lancer-cn", "grappleState")?.active === false && !grapAtt.statuses.has("immobilized") && !grapDef.statuses.has("immobilized"), "挣脱擒拿平局判定发起方胜出，自动结束擒拿并解除受控方固定");

			// 3. 晕眩机甲在机体 / 敏捷对抗检定中自动失败
			const stunnedMech = mkV11Actor("晕眩机", true, ["stunned"]);
			const stunHull = await L.rollActorContestStat(stunnedMech, { mode: "stat", statKey: "hull", label: "机体" }, "测试");
			const stunSys = await L.rollActorContestStat(stunnedMech, { mode: "stat", statKey: "sys", label: "系统" }, "测试");
			ok(stunHull.ok && stunHull.autoFail === true && !stunSys.autoFail, "处于晕眩的机甲在机体/敏捷对抗检定中自动失败，系统检定不受自动失败影响");

			// 4. 强化（Bolster）+ StatRollFlow 自动 +2 准度与出卡消耗（取消 HUD 不消耗）
			const bolsterMech = mkV11Actor("支援机", true, []);
			const allyMech = mkV11Actor("受援机", true, []);
			docMap["Actor.受援机"] = allyMech;
			ctx.game.user.targets = new Set([{ uuid: "Actor.受援机", name: "受援机", actor: allyMech, document: { uuid: "Actor.受援机" } }]);
			await L.beginBasicAction(bolsterMech, "bolster");
			ok(allyMech.statuses.has("bolster"), "强化动作对锁定目标施加强化状态");
			ctx.game.user.targets = new Set();

			const statSteps = new Map([
				["initStatRollData", async st => { st.data = { acc_diff: { base: { accuracy: 0 } } }; return true; }],
				["printStatRollCard", async () => true],
			]);
			ctx.game.lancer.flowSteps = statSteps;
			L.patchLancerFlows();
			const bolsterFlowState = { actor: allyMech, data: {} };
			await statSteps.get("initStatRollData")(bolsterFlowState);
			ok(bolsterFlowState.data.acc_diff.base.accuracy === 2 && allyMech.statuses.has("bolster"), "强化状态下发起属性检定/豁免自动预填 +2 准度，且在出卡前若取消不会提前消耗");
			await statSteps.get("printStatRollCard")(bolsterFlowState);
			ok(!allyMech.statuses.has("bolster"), "属性检定/豁免出卡完成后自动消耗强化状态");

			// 5. 躲藏与搜索对抗（胜出自动摘除匿迹）
			const hiddenFoe = mkV11Actor("潜伏敌", true, []);
			await L.beginBasicAction(hiddenFoe, "hide");
			ok(hiddenFoe.statuses.has("hidden"), "躲藏动作施加匿迹状态");
			docMap["Scene.s.Token.hFoe"] = { uuid: "Scene.s.Token.hFoe", name: "潜伏敌", actor: hiddenFoe };
			ctx.game.user.targets = new Set([{ uuid: "Scene.s.Token.hFoe", name: "潜伏敌", actor: hiddenFoe, document: { uuid: "Scene.s.Token.hFoe" } }]);
			rollQueue = [15, 11];
			const searchContest = await L.beginBasicAction(bolsterMech, "search");
			ctx.game.user.targets = new Set();
			ok(searchContest?.getFlag("lancer-cn", "contest")?.kind === "search", "锁定目标执行搜索生成系统 vs 敏捷对抗检定卡");
			await L.respondToContest(searchContest, "agi");
			ok(!hiddenFoe.statuses.has("hidden"), "搜索对抗胜出后自动解除目标的匿迹状态");

			// 6. 受身（Brace）：开启五种抗性 + 下回合开始行动限制提醒 + 一键关闭受身抗性
			const braceMech = mkV11Actor("受身机", true, []);
			docMap["Actor.受身机"] = braceMech;
			await L.beginBasicAction(braceMech, "brace");
			const braceCardMsg = chatCreated.at(-1);
			ok(L.RESIST_IDS.every(id => braceMech.statuses.has(id)) && braceMech.getFlag("lancer-cn", "braced") === true, "受身自动开启五种伤害全抗性并记录下回合受身标记");
			const braceCombat = {
				previous: { combatantId: "cb0" },
				current: { combatantId: "cb1" },
				combatants: [
					{ id: "cb0", name: "路人", actor: normalS1, token: { uuid: normalS1.uuid } },
					{ id: "cb1", name: "受身机", actor: braceMech, token: { uuid: braceMech.uuid } },
				],
			};
			braceCombat.combatants.get = id => braceCombat.combatants.find(c => c.id === id);
			await L.onUpdateCombatTurnEnd(braceCombat, { turn: 1 }, { direction: 1 });
			ok(!braceMech.getFlag("lancer-cn", "braced") && /受身生效 · 本回合行动限制/.test(chatCreated.at(-1)?.content ?? ""), "受身角色下一回合开始时自动发出仅限 1 个快速动作的提醒卡并清除标记");
			await L.clearBraceResistances(braceCardMsg);
			ok(L.RESIST_IDS.every(id => !braceMech.statuses.has(id)) && braceCardMsg.getFlag("lancer-cn", "braceCleared") === true, "点击关闭受身抗性按钮一键清除五种抗性");

			// 7. 起身、脱离、准备、关机/开机、自爆、弃机、上下马
			const postPilot = mkV11Actor("驾驶员甲", true, [], { type: "pilot", mounted: true, hp: 6, hpMax: 6, grit: 2 });
			docMap["Actor.驾驶员甲"] = postPilot;
			const postMech = mkV11Actor("姿态机", true, ["prone", "immobilized", "exposed", "dangerzone", "lockon"], { heat: 5, pilot: postPilot });
			docMap["Actor.姿态机"] = postMech;
			ok((await L.beginBasicAction(postMech, "standUp")) === false && postMech.statuses.has("prone"), "处于固定状态时禁止执行起身解除伏卧");
			postMech.statuses.delete("immobilized");
			ok((await L.beginBasicAction(postMech, "standUp")) === true && !postMech.statuses.has("prone"), "解除固定后执行起身自动移除伏卧");

			await L.beginBasicAction(postMech, "disengage");
			ok(/脱离/.test(chatCreated.at(-1)?.content ?? "") && L.analyzeCard(chatCreated.at(-1)) === null, "脱离发送声明卡且不会误触发自动扫描按钮");
			await L.beginBasicAction(postMech, "prepare", { trigger: "敌方露头", action: "重机枪交火" });
			ok(/敌方露头/.test(chatCreated.at(-1)?.content ?? "") && /重机枪交火/.test(chatCreated.at(-1)?.content ?? ""), "准备动作卡片记录触发条件与准备的快速动作");

			await L.beginBasicAction(postMech, "shutDown");
			ok(postMech.system.heat.value === 0 && !postMech.statuses.has("exposed") && !postMech.statuses.has("dangerzone") && !postMech.statuses.has("lockon") && postMech.statuses.has("shutdown") && postMech.statuses.has("stunned"), "关机清零热度、清除暴露/超温危域/锁定，并挂上关机与晕眩");
			const sdCombat = {
				previous: { combatantId: "cs1" },
				current: { combatantId: "cs2" },
				combatants: [{ id: "cs1", name: "姿态机", actor: postMech, token: { uuid: postMech.uuid } }],
			};
			sdCombat.combatants.get = id => sdCombat.combatants.find(c => c.id === id);
			const beforeSdTurnCount = chatCreated.length;
			await L.onUpdateCombatTurnEnd(sdCombat, { turn: 1 }, { direction: 1 });
			ok(chatCreated.length === beforeSdTurnCount, "处于关机状态时，回合结束不会误提醒清除因关机持续的晕眩");
			await L.beginBasicAction(postMech, "bootUp");
			ok(!postMech.statuses.has("shutdown") && !postMech.statuses.has("stunned"), "开机解除关机与晕眩状态");

			await L.beginBasicAction(postMech, "selfDestruct");
			const sdCardInfo = L.analyzeCard(chatCreated.at(-1));
			ok(sdCardInfo && sdCardInfo.aoeRanges[0]?.type === "Burst" && sdCardInfo.aoeRanges[0]?.val === 2 && sdCardInfo.saves[0]?.key === "agi" && sdCardInfo.saves[0]?.halfOnSuccess === true && sdCardInfo.nonAttackDamage?.damage?.[0]?.val === "4d6", "自爆卡开启自动扫描：自动识别爆发 2 模板、敏捷豁免减半与 4d6 爆炸伤害按钮");

			await L.beginBasicAction(postMech, "eject");
			ok(postMech.statuses.has("impaired") && postPilot.system.mounted === false, "弃机使机甲陷入受损并将关联驾驶员置为下马状态");
			await L.beginBasicAction(postMech, "mountDismount");
			ok(postPilot.system.mounted === true, "上下马切换驾驶员驾驶舱乘坐状态");

			// 8. 驾驶员表注入、昏迷自动监控、步战装填、包扎与骑乘全套交互
			ok(typeof hooks.updateActor === "function", "已注册 updateActor 钩子以实时联动骨架插图、超温危域与驾驶员昏迷");
			const pilotPlaced = [];
			const pilotAnchorCard = { insertAdjacentHTML: (pos, h) => pilotPlaced.push([pos, h]) };
			const pilotSheetRoot = {
				dataset: {},
				querySelectorAll: () => [],
				querySelector: sel => (sel === ".lancer-cn-basic" ? (pilotPlaced.length ? { insertAdjacentHTML: (p, h) => pilotPlaced.push(["sub", p, h]) } : null)
					: sel.includes('[data-flow-type="BasicAttack"]') ? { closest: () => pilotAnchorCard } : null),
			};
			L.onRenderActorSheet({ actor: postPilot }, [pilotSheetRoot]);
			ok(pilotPlaced.length === 1 && /data-lancer-cn-basic="pilotJockey"/.test(pilotPlaced[0][1]) && !pilotPlaced.some(x => String(x).includes("lancer-cn-resist")), "驾驶员表注入步战基础动作卡，且不重复插入机甲抗性栏");

			postPilot.system.hp.value = 0;
			await L.onUpdateActorStatus(postPilot, { system: { hp: { value: 0 } } }, {}, "u1");
			ok(postPilot.statuses.has("downandout"), "驾驶员 HP 归零时自动挂上昏迷（downandout）");

			const loadingGun = { id: "pw1", type: "pilot_weapon", name: "重型签名武器", system: { loaded: false, tags: [{ lid: "tg_loading", is_loading: true }] } };
			const combatKnife = { id: "pw2", type: "pilot_weapon", name: "战术匕首", system: { loaded: false, tags: [] } };
			postPilot.items = [
				loadingGun,
				combatKnife,
				{ id: "sk1", uuid: "Item.sk1", type: "skill", name: "贴身肉搏", system: { lid: "sk_assault", curr_rank: 2 } },
				{ id: "gear1", type: "pilot_gear", name: "修复胶", system: { lid: "pg_corrective", uses: { value: 1, max: 1 } }, async update(u) { if ("system.uses" in u) this.system.uses.value = u["system.uses"]; } },
			];
			await L.beginBasicAction(postPilot, "pilotReload");
			ok(loadingGun.system.loaded === true && combatKnife.system.loaded === false, "驾驶员装填只填装带有装填标签的未装填驾驶员武器");

			// 包扎：使用修复胶唤醒昏迷的队友（1 HP + 解除昏迷），再通过技能检定 10+ 为清醒伤员回复一半最大 HP
			const downedAlly = mkV11Actor("倒地队友", true, ["downandout"], { type: "pilot", hp: 0, hpMax: 8 });
			docMap["Scene.s.Token.pAlly"] = { uuid: "Scene.s.Token.pAlly", name: "倒地队友", actor: downedAlly };
			ctx.game.user.targets = new Set([{ uuid: "Scene.s.Token.pAlly", name: "倒地队友", actor: downedAlly, document: { uuid: "Scene.s.Token.pAlly" } }]);
			await L.beginBasicAction(postPilot, "pilotPatch", { useGear: true });
			ok(downedAlly.system.hp.value === 1 && !downedAlly.statuses.has("downandout") && postPilot.items[3].system.uses.value === 0, "包扎消耗修复胶直接将昏迷驾驶员以 1 HP 唤醒并解除昏迷");

			downedAlly.system.hp.value = 2;
			rollQueue = [12];
			await L.beginBasicAction(postPilot, "pilotPatch", { useGear: false, chosenSpec: { mode: "stat", statKey: "grit", label: "毅力" } });
			ctx.game.user.targets = new Set();
			ok(downedAlly.system.hp.value === 6, "包扎检定 10+ 为清醒驾驶员回复最大 HP 的一半（8 的一半 = +4 → 6 HP）");

			// 骑乘（Jockey）：对抗胜出生成控制卡 → 干扰 / 扯断管线 / 破坏 → 机甲甩脱结束骑乘
			const enemyMech = mkV11Actor("敌方重甲", true, [], { heat: 1 });
			docMap["Scene.s.Token.eMech"] = { uuid: "Scene.s.Token.eMech", name: "敌方重甲", actor: enemyMech, object: { id: "teM", name: "敌方重甲", actor: enemyMech, document: { uuid: "Scene.s.Token.eMech" } } };
			ctx.game.user.targets = new Set([{ uuid: "Scene.s.Token.eMech", name: "敌方重甲", actor: enemyMech, document: { uuid: "Scene.s.Token.eMech" } }]);
			rollQueue = [16, 11];
			const jockeyContest = await L.beginBasicAction(postPilot, "pilotJockey", { chosenSpec: { mode: "stat", statKey: "grit", label: "毅力" } });
			ctx.game.user.targets = new Set();
			ok(jockeyContest?.getFlag("lancer-cn", "contest")?.kind === "jockey", "驾驶员骑乘发起对抗检定卡");
			await L.respondToContest(jockeyContest, "hull");
			const jockeyCtrlMsg = chatCreated.find(m => m.getFlag?.("lancer-cn", "jockeyState")?.active);
			ok(Boolean(jockeyCtrlMsg), "骑乘对抗胜出后自动生成骑乘控制卡");

			await L.executeJockeyEffect(jockeyCtrlMsg, "distract");
			ok(enemyMech.statuses.has("impaired") && enemyMech.statuses.has("slow"), "骑乘·干扰对目标机甲自动施加受损与缓慢");
			await L.executeJockeyEffect(jockeyCtrlMsg, "shred");
			ok(enemyMech.system.heat.value === 3, "骑乘·扯断管线对目标机甲自动结算 2 点热度");
			const jockeyDmgCalls = [];
			ctx.game.lancer.flows.set("DamageRollFlow", class {
				constructor(u, d) { jockeyDmgCalls.push({ uuid: u, data: d }); }
				async begin() { return true; }
			});
			await L.executeJockeyEffect(jockeyCtrlMsg, "damage");
			ok(jockeyDmgCalls.length === 1 && jockeyDmgCalls[0].data.damage[0].val === "4" && jockeyDmgCalls[0].data.damage[0].type === "Kinetic", "骑乘·破坏发起 4 点动能伤害流程");

			rollQueue = [18, 9];
			const shakeContest = await L.startJockeyShakeOff(jockeyCtrlMsg, "agi");
			await L.respondToContest(shakeContest, "pilot", { chosenSpec: { mode: "stat", statKey: "grit", label: "毅力" } });
			ok(jockeyCtrlMsg.getFlag("lancer-cn", "jockeyState")?.active === false, "目标机甲甩脱对抗胜出后自动结束骑乘");

			// ---- 机甲核心协议自动化（1.12.0）
			{
				ok(L.EFFICIENT_FRAME_LIDS.size === 21, "高效（Efficient）核心骨架集合应包含全部 21 台骨架");
				ok(typeof hooks.deleteCombat === "function", "已注册 deleteCombat 钩子用于战斗结束自动返还高效/条件 CP");

				const mkCpMech = (name, frameLid, extra = {}) => {
					const frameItem = {
						id: `fr_${frameLid}`,
						type: "frame",
						name: extra.frameName ?? name,
						system: {
							lid: frameLid,
							core_system: {
								name: extra.cpName ?? `${name}核心`,
								active_name: extra.activeName ?? `${name}协议`,
								active_effect: extra.activeEffect ?? "",
								active_actions: extra.activeActions ?? [],
							},
						},
					};
					const weapons = (extra.weapons ?? []).map((w, idx) => ({
						id: w.id ?? `wp_${idx}`,
						uuid: w.uuid ?? `Actor.${name}.Item.wp_${idx}`,
						type: "mech_weapon",
						name: w.name ?? w.lid,
						system: {
							lid: w.lid,
							size: w.size ?? "Main",
							selected_profile_index: w.profile ?? 0,
							profiles: w.profiles ?? [
								{ name: "档0", type: w.wType ?? "Cannon", range: w.range ?? [{ type: "Range", val: 10 }], damage: [{ type: "Kinetic", val: "1d6" }] },
								{ name: "档1", type: w.wType ?? "Cannon", range: w.range ?? [{ type: "Range", val: 10 }], damage: [{ type: "Energy", val: "2d6" }] },
								{ name: "档2", type: w.wType ?? "Cannon", range: w.range ?? [{ type: "Range", val: 10 }], damage: [{ type: "Energy", val: "3d6" }] },
								{ name: "档3", type: w.wType ?? "Cannon", range: w.range ?? [{ type: "Range", val: 10 }], damage: [{ type: "Energy", val: "4d6" }] },
							],
							get active_profile() { return this.profiles[this.selected_profile_index] ?? this.profiles[0]; },
						},
						async update(u) {
							if ("system.selected_profile_index" in u) this.system.selected_profile_index = u["system.selected_profile_index"];
						},
					}));
					const m = mkV11Actor(name, extra.isOwner ?? true, extra.statuses ?? [], {
						...extra,
						items: [frameItem, ...weapons, ...(extra.extraItems ?? [])],
					});
					m.system.core_energy = extra.coreEnergy ?? 1;
					m.system.core_active = extra.coreActive ?? false;
					m.system.loadout = { frame: { value: frameItem }, limited_bonus: 0 };
					m.effects = [];
					const prevUpd = m.update.bind(m);
					m.update = async u => {
						await prevUpd(u);
						if ("system.core_energy" in u) m.system.core_energy = u["system.core_energy"];
						if ("system.core_active" in u) m.system.core_active = u["system.core_active"];
						if ("system.overshield.value" in u) m.system.overshield.value = u["system.overshield.value"];
						if ("system.burn" in u) m.system.burn = u["system.burn"];
						if ("system.structure.value" in u) m.system.structure.value = u["system.structure.value"];
						if ("system.stress.value" in u) m.system.stress.value = u["system.stress.value"];
						if ("system.repairs.value" in u) m.system.repairs = { ...(m.system.repairs ?? { max: 4 }), value: u["system.repairs.value"] };
					};
					m.createEmbeddedDocuments = async (docType, arr) => {
						if (docType === "ActiveEffect") {
							for (const e of arr) {
								const id = e._id ?? e.id ?? `ae_${m.effects.length + 1}`;
								m.effects.push({ id, _id: id, ...e, getFlag: (sc, k) => e.flags?.[sc]?.[k] });
							}
						}
					};
					const prevUpdEmbed = m.updateEmbeddedDocuments.bind(m);
					m.updateEmbeddedDocuments = async (docType, arr) => {
						if (docType === "ActiveEffect") {
							for (const u of arr) {
								const ex = m.effects.find(e => e.id === u._id || e._id === u._id);
								if (ex) Object.assign(ex, u);
							}
							return;
						}
						return prevUpdEmbed(docType, arr);
					};
					m.deleteEmbeddedDocuments = async (docType, ids) => {
						if (docType === "ActiveEffect") m.effects = m.effects.filter(e => !ids.includes(e.id));
					};
					docMap[m.uuid] = m;
					for (const w of weapons) docMap[w.uuid] = w;
					return m;
				};

				ctx.game.actors = [];

				// 1. consumeCorePower 自动置位 system.core_active + 核心激活卡 actionData 识别与渲染
				const cpSteps = new Map([
					["consumeCorePower", async st => { st.actor.system.core_energy = 0; return true; }],
					["initAttackData", async st => { st.data = st.data || {}; st.data.acc_diff = st.data.acc_diff || { base: { accuracy: 0, difficulty: 0 }, targets: [] }; return true; }],
					["initTechAttackData", async st => { st.data = st.data || {}; st.data.acc_diff = st.data.acc_diff || { base: { accuracy: 0, difficulty: 0 }, targets: st.targets ?? [] }; return true; }],
					["rollAttacks", async st => st.rollFn ? st.rollFn(st) : true],
					["setDamageTags", async () => true],
					["rollReliable", async () => true],
					["rollCritDamage", async () => true],
					["applyStabilizeUpdates", async () => true],
					["updateItemAfterAction", async () => true],
					["initOverchargeData", async () => true],
					["preOverheatRollChecks", async () => true],
					["printOverheatCard", async () => true],
					["initStatRollData", async st => { st.data = st.data || {}; st.data.acc_diff = st.data.acc_diff || { base: { accuracy: 0, difficulty: 0 } }; return true; }],
					["printStatRollCard", async () => true],
				]);
				ctx.game.lancer = { flows: new Map(), flowSteps: cpSteps };
				L.patchLancerFlows();

				const everest = mkCpMech("珠峰1号", "mf_standard_pattern_i_everest");
				ctx.game.actors.push(everest);
				await cpSteps.get("consumeCorePower")({ actor: everest, data: {} });
				ok(everest.system.core_active === true && L.isCoreActiveOn(everest, "mf_standard_pattern_i_everest"), "consumeCorePower 自动将 system.core_active 置为 true 并激活骨架协议状态");

				const coreActMsg = mkFlagMsg("cp_act_1", {
					lancer: {
						actionData: {
							actor: everest.uuid,
							action: { name: "增强出力", activation: "Protocol", core_active: true, detail: "所有攻击、检定和豁免得到+1准度。" },
						},
					},
				});
				const coreInfo = L.analyzeCard(coreActMsg);
				ok(coreInfo?.isCoreActivation === true && coreInfo.frameLid === "mf_standard_pattern_i_everest", "analyzeCard 解析 flags.lancer.actionData 识别机甲核心系统激活卡");
				let coreBarHtml = "";
				const coreMsgRoot = { querySelector: sel => (sel === ".message-content" ? { insertAdjacentHTML: (_p, h) => { coreBarHtml = h; }, querySelector: () => ({ addEventListener() {} }) } : null) };
				L.onRenderChatMessage(coreActMsg, [coreMsgRoot]);
				ok(/增强出力/.test(coreBarHtml) && /data-lancer-cn-cp-act="freeBoost"/.test(coreBarHtml) && /data-lancer-cn-cp-act="sceneEnd"/.test(coreBarHtml), "核心激活卡自动渲染协议状态徽章、专属子动作按钮与场景结束结算按钮");

				// 珠穆朗玛全攻击 / 科技攻击 / 属性豁免自动 +1 准度
				const evAtk = { actor: everest, data: {} };
				await cpSteps.get("initAttackData")(evAtk);
				const evTech = { actor: everest, data: {} };
				await cpSteps.get("initTechAttackData")(evTech);
				const evStat = { actor: everest, data: {} };
				await cpSteps.get("initStatRollData")(evStat);
				ok(evAtk.data.acc_diff.base.accuracy === 1 && evTech.data.acc_diff.base.accuracy === 1 && evStat.data.acc_diff.base.accuracy === 1, "珠穆朗玛「增强出力」激活期间武器攻击、科技攻击与属性检定/豁免均自动预填 +1 准度");

				// 2. 兰开斯特「增压器」盟友 +1 准度、回合开始兰开斯特 +1 热度、晕眩自动断开 + 萨加玛塔战旗抗性与 +1 豁免准度
				const lancaster = mkCpMech("兰开斯特", "mf_lancaster", { heat: 1 });
				const latchedAlly = mkCpMech("受援突击机", "mf_nelson");
				docMap["Scene.s.Token.latched"] = { uuid: "Scene.s.Token.latched", name: "受援突击机", actor: latchedAlly };
				latchedAlly.token = { uuid: "Scene.s.Token.latched", name: "受援突击机" };
				ctx.game.actors.push(lancaster, latchedAlly);
				ctx.game.user.targets = new Set([{ uuid: "Scene.s.Token.latched", name: "受援突击机", actor: latchedAlly, document: { uuid: "Scene.s.Token.latched" } }]);
				await L.activateCorePower(lancaster);
				ctx.game.user.targets = new Set();
				ok(L.cpAttackAccuracyBonus(latchedAlly) === 1 && L.cpStatAccuracyBonus(latchedAlly) === 1, "兰开斯特增压器绑定盟友后，该盟友的攻击与检定/豁免均自动 +1 准度");
				const lancCombat = {
					previous: { combatantId: "cl0" },
					current: { combatantId: "cl1" },
					combatants: [
						{ id: "cl0", name: "受援突击机", actor: latchedAlly, token: { uuid: "Scene.s.Token.latched" } },
						{ id: "cl1", name: "兰开斯特", actor: lancaster, token: { uuid: lancaster.uuid } },
					],
				};
				lancCombat.combatants.get = id => lancCombat.combatants.find(c => c.id === id);
				await L.onUpdateCombatTurnEnd(lancCombat, { turn: 1 }, { direction: 1 });
				ok(lancaster.system.heat.value === 2 && latchedAlly.system.heat.value === 0, "兰开斯特回合开始时自身自动承受 1 点增压器维持热度");
				await L.setActorStatus("Scene.s.Token.latched", "stunned", true);
				ok(!L.getCoreState(lancaster).latchTargetUuid && L.cpAttackAccuracyBonus(latchedAlly) === 0, "兰开斯特或绑定盟友陷入晕眩时自动断开增压器连接");

				const sagarmatha = mkCpMech("萨加玛塔", "mf_sagarmatha");
				const bannerAlly = mkCpMech("战旗友军", "mf_tortuga");
				docMap["Scene.s.Token.banner"] = { uuid: "Scene.s.Token.banner", name: "战旗友军", actor: bannerAlly };
				bannerAlly.token = { uuid: "Scene.s.Token.banner", name: "战旗友军" };
				ctx.game.actors.push(sagarmatha, bannerAlly);
				ctx.game.user.targets = new Set([{ uuid: "Scene.s.Token.banner", name: "战旗友军", actor: bannerAlly, document: { uuid: "Scene.s.Token.banner" } }]);
				await L.activateCorePower(sagarmatha);
				ctx.game.user.targets = new Set();
				ok(L.RESIST_IDS.every(r => bannerAlly.statuses.has(r)) && L.cpStatAccuracyBonus(bannerAlly) === 1, "萨加玛塔「扬起旗帜」为锁定盟友自动开启全伤害抗性并提供 +1 检定/豁免准度");
				const sagCombat = {
					previous: { combatantId: "csg1" },
					current: { combatantId: "csg2" },
					combatants: [
						{ id: "csg1", name: "萨加玛塔", actor: sagarmatha, token: { uuid: sagarmatha.uuid } },
						{ id: "csg2", name: "战旗友军", actor: bannerAlly, token: { uuid: "Scene.s.Token.banner" } },
					],
				};
				sagCombat.combatants.get = id => sagCombat.combatants.find(c => c.id === id);
				await L.onUpdateCombatTurnEnd(sagCombat, { turn: 1 }, { direction: 1 });
				ok(L.isCoreActiveOn(sagarmatha, "mf_sagarmatha"), "萨加玛塔激活当回合结束时战旗仍保持激活（持续至下一回合结束）");
				await L.onUpdateCombatTurnEnd(sagCombat, { turn: 1 }, { direction: 1 });
				ok(!L.isCoreActiveOn(sagarmatha, "mf_sagarmatha") && L.RESIST_IDS.every(r => !bannerAlly.statuses.has(r)), "萨加玛塔下一回合结束时自动解除战旗并清除受旗盟友抗性");

				// 3. 拿破仑「真黑神盾」：非离散伤害强制压至 1（即使暴露+受扰），热度照常、离散不减，且禁止超限
				class MockActorDoc {
					async damageCalc(damage, opts) {
						this._lastDmgCall = { damage, opts, exposedDuringCall: this.system?.statuses?.exposed };
						return { ok: true };
					}
				}
				ctx.CONFIG.Actor = { documentClass: MockActorDoc };
				L.patchTrueblackDamageCalc();
				const napoleon = mkCpMech("拿破仑", "mf_napoleon", { statuses: ["lockon", "exposed", "shredded"], armor: 2 });
				napoleon.system.statuses.exposed = true;
				Object.setPrototypeOf(napoleon, MockActorDoc.prototype);
				await L.activateCorePower(napoleon);
				ok(!napoleon.statuses.has("lockon"), "拿破仑启动真黑神盾时自动清除现有锁定");
				const tbPrevNorm = L.previewDamageCalc(napoleon, [{ type: "Kinetic", val: 14 }, { type: "Heat", val: 4 }], {});
				const tbPrevBurn = L.previewDamageCalc(napoleon, [{ type: "Burn", val: 6 }], {});
				const tbPrevPara = L.previewDamageCalc(napoleon, [{ type: "Kinetic", val: 10 }], { paracausal: true });
				ok(tbPrevNorm.hpLoss === 1 && tbPrevNorm.heatGain === 4, "真黑神盾预览：即使暴露+受扰，非离散伤害仍强制压至 1 HP，热度照常承受 4 点");
				ok(tbPrevBurn.hpLoss === 1 && tbPrevBurn.burnGain === 1, "真黑神盾预览：非离散燃烧伤害同样压至 1 点");
				ok(tbPrevPara.hpLoss === 20, "真黑神盾预览：离散（无法减免）伤害不受真黑神盾压缩（含暴露翻倍为 20）");
				await napoleon.damageCalc({ Kinetic: 15, Energy: 0, Explosive: 0, Burn: 0, Heat: 3, Variable: 0 }, {});
				ok(napoleon._lastDmgCall.damage.Kinetic === 1 && napoleon._lastDmgCall.damage.Heat === 3 && napoleon._lastDmgCall.opts.ap === true && napoleon._lastDmgCall.exposedDuringCall === false && napoleon.system.statuses.exposed === true, "真黑神盾拦截 Actor.damageCalc：非离散伤害压为 1（临时屏蔽暴露翻倍），热度保留原值");
				ok((await cpSteps.get("initOverchargeData")({ actor: napoleon, data: {} })) === false, "真黑神盾激活期间拦截禁止执行超限");

				// 4. 珠穆朗玛II「广域编码脉冲」：科技攻击无视隐形（-1），命中挂受损+缓慢，未命中也自动挂受损
				const chomo = mkCpMech("珠峰II", "mf_chomolungma");
				chomo._lancerCnWidePulse = true;
				const invisTad = { plugins: { invisibility: { data: 1 } } };
				await cpSteps.get("initTechAttackData")({ actor: chomo, targets: [invisTad], data: null });
				delete chomo._lancerCnWidePulse;
				ok(invisTad.plugins.invisibility.data === -1, "广域编码脉冲在 TechAttackFlow 中自动将目标隐形插件设为无视（-1）");
				const pulseHitFoe = mkV11Actor("脉冲命中敌", true, []);
				const pulseMissFoe = mkV11Actor("脉冲未中敌", true, []);
				docMap["Scene.s.Token.pHit"] = { uuid: "Scene.s.Token.pHit", name: "脉冲命中敌", actor: pulseHitFoe };
				docMap["Scene.s.Token.pMiss"] = { uuid: "Scene.s.Token.pMiss", name: "脉冲未中敌", actor: pulseMissFoe };
				const pulseMsg = mkFlagMsg("pulse_1", {
					"lancer-cn": { cpAttack: { kind: "chomolungmaPulse" } },
					lancer: {
						attackData: {
							attackerUuid: chomo.uuid,
							invade: true,
							targets: [
								{ uuid: "Scene.s.Token.pHit", hit: true, crit: false },
								{ uuid: "Scene.s.Token.pMiss", hit: false, crit: false },
							],
						},
					},
				});
				await L.onCreateChatMessage(pulseMsg, {}, "u1");
				ok(pulseHitFoe.statuses.has("impaired") && pulseHitFoe.statuses.has("slow") && pulseMissFoe.statuses.has("impaired") && !pulseMissFoe.statuses.has("slow"), "广域编码脉冲命中施加受损+缓慢，未命中目标也自动施加受损");

				// 5. 多模式核心武器与充能：谢尔曼 ZF4、卡利班剥皮者、狼人狼嚎（priority 15 + 毁坏利爪）、雷利雷神 4 发 AP 受扰、巴巴罗萨末日骰、白巫蛾铁磁装甲
				const sherman = mkCpMech("谢尔曼", "mf_sherman", {
					weapons: [{ lid: "mw_sherman_integrated", profile: 0 }],
				});
				await L.activateCorePower(sherman);
				ok(sherman.items[1].system.selected_profile_index === 3 && L.getCoreState(sherman).counterValue === 4, "谢尔曼激活核心时 ZF4 固态核心炮立即 +3 充能升至 4 阶（档位 3）");
				await cpSteps.get("updateItemAfterAction")({ actor: sherman, item: sherman.items[1], data: {} });
				ok(sherman.items[1].system.selected_profile_index === 0 && L.getCoreState(sherman).counterValue === 1, "谢尔曼发射 ZF4 后自动重置回 1 阶充能（档位 0）");
				await cpSteps.get("applyStabilizeUpdates")({ actor: sherman, data: { option2: "Reload" } });
				ok(sherman.items[1].system.selected_profile_index === 2 && L.getCoreState(sherman).counterValue === 3, "谢尔曼核心激活期间执行稳住阵脚自动获得 +2 充能（1 → 3 阶）");

				const caliban = mkCpMech("卡利班", "mf_caliban", {
					weapons: [{ lid: "mw_caliban_integrated", profile: 0 }],
				});
				await L.activateCorePower(caliban);
				ok(caliban.items[1].system.selected_profile_index === 1, "卡利班激活自动锁喉时切换内建霰弹枪至核心档位（profile 1）");
				await L.deactivateCoreEffect(caliban);
				ok(caliban.items[1].system.selected_profile_index === 0, "卡利班结束核心时恢复内建霰弹枪默认档位（profile 0）");

				const lycan = mkCpMech("狼人", "mf_lycan", {
					structure: 2,
					weapons: [{ lid: "mw_integrated_shock_claws", profile: 0 }],
				});
				ctx.game.actors.push(lycan);
				await L.activateCorePower(lycan);
				ok(lycan.effects.length === 1 && lycan.effects[0].changes.some(c => c.key === "system.speed" && c.value === "6" && c.priority === 15) && lycan.items[1].system.selected_profile_index === 2, "狼人激活狼嚎注入 priority 15 基础护甲0/基础速度6 ActiveEffect，且结构 <= 2 时自动切为毁坏利爪（profile 2）");

				const whiteWitch = mkCpMech("白巫蛾", "mf_white_witch");
				await L.activateCorePower(whiteWitch);
				for (let i = 0; i < 3; i++) await L.executeCoreAction(whiteWitch, "whiteWitchGain2");
				ok(L.getCoreState(whiteWitch).counterValue === 6 && whiteWitch.statuses.has("immobilized") && whiteWitch.effects.some(e => e.changes?.[0]?.value === "6"), "白巫蛾超激活叠甲 3 次（每次 +2）叠至 +6 护甲并自动陷入固定");
				await L.executeCoreAction(whiteWitch, "whiteWitchBurst");
				ok(L.getCoreState(whiteWitch).counterValue === 0 && !whiteWitch.statuses.has("immobilized"), "白巫蛾释放超激活铁磁爆发后护甲归零并自动解除叠甲固定");

				const raleigh = mkCpMech("雷利", "mf_raleigh", {
					weapons: [{ lid: "mw_raleigh_integrated", profile: 0 }],
				});
				await L.activateCorePower(raleigh);
				const ralCombat = {
					previous: { combatantId: "cr1" },
					current: { combatantId: "cr2" },
					combatants: [{ id: "cr1", name: "雷利", actor: raleigh, token: { uuid: raleigh.uuid } }],
				};
				ralCombat.combatants.get = id => ralCombat.combatants.find(c => c.id === id);
				await L.onUpdateCombatTurnEnd(ralCombat, { turn: 1 }, { direction: 1 });
				await L.onUpdateCombatTurnEnd(ralCombat, { turn: 1 }, { direction: 1 });
				ok(L.getCoreState(raleigh).counterValue === 4, "雷利未发射雷神之锤的回合结束时每次自动装填 2 发弹药（0 → 2 → 4）");
				const ralTarget = mkV11Actor("雷神靶机", true, []);
				docMap["Scene.s.Token.ralT"] = { uuid: "Scene.s.Token.ralT", name: "雷神靶机", actor: ralTarget, object: { id: "trT", name: "雷神靶机", actor: ralTarget, document: { uuid: "Scene.s.Token.ralT" } } };
				const ralAtkMsg = mkFlagMsg("ral_atk", {
					"lancer-cn": { cpAttack: { kind: "raleighMjolnir", chambers: 4 } },
					lancer: {
						attackData: {
							attackerUuid: raleigh.uuid,
							targets: [{ uuid: "Scene.s.Token.ralT", total: 18, hit: true, crit: false }],
						},
					},
				});
				await L.onCreateChatMessage(ralAtkMsg, {}, "u1");
				ok(ralTarget.statuses.has("shredded"), "雷利发射 4 发或以上雷神之锤命中时自动对目标施加离散（shredded）");
				const ralDmgCalls = [];
				ctx.game.lancer.flows.set("DamageRollFlow", class {
					constructor(u, d) { ralDmgCalls.push(d); }
					async begin() { return true; }
				});
				await L.rollBasicDamage(ralAtkMsg, null, ralAtkMsg.getFlag("lancer-cn", "cpAttack"));
				ok(ralDmgCalls.length === 1 && ralDmgCalls[0].damage[0].val === "16" && ralDmgCalls[0].ap === true, "雷利 4 发齐射掷伤害自动按 4×4 = 16 动能且附带穿甲（AP）结算");

				const barbarossa = mkCpMech("巴巴罗萨", "mf_barbarossa", {
					weapons: [{ lid: "mw_barbarossa_integrated", profile: 0 }],
				});
				ctx.game.actors.push(barbarossa);
				await L.activateCorePower(barbarossa);
				const barbCombat = {
					previous: { combatantId: "cb0" },
					current: { combatantId: "cb1" },
					combatants: [
						{ id: "cb0", name: "前序机", actor: normalS1, token: { uuid: normalS1.uuid } },
						{ id: "cb1", name: "巴巴罗萨", actor: barbarossa, token: { uuid: barbarossa.uuid } },
					],
				};
				barbCombat.combatants.get = id => barbCombat.combatants.find(c => c.id === id);
				await L.onUpdateCombatTurnEnd(barbCombat, { turn: 1 }, { direction: 1 });
				ok(L.getCoreState(barbarossa).counterValue === 3 && barbarossa.items[1].system.selected_profile_index === 1, "巴巴罗萨回合开始末日骰自动递减（4 → 3）并同步末日导轨档位");
				await L.setActorStatus(barbarossa, "jammed", true);
				ok(L.getCoreState(barbarossa).counterValue === 4 && barbarossa.items[1].system.selected_profile_index === 0, "巴巴罗萨陷入受扰时末日骰自动重置回 4（无法发射档位）");

				// 6. 吉尔伽美什护盾净化、成吉思 TBK 免除过热、蝎尾狮热度/能量充能、牛头怪迷宫递减难度、炎魔不可清受扰、鬼面蛾死印暴击加成、因帕卡伊擒拿体型
				const gilgamesh = mkCpMech("吉尔伽美什", "mf_gilgamesh", { grit: 3, statuses: ["impaired", "exposed", "prone"] });
				await L.activateCorePower(gilgamesh);
				ok(gilgamesh.system.overshield.value === 7 && !gilgamesh.statuses.has("impaired") && !gilgamesh.statuses.has("exposed") && !gilgamesh.statuses.has("prone"), "吉尔伽美什启动外骨骼扩容清除状况/暴露/伏卧并获得毅力+4（7 点）护盾");

				const genghis = mkCpMech("成吉思", "mf_genghis", { heat: 8, statuses: ["dangerzone"] });
				await L.activateCorePower(genghis);
				const tbkRes = await cpSteps.get("preOverheatRollChecks")({ actor: genghis, data: {} });
				ok(tbkRes === false && genghis.system.heat.value === 0 && !genghis.statuses.has("dangerzone") && !L.getCoreState(genghis).tbkArmed, "成吉思 TBK 持续套件自动拦截首次过热压力检定、排空全部热度并生成爆发 3 烟云卡");

				const manticore = mkCpMech("蝎尾狮", "mf_manticore", { heat: 1 });
				Object.setPrototypeOf(manticore, MockActorDoc.prototype);
				await L.activateCorePower(manticore);
				manticore.system.heat.value = 3;
				await L.onUpdateActorStatus(manticore, { system: { heat: { value: 3 } } }, {}, "u1");
				await manticore.damageCalc({ Kinetic: 0, Energy: 4, Explosive: 0, Burn: 0, Heat: 0, Variable: 0 }, {});
				ok(L.getCoreState(manticore).counterValue === 3, "蝎尾狮受到热度与能量伤害时破灭充能骰分别自动 +1（1 → 2 → 3）");

				const minotaur = mkCpMech("牛头怪", "mf_minotaur", { save: 13 });
				const mazeVictim = mkV11Actor("迷宫受困者", true, []);
				docMap["Scene.s.Token.mazeV"] = { uuid: "Scene.s.Token.mazeV", name: "迷宫受困者", actor: mazeVictim };
				const mazeModsSeen = [];
				ctx.game.lancer.flows.set("StatRollFlow", class {
					constructor(u, d) { this.uuid = u; this.state = { actor: mazeVictim, data: { ...d } }; }
					async begin(d) {
						this.state.data = { ...d, acc_diff: { base: { accuracy: 0, difficulty: 0 } } };
						await cpSteps.get("initStatRollData")(this.state);
						mazeModsSeen.push({ ...this.state.data.acc_diff.base });
						this.state.data.result = { roll: { total: rollQueue.shift() ?? 10 } };
						return true;
					}
				});
				const mazeMsg = await L.createMazeCard(minotaur, docMap["Scene.s.Token.mazeV"]);
				ok(mazeVictim.statuses.has("stunned") && mazeMsg.getFlag("lancer-cn", "mazeState")?.netDiff === 3, "牛头怪「迷宫」自动对目标施加晕眩并初始化 +3 难度系统豁免卡");
				rollQueue = [9, 15];
				await L.attemptMazeSave(mazeMsg);
				ok(mazeVictim.statuses.has("stunned") && mazeMsg.getFlag("lancer-cn", "mazeState")?.netDiff === 2 && mazeModsSeen[0].difficulty === 3, "迷宫首次系统豁免自动带入 +3 难度，失败后下次修正递减为 +2 难度");
				await L.attemptMazeSave(mazeMsg);
				ok(!mazeVictim.statuses.has("stunned") && mazeMsg.getFlag("lancer-cn", "mazeState")?.active === false && mazeModsSeen[1].difficulty === 2, "迷宫系统豁免通过后自动解除目标晕眩并归档迷宫卡");

				const balor = mkCpMech("炎魔", "mf_balor", { statuses: ["impaired"] });
				await L.activateCorePower(balor);
				await setActorStatusCompat(balor, "shredded", true);
				async function setActorStatusCompat(a, st, on) { await L.setActorStatus(a, st, on); }
				await cpSteps.get("applyStabilizeUpdates")({ actor: balor, data: { option2: "ClearOwnCond" } });
				ok(balor.statuses.has("shredded") && !balor.statuses.has("impaired"), "炎魔虫巢狂乱持续期间稳住阵脚不会误清不可移除的离散（shredded），只清其他状况");

				const deathsHead = mkCpMech("鬼面蛾", "mf_deaths_head", {
					weapons: [{ lid: "mw_railgun", size: "Heavy", wType: "Rifle", range: [{ type: "Range", val: 20 }] }],
				});
				const dhVictim = mkV11Actor("死印目标", true, []);
				docMap["Scene.s.Token.dhV"] = { uuid: "Scene.s.Token.dhV", name: "死印目标", actor: dhVictim };
				await L.activateCorePower(deathsHead);
				ctx.game.user.targets = new Set([{ uuid: "Scene.s.Token.dhV", name: "死印目标", actor: dhVictim, document: { uuid: "Scene.s.Token.dhV" } }]);
				await L.executeCoreAction(deathsHead, "deathsHeadMark");
				ctx.game.user.targets = new Set();
				ok(deathsHead.statuses.has("immobilized") && L.getCoreState(deathsHead).markTargetUuid === "Scene.s.Token.dhV", "鬼面蛾发动死印锁定目标并使自身陷入固定");
				ctx.Roll = class { constructor(f) { this.formula = f; } async evaluate() { this.total = this.formula === "3d6" ? 12 : 4; return this; } async getTooltip() { return ""; } };
				const dhCritState = {
					actor: deathsHead,
					item: deathsHead.items[1],
					data: {
						has_crit_hit: true,
						damage: [{ type: "Kinetic", val: "2d6" }],
						crit_damage_results: [],
						targets: [{ target: { uuid: "Scene.s.Token.dhV" }, crit: true, half_damage: false, damage: [{ type: "Kinetic", amount: 9 }] }],
					},
				};
				await cpSteps.get("rollCritDamage")(dhCritState);
				ok(dhCritState.data.targets[0].damage.some(d => d.amount === 12), "鬼面蛾重型远程武器对无掩护死印目标会心时自动追加 +3d6 死印额外暴击伤害");

				// 7. 佩玛达远程净准度上限为 0、柔剑 18+ 暴击与未命中返还 CP、夹竹桃蛾重型会心离散+排热+回合末停用保留高效、夜刀蛾完美射击离散+可靠3、因帕卡伊擒拿体型
				const pemada = mkCpMech("佩玛达", "mf_ch_pemada");
				await L.activateCorePower(pemada);
				const pemTad = { target: { actor: pemada }, accuracy: 3, difficulty: 1, total: 2 };
				await cpSteps.get("rollAttacks")({ actor: everest, data: { attack_type: "Ranged", acc_diff: { targets: [pemTad] } } });
				ok(pemTad.difficulty === 3 && pemTad.total === 0, "佩玛达折光棱镜将针对其的远程攻击净准度（+2）自动抵消压至 0");

				const jouken = mkCpMech("柔剑", "mf_ext_jouken");
				await L.activateCorePower(jouken);
				jouken._lancerCnCrit18 = true;
				const jkState = { actor: jouken, data: { hit_results: [{ total: 18, hit: true, crit: false }] } };
				await cpSteps.get("rollAttacks")(jkState);
				delete jouken._lancerCnCrit18;
				ok(jkState.data.hit_results[0].crit === true && jkState.data.has_crit_hit === true, "柔剑亲和力中断将 18+ 攻击检定自动升级为会心一击");
				const jkMissMsg = mkFlagMsg("jk_miss", {
					"lancer-cn": { cpAttack: { kind: "joukenInterrupt" } },
					lancer: {
						attackData: {
							attackerUuid: jouken.uuid,
							targets: [{ uuid: "Scene.s.Token.pMiss", hit: false, crit: false }],
						},
					},
				});
				await L.onCreateChatMessage(jkMissMsg, {}, "u1");
				ok(jouken.system.core_energy === 1 && !L.getCoreState(jouken).pendingRefund, "柔剑亲和力中断未命中任何目标时立即自动返还 1 CP 并清除待结算标记（不重复返还）");

				const oleander = mkCpMech("夹竹桃蛾", "mf_ext_oleander", {
					heat: 5,
					weapons: [{ lid: "mw_hmg", size: "Heavy", wType: "Cannon", range: [{ type: "Range", val: 8 }] }],
				});
				ctx.game.actors.push(oleander);
				await L.activateCorePower(oleander);
				const olFoe = mkV11Actor("夹竹桃靶", true, []);
				docMap["Scene.s.Token.olF"] = { uuid: "Scene.s.Token.olF", name: "夹竹桃靶", actor: olFoe };
				const olAtkMsg = mkFlagMsg("ol_atk", {
					lancer: {
						attackData: {
							attackerUuid: oleander.uuid,
							attackerItemUuid: oleander.items[1].uuid,
							targets: [{ uuid: "Scene.s.Token.olF", hit: true, crit: true }],
						},
					},
				});
				await L.onCreateChatMessage(olAtkMsg, {}, "u1");
				ok(oleander.system.heat.value === 3 && olFoe.statuses.has("prone") && olAtkMsg.getFlag("lancer-cn", "cpDamageMod")?.oleanderCritParacausal === true, "夹竹桃蛾全系统已上线期间重型远程攻击冷却 2 热度、暴击击倒目标并标记会心离散伤害");
				const olCritState = {
					actor: oleander,
					item: oleander.items[1],
					data: {
						has_crit_hit: true,
						lancerCnDamageMod: olAtkMsg.getFlag("lancer-cn", "cpDamageMod"),
						targets: [
							{ crit: true, damage: [{ type: "Kinetic", amount: 10 }] },
							{ crit: false, damage: [{ type: "Kinetic", amount: 6 }] },
						],
					},
				};
				await cpSteps.get("rollCritDamage")(olCritState);
				ok(olCritState.data.targets[0].paracausal === true && !olCritState.data.targets[1].paracausal, "夹竹桃蛾只将会心命中的目标伤害转为离散（普通命中不转离散）");
				const olCombat = {
					previous: { combatantId: "co1" },
					current: { combatantId: "co2" },
					combatants: [{ id: "co1", name: "夹竹桃蛾", actor: oleander, token: { uuid: oleander.uuid } }],
				};
				olCombat.combatants.get = id => olCombat.combatants.find(c => c.id === id);
				await L.onUpdateCombatTurnEnd(olCombat, { turn: 1 }, { direction: 1 });
				ok(!L.isCoreActiveOn(oleander, "mf_ext_oleander") && L.getCoreState(oleander).pendingRefund === "efficient", "夹竹桃蛾回合结束时自动停用持续效果，但保留高效返还标记至场景结束");

				const nightCutter = mkCpMech("夜刀蛾", "mf_ext_night_cutter", {
					weapons: [{ lid: "mw_amr", size: "Heavy", wType: "Rifle", range: [{ type: "Range", val: 20 }] }],
				});
				await L.activateCorePower(nightCutter);
				const ncMissFoe = mkV11Actor("夜刀未中靶", true, ["lockon"]);
				docMap["Scene.s.Token.ncM"] = { uuid: "Scene.s.Token.ncM", name: "夜刀未中靶", actor: ncMissFoe };
				const ncAtkMsg = mkFlagMsg("nc_atk", {
					lancer: {
						attackData: {
							attackerUuid: nightCutter.uuid,
							attackerItemUuid: nightCutter.items[1].uuid,
							targets: [{ uuid: "Scene.s.Token.ncM", hit: false, crit: false, setConditions: { lockon: false } }],
						},
					},
				});
				await L.onCreateChatMessage(ncAtkMsg, {}, "u1");
				const ncDmgMod = ncAtkMsg.getFlag("lancer-cn", "cpDamageMod");
				ok(ncMissFoe.statuses.has("impaired") && ncDmgMod?.paracausal === true && ncDmgMod?.minReliable === 3, "夜刀蛾完美射击消耗锁定攻击时赋予离散+可靠3，且未命中目标自动陷入受损");
				const ncRelState = { actor: nightCutter, data: { lancerCnDamageMod: ncDmgMod, reliable: false, reliable_val: 0, targets: [{}] } };
				await cpSteps.get("rollReliable")(ncRelState);
				ok(ncRelState.data.paracausal === true && ncRelState.data.reliable === true && ncRelState.data.reliable_val === 3, "夜刀蛾完美射击在 DamageRollFlow 中自动注入离散与可靠 3 保底伤害");

				const empakaai = mkCpMech("因帕卡伊", "mf_Empakaai_alt_blackbeard", { size: 1 });
				await L.activateCorePower(empakaai);
				ok(L.effectiveGrappleSize(empakaai, 3, { isGrappler: false }) === 4, "因帕卡伊「骨髓之锚」激活时无论攻防均视为比擒拿对手体型大 1（面对体型 3 视为体型 4）");

				// 8. 场景结束（onDeleteCombat）与全面维修（onFullRepair）CP 自动返还验证
				const enkiduNoKill = mkCpMech("恩奇都未处决", "mf_tokugawa_alt_enkidu");
				const enkiduKilled = mkCpMech("恩奇都已处决", "mf_tokugawa_alt_enkidu");
				await L.activateCorePower(enkiduNoKill);
				await L.activateCorePower(enkiduKilled);
				const bifurcateTarget = mkV11Actor("残血敌机", true, [], { structure: 1, hp: 5 });
				docMap["Scene.s.Token.bifT"] = { uuid: "Scene.s.Token.bifT", name: "残血敌机", actor: bifurcateTarget };
				ctx.game.user.targets = new Set([{ uuid: "Scene.s.Token.bifT", name: "残血敌机", actor: bifurcateTarget, document: { uuid: "Scene.s.Token.bifT" } }]);
				await L.executeCoreAction(enkiduKilled, "enkiduBifurcate");
				ctx.game.user.targets = new Set();
				ok(bifurcateTarget.statuses.has("downandout") && L.getCoreState(enkiduKilled).enkiduDestroyedAny === true, "恩奇都「双分断」对 ≤1 结构且 ≤7 HP 目标一键处决并记录已处决");

				const barbFired = mkCpMech("巴巴罗萨已开火", "mf_barbarossa", { weapons: [{ lid: "mw_barbarossa_integrated", profile: 1 }] });
				await L.activateCorePower(barbFired);
				await cpSteps.get("updateItemAfterAction")({ actor: barbFired, item: barbFired.items[1], data: {} });

				await L.onDeleteCombat({
					combatants: [
						{ actor: everest },       // 非高效 → 保持 0 CP
						{ actor: lycan },         // 高效持续 → 返还 1 CP 并清狼嚎 ActiveEffect
						{ actor: oleander },      // 高效短效（已于回合末解除激活） → 仍返还 1 CP
						{ actor: barbarossa },    // 未发射末日导轨 → 返还 1 CP
						{ actor: barbFired },     // 已发射末日导轨 → 保持 0 CP
						{ actor: enkiduNoKill },  // 未用双分断摧毁敌人 → 返还 1 CP
						{ actor: enkiduKilled },  // 已用双分断摧毁敌人 → 保持 0 CP
					],
				});
				ok(everest.system.core_energy === 0 && !everest.system.core_active, "场景结束：普通核心机甲关闭持续效果且不返还 CP");
				ok(lycan.system.core_energy === 1 && lycan.effects.length === 0, "场景结束：高效机甲（狼人）自动返还 1 CP 并清理临时 ActiveEffect");
				ok(oleander.system.core_energy === 1, "场景结束：已在回合末结束持续效果的高效机甲（夹竹桃蛾）仍准确返还 1 CP");
				ok(barbarossa.system.core_energy === 1 && barbFired.system.core_energy === 0, "场景结束：巴巴罗萨仅在本场景未发射末日导轨时返还 1 CP");
				ok(enkiduNoKill.system.core_energy === 1 && enkiduKilled.system.core_energy === 0, "场景结束：恩奇都仅在本场景未以双分断处决敌人时返还 1 CP");

				await L.onFullRepair({ state: { actor: everest } }, true);
				ok(everest.system.core_energy === 1, "全面维修后普通机甲核心能量回满至 1 CP");

				// 9. 机甲表核心协议控制栏注入与按钮点击（飞马巫沙布提万物枪 3 次/轮 + 新轮重置）
				const pegasus = mkCpMech("天马", "mf_pegasus");
				await L.activateCorePower(pegasus);
				const pegInjected = [];
				const coreWrapEl = { insertAdjacentHTML: (pos, h) => pegInjected.push([pos, h]) };
				const pegCpBtn = { dataset: { lancerCnCpAct: "pegasusOmnigun" }, onclick: null };
				const pegSheetRoot = {
					dataset: {},
					querySelectorAll: sel => (sel.includes("[data-lancer-cn-cp-act]") ? [pegCpBtn] : []),
					querySelector: sel => (sel.includes(".core-wrapper") ? coreWrapEl : null),
				};
				L.onRenderActorSheet({ actor: pegasus }, [pegSheetRoot]);
				ok(pegInjected.length === 1 && /lancer-cn-core-bar/.test(pegInjected[0][1]) && /pegasusOmnigun/.test(pegInjected[0][1]) && typeof pegCpBtn.onclick === "function", "机甲表在核心激活期间自动注入核心协议控制栏并绑定子动作按钮");
				await L.onSheetButton({ actor: pegasus }, pegCpBtn);
				ok(L.getCoreState(pegasus).counterValue === 2, "机甲表点击万物枪按钮自动扣减本轮次数（3 → 2）并发起 1 点穿甲离散伤害");
				await L.onUpdateCombatTurnEnd({ combatants: [{ actor: pegasus }] }, { round: 2 }, { direction: 1 });
				ok(L.getCoreState(pegasus).counterValue === 3, "战斗进入新一轮时天马万物枪次数自动恢复至 3 / 3");

				// ---- 武器与改装、科技与入侵系统、驾驶员全天赋与战斗核心奖励自动化（1.13.0）
				{
					const mkPilot = (name, { talents = [], coreBonuses = [], grit = 2, activeMech = null } = {}) => {
						const tItems = talents.map(([lid, rank, extraSys = {}], i) => ({
							id: `tal_${i}`,
							uuid: `Actor.${name}.Item.tal_${i}`,
							type: "talent",
							name: extraSys.name ?? lid,
							is_talent: () => true,
							system: { lid, curr_rank: rank, ranks: extraSys.ranks ?? [], actions: extraSys.actions ?? [], ...extraSys },
						}));
						const cbItems = coreBonuses.map((lid, i) => ({
							id: `cb_${i}`,
							uuid: `Actor.${name}.Item.cb_${i}`,
							type: "core_bonus",
							name: lid,
							system: { lid },
						}));
						const p = mkV11Actor(name, true, [], { type: "pilot", grit, items: [...tItems, ...cbItems] });
						p.itemTypes = { talent: tItems, core_bonus: cbItems };
						p.system.active_mech = { value: activeMech };
						docMap[p.uuid] = p;
						for (const it of p.items) { it.actor = p; it.parent = p; docMap[it.uuid] = it; }
						return p;
					};

					const attachPilot = (mech, pilotOpts) => {
						const p = mkPilot(`${mech.name}_驾驶员`, { ...pilotOpts, activeMech: mech });
						mech.system.pilot = { value: p, id: p.id };
						return p;
					};

					const v13Steps = new Map([
						["consumeCorePower", async st => { st.actor.system.core_energy = 0; return true; }],
						["initAttackData", async st => {
							st.data = st.data || {};
							st.data.acc_diff = st.data.acc_diff || { base: { accuracy: 0, difficulty: 0 }, weapon: { engaged: Boolean(st.engaged), inaccurate: Boolean(st.inaccurate), arcing: false, thrown: Boolean(st.item?.system?.active_profile?.all_tags?.some?.(t => t?.lid === "tg_thrown" || t?.is_thrown)), seeking: false }, targets: st.targets ?? [] };
							return true;
						}],
						["setAttackTags", async st => {
							st.data = st.data || {};
							st.data.tags = st.data.tags || (st.item?.system?.active_profile?.all_tags ?? st.item?.system?.tags ?? []);
							return true;
						}],
						["initTechAttackData", async st => {
							st.data = st.data || {};
							if (st.item?.type === "npc_feature" && st.actor?.type === "npc") {
								// 精确复现系统原生 tech.ts:137 缺少括号的表达式
								const tierIdx = st.item.system.tier_override || st.actor.system.tier - 1;
								const acc = st.item.system.accuracy?.[tierIdx] ?? 0;
								st.data.grit = st.item.system.attack_bonus?.[tierIdx] ?? 0;
								st.data.acc_diff = st.data.acc_diff || {
									base: { grit: st.data.grit, accuracy: acc > 0 ? acc : 0, difficulty: acc < 0 ? -acc : 0 },
									targets: st.targets ?? [],
								};
								return true;
							}
							st.data.acc_diff = st.data.acc_diff || { base: { accuracy: 0, difficulty: 0 }, targets: st.targets ?? [] };
							return true;
						}],
						["printTechAttackCard", async st => {
							const m = mkFlagMsg(`tech_${Date.now()}_${Math.random()}`, {
								lancer: {
									attackData: {
										attackerUuid: st.actor.uuid,
										attackerItemUuid: st.item?.uuid ?? null,
										invade: Boolean(st.data?.invade),
										targets: st.cardTargets ?? [],
									},
								},
							}, { content: st.cardHtml ?? "" });
							m.updateSource = u => {
								for (const [k, v] of Object.entries(u)) {
									const segs = k.split(".");
									let cur = m;
									for (let i = 0; i < segs.length - 1; i++) cur = (cur[segs[i]] ||= {});
									cur[segs.at(-1)] = v;
								}
							};
							L.onPreCreateBasicCard(m);
							await L.onCreateChatMessage(m, {}, "u1");
							st._card = m;
							return true;
						}],
						["printAttackCard", async st => {
							const m = mkFlagMsg(`watk_${Date.now()}_${Math.random()}`, {
								lancer: {
									attackData: {
										attackerUuid: st.actor.uuid,
										attackerItemUuid: st.item?.uuid ?? null,
										targets: st.cardTargets ?? [],
									},
								},
							}, { content: st.cardHtml ?? "" });
							m.updateSource = u => {
								for (const [k, v] of Object.entries(u)) {
									const segs = k.split(".");
									let cur = m;
									for (let i = 0; i < segs.length - 1; i++) cur = (cur[segs[i]] ||= {});
									cur[segs.at(-1)] = v;
								}
							};
							L.onPreCreateBasicCard(m);
							await L.onCreateChatMessage(m, {}, "u1");
							st._card = m;
							return true;
						}],
						["rollAttacks", async st => (st.rollFn ? st.rollFn(st) : true)],
						["setDamageTags", async st => {
							if (st.item && (st.item.type === "npc_feature" || st.item.is_npc_feature?.()) && st.item.system?.type !== "Weapon") {
								return false; // 模拟系统原生 damage.ts 对非 Weapon npc_feature 的拦截
							}
							st.data = st.data || {};
							st.data.tags = st.data.tags || [];
							st.data.bonus_damage = st.data.bonus_damage || [];
							return true;
						}],
						["showDamageHUD", async st => {
							if (st.item && (st.item.type === "npc_feature" || st.item.is_npc_feature?.()) && st.item.system?.type === "Weapon") {
								const tierIdx = (st.actor?.system?.tier ?? 1) - 1;
								// 模拟系统原生 DamageHudData.fromParams(data.svelte.ts:475)：若二维数组被破坏成普通对象，此处 .map 将抛 TypeError
								st._npcHudDamage = st.item.system.damage[tierIdx].map(d => ({ ...d }));
								return true;
							}
							const prof = st.item?.system?.active_profile;
							st._hudSnapshot = prof ? JSON.parse(JSON.stringify({ damage: prof.damage, bonus: prof.bonus_damage ?? [] })) : null;
							return true;
						}],
						["rollReliable", async () => true],
						["rollNormalDamage", async st => {
							st.data.damage_results = st.data.damage_results || [];
							st.data.targets = st.data.targets || [];
							return true;
						}],
						["rollCritDamage", async st => {
							st.data.crit_damage_results = st.data.crit_damage_results || [];
							st.data.targets = st.data.targets || [];
							return true;
						}],
						["applyStabilizeUpdates", async st => { st.data.description = st.data.description || ""; return true; }],
						["updateItemAfterAction", async () => true],
						["initOverchargeData", async () => true],
						["printOverchargeCard", async () => true],
						["rollStructureTable", async st => {
							const hasLeg = (st.actor?.items ?? []).some(i => ["npcf_legendary_ultra", "npcf_legendary_veteran"].includes(i.system?.lid));
							const isMon = (st.actor?.itemTypes?.npc_feature ?? st.actor?.items ?? []).some(i => i.system?.lid === "npcf_unique_physiology_monstrosity");
							st.data = {
								...(st.data ?? {}),
								roll_str: hasLeg ? "{1d6kl1, 1d6kl1}kh" : "1d6kl1",
								desc: isMon ? "lancer.tables.structureMonstrosity.description.dismember" : "lancer.tables.structure.description.direct.3plus",
								result: { roll: { total: 2 } },
							};
							return true;
						}],
						["structureInsertDismembermentButton", async st => {
							const isMon = (st.actor?.itemTypes?.npc_feature ?? st.actor?.items ?? []).some(i => i.system?.lid === "npcf_unique_physiology_monstrosity");
							if (isMon && st.data?.result?.roll?.total === 2) {
								st.data.embedButtons = [...(st.data.embedButtons ?? []), "dismemberDamage"];
							}
							return true;
						}],
						["structureInsertSecondaryRollButton", async st => {
							const isMon = (st.actor?.itemTypes?.npc_feature ?? st.actor?.items ?? []).some(i => i.system?.lid === "npcf_unique_physiology_monstrosity");
							if (!isMon) {
								st.data.embedButtons = [...(st.data.embedButtons ?? []), "secondaryStructure"];
							}
							return true;
						}],
						["rollOverheatTable", async st => {
							const hasLeg = (st.actor?.items ?? []).some(i => ["npcf_legendary_ultra", "npcf_legendary_veteran"].includes(i.system?.lid));
							st.data = { ...(st.data ?? {}), roll_str: hasLeg ? "{1d6kl1, 1d6kl1}kh" : "1d6kl1" };
							return true;
						}],
						["printStructureCard", async st => {
							const m = mkFlagMsg(`str13_${Math.random()}`, {});
							m.updateSource = u => { for (const [k, v] of Object.entries(u)) if (k === "flags.lancer-cn.tableStatuses") m.flags["lancer-cn"] = { tableStatuses: v }; };
							L.onPreCreateBasicCard(m);
							await L.onCreateChatMessage(m, {}, "u1");
							st._card = m;
							return true;
						}],
						["preOverheatRollChecks", async () => true],
						["printOverheatCard", async st => {
							const m = mkFlagMsg(`ovh13_${Math.random()}`, {});
							m.updateSource = u => { for (const [k, v] of Object.entries(u)) if (k === "flags.lancer-cn.tableStatuses") m.flags["lancer-cn"] = { tableStatuses: v }; };
							L.onPreCreateBasicCard(m);
							await L.onCreateChatMessage(m, {}, "u1");
							st._card = m;
							return true;
						}],
						["initStatRollData", async st => { st.data = st.data || {}; st.data.acc_diff = st.data.acc_diff || { base: { accuracy: 0, difficulty: 0 } }; return true; }],
						["printStatRollCard", async () => true],
					]);
					const v13DmgFlows = [];
					ctx.game.lancer = {
						flows: new Map([
							["DamageRollFlow", class {
								constructor(u, d) { v13DmgFlows.push({ uuid: u, data: d }); }
								async begin() { return true; }
							}],
							["StatRollFlow", class {
								constructor(u, d) { this.uuid = u; this.state = { data: { ...d } }; }
								async begin(d) { this.state.data = { ...d, result: { roll: { total: 8 } } }; return true; }
							}],
						]),
						flowSteps: v13Steps,
					};
					L.patchLancerFlows();

					// =========================================================
					// A. 科技攻击与入侵系统自动化
					// =========================================================
					const goblinHacker = mkCpMech("哥布林骇客", "mf_goblin", {
						save: 15,
						extraItems: [
							{
								id: "horos1", uuid: "Item.horos1", type: "mech_system", name: "H0R_OS 系统升级 I",
								system: {
									lid: "ms_h0r_os_system_upgrade_i",
									actions: [
										{ name: "傀儡系统", activation: "Invade", detail: "目标向你选择的方向移动至最大速度，且陷入暴露。" },
										{ name: "弹出能源核心", activation: "Invade", detail: "你的目标将处于受扰，直到其下一回合结束。在其回合结束时邻接的角色受到 2 能量伤害。" },
									],
								},
							},
							{
								id: "tacnet", uuid: "Item.tacnet", type: "mech_system", name: "战术网络回声",
								system: {
									lid: "ms_ext_tacnet_echo",
									actions: [{ name: "回声注入", activation: "Invade", detail: "你的目标锁定，受损，直到其下一回合结束，目标周围爆发2内的敌方角色必须通过系统豁免否则锁定。" }],
								},
							},
							{
								id: "mobius", uuid: "Item.mobius", type: "mech_system", name: "莫比乌斯锚定",
								system: {
									lid: "ms_ext_mobius_tether",
									actions: [{ name: "锚定", activation: "Invade", detail: "目标固定，直到其用一个快速动作成功通过系统豁免解除。" }],
								},
							},
							{
								id: "osiris", uuid: "Item.osiris", type: "mech_system", name: "欧西里斯级 NHP",
								system: { lid: "ms_osiris_class_nhp", tags: [{ lid: "tg_ai" }] },
							},
							{
								id: "paladin", uuid: "Item.paladin", type: "mech_system", name: "圣武士碎片整理",
								system: { lid: "ms_ext_paladin_defrag" },
							},
							{
								id: "scanner", uuid: "Item.scanner", type: "mech_system", name: "扫描虫群",
								system: { lid: "ms_scanner_swarm" },
							},
							{
								id: "smite", uuid: "Item.smite", type: "mech_system", name: "惩击模块",
								system: {
									lid: "ms_smite_test",
									actions: [{ name: "惩击", activation: "Quick Tech", detail: "进行一次科技攻击：命中时目标受到 2 能量伤害与 2 热度，你受到 1d6 AP 能量伤害。" }],
								},
							},
						],
					});
					for (const it of goblinHacker.items) { it.actor = goblinHacker; it.parent = goblinHacker; if (it.uuid) docMap[it.uuid] = it; }
					const hackerPilot = attachPilot(goblinHacker, {
						talents: [["t_hacker", 3], ["t_iconoclast", 3], ["t_sysop", 2]],
						coreBonuses: ["cb_the_lesson_of_the_open_door"],
					});

					const techVictim = mkCpMech("敌方侦察机", "mf_nelson", { heat: 5 });
					docMap["Scene.s.Token.tv"] = { uuid: "Scene.s.Token.tv", name: "敌方侦察机", actor: techVictim };

					// A1. 多选项入侵隔离：仅应用「弹出能源核心」（受扰 + 2 能量附伤），绝不串入同物品「傀儡系统」的暴露
					const horosState = {
						actor: goblinHacker,
						item: docMap["Item.horos1"],
						data: {
							title: "弹出能源核心",
							invade: true,
							effect: "你的目标将处于受扰，直到其下一回合结束。在其回合结束时邻接的角色受到 2 能量伤害。",
						},
						cardTargets: [{ uuid: "Scene.s.Token.tv", hit: true, crit: false }],
					};
					await v13Steps.get("printTechAttackCard")(horosState);
					const horosInfo = L.analyzeCard(horosState._card);
					ok(techVictim.statuses.has("jammed") && !techVictim.statuses.has("exposed"), "多选项入侵系统精准隔离：选中「弹出能源核心」只挂受扰，不串入同系统另一入侵选项的状态");
					ok(horosInfo.nonAttackDamage === null && horosInfo.techRiders.some(r => r.kind === "extraDmg" && r.damage[0]?.type === "Energy" && r.damage[0]?.val === "2"), "入侵卡不重复生成基础 2 热度按钮，并为额外邻接 2 能量生成独立附加按钮");

					// A2. 战术网络回声：同一句前半段无豁免（锁定+受损）自动挂给主目标，后半段生成系统豁免按钮
					techVictim.statuses.clear();
					const tacState = {
						actor: goblinHacker,
						item: docMap["Item.tacnet"],
						data: { title: "回声注入", invade: true, effect: "你的目标锁定，受损，直到其下一回合结束，目标周围爆发2内的敌方角色必须通过系统豁免否则锁定。" },
						cardTargets: [{ uuid: "Scene.s.Token.tv", hit: true, crit: false }],
					};
					await v13Steps.get("printTechAttackCard")(tacState);
					const tacInfo = L.analyzeCard(tacState._card);
					ok(techVictim.statuses.has("lockon") && techVictim.statuses.has("impaired") && tacInfo.saves.length === 1 && tacInfo.saves[0].key === "sys" && tacInfo.saves[0].failStatuses.includes("lockon"), "战术网络回声：自动对命中目标施加锁定+受损，并为爆发 2 敌人保留系统豁免按钮");

					// A3. 门之训：敌人未能通过我方迫使的豁免时，自动额外承受 +2 热度（1/轮）
					ctx.canvas = {
						...ctx.canvas,
						grid: { size: 100, measurePath: pts => ({ distance: Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) / 100 }) },
						tokens: {
							placeables: [],
							controlled: [{ uuid: "Scene.s.Token.tv", name: "敌方侦察机", actor: techVictim, document: { uuid: "Scene.s.Token.tv" } }],
						},
					};
					await L.executeCardSave(tacState._card, tacInfo.saves[0]);
					ok(techVictim.system.heat.value === 7 && L.getCombatState(goblinHacker).usedOpenDoorSave === true, "核心奖励「门之训」：敌方豁免失败时自动使其承受 +2 热度并标记本轮已触发");

					// A4. 莫比乌斯锚定：剥离恢复性豁免子句，命中自动挂固定且不误生即时豁免按钮
					techVictim.statuses.clear();
					const mobState = {
						actor: goblinHacker,
						item: docMap["Item.mobius"],
						data: { title: "锚定", invade: true, effect: "目标固定，直到其用一个快速动作成功通过系统豁免解除。" },
						cardTargets: [{ uuid: "Scene.s.Token.tv", hit: true, crit: false }],
					};
					await v13Steps.get("printTechAttackCard")(mobState);
					ok(techVictim.statuses.has("immobilized") && L.analyzeCard(mobState._card).saves.length === 0, "莫比乌斯锚定：命中自动施加固定，且后续脱困豁免不误判为即时强迫豁免");

					// A5. 欧西里斯「抛入杜阿特」第 1→2→3→4→1 门完整递进 + 场景结束重置
					for (const [expectGate, expectSt] of [[1, null], [2, "slow"], [3, "stunned"], [4, null]]) {
						techVictim.statuses.clear();
						const osState = {
							actor: goblinHacker,
							item: docMap["Item.osiris"],
							data: { title: "抛入杜阿特", invade: true, effect: "抛入杜阿特" },
							cardTargets: [{ uuid: "Scene.s.Token.tv", hit: true, crit: false }],
						};
						await v13Steps.get("printTechAttackCard")(osState);
						if (expectSt) ok(techVictim.statuses.has(expectSt), `欧西里斯第 ${expectGate} 门命中自动施加 ${expectSt}`);
					}
					ok(L.getCombatState(goblinHacker).osirisGate === 1 && /第四门/.test(chatCreated.at(-1)?.content ?? ""), "欧西里斯第 4 门命中后发出接管提醒卡并循环回第 1 门");
					await L.setCombatState(goblinHacker, { osirisGate: 3 });
					await L.onDeleteCombat({ combatants: [{ actor: goblinHacker }] });
					ok(L.getCombatState(goblinHacker).osirisGate === 3, "场景结束（deleteCombat）保留欧西里斯门阶段进度（3）");
					await L.onFullRepair({ state: { actor: goblinHacker } }, true);
					ok((L.getCombatState(goblinHacker).osirisGate ?? 1) === 1, "全面维修后欧西里斯门阶段重置为第 1 门");

					// A6. 圣武士碎片整理（入侵敌方命中自身获得 3 护盾）+ 非入侵科技攻击伤害与自伤分离 + 骇客 III「王的最后受辞」实时热度转燃烧
					const friendlyMech = mkCpMech("友方重装", "mf_drake", { overshield: 0 });
					docMap["Scene.s.Token.fm"] = { uuid: "Scene.s.Token.fm", name: "友方重装", actor: friendlyMech };
					goblinHacker.system.overshield.value = 0;
					const palState = {
						actor: goblinHacker,
						item: docMap["Item.paladin"],
						data: { title: "碎片整理", invade: true, effect: "破碎讯号" },
						cardTargets: [{ uuid: "Scene.s.Token.tv", hit: true, crit: false }],
					};
					await v13Steps.get("printTechAttackCard")(palState);
					ok(goblinHacker.system.overshield.value === 3, "圣武士碎片整理入侵敌方命中时自动赋予自身 3 点护盾");

					const smiteState = {
						actor: goblinHacker,
						item: docMap["Item.smite"],
						data: { title: "惩击", invade: false, effect: "进行一次科技攻击：命中时目标受到 2 能量伤害与 2 热度，你受到 1d6 AP 能量伤害。" },
						cardTargets: [{ uuid: "Scene.s.Token.tv", hit: true, crit: false }],
					};
					await v13Steps.get("printTechAttackCard")(smiteState);
					const smiteInfo = L.analyzeCard(smiteState._card);
					ok(smiteInfo.nonAttackDamage?.damage?.length === 2 && smiteInfo.techRiders.some(r => r.kind === "selfDmg" && r.formula === "1d6" && r.ap === true), "非入侵科技攻击卡准确提取目标 2 能量 + 2 热度按钮，并将攻击者自伤分离为独立附加按钮");

					techVictim.system.heat.value = 6;
					const hackerR3Item = hackerPilot.itemTypes.talent.find(t => t.system.lid === "t_hacker");
					const kingState = {
						actor: hackerPilot,
						item: hackerR3Item,
						data: { title: "王的最后受辞", invade: false, effect: "王的最后受辞" },
						cardTargets: [{ uuid: "Scene.s.Token.tv", hit: true, crit: false }],
					};
					await v13Steps.get("printTechAttackCard")(kingState);
					const kingInfo = L.analyzeCard(kingState._card);
					v13DmgFlows.length = 0;
					await L.rollNonAttackDamage(kingState._card, kingInfo);
					ok(v13DmgFlows.at(-1)?.data?.damage?.[0]?.type === "Burn" && v13DmgFlows.at(-1)?.data?.damage?.[0]?.val === "6", "骇客 III「王的最后受辞」按目标当前实时热度（6 点）发起燃烧伤害流程");

					// A7. 扫描虫群（邻接 +1 准度）+ 黑冰模块（1→2→3→1 难度）+ 系统管理员 II「防火墙」（强化目标 +1 科技难度）
					const iceDefender = mkCpMech("黑冰卫士", "mf_tortuga", {
						extraItems: [{ id: "bice", type: "mech_system", name: "黑冰模块", system: { lid: "ms_black_ice_module" } }],
					});
					const gobTok = { x: 0, y: 0, actor: goblinHacker, document: { uuid: "Scene.s.Token.gob", disposition: 1 } };
					const iceTok = { x: 100, y: 0, name: "黑冰卫士", actor: iceDefender, document: { uuid: "Scene.s.Token.ice", disposition: -1 } };
					goblinHacker.token = gobTok.document;
					ctx.canvas.tokens.placeables = [gobTok, iceTok];
					ctx.game.user.targets = new Set([iceTok]);
					await L.beginBasicAction(goblinHacker, "bolster"); // 给目标挂上系统管理员防火墙
					ok(L.getCombatState(iceDefender).sysopFirewall === true, "系统管理员 II 执行强化时自动为目标开启防火墙标记");

					const iceDiffs = [];
					for (let k = 0; k < 4; k++) {
						const tad = { target: iceTok, accuracy: 0, difficulty: 0, distance: 1 };
						await v13Steps.get("initTechAttackData")({ actor: goblinHacker, targets: [tad], data: null });
						iceDiffs.push([tad.accuracy, tad.difficulty]);
					}
					ctx.game.user.targets = new Set();
					// 扫描虫群邻接固定 +1 准度；难度 = 防火墙 1 + 黑冰 (1, 2, 3, 1) => 2, 3, 4, 2
					ok(iceDiffs.map(x => `${x[0]}/${x[1]}`).join(",") === "1/2,1/3,1/4,1/2", "扫描虫群邻接科技攻击 +1 准度，黑冰模块按 1→2→3→1 递进叠加难度且与系统管理员防火墙叠加");

					// =========================================================
					// B. 武器与全部武器改装自动化
					// =========================================================
					const arsenalMech = mkCpMech("军火测试机", "mf_raleigh", {
						heat: 5, heatMax: 8,
						weapons: [
							{ id: "w_fuel", lid: "mw_fuel_rod_gun", size: "Main", profiles: [{ name: "燃料棒枪", type: "CQB", range: [{ type: "Range", val: 3 }], damage: [{ type: "Energy", val: "1d6+2" }] }] },
							{ id: "w_shatter", lid: "mw_shatterhead_colony_missiles", size: "Heavy", profiles: [{ name: "碎头集群导弹", type: "Launcher", range: [{ type: "Range", val: 15 }], damage: [{ type: "Explosive", val: "2d6" }] }] },
							{ id: "w_mimic", lid: "mw_mimic_gun", size: "Heavy", profiles: [{ name: "拟态枪", type: "Nexus", range: [{ type: "Range", val: 1 }], damage: [{ type: "Kinetic", val: "1" }] }] },
							{ id: "w_baton", lid: "mw_kkca_tiger_claw_baton", size: "Auxiliary", profiles: [{ name: "虎爪警杖", type: "Melee", range: [{ type: "Threat", val: 1 }], damage: [{ type: "Kinetic", val: "1d3+1" }] }] },
							{ id: "w_vsword", lid: "mw_variable_sword", size: "Main", profiles: [{ name: "变频剑", type: "Melee", range: [{ type: "Threat", val: 1 }], damage: [{ type: "Kinetic", val: "1d6+1" }] }] },
							{ id: "w_drill", lid: "mw_combat_drill", size: "Superheavy", profiles: [{ name: "作战用钻机", type: "Melee", range: [{ type: "Threat", val: 1 }], damage: [{ type: "Kinetic", val: "3d6" }, { type: "Energy", val: "1d6" }] }] },
							{ id: "w_apoth", lid: "mw_piof_apothecary_rifle", size: "Main", profiles: [{ name: "药剂师步枪", type: "Rifle", range: [{ type: "Range", val: 10 }], damage: [{ type: "Kinetic", val: "1d6" }] }] },
							{
								id: "w_kdriver", lid: "mw_pl_kinetic_driver", size: "Superheavy", profile: 1,
								profiles: [
									{ name: "折叠场", type: "Cannon", range: [{ type: "Range", val: 20 }], damage: [{ type: "Kinetic", val: "2d6" }] },
									{ name: "线性场", type: "Cannon", range: [{ type: "Range", val: 20 }], damage: [{ type: "Kinetic", val: "3d6" }] },
								],
							},
							{ id: "w_comet", lid: "mw_ext_comet_swarm", size: "Main", profiles: [{ name: "彗星虫群", type: "Nexus", range: [{ type: "Range", val: 10 }], damage: [{ type: "Energy", val: "1d6" }] }] },
						],
					});
					const wByLid = lid => arsenalMech.items.find(i => i.system?.lid === lid);

					// B1. 燃料棒枪开火自动散热 4 点（5 → 1）
					await v13Steps.get("printAttackCard")({ actor: arsenalMech, item: wByLid("mw_fuel_rod_gun"), cardTargets: [{ uuid: "Scene.s.Token.tv", hit: true, crit: false }] });
					ok(arsenalMech.system.heat.value === 1, "燃料棒枪发起攻击时自动清除 4 点热度（5 → 1）");

					// B2. 碎头集群导弹：即使处于受损、交战、掩护与不精准，掷骰时难度强制清零且不改坏受损标记
					arsenalMech.system.statuses.impaired = true;
					let sawImpairedDuringShatter = null;
					const shatterTad = { accuracy: 0, difficulty: 3, cover: 2 };
					await v13Steps.get("rollAttacks")({
						actor: arsenalMech,
						item: wByLid("mw_shatterhead_colony_missiles"),
						data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 2 }, weapon: { inaccurate: true, engaged: true }, targets: [shatterTad] } },
						rollFn: st => { sawImpairedDuringShatter = st.actor.system.statuses.impaired; return true; },
					});
					ok(sawImpairedDuringShatter === false && arsenalMech.system.statuses.impaired === true && shatterTad.difficulty === 0 && shatterTad.cover === 0, "碎头集群导弹攻击时清零一切难度与掩护并临时屏蔽受损惩罚");
					arsenalMech.system.statuses.impaired = false;

					// B3. 拟态枪 3d20 校准、基础伤害 = 1 + ceil(X/2) 预览无损还原，以及回合开始自动轮换 [X,Y,Z]→[Y,Z,X]
					rollQueue = [9, 14, 3];
					ctx.Roll = class {
						constructor(f) { this.formula = f; }
						async evaluate() {
							const q = rollQueue.shift();
							this.total = q ?? (/^\d+$/.test(String(this.formula).trim()) ? Number(this.formula) : 4);
							this.terms = [{ results: [{ result: this.total }] }];
							return this;
						}
						async getTooltip() { return ""; }
					};
					await L.rollMimicGunValues(arsenalMech);
					ok(L.getCombatState(arsenalMech).mimicValues.join(",") === "9,14,3", "拟态枪校准记录 3d20 序列 [9, 14, 3]");
					const mimicState = { actor: arsenalMech, item: wByLid("mw_mimic_gun"), data: {} };
					await v13Steps.get("showDamageHUD")(mimicState);
					ok(mimicState._hudSnapshot.damage[0].val === "6" && wByLid("mw_mimic_gun").system.active_profile.damage[0].val === "1", "拟态枪伤害面板预览自动换算为 1+ceil(9/2)=6 动能并在退出后无损恢复原物品数据");
					const mimicCombat = {
						round: 2,
						previous: { combatantId: "cm0" },
						current: { combatantId: "cm1" },
						combatants: [
							{ id: "cm0", name: "前序", actor: techVictim, token: { uuid: "Scene.s.Token.tv" } },
							{ id: "cm1", name: "军火测试机", actor: arsenalMech, token: { uuid: arsenalMech.uuid } },
						],
					};
					mimicCombat.combatants.get = id => mimicCombat.combatants.find(c => c.id === id);
					await L.onUpdateCombatTurnEnd(mimicCombat, { turn: 1 }, { direction: 1 });
					ok(L.getCombatState(arsenalMech).mimicValues.join(",") === "14,3,9", "拟态枪在后续轮次回合开始时自动循环序列 [9,14,3] → [14,3,9]");

					// B4. 虎爪警杖对伏卧目标未命中转命中 + 变频剑会心 +1d6 + 作战用钻机对固定目标杀绝连锁
					const proneEnemy = mkCpMech("伏卧靶", "mf_nelson", { statuses: ["prone", "immobilized", "impaired"], armor: 3 });
					docMap["Scene.s.Token.pe"] = { uuid: "Scene.s.Token.pe", name: "伏卧靶", actor: proneEnemy };
					const batonHr = { target: { actor: proneEnemy, document: { uuid: "Scene.s.Token.pe" } }, total: 5, hit: false, crit: false };
					await v13Steps.get("rollAttacks")({
						actor: arsenalMech,
						item: wByLid("mw_kkca_tiger_claw_baton"),
						data: { attack_type: "Melee", hit_results: [batonHr], has_normal_hit: false },
					});
					ok(batonHr.hit === true, "虎爪警杖攻击伏卧/固定/晕眩目标未命中时自动改为普通命中");

					rollQueue = [5];
					const vsCritState = {
						actor: arsenalMech,
						item: wByLid("mw_variable_sword"),
						data: {
							has_crit_hit: true,
							crit_damage_results: [{ d_type: "Kinetic", roll: { formula: "1d6+1", total: 5 } }],
							damage_hud_data: { targets: [{ targetUuid: "Scene.s.Token.pe" }] },
							targets: [{ target: "Scene.s.Token.pe", hit: true, crit: true, damage: [{ type: "Kinetic", amount: 5 }] }],
						},
					};
					await v13Steps.get("rollCritDamage")(vsCritState);
					ok(vsCritState.data.targets[0].damage.reduce((s, d) => s + d.amount, 0) === 10, "变频剑会心一击自动追加 +1d6 额外伤害（5 + 5 = 10）");

					// 作战用钻机：首次含 1 个 1 点 → 连锁加掷 1d6（掷出 4，不再出 1），总计 +4 伤害并将额外骰写回 damage_results 供系统统计杀绝热度
					rollQueue = [4];
					const drillState = {
						actor: arsenalMech,
						item: wByLid("mw_combat_drill"),
						data: {
							overkill: true,
							hit_results: [{ target: { actor: proneEnemy, document: { uuid: "Scene.s.Token.pe" } }, hit: true, crit: false }],
							damage_results: [{ d_type: "Kinetic", roll: { formula: "3d6", terms: [{ faces: 6, results: [{ result: 1 }, { result: 5 }, { result: 6 }] }] } }],
							targets: [{ target: "Scene.s.Token.pe", hit: true, crit: false, damage: [{ type: "Kinetic", amount: 12 }] }],
						},
					};
					await v13Steps.get("rollNormalDamage")(drillState);
					ok(drillState.data.targets[0].damage.reduce((s, d) => s + d.amount, 0) === 16 && drillState.data.damage_results.length === 2, "作战用钻机攻击固定/伏卧目标掷出 1 时触发杀绝连锁额外 +1d6 伤害");

					// B5. 药剂师步枪（按目标状况数加伤）、运动驱动器线性场（按目标护甲每点 +1d6 最高 3d6）、彗星虫群（0→+1→+2→+3→0 层数循环）
					const apothState = {
						actor: arsenalMech,
						item: wByLid("mw_piof_apothecary_rifle"),
						data: { hit_results: [{ target: { actor: proneEnemy }, hit: true, crit: false }], bonus_damage: [] },
					};
					await v13Steps.get("setDamageTags")(apothState);
					// proneEnemy 有 immobilized 与 impaired 两种状况（prone 是状态不是 CONDITION_IDS） => +2
					ok(apothState.data.bonus_damage.some(b => b.val === "2"), "药剂师步枪按目标当前状况数量（固定+受损=2）自动注入 +2 额外伤害");

					const kdState = {
						actor: arsenalMech,
						item: wByLid("mw_pl_kinetic_driver"),
						data: { hit_results: [{ target: { actor: proneEnemy }, hit: true, crit: false }], bonus_damage: [] },
					};
					await v13Steps.get("setDamageTags")(kdState);
					ok(kdState.data.bonus_damage.some(b => b.type === "Kinetic" && b.val === "3d6"), "运动驱动器（线性场）按目标护甲值（3 点护甲）自动注入 +3d6 动能额外伤害");

					// 群聚巢房（v1.34.0 修复单把自我叠伤）：第一把命中只给【其他】群聚巢房叠伤 0 → +1 → +2 → +3 → 0，自身不给自己叠伤
					const cometW1 = wByLid("mw_ext_comet_swarm");
					const cometW2 = {
						id: "w_comet_2", uuid: "Item.w_comet_2", type: "mech_weapon", name: "群聚巢房#2",
						system: { lid: "mw_ext_comet_swarm", size: "Auxiliary", active_profile: { name: "群聚巢房", type: "Nexus", range: [{ type: "Range", val: 3 }], damage: [{ type: "Kinetic", val: "1d3" }], tags: [{ lid: "tg_smart" }] } },
					};
					arsenalMech.items.push(cometW2);
					docMap[cometW2.uuid] = cometW2;
					const cometBonuses = [];
					for (let step = 0; step < 5; step++) {
						const cmRead = { actor: arsenalMech, item: cometW2, cardTargets: [{ uuid: "Scene.s.Token.pe", hit: false, crit: false }] };
						await v13Steps.get("printAttackCard")(cmRead);
						cometBonuses.push(Number(cmRead._card.getFlag("lancer-cn", "cpDamageMod")?.cometSwarmBonus) || 0);
						const cmHit = { actor: arsenalMech, item: cometW1, cardTargets: [{ uuid: "Scene.s.Token.pe", hit: true, crit: false }] };
						await v13Steps.get("printAttackCard")(cmHit);
					}
					ok(cometBonuses.join(",") === "0,1,2,3,0", "群聚巢房：武器 #1 连续命中使其他群聚巢房 #2 严格按 0 → +1 → +2 → +3 → 0 循环且不自我叠伤");
					arsenalMech.items.pop();
					delete docMap[cometW2.uuid];

					// B6. 武器改装：超因果改装（无视减免）、自适应配重（副1/主2/重3 可靠同步 HUD）、电击花环等攻击卡附加按钮
					const moddedHeavy = {
						id: "w_mod_h", uuid: "Item.w_mod_h", type: "mech_weapon", name: "配重重炮",
						system: {
							lid: "mw_heavy_machine_gun", size: "Heavy",
							mod: { value: { name: "自适应配重", system: { lid: "wm_ch_adaptive_weight" } } },
							active_profile: { type: "Cannon", damage: [{ type: "Kinetic", val: "2d6+4" }] },
						},
					};
					const relModState = {
						actor: arsenalMech,
						item: moddedHeavy,
						data: { tags: [], damage_hud_data: { weapon: { reliable: false, reliableValue: 0 }, targets: [] } },
					};
					await v13Steps.get("setDamageTags")(relModState);
					await v13Steps.get("rollReliable")(relModState);
					ok(relModState.data.reliable === true && relModState.data.reliable_val === 3 && relModState.data.damage_hud_data.weapon.reliableValue === 3, "自适应配重为重型武器自动赋予可靠 3 并同步至伤害面板 HUD");

					const paraWpn = {
						id: "w_para", uuid: "Item.w_para", type: "mech_weapon", name: "超因果步枪",
						system: {
							lid: "mw_assault_rifle", size: "Main",
							mod: { value: { name: "超因果改装", system: { lid: "wm_paracausal_mod" } } },
							active_profile: { type: "Rifle", damage: [{ type: "Kinetic", val: "1d6" }] },
						},
					};
					const paraState = { actor: arsenalMech, item: paraWpn, data: { tags: [], damage_hud_data: { base: {}, targets: [{}] }, targets: [{}] } };
					await v13Steps.get("setDamageTags")(paraState);
					ok(paraState.data.paracausal === true && paraState.data.damage_hud_data.base.paracausal === true && paraState.data.targets[0].paracausal === true, "超因果改装自动为伤害流程开启无视减免（paracausal）");

					const wreathWpn = {
						id: "w_wreath", uuid: "Item.w_wreath", type: "mech_weapon", name: "电击战刀",
						system: {
							lid: "mw_tactical_melee_weapon", size: "Main",
							mod: { value: { name: "电击花环", system: { lid: "wm_shock_wreath" } } },
							active_profile: { type: "Melee", damage: [{ type: "Kinetic", val: "1d6+2" }] },
						},
					};
					docMap[wreathWpn.uuid] = wreathWpn;
					const wreathCardState = { actor: arsenalMech, item: wreathWpn, cardTargets: [{ uuid: "Scene.s.Token.pe", hit: true, crit: false }] };
					await v13Steps.get("printAttackCard")(wreathCardState);
					const wreathInfo = L.analyzeCard(wreathCardState._card);
					ok(wreathInfo.weaponRiders.some(r => r.kind === "shockWreath"), "装备电击花环的近战武器命中后在攻击卡生成「电击花环」一键触发按钮");

					// =========================================================
					// C. 驾驶员全天赋自动化
					// =========================================================
					const aceMech = mkCpMech("全能王牌机", "mf_nelson", {
						save: 14, heat: 4, heatMax: 6, statuses: ["dangerzone"],
						weapons: [
							{ id: "w_ar", lid: "mw_assault_rifle", size: "Main", profiles: [{ name: "突击步枪", type: "Rifle", range: [{ type: "Range", val: 10 }], damage: [{ type: "Kinetic", val: "1d6" }] }] },
							{ id: "w_pist", lid: "mw_pistol", size: "Auxiliary", profiles: [{ name: "手枪", type: "CQB", range: [{ type: "Range", val: 5 }], damage: [{ type: "Kinetic", val: "1d3" }] }] },
							{ id: "w_blade", lid: "mw_charged_blade", size: "Main", profiles: [{ name: "充能刃", type: "Melee", range: [{ type: "Threat", val: 1 }], damage: [{ type: "Energy", val: "1d6+3" }] }] },
							{ id: "w_rpg", lid: "mw_rpg", size: "Main", profiles: [{ name: "火箭筒", type: "Launcher", range: [{ type: "Range", val: 10 }], damage: [{ type: "Explosive", val: "1d6+1" }] }] },
						],
						extraItems: [
							{ id: "nhp1", type: "mech_system", name: "雅典娜级 NHP", system: { lid: "ms_athena_class_nhp", tags: [{ lid: "tg_ai" }] } },
							{ id: "nhp2", type: "mech_system", name: "特拉洛克级 NHP", system: { lid: "ms_tlaloc_class_nhp", tags: [{ lid: "tg_ai" }] } },
						],
					});
					const acePilot = attachPilot(aceMech, {
						talents: [
							["t_brutal", 3], ["t_crack_shot", 3], ["t_duelist", 3], ["t_gunslinger", 3],
							["t_brawler", 3], ["t_nuclear_cavalier", 2], ["t_vanguard", 2], ["t_combined_arms", 3],
							["t_stormbringer", 3], ["t_walking_armory", 3], ["t_skirmisher", 2], ["t_infiltrator", 2],
							["t_black_thumb", 2], ["t_grease_monkey", 2], ["t_ext_junker", 1], ["mf_orator", 3],
							["t_field_analyst", 2], ["t_iconoclast", 3], ["t_bonded", 1], ["t_house_guard", 1],
							["t_ext_giant_slayer", 3],
						],
						coreBonuses: [
							"cb_auto_stabilizing_hardpoints", "cb_overpower_caliber",
							"cb_kkca_oath_of_excellence", "cb_gyges_frame",
							"cb_armory_sculpted_chassis",
						],
					});
					const aceW = lid => aceMech.items.find(i => i.system?.lid === lid);

					// C1. combatMechOf 解析：驾驶员身份发出的天赋卡自动路由到激活机甲
					ok(L.combatMechOf(acePilot) === aceMech && L.BASIC_ACTIONS.improvised.damage(aceMech)[0].val === "2d6+2", "combatMechOf 将驾驶员精准映射至激活机甲，且拳师 II 将权宜攻击伤害提升至 2d6+2");

					// C2. 残酷 I（天然 20 会心满伤）与残酷 III（未命中涨骰 + 命中归零）
					const brutalCritState = {
						actor: aceMech,
						item: aceW("mw_charged_blade"),
						data: {
							has_crit_hit: true,
							_lancerCnForceNat20: true,
							crit_damage_results: [
								{ d_type: "Energy", roll: { formula: "1d6+3" }, bonus: false },
								{ d_type: "Energy", roll: { formula: "2d6" }, bonus: true },
							],
							damage_hud_data: { targets: [{ targetUuid: "Scene.s.Token.pe" }] },
							targets: [{ target: "Scene.s.Token.pe", hit: true, crit: true, half_damage: false, damage: [] }],
						},
					};
					await v13Steps.get("rollCritDamage")(brutalCritState);
					ok(brutalCritState.data.targets[0].damage.reduce((s, d) => s + d.amount, 0) === 21, "残酷 I：天然 d20=20 会心一击时将全部基础与额外伤害直接取骰面最大值（9 + 12 = 21）");

					await v13Steps.get("printAttackCard")({ actor: aceMech, item: aceW("mw_assault_rifle"), cardTargets: [{ uuid: "Scene.s.Token.pe", hit: false, crit: false }] });
					await v13Steps.get("printAttackCard")({ actor: aceMech, item: aceW("mw_assault_rifle"), cardTargets: [{ uuid: "Scene.s.Token.pe", hit: false, crit: false }] });
					ok(L.getTalentDie(aceMech, "brutal") === 2, "残酷 III：连续两次攻击未命中后不懈骰累加至 +2");
					await v13Steps.get("printAttackCard")({ actor: aceMech, item: aceW("mw_assault_rifle"), cardTargets: [{ uuid: "Scene.s.Token.pe", hit: true, crit: false }] });
					ok(L.getTalentDie(aceMech, "brutal") === 0, "残酷 III：一旦攻击命中，不懈骰立即重置为 0");

					// C3. 核骑兵 I/II + 自走兵器库「地狱火弹」+ R3 会心免耗 + 超功率口径 +1d6
					await L.setCombatState(aceMech, { usedNuCavBonus: false, usedOverpowerCaliber: false, usedWalkingArmoryTurn: false });
					await L.setTalentConfig(aceMech, { walkingArmoryAmmo: "hellfire", overpowerWeaponId: "w_ar", autoStabWeaponId: "w_ar" });
					const arAtkState = { actor: aceMech, item: aceW("mw_assault_rifle"), data: {} };
					await v13Steps.get("initAttackData")(arAtkState);
					const arCardState = { actor: aceMech, item: aceW("mw_assault_rifle"), cardTargets: [{ uuid: "Scene.s.Token.pe", hit: true, crit: true }] };
					await v13Steps.get("printAttackCard")(arCardState);
					ok(arCardState._card.getFlag("lancer-cn", "walkingArmoryAmmo") === "hellfire", "自走兵器库 III：会心一击时保留地狱火弹效果且不标记本回合耗尽");

					const arDmgState = {
						actor: aceMech,
						item: aceW("mw_assault_rifle"),
						data: {
							lancerCnDamageMod: arCardState._card.getFlag("lancer-cn", "cpDamageMod"),
							damage: [{ type: "Kinetic", val: "1d6" }],
							bonus_damage: [],
							tags: [],
							damage_hud_data: { weapon: { damage: [{ type: "Kinetic", val: "1d6" }], bonusDamage: [] }, base: { bonusDamage: [] }, targets: [] },
						},
					};
					aceMech.system.heat.value = 3; // 仍带 dangerzone 状态用于核骑兵检测
					aceMech.statuses.add("dangerzone");
					await L.setCombatState(aceMech, { usedNuCavBonus: false, usedOverpowerCaliber: false });
					await v13Steps.get("setDamageTags")(arDmgState);
					await v13Steps.get("rollReliable")(arDmgState);
					ok(
						arDmgState.data.damage[0].type === "Energy"
						&& arDmgState.data.bonus_damage.some(b => b.type === "Heat" && b.val === "2")
						&& arDmgState.data.bonus_damage.filter(b => b.type === "Burn" && b.val === "1d6").length === 2,
						"核子游侠 + 超功率口径 + 地狱火弹联动：主武器转为能量伤害，核子游侠对目标施加 +2 热度（非伤害不转燃烧），且核子游侠(+1d6)与超功率口径(+1d6)额外伤害全部转化为燃烧！",
					);
					await L.setTalentConfig(aceMech, { walkingArmoryAmmo: "" });

					// C4. 枪侠 III「我用心杀戮」（快枪手骰=1 时无视掩护 + 2d6 穿甲，命中后重置为 6）+ 先锋 I/II（射程 3 内 CQB +1 准度且无视掩护）
					await L.setTalentDie(aceMech, "gunslinger", 1);
					await L.setCombatState(aceMech, { usedFirstAuxRanged: false });
					const aceTok = { x: 0, y: 0, actor: aceMech, document: { uuid: "Scene.s.Token.ace", disposition: 1 } };
					const nearTok = { x: 200, y: 0, actor: proneEnemy, document: { uuid: "Scene.s.Token.pe", disposition: -1 } };
					aceMech.token = aceTok.document;
					ctx.canvas.tokens.placeables = [aceTok, nearTok];
					const pistTad = { target: nearTok, accuracy: 0, difficulty: 0, cover: 2, distance: 2 };
					const pistAtkState = { actor: aceMech, item: aceW("mw_pistol"), targets: [pistTad], data: null };
					await v13Steps.get("initAttackData")(pistAtkState);
					// 枪侠 I (+1 base) + 先锋 I (射程 2 <= 3，+1 tad.accuracy) 且 cover 归 0
					ok(pistAtkState.data.acc_diff.base.accuracy >= 1 && pistTad.accuracy === 1 && pistTad.cover === 0, "枪侠 I/III + 先锋 I/II：射程 3 内副手 CQB 获得双重准度并无视掩护");
					const pistCardState = { actor: aceMech, item: aceW("mw_pistol"), cardTargets: [{ uuid: "Scene.s.Token.pe", hit: true, crit: false }] };
					await v13Steps.get("printAttackCard")(pistCardState);
					const pistMod = pistCardState._card.getFlag("lancer-cn", "cpDamageMod");
					ok(L.getTalentDie(aceMech, "gunslinger") === 6 && pistMod?.ap === true && pistMod?.gunslingerBonus2d6 === true, "枪侠 III「我用心杀戮」命中后附加 +2d6 穿甲标记并将快枪手骰重置为 6");

					// C5. 风暴使者 I：消耗锁定的发射器命中自动挂伏卧（1/轮）
					proneEnemy.statuses.delete("prone");
					await L.setCombatState(aceMech, { usedStormbringerR1: false });
					await v13Steps.get("printAttackCard")({
						actor: aceMech,
						item: aceW("mw_rpg"),
						cardTargets: [{ uuid: "Scene.s.Token.pe", hit: true, crit: false, setConditions: { lockon: false } }],
					});
					ok(proneEnemy.statuses.has("prone") && L.getCombatState(aceMech).usedStormbringerR1 === true, "风暴使者 I：消耗锁定的发射器命中时自动击倒目标伏卧");

					// C6. 机油佬 II + 垃圾佬 I 稳住阵脚清燃烧与全部状况 + 黑拇指 II 动作
					aceMech.system.burn = 4;
					aceMech.statuses.add("impaired");
					aceMech.statuses.add("jammed");
					aceMech.statuses.add("slow");
					await v13Steps.get("applyStabilizeUpdates")({ actor: aceMech, data: { option1: "Cool", option2: "Reload" } });
					ok(aceMech.system.burn === 0 && !aceMech.statuses.has("impaired") && !aceMech.statuses.has("jammed") && !aceMech.statuses.has("slow"), "垃圾佬 I + 机油佬 II：稳住阵脚自动清零燃烧并一并清除受损/受扰/缓慢状况");

					aceMech.system.overshield.value = 0;
					aceMech.system.burn = 2;
					aceMech.statuses.add("slow");
					docMap["Scene.s.Token.ace"] = { uuid: "Scene.s.Token.ace", name: "全能王牌机", actor: aceMech };
					const btItem = acePilot.itemTypes.talent.find(t => t.system.lid === "t_black_thumb");
					const btRepairMsg = mkFlagMsg("bt_rig1", { lancer: { actionData: { actor: acePilot.uuid, action: { name: "黑拇指：战场修复" } } } }, {
						content: `<div class="card" data-uuid="${btItem.uuid}"><div class="lancer-header">黑拇指：战场修复</div><div class="effect-text">你的机甲获得2护盾，并清除缓慢或固定中的一种状态。</div></div>`,
					});
					await L.onCreateChatMessage(btRepairMsg, {}, "u1");
					const btSnuffMsg = mkFlagMsg("bt_rig2", { lancer: { actionData: { actor: acePilot.uuid, action: { name: "黑拇指：扑灭" } } } }, {
						content: `<div class="card" data-uuid="${btItem.uuid}"><div class="lancer-header">黑拇指：扑灭</div><div class="effect-text">立即清除机甲承受的全部燃烧，并使其获得对燃烧的抗性。</div></div>`,
					});
					await L.onCreateChatMessage(btSnuffMsg, {}, "u1");
					ok(aceMech.system.overshield.value === 2 && !aceMech.statuses.has("slow") && aceMech.system.burn === 0 && aceMech.statuses.has("resistance_burn"), "黑拇指 II「战场修复 / 扑灭」自动为所属机甲赋予 +2 护盾、清除缓慢、清零燃烧并开启燃烧抗性");

					// C7. 演说家 II 与战场分析师 II 回合末未攻击涨骰 + 优越情报反应按钮 + 偶像破坏者模因火花与超然
					await L.setTalentDie(aceMech, "orator", 1);
					await L.setTalentDie(aceMech, "analyst", 1);
					await L.setCombatState(aceMech, { attackedOrForcedSaveThisTurn: false });
					const pacifistCombat = {
						round: 2,
						previous: { combatantId: "cp1" },
						current: { combatantId: "cp2" },
						combatants: [
							{ id: "cp1", name: "全能王牌机", actor: aceMech, token: { uuid: aceTok.document.uuid } },
							{ id: "cp2", name: "敌方侦察机", actor: techVictim, token: { uuid: "Scene.s.Token.tv" } },
						],
					};
					pacifistCombat.combatants.get = id => pacifistCombat.combatants.find(c => c.id === id);
					await L.onUpdateCombatTurnEnd(pacifistCombat, { turn: 1 }, { direction: 1 });
					ok(L.getTalentDie(aceMech, "orator") === 2 && L.getTalentDie(aceMech, "analyst") === 3, "演说家 II（+1）与战场分析师 II（+2）在本回合未攻击且未迫使豁免时自动涨骰");

					const allyAtkMsg = mkFlagMsg("fa_test", {
						lancer: { attackData: { attackerUuid: friendlyMech.uuid, targets: [{ uuid: "Scene.s.Token.pe", total: 9, hit: false, crit: false }] } },
					});
					await L.executeFieldAnalystReaction(allyAtkMsg, L.analyzeCard(allyAtkMsg), "add");
					ok(L.getTalentDie(aceMech, "analyst") === 1 && /新结果 <b>12<\/b>/.test(chatCreated.at(-1)?.content ?? ""), "战场分析师「优越情报」反应将攻击检定结果 +3（9 → 12）并将情报骰重置为 1");

					// 偶像破坏者：机甲上有 2 个 AI 系统 + 自身不稳定 NHP => countMechNHPs = 3 => 模因火花基础 = 1 + 3 = 4 穿甲能量
					const iconItem = acePilot.itemTypes.talent.find(t => t.system.lid === "t_iconoclast");
					const sparkMsg = mkFlagMsg("spark1", {}, {
						content: `<div class="card" data-uuid="${iconItem.uuid}"><div class="lancer-header">模因火花</div><div class="effect-text">对邻接敌人造成穿甲能量伤害。</div></div>`,
					});
					const sparkInfo = L.analyzeCard(sparkMsg);
					ok(sparkInfo.nonAttackDamage?.damage?.[0]?.val === "4" && sparkInfo.nonAttackDamage?.ap === true, "偶像破坏者 I「模因火花」按机甲搭载 NHP 总数（1+3=4）自动计算穿甲能量伤害");

					// C8. 羁绊 I + 家族禁卫 I（单向扩展拥有者对盟友生效的邻接至 2 格）+ 盖革斯骨架机体 +1 准度
					attachPilot(friendlyMech, { talents: [["t_bonded", 1]] });
					const friendlyTok = { x: 200, y: 0, actor: friendlyMech, document: { uuid: "Scene.s.Token.fm", disposition: 1 } };
					friendlyMech.token = friendlyTok.document;
					ctx.canvas.tokens.placeables = [aceTok, friendlyTok];
					const fmHullAt2 = { actor: friendlyMech, data: { path: "system.hull" } };
					await v13Steps.get("initStatRollData")(fmHullAt2);
					const aceHullAt2 = { actor: aceMech, data: { path: "system.hull" } };
					await v13Steps.get("initStatRollData")(aceHullAt2);
					// 距离 2 时：aceMech 具备家族禁卫 I，仅单向将其对盟友 friendlyMech 的同袍 I 扩展至 2 格（friendlyMech 获 +1 准度；aceMech 仅获盖革斯骨架 +1）
					ok(fmHullAt2.data.acc_diff.base.accuracy === 1 && aceHullAt2.data.acc_diff.base.accuracy === 1, "家族禁卫 I 单向扩展：距离 2 时仅拥有家族禁卫者（aceMech）对盟友提供同袍 +1 准度，不会把无家族禁卫盟友的同袍反向扩到 2 格");
					friendlyTok.x = 100; // 邻接 1 格：双方同袍叠加 +2，叠加盖革斯骨架 +1 = +3 准度
					const hullStatState = { actor: aceMech, data: { path: "system.hull" } };
					await v13Steps.get("initStatRollData")(hullStatState);
					ok(hullStatState.data.acc_diff.base.accuracy === 3, "邻接 1 格时双方羁绊 I（+2）与盖革斯骨架（+1）叠加使机体豁免/检定预填 +3 准度");

					// C9. 巨人杀手骑乘强化（R1 软掩护与结束清理 + R2 瓦解 + R3 实际扣血后终斩）+ 机甲表「天赋与核心战术栏」渲染与操作
					acePilot.system.active_mech.value = null; // 模拟步战下马骑乘
					proneEnemy.statuses.clear();
					proneEnemy.system.hp.value = 6;
					const gsJockeyMsg = await L.createJockeyControlCard({
						pilotUuid: acePilot.uuid, pilotName: acePilot.name,
						mechUuid: "Scene.s.Token.pe", mechName: "伏卧靶",
					});
					await L.executeJockeyEffect(gsJockeyMsg, "distract");
					ok(acePilot.statuses.has("cover_soft") && proneEnemy.statuses.has("impaired") && proneEnemy.statuses.has("slow") && /巨人杀手 · 激怒/.test(chatCreated.at(-1)?.content ?? ""), "巨人杀手 R1：骑乘生效自动赋予驾驶员软掩护，干扰施加受损+缓慢并提示推动 2 格");
					v13DmgFlows.length = 0;
					await L.executeJockeyEffect(gsJockeyMsg, "damage");
					ok(v13DmgFlows.at(-1)?.data?.lancerCnJockeyFinisher === true && proneEnemy.system.hp.value === 6, "巨人杀手 R3：掷伤害卡阶段仅透传终斩标记，不提前在未扣血前误判旧 HP");
					proneEnemy.system.hp.value = 2; // 模拟原生 damageCalc 扣减 4 点伤害后剩余 2 HP
					await ctx.CONFIG.Actor.documentClass.prototype.damageCalc.call(proneEnemy, { Kinetic: 4, Energy: 0, Explosive: 0, Burn: 0, Heat: 0, Variable: 0 }, { multiple: 1, addBurn: true, ap: false, paracausal: false, dmgCtx: { jockeyGiantSlayerFinisher: true } });
					ok(proneEnemy.system.hp.value === 0, "巨人杀手 R3「终斩」：骑乘破坏实际扣血后剩余 HP 降至 1–3 时直接斩杀至 0 HP");
					await L.endJockey(gsJockeyMsg, "测试结束");
					ok(!acePilot.statuses.has("cover_soft"), "巨人杀手 R1：结束骑乘时自动移除骑乘赋予驾驶员的软掩护");
					acePilot.system.active_mech.value = aceMech;

					const talentBarHtml = L.renderTalentControlHTML(aceMech);
					ok(/lancer-cn-talent-bar/.test(talentBarHtml) && /不懈骰/.test(talentBarHtml) && /演说家骰/.test(talentBarHtml) && /walkingArmoryAmmo/.test(talentBarHtml), "机甲表为拥有天赋与核心奖励的机甲生成「天赋与核心战术栏」");
					ok(L.renderTalentControlHTML(pegasus) === "", "无天赋与战斗核心奖励的白板机甲不渲染空的天赋战术栏");
					await L.executeTalentSheetAction(aceMech, "oratorSpend:1:激励");
					ok(L.getTalentDie(aceMech, "orator") === 1 && /激励/.test(chatCreated.at(-1)?.content ?? ""), "机甲表点击演说家「激励」按钮自动扣除 1 枚演说家骰并发出检定加成提示卡");

					// =========================================================
					// D. 常用战斗核心奖励自动化
					// =========================================================
					const cbTank = mkCpMech("核心奖励重装机", "mf_drake", {
						armor: 2, hp: 14, hpMax: 20, overshield: 0, heat: 5, heatMax: 8,
						structure: 1, structureMax: 4, stress: 2, stressMax: 4,
					});
					cbTank.system.repairs = { value: 4, max: 5 };
					attachPilot(cbTank, {
						coreBonuses: [
							"cb_superior_by_design", "cb_piof_slow_cycle_shroud",
							"cb_briareos_frame", "cb_stasis_shielding",
							"cb_the_lesson_of_transubstantiation", "cb_universal_compatibility",
							"cb_kkca_tournament_hardening", "cb_adaptive_reactor",
							"cb_kkca_oath_of_excellence", "cb_armory_sculpted_chassis",
						],
					});

					// D1. 天生优越：免疫受损（setActorStatus 拦截）
					const impTry = await L.setActorStatus(cbTank.uuid, "impaired", true);
					ok(impTry.immune === true && !cbTank.statuses.has("impaired"), "核心奖励「天生优越」：自动免疫并拦截受损状况");

					// D2. 低速循环屏蔽罩：稳住阵脚自动补至 4 护盾；有护盾期间免疫离散且令穿甲攻击失去穿甲！
					await v13Steps.get("applyStabilizeUpdates")({ actor: cbTank, data: { option1: "Cool", option2: "Reload" } });
					ok(cbTank.system.overshield.value === 4, "核心奖励「低速循环屏蔽罩」：稳住阵脚自动获得 4 点护盾");
					const shredTry = await L.setActorStatus(cbTank.uuid, "shredded", true);
					ok(shredTry.immune === true && !cbTank.statuses.has("shredded"), "核心奖励「低速循环屏蔽罩」：拥有护盾期间免疫离散");

					// D3. 百臂巨人骨架（1 结构时非热度全抗性）+ 低速循环屏蔽罩防穿甲结算预览验证：
					// 10 点穿甲动能 → 低速屏蔽罩剥离穿甲 → 扣 2 护甲剩 8 → 百臂巨人 1 结构减半剩 4 → 刚好扣完 4 护盾，HP 损失 0！
					const cbPrev = L.previewDamageCalc(cbTank, [{ type: "Kinetic", amount: 10 }], { ap: true });
					ok(cbPrev.overshieldUsed === 4 && cbPrev.hpLoss === 0 && cbPrev.notes.some(n => /低速屏蔽罩/.test(n)) && cbPrev.notes.some(n => /布里阿柔斯|百臂巨人/.test(n)), "低速循环屏蔽罩防穿甲 + 布里阿柔斯骨架 1 结构抗性在伤害预览中协同准确结算");

					// D4. 卓越之誓（非科技攻击总值 18+ 视为会心一击）+ 兵工厂特制底盘（超频自动获得软掩护）
					const oathHr = { target: { actor: proneEnemy }, total: 18, hit: true, crit: false };
					await v13Steps.get("rollAttacks")({
						actor: cbTank,
						item: { type: "mech_weapon", system: { lid: "mw_assault_rifle", size: "Main" } },
						data: { attack_type: "Ranged", hit_results: [oathHr], has_crit_hit: false },
					});
					ok(oathHr.crit === true, "核心奖励「卓越之誓」：武器攻击总值 18+ 自动升级为会心一击");

					await v13Steps.get("printOverchargeCard")({ actor: cbTank, data: {} });
					ok(cbTank.statuses.has("cover_soft") && L.getCombatState(cbTank).armoryOverchargeSoftCover === true, "核心奖励「兵工厂特制底盘」：超频后自动挂上软掩护");

					// D5. 体变之训（承受结构伤害自动进入无形）与静滞护盾（承受过热压力自动开启全伤害抗性）
					await v13Steps.get("printStructureCard")({ actor: cbTank, data: { desc: "lancer.tables.structure.description.direct.2", remStruct: 2 } });
					ok(cbTank.statuses.has("intangible"), "核心奖励「体变之训」：即使结构表结果本身无状态，承受结构伤害后仍自动进入无形");
					await v13Steps.get("printOverheatCard")({ actor: cbTank, data: { desc: "lancer.tables.overheat.description.emergency", remStress: 2 } });
					ok(L.RESIST_IDS.every(r => cbTank.statuses.has(r)), "核心奖励「静滞护盾」：承受压力伤害后自动开启全部五种伤害抗性");

					// D6. 寰宇兼容（回满 HP 并清空热度）、锦标赛强化（全抗性并清除状况）与适应性反应炉（2 维修 → +1 压力）
					cbTank.statuses.clear();
					cbTank.statuses.add("slow");
					await L.executeCoreAction(cbTank, "tournamentHardening");
					ok(L.RESIST_IDS.every(r => cbTank.statuses.has(r)) && !cbTank.statuses.has("slow"), "核心奖励「锦标赛强化」：开启全部伤害抗性并清除非自身状况");
					await L.executeCoreAction(cbTank, "universalCompat");
					ok(cbTank.system.hp.value === 20 && cbTank.system.heat.value === 0, "核心奖励「寰宇兼容」：一键回满 HP 并清除全部热度");
					await L.executeTalentSheetAction(cbTank, "adaptiveReactor");
					ok(cbTank.system.repairs.value === 2 && cbTank.system.stress.value === 3, "核心奖励「适应性反应炉」：消耗 2 点维修容量恢复 1 点反应炉压力");

					// =========================================================
					// E. 投掷近战武器规则闭环与「猎人」（t_hunter：跳扑 / 匕首戏法 / 蔑刃）全链路自动化（1.15.0）
					// =========================================================
					{
						const mkHunterWpn = (id, name, lid, size, type, { tags = [], range = [{ type: "Threat", val: 1 }], damage = [{ type: "Kinetic", val: "1d3+1" }] } = {}) => {
							const prof = {
								type,
								tags: tags.map(t => ({ ...t })),
								all_tags: tags.map(t => ({ ...t })),
								range: range.map(r => ({ ...r })),
								all_range: range.map(r => ({ ...r })),
								damage: damage.map(d => ({ ...d })),
								bonus_damage: [],
							};
							return {
								id,
								uuid: `Item.${id}`,
								type: "mech_weapon",
								name,
								is_mech_weapon: () => true,
								currentProfile: () => prof,
								getTags: () => prof.all_tags,
								getFlag: () => undefined,
								system: {
									lid,
									size,
									uses: { value: 0, max: 0 },
									tags: tags.map(t => ({ ...t })),
									all_tags: tags.map(t => ({ ...t })),
									selected_profile_index: 0,
									active_profile: prof,
									profiles: [prof],
								},
							};
						};

						const segKnife = mkHunterWpn("h_seg", "分段匕首", "mw_segment_knife", "Auxiliary", "Melee", { tags: [] });
						const tacKnife = mkHunterWpn("h_tac", "战术匕首", "mw_tactical_knife", "Auxiliary", "Melee", { tags: [{ lid: "tg_thrown", val: "3", is_thrown: true }] });
						const farKnife = mkHunterWpn("h_far6", "超距飞刀", "mw_custom_knife6", "Auxiliary", "Melee", { tags: [{ lid: "tg_thrown", val: "6", is_thrown: true }] });
						const mainBlade = mkHunterWpn("h_main", "充能剑", "mw_charged_blade", "Main", "Melee", { tags: [], damage: [{ type: "Energy", val: "1d3+3" }] });
						const auxPistol = mkHunterWpn("h_pistol", "手枪", "mw_pistol", "Auxiliary", "CQB", { tags: [], range: [{ type: "Range", val: 5 }, { type: "Threat", val: 3 }] });
						const chakram = mkHunterWpn("h_chak", "轮刃锁鞭", "mw_kkca_chakram_chain", "Auxiliary", "Melee", { tags: [{ lid: "tg_thrown", val: "5", is_thrown: true }] });
						const wanderingBlade = mkHunterWpn("h_wander", "“游隼”寻索阔剑", "mw_ch_wandering_blade", "Auxiliary", "Melee", { tags: [{ lid: "tg_thrown", val: "5", is_thrown: true }], damage: [{ type: "Kinetic", val: "2" }] });
						const doomAxe = mkHunterWpn("h_doom", "末日之斧", "mw_kkca_doom_axe", "Heavy", "Melee", { tags: [{ lid: "tg_thrown", val: "8", is_thrown: true }] });

						const hunterMech = mkCpMech("飞刀猎手", "mf_nelson", {
							extraItems: [segKnife, tacKnife, farKnife, mainBlade, auxPistol, chakram, wanderingBlade, doomAxe],
						});
						let mechResets = 0;
						hunterMech.reset = () => { mechResets++; };
						for (const it of hunterMech.items) { it.actor = hunterMech; it.parent = hunterMech; if (it.uuid) docMap[it.uuid] = it; }
						ctx.game.actors.push(hunterMech);

						// E1. 猎人 I 阶段尚未解锁匕首戏法；升级至猎人 II 时自动触发机甲重算，且仅对副近战武器注入/升级「投掷 5」而不污染原始 tags
						const hunterPilot = attachPilot(hunterMech, {
							talents: [["t_hunter", 1], ["t_nuclear_cavalier", 2]],
						});
						const prepItem = ctx.CONFIG.Item.documentClass.prototype.prepareFinalAttributes;
						prepItem.call(segKnife);
						prepItem.call(tacKnife);
						ok(L.weaponThrownVal(segKnife, hunterMech) === 0 && L.weaponThrownVal(tacKnife, hunterMech) === 3, "猎人 I 时未解锁匕首戏法：无投掷副近战保持 0，战术匕首保持投掷 3");

						const hunterTalItem = hunterPilot.itemTypes.talent.find(t => t.system.lid === "t_hunter");
						hunterTalItem.system.curr_rank = 2;
						hooks.updateItem(hunterTalItem);
						ok(mechResets === 1, "驾驶员升级猎人天赋至 II 级时自动触发所驾机甲 reset 重算属性");

						for (const w of [segKnife, tacKnife, farKnife, mainBlade, auxPistol]) prepItem.call(w);
						ok(
							segKnife.system.active_profile.all_tags.some(t => t.lid === "tg_thrown" && String(t.val) === "5")
							&& segKnife.system.active_profile.tags.length === 0,
							"猎人 II「匕首戏法」：无投掷标签的副近战武器在衍生 all_tags 自动获得「投掷 5」，且不污染原始 tags",
						);
						ok(
							tacKnife.system.active_profile.all_tags.find(t => t.lid === "tg_thrown")?.val === "5"
							&& tacKnife.system.active_profile.tags[0]?.val === "3",
							"猎人 II「匕首戏法」：原本投掷 3 的战术匕首自动升级为「投掷 5」，且原始 tags 仍保留 3",
						);
						ok(
							farKnife.system.active_profile.all_tags.find(t => t.lid === "tg_thrown")?.val === "6"
							&& L.weaponThrownVal(mainBlade, hunterMech) === 0
							&& L.weaponThrownVal(auxPistol, hunterMech) === 0,
							"猎人 II「匕首戏法」：投掷 >= 5 的副近战不降级，主近战与副远程武器不受影响",
						);

						// E2. 目标选择面板 attackReach 识别投掷射程与轮刃锁鞭线形 5 模板
						const segReach = L.attackReach({ state: { actor: hunterMech, item: segKnife } });
						const chakReach = L.attackReach({ state: { actor: hunterMech, item: chakram } });
						ok(segReach.reach === 5 && segReach.label === "威胁 1 / 投掷 5", `目标选择面板识别匕首戏法投掷射程（实际 reach=${segReach.reach}, label=${segReach.label}）`);
						ok(chakReach.reach === 5 && chakReach.aoe.some(a => a.type === "Line" && a.val === 5), "轮刃锁鞭在目标选择面板同时提供投掷 5 射程与线形 5 模板按钮");

						// E3. 智能近战挥砍 vs 远距投掷距离切换（邻接挥砍不受掩护影响且不离手；超威胁远投受掩护影响并标记武器已投出）
						const hunterTok = { id: "tok_hm", x: 0, y: 0, center: { x: 0, y: 0 }, actor: hunterMech, document: { uuid: "Scene.s.Token.hm", elevation: 0 } };
						const adjTok = { id: "tok_adj", name: "近身敌机", x: 100, y: 0, center: { x: 100, y: 0 }, actor: techVictim, document: { uuid: "Scene.s.Token.adj", elevation: 0 } };
						const farTok = { id: "tok_far", name: "远处敌机", x: 400, y: 0, center: { x: 400, y: 0 }, actor: techVictim, document: { uuid: "Scene.s.Token.far", elevation: 0 } };
						hunterMech.getActiveTokens = () => [hunterTok];
						docMap["Scene.s.Token.adj"] = adjTok.document;
						adjTok.document.actor = techVictim;
						docMap["Scene.s.Token.far"] = farTok.document;
						farTok.document.actor = techVictim;
						ctx.canvas = {
							...ctx.canvas,
							grid: { size: 100, measurePath: pts => ({ spaces: Math.round(Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) / 100), distance: Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) / 100 }) },
							tokens: { placeables: [hunterTok, adjTok, farTok], controlled: [hunterTok] },
						};

						// 邻接挥砍（距离 1 <= 威胁 1）：thrown 自动置为 false，攻击后武器仍在手中
						ctx.game.user.targets = new Set([adjTok]);
						const adjState = { actor: hunterMech, item: segKnife, data: {}, cardTargets: [{ uuid: "Scene.s.Token.adj", hit: true, crit: false }] };
						await v13Steps.get("initAttackData")(adjState);
						await v13Steps.get("setAttackTags")(adjState);
						await v13Steps.get("printAttackCard")(adjState);
						ok(
							adjState.data.acc_diff.weapon.thrown === false
							&& adjState.data.tags.some(t => t.lid === "tg_thrown" && String(t.val) === "5")
							&& !L.isWeaponThrownOut(hunterMech, segKnife),
							"邻接目标（距离 <= 威胁）：自动按常规近战挥砍结算（不吃投掷掩护惩罚、武器保留在手中不离手），且攻击卡保留投掷 5 标签",
						);

						// 远距投掷（距离 4 > 威胁 1）：thrown 自动置为 true，攻击后标记已投出并拦截再次使用
						ctx.game.user.targets = new Set([farTok]);
						const farState = { actor: hunterMech, item: segKnife, data: {}, cardTargets: [{ uuid: "Scene.s.Token.far", hit: true, crit: false }] };
						await v13Steps.get("initAttackData")(farState);
						await v13Steps.get("printAttackCard")(farState);
						ok(farState.data.acc_diff.weapon.thrown === true && L.isWeaponThrownOut(hunterMech, segKnife), "超出威胁的目标（距离 4 > 威胁 1）：自动切换为投掷攻击并在结算后标记该武器已投出");

						const hunterWarns = [];
						ctx.ui = { notifications: { info() {}, warn: s => hunterWarns.push(s), error() {} } };
						const blockedRepeat = await v13Steps.get("initAttackData")({ actor: hunterMech, item: segKnife, data: {} });
						ok(blockedRepeat === false && hunterWarns.some(w => /分段匕首.*已投出/.test(w)), "已投出未取回的近战武器再次发起攻击时自动拦截并提示取回条件");

						// 末日之斧（mw_kkca_doom_axe）：规则明确投掷后无需回收即可再次使用
						const doomState = { actor: hunterMech, item: doomAxe, data: {}, cardTargets: [{ uuid: "Scene.s.Token.far", hit: true, crit: false }] };
						await v13Steps.get("initAttackData")(doomState);
						await v13Steps.get("printAttackCard")(doomState);
						const doomRepeat = await v13Steps.get("initAttackData")({ actor: hunterMech, item: doomAxe, data: {} });
						ok(doomState.data.acc_diff.weapon.thrown === true && !L.isWeaponThrownOut(hunterMech, doomAxe) && doomRepeat === true, "末日之斧投掷后豁免离手锁定，无需拾回即可继续攻击");

						// “游隼”寻索阔剑（mw_ch_wandering_blade）：投掷超过射程 1 时自动获得引导并改为 1d3+2 动能伤害
						const wbState = { actor: hunterMech, item: wanderingBlade, data: {}, cardTargets: [{ uuid: "Scene.s.Token.far", hit: true, crit: false }] };
						await v13Steps.get("initAttackData")(wbState);
						await v13Steps.get("rollAttacks")(wbState);
						await v13Steps.get("printAttackCard")(wbState);
						ok(wbState.data.acc_diff.weapon.seeking === true && wbState._card.flags["lancer-cn"]?.cpDamageMod?.wanderingBladeThrownFar === true, "“游隼”寻索阔剑投掷目标距离 > 1 时自动开启引导（无视掩护与视线）并写入远投伤害修正");
						const wbDmgState = { actor: hunterMech, item: wanderingBlade, data: { lancerCnDamageMod: wbState._card.flags["lancer-cn"].cpDamageMod } };
						await v13Steps.get("showDamageHUD")(wbDmgState);
						ok(wbDmgState._hudSnapshot?.damage?.[0]?.val === "1d3+2" && wanderingBlade.system.active_profile.damage[0].val === "2", "“游隼”寻索阔剑远投伤害自动替换为 1d3+2 动能并在 HUD 关闭后无损还原物品原始数据");

						// E4. 攻击卡与机甲表拾回交互 + 猎人 II「匕首戏法」回合结束自动收回（对比无猎人 II 机甲）
						let farCardHtml = "";
						let farCardClick = null;
						const farCardRoot = {
							querySelector: sel => (sel === ".message-content" ? {
								insertAdjacentHTML: (_p, h) => { farCardHtml = h; },
								querySelector: s => (s === ".lancer-cn-status-row" ? { addEventListener: (_ev, fn) => { farCardClick = fn; }, remove() {} } : null),
							} : null),
						};
						L.onRenderChatMessage(farState._card, [farCardRoot]);
						ok(/已投出/.test(farCardHtml) && /data-lancer-cn-thrown="pickup"/.test(farCardHtml) && /data-lancer-cn-thrown="undo"/.test(farCardHtml), "投掷攻击卡自动渲染「已投出」提示、「自由动作拾回」与「撤销投出」按钮");

						const wpnBadgeOut = [];
						const rollBtnMock = { style: {}, title: "" };
						const wpnCardMock = {
							dataset: { uuid: wanderingBlade.uuid },
							querySelector: sel => {
								if (sel === ".lancer-cn-thrown-badge") return null;
								if (sel === ".roll-attack") return rollBtnMock;
								if (sel === ".lancer-body") return { insertAdjacentHTML: (_p, h) => wpnBadgeOut.push(h) };
								return null;
							},
						};
						const sheetTalentBarHtml = L.renderTalentControlHTML(hunterMech);
						L.onRenderActorSheet({ actor: hunterMech }, [{
							dataset: {},
							querySelectorAll: sel => (sel.includes(".mech_weapon.set[data-uuid]") ? [wpnCardMock] : []),
							querySelector: () => null,
						}]);
						ok(
							wpnBadgeOut.length === 1 && /已投出/.test(wpnBadgeOut[0]) && rollBtnMock.style.opacity === "0.45"
							&& /pickupThrown:h_seg/.test(sheetTalentBarHtml) && /pickupThrownAll/.test(sheetTalentBarHtml),
							"机甲表武器栏在武器已投出时半透明灰显攻击钮、注入「已投出 + 自由动作拾回」徽标，并在战术栏提供快捷拾回与全部拾回",
						);

						await L.executeTalentSheetAction(hunterMech, `pickupThrown:${wanderingBlade.id}`);
						ok(!L.isWeaponThrownOut(hunterMech, wanderingBlade) && L.isWeaponThrownOut(hunterMech, segKnife), "机甲表点击自由动作拾回可单独取回指定投出武器");

						// 对比：无猎人 II 的机甲回合结束不自动收回；具备猎人 II「匕首戏法」的机甲回合结束自动收回全部投出武器并发送提示卡
						const plainThrower = mkCpMech("普通投矛手", "mf_standard_pattern_i_everest");
						const plainKnife = mkHunterWpn("p_tac", "战术匕首", "mw_tactical_knife", "Auxiliary", "Melee", { tags: [{ lid: "tg_thrown", val: "3", is_thrown: true }] });
						plainKnife.actor = plainThrower;
						plainThrower.items.push(plainKnife);
						attachPilot(plainThrower, { talents: [["t_hunter", 1]] });
						await L.markWeaponThrown(plainThrower, plainKnife, "Scene.s.Token.far");
						await L.onUpdateCombatTurnEnd({
							round: 1,
							previous: { combatantId: "c_plain" },
							current: { combatantId: "c_hunter" },
							combatants: {
								get: id => (id === "c_plain" ? { id: "c_plain", name: "普通投矛手", actor: plainThrower } : { id: "c_hunter", name: "飞刀猎手", actor: hunterMech }),
								[Symbol.iterator]: function* () { yield { actor: plainThrower }; yield { actor: hunterMech }; },
							},
						}, { turn: 1 }, { direction: 1 });
						ok(L.isWeaponThrownOut(plainThrower, plainKnife), "未具备猎人 II「匕首戏法」的机甲在回合结束时投出武器不会自动飞回");

						await L.onUpdateCombatTurnEnd({
							round: 1,
							previous: { combatantId: "c_hunter" },
							current: { combatantId: "c_plain" },
							combatants: {
								get: id => (id === "c_hunter" ? { id: "c_hunter", name: "飞刀猎手", actor: hunterMech } : { id: "c_plain", name: "普通投矛手", actor: plainThrower }),
								[Symbol.iterator]: function* () { yield { actor: plainThrower }; yield { actor: hunterMech }; },
							},
						}, { turn: 0 }, { direction: 1 });
						ok(!L.isWeaponThrownOut(hunterMech, segKnife) && L.getThrownWeapons(hunterMech).length === 0 && /匕首戏法 · 投掷武器自动收回/.test(chatCreated.at(-1)?.content ?? ""), "猎人 II「匕首戏法」：回合结束时自动收回本机甲投出的全部武器并发送战报提示卡");

						// E5. 猎人 I「跳扑」（1/轮飞行 3 格）与猎人 III「蔑刃」（1/轮自由动作投掷副近战且禁绝一切额外伤害）
						hunterTalItem.system.curr_rank = 3;
						await L.executeTalentSheetAction(hunterMech, "hunterLunge");
						ok(L.getCombatState(hunterMech).usedHunterLunge === true && /猎人 · 跳扑/.test(chatCreated.at(-1)?.content ?? ""), "猎人 I「跳扑」：点击机甲表按钮发出无视交战与反应的 3 格飞行卡并记为本轮已用");
						await L.executeTalentSheetAction(hunterMech, "hunterLunge");
						ok(L.getCombatState(hunterMech).usedHunterLunge === false, "猎人 I「跳扑」：本轮已用时再次点击支持防误触重置");

						let lastDisdainState = null;
						ctx.game.lancer.flows.set("WeaponAttackFlow", class {
							constructor(u, d) {
								this.item = docMap[u] ?? u;
								this.state = { actor: this.item.actor, item: this.item, data: { ...(d ?? {}) }, cardTargets: [{ uuid: "Scene.s.Token.adj", hit: true, crit: false }] };
							}
							async begin() {
								const okInit = await v13Steps.get("initAttackData")(this.state);
								if (okInit === false) return false;
								await v13Steps.get("setAttackTags")(this.state);
								await v13Steps.get("rollAttacks")(this.state);
								await v13Steps.get("printAttackCard")(this.state);
								lastDisdainState = this.state;
								return true;
							}
						});

						// 先只保留 tacKnife 为唯一未投出副近战（将其余副近战标为已投出），并让机甲处于超温危域测试「蔑刃不能造成额外伤害」
						for (const w of [segKnife, farKnife, chakram, wanderingBlade]) await L.markWeaponThrown(hunterMech, w, "Scene.s.Token.far");
						hunterMech.statuses.add("dangerzone");
						await L.setCombatState(hunterMech, { usedNuCavBonus: false, usedHunterDisdainful: false });

						ctx.game.user.targets = new Set([adjTok]);
						const mainHitState = { actor: hunterMech, item: mainBlade, data: {}, cardTargets: [{ uuid: "Scene.s.Token.adj", hit: true, crit: false }] };
						await v13Steps.get("initAttackData")(mainHitState);
						await v13Steps.get("printAttackCard")(mainHitState);
						const mainHitInfo = L.analyzeCard(mainHitState._card);
						ok(mainHitInfo.weaponRiders.some(r => r.kind === "hunterDisdainful"), "猎人 III「蔑刃」：近战攻击命中卡自动生成自由动作投掷副近战武器按钮");

						await L.executeCardRider(mainHitState._card, mainHitInfo, "hunterDisdainful");
						ok(
							lastDisdainState?.item === tacKnife
							&& lastDisdainState?.data?.acc_diff?.weapon?.thrown === true
							&& L.isWeaponThrownOut(hunterMech, tacKnife)
							&& lastDisdainState?._card?.flags?.["lancer-cn"]?.cpDamageMod?.noBonusDamage === true
							&& L.getCombatState(hunterMech).usedHunterDisdainful === true,
							"猎人 III「蔑刃」：自动筛选未投出的可用副近战武器强制以投掷模式发起攻击、标记离手并写入禁额外伤害标记",
						);

						const disdainDmgState = {
							actor: hunterMech,
							item: tacKnife,
							data: {
								lancerCnDamageMod: lastDisdainState._card.flags["lancer-cn"].cpDamageMod,
								bonus_damage: [{ type: "Kinetic", val: "1d6" }],
								damage_hud_data: { base: { bonusDamage: [{ type: "Kinetic", val: "1d6" }] }, weapon: { bonusDamage: [] }, targets: [{ bonusDamage: [{ type: "Kinetic", val: "1d6" }] }] },
							},
						};
						await v13Steps.get("setDamageTags")(disdainDmgState);
						await v13Steps.get("rollReliable")(disdainDmgState);
						ok(
							disdainDmgState.data.bonus_damage.length === 0
							&& disdainDmgState.data.damage_hud_data.base.bonusDamage.length === 0
							&& disdainDmgState.data.damage_hud_data.targets[0].bonusDamage.length === 0
							&& L.getCombatState(hunterMech).usedNuCavBonus === false,
							"猎人 III「蔑刃」：严格剥离全部额外伤害，且不会误消耗本回合核骑兵等 1/回合额外伤害充能",
						);

						await L.onUpdateCombatTurnEnd({ combatants: [{ actor: hunterMech }] }, { round: 3 }, { direction: 1 });
						ok(L.getCombatState(hunterMech).usedHunterLunge === false && L.getCombatState(hunterMech).usedHunterDisdainful === false, "进入新一轮时自动重置猎人 I「跳扑」与猎人 III「蔑刃」的每轮限次");
						hunterMech.statuses.delete("dangerzone");

						// =========================================================
						// F. NPC 武器伤害流程修复、非链接 NPC 指示物定位与未锁定目标伤害卡兜底应用（1.15.1）
						// =========================================================
						{
							const origTierArray = [
								[{ type: "Kinetic", val: "6" }],
								[{ type: "Kinetic", val: "9" }],
								[{ type: "Kinetic", val: "12" }],
							];
							const npcAssault = mkCpMech("突击兵", "mf_standard_pattern_i_everest", { isOwner: true });
							npcAssault.id = "npc_assault";
							npcAssault.uuid = "Scene.s.Token.npc_a.Actor.npc_assault";
							npcAssault.type = "npc";
							npcAssault.is_npc = () => true;
							npcAssault.is_mech = () => false;
							npcAssault.system.tier = 2;

							const npcRifle = {
								id: "npcf_rifle",
								uuid: "Scene.s.Token.npc_a.Actor.npc_assault.Item.npcf_rifle",
								type: "npc_feature",
								name: "重型突击步枪",
								actor: npcAssault,
								parent: npcAssault,
								is_npc_feature: () => true,
								system: {
									lid: "npcf_assault_heavy_assault_rifle",
									type: "Weapon",
									weapon_type: "Main Rifle",
									tier_override: 0,
									damage: origTierArray,
									range: [{ type: "Range", val: 10 }],
									tags: [{ lid: "tg_reliable", val: "{2/3/4}", is_reliable: true, tierVal: t => [2, 3, 4][t - 1] }],
									all_tags: [{ lid: "tg_reliable", val: "{2/3/4}", is_reliable: true, tierVal: t => [2, 3, 4][t - 1] }],
								},
							};
							const npcBlade = {
								id: "npcf_blade",
								uuid: "Scene.s.Token.npc_a.Actor.npc_assault.Item.npcf_blade",
								type: "npc_feature",
								name: "战术投斧",
								actor: npcAssault,
								parent: npcAssault,
								is_npc_feature: () => true,
								system: {
									lid: "npcf_berserker_chain_axe",
									type: "Weapon",
									weapon_type: "Heavy Melee",
									tier_override: 0,
									damage: [[{ type: "Kinetic", val: "1d6+2" }]], // 单层级自定义 NPC 武器容错测试
									range: [{ type: "Threat", val: 1 }],
									tags: [{ lid: "tg_thrown", val: "5", is_thrown: true }],
									all_tags: [{ lid: "tg_thrown", val: "5", is_thrown: true }],
								},
							};
							const npcTech = {
								id: "npcf_tech",
								uuid: "Scene.s.Token.npc_a.Actor.npc_assault.Item.npcf_tech",
								type: "npc_feature",
								name: "逻辑炸弹",
								actor: npcAssault,
								parent: npcAssault,
								is_npc_feature: () => true,
								system: {
									lid: "npcf_witch_logic_bomb",
									type: "Tech",
									tech_type: "Quick",
									tier_override: 0,
									tags: [
										{ lid: "tg_ap", is_ap: true },
										{ lid: "tg_reliable", val: "{1/2/3}", is_reliable: true, tierVal: t => t },
									],
								},
							};
							npcAssault.items = [npcRifle, npcBlade, npcTech];
							docMap[npcAssault.uuid] = npcAssault;
							docMap[npcRifle.uuid] = npcRifle;
							docMap[npcBlade.uuid] = npcBlade;
							docMap[npcTech.uuid] = npcTech;

							// F1. NPC 武器 showDamageHUD：保留二维层级伤害数组不崩溃、匹配当前层级、支持 tier_override 与单层级回退，且退出后无损还原原数组引用
							const npcDmgSt1 = { actor: npcAssault, item: npcRifle, data: {} };
							const okHud1 = await v13Steps.get("showDamageHUD")(npcDmgSt1);
							ok(
								okHud1 === true
								&& Array.isArray(npcDmgSt1._npcHudDamage)
								&& npcDmgSt1._npcHudDamage[0]?.val === "9"
								&& npcRifle.system.damage === origTierArray
								&& Array.isArray(npcRifle.system.damage[1])
								&& npcRifle.system.damage[1][0].val === "9",
								"NPC 武器掷伤害（showDamageHUD）：保持二维层级数组不触发 .map 崩溃，准确读取 T2 伤害（9）并在退出后无损还原原始二维数组",
							);

							npcRifle.system.tier_override = 3;
							const npcDmgSt2 = { actor: npcAssault, item: npcRifle, data: {} };
							await v13Steps.get("showDamageHUD")(npcDmgSt2);
							npcRifle.system.tier_override = 0;
							ok(npcDmgSt2._npcHudDamage?.[0]?.val === "12" && npcRifle.system.damage === origTierArray, "NPC 武器设置 tier_override=3 时在 T2 NPC 上准确读取 T3 伤害（12）且还原原数组");

							npcAssault.system.tier = 3;
							const npcDmgSt3 = { actor: npcAssault, item: npcBlade, data: {} };
							await v13Steps.get("showDamageHUD")(npcDmgSt3);
							npcAssault.system.tier = 2;
							ok(npcDmgSt3._npcHudDamage?.[0]?.val === "1d6+2", "仅填写了 T1 单层伤害的自定义 NPC 武器在高阶（T3）NPC 上自动回退有效层级而不崩溃");

							// F2. 非 Weapon 类型的 NPC 特性（如 Tech 科技攻击）通过 setDamageTags 并不报错拦截
							const npcTechDmgSt = { actor: npcAssault, item: npcTech, data: {} };
							const okTechTags = await v13Steps.get("setDamageTags")(npcTechDmgSt);
							ok(
								okTechTags === true
								&& npcTechDmgSt.data.ap === true
								&& npcTechDmgSt.data.reliable === true
								&& npcTechDmgSt.data.reliable_val === 2,
								"非 Weapon 类型的 NPC 科技特性触发伤害流程时不报「can't deal damage」，并准确提取穿甲与当前层级可靠值（T2=2）",
							);

							// F3. NPC 武器类型识别与角色表投出武器徽标
							await L.markWeaponThrown(npcAssault, npcBlade, "Scene.s.Token.adj");
							const npcSheetBadgeOut = [];
							const npcRollBtnMock = { style: {}, title: "" };
							L.onRenderActorSheet({ actor: npcAssault }, [{
								dataset: {},
								querySelectorAll: sel => (sel.includes(".npc_feature.set[data-uuid]") ? [{
									dataset: { uuid: npcBlade.uuid },
									querySelector: s => (s === ".lancer-cn-thrown-badge" ? null : s === ".roll-attack" ? npcRollBtnMock : s === ".lancer-body" ? { insertAdjacentHTML: (_p, h) => npcSheetBadgeOut.push(h) } : null),
								}] : []),
								querySelector: () => null,
							}]);
							ok(npcSheetBadgeOut.length === 1 && /已投出/.test(npcSheetBadgeOut[0]) && npcRollBtnMock.style.opacity === "0.45", "NPC 角色表同样为已投出的 NPC 投掷近战武器渲染已投出徽标与自由动作拾回按钮");
							await L.retrieveThrownWeapon(npcAssault, npcBlade);

							// F4. 非链接（actorLink=false）NPC 指示物在 GM 当前左键选中玩家棋子时仍能准确定位自身位置、测距与自动选敌
							const npcTok = {
								id: "tok_npc_a", name: "突击兵", x: 0, y: 0, center: { x: 0, y: 0 }, visible: true,
								actor: npcAssault,
								document: { id: "tok_npc_a", uuid: "Scene.s.Token.npc_a", actorId: "npc_base", disposition: -1, elevation: 0 },
							};
							npcTok.document.object = npcTok;
							npcAssault.token = npcTok.document;
							npcAssault.getActiveTokens = linked => (linked ? [] : [npcTok]); // 真实 Foundry 非链接合成角色：getActiveTokens(true) 返回 []

							const lonePlayerMech = mkCpMech("玩家前锋", "mf_nelson", { isOwner: true, armor: 2, hp: 14, overshield: 0 });
							let playerDmgCalcCalls = [];
							lonePlayerMech.damageCalc = async (applied, opts) => { playerDmgCalcCalls.push({ applied, opts }); };
							const lonePlayerTok = {
								id: "tok_pl_1", name: "玩家前锋", x: 300, y: 0, center: { x: 300, y: 0 }, visible: true,
								actor: lonePlayerMech,
								document: { id: "tok_pl_1", uuid: "Scene.s.Token.pl1", actorId: lonePlayerMech.id, actor: lonePlayerMech, disposition: 1, elevation: 0 },
								setTarget(v) { if (v) ctx.game.user.targets.add(this); else ctx.game.user.targets.delete(this); },
							};
							lonePlayerTok.document.object = lonePlayerTok;
							docMap["Scene.s.Token.pl1"] = lonePlayerTok.document;

							ctx.game.user.isGM = true;
							ctx.game.user.targets = new Set();
							log.settingValues["lancer-cn.targetPicker"] = true;
							log.settingValues["lancer-cn.targetAutoPick"] = true;
							ctx.canvas = {
								...ctx.canvas,
								grid: { size: 100, measurePath: pts => ({ spaces: Math.round(Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) / 100), distance: Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) / 100 }) },
								tokens: {
									placeables: [npcTok, lonePlayerTok],
									controlled: [lonePlayerTok], // 模拟 GM 此前左键点击了玩家机甲（选中控制的是玩家而非 NPC）
									get: id => [npcTok, lonePlayerTok].find(t => t.id === id),
								},
							};
							const fakeNpcAtkFlow = { constructor: { name: "WeaponAttackFlow" }, state: { actor: npcAssault, item: npcRifle, data: {} } };
							L.openTargetPicker(fakeNpcAtkFlow);
							ok(
								L.targetSession()?.token === npcTok && ctx.game.user.targets.has(lonePlayerTok),
								"非链接 NPC 发起攻击时（即使 GM 当前左键选中控制的是玩家棋子），准确解析 NPC 自身指示物位置、测算射程并自动锁定射程内唯一玩家敌机",
							);
							L.closeTargetPicker(fakeNpcAtkFlow, false);

							// F5. 未锁定目标伤害卡兜底应用栏（decorateDamageCard + applyUntargetedDamageFromCard）
							const mkUntargetedRoot = () => {
								const appended = [];
								const listeners = {};
								let selectEl = null;
								let previewEl = null;
								let btnEl = null;
								const host = {
									append: el => {
										appended.push(el);
									},
								};
								const ownerDocument = {
									createElement: tag => {
										const el = {
											tagName: tag.toUpperCase(),
											className: "",
											style: {},
											_html: "",
											set innerHTML(v) {
												this._html = v;
												selectEl = { value: "1", addEventListener: (ev, fn) => { listeners[`sel:${ev}`] = fn; } };
												previewEl = { textContent: "" };
												btnEl = { addEventListener: (ev, fn) => { listeners[`btn:${ev}`] = fn; } };
											},
											get innerHTML() { return this._html; },
											querySelector: s => {
												if (s === ".lancer-cn-untargeted-mult") return selectEl;
												if (s === ".lancer-cn-untargeted-preview") return previewEl;
												if (s === "[data-lancer-cn-apply-untargeted]") return btnEl;
												return null;
											},
											addEventListener: (ev, fn) => { listeners[`bar:${ev}`] = fn; },
										};
										return el;
									},
								};
								return {
									ownerDocument,
									appended,
									listeners,
									getSelect: () => selectEl,
									getPreview: () => previewEl,
									querySelectorAll: () => [],
									querySelector: s => {
										if (s === ".lancer-cn-untargeted-apply") return appended[0] ?? null;
										if (s.includes(".card")) return host;
										return null;
									},
								};
							};

							// 燃烧检定清除卡（damageResults 为空）不应注入兜底应用栏
							const emptyBurnRoot = mkUntargetedRoot();
							const emptyBurnMsg = mkFlagMsg("burn_ok", { lancer: { damageData: { damageResults: [], critDamageResults: [], targetDamageResults: [] } } }, { speaker: { token: "tok_npc_a" } });
							L.decorateDamageCard(emptyBurnMsg, emptyBurnRoot, emptyBurnMsg.flags.lancer.damageData);
							ok(emptyBurnRoot.appended.length === 0, "无伤害数值的卡片（如燃烧清除成功卡）不会注入未锁定兜底应用栏");

							// 未锁定目标掷出的有效 NPC 伤害卡：注入兜底应用栏 + 实时结算预览
							const untargetedDmgData = {
								ap: false,
								paracausal: false,
								half_damage: false,
								damageResults: [
									{ d_type: "Kinetic", roll: { total: 9 }, bonus: false },
									{ d_type: "Energy", roll: { total: 4 }, bonus: true },
								],
								critDamageResults: [],
								targetDamageResults: [],
							};
							const untargetedMsg = mkFlagMsg("npc_untgt_dmg", { lancer: { damageData: untargetedDmgData } }, { speaker: { token: "tok_npc_a", actor: npcAssault.id } });
							ctx.game.user.targets = new Set();
							ctx.canvas.tokens.controlled = [lonePlayerTok]; // GM 左键选中了玩家机甲
							const untargetedRoot = mkUntargetedRoot();
							L.decorateDamageCard(untargetedMsg, untargetedRoot, untargetedDmgData);
							ok(
								untargetedRoot.appended.length === 1
								&& /应用伤害（锁定\/选中目标）/.test(untargetedRoot.appended[0].innerHTML)
								&& /玩家前锋：结算预览：-11 HP/.test(untargetedRoot.getPreview()?.textContent ?? ""),
								`未锁定目标伤害卡自动注入兜底应用按钮并实时预览受击者扣血（9动能+4能量 扣 2 护甲 = -11 HP，实际预览=${untargetedRoot.getPreview()?.textContent}）`,
							);

							// 仅选中攻击者自身（NPC 自己）且未按 T 锁定时：防误伤拦截，绝不扣 NPC 自己的血
							let npcSelfDmgCalled = false;
							npcAssault.damageCalc = async () => { npcSelfDmgCalled = true; };
							const untgtWarns = [];
							ctx.ui = { notifications: { info() {}, warn: s => untgtWarns.push(s), error() {} } };
							ctx.canvas.tokens.controlled = [npcTok];
							const selfRes = await L.applyUntargetedDamageFromCard(untargetedMsg, untargetedDmgData, { multiple: 1 });
							ok(selfRes.ok === false && selfRes.reason === "self_only" && !npcSelfDmgCalled && untgtWarns.some(w => /角色自身/.test(w)), "仅左键选中攻击者自身指示物时自动拦截防误伤，不会把伤害误扣在攻击方 NPC 身上");

							// GM 左键选中玩家机甲（未按 T 锁定）点击应用伤害：准确对玩家机甲调用 damageCalc
							playerDmgCalcCalls = [];
							ctx.canvas.tokens.controlled = [lonePlayerTok];
							const ctrlRes = await L.applyUntargetedDamageFromCard(untargetedMsg, untargetedDmgData, { multiple: 1 });
							ok(
								ctrlRes.ok === true
								&& playerDmgCalcCalls.length === 1
								&& playerDmgCalcCalls[0].applied.Kinetic === 9
								&& playerDmgCalcCalls[0].applied.Energy === 4
								&& playerDmgCalcCalls[0].opts.multiple === 1,
								"GM 左键选中玩家机甲后点击未锁定伤害卡兜底按钮，直接对玩家机甲结算 9 动能 + 4 能量伤害",
							);

							// 按 T 锁定多名目标且选择 0.5× 倍率时：额外伤害（bonus=true）按多目标规则自动减半（4 → 2）并以 0.5 倍率结算
							const secondAllyMech = mkCpMech("玩家支援", "mf_lancaster", { isOwner: true, armor: 1, hp: 12 });
							let secondAllyCalls = [];
							secondAllyMech.damageCalc = async (applied, opts) => { secondAllyCalls.push({ applied, opts }); };
							const secondAllyTok = {
								id: "tok_pl_2", name: "玩家支援",
								actor: secondAllyMech,
								document: { id: "tok_pl_2", uuid: "Scene.s.Token.pl2", actor: secondAllyMech },
							};
							playerDmgCalcCalls = [];
							ctx.game.user.targets = new Set([lonePlayerTok, secondAllyTok]);
							const multiRes = await L.applyUntargetedDamageFromCard(untargetedMsg, untargetedDmgData, { multiple: 0.5 });
							ok(
								multiRes.ok === true
								&& multiRes.appliedCount === 2
								&& playerDmgCalcCalls[0]?.applied.Kinetic === 9
								&& playerDmgCalcCalls[0]?.applied.Energy === 2
								&& playerDmgCalcCalls[0]?.opts.multiple === 0.5
								&& secondAllyCalls[0]?.applied.Energy === 2,
								"按 T 锁定多名目标结算时：优先取锁定目标、多目标额外伤害自动减半（4→2），并透传所选抗性倍率（0.5×）",
							);
							ctx.game.user.targets = new Set();

							// F6. NPC 模板核心特征兼容与被动自动化（1.15.2）
							// (a) 中文老兵「传奇」（npcf_cn_veteran_11）与怪形「独特生理机能」（npcf_cn_monstrosity_1）兼容原生结构/过热表并无损还原 ID
							const vetMonNpc = {
								id: "npc_vet_mon", uuid: "Actor.npc_vet_mon", name: "老兵怪形", type: "npc", isOwner: true,
								is_npc: () => true,
								statuses: new Set(),
								system: { tier: 2, structure: { value: 2, max: 3 }, stress: { value: 1, max: 2 } },
								items: [
									{ type: "npc_feature", name: "独特生理机能", system: { lid: "npcf_cn_monstrosity_1" } },
									{ type: "npc_feature", name: "传奇", system: { lid: "npcf_cn_veteran_11" } },
								],
							};
							vetMonNpc.itemTypes = { npc_feature: vetMonNpc.items };
							const monStrState = { actor: vetMonNpc, data: { remStruct: 2, embedButtons: [] } };
							await v13Steps.get("rollStructureTable")(monStrState);
							await v13Steps.get("structureInsertDismembermentButton")(monStrState);
							await v13Steps.get("structureInsertSecondaryRollButton")(monStrState);
							const monOvhState = { actor: vetMonNpc, data: { remStress: 1 } };
							await v13Steps.get("rollOverheatTable")(monOvhState);
							ok(
								monStrState.data.roll_str === "{1d6kl1, 1d6kl1}kh"
								&& monOvhState.data.roll_str === "{1d6kl1, 1d6kl1}kh"
								&& monStrState.data.desc.includes("structureMonstrosity")
								&& monStrState.data.embedButtons.includes("dismemberDamage")
								&& !monStrState.data.embedButtons.includes("secondaryStructure")
								&& vetMonNpc.items[0].system.lid === "npcf_cn_monstrosity_1"
								&& vetMonNpc.items[1].system.lid === "npcf_cn_veteran_11",
								"中文老兵「传奇」与怪形「独特生理机能」在结构/过热检定中准确触发双骰取高与怪形专属表，并在执行后无损还原中文 LID",
							);

							// (b) NPC 科技特性 tier_override（1~3）下标偏移修复 + effect/tags 补齐
							const witchTech = {
								id: "nf_witch_tear", uuid: "Item.nf_witch_tear", name: "撕裂逻辑", type: "npc_feature",
								is_npc_feature: () => true,
								system: {
									lid: "npcf_cn_witch_2", type: "Tech", tech_type: "Quick", tech_attack: true,
									tier_override: 3,
									attack_bonus: [2, 4, 6],
									accuracy: [1, 1, 2],
									effect: "<div>目标受到 2/3/4 热度并陷入缓慢。</div>",
									tags: [{ lid: "tg_quick_tech", val: "" }],
								},
							};
							const witchNpc = {
								id: "npc_witch", uuid: "Actor.npc_witch", name: "女巫", type: "npc", isOwner: true,
								is_npc: () => true,
								statuses: new Set(),
								system: { tier: 1, sys: 2 },
								items: [witchTech, { type: "npc_feature", name: "军团", system: { lid: "npcf_cn_ultra_24" } }],
							};
							const witchT3State = { actor: witchNpc, item: witchTech, data: {} };
							await v13Steps.get("initTechAttackData")(witchT3State);
							ok(
								witchT3State.data.grit === 6
								&& witchT3State.data.acc_diff.base.accuracy === 3
								&& witchT3State.data.effect.includes("撕裂逻辑") === false
								&& witchT3State.data.effect.includes("2/3/4 热度")
								&& witchT3State.data.tags.length === 1
								&& witchTech.system.tier_override === 3
								&& witchNpc.system.tier === 1,
								"NPC 科技特性设置 tier_override=3 时准确读取 T3 攻击加值(+6)与准度(+2，叠加超体军团+1=3)，补齐 effect/tags 且不污染角色原层级",
							);
							witchTech.system.tier_override = 1;
							witchNpc.system.tier = 3;
							const witchT1State = { actor: witchNpc, item: witchTech, data: {} };
							await v13Steps.get("initTechAttackData")(witchT1State);
							ok(witchT1State.data.grit === 2 && witchNpc.system.tier === 3, "NPC 科技特性设置 tier_override=1 时准确读取 T1 攻击加值(+2)而非误偏到 T2");

							// (c) 海盗「分裂弹」（npcf_cn_pirate_4）会心 +3 固定额外伤害（可与「致命」+1d6 叠加）
							const pirateNpc = {
								id: "npc_pirate", uuid: "Actor.npc_pirate", name: "海盗突击兵", type: "npc", isOwner: true,
								is_npc: () => true,
								system: { tier: 1 },
								items: [
									{ type: "npc_feature", name: "致命", system: { lid: "npcf_cn_pirate_1" } },
									{ type: "npc_feature", name: "分裂弹", system: { lid: "npcf_cn_pirate_4" } },
								],
							};
							const pirateCritState = {
								actor: pirateNpc,
								data: {
									has_crit_hit: true,
									damage: [{ type: "Kinetic", val: "6" }],
									crit_damage_results: [{ d_type: "Kinetic", roll: { total: 6 }, bonus: false }],
									damage_hud_data: { targets: [{ targetUuid: "Scene.s.Token.pl1" }] },
									targets: [{ target: lonePlayerTok, crit: true, half_damage: false, damage: [{ type: "Kinetic", amount: 6 }] }],
								},
							};
							await v13Steps.get("rollCritDamage")(pirateCritState);
							ok(
								pirateCritState.data.crit_damage_results.length === 3
								&& pirateCritState.data.crit_damage_results[2].roll.total === 3
								&& pirateCritState.data.targets[0].damage.reduce((s, d) => s + d.amount, 0) === 13,
								"海盗同时具备「致命」(+1d6=4) 与「分裂弹」(+3) 时，会心一击自动追加两段额外伤害（6+4+3=13）",
							);

							// (d) NPC 模板无条件状态免疫（卓越骨架 / 卓越反应堆 / 至高维护 / 势不可挡 / 活体武器 / 飞行物）
							const immuneUltra = {
								id: "npc_imm_u", uuid: "Actor.npc_imm_u", name: "堡垒超体", type: "npc", isOwner: true,
								is_npc: () => true,
								statuses: new Set(),
								toggleStatusEffect: async (st, { active }) => { if (active) immuneUltra.statuses.add(st); else immuneUltra.statuses.delete(st); },
								items: [
									{ type: "npc_feature", name: "卓越骨架", system: { lid: "npcf_cn_ultra_28" } },
									{ type: "npc_feature", name: "卓越反应堆", system: { lid: "npcf_cn_ultra_29" } },
									{ type: "npc_feature", name: "至高维护", system: { lid: "npcf_cn_ultra_31" } },
									{ type: "npc_feature", name: "势不可挡", system: { lid: "npcf_cn_ultra_33" } },
								],
							};
							docMap[immuneUltra.uuid] = immuneUltra;
							for (const blockedSt of ["slow", "shredded", "immobilized", "stunned", "exposed", "jammed", "prone"]) {
								const immRes = await L.setActorStatus(immuneUltra.uuid, blockedSt, true);
								ok(immRes.immune === true && !immuneUltra.statuses.has(blockedSt), `超体模板特征自动免疫状态 ${blockedSt}`);
							}
							const lockRes = await L.setActorStatus(immuneUltra.uuid, "lockon", true);
							ok(lockRes.changed === true && immuneUltra.statuses.has("lockon"), "非免疫状态（如锁定）仍可正常施加给超体 NPC");

							// (e) NPC 模板攻击、科技攻防与系统豁免自动修正（至高近战 / 卓越索敌 / 视域 / 固化目标 / 要塞 / 科技脆弱）
							const ultraAttacker = {
								id: "npc_u_atk", uuid: "Actor.npc_u_atk", name: "剑圣超体", type: "npc", isOwner: true,
								is_npc: () => true,
								statuses: new Set(),
								system: { tier: 2 },
								items: [
									{ type: "npc_feature", name: "至高近战", system: { lid: "npcf_cn_ultra_32" } },
									{ type: "npc_feature", name: "卓越索敌", system: { lid: "npcf_cn_ultra_30" } },
									{ type: "npc_feature", name: "视域", system: { lid: "npcf_cn_ultra_26" } },
								],
							};
							const meleeNpcState = {
								actor: ultraAttacker,
								item: npcBlade,
								targets: [{ target: lonePlayerTok, accuracy: 0, difficulty: 0, cover: 0, plugins: { invisibility: { data: 1 } } }],
								data: { attack_type: "Melee" },
							};
							await v13Steps.get("initAttackData")(meleeNpcState);
							ok(
								meleeNpcState.data.acc_diff.base.accuracy === 1
								&& meleeNpcState.data.acc_diff.targets[0].plugins.invisibility.data === -1,
								"超体「至高近战」近战攻击自动 +1 准度，「视域」自动将目标隐形插件置为忽略(-1)",
							);
							const rangedNpcState = {
								actor: ultraAttacker,
								item: npcRifle,
								targets: [{ target: lonePlayerTok, accuracy: 0, difficulty: 0, cover: 2 }],
								data: { attack_type: "Ranged" },
							};
							await v13Steps.get("initAttackData")(rangedNpcState);
							ok(rangedNpcState.data.acc_diff.targets[0].cover === 0, "超体「卓越索敌」远程攻击自动忽略目标软/硬掩护");

							const hardenedVet = {
								id: "npc_h_vet", uuid: "Actor.npc_h_vet", name: "固化老兵", type: "npc", isOwner: true,
								is_npc: () => true,
								statuses: new Set(),
								system: { tier: 2, sys: 1 },
								items: [{ type: "npc_feature", name: "固化目标", system: { lid: "npcf_cn_veteran_8" } }],
							};
							const rpvBot = {
								id: "npc_rpv", uuid: "Actor.npc_rpv", name: "无人战车", type: "npc", isOwner: true,
								is_npc: () => true,
								statuses: new Set(),
								system: { tier: 1, sys: 0 },
								items: [{ type: "npc_feature", name: "科技脆弱", system: { lid: "npcf_cn_rpv_3" } }],
							};
							const techVsNpcState = {
								actor: goblinHacker,
								item: docMap["Item.horos1"],
								targets: [
									{ target: { actor: hardenedVet }, accuracy: 0, difficulty: 0 },
									{ target: { actor: rpvBot }, accuracy: 0, difficulty: 0 },
								],
								data: {},
							};
							await v13Steps.get("initTechAttackData")(techVsNpcState);
							ok(
								techVsNpcState.data.acc_diff.targets[0].difficulty === 1
								&& techVsNpcState.data.acc_diff.targets[1].accuracy === 1,
								"对带有「固化目标」的老兵发起科技攻击自动 +1 难度，对带有「科技脆弱」的 RPV 发起科技攻击自动 +1 准度",
							);
							const vetSaveState = { actor: hardenedVet, data: { title: "系统豁免（DC 14）", path: "system.sys" } };
							await v13Steps.get("initStatRollData")(vetSaveState);
							ok(vetSaveState.data.acc_diff.base.accuracy === 1, "带有「固化目标」的 NPC 进行系统豁免时自动 +1 准度");
						}
					}
				}
			}
		}
	}

	// ---- 鼠标悬停感应范围雷达圈（1.14.0）
	{
		const L = ctx.LancerCN;
		const sHover = log.settings["lancer-cn.sensorHoverOverlay"];
		const sScope = log.settings["lancer-cn.sensorHoverScope"];
		ok(sHover && sHover.scope === "client" && sHover.config === true && sHover.default === true, "应注册客户端设置「鼠标悬停显示感应范围」（默认开启）");
		ok(sScope && sScope.scope === "world" && sScope.config === true && sScope.default === "friendly" && sScope.choices?.friendly && sScope.choices?.all, "应注册世界设置「悬停感应圈可见范围」（默认友方与拥有观察权限的角色）");
		ok(typeof hooks.hoverToken === "function" && typeof hooks.refreshToken === "function" && typeof hooks.canvasTearDown === "function", "应注册 hoverToken / refreshToken / canvasTearDown 钩子");

		const hexGrid = L.makeHexGrid(4, 100);
		const mkSensorTok = (id, type, sensorRange, offsets, disp = 1, extra = {}) => {
			const c0 = hexGrid.getCenterPoint(offsets[0]);
			const tok = {
				id, x: c0.x, y: c0.y, center: c0, visible: true, hover: false,
				actor: {
					id: `act_${id}`, type, isOwner: disp === 1,
					system: { sensor_range: sensorRange, size: offsets.length > 1 ? 2 : 1 },
					testUserPermission: (_u, perm) => !!(extra.observer && perm === "OBSERVER"),
				},
				document: {
					id, disposition: disp, hidden: !!extra.hidden, width: offsets.length > 1 ? 2 : 1,
					getOccupiedGridSpaceOffsets: () => offsets,
				},
				...extra.tokProps,
			};
			tok.document.object = tok;
			return tok;
		};

		// 1. 六角格有向半边抵消几何：Size 1 感应 1（7 格、18 条外边界，无内部拼接线）与感应 2（19 格、30 条外边界）及缓存复用
		const s1R1 = mkSensorTok("m_r1", "mech", 1, [{ i: 3, j: 3 }]);
		const gR1 = L.computeSensorGeometry(s1R1, hexGrid);
		ok(gR1 && gR1.mode === "grid" && gR1.cellsCount === 7 && gR1.loops.length === 1 && gR1.loops[0].length === 18, `六角格 Size 1 感应 1 应精确覆盖 7 格并消去内部公共边合成单条 18 顶点闭合外轮廓（实际 ${gR1?.cellsCount} 格 / ${gR1?.loops?.[0]?.length} 顶点）`);

		const s1R2 = mkSensorTok("m_r2", "mech", 2, [{ i: 3, j: 3 }]);
		const gR2 = L.computeSensorGeometry(s1R2, hexGrid);
		const gR2Cached = L.computeSensorGeometry(s1R2, hexGrid);
		ok(gR2 && gR2.cellsCount === 19 && gR2.loops.length === 1 && gR2.loops[0].length === 30 && gR2 === gR2Cached, "六角格 Size 1 感应 2 精确覆盖 19 格、合成 30 顶点外轮廓且命中几何缓存");

		// 2. 多格大型机甲：标准 Size 2 品字形三角占地（3 格两两邻接）感应 1 覆盖 12 格 / 24 顶点，凹折形占地覆盖 13 格 / 26 顶点，均无内部拼接边
		const s2Tri = mkSensorTok("m_s2", "mech", 1, [{ i: 3, j: 3 }, { i: 4, j: 4 }, { i: 3, j: 4 }]);
		const gS2Tri = L.computeSensorGeometry(s2Tri, hexGrid);
		ok(gS2Tri && gS2Tri.cellsCount === 12 && gS2Tri.loops.length === 1 && gS2Tri.loops[0].length === 24, `六角格标准 Size 2 三角占地感应 1 应覆盖 12 格并合成 24 顶点外轮廓（实际 ${gS2Tri?.cellsCount} 格 / ${gS2Tri?.loops?.[0]?.length} 顶点）`);
		const s2Bent = mkSensorTok("m_s2b", "mech", 1, [{ i: 3, j: 3 }, { i: 4, j: 3 }, { i: 3, j: 4 }]);
		const gS2Bent = L.computeSensorGeometry(s2Bent, hexGrid);
		ok(gS2Bent && gS2Bent.cellsCount === 13 && gS2Bent.loops.length === 1 && gS2Bent.loops[0].length === 26, "凹折多格占地同样准确消去全部内部公共边合成单条闭合外轮廓");

		// 3. 方格与无网格（Gridless）场景兼容
		const sqGrid = {
			type: 1, size: 100, distance: 1, isGridless: false,
			getCenterPoint: ({ i, j }) => ({ x: j * 100 + 50, y: i * 100 + 50 }),
			getOffset: ({ x, y }) => ({ i: Math.floor(y / 100), j: Math.floor(x / 100) }),
			getVertices: ({ i, j }) => [
				{ x: j * 100, y: i * 100 }, { x: (j + 1) * 100, y: i * 100 },
				{ x: (j + 1) * 100, y: (i + 1) * 100 }, { x: j * 100, y: (i + 1) * 100 },
			],
			measurePath: ([a, b]) => ({ spaces: Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y)) / 100 }),
		};
		const gSq = L.computeSensorGeometry(s1R1, sqGrid);
		ok(gSq && gSq.cellsCount === 9 && gSq.loops.length === 1 && gSq.loops[0].length === 12, "方格场景 Size 1 感应 1 覆盖 3×3=9 格并合成 12 段外轮廓");

		const gridless = { type: 0, size: 100, distance: 1, isGridless: true };
		const gGridless = L.computeSensorGeometry(mkSensorTok("m_gl", "mech", 8, [{ i: 0, j: 0 }, { i: 1, j: 0 }]), gridless);
		ok(gGridless && gGridless.mode === "gridless" && gGridless.radius === 900, "无网格场景 Size 2（半径 100px）感应 8 回退为半径 900px 的圆形雷达范围");

		// 4. 角色类型过滤（排除步战驾驶员与部署物）与扫描前敌方隐私保护
		const pilotTok = mkSensorTok("p1", "pilot", 5, [{ i: 1, j: 1 }], 1);
		const depTok = mkSensorTok("d1", "deployable", 5, [{ i: 1, j: 2 }], 1);
		const enemyNpc = mkSensorTok("n_foe", "npc", 10, [{ i: 6, j: 6 }], -1);
		const scannedNpc = mkSensorTok("n_scan", "npc", 8, [{ i: 6, j: 7 }], -1, { observer: true });
		const hiddenNpc = mkSensorTok("n_hid", "npc", 8, [{ i: 6, j: 8 }], -1, { hidden: true });
		ok(L.tokenSensorRange(pilotTok) === 0 && L.tokenSensorRange(depTok) === 0 && !L.canShowSensorForToken(pilotTok), "步战驾驶员（即使系统内部默认 sensor_range=5）与部署物不显示机甲感应圈");

		ctx.game.user.isGM = false;
		log.settingValues["lancer-cn.sensorHoverOverlay"] = true;
		log.settingValues["lancer-cn.sensorHoverScope"] = "friendly";
		ok(L.canShowSensorForToken(s1R2) === true && L.canShowSensorForToken(enemyNpc) === false && L.canShowSensorForToken(scannedNpc) === true && L.canShowSensorForToken(hiddenNpc) === false, "非 GM 玩家默认可看己方/友方与已获观察权限（如已扫描）的 NPC，不泄露未扫描或隐藏敌方 NPC 感应");
		log.settingValues["lancer-cn.sensorHoverScope"] = "all";
		ok(L.canShowSensorForToken(enemyNpc) === true && L.canShowSensorForToken(hiddenNpc) === false, "世界设置改为全场公开时玩家可看可见敌方 NPC，但仍不显示隐藏指示物");
		log.settingValues["lancer-cn.sensorHoverScope"] = "friendly";
		ctx.game.user.isGM = true;
		ok(L.canShowSensorForToken(enemyNpc) === true && L.canShowSensorForToken(hiddenNpc) === true, "GM 始终可查看场上全部机甲与敌方/隐藏 NPC 的感应圈");

		// 5. PIXI v7 画布渲染、防抢指针（eventMode="none"）、悬停切换、移开立消、动态更新与销毁清理
		class MockGraphics {
			constructor() {
				this.ops = [];
				this.visible = false;
				this.destroyed = false;
				this.parent = null;
			}
			clear() { this.ops.push(["clear"]); }
			lineStyle(w, c, a) { this.ops.push(["lineStyle", w, c, a]); }
			beginFill(c, a) { this.ops.push(["beginFill", c, a]); }
			endFill() { this.ops.push(["endFill"]); }
			drawPolygon(pts) { this.ops.push(["drawPolygon", pts.length]); }
			drawCircle(x, y, r) { this.ops.push(["drawCircle", x, y, r]); }
			destroy() { this.destroyed = true; this.ops.push(["destroy"]); }
		}
		ctx.PIXI = { Graphics: MockGraphics };
		const gridLayer = {
			children: [],
			destroyed: false,
			addChild(ch) { ch.parent = this; if (!this.children.includes(ch)) this.children.push(ch); },
			removeChild(ch) { const idx = this.children.indexOf(ch); if (idx >= 0) this.children.splice(idx, 1); ch.parent = null; },
		};
		const prevCanvas = ctx.canvas;
		ctx.canvas = {
			scene: { id: "sc_sensor" },
			grid: hexGrid,
			interface: { grid: gridLayer },
			tokens: { placeables: [s1R2, enemyNpc, pilotTok], get: id => [s1R2, enemyNpc, pilotTok].find(t => t.id === id) },
		};

		s1R2.hover = true;
		hooks.hoverToken(s1R2, true);
		const st1 = L.sensorOverlayState();
		ok(st1.token === s1R2 && st1.graphics && st1.graphics.visible === true && st1.graphics.parent === gridLayer, "鼠标悬停机甲时在 canvas.interface.grid 层挂载并显示感应雷达圈");
		ok(st1.graphics.eventMode === "none" && st1.graphics.interactive === false && st1.graphics.interactiveChildren === false, "感应层设置 eventMode='none' 防止遮挡画布指针导致悬停闪烁");
		ok(
			st1.graphics.ops.some(o => o[0] === "beginFill" && o[1] === L.SENSOR_COLORS.friendly && o[2] === 0.075) &&
			st1.graphics.ops.some(o => o[0] === "lineStyle" && o[1] === 6 && o[2] === L.SENSOR_COLORS.friendly) &&
			st1.graphics.ops.some(o => o[0] === "lineStyle" && o[1] === 2.2 && o[2] === L.SENSOR_COLORS.friendly) &&
			st1.graphics.ops.filter(o => o[0] === "drawPolygon" && o[1] === 60).length === 3,
			"渲染包含极淡闭合底色（alpha 0.075）+ 外轮廓雷达晕光 + 外轮廓清晰雷达线三道同心多边形绘制"
		);

		// 重复 refreshToken（位置/感应未变）不重复重绘 PIXI
		const opsBeforeRefresh = st1.graphics.ops.length;
		hooks.refreshToken(s1R2);
		ok(st1.graphics.ops.length === opsBeforeRefresh, "指示物网格与感应未变时 refreshToken 命中渲染缓存，不重复重绘 PIXI");

		// 叠放指示物平滑切换：先进入敌方 NPC，再收到原机甲 hoverOut，应保持显示敌方橙红雷达圈
		enemyNpc.hover = true;
		hooks.hoverToken(enemyNpc, true);
		s1R2.hover = false;
		hooks.hoverToken(s1R2, false);
		ok(L.sensorOverlayState().token === enemyNpc && st1.graphics.visible === true && st1.graphics.ops.some(o => o[0] === "beginFill" && o[1] === L.SENSOR_COLORS.hostile), "相邻指示物悬停切换时保持新目标雷达圈并按敌我阵营切换配色");

		// 鼠标移开即刻消失
		enemyNpc.hover = false;
		hooks.hoverToken(enemyNpc, false);
		ok(L.sensorOverlayState().token === null && st1.graphics.visible === false, "鼠标移开指示物后感应雷达圈立即隐藏消失");

		// 动态更新角色 sensor_range、开关设置与删除指示物 / 切换场景销毁
		s1R2.hover = true;
		hooks.hoverToken(s1R2, true);
		s1R2.actor.system.sensor_range = 1;
		await hooks.updateActor(s1R2.actor, { system: { sensor_range: 1 } }, {}, "u1");
		ok(st1.graphics.visible === true && st1.graphics.ops.at(-1)?.[0] === "drawPolygon" && st1.graphics.ops.at(-1)?.[1] === 36, "角色感应范围变化时实时重算并刷新外轮廓（18 顶点 = 36 坐标值）");

		log.settingValues["lancer-cn.sensorHoverOverlay"] = false;
		sHover.onChange();
		ok(st1.graphics.visible === false && L.sensorOverlayState().token === null, "关闭客户端开关时立即隐藏当前悬停雷达圈");
		log.settingValues["lancer-cn.sensorHoverOverlay"] = true;

		hooks.hoverToken(s1R2, true);
		hooks.deleteToken(s1R2.document);
		ok(st1.graphics.visible === false && L.sensorOverlayState().token === null, "删除正悬停的指示物时立即清除雷达圈");

		hooks.hoverToken(s1R2, true);
		const gRef = L.sensorOverlayState().graphics;
		hooks.canvasTearDown();
		ok(gRef.destroyed === true && gridLayer.children.length === 0 && L.sensorOverlayState().graphics === null, "切换或卸载场景（canvasTearDown）时彻底销毁 PIXI 对象并清空引用");
		ctx.canvas = prevCanvas;
	}

	// ---- v1.15.3 回归测试：结构/过热/稳住阵脚聊天卡状态引用归一化与 AI 崩溃检定修复
	{
		// 1. preCreateChatMessage 将旧式 @Compendium[world.status-items.Exposed/Impaired] 与无标签 @LancerID[...] 归一化为中文 @LancerID[lid]{中文名}
		let patchedMsg = null;
		const fakeMsg = {
			content: `<div class="effect-text">你的机甲@Compendium[world.status-items.Exposed]，但它@Compendium[world.status-items.Impaired]，且@LancerID[stunned]直到下一回合结束。</div>`,
			flags: {},
			updateSource(d) { patchedMsg = d; },
		};
		ctx.game.i18n = { lang: "cn" };
		hooks.preCreateChatMessage(fakeMsg);
		ok(
			patchedMsg?.content === `<div class="effect-text">你的机甲@LancerID[exposed]{暴露}，但它@LancerID[impaired]{受损}，且@LancerID[stunned]{晕眩}直到下一回合结束。</div>`,
			`结构/过热/稳住阵脚卡应把旧式 @Compendium 状态与裸 @LancerID 归一化为中文标签：实际 ${patchedMsg?.content}`,
		);

		// 2. 崩溃检定（CascadeFlow）：排除 tg_no_cascade 与已摧毁/已崩溃物品；掷出 2–20 时不写入 cascading=true，仅掷出 1 时写入
		const stepsMap = ctx.game.lancer?.flowSteps;
		if (stepsMap?.set && stepsMap?.get) {
			let cascadeUpdates = [];
			stepsMap.set("initCascadeData", async state => {
				state.data.ai_systems.push("ai_normal", "ai_no_cascade", "ai_destroyed", "ai_already");
				return true;
			});
			stepsMap.set("cascadeUpdateItems", async state => {
				cascadeUpdates = state.data.ai_systems.slice();
				return true;
			});
			let burnNormalRolled = false;
			stepsMap.set("rollNormalDamage", async () => { burnNormalRolled = true; return true; });
			stepsMap.set("checkBurnResult", async state => {
				if (!state.data.check_total) throw new TypeError("Burn check hasn't been rolled yet!");
				return true;
			});
			// 重新触发包装在上面新建的原生步骤上
			const L2 = ctx.LancerCN;
			void L2;
			// 直接通过新的子沙盒调用 ready 以包裹新增的 flowSteps
			const cascItems = [
				{ id: "ai_normal", system: { destroyed: false, cascading: false, tags: [{ lid: "tg_ai" }] } },
				{ id: "ai_no_cascade", system: { destroyed: false, cascading: false, tags: [{ lid: "tg_ai" }, { lid: "tg_no_cascade", is_cascaderesistant: true }] } },
				{ id: "ai_destroyed", system: { destroyed: true, cascading: false, tags: [{ lid: "tg_ai" }] } },
				{ id: "ai_already", system: { destroyed: false, cascading: true, tags: [{ lid: "tg_ai" }] } },
			];
			cascItems.get = id => cascItems.find(x => x.id === id);
			// 若 patchLancerFlows 已在 ready 时运行过，检查是否已包裹或模拟新注册后包裹
			if (!stepsMap.get("cascadeUpdateItems").lancerCnWrapped) {
				// 创建独立 flowSteps Map 并在新实例验证
				const h2 = runHooks();
				const sm2 = new Map([
					["initCascadeData", async state => { state.data.ai_systems.push("ai_normal", "ai_no_cascade", "ai_destroyed", "ai_already"); return true; }],
					["cascadeUpdateItems", async state => { cascadeUpdates = state.data.ai_systems.slice(); return true; }],
					["rollNormalDamage", async () => { burnNormalRolled = true; return true; }],
					["checkBurnResult", async state => { if (!state.data.check_total) throw new TypeError("Burn check hasn't been rolled yet!"); return true; }],
				]);
				ctx.game = { system: { id: "lancer" }, user: { id: "u1" }, lancer: { flowSteps: sm2 }, settings: { get: () => true } };
				h2["once:ready"]();
				const stInit = { actor: { items: cascItems }, data: { ai_systems: [] } };
				const initOk = await sm2.get("initCascadeData")(stInit);
				ok(initOk === true && JSON.stringify(stInit.data.ai_systems) === JSON.stringify(["ai_normal"]), `initCascadeData 应剔除防崩溃（tg_no_cascade）、已摧毁与已崩溃的 AI：实际 ${JSON.stringify(stInit.data.ai_systems)}`);

				cascadeUpdates = [];
				await sm2.get("cascadeUpdateItems")({ actor: { items: cascItems }, data: { ai_systems: ["ai_normal"], result: { roll: { total: 14 } } } });
				ok(cascadeUpdates.length === 0, "崩溃检定掷出 2–20（如 14）通过时绝不应把 AI 标记为已崩溃");

				await sm2.get("cascadeUpdateItems")({ actor: { items: cascItems }, data: { ai_systems: ["ai_normal"], result: { roll: { total: 1 } } } });
				ok(JSON.stringify(cascadeUpdates) === JSON.stringify(["ai_normal"]), "崩溃检定掷出 1 时应正常将对应 AI 标记为已崩溃");

				burnNormalRolled = false;
				const burnZeroOk = await sm2.get("checkBurnResult")({ data: { check_total: 0 } });
				ok(burnZeroOk === true && burnNormalRolled === true, "燃烧工程检定总计恰好为 0 时不应抛错崩溃，应正常进入燃烧伤害掷骰");
			}
		}
	}

	// ---- v1.16.0 全面审计增补测试：6 项底层修复 + 机甲被动特征 + 回合初/末生命周期 + 低等兵/NPC 模板/职业被动 + 核心奖励 + NPC 无人机部署
	{
		const L = ctx.LancerCN;
		const v116Cards = [];
		const prevChatMsg116 = ctx.ChatMessage;
		ctx.ChatMessage = {
			getSpeaker: o => ({ actor: o?.actor?.name }),
			create: async d => { v116Cards.push(d); return d; },
		};
		const mkFlagActor = (type, init = {}) => {
			const flags = { "lancer-cn": { ...(init.flags ?? {}) } };
			const statuses = new Set(init.statuses ?? []);
			const items = [...(init.items ?? [])];
			items.get = id => items.find(x => x.id === id);
			const actor = {
				id: init.id || `act_${Math.random().toString(36).slice(2, 8)}`,
				uuid: init.uuid || `Actor.${init.id || Math.random().toString(36).slice(2, 8)}`,
				name: init.name || "测试角色",
				type,
				isOwner: init.isOwner !== false,
				statuses,
				flags,
				items,
				itemTypes: init.itemTypes ?? {},
				is_mech: () => type === "mech",
				is_npc: () => type === "npc",
				is_pilot: () => type === "pilot",
				is_deployable: () => type === "deployable",
				system: {
					hp: { value: 12, max: 12, ...(init.hp ?? {}) },
					overshield: { value: 0, ...(init.overshield ?? {}) },
					heat: { value: 0, max: 6, ...(init.heat ?? {}) },
					burn: init.burn ?? 0,
					armor: init.armor ?? 0,
					structure: { value: 4, max: 4, ...(init.structure ?? {}) },
					stress: { value: 4, max: 4, ...(init.stress ?? {}) },
					tier: init.tier ?? 1,
					save: init.save ?? 11,
					sensor_range: init.sensor_range ?? 10,
					grit: init.grit ?? 2,
					resistances: { ...(init.resistances ?? {}) },
					statuses: Object.fromEntries([...statuses].map(s => [s, true])),
					loadout: init.frameLid
						? { frame: { value: { type: "frame", system: { lid: init.frameLid, counters: init.frameCounters ?? [] }, update: async p => { if (p["system.counters"]) actor.system.loadout.frame.value.system.counters = p["system.counters"]; } } } }
						: (init.loadout ?? {}),
					pilot: init.pilot ? { value: init.pilot } : undefined,
				},
				getFlag(scope, key) {
					return key.split(".").reduce((o, k) => o?.[k], flags[scope]);
				},
				async setFlag(scope, key, val) {
					flags[scope] = flags[scope] ?? {};
					flags[scope][key] = val;
				},
				async unsetFlag(scope, key) {
					if (flags[scope]) delete flags[scope][key];
				},
				async toggleStatusEffect(id, opts) {
					const active = opts?.active !== undefined ? Boolean(opts.active) : !statuses.has(id);
					if (active) statuses.add(id);
					else statuses.delete(id);
					actor.system.statuses[id] = active;
				},
				async update(patch) {
					for (const [k, v] of Object.entries(patch ?? {})) {
						if (k === "system" && v && typeof v === "object") {
							for (const [sk, sv] of Object.entries(v)) {
								const parts = sk.split(".");
								let cur = actor.system;
								for (let i = 0; i < parts.length - 1; i++) cur = (cur[parts[i]] = cur[parts[i]] ?? {});
								cur[parts[parts.length - 1]] = sv;
							}
						} else if (k.startsWith("system.")) {
							const parts = k.slice(7).split(".");
							let cur = actor.system;
							for (let i = 0; i < parts.length - 1; i++) cur = (cur[parts[i]] = cur[parts[i]] ?? {});
							cur[parts[parts.length - 1]] = v;
						}
					}
				},
				async updateEmbeddedDocuments(_type, updates) {
					for (const u of updates ?? []) {
						const it = items.find(x => x.id === u._id);
						if (it && u["system.loaded"] !== undefined) it.system.loaded = u["system.loaded"];
						if (it && u["system.charged"] !== undefined) it.system.charged = u["system.charged"];
						if (it && u["system.destroyed"] !== undefined) it.system.destroyed = u["system.destroyed"];
					}
				},
			};
			return actor;
		};

		// 1. Bugfix ①：扩展骨架 CP_PROFILES ID 对齐（网斗士 / 沃登 / 提索纳）
		ok(Boolean(L.CP_PROFILES.mf_ch_retiarius && L.CP_PROFILES.mf_ext_wodeng && L.CP_PROFILES.mf_kkca_tizona), "扩展骨架 mf_ch_retiarius / mf_ext_wodeng / mf_kkca_tizona 均已对齐 CP_PROFILES");

		// 2. Bugfix ③：extractBalancedClassBlocks 支持嵌套多段 <div> 不提前截断
		const nestedHtml = `<div class="card"><div class="lancer-body"><div class="effect-text"><p><b>触发</b></p><p>目标进入射程</p><div class="sub-box"><p>子区块造成 4 爆炸伤害并必须通过敏捷豁免，否则伏卧。</p></div></div></div></div>`;
		const blocks = L.extractBalancedClassBlocks(nestedHtml, /\beffect-text\b/);
		ok(blocks.length === 1 && blocks[0].includes("4 爆炸伤害") && blocks[0].includes("否则伏卧"), "extractBalancedClassBlocks 完整保留含嵌套 <div> 的卡片正文，不截断后续伤害与豁免");

		// 3. Bugfix ④ & ⑤：豁免减半/检定写法、非攻击加伤/散热排除、受到该武器伤害触发
		const svHalf = L.parseSavesInText("锥形3内的角色受到 6 爆炸伤害，通过敏捷豁免则伤害减半。", { dc: 14 });
		ok(svHalf.length === 1 && svHalf[0].key === "agi" && svHalf[0].halfOnSuccess === true, "识别「通过敏捷豁免则伤害减半」为成功减半");
		const svCheck = L.parseSavesInText("目标必须通过机体检定，否则陷入伏卧并受损。", { dc: 12 });
		ok(svCheck.length === 1 && svCheck[0].key === "hull" && svCheck[0].failStatuses.includes("prone") && svCheck[0].failStatuses.includes("impaired"), "识别「必须通过机体检定，否则...」为机体豁免");
		const svXing = L.parseSavesInText("路径上的角色必须行敏捷豁免，失败则受到固定。", { dc: 13 });
		ok(svXing.length === 1 && svXing[0].key === "agi" && svXing[0].failStatuses.includes("immobilized"), "识别「行敏捷豁免」写法");
		ok(L.parseNonAttackDamage("直到下一回合结束，你的所有攻击造成+3动能伤害，且你冷却 4 热度。") === null, "parseNonAttackDamage 排除被动加伤（「攻击造成+3动能伤害」）与散热（「冷却 4 热度」）误判");
		const seekerCls = L.classifyAttackCard({ system: { effect: "受到该武器伤害的角色自动陷入锁定。" } }, null, 12);
		ok(seekerCls.autoHitStatuses.includes("lockon"), "classifyAttackCard 识别蜂巢寻索云「受到该武器伤害」为命中自动状态");

		// 4. P0 机甲被动特征：燃烧免疫、状态免疫、伤害计算与预览（黑巫/蝎狮/拿破仑受身/为朝燃烧保底 1HP/提索纳双倍甲/哈布斯堡减伤/尼莫伏卧视同离散/灭世成吉思无视燃烧热度抗性）
		const lancaster = mkFlagActor("mech", { frameLid: "mf_lancaster", armor: 1 });
		const sal = mkFlagActor("mech", { frameLid: "mf_saladin", armor: 2 });
		const sag = mkFlagActor("mech", { frameLid: "mf_ch_sagittarius" });
		ok(L.isBurnImmune(lancaster) === true, "兰开斯特对燃烧免疫");
		ok(L.isStatusImmune(sal, "shredded") === true && L.isStatusImmune(sag, "lockon") === true, "萨拉丁免疫离散、射手座免疫锁定");

		const blackWitch = mkFlagActor("mech", { frameLid: "mf_black_witch", armor: 1 });
		const bwPrev = L.previewDamageCalc(blackWitch, { Kinetic: 9, Energy: 0, Explosive: 0, Burn: 0, Heat: 0 });
		ok(bwPrev.hpLoss === 4, `黑巫固有动能抗性：(9 - 1甲)=8 -> 减半为 4，实际 ${bwPrev.hpLoss}`);

		const napoleon = mkFlagActor("mech", { frameLid: "mf_napoleon", armor: 2 });
		await L.setCombatState(napoleon, { bracedActive: true });
		const napPrev = L.previewDamageCalc(napoleon, { Kinetic: 12, Energy: 0, Explosive: 0, Burn: 0, Heat: 3 });
		ok(napPrev.hpLoss === 1 && napPrev.heatGain === 3, `拿破仑受身「重型护盾/闪烁神盾」将普通伤害压至 1（替代常规抗性，热度按原值 3 照常承受），实际 hp=${napPrev.hpLoss}, heat=${napPrev.heatGain}`);

		const tametomo = mkFlagActor("mech", { frameLid: "mf_ext_tametomo", hp: { value: 3, max: 10 }, burn: 6 });
		tametomo.damageCalc = async function (applied, opts) {
			const hpSub = (Number(applied?.Kinetic) || 0) + (Number(applied?.Energy) || 0) + (Number(applied?.Explosive) || 0) + (Number(applied?.Burn) || 0);
			this.system.hp.value = Math.max(0, (Number(this.system.hp.value) || 0) - hpSub);
			if (opts?.addBurn !== false && (Number(applied?.Burn) || 0) > 0) this.system.burn = (Number(this.system.burn) || 0) + Number(applied.Burn);
			if ((Number(applied?.Heat) || 0) > 0) this.system.heat.value = (Number(this.system.heat.value) || 0) + Number(applied.Heat);
		};
		const prevCfgActor = ctx.CONFIG?.Actor;
		ctx.CONFIG = ctx.CONFIG ?? {};
		ctx.CONFIG.Actor = { documentClass: { prototype: tametomo } };
		delete tametomo.damageCalc.lancerCnPatched;
		L.patchTrueblackDamageCalc();
		await tametomo.damageCalc({ Kinetic: 0, Energy: 0, Explosive: 0, Burn: 6, Heat: 0 }, { multiple: 1, addBurn: false, ap: true, paracausal: true, dmgCtx: { isBurnTick: true } });
		ok(tametomo.system.hp.value === 1 && tametomo.system.burn === 6, `为朝「烈焰不灭」燃烧检定伤害应保留至少 1 HP 且不清零燃烧标记：实际 hp=${tametomo.system.hp.value}, burn=${tametomo.system.burn}`);

		const nemoAtk = mkFlagActor("mech", { id: "nemo1", uuid: "Actor.nemo1", frameLid: "mf_ext_nemo" });
		const proneDef = mkFlagActor("npc", { id: "def_p", uuid: "Actor.def_p", armor: 3, statuses: ["prone"], resistances: { kinetic: true } });
		const prevLookup = ctx.fromUuidSync;
		ctx.fromUuidSync = u => (u === "Actor.nemo1" ? nemoAtk : u === "Actor.def_p" ? proneDef : prevLookup?.(u));
		const nemoPrev = L.previewDamageCalc(proneDef, { Kinetic: 6, Energy: 0, Explosive: 0, Burn: 0, Heat: 0 }, { dmgCtx: { attackerUuid: "Actor.nemo1" } });
		ok(nemoPrev.hpLoss === 6, `内莫「憎恨之大天使」攻击伏卧目标应视同离散（无视 3 护甲与动能抗性，打满 6 伤），实际 ${nemoPrev.hpLoss}`);

		const wkGenghis = mkFlagActor("mech", { id: "wkg1", uuid: "Actor.wkg1", frameLid: "mf_genghis_alt_worldkiller_genghis_mk_i" });
		const resistDef = mkFlagActor("npc", { id: "def_r", uuid: "Actor.def_r", statuses: ["resistance_burn", "resistance_heat"] });
		ctx.fromUuidSync = u => (u === "Actor.wkg1" ? wkGenghis : u === "Actor.def_r" ? resistDef : prevLookup?.(u));
		const wkPrev = L.previewDamageCalc(resistDef, { Kinetic: 0, Energy: 0, Explosive: 0, Burn: 6, Heat: 4 }, { dmgCtx: { attackerUuid: "Actor.wkg1", ignoreBurnHeatResist: true } });
		ok(wkPrev.hpLoss === 6 && wkPrev.heatGain === 4, `灭世成吉思汗「TBK 弹药」应无视目标燃烧与热度抗性（6 燃烧 + 4 热度），实际 hp=${wkPrev.hpLoss}, heat=${wkPrev.heatGain}`);
		ctx.fromUuidSync = prevLookup;

		// 5. P0 低等兵（Grunt）模板规则：「贫弱」外部热度即死 + 「无用之人」豁免成功免伤
		const grunt = mkFlagActor("npc", {
			id: "grunt1", uuid: "Actor.grunt1", name: "突击低等兵",
			hp: { value: 1, max: 1 }, structure: { value: 1, max: 1 },
			items: [
				{ type: "npc_feature", name: "无用之人", system: { lid: "npcf_cn_grunt_1" } },
				{ type: "npc_feature", name: "贫弱", system: { lid: "npcf_cn_grunt_2" } },
			],
		});
		ok(L.hasGruntChaff(grunt) === true && L.hasGruntWeak(grunt) === true, "正确识别低等兵「无用之人」与「贫弱」模板特征");
		const prevLookup2 = ctx.fromUuidSync;
		ctx.fromUuidSync = u => (u === "Actor.grunt1" ? grunt : prevLookup2?.(u));
		grunt.damageCalc = tametomo.damageCalc;
		await grunt.damageCalc({ Kinetic: 0, Energy: 0, Explosive: 0, Burn: 0, Heat: 2 }, { multiple: 1, addBurn: true });
		ok(grunt.system.hp.value === 0 && grunt.system.structure.value === 0 && grunt.statuses.has("downandout"), "低等兵承受外部热度时触发「贫弱」立即摧毁并陷入昏迷");
		ctx.fromUuidSync = prevLookup2;

		// 6. P1 老兵「假死」、超体「阿耳戈斯装甲」、老兵「钢爪 / 冲击装甲 / 隔热」、异种「现世挤出物」
		const veteran = mkFlagActor("npc", {
			id: "vet1", uuid: "Actor.vet1", name: "精英老兵",
			armor: 1, hp: { value: 4, max: 14 }, structure: { value: 1, max: 1 },
			items: [
				{ type: "npc_feature", name: "假死", system: { lid: "npcf_cn_veteran_6" } },
				{ type: "npc_feature", name: "隔热", system: { lid: "npcf_cn_veteran_10" } },
				{ type: "npc_feature", name: "冲击装甲", system: { lid: "npcf_cn_veteran_19" } },
				{ type: "npc_feature", name: "钢爪", system: { lid: "npcf_cn_veteran_21" } },
			],
		});
		veteran.damageCalc = tametomo.damageCalc;
		ok(L.isBurnImmune(veteran) === true, "老兵「隔热」对燃烧免疫");
		const auxPrev = L.previewDamageCalc(veteran, { Kinetic: 7, Energy: 0, Explosive: 0, Burn: 0, Heat: 0 }, { dmgCtx: { weaponSize: "Auxiliary" } });
		ok(auxPrev.hpLoss === 1, `老兵「钢爪」受到副武器伤害最多只承受 1 点，实际 ${auxPrev.hpLoss}`);
		const mainPrev = L.previewDamageCalc(veteran, { Kinetic: 9, Energy: 0, Explosive: 0, Burn: 0, Heat: 0 }, { dmgCtx: { weaponSize: "Main" } });
		ok(mainPrev.hpLoss === 4, `老兵「冲击装甲」对主武器伤害有抗性：(9-1甲)=8 -> 4，实际 ${mainPrev.hpLoss}`);
		await veteran.damageCalc({ Kinetic: 10, Energy: 0, Explosive: 0, Burn: 0, Heat: 0 }, { multiple: 1, addBurn: true, ap: true });
		ok(veteran.system.hp.value === 1 && L.getCombatState(veteran).usedFeignDeath === true, `老兵首次被致命击毁时触发「假死」保留 1 HP，实际 hp=${veteran.system.hp.value}`);
		if (prevCfgActor) ctx.CONFIG.Actor = prevCfgActor;

		const ultra = mkFlagActor("npc", {
			id: "ult1", uuid: "Actor.ult1", name: "重装超体", tier: 2, armor: 6,
			items: [
				{ type: "npc_feature", name: "阿耳戈斯装甲", system: { lid: "npcf_cn_ultra_18" } },
				{ type: "npc_feature", name: "额外致命", system: { lid: "npcf_cn_ultra_21" } },
				{ type: "npc_feature", name: "致命", system: { lid: "npcf_cn_ultra_3" } },
			],
		});
		await L.applyUltraArgusArmorLoss(ultra);
		ok(ultra.system.armor === 4, `超体「阿耳戈斯装甲」触发结构/过热检定后损失 2 点护甲（6->4），实际 ${ultra.system.armor}`);
		ok(L.countNpcDeadlyDice(ultra) === 3, "T2 超体首次会心计入致命(+1d6) + 额外致命(+2d6) = 3d6");
		await L.setCombatState(ultra, { usedUltraExtraDeadly: true });
		ok(L.countNpcDeadlyDice(ultra) === 1, "超体「额外致命」本回合已触发后不再重复叠加，仅保留普通「致命」1d6");

		const exotic = mkFlagActor("npc", {
			id: "exo1", uuid: "Actor.exo1", name: "异种体",
			items: [{ type: "npc_feature", name: "现世挤出物", system: { lid: "npcf_cn_exotic_6" } }],
		});
		const exoPrev = L.previewDamageCalc(exotic, { Kinetic: 7, Energy: 0, Explosive: 0, Burn: 0, Heat: 0 });
		ok(exoPrev.hpLoss === 4, `异种「现世挤出物」对所有伤害拥有抗性（ceil(7/2)=4），实际 ${exoPrev.hpLoss}`);

		// 7. Bugfix ② & ⑥ + Flow 集成测试：NPC Main Melee 攻击类型修正、NPC tier_override 可靠标签、特战「致命精度」、戈尔贡「转移性麻痹」、机甲 HASE 检定修正、自动灭火器
		{
			const smFlow = new Map([
				["initAttackData", async state => {
					state.data.attack_type = "Ranged"; // 模拟原生把 "Main Melee" 误判为 Ranged
					state.data.acc_diff = {
						weapon: { melee: false, thrown: false, engaged: true, seeking: false, plugins: {} },
						base: { accuracy: 0, difficulty: 0 },
						targets: [],
					};
					return true;
				}],
				["setDamageTags", async state => {
					const rel = (state.item?.system?.tags ?? []).find(t => t.is_reliable);
					if (rel) {
						state.data.reliable = true;
						state.data.reliable_val = parseInt(rel.tierVal(state.actor.system.tier), 10) || 0;
					}
					return true;
				}],
				["rollAttacks", async () => true],
				["rollCritDamage", async () => true],
				["rollBurnCheck", async state => { state.data.check_total = 4; return true; }],
				["initStatRollData", async () => true],
			]);
			const prevGame = ctx.game;
			const prevRollFlow = ctx.Roll;
			ctx.Roll = class {
				constructor(f) { this.formula = String(f ?? ""); }
				async evaluate() { this.total = Number(this.formula) || 4; return this; }
				async getTooltip() { return ""; }
				async toMessage(data) { return ctx.ChatMessage.create(data ?? {}); }
			};
			ctx.game = {
				...prevGame,
				system: { id: "lancer" },
				user: { id: "u1", targets: new Set() },
				users: { activeGM: { isSelf: true } },
				lancer: { flowSteps: smFlow },
				settings: { get: () => true },
			};
			L.patchLancerFlows();

			// NPC "Main Melee" 修正
			const npcBerserker = mkFlagActor("npc", { tier: 2 });
			const npcAxe = { type: "npc_feature", name: "链锯巨斧", system: { type: "Weapon", weapon_type: "Heavy Melee", range: [{ type: "Threat", val: 1 }], tags: [] } };
			const atkState = { actor: npcBerserker, item: npcAxe, data: {} };
			await smFlow.get("initAttackData")(atkState, {});
			ok(atkState.data.attack_type === "Melee" && atkState.data.acc_diff.weapon.melee === true && atkState.data.acc_diff.weapon.engaged === false, "NPC Heavy/Main Melee 武器应被修正为近战（attack_type=Melee、melee=true、忽略交战惩罚）");

			// NPC 武器 tier_override 对齐 tg_reliable
			const npcT1 = mkFlagActor("npc", { tier: 1 });
			const npcRelWpn = {
				type: "npc_feature",
				system: {
					type: "Weapon",
					tier_override: 3,
					tags: [{ lid: "tg_reliable", is_reliable: true, tierVal: t => [2, 3, 5][t - 1] }],
				},
			};
			const dmgTagState = { actor: npcT1, item: npcRelWpn, data: { tags: [] } };
			await smFlow.get("setDamageTags")(dmgTagState, {});
			ok(dmgTagState.data.reliable_val === 5 && npcT1.system.tier === 1, `NPC 武器 tier_override=3 时可靠标签应取 T3 数值 5 且无损还原 NPC 原层级 1：实际 rel=${dmgTagState.data.reliable_val}, tier=${npcT1.system.tier}`);

			// 特战队员「致命精度」会心固定加伤 (+2/+3/+3)
			const specOp = mkFlagActor("npc", {
				tier: 2,
				items: [{ type: "npc_feature", name: "致命精度", system: { lid: "npcf_deadly_precision_spec_op" } }],
			});
			const critState = {
				actor: specOp,
				data: {
					has_crit_hit: true,
					damage: [{ type: "Kinetic", val: "4" }],
					crit_damage_results: [{ d_type: "Kinetic", roll: { total: 4 } }],
					damage_hud_data: { targets: [{ targetUuid: "Token.p1" }] },
					targets: [{ target: { uuid: "Token.p1" }, crit: true, half_damage: false, damage: [{ type: "Kinetic", amount: 4 }] }],
				},
			};
			await smFlow.get("rollCritDamage")(critState, {});
			const specSum = critState.data.targets[0].damage.reduce((n, d) => n + d.amount, 0);
			ok(specSum === 7, `T2 特战队员「致命精度」会心应在 4 伤基础上追加 +3 固定伤害（合计 7），实际 ${specSum}`);

			// 戈尔贡「转移性麻痹」：天然 1–2 自动失手并令攻击者晕眩
			const gorgon = mkFlagActor("mech", { id: "gorg1", uuid: "Actor.gorg1", frameLid: "mf_gorgon" });
			const attackerNpc = mkFlagActor("npc", { id: "atk1", uuid: "Actor.atk1", name: "突击兵" });
			const prevLookup3 = ctx.fromUuidSync;
			ctx.fromUuidSync = u => (u === "Actor.atk1" ? attackerNpc : u === "Actor.gorg1" ? gorgon : prevLookup3?.(u));
			const gorgonRollState = {
				actor: attackerNpc,
				data: {
					attack_type: "Ranged",
					has_normal_hit: true,
					has_crit_hit: false,
					attack_results: [{ roll: { terms: [{ faces: 20, results: [{ result: 2, active: true }] }] } }],
					hit_results: [{ target: { actor: gorgon, uuid: "Actor.gorg1" }, total: 12, hit: true, crit: false }],
				},
			};
			await smFlow.get("rollAttacks")(gorgonRollState, {});
			ok(gorgonRollState.data.hit_results[0].hit === false && gorgonRollState.data.has_normal_hit === false && attackerNpc.statuses.has("stunned"), "攻击戈尔贡掷出天然 1–2 时自动失手，且攻击者立即陷入晕眩");
			ctx.fromUuidSync = prevLookup3;

			// 骨架 HASE 检定修正（暮翼机体 +1 难度、谢尔曼工程 +1 准度）
			const duskWing = mkFlagActor("mech", { frameLid: "mf_dusk_wing" });
			const dwHullState = { actor: duskWing, data: { path: "system.hull", title: "机体豁免", acc_diff: { base: { accuracy: 0, difficulty: 0 } } } };
			await smFlow.get("initStatRollData")(dwHullState, {});
			ok(dwHullState.data.acc_diff.base.difficulty === 1, "暮翼机体检定与豁免自动预填 +1 难度");

			const sherman = mkFlagActor("mech", { frameLid: "mf_sherman" });
			const shEngState = { actor: sherman, data: { path: "system.eng", title: "工程检定", acc_diff: { base: { accuracy: 0, difficulty: 0 } } } };
			await smFlow.get("initStatRollData")(shEngState, {});
			ok(shEngState.data.acc_diff.base.accuracy === 1, "谢尔曼工程检定与豁免自动预填 +1 准度");

			// 核心奖励「自动灭火器」：BurnFlow 自动通过检定（check_total = 20）
			const extPilot = mkFlagActor("pilot", { items: [{ type: "core_bonus", system: { lid: "cb_ch_extinguisher" } }] });
			const extMech = mkFlagActor("mech", { pilot: extPilot, burn: 5 });
			const burnSt = { actor: extMech, data: {} };
			await smFlow.get("rollBurnCheck")(burnSt, {});
			ok(burnSt.data.check_total === 20, "具备「自动灭火器」的机甲进行燃烧检定时自动以 20 通过");

			ctx.Roll = prevRollFlow;
			ctx.game = prevGame;
		}

		// 8. P0/P2 回合初/末生命周期：NPC 充能提示与一键掷骰、雷利「全金属外壳」自动装填、炎魔「再生」、鬼影织物隐形维持与萨加玛塔「英雄本色」受身免罚
		{
			const raleigh = mkFlagActor("mech", {
				id: "ral1", uuid: "Actor.ral1", name: "雷利号", frameLid: "mf_raleigh",
				items: [{ id: "w_hand_cannon", type: "mech_weapon", name: "手炮", system: { loaded: false, tags: [{ lid: "tg_loading", is_loading: true }] } }],
			});
			const balor = mkFlagActor("mech", {
				id: "bal1", uuid: "Actor.bal1", name: "炎魔号", frameLid: "mf_balor",
				hp: { value: 6, max: 20 },
			});
			const rechargeItem = {
				id: "npcf_rc1", type: "npc_feature", name: "散射地雷",
				system: { charged: false, destroyed: false, tags: [{ lid: "tg_recharge", is_recharge: true, val: "4" }] },
				async update(p) { if (p["system.charged"] !== undefined) rechargeItem.system.charged = p["system.charged"]; },
			};
			const rechargeNpc = mkFlagActor("npc", {
				id: "npc_rc", uuid: "Actor.npc_rc", name: "播种者", tier: 2,
				items: [rechargeItem],
			});
			const prevUsers = ctx.game.users;
			ctx.game.users = { activeGM: { isSelf: true } };
			const mockCombat = {
				round: 2,
				previous: { combatantId: "c_ral" },
				current: { combatantId: "c_bal" },
				combatants: [
					{ id: "c_ral", name: "雷利号", actor: raleigh, token: { uuid: "Actor.ral1" } },
					{ id: "c_bal", name: "炎魔号", actor: balor, token: { uuid: "Actor.bal1" } },
					{ id: "c_npc", name: "播种者", actor: rechargeNpc, token: { uuid: "Actor.npc_rc" } },
				],
			};
			await L.onUpdateCombatTurnEnd(mockCombat, { turn: 1 }, { direction: 1 });
			ok(raleigh.items[0].system.loaded === true, "雷利回合结束未攻击时触发「全金属外壳」自动装填全部装填武器");

			mockCombat.previous = { combatantId: "c_bal" };
			mockCombat.current = { combatantId: "c_npc" };
			await L.onUpdateCombatTurnEnd(mockCombat, { turn: 2 }, { direction: 1 });
			ok(balor.system.hp.value === 11, `炎魔回合结束触发「再生」回复 1/4 最大 HP（6 + 5 = 11），实际 ${balor.system.hp.value}`);
			const rcMsg = v116Cards.find(m => m.flags?.["lancer-cn"]?.npcRechargePrompt);
			ok(Boolean(rcMsg), "NPC 回合开始存在未充能特性时自动发出「NPC 充能检定」提醒卡");
			if (rcMsg) {
				rcMsg.isAuthor = true;
				rcMsg.getFlag = (s, k) => rcMsg.flags?.[s]?.[k];
				rcMsg.setFlag = async (s, k, v) => { rcMsg.flags[s] = rcMsg.flags[s] ?? {}; rcMsg.flags[s][k] = v; };
				const prevLookup4 = ctx.fromUuidSync;
				const prevRoll = ctx.Roll;
				ctx.fromUuidSync = u => (u === "Actor.npc_rc" ? rechargeNpc : prevLookup4?.(u));
				ctx.Roll = class { async evaluate() { this.total = 6; return this; } };
				await L.executeNpcRechargePrompt(rcMsg);
				ctx.Roll = prevRoll;
				ctx.fromUuidSync = prevLookup4;
				ok(rechargeItem.system.charged === true && rcMsg.flags["lancer-cn"].npcRechargePrompt.rolled === true, "点击 NPC 充能检定按钮掷出达标值后自动将特性标记为已充能");
			}
			ctx.game.users = prevUsers;

			// 萨加玛塔「英雄本色」：1/场景受身不设 braced 惩罚标记
			const sagarmatha = mkFlagActor("mech", { frameLid: "mf_sagarmatha" });
			await L.beginBasicAction(sagarmatha, "brace");
			ok(!sagarmatha.getFlag("lancer-cn", "braced") && L.getCombatState(sagarmatha).usedSagarmathaHeroism === true, "萨加玛塔首次受身触发「英雄本色」，不挂下回合行动受限 braced 标记");
			await L.beginBasicAction(sagarmatha, "brace");
			ok(sagarmatha.getFlag("lancer-cn", "braced") === true, "萨加玛塔同场景第二次受身正常挂上 braced 标记");

			// 吉尔伽美什「军备骰」：初始为 6，降至 1 时显示重掷按钮并可一键重置为 6
			const gilgamesh = mkFlagActor("mech", { frameLid: "mf_gilgamesh" });
			ok(L.getTalentDie(gilgamesh, "gilgamesh") === 6, "吉尔伽美什初始军备骰为 6");
			await L.setTalentDie(gilgamesh, "gilgamesh", 1);
			const gilBar = L.renderTalentControlHTML(gilgamesh);
			ok(gilBar.includes("军备骰") && gilBar.includes("gilgameshReroll"), "吉尔伽美什军备骰为 1 时战术栏渲染「军备重掷（重置→6）」按钮");
			await L.executeTalentSheetAction(gilgamesh, "gilgameshReroll");
			ok(L.getTalentDie(gilgamesh, "gilgamesh") === 6, "执行军备重掷后军备骰重置回 6");
		}

		// 9. P2 NPC 无人机 / 地雷属性解析与一键生成部署指示物
		{
			const hiveNpc = mkFlagActor("npc", { id: "hive1", uuid: "Actor.hive1", name: "蜂巢统领", tier: 2 });
			const turretItem = {
				type: "npc_feature",
				name: "炮塔无人机",
				system: {
					lid: "npcf_turret_drone",
					type: "System",
					tags: [{ lid: "tg_drone", is_drone: true }],
					effect: "部署一个炮塔无人机（大小1/2，HP 5/8/10，回避10，电子防御10，护甲0）。",
				},
			};
			const spec = L.parseNpcDeployableSpec(turretItem, turretItem.system.effect, hiveNpc);
			ok(spec && spec.deployType === "Drone" && spec.size === 0.5 && spec.hp === 8 && spec.evasion === 10 && spec.edef === 10, `parseNpcDeployableSpec 按 T2 自动提取无人机属性（HP=8, 大小=0.5）：实际 ${JSON.stringify(spec)}`);

			let createdActorData = null;
			let createdTokenDocs = null;
			const prevActorCls = ctx.Actor;
			const prevCanvas2 = ctx.canvas;
			ctx.Actor = {
				create: async data => {
					createdActorData = data;
					return { id: "dep_act_1", uuid: "Actor.dep_act_1", name: data.name, img: data.img, prototypeToken: data.prototypeToken, update: async () => {} };
				},
			};
			ctx.canvas = {
				...prevCanvas2,
				grid: { size: 100 },
				scene: {
					createEmbeddedDocuments: async (_type, docs) => {
						createdTokenDocs = docs;
						return docs.map(d => ({ ...d, id: "tok_dep_1" }));
					},
				},
				tokens: { placeables: [{ actor: hiveNpc, x: 200, y: 300, document: { disposition: -1, elevation: 0 } }] },
			};
			const spawned = await L.spawnNpcDeployableFromCard({}, { actor: hiveNpc, actorUuid: hiveNpc.uuid, item: turretItem, npcDeployable: spec });
			ctx.Actor = prevActorCls;
			ctx.canvas = prevCanvas2;
			ok(Boolean(spawned && createdActorData?.type === "deployable" && createdActorData.system.stats.hp === "8" && createdTokenDocs?.length === 1 && createdTokenDocs[0].x === 300), "spawnNpcDeployableFromCard 自动创建 deployable 角色并在部署者邻接格放置指示物");
		}
		ctx.ChatMessage = prevChatMsg116;

		// ---- v1.16.1 回归测试：爆发（Burst）范围模板数值类型与 getBurstDistance 字符串拼接修复、持续区域免自动清除及勘探者 II 淘金热豁免
		{
			const prevCanvasT = ctx.canvas;
			const prevWrt = ctx.game.lancer.canvas;
			const flagsSet = [];
			class MockWeaponRangeTemplate {
				constructor(range, creator) {
					this.range = range;
					this.creator = creator;
				}
				// 复刻上游 weapon-range-template.ts 原始实现（未强转 Number 且未乘 grid_distance）
				getBurstDistance(size) {
					return this.range.val + size / 2;
				}
				async placeTemplate() {
					return {
						id: "tmpl_burst_test",
						setFlag: async (scope, key, val) => { flagsSet.push([scope, key, val]); },
					};
				}
				static fromRange(range, creator) {
					return new MockWeaponRangeTemplate(range, creator);
				}
			}
			ctx.canvas = { ...prevCanvasT, scene: { dimensions: { distance: 1 } } };
			ctx.game.lancer.canvas = { WeaponRangeTemplate: MockWeaponRangeTemplate };

			let capturedRange = null;
			const origFrom = MockWeaponRangeTemplate.fromRange;
			MockWeaponRangeTemplate.fromRange = function (range, creator) {
				capturedRange = range;
				return origFrom.call(this, range, creator);
			};

			// 1) placeAoETemplate 传数字或字符串 "1"，range.val 均为数值 1，getBurstDistance(1) === 1.5（而非字符串 "10.5"），getBurstDistance(2) === 2（而非 "11"）
			flagsSet.length = 0;
			await L.placeAoETemplate("Burst", "1", null);
			const inst1 = ctx.game.lancer.canvas.WeaponRangeTemplate.fromRange({ type: "Burst", val: "1" });
			ok(typeof capturedRange?.val === "number" && capturedRange.val === 1, "placeAoETemplate 传入 WeaponRangeTemplate.fromRange 的 val 必须为数值而非字符串");
			ok(inst1.getBurstDistance(1) === 1.5 && inst1.getBurstDistance(2) === 2, "修复后 Burst 1 对体积 1 / 体积 2 指示物的半径分别为 1.5 与 2（杜绝 \"1\" + 0.5 === \"10.5\" 巨型圆缺陷）");
			ok(flagsSet.some(f => f[0] === "lancer" && f[1] === "isAttack" && f[2] === true), "瞬发范围模板默认标记 lancer.isAttack = true");

			// 2) 当场景网格距离单位为 5（手动新建场景默认值）时，Burst 1 半径自动按 1.5 * 5 = 7.5 缩放
			ctx.canvas = { ...prevCanvasT, scene: { dimensions: { distance: 5 } } };
			ok(inst1.getBurstDistance(1) === 7.5, "getBurstDistance 自动乘以 scene.dimensions.distance，兼容非 1 网格比例场景");

			// 3) 持续存在区域（如勘探者「创造进口」）识别 persistentAoE = true，放置时不打 isAttack 标记；瞬发状态持续描述不误判为持续区域
			flagsSet.length = 0;
			const prospectorText = "每场景1次，站在坚实地面上时，你可以用快速动作在自身周围创造爆发1进口。随后你可以穿梭隧道至多5格，并在抵达处创造另一个爆发1进口。进口持续存在至场景结束。与进口重叠的地形及地形部分受到20穿甲爆炸伤害。";
			ok(L.isPersistentAoEText(prospectorText) === true, "勘探者「进口持续存在至场景结束」识别为持续存在区域模板");
			ok(L.isPersistentAoEText("爆发1内的角色必须通过机体豁免，否则陷入缓慢状态，直到其下一回合结束。") === false, "角色状态持续至下一回合结束不误判为持续区域模板");
			await L.placeAoETemplate("Burst", 1, null, { persistent: true });
			ok(flagsSet.length === 0, "persistent: true 的持续区域模板不设置 lancer.isAttack，避免换回合被系统自动删除");

			// 4) 勘探者 II「淘金热」：点击「创造进口」卡片自动附带机体豁免 -> 伏卧
			const prospItem = { id: "it_prosp", uuid: "Actor.p_prosp.Item.it_prosp", type: "talent", is_talent: () => true, system: { lid: "t_prospector", curr_rank: 2 } };
			const prospPilot = {
				id: "p_prosp", uuid: "Actor.p_prosp", name: "矿工", type: "pilot",
				items: [prospItem],
				itemTypes: { talent: [prospItem] },
				system: {},
			};
			prospItem.actor = prospPilot;
			prospItem.parent = prospPilot;
			const prospMech = mkFlagActor("mech", { id: "m_prosp", uuid: "Actor.m_prosp", name: "掘进机", save: 13 });
			prospMech.system.pilot = { value: prospPilot, id: prospPilot.id };
			prospPilot.system.active_mech = { value: prospMech };
			const prevLookupProsp = ctx.fromUuidSync;
			ctx.fromUuidSync = u => (u === prospItem.uuid ? prospItem : u === "Actor.p_prosp" ? prospPilot : u === "Actor.m_prosp" ? prospMech : prevLookupProsp?.(u));
			const entranceMsg = {
				id: "msg_prosp_ent",
				content: `<div class="card clipped-bot" data-uuid="Actor.p_prosp.Item.it_prosp"><div class="lancer-header">// 创造进口 //</div><div class="effect-text">${prospectorText}</div></div>`,
				speaker: { actor: "p_prosp" },
				flags: { lancer: { actionData: { actor: "p_prosp", action: { name: "创造进口" } } } },
				getFlag: (scope, key) => entranceMsg.flags?.[scope]?.[key],
			};
			const entInfo = L.analyzeCard(entranceMsg);
			ctx.fromUuidSync = prevLookupProsp;
			ok(Boolean(entInfo?.persistentAoE && entInfo.aoeRanges?.length === 1 && entInfo.aoeRanges[0].type === "Burst" && entInfo.aoeRanges[0].val === 1), "勘探者「创造进口」卡片解析出数值型 Burst 1 且标记为持续区域");
			ok(Boolean(entInfo?.saves?.some(s => s.key === "hull" && s.dc === 13 && s.failStatuses.includes("prone"))), "勘探者 II「淘金热」在「创造进口」卡片上自动生成 DC=机甲豁免 的机体豁免否则伏卧");

			ctx.canvas = prevCanvasT;
			ctx.game.lancer.canvas = prevWrt;
		}

		// ---- v1.16.2 回归测试：线形（Line）与锥形（Cone）模板放置期滚轮 / 按键 / 拖拽 / 两步瞄准旋转 + 落盘后直接旋转与自动重锁目标
		{
			ok(L.normalizeTemplateDirection(-15) === 345 && L.normalizeTemplateDirection(375) === 15, "normalizeTemplateDirection 将负角与超 360° 角归一化至 [0, 360)");

			const prevCanvasR = ctx.canvas;
			const prevWrtR = ctx.game.lancer.canvas;
			const prevAddEv = ctx.addEventListener;
			const prevRemEv = ctx.removeEventListener;
			const winHandlers = new Map();
			ctx.addEventListener = (type, fn) => {
				if (!winHandlers.has(type)) winHandlers.set(type, new Set());
				winHandlers.get(type).add(fn);
			};
			ctx.removeEventListener = (type, fn) => {
				winHandlers.get(type)?.delete(fn);
			};
			const emitWin = (type, evObj) => {
				for (const fn of Array.from(winHandlers.get(type) ?? [])) fn(evObj);
			};

			const viewEl = { id: "board" };
			const createdDocs = [];
			class MockPreviewTemplate {
				constructor(range) {
					this.range = range;
					const src = {
						t: range.type === "Line" ? "ray" : range.type === "Cone" ? "cone" : "circle",
						x: 0, y: 0, direction: 0, distance: Number(range.val) || 1,
						flags: { lancer: { range, ignore: { tokens: [], dispositions: [] } } },
					};
					this.document = {
						...src,
						updateSource(patch) { Object.assign(this, patch); },
						toObject() { return { ...this }; },
					};
					this.layer = { preview: { removeChildren: () => [] } };
				}
				get isBurst() { return this.range.type === "Burst"; }
				snapToCenter(p) { return { x: Math.round(p.x / 100) * 100, y: Math.round(p.y / 100) * 100 }; }
				snapToToken(p) { return this.snapToCenter(p); }
				refresh() {}
				activatePreviewListeners() { return Promise.resolve(null); }
				placeTemplate() { return this.activatePreviewListeners({ activate() {} }); }
				static fromRange(r) { return new MockPreviewTemplate(r); }
			}

			ctx.canvas = {
				...prevCanvasR,
				ready: true,
				app: null,
				grid: { size: 100 },
				canvasCoordinatesFromClient: p => ({ x: p.x, y: p.y }),
				scene: {
					dimensions: { distance: 1 },
					templates: createdDocs,
					createEmbeddedDocuments: async (_type, arr) => {
						const doc = {
							...arr[0],
							id: `tmpl_dir_${createdDocs.length + 1}`,
							isAuthor: true,
							user: ctx.game.user?.id || "u1",
							flags: { lancer: { range: arr[0].flags.lancer.range, isAttack: true } },
							getFlag(scope, key) { return this.flags?.[scope]?.[key]; },
							async setFlag(scope, key, val) { this.flags[scope] = this.flags[scope] ?? {}; this.flags[scope][key] = val; },
							async update(patch) {
								Object.assign(this, patch);
								L.onUpdateMeasuredTemplate(this, patch, {}, ctx.game.user?.id || "u1");
								return this;
							},
						};
						createdDocs.push(doc);
						return [doc];
					},
				},
			};
			if (ctx.canvas) ctx.canvas.app = { canvas: viewEl };
			// 让无真实 PIXI 渲染测试直接返回创建文档
			const origCreateEmb = ctx.canvas.scene.createEmbeddedDocuments;
			ctx.canvas.scene.createEmbeddedDocuments = async (t, a) => {
				const res = await origCreateEmb(t, a);
				res[0].object = { shape: true };
				return res;
			};
			ctx.game.lancer.canvas = { WeaponRangeTemplate: MockPreviewTemplate };
			L.patchWeaponRangeTemplate();

			// 1) 方式 A：滚轮旋转（阻止地图缩放）+ Q/E 微调 + 单击直接落盘
			let wheelPrevented = false;
			const p1 = L.placeAoETemplate("Line", 5, null);
			ok(L.isPlacingTemplate() === true, "放置范围模板期间 isPlacingTemplate() 为 true，防止目标面板抢夺点击");
			emitWin("pointermove", { clientX: 100, clientY: 100, target: viewEl });
			emitWin("wheel", { deltaY: 100, shiftKey: false, ctrlKey: false, target: viewEl, preventDefault: () => { wheelPrevented = true; }, stopImmediatePropagation: () => {} });
			emitWin("keydown", { code: "KeyE", shiftKey: true, target: viewEl, preventDefault: () => {}, stopImmediatePropagation: () => {} });
			emitWin("pointerdown", { button: 0, clientX: 100, clientY: 100, target: viewEl, preventDefault: () => {}, stopImmediatePropagation: () => {} });
			emitWin("pointerup", { button: 0, clientX: 100, clientY: 100, target: viewEl, preventDefault: () => {}, stopImmediatePropagation: () => {} });
			const d1 = await p1;
			ok(wheelPrevented && d1?.direction === 20 && d1.x === 100 && d1.y === 100, `滚轮(+15°) + Shift+E(+5°) 旋转至 20° 后单击直接落盘，且阻止画布缩放：实际 ${d1?.direction}`);

			// 2) 方式 B：按住左键拖拽瞄准方向（起点锁在 (200,200)，拖向正南 (200,400) -> 90°）
			const p2 = L.placeAoETemplate("Cone", 3, null);
			emitWin("pointerdown", { button: 0, clientX: 200, clientY: 200, target: viewEl, preventDefault: () => {}, stopImmediatePropagation: () => {} });
			emitWin("pointermove", { clientX: 200, clientY: 400, shiftKey: false, target: viewEl });
			emitWin("pointerup", { button: 0, clientX: 200, clientY: 400, shiftKey: false, target: viewEl, preventDefault: () => {}, stopImmediatePropagation: () => {} });
			const d2 = await p2;
			ok(d2?.x === 200 && d2?.y === 200 && d2?.direction === 90, `按住左键拖拽瞄准：起点保持 (200,200) 且方向实时指向 90°，实际 (${d2?.x},${d2?.y}) @ ${d2?.direction}°`);

			// 3) 方式 C：两步法（左键单击锁起点 -> 右键重选起点 -> 再次左键锁起点 -> 移动鼠标指向 180° -> 左键确认）
			const p3 = L.placeAoETemplate("Line", 4, null);
			emitWin("pointerdown", { button: 0, clientX: 100, clientY: 100, target: viewEl, preventDefault: () => {}, stopImmediatePropagation: () => {} });
			emitWin("pointerup", { button: 0, clientX: 100, clientY: 100, target: viewEl, preventDefault: () => {}, stopImmediatePropagation: () => {} });
			// 右键轻点解锁起点而不是直接退出
			emitWin("pointerdown", { button: 2, clientX: 100, clientY: 100, target: viewEl });
			emitWin("contextmenu", { clientX: 100, clientY: 100, target: viewEl, preventDefault: () => {}, stopImmediatePropagation: () => {} });
			// 重新在 (300,300) 单击锁定起点，移动鼠标到正西 (100,300) -> 180°，再次单击确认
			emitWin("pointerdown", { button: 0, clientX: 300, clientY: 300, target: viewEl, preventDefault: () => {}, stopImmediatePropagation: () => {} });
			emitWin("pointerup", { button: 0, clientX: 300, clientY: 300, target: viewEl, preventDefault: () => {}, stopImmediatePropagation: () => {} });
			emitWin("pointermove", { clientX: 100, clientY: 300, shiftKey: false, target: viewEl });
			emitWin("pointerdown", { button: 0, clientX: 100, clientY: 300, shiftKey: false, target: viewEl, preventDefault: () => {}, stopImmediatePropagation: () => {} });
			emitWin("pointerup", { button: 0, clientX: 100, clientY: 300, shiftKey: false, target: viewEl, preventDefault: () => {}, stopImmediatePropagation: () => {} });
			const d3 = await p3;
			ok(d3?.x === 300 && d3?.y === 300 && d3?.direction === 180, `两步法瞄准与右键重选起点：最终落在 (300,300) @ 180°，实际 (${d3?.x},${d3?.y}) @ ${d3?.direction}°`);

			// 4) 落盘后直接旋转（Alt + 滚轮 / rotatePlacedDirectionalTemplate）并自动触发 targetsFromTemplate 重新锁定目标
			let retargetedId = null;
			const prevTargetsFn = ctx.game.lancer.targetsFromTemplate;
			ctx.game.lancer.targetsFromTemplate = id => { retargetedId = id; };
			L.onPlacedTemplateWheel({
				altKey: true, shiftKey: false, ctrlKey: false, metaKey: false,
				deltaY: -100, clientX: 300, clientY: 300, target: viewEl,
				preventDefault: () => {}, stopImmediatePropagation: () => {},
			});
			await new Promise(r => setTimeout(r, 60));
			ok(d3.direction === 165 && retargetedId === d3.id, `落盘后按住 Alt+滚轮直接将线形模板从 180° 旋至 165° 并自动重跑 targetsFromTemplate（${retargetedId}）`);

			const tpHtmlLine = L.targetPanelHTML({ title: "测试", aoe: [{ type: "Line", val: 5, label: "线形 5" }, { type: "Blast", val: 1, label: "溅射 1" }] }, []);
			ok((tpHtmlLine.match(/data-act="rot-template"/g) ?? []).length === 2, "目标选择面板仅为线形/锥形渲染 ↺ / ↻ 旋转按钮，不为溅射/爆发冗余渲染");

			ctx.game.lancer.targetsFromTemplate = prevTargetsFn;
			ctx.addEventListener = prevAddEv;
			ctx.removeEventListener = prevRemEv;
			ctx.canvas = prevCanvasR;
			ctx.game.lancer.canvas = prevWrtR;
		}

		// ---- v1.17.0 全项目交叉审计回归测试
		{
			const L = ctx.LancerCN;
			ok(manifest.version === "1.38.0", `模组版本号应为 1.38.0（实际 ${manifest.version}）`);

			// 1) UI/聊天词典与全大写/首字母大写匹配修复
			ok(L.translate("// 埃弗勒斯 IS STARTING THEIR TURN //") === "// 埃弗勒斯开始回合 //", "全大写回合开始横幅正常汉化");
			ok(L.translate("// 埃弗勒斯 IS ENDING THEIR TURN //") === "// 埃弗勒斯结束回合 //", "全大写回合结束横幅正常汉化");
			ok(L.translate("On Hit") === "命中时" && L.translate("On Crit") === "会心一击时" && L.translate("On Attack") === "攻击时", "首字母大写 On Attack/Hit/Crit 正常汉化");
			ok(L.translate("// CHECK :: GRIT //") === "// 检定 :: 毅力 //" && L.translate("// CHECK :: TIER //") === "// 检定 :: 等阶 //", "毅力与等阶检定卡标题正常汉化");
			ok(L.translate("LOCKED: BRACING") === "锁定：副挂载占用" && L.translate("Superheavy Bracing") === "超重型副挂载占用", "超重型副挂载占用术语区分于受身动作");
			ok(L.translate("AUXAUX") === "副/副" && L.translate("QUICKTECH") === "快速科技", "编辑器连写枚举值正常汉化");

			// 2) 残酷 I + 杀绝会心公式最大值解析
			ok(L.maxFormulaValue("4d6x1kh2") === 12 && L.maxFormulaValue("2d6x1kh1+3") === 9, `maxFormulaValue 正确解析含 x1 杀绝修饰符的取高公式：${L.maxFormulaValue("4d6x1kh2")} / ${L.maxFormulaValue("2d6x1kh1+3")}`);

			// 3) NPC {a/b/c} 花括号分层伤害与 tier_override 解析
			const bracedT1 = L.parseNonAttackDamage("目标受到 {2/4/6} 点能量伤害。", { system: { tier: 1 } }, null);
			const bracedOv2 = L.parseNonAttackDamage("目标受到 {2/4/6} 点能量伤害。", { system: { tier: 1 } }, { system: { tier_override: 2 } });
			ok(bracedT1?.damage?.[0]?.val === "2" && bracedOv2?.damage?.[0]?.val === "4", `花括号分层伤害按 T1=2、tier_override(2)=4 准确取值（实际 ${bracedT1?.damage?.[0]?.val} / ${bracedOv2?.damage?.[0]?.val}）`);

			// 4) 低速循环屏蔽罩在受击方同时处于离散时置位 customReductionApplied 并正常计入护甲
			const shroudPilot = { type: "pilot", items: [{ type: "core_bonus", system: { lid: "cb_piof_slow_cycle_shroud" } }] };
			const shroudMech = {
				type: "mech",
				is_mech: () => true,
				statuses: new Set(["shredded"]),
				items: [],
				getFlag: () => ({}),
				system: {
					armor: 2,
					hp: { value: 10, max: 10 },
					overshield: { value: 4 },
					heat: { value: 0, max: 6 },
					statuses: { shredded: true, exposed: false },
					resistances: {},
					pilot: { value: shroudPilot },
					loadout: { frame: { value: { system: { lid: "mf_drake" } } } },
				},
			};
			const shroudPrev = L.previewDamageCalc(shroudMech, [{ type: "Kinetic", amount: 5 }], { ap: false });
			ok(shroudPrev?.customReductionApplied === true && shroudPrev?.overshieldUsed === 3 && shroudPrev?.hpLoss === 0, `低速循环屏蔽罩抵消离散时置位 customReductionApplied 并扣减 2 点护甲（护盾 -3，HP -0）`);

			// 5) 哥布林物品科技攻击不重复累加 +1 准度（上游已加 1 时不加，无物品基础科技攻击仍加 1）
			const gobSteps = new Map([
				["initTechAttackData", async st => { st.data = { acc_diff: { base: { accuracy: 0, difficulty: 0 }, targets: [] } }; return true; }],
			]);
			const prevFlowsGob = ctx.game.lancer.flowSteps;
			ctx.game.lancer.flowSteps = gobSteps;
			L.patchLancerFlows();
			const gobActor = {
				type: "mech",
				is_mech: () => true,
				isOwner: true,
				statuses: new Set(),
				items: [],
				getFlag: () => ({}),
				setFlag: async () => {},
				system: { loadout: { frame: { value: { system: { lid: "mf_goblin" } } } } },
			};
			const gobItemSt = { actor: gobActor, item: { type: "mech_system", system: { lid: "ms_h0r_os_system_upgrade_i" } }, data: {} };
			const gobBasicSt = { actor: gobActor, item: null, data: {} };
			await gobSteps.get("initTechAttackData")(gobItemSt, {});
			await gobSteps.get("initTechAttackData")(gobBasicSt, {});
			ok(gobItemSt.data.acc_diff.base.accuracy === 0 && gobBasicSt.data.acc_diff.base.accuracy === 1, `哥布林带系统科技攻击不重复 +1（+${gobItemSt.data.acc_diff.base.accuracy}），无物品基础科技攻击补齐 +1（+${gobBasicSt.data.acc_diff.base.accuracy}）`);
			ctx.game.lancer.flowSteps = prevFlowsGob;

			// 6) 超体「主宰」多选状态清除按钮渲染非空 data-lancer-cn-ultra-jug 并可正常结算
			const jugFlags = {
				"lancer-cn": {
					ultraJuggernautPrompt: {
						uuid: "Actor.jug1",
						name: "超体测试机",
						mode: "clearStatus",
						options: [{ key: "impaired", id: "impaired", label: "受损" }, { key: "slow", id: "slow", label: "缓慢" }],
						resolved: false,
					},
				},
			};
			const jugActor = {
				id: "jug1", uuid: "Actor.jug1", name: "超体测试机", type: "npc", isOwner: true,
				statuses: new Set(["impaired", "slow"]),
				async toggleStatusEffect(id, { active }) { active ? this.statuses.add(id) : this.statuses.delete(id); },
			};
			const prevJugActors = ctx.game.actors;
			ctx.game.actors = { get: id => (id === "jug1" ? jugActor : null), [Symbol.iterator]: function* () { yield jugActor; } };
			const prevFromUuidSyncJug = ctx.fromUuidSync;
			ctx.fromUuidSync = u => (u === "Actor.jug1" ? jugActor : prevFromUuidSyncJug?.(u));
			const jugMsg = {
				id: "m_jug", isAuthor: true, flags: jugFlags,
				getFlag: (sc, k) => jugFlags[sc]?.[k],
				setFlag: async (sc, k, v) => { (jugFlags[sc] ||= {})[k] = v; },
			};
			let jugInserted = "";
			const jugContentEl = {
				insertAdjacentHTML: (_pos, h) => { jugInserted += h; },
				querySelector: () => ({ addEventListener: () => {} }),
			};
			L.onRenderChatMessage(jugMsg, { querySelector: sel => (sel === ".message-content" ? jugContentEl : null) });
			ok(jugInserted.includes('data-lancer-cn-ultra-jug="impaired"') && jugInserted.includes('data-lancer-cn-ultra-jug="slow"'), "超体主宰多选按钮正确写入选项键值而非空字符串");
			await L.executeUltraJuggernautChoice(jugMsg, "impaired");
			ok(!jugActor.statuses.has("impaired") && jugFlags["lancer-cn"].ultraJuggernautPrompt.resolved === true, "超体主宰点击清除指定状态正常结算");
			ctx.fromUuidSync = prevFromUuidSyncJug;
			ctx.game.actors = prevJugActors;

			// 7) 晕眩机甲点击卡片机体豁免自动判负
			const stunnedNpc = {
				id: "st_npc", uuid: "Actor.st_npc", name: "晕眩重甲", type: "npc", isOwner: true,
				statuses: new Set(["stunned"]),
				system: { hull: 6, agi: 4, statuses: { stunned: true } },
				async toggleStatusEffect(id, { active }) { active ? this.statuses.add(id) : this.statuses.delete(id); },
			};
			const prevCanvasSt = ctx.canvas;
			ctx.canvas = { tokens: { controlled: [{ uuid: "Actor.st_npc", name: "晕眩重甲", actor: stunnedNpc }], placeables: [] } };
			const prevFromUuidSyncSt = ctx.fromUuidSync;
			ctx.fromUuidSync = u => (u === "Actor.st_npc" ? stunnedNpc : prevFromUuidSyncSt?.(u));
			const stSaveRes = await L.executeCardSave(null, { key: "hull", path: "system.hull", label: "机体豁免", dc: 10, failStatuses: ["prone"], passStatuses: [], halfOnSuccess: false });
			ok(stSaveRes.length === 1 && stSaveRes[0].passed === false && stSaveRes[0].autoFail === true, "处于晕眩的机甲/NPC 进行机体豁免时自动失败");
			ctx.fromUuidSync = prevFromUuidSyncSt;
			ctx.canvas = prevCanvasSt;

			// 8) 伤害撤销在目标已先清零燃烧/热度时安全钳制为 0，不产生负值
			let patchedUndoData = null;
			const clearedTarget = {
				uuid: "Actor.u_tgt", type: "mech",
				system: { overshield: { value: 0 }, hp: { value: 8 }, burn: 0, heat: { value: 1 } },
				update: async d => { patchedUndoData = d; },
			};
			const undoChatMsg = { id: "m_undo", isAuthor: true, content: '<span>4 燃烧</span><a class="lancer-damage-undo"></a>', update: async () => {} };
			const prevGetMsg = ctx.game.messages?.get;
			const prevFromUuidAsync = ctx.fromUuid;
			ctx.fromUuid = async u => (u === "Actor.u_tgt" ? clearedTarget : prevFromUuidAsync?.(u));
			ctx.game.messages = { ...ctx.game.messages, get: id => (id === "m_undo" ? undoChatMsg : prevGetMsg?.(id)) };
			await L.gmUndoDamageByPayload({ actorUuid: "Actor.u_tgt", messageId: "m_undo", overshieldDelta: 0, hpDelta: 4, burnDelta: 5, heatDelta: 4, addBurn: true });
			ok(patchedUndoData?.["system.burn"] === 0 && patchedUndoData?.["system.heat.value"] === 0 && patchedUndoData?.["system.hp.value"] === 12, "已提前清除燃烧/热度后点撤销伤害时将燃烧与热度安全钳制在 0");
			ctx.fromUuid = prevFromUuidAsync;
			if (prevGetMsg) ctx.game.messages.get = prevGetMsg;

			// 9) 删除尚未开打的预设战斗遭遇（started: false, round: 0）不误关场上机甲核心协议；驾驶员云端导入自动去重骨架内建武器并补满受限改装充能
			let coreEndedOnUnstarted = false;
			const unstartedMech = {
				type: "mech", is_mech: () => true, isOwner: true,
				system: { core_active: true },
				getFlag: () => ({ active: true }),
				update: async () => { coreEndedOnUnstarted = true; },
			};
			await L.onDeleteCombat({ started: false, round: 0, combatants: [{ actor: unstartedMech }] });
			ok(coreEndedOnUnstarted === false, "删除未开打的备用遭遇（started=false, round=0）不会提前关闭机甲核心协议");

			let deletedDupIds = [];
			let refilledModUses = null;
			const eqIntWpn = { id: "w_eq", type: "mech_weapon", system: { lid: "mw_sherman_integrated" } };
			const dupIntWpn = { id: "w_dup", type: "mech_weapon", system: { lid: "mw_sherman_integrated" } };
			const limMod = {
				id: "m_lim", type: "weapon_mod",
				system: { lid: "wm_throughbolt_rounds", uses: { value: 0, max: 3 }, tags: [{ lid: "tg_limited", is_limited: true }] },
				update: async d => { refilledModUses = d["system.uses.value"]; },
			};
			const importedMech = {
				id: "m_imp", type: "mech", isOwner: true,
				items: [eqIntWpn, dupIntWpn, limMod],
				deleteEmbeddedDocuments: async (_t, ids) => { deletedDupIds = ids; },
				system: {
					pilot: { value: { id: "p_imp" } },
					loadout: {
						frame: { value: { system: { core_system: { integrated: ["mw_sherman_integrated"] } } } },
						weapon_mounts: [
							{ slots: [{ weapon: { value: eqIntWpn }, mod: { value: null } }] },
							{ slots: [{ weapon: { value: { id: "w_main" } }, mod: { value: limMod } }] },
						],
						systems: [],
					},
				},
			};
			const prevImpActors = ctx.game.actors;
			const impPilot = { id: "p_imp", type: "pilot", system: { active_mech: { value: importedMech } } };
			ctx.game.actors = [impPilot, importedMech];
			await L.cleanupPilotImportedMechs(impPilot, { system: { last_cloud_update: "2026-11-17" } }, "u1");
			ok(deletedDupIds.length === 1 && deletedDupIds[0] === "w_dup" && refilledModUses === 3, "车卡器导入驾驶员后自动删除未装备的重复骨架内建武器，并将受限武器改装充能从 0 补满至 max");
			ctx.game.actors = prevImpActors;
		}

		// ---- v1.18.0 守望（Overwatch）与反应体系（Reaction Economy）回归测试
		{
			const L = ctx.LancerCN;
			const prevCombat18 = ctx.game.combat;
			const prevIsGM18 = ctx.game.user.isGM;
			const prevUsers18 = ctx.game.users;
			const prevActors18 = ctx.game.actors;
			const prevUi18 = ctx.ui;
			const prevCanvas18 = ctx.canvas;
			const prevFlows18 = ctx.game.lancer.flows;
			const prevFlowSteps18 = ctx.game.lancer.flowSteps;
			const prevFromUuidSync18 = ctx.fromUuidSync;
			const prevFromUuid18 = ctx.fromUuid;
			const prevChatMsg18 = ctx.ChatMessage;

			const docMap = {};
			const chatCreated = [];
			const mkFlagMsg = (id, initFlags = {}, extra = {}) => {
				const flags = JSON.parse(JSON.stringify(initFlags));
				return {
					id,
					isAuthor: extra.isAuthor !== false,
					content: extra.content ?? "",
					flags,
					getFlag: (sc, k) => flags[sc]?.[k],
					setFlag: async (sc, k, v) => { (flags[sc] ||= {})[k] = v; },
					unsetFlag: async (sc, k) => { if (flags[sc]) delete flags[sc][k]; },
					update: async d => { if (d?.content !== undefined) extra.content = d.content; },
				};
			};
			let msgSeq18 = 1;
			ctx.ChatMessage = {
				getSpeaker: o => ({ actor: o?.actor?.name }),
				create: async d => {
					const m = mkFlagMsg(`m18_${msgSeq18++}`, d?.flags ?? {}, { isAuthor: true, content: d?.content ?? "" });
					m.speaker = d?.speaker;
					chatCreated.push(m);
					return m;
				},
			};
			ctx.game.users = { activeGM: { isSelf: true } };
			const warns18 = [];
			ctx.ui = {
				notifications: {
					info() {},
					warn: m => { warns18.push(String(m)); },
					error() {},
				},
			};

			const mkRwActor = (id, name, opts = {}) => {
				const flags = { "lancer-cn": {} };
				const statuses = new Set(opts.statuses ?? []);
				const pilot = opts.pilot ?? {
					id: `p_${id}`,
					type: "pilot",
					items: opts.pilotItems ?? [],
				};
				const a = {
					id,
					uuid: `Actor.${id}`,
					name,
					type: opts.type ?? "mech",
					isOwner: opts.isOwner !== false,
					is_mech: () => (opts.type ?? "mech") === "mech",
					is_npc: () => opts.type === "npc",
					statuses,
					items: opts.items ?? [],
					getFlag: (sc, k) => flags[sc]?.[k],
					setFlag: async (sc, k, v) => { (flags[sc] ||= {})[k] = v; },
					unsetFlag: async (sc, k) => { if (flags[sc]) delete flags[sc][k]; },
					toggleStatusEffect: async (sid, { active }) => { active ? statuses.add(sid) : statuses.delete(sid); },
					update: async d => {
						for (const [k, v] of Object.entries(d)) {
							if (k === "system.action_tracker.reaction") a.system.action_tracker.reaction = v;
							if (k === "system.overshield.value") a.system.overshield.value = v;
							if (k === "system.heat.value") a.system.heat.value = v;
						}
					},
					system: {
						tier: opts.tier ?? 1,
						armor: opts.armor ?? 1,
						hp: { value: opts.hp ?? 14, max: 14 },
						overshield: { value: 0 },
						heat: { value: 0, max: 6 },
						sensor_range: opts.sensor ?? 10,
						action_tracker: { reaction: true },
						statuses: {},
						resistances: {},
						pilot: { value: pilot },
						loadout: {
							frame: { value: { system: { lid: opts.frameLid ?? "mf_standard_pattern_i_everest", core_system: { integrated: opts.integrated ?? [] } } } },
							weapon_mounts: opts.mounts ?? [],
						},
					},
				};
				return a;
			};

			// 1) 反应经济：1/回合拦截（玩家硬阻止 + 提示，GM 越权放行 + 提示）、戈尔贡 2/回合上限与换回合重置
			ctx.game.combat = { id: "cmb18", started: true, round: 1, turn: 0, combatants: [] };
			ctx.game.user.isGM = false;
			const stdMech = mkRwActor("rw_std", "标准机");
			const r1 = await L.consumeReaction(stdMech, { kind: "test", label: "战术反应" });
			ok(r1.ok === true && stdMech.system.action_tracker.reaction === false, "标准机甲战斗中执行第 1 次反应成功，并同步将 action_tracker.reaction 置为 false");
			warns18.length = 0;
			const r2Player = await L.consumeReaction(stdMech, { kind: "test", label: "战术反应" });
			ok(r2Player.ok === false && r2Player.blocked === true && warns18.some(w => w.includes("无法执行战术反应") && w.includes("本回合反应次数已用尽")), "玩家侧同回合尝试第 2 次反应时被直接拦截并弹出提示");
			ctx.game.user.isGM = true;
			warns18.length = 0;
			const r2GM = await L.consumeReaction(stdMech, { kind: "test", label: "战术反应" });
			ok(r2GM.ok === true && r2GM.gmOverride === true && warns18.some(w => w.includes("主持人越权执行")), "主持人侧在反应受限时弹出越权提示并允许放行");

			ctx.game.user.isGM = false;
			const gorgonMech = mkRwActor("rw_gorgon", "戈尔贡测试机", { frameLid: "mf_gorgon" });
			ok(L.maxReactionsPerTurn(gorgonMech) === 2 && L.maxReactionsPerTurn(stdMech) === 1, "戈尔贡「凝视」每回合反应上限识别为 2，其余角色为 1");
			const g1 = await L.consumeReaction(gorgonMech, { kind: "test", label: "反应一" });
			ok(g1.ok === true && gorgonMech.system.action_tracker.reaction === true, "戈尔贡同回合第 1 次反应后仍保留第 2 次反应可用标记");
			const g2 = await L.consumeReaction(gorgonMech, { kind: "test", label: "反应二" });
			ok(g2.ok === true && gorgonMech.system.action_tracker.reaction === false, "戈尔贡同回合第 2 次反应后标记反应耗尽");
			const g3 = await L.consumeReaction(gorgonMech, { kind: "test", label: "反应三" });
			ok(g3.ok === false && g3.blocked === true, "戈尔贡同回合第 3 次反应对非 GM 玩家正常拦截");

			// 换回合后自动恢复反应次数与 action_tracker.reaction
			ctx.game.combat = {
				id: "cmb18", started: true, round: 1, turn: 1,
				previous: { combatantId: "c_std" }, current: { combatantId: "c_gorg" },
				combatants: [
					{ id: "c_std", name: "标准机", actor: stdMech, token: { uuid: stdMech.uuid } },
					{ id: "c_gorg", name: "戈尔贡测试机", actor: gorgonMech, token: { uuid: gorgonMech.uuid } },
				],
			};
			ctx.game.combat.combatants.get = cid => ctx.game.combat.combatants.find(x => x.id === cid);
			ctx.game.actors = [stdMech, gorgonMech];
			ctx.game.user.isGM = true;
			await L.onUpdateCombatTurnEnd(ctx.game.combat, { turn: 1 }, { direction: 1 });
			ok(stdMech.system.action_tracker.reaction === true && gorgonMech.system.action_tracker.reaction === true && L.checkReactionAvailability(gorgonMech).ok === true, "切换到下一名角色的回合后，全场角色每回合反应额度自动重置");

			// 2) 状态与姿态限制及专属豁免：晕眩（无畏级萨拉丁豁免）、受扰、擒拿（黑胡子豁免）、创造进口、瓦解/埋伏、准备动作互斥与触发
			ctx.game.user.isGM = false;
			const stunnedSaladin = mkRwActor("rw_dread", "无畏萨拉丁", { frameLid: "mf_ext_saladin_dread", statuses: ["stunned"] });
			const stunnedNormal = mkRwActor("rw_stun", "晕眩机", { statuses: ["stunned"] });
			ok(L.checkReactionAvailability(stunnedNormal).ok === false && L.checkReactionAvailability(stunnedSaladin).ok === true, "晕眩状态阻止普通机甲反应，但无畏级萨拉丁「反应式防御矩阵」在未关机时仍可反应");
			stunnedSaladin.statuses.add("shutdown");
			ok(L.checkReactionAvailability(stunnedSaladin).ok === false, "无畏级萨拉丁进入关机状态后不可反应");

			const jammedMech = mkRwActor("rw_jam", "受扰机", { statuses: ["jammed"] });
			ok(L.checkReactionAvailability(jammedMech).ok === false && L.checkReactionAvailability(jammedMech).reasonText.includes("受扰"), "受扰状态阻止反应");

			const grappledNormal = mkRwActor("rw_grp1", "被擒普通机", { statuses: ["grappled"] });
			const grappledBlackbeard = mkRwActor("rw_bb", "黑胡子", { frameLid: "mf_blackbeard", statuses: ["grappled"] });
			const grappledMonstrosity = mkRwActor("rw_mon", "怪形纠缠爪", {
				type: "npc",
				statuses: ["grappled"],
				items: [{ type: "npc_feature", name: "纠缠之爪", system: { lid: "npcf_cn_monstrosity_8" } }],
			});
			ok(!L.checkReactionAvailability(grappledNormal).ok && L.checkReactionAvailability(grappledBlackbeard).ok && L.checkReactionAvailability(grappledMonstrosity).ok, "擒拿中普通单位禁反应，黑胡子「锁定/杀戮子系统」与怪形「纠缠之爪」豁免");

			// 勘探者「创造进口」禁本回合反应
			const prospMech = mkRwActor("rw_prosp", "勘探机", {
				pilotItems: [{ type: "talent", system: { lid: "t_prospector", curr_rank: 1 } }],
			});
			docMap[prospMech.uuid] = prospMech;
			ctx.fromUuidSync = u => docMap[u] ?? prevFromUuidSync18?.(u) ?? null;
			const prospCardMsg = mkFlagMsg("prosp_18", {}, {
				isAuthor: true,
				content: `<div class="card clipped-bot" data-uuid="${prospMech.uuid}"><div class="lancer-header">// 创造进口 //</div><div class="effect-text">在自身周围创造爆发1进口。直到当前回合结束，你不能采取反应。</div></div>`,
			});
			await L.onCreateChatMessage(prospCardMsg, {}, "u1");
			ok(!L.checkReactionAvailability(prospMech).ok && L.checkReactionAvailability(prospMech).reasonText.includes("创造进口"), "勘探者发动「创造进口」后本回合禁止反应");

			// 准备动作保持期间阻止其他反应，但允许「⚡ 触发准备动作」消耗反应并解除保持
			const prepMech = mkRwActor("rw_prep", "准备机");
			docMap[prepMech.uuid] = prepMech;
			chatCreated.length = 0;
			await L.beginBasicAction(prepMech, "prepare", { trigger: "敌方露头时", action: "交火射击" });
			const prepMsg = chatCreated.at(-1);
			ok(!L.checkReactionAvailability(prepMech, { kind: "overwatch", label: "守望" }).ok && L.checkReactionAvailability(prepMech, { kind: "triggerPrepared", label: "准备动作" }).ok, "保持准备动作期间禁止守望等其他反应，仅允许触发已准备动作");
			const trigOk = await L.triggerPreparedAction(prepMsg);
			ok(trigOk === true && L.getCombatState(prepMech).preparedAction === null && L.getCombatState(prepMech).reactionsUsedTurn === 1, "点击「触发准备动作」成功消耗本回合反应并解除准备锁定");

			// ActivationFlow / SystemFlow 拦截受限反应（不误扣自身热度）并在取消时退回反应
			const actSteps18 = new Map([
				["initActivationData", async st => { st._ranOrig = true; return st._cancelOrig ? false : true; }],
				["initSystemUseData", async st => { st._ranOrig = true; return true; }],
			]);
			ctx.game.lancer.flowSteps = actSteps18;
			L.patchLancerFlows();
			const reactSysItem = {
				id: "sys_r1", name: "主动点防", type: "mech_system",
				system: { lid: "ms_point_defense", actions: [{ name: "点防拦截", activation: "Reaction", frequency: "1/round" }] },
			};
			const blockedActState = { actor: jammedMech, item: reactSysItem, data: { path: "system.actions.0" } };
			const blockedActRes = await actSteps18.get("initActivationData")(blockedActState, {});
			ok(blockedActRes === false && !blockedActState._ranOrig, "受扰机甲点击角色表反应动作时在结算热度与次数前即被 ActivationFlow 拦截");

			const cleanReactMech = mkRwActor("rw_clean", "点防机");
			const cancelActState = { actor: cleanReactMech, item: reactSysItem, data: { path: "system.actions.0" }, _cancelOrig: true };
			await actSteps18.get("initActivationData")(cancelActState, {});
			ok((L.getCombatState(cleanReactMech).reactionsUsedTurn || 0) === 0 && cleanReactMech.system.action_tracker.reaction === true, "ActivationFlow 原生步骤中途取消时无损返还反应额度与 1/轮标记");

			// 3) overwatchThreatVal 与 eligibleOverwatchWeapons 合法性过滤
			const wRifleDefault = { id: "w_rif", uuid: "Item.w_rif", name: "突击步枪", type: "mech_weapon", system: { size: "Main", active_profile: { type: "Rifle", range: [{ type: "Range", val: 10 }], tags: [] } } };
			const wCqb3 = { id: "w_cqb", uuid: "Item.w_cqb", name: "霰弹枪", type: "mech_weapon", system: { size: "Main", active_profile: { type: "CQB", range: [{ type: "Range", val: 5 }, { type: "Threat", val: 3 }], tags: [] } } };
			const wSuperheavy = { id: "w_sh", uuid: "Item.w_sh", name: "旋风炮", type: "mech_weapon", system: { size: "Superheavy", active_profile: { type: "Cannon", range: [{ type: "Range", val: 15 }], tags: [] } } };
			const wOrdnance = { id: "w_ord", uuid: "Item.w_ord", name: "迫击炮", type: "mech_weapon", system: { size: "Main", active_profile: { type: "Cannon", range: [{ type: "Range", val: 15 }], tags: [{ lid: "tg_ordnance", is_ordnance: true }] } } };
			const wUnloaded = { id: "w_unl", uuid: "Item.w_unl", name: "反器材步枪", type: "mech_weapon", system: { size: "Main", loaded: false, active_profile: { type: "Rifle", range: [{ type: "Range", val: 20 }], tags: [{ lid: "tg_loading", is_loading: true }] } } };
			const wKnife = { id: "w_knf", uuid: "Item.w_knf", name: "战术刀", type: "mech_weapon", system: { size: "Auxiliary", active_profile: { type: "Melee", range: [{ type: "Threat", val: 1 }, { type: "Thrown", val: 3 }], tags: [] } } };

			const tokugawaExposed = mkRwActor("rw_toku", "德川", { frameLid: "mf_tokugawa", statuses: ["exposed"] });
			ok(L.overwatchThreatVal(wRifleDefault, cleanReactMech) === 1 && L.overwatchThreatVal(wRifleDefault, tokugawaExposed) === 2, "未标威胁的武器默认具有威胁 1，德川暴露状态下动态提升至威胁 2");

			const filterMech = mkRwActor("rw_flt", "武器过滤机", {
				pilotItems: [{ type: "talent", system: { lid: "t_vanguard", curr_rank: 3 } }],
				items: [wRifleDefault, wCqb3, wSuperheavy, wOrdnance, wUnloaded, wKnife],
				mounts: [
					{ bracing: false, slots: [{ weapon: { value: wRifleDefault } }] },
					{ bracing: false, slots: [{ weapon: { value: wCqb3 } }] },
					{ bracing: false, slots: [{ weapon: { value: wSuperheavy } }] },
					{ bracing: true, slots: [{ weapon: { value: { id: "w_brc", name: "被占用副武器", type: "mech_weapon", system: { size: "Auxiliary", active_profile: { type: "Rifle", range: [], tags: [] } } } } }] },
					{ bracing: false, slots: [{ weapon: { value: wOrdnance } }, { weapon: { value: wUnloaded } }, { weapon: { value: wKnife } }] },
				],
			});
			await L.markWeaponThrown(filterMech, wKnife);
			const eligAll = L.eligibleOverwatchWeapons(filterMech);
			ok(eligAll.map(e => e.id).join(",") === "w_rif,w_cqb", `守望合法武器过滤掉超重型、重火器、未装填、超重型占用挂载与已投出武器（实际：${eligAll.map(e => e.id).join(",")}）`);
			await L.retrieveThrownWeapon(filterMech, "all", { notify: false });

			// 4) 指示物移动检测（preUpdateToken + updateToken）与一键守望交火（含先锋 III 进入威胁、脱离/匿迹/传送忽略、未扫描 NPC 武器防剧透、取消退回反应）
			const gridMock18 = {
				size: 100,
				distance: 1,
				isGridless: false,
				getOffset: pt => ({ i: Math.floor(pt.y / 100), j: Math.floor(pt.x / 100) }),
				getCenterPoint: off => ({ x: off.j * 100 + 50, y: off.i * 100 + 50 }),
				measurePath: ([p, q]) => ({ spaces: Math.max(Math.abs(Math.floor(p.x / 100) - Math.floor(q.x / 100)), Math.abs(Math.floor(p.y / 100) - Math.floor(q.y / 100))) }),
			};
			const watcherTortuga = mkRwActor("rw_tortuga", "托尔图加哨兵", {
				frameLid: "mf_tortuga",
				pilotItems: [{ type: "talent", system: { lid: "t_vanguard", curr_rank: 3 } }],
				items: [wRifleDefault, wCqb3, wKnife],
				mounts: [{ bracing: false, slots: [{ weapon: { value: wRifleDefault } }, { weapon: { value: wCqb3 } }, { weapon: { value: wKnife } }] }],
			});
			const watcherSecretNpc = mkRwActor("rw_sec_npc", "暗哨机兵", {
				type: "npc",
				isOwner: false,
				items: [{ id: "npcw_1", uuid: "Item.npcw_1", name: "机密电浆刃", type: "npc_feature", system: { type: "Weapon", weapon_type: "Main Melee", range: [{ type: "Threat", val: 1 }], tags: [] } }],
			});
			const moverEnemy = mkRwActor("rw_mover_e", "突击敌机", { type: "npc", isOwner: false });
			const moverFriendly = mkRwActor("rw_mover_f", "突进玩家机", { type: "mech", isOwner: true });

			const tokTortuga = {
				id: "t_tort", uuid: "Scene.s18.Token.t_tort", name: "托尔图加哨兵", actor: watcherTortuga,
				x: 0, y: 0, center: { x: 50, y: 50 },
				document: { id: "t_tort", uuid: "Scene.s18.Token.t_tort", name: "托尔图加哨兵", x: 0, y: 0, width: 1, height: 1, disposition: 1, actor: watcherTortuga },
			};
			const tokSecretNpc = {
				id: "t_snpc", uuid: "Scene.s18.Token.t_snpc", name: "暗哨机兵", actor: watcherSecretNpc,
				x: 0, y: 200, center: { x: 50, y: 250 },
				document: { id: "t_snpc", uuid: "Scene.s18.Token.t_snpc", name: "暗哨机兵", x: 0, y: 200, width: 1, height: 1, disposition: -1, actor: watcherSecretNpc },
			};
			let moverTargetLocked = false;
			const tokEnemy = {
				id: "t_mov_e", uuid: "Scene.s18.Token.t_mov_e", name: "突击敌机", actor: moverEnemy,
				x: 100, y: 0, center: { x: 150, y: 50 },
				setTarget: active => { moverTargetLocked = Boolean(active); ctx.game.user.targets = active ? new Set([tokEnemy]) : new Set(); },
				document: { id: "t_mov_e", uuid: "Scene.s18.Token.t_mov_e", name: "突击敌机", x: 100, y: 0, width: 1, height: 1, disposition: -1, actor: moverEnemy },
			};
			tokEnemy.document.object = tokEnemy;
			const tokFriendly = {
				id: "t_mov_f", uuid: "Scene.s18.Token.t_mov_f", name: "突进玩家机", actor: moverFriendly,
				x: 100, y: 200, center: { x: 150, y: 250 },
				document: { id: "t_mov_f", uuid: "Scene.s18.Token.t_mov_f", name: "突进玩家机", x: 100, y: 200, width: 1, height: 1, disposition: 1, actor: moverFriendly },
			};
			tokFriendly.document.object = tokFriendly;

			docMap[tokTortuga.uuid] = tokTortuga.document;
			docMap[watcherTortuga.uuid] = watcherTortuga;
			docMap[tokSecretNpc.uuid] = tokSecretNpc.document;
			docMap[watcherSecretNpc.uuid] = watcherSecretNpc;
			docMap[tokEnemy.uuid] = tokEnemy.document;
			docMap[moverEnemy.uuid] = moverEnemy;
			docMap[tokFriendly.uuid] = tokFriendly.document;
			docMap[moverFriendly.uuid] = moverFriendly;
			ctx.fromUuidSync = u => docMap[u] ?? prevFromUuidSync18?.(u) ?? null;
			ctx.fromUuid = async u => docMap[u] ?? (await prevFromUuid18?.(u)) ?? null;
			ctx.canvas = {
				grid: gridMock18,
				tokens: {
					placeables: [tokTortuga, tokSecretNpc, tokEnemy, tokFriendly],
					get: id => [tokTortuga, tokSecretNpc, tokEnemy, tokFriendly].find(t => t.id === id) ?? null,
				},
			};
			ctx.game.users = { activeGM: { isSelf: true } };
			ctx.game.user.isGM = true;
			L.resetOverwatchPromptDedup();

			// 4a) 距离 4 -> 3：常规威胁 1 步枪不触发，先锋 III「永远警惕」CQB 霰弹枪（威胁 3）进入威胁触发！
			tokEnemy.document.x = 400; tokEnemy.x = 400; tokEnemy.center = { x: 450, y: 50 };
			L.onPreUpdateTokenOverwatch(tokEnemy.document, { x: 300 });
			tokEnemy.document.x = 300; tokEnemy.x = 300; tokEnemy.center = { x: 350, y: 50 };
			chatCreated.length = 0;
			await L.onOverwatchTokenUpdate(tokEnemy.document, { x: 300 }, {}, "u1");
			const owVanguardData = chatCreated.at(-1)?.flags?.["lancer-cn"]?.overwatchPrompt;
			ok(owVanguardData?.watchers?.length === 1 && owVanguardData.watchers[0].weapons.map(w => `${w.id}:${w.triggerMode}`).join(",") === "w_cqb:vanguardEnter", "敌机从 4 格移入 3 格时，仅触发先锋 III「永远警惕」的 CQB 霰弹枪，不误触发威胁 1 步枪");

			// 4b) 脱离（Disengage）、匿迹（Hidden）与瞬间移动（teleport）不触发守望
			L.resetOverwatchPromptDedup();
			moverEnemy.isOwner = true; // GM 对敌机执行脱离
			await L.beginBasicAction(moverEnemy, "disengage");
			tokEnemy.document.x = 100; tokEnemy.x = 100;
			L.onPreUpdateTokenOverwatch(tokEnemy.document, { x: 200 });
			tokEnemy.document.x = 200; tokEnemy.x = 200;
			chatCreated.length = 0;
			await L.onOverwatchTokenUpdate(tokEnemy.document, { x: 200 }, { forceOverwatchCheck: true }, "u1");
			ok(chatCreated.length === 0, "已执行「脱离」的角色本回合移动不触发守望");
			await moverEnemy.setFlag("lancer-cn", "combatState", {});
			moverEnemy.isOwner = false;

			moverEnemy.statuses.add("hidden");
			tokEnemy.document.x = 100; tokEnemy.x = 100;
			L.onPreUpdateTokenOverwatch(tokEnemy.document, { x: 200 });
			tokEnemy.document.x = 200; tokEnemy.x = 200;
			chatCreated.length = 0;
			await L.onOverwatchTokenUpdate(tokEnemy.document, { x: 200 }, { forceOverwatchCheck: true }, "u1");
			ok(chatCreated.length === 0, "处于「匿迹」的角色移动不触发守望");
			moverEnemy.statuses.delete("hidden");

			tokEnemy.document.x = 100; tokEnemy.x = 100;
			L.onPreUpdateTokenOverwatch(tokEnemy.document, { x: 300 });
			tokEnemy.document.x = 300; tokEnemy.x = 300;
			chatCreated.length = 0;
			await L.onOverwatchTokenUpdate(tokEnemy.document, { x: 300 }, { teleport: true, forceOverwatchCheck: true }, "u1");
			ok(chatCreated.length === 0, "瞬间移动（options.teleport）不触发守望");

			// 4c) 隐私防剧透：玩家移动触发未拥有 NPC 守望时，非 GM 客户端只看到等待提示，不泄露未扫描 NPC 武器名
			L.resetOverwatchPromptDedup();
			tokFriendly.document.x = 100; tokFriendly.x = 100;
			L.onPreUpdateTokenOverwatch(tokFriendly.document, { x: 200 });
			tokFriendly.document.x = 200; tokFriendly.x = 200;
			chatCreated.length = 0;
			await L.onOverwatchTokenUpdate(tokFriendly.document, { x: 200 }, { forceOverwatchCheck: true }, "u1");
			const secOwMsg = chatCreated.at(-1);
			ctx.game.user.isGM = false;
			let playerOwHtml = "", gmOwHtml = "";
			L.onRenderChatMessage(secOwMsg, { querySelector: sel => (sel === ".message-content" ? { insertAdjacentHTML: (_p, h) => { playerOwHtml = h; }, querySelector: () => null } : null) });
			ctx.game.user.isGM = true;
			L.onRenderChatMessage(secOwMsg, { querySelector: sel => (sel === ".message-content" ? { insertAdjacentHTML: (_p, h) => { gmOwHtml = h; }, querySelector: () => null } : null) });
			ok(!playerOwHtml.includes("机密电浆刃") && playerOwHtml.includes("等待") && gmOwHtml.includes("机密电浆刃"), "守望提醒卡对非拥有者玩家隐藏敌方 NPC 具体武器名防剧透，对 GM 正常显示武器按钮");

			// 4d) 执行守望攻击：取消面板无损返还反应；确认开火自动锁定目标、应用托尔图加「哨兵」+1 准度、且目标已移远时近战投掷刀仍保持近战挥砍不丢刀
			let nextOwFlowOk = false;
			let capturedOwState = null;
			const owAtkSteps = new Map([
				["initAttackData", async st => {
					st.data = {
						title: st.item?.name ?? "",
						attack_type: "Melee",
						acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: { melee: true, thrown: true, engaged: false }, targets: [{ target: tokEnemy, accuracy: 0, difficulty: 0, cover: 0 }] },
					};
					return true;
				}],
			]);
			ctx.game.lancer.flowSteps = owAtkSteps;
			L.patchLancerFlows();
			ctx.game.lancer.flows = new Map([
				["WeaponAttackFlow", class {
					constructor(uuid, data) {
						this.state = { actor: watcherTortuga, item: wKnife, data: { ...data } };
					}
					async begin() {
						if (!nextOwFlowOk) return false;
						await owAtkSteps.get("initAttackData")(this.state, {});
						capturedOwState = this.state;
						return true;
					}
				}],
			]);
			ctx.game.user.isGM = false;
			const cancelledOw = await L.executeOverwatchAttack(watcherTortuga, { weaponId: "w_knf", targetTokenOrUuid: tokEnemy.uuid, triggerDist: 1 });
			ok(cancelledOw === false && !L.getCombatState(watcherTortuga).usedOverwatchRound && (L.getCombatState(watcherTortuga).reactionsUsedTurn || 0) === 0, "取消守望攻击面板后无损退回每回合反应与每轮守望次数");

			// 目标在画布上已拖到 x=500（距离 5 格），点击守望按钮结算移动前（triggerDist=1）的战术刀交火
			tokEnemy.document.x = 500; tokEnemy.x = 500; tokEnemy.center = { x: 550, y: 50 };
			watcherTortuga.statuses.add("hidden");
			nextOwFlowOk = true;
			moverTargetLocked = false;
			const doneOw = await L.executeOverwatchAttack(watcherTortuga, { weaponId: "w_knf", targetTokenOrUuid: tokEnemy.uuid, triggerDist: 1 });
			ok(doneOw === true && moverTargetLocked === true && L.getCombatState(watcherTortuga).usedOverwatchRound === true && !watcherTortuga.statuses.has("hidden"), "守望攻击成功后自动锁定移动目标、标记本轮已守望并解除攻击者匿迹");
			ok(capturedOwState?.data?.acc_diff?.base?.accuracy >= 1 && capturedOwState?.data?.acc_diff?.weapon?.thrown === false, "托尔图加守望自动获得「哨兵」+1 准度，且即使目标在画布上已移远仍保持战术刀近战挥砍（thrown=false）不误丢刀");

			// 4e) 超体「本能反应」跨回合突破 1/轮守望限制（同回合仍受 1/回合反应限制）
			const ultraSentinel = mkRwActor("rw_ultra_ow", "超体哨卫", {
				type: "npc",
				items: [
					{ type: "npc_feature", name: "本能反应", system: { lid: "npcf_cn_ultra_9" } },
					{ id: "uw_1", uuid: "Item.uw_1", name: "重型机炮", type: "npc_feature", system: { type: "Weapon", weapon_type: "Main Cannon", range: [{ type: "Range", val: 8 }], tags: [] } },
				],
			});
			const uGate1 = await L.consumeReaction(ultraSentinel, { kind: "overwatch", label: "守望", roundFlag: "usedOverwatchRound" });
			ok(uGate1.ok && !L.getCombatState(ultraSentinel).usedOverwatchRound && !L.checkReactionAvailability(ultraSentinel, { kind: "overwatch", label: "守望", roundFlag: "usedOverwatchRound" }).ok, "超体「本能反应」发动守望后不锁死 1/轮标记，但同回合仍受 1/回合反应限制");
			ctx.game.combat.turn = 2;
			ok(L.checkReactionAvailability(ultraSentinel, { kind: "overwatch", label: "守望", roundFlag: "usedOverwatchRound" }).ok === true, "进入同一轮的下一个角色回合后，超体「本能反应」可再次发动守望");

			// 5) 伤害卡目标行内联「🛡 受身」按钮：点击消耗反应开启全抗性并实时刷新结算预览（8 动能 0 护甲 -> 4 HP）
			const braceTargetMech = mkRwActor("rw_brace_t", "受击盾卫", { armor: 0, hp: 14 });
			docMap["Scene.s18.Token.bt"] = { uuid: "Scene.s18.Token.bt", name: "受击盾卫", actor: braceTargetMech };
			const mkMockEl = tag => ({
				tagName: tag.toUpperCase(),
				className: "",
				style: {},
				textContent: "",
				title: "",
				disabled: false,
				children: [],
				listeners: {},
				append(ch) { this.children.push(ch); },
				addEventListener(ev, fn) { this.listeners[ev] = fn; },
			});
			const mockCardDiv = mkMockEl("div");
			const mockSelect = { value: "1", addEventListener() {} };
			const mockTargetRow = {
				querySelector: sel => {
					if (sel === ".lancer-cn-dmg-preview") return null;
					if (sel === ".lancer-damage-button-group") return { dataset: { target: "Scene.s18.Token.bt", addBurn: "true" }, querySelector: s => (s === "select" ? mockSelect : null) };
					return null;
				},
				append(ch) { mockCardDiv.append(ch); },
				closest: () => mockCardDiv,
			};
			const mockDmgRoot = {
				ownerDocument: { createElement: mkMockEl },
				querySelectorAll: sel => (sel === ".lancer-damage-target" ? [mockTargetRow] : []),
				querySelector: () => null,
			};
			const mockDmgMsg = mkFlagMsg("dmg_brace_18", {
				lancer: {
					damageData: {
						ap: false,
						paracausal: false,
						targetDamageResults: [{ target: "Scene.s18.Token.bt", damage: [{ type: "Kinetic", amount: 8 }], ap: false, paracausal: false }],
					},
				},
			});
			ctx.game.user.isGM = false;
			L.onRenderChatMessage(mockDmgMsg, mockDmgRoot);
			const previewBox = mockCardDiv.children[0];
			const spanEl = previewBox?.children?.[0];
			const inlineBraceBtn = previewBox?.children?.[1];
			ok(spanEl?.textContent.includes("-8 HP") && inlineBraceBtn?.textContent === "🛡 受身", `伤害卡目标行生成结算预览（${spanEl?.textContent}）与内联「🛡 受身」按钮`);
			await inlineBraceBtn.listeners.click({ preventDefault() {}, stopPropagation() {} });
			ok(inlineBraceBtn.textContent === "✓ 已受身" && inlineBraceBtn.disabled === true && spanEl.textContent.includes("-4 HP"), `点击伤害卡内联「🛡 受身」后开启全抗性并将预览实时刷新为减半后 -4 HP（实际：${spanEl.textContent}）`);

			ctx.fromUuidSync = prevFromUuidSync18;
			ctx.fromUuid = prevFromUuid18;
			ctx.ChatMessage = prevChatMsg18;
			ctx.game.lancer.flows = prevFlows18;
			ctx.game.lancer.flowSteps = prevFlowSteps18;
			ctx.canvas = prevCanvas18;
			ctx.ui = prevUi18;
			ctx.game.actors = prevActors18;
			ctx.game.users = prevUsers18;
			ctx.game.user.isGM = prevIsGM18;
			ctx.game.combat = prevCombat18;
		}

		// ---- v1.19.0 召唤物自动掩护圈与指示物跟随掩护区域回归测试
		{
			const L = ctx.LancerCN;
			const prevCanvas19 = ctx.canvas;
			const prevUsers19 = ctx.game.users;
			const prevIsGM19 = ctx.game.user.isGM;
			const prevUi19 = ctx.ui;

			ctx.game.users = { activeGM: { isSelf: true } };
			ctx.game.user.isGM = true;
			ctx.ui = { notifications: { info() {}, warn() {}, error() {} } };

			// 1) 部署物掩护规格自动推断（区分普通实体硬掩体、自身同享、内部掩体、软掩护场，并跳过未引爆地雷与矿渣爆爆）
			const mkDepActor = (name, lid, detail = "", depType = "Deployable", hp = 10, hpMax = 10) => {
				const statuses = new Set();
				const flags = { "lancer-cn": {} };
				return {
					id: `a_${lid || name}`,
					name,
					type: "deployable",
					isOwner: true,
					is_deployable: () => true,
					statuses,
					flags,
					getFlag: (sc, k) => flags[sc]?.[k],
					setFlag: async (sc, k, v) => { (flags[sc] ||= {})[k] = v; },
					toggleStatusEffect: async (sid, { active }) => { active ? statuses.add(sid) : statuses.delete(sid); },
					system: {
						lid,
						type: depType,
						detail,
						hp: { value: hp, max: hpMax },
					},
				};
			};

			const jerichoSpec = L.inferDeployableCoverSpec(null, mkDepActor("耶利哥展开掩体 [埃弗勒斯]", "dep_耶利哥展开掩体"));
			ok(jerichoSpec?.cover === "hard" && jerichoSpec.radius === 1 && jerichoSpec.includeSelfCells === false && jerichoSpec.grantToSelfActor === false, "耶利哥展开掩体自动识别为：硬性掩护·周边邻接1格·不含自身且自身不受益");

			const shieldArraySpec = L.inferDeployableCoverSpec(null, mkDepActor("盾牌阵列无人机", "dep_盾牌阵列无人机", "", "Drone"));
			ok(shieldArraySpec?.cover === "hard" && shieldArraySpec.radius === 1 && shieldArraySpec.includeSelfCells === true && shieldArraySpec.grantToSelfActor === true, "盾牌阵列无人机自动识别为：硬性掩护·含自身+周边1格·自身同享硬掩护");

			const bunkerSpec = L.inferDeployableCoverSpec(null, mkDepActor("便携式地堡", "dep_便携式地堡"));
			ok(bunkerSpec?.cover === "hard" && bunkerSpec.radius === 0 && bunkerSpec.includeSelfCells === true && bunkerSpec.grantToSelfActor === false, "便携式地堡自动识别为：硬性掩护·仅覆盖自身占地格·建筑自身不挂状态");

			const hiveSpec = L.inferDeployableCoverSpec(null, mkDepActor("虫巢无人机", "dep_虫巢无人机", "", "Drone"));
			ok(hiveSpec?.cover === "soft" && hiveSpec.radius === 2 && hiveSpec.includeSelfCells === true && hiveSpec.grantToSelfActor === true, "虫巢无人机自动识别为：软性掩护·爆发2·自身同享软掩护");

			const smokeMineSpec = L.inferDeployableCoverSpec(null, mkDepActor("烟雾地雷", "dep_烟雾地雷", "引爆时爆发3区域得到软性掩护。", "Mine"));
			const slagBombSpec = L.inferDeployableCoverSpec(null, mkDepActor("矿渣爆爆", "dep_矿渣爆爆", "被摧毁时在爆发2中引爆。"));
			const customBarrierSpec = L.inferDeployableCoverSpec(null, mkDepActor("自制防爆盾板", "dep_custom_plate", "部署于邻接空格，可作为硬性掩护。"));
			ok(smokeMineSpec === null && slagBombSpec === null && customBarrierSpec?.cover === "hard" && customBarrierSpec.includeSelfCells === false, "跳过未引爆的烟雾地雷与火蜥蜴矿渣爆爆，并通过语义兜底准确识别自定义硬掩体部署物");

			// 2) 拖出自动创建 Region、周边角色自动获掩护、掩体自身不吃 -2、拖动跟随平移、HP=0 自动移除与修复恢复、删除清理
			const grid19 = {
				size: 100,
				distance: 1,
				isGridless: false,
				getOffset: pt => ({ i: Math.floor(pt.y / 100), j: Math.floor(pt.x / 100) }),
				getCenterPoint: off => ({ x: off.j * 100 + 50, y: off.i * 100 + 50 }),
				getVertices: off => {
					const x0 = off.j * 100, y0 = off.i * 100;
					return [{ x: x0, y: y0 }, { x: x0 + 100, y: y0 }, { x: x0 + 100, y: y0 + 100 }, { x: x0, y: y0 + 100 }];
				},
				measurePath: ([p, q]) => ({ spaces: Math.max(Math.abs(Math.floor(p.x / 100) - Math.floor(q.x / 100)), Math.abs(Math.floor(p.y / 100) - Math.floor(q.y / 100))) }),
			};
			let regSeq = 1;
			const scene19 = {
				id: "sc19",
				grid: grid19,
				tokens: [],
				regions: [],
				async createEmbeddedDocuments(type, dataList) {
					if (type !== "Region") return [];
					const out = [];
					for (const d of dataList) {
						const flags = JSON.parse(JSON.stringify(d.flags ?? {}));
						const reg = {
							id: `reg19_${regSeq++}`,
							name: d.name,
							color: d.color,
							visibility: d.visibility,
							shapes: d.shapes,
							behaviors: d.behaviors ?? [],
							flags,
							getFlag: (sc, k) => flags[sc]?.[k],
							async update(u) {
								if (u.name !== undefined) this.name = u.name;
								if (u.color !== undefined) this.color = u.color;
								if (u.visibility !== undefined) this.visibility = u.visibility;
								if (u.shapes !== undefined) this.shapes = u.shapes;
								if (u.behaviors !== undefined) this.behaviors = u.behaviors;
								if (u["flags.lancer-cn"]) flags["lancer-cn"] = JSON.parse(JSON.stringify(u["flags.lancer-cn"]));
							},
						};
						scene19.regions.push(reg);
						out.push(reg);
					}
					return out;
				},
				async deleteEmbeddedDocuments(type, ids) {
					if (type !== "Region") return;
					scene19.regions = scene19.regions.filter(r => !ids.includes(r.id));
				},
			};

			const mkTokDoc19 = (id, actor, x, y, w = 1, h = 1) => {
				const flags = { "lancer-cn": {} };
				const doc = {
					id,
					name: actor.name,
					x,
					y,
					width: w,
					height: h,
					hidden: false,
					isOwner: true,
					parent: scene19,
					actor,
					actorId: actor.id,
					regions: new Set(),
					flags,
					getFlag: (sc, k) => flags[sc]?.[k],
					setFlag: async (sc, k, v) => { (flags[sc] ||= {})[k] = v; },
					unsetFlag: async (sc, k) => { if (flags[sc]) delete flags[sc][k]; },
				};
				actor.token = doc;
				return doc;
			};

			const mkMech19 = (id, name) => {
				const statuses = new Set();
				return {
					id,
					name,
					type: "mech",
					isOwner: true,
					statuses,
					system: { hp: { value: 12, max: 12 }, structure: { value: 4, max: 4 } },
					toggleStatusEffect: async (sid, { active }) => { active ? statuses.add(sid) : statuses.delete(sid); },
				};
			};

			const allyA = mkMech19("m_ally_a", "友军甲");
			const allyB = mkMech19("m_ally_b", "友军乙");
			const jerichoActor = mkDepActor("耶利哥展开掩体", "dep_耶利哥展开掩体");
			const tokAllyA = mkTokDoc19("tok_a", allyA, 200, 100); // 格子 (1, 2)
			const tokAllyB = mkTokDoc19("tok_b", allyB, 500, 100); // 格子 (1, 5)
			const tokJericho = mkTokDoc19("tok_jer", jerichoActor, 100, 100); // 格子 (1, 1)，与友军甲邻接！
			scene19.tokens.push(tokAllyA, tokAllyB, tokJericho);
			ctx.canvas = { scene: scene19, grid: grid19, tokens: { controlled: [], placeables: [] } };

			// 2a) 拖出耶利哥掩体：生成周围 8 格环状硬掩护区（不含自身 1,1），邻接友军甲自动获得 cover_hard，耶利哥自身不获得 cover_hard！
			await L.onCoverAuraCreateToken(tokJericho);
			const regJer = L.findBoundCoverRegions(scene19, "tok_jer")[0];
			ok(Boolean(regJer) && regJer.shapes.length === 8 && !regJer.getFlag("lancer-cn", "auraCellKeys").includes("1,1"), `耶利哥展开掩体拖出后生成 8 格环状硬掩护区且不含自身格 (1,1)`);
			ok(allyA.statuses.has("cover_hard") && !allyB.statuses.has("cover_hard") && !jerichoActor.statuses.has("cover_hard"), "邻接掩体的友军甲自动获得硬性掩护，远处友军乙无掩护，且耶利哥掩体自身不误吃 -2 硬性掩护");

			// 2b) 拖动耶利哥掩体从 (100,100) 移到 (400,100)（格子 1,4，邻接友军乙 1,5）：掩护区跟着平移，友军甲自动摘除硬掩护，友军乙自动获得硬掩护！
			tokJericho.x = 400; tokJericho.y = 100;
			await L.onCoverAuraTokenUpdate(tokJericho, { x: 400, y: 100 });
			ok(scene19.regions.length === 1 && regJer.getFlag("lancer-cn", "auraCellKeys").includes("1,5") && !regJer.getFlag("lancer-cn", "auraCellKeys").includes("1,2"), "拖动召唤物后绑定的同一个 Region 实时跟随平移至新位置");
			ok(!allyA.statuses.has("cover_hard") && allyB.statuses.has("cover_hard"), "召唤物移走后原邻接友军甲自动摘除硬掩护，新邻接友军乙自动挂上硬掩护");

			// 2c) 召唤物被打爆（HP 归零）：自动移除掩护区并摘除友军乙硬掩护；修复回血（HP -> 10）：自动重建掩护区并恢复友军乙硬掩护！
			jerichoActor.system.hp.value = 0;
			await L.onCoverAuraActorUpdate(jerichoActor, { system: { hp: { value: 0 } } });
			ok(L.findBoundCoverRegions(scene19, "tok_jer").length === 0 && !allyB.statuses.has("cover_hard"), "召唤物 HP 归零（摧毁）但棋子未删时，自动移除绑定的掩护区并摘除周边硬掩护");

			jerichoActor.system.hp.value = 10;
			await L.onCoverAuraActorUpdate(jerichoActor, { system: { hp: { value: 10 } } });
			ok(L.findBoundCoverRegions(scene19, "tok_jer").length === 1 && allyB.statuses.has("cover_hard"), "召唤物回血修复后自动恢复跟随掩护区");

			// 2d) 盾牌阵列无人机（自身受益）与便携式地堡（仅内部受益、建筑自身不挂状态）对比验证
			const shieldActor = mkDepActor("盾牌阵列无人机", "dep_盾牌阵列无人机", "", "Drone");
			const tokShield = mkTokDoc19("tok_shd", shieldActor, 0, 400, 2, 2);
			scene19.tokens.push(tokShield);
			await L.onCoverAuraCreateToken(tokShield);
			ok(shieldActor.statuses.has("cover_hard"), "盾牌阵列无人机明确写明自身也算作拥有硬性掩护，部署后自身自动获得 cover_hard");

			const bunkerActor = mkDepActor("便携式地堡", "dep_便携式地堡");
			const allyInside = mkMech19("m_inside", "地堡内机甲");
			const tokInside = mkTokDoc19("tok_in", allyInside, 500, 500, 1, 1);
			const tokBunker = mkTokDoc19("tok_bnk", bunkerActor, 400, 400, 4, 4);
			scene19.tokens.push(tokInside, tokBunker);
			await L.onCoverAuraCreateToken(tokBunker);
			ok(allyInside.statuses.has("cover_hard") && !bunkerActor.statuses.has("cover_hard"), "便携式地堡覆盖自身 4×4 占地格，内部机甲自动获硬性掩护，地堡自身不挂硬掩护状态");

			// 2e) 烟雾发生器一键扩圈（爆发 1 -> 爆发 2 -> 关闭）与机甲手动绑定 + 删除棋子自动清理
			const smokeActor = mkDepActor("烟雾发生器", "dep_烟雾发生器");
			const tokSmoke = mkTokDoc19("tok_smk", smokeActor, 800, 800, 1, 1);
			scene19.tokens.push(tokSmoke);
			await L.onCoverAuraCreateToken(tokSmoke);
			ok(L.findBoundCoverRegions(scene19, "tok_smk")[0]?.shapes.length === 9, "烟雾发生器初始生成爆发 1（自身+8邻接=9格）软性掩护区");
			await L.applyCoverAuraPreset(tokSmoke, "soft_b2");
			ok(L.findBoundCoverRegions(scene19, "tok_smk")[0]?.shapes.length === 25, "烟雾发生器一键切换预设为爆发 2（25格）软性掩护区");
			await L.applyCoverAuraPreset(tokSmoke, "off");
			ok(L.findBoundCoverRegions(scene19, "tok_smk").length === 0, "一键切换关闭后立即移除该指示物的掩护区，且后续不再误自动重建");

			// 为普通机甲手动绑定邻接硬掩护圈（如「守卫者」机甲），再删除棋子自动清理
			await L.applyCoverAuraPreset(tokAllyA, "hard_ring1");
			ok(L.findBoundCoverRegions(scene19, "tok_a").length === 1, "普通机甲也可通过快捷预设手动绑定跟随硬掩护圈");
			scene19.tokens = scene19.tokens.filter(t => t.id !== "tok_jer");
			await L.onCoverAuraDeleteToken(tokJericho);
			ok(L.findBoundCoverRegions(scene19, "tok_jer").length === 0 && !allyB.statuses.has("cover_hard"), "删除召唤物棋子后自动销毁其绑定的掩护区并更新受影响角色状态");

			// 3) Token HUD 盾牌按钮与部署物角色表「跟随掩护区域」卡片注入检查
			const hudAppended = [];
			const mockHudCol = { append: el => hudAppended.push(el) };
			const mockHudRoot = {
				ownerDocument: {
					createElement: () => ({ type: "", className: "", dataset: {}, title: "", innerHTML: "", addEventListener() {} }),
				},
				querySelector: sel => (sel === ".lancer-cn-hud-cover-aura" ? null : sel === ".col.left" ? mockHudCol : null),
			};
			L.onRenderTokenHUD({ object: { document: tokShield } }, mockHudRoot);
			ok(hudAppended.length === 1 && hudAppended[0].className.includes("lancer-cn-hud-cover-aura") && hudAppended[0].className.includes("active"), "右键 Token HUD 注入跟随掩护圈盾牌图标并高亮已启用状态");

			const depCardHtml = L.deployableCoverAuraCardHTML(smokeActor);
			ok(depCardHtml.includes("跟随掩护区域") && depCardHtml.includes('data-lancer-cn-cover-aura="preset:soft_b2"') && depCardHtml.includes('data-lancer-cn-cover-aura="preset:hard_ring1"'), "部署物角色表生成「跟随掩护区域」快捷预设控制卡片");

			ctx.ui = prevUi19;
			ctx.game.user.isGM = prevIsGM19;
			ctx.game.users = prevUsers19;
			ctx.canvas = prevCanvas19;
		}

		// ---- v1.19.1 锥形（扇形，Cone）范围模板几何外框与六角格零断层高亮回归测试
		{
			const L = ctx.LancerCN;
			const prevCanvasCone = ctx.canvas;
			const prevConfigCone = ctx.CONFIG;
			const prevFoundryCone = ctx.foundry;
			const prevLancerCone = ctx.game.lancer;

			const mkTestHexGrid = ({ columns = false, even = false, size = 100 } = {}) => {
				const SQRT3 = Math.sqrt(3);
				const sizeX = columns ? (2 / SQRT3) * size : size;
				const sizeY = columns ? size : (2 / SQRT3) * size;
				return {
					type: columns ? (even ? 5 : 4) : (even ? 3 : 2),
					isHexagonal: true,
					isSquare: false,
					isGridless: false,
					columns,
					even,
					size,
					sizeX,
					sizeY,
					distance: 1,
					getCenterPoint(off) {
						const { i, j } = off;
						if (!columns) {
							const shift = (((i & 1) !== 0) !== even) ? 0.5 : 0;
							return { x: (j + shift + 0.5) * sizeX, y: (0.75 * i + 0.5) * sizeY };
						}
						const shift = (((j & 1) !== 0) !== even) ? 0.5 : 0;
						return { x: (0.75 * j + 0.5) * sizeX, y: (i + shift + 0.5) * sizeY };
					},
					getTopLeftPoint(off) {
						const c = this.getCenterPoint(off);
						return { x: c.x - sizeX / 2, y: c.y - sizeY / 2 };
					},
					getOffset(pt) {
						const approxI = !columns ? Math.round((pt.y / sizeY - 0.5) / 0.75) : Math.round(pt.y / sizeY - 0.5);
						const approxJ = !columns ? Math.round(pt.x / sizeX - 0.5) : Math.round((pt.x / sizeX - 0.5) / 0.75);
						let best = { i: approxI, j: approxJ }, bestD = Infinity;
						for (let di = -2; di <= 2; di++) {
							for (let dj = -2; dj <= 2; dj++) {
								const cand = { i: approxI + di, j: approxJ + dj };
								const c = this.getCenterPoint(cand);
								const d = (c.x - pt.x) ** 2 + (c.y - pt.y) ** 2;
								if (d < bestD) { bestD = d; best = cand; }
							}
						}
						return best;
					},
				};
			};

			// 1) 四种六角网格（尖顶/平顶 × 奇偶偏移）全角度几何不变量校验：不含起点、第 1 格零断层、轴向对称扇面与斜向等边三角锥
			let allModesPass = true;
			for (const columns of [false, true]) {
				for (const even of [false, true]) {
					const g = mkTestHexGrid({ columns, even, size: 100 });
					const origOff = { i: 5, j: 5 };
					const O = g.getCenterPoint(origOff);
					for (let deg = 0; deg < 360; deg += 15) {
						const c3 = L.computeLancerHexConeOffsets(g, O, deg, 3);
						const hasOrig = c3.some(o => o.i === origOff.i && o.j === origOff.j);
						const adjCount = c3.filter(o => {
							const p = g.getCenterPoint(o);
							return Math.hypot(p.x - O.x, p.y - O.y) <= 105;
						}).length;
						if (hasOrig || adjCount !== 1 || (c3.length !== 6 && c3.length !== 7)) {
							allModesPass = false;
							break;
						}
					}
				}
			}
			ok(allModesPass, "全部 4 种六角格朝向下，锥形 3 在 0°~345° 均绝不含发射起点格、第 1 格恒为紧贴起点的 1 格（无空洞断层）、总格数恒为 6 或 7 格");

			const pointyGrid = mkTestHexGrid({ columns: false, even: false, size: 100 });
			const pointyOrig = pointyGrid.getCenterPoint({ i: 4, j: 4 });
			const c3At0 = L.computeLancerHexConeOffsets(pointyGrid, pointyOrig, 0, 3);
			const c3At65 = L.computeLancerHexConeOffsets(pointyGrid, pointyOrig, 65, 3);
			const c3At90 = L.computeLancerHexConeOffsets(pointyGrid, pointyOrig, 90, 3);
			ok(c3At0.length === 7 && c3At65.length === 7, `尖顶六角格 0° 与 65° 的锥形 3 均为 1+3+3=7 格对称扇面（修复第 2 格缩成单格细颈，实际 ${c3At0.length} / ${c3At65.length}）`);
			const d1At90 = c3At90.filter(o => {
				const p = pointyGrid.getCenterPoint(o);
				return Math.hypot(p.x - pointyOrig.x, p.y - pointyOrig.y) <= 105;
			});
			ok(c3At90.length === 6 && d1At90.length === 1, `尖顶六角格 90° 的锥形 3 为 1+2+3=6 格标准等边六角锥，且第 1 格存在 1 个邻接格（消除原截图 90° 空洞断层）`);

			const flatGrid = mkTestHexGrid({ columns: true, even: false, size: 100 });
			const flatOrig = flatGrid.getCenterPoint({ i: 4, j: 4 });
			const flatAt90 = L.computeLancerHexConeOffsets(flatGrid, flatOrig, 90, 5);
			const flatAt0 = L.computeLancerHexConeOffsets(flatGrid, flatOrig, 0, 5);
			ok(flatAt90.length === 17 && flatAt0.length === 15, `平顶六角格锥形 5 在 90°（邻接轴）为 17 格对称扇面、在 0°（顶点方向）为 15 格等边三角锥`);

			// 2) MeasuredTemplate._computeShape 圆弧扇形外框、_getGridHighlightPositions 与 WeaponRangeTemplate.fromRange 角度修正
			class MockBaseMeasuredTemplate {
				constructor(document) {
					this.document = document;
					this.ray = { distance: (Number(document.distance) || 0) * 100 };
				}
				_computeShape() {
					// 模拟 Foundry 原生返回歪斜四边形风筝（仅 4 个顶点 = 10 个坐标）
					return { points: [0, 0, 260, -150, 346, 0, 260, 150, 0, 0], kind: "minkowski_kite" };
				}
				_getGridHighlightPositions() {
					// 模拟方格原生包含起点格 (100, 100) 与前方 3 格
					return [{ x: 100, y: 100 }, { x: 200, y: 100 }, { x: 300, y: 100 }, { x: 300, y: 200 }];
				}
			}
			class MockWeaponRangeTemplate extends MockBaseMeasuredTemplate {
				static fromRange(range) {
					const isSq = Boolean(ctx.canvas?.grid?.isSquare);
					const doc = {
						t: range.type === "Cone" ? "cone" : "circle",
						distance: Number(range.val),
						direction: 0,
						angle: isSq ? 51 : 59,
						x: 0,
						y: 0,
						flags: { lancer: { range } },
						getFlag(sc, k) { return this.flags?.[sc]?.[k]; },
						updateSource(patch) { Object.assign(this, patch); },
					};
					return new this(doc);
				}
			}

			let targetedResultIds = [];
			let origTargetsCalledWith = null;
			ctx.CONFIG = { ...(prevConfigCone || {}), MeasuredTemplate: { objectClass: MockBaseMeasuredTemplate, defaults: { angle: 53.13 } } };
			ctx.foundry = { ...(prevFoundryCone || {}), canvas: { ...(prevFoundryCone?.canvas || {}), placeables: { MeasuredTemplate: MockBaseMeasuredTemplate } } };
			ctx.canvas = {
				ready: true,
				grid: pointyGrid,
				dimensions: { size: 100, distance: 1, distancePixels: 100 },
				scene: {
					dimensions: { distance: 1 },
					templates: new Map(),
					getEmbeddedDocument(_type, id) { return this.templates.get(id); },
				},
				templates: { get(id) { return ctx.canvas.scene.templates.get(id)?.object; } },
				tokens: {
					placeables: [],
					setTargets: ids => { targetedResultIds = Array.from(ids); },
				},
			};
			ctx.game.lancer = {
				...(prevLancerCone || {}),
				canvas: { WeaponRangeTemplate: MockWeaponRangeTemplate },
				targetsFromTemplate: id => { origTargetsCalledWith = id; },
			};
			L.patchWeaponRangeTemplate();

			const wrtHex = ctx.game.lancer.canvas.WeaponRangeTemplate.fromRange({ type: "Cone", val: "3" });
			ok(wrtHex.document.angle === 60 && ctx.CONFIG.MeasuredTemplate.defaults.angle === 60, `六角格下 WeaponRangeTemplate 与默认锥角自动修正为 60°（替代上游 59° / 53.13°）`);
			wrtHex.document.updateSource({ x: pointyOrig.x, y: pointyOrig.y, direction: 65 });
			const smoothPoly = wrtHex._computeShape();
			const arcSteps = smoothPoly.points.length / 2 - 3;
			const midIdx = 2 + (arcSteps / 2) * 2;
			const midX = smoothPoly.points[midIdx], midY = smoothPoly.points[midIdx + 1];
			const expX = 300 * Math.cos((65 * Math.PI) / 180), expY = 300 * Math.sin((65 * Math.PI) / 180);
			ok(
				smoothPoly.kind !== "minkowski_kite" &&
				smoothPoly.points.length >= 68 &&
				smoothPoly.points[0] === 0 && smoothPoly.points[1] === 0 &&
				Math.hypot(midX - expX, midY - expY) < 0.01 &&
				smoothPoly.contains(expX * 0.9, expY * 0.9) &&
				!smoothPoly.contains(-50, 0),
				"锥形 _computeShape 输出平滑圆弧扇形多边形（替代歪斜四边形风筝），且圆弧正中顶点精确对齐距离手柄点"
			);

			const circleTmpl = new MockBaseMeasuredTemplate({ t: "circle", distance: 2 });
			ok(circleTmpl._computeShape().kind === "minkowski_kite", "非锥形模板（circle/ray）保持原生 _computeShape 不受影响");

			const hlHex90Doc = {
				id: "tmpl_c90",
				t: "cone",
				x: pointyOrig.x,
				y: pointyOrig.y,
				direction: 90,
				distance: 3,
				angle: 60,
				flags: { lancer: { range: { type: "Cone", val: 3 }, ignore: { tokens: ["tok_caster"], dispositions: [] } } },
				getFlag(sc, k) { return this.flags?.[sc]?.[k]; },
			};
			const hlHex90Obj = new MockBaseMeasuredTemplate(hlHex90Doc);
			hlHex90Doc.object = hlHex90Obj;
			const hlPts90 = hlHex90Obj._getGridHighlightPositions();
			const hlOffs90 = hlPts90.map(pt => pointyGrid.getOffset({ x: pt.x + pointyGrid.sizeX / 2, y: pt.y + pointyGrid.sizeY / 2 }));
			ok(hlOffs90.length === 6 && !hlOffs90.some(o => o.i === 4 && o.j === 4), "已放置的原生 MeasuredTemplate 实例在尖顶 90° 同样输出 6 个无断层六角格左顶点且排除起点格");

			// 3) targetsFromTemplate 自动索敌：精确锁定高亮六角格上的全部可见敌军（含外包围盒外的边角格），忽略起点与发射者
			const nearEnemyCenter = pointyGrid.getCenterPoint(hlOffs90[0]);
			const farCornerCenter = pointyGrid.getCenterPoint(hlOffs90[hlOffs90.length - 1]);
			const outsideCenter = pointyGrid.getCenterPoint({ i: 0, j: 0 });
			ctx.canvas.scene.templates.set("tmpl_c90", hlHex90Doc);
			ctx.canvas.tokens.placeables = [
				{ id: "tok_caster", isVisible: true, center: pointyOrig, document: { disposition: 1 } },
				{ id: "tok_orig_ally", isVisible: true, center: pointyOrig, document: { disposition: 1 } },
				{ id: "tok_d1_enemy", isVisible: true, center: nearEnemyCenter, document: { disposition: -1 } },
				{ id: "tok_d3_corner", isVisible: true, center: farCornerCenter, document: { disposition: -1 } },
				{ id: "tok_hidden", isVisible: false, center: nearEnemyCenter, document: { disposition: -1, hidden: true } },
				{ id: "tok_outside", isVisible: true, center: outsideCenter, document: { disposition: -1 } },
			];
			ctx.game.lancer.targetsFromTemplate("tmpl_c90");
			ok(
				targetedResultIds.join(",") === "tok_d1_enemy,tok_d3_corner",
				`锥形 targetsFromTemplate 精准锁定第 1 格与远端边角格敌军，不误锁起点格友军、发射者或不可见单位（实际 ${targetedResultIds.join(",")}）`
			);

			// 非锥形模板继续走原生 targetsFromTemplate
			const circleDoc = { id: "tmpl_cir", t: "circle", object: circleTmpl };
			ctx.canvas.scene.templates.set("tmpl_cir", circleDoc);
			ctx.game.lancer.targetsFromTemplate("tmpl_cir");
			ok(origTargetsCalledWith === "tmpl_cir", "非锥形模板调用 targetsFromTemplate 时正常透传给原生实现");

			// 4) 方格（Square Grid）兼容：角度为 53.13°，且自动剔除发射起点方格 (1, 1)
			const sqGrid = {
				type: 1,
				isHexagonal: false,
				isSquare: true,
				isGridless: false,
				size: 100,
				sizeX: 100,
				sizeY: 100,
				distance: 1,
				getOffset: pt => ({ i: Math.floor(pt.y / 100), j: Math.floor(pt.x / 100) }),
			};
			ctx.canvas.grid = sqGrid;
			const wrtSq = ctx.game.lancer.canvas.WeaponRangeTemplate.fromRange({ type: "Cone", val: 3 });
			wrtSq.document.updateSource({ x: 150, y: 150, direction: 0 });
			const sqHl = wrtSq._getGridHighlightPositions();
			ok(
				Math.abs(wrtSq.document.angle - 53.13) < 0.01 &&
				sqHl.length === 3 &&
				!sqHl.some(p => p.x === 100 && p.y === 100),
				"方格地图下锥形角度设为 53.13°，且 _getGridHighlightPositions 自动排除发射者所在起点方格"
			);

			ctx.game.lancer = prevLancerCone;
			ctx.foundry = prevFoundryCone;
			ctx.CONFIG = prevConfigCone;
			ctx.canvas = prevCanvasCone;
		}

		// ---- v1.19.2 目标选择面板一键投掷/掷骰确认与 AccDiffHudTarget(targetUuid) 解析回归测试
		{
			const L = ctx.LancerCN;
			const prevDoc192 = ctx.document;
			const prevCanvas192 = ctx.canvas;
			const prevFromUuidSync192 = ctx.fromUuidSync;
			const prevTargets192 = ctx.game.user.targets;

			const knifeItem = {
				id: "w_knife",
				name: "战术匕首",
				type: "mech_weapon",
				is_mech_weapon: () => true,
				system: {
					lid: "mw_tactical_knife",
					size: "Auxiliary",
					active_profile: {
						type: "Melee",
						range: [{ type: "Threat", val: 1 }],
						tags: [{ lid: "tg_thrown", val: "3", is_thrown: true }],
						all_tags: [{ lid: "tg_thrown", val: "5", is_thrown: true }],
					},
				},
				currentProfile() { return this.system.active_profile; },
			};
			const hunterPilot = {
				type: "pilot",
				items: [{ type: "talent", system: { lid: "t_hunter", curr_rank: 2 } }],
			};
			const knifeMech = {
				id: "m_knife",
				uuid: "Actor.m_knife",
				name: "猎人机甲",
				type: "mech",
				is_mech: () => true,
				isOwner: true,
				statuses: new Set(),
				items: [knifeItem],
				getFlag: () => undefined,
				system: {
					pilot: { value: hunterPilot },
					loadout: { frame: { value: { system: { lid: "mf_standard_pattern_i_everest" } } } },
				},
			};
			knifeItem.actor = knifeMech;

			const selfTok = { id: "tok_self", center: { x: 50, y: 50 }, actor: knifeMech, visible: true, document: { uuid: "Scene.s1.Token.tok_self", name: "猎人机甲", disposition: 1 } };
			const scoutActor = {
				id: "a_scout",
				uuid: "Actor.a_scout",
				name: "斥侯",
				type: "npc",
				statuses: new Set(["slow"]),
				getFlag: () => undefined,
				system: { statuses: { slow: true } },
			};
			const scoutTok = { id: "tok_scout", center: { x: 550, y: 50 }, actor: scoutActor, visible: true, document: { id: "tok_scout", uuid: "Scene.s1.Token.tok_scout", name: "斥侯", disposition: -1, object: null } };
			scoutTok.document.object = scoutTok;

			ctx.canvas = {
				grid: {
					size: 100,
					distance: 1,
					isGridless: false,
					getOffset: pt => ({ i: Math.floor(pt.y / 100), j: Math.floor(pt.x / 100) }),
					getCenterPoint: off => ({ x: off.j * 100 + 50, y: off.i * 100 + 50 }),
					measurePath: ([a, b]) => ({ spaces: Math.round(Math.hypot(b.x - a.x, b.y - a.y) / 100) }),
				},
				tokens: {
					controlled: [selfTok],
					placeables: [selfTok, scoutTok],
					get: id => (id === "tok_scout" ? scoutTok : id === "tok_self" ? selfTok : null),
				},
			};
			ctx.fromUuidSync = u => (u === "Scene.s1.Token.tok_scout" ? scoutTok.document : prevFromUuidSync192?.(u));

			// 1) 当 AccDiffHudTarget 仅有 targetUuid（无 target 属性，与真实 Foundry LANCER v3.1.3 一致）且 game.user.targets 为空时，syncWeaponThrownMode 仍能准确测出 5 格 > 威胁 1 并开启投掷
			ctx.game.user.targets = new Set();
			const flowState = {
				actor: knifeMech,
				item: knifeItem,
				data: {
					attack_type: "Melee",
					acc_diff: {
						weapon: { melee: true, thrown: false, seeking: false },
						base: { accuracy: 0, difficulty: 0 },
						targets: [{ targetUuid: "Scene.s1.Token.tok_scout", accuracy: 0, difficulty: 0, cover: 1 }],
					},
				},
			};
			L.syncWeaponThrownMode(flowState);
			ok(flowState.data.acc_diff.weapon.thrown === true, "AccDiffHudTarget 仅含 targetUuid 时，syncWeaponThrownMode 仍准确解析 5 格距离并自动勾选 thrown=true");

			// 2) 目标面板针对 5 格目标渲染「投掷攻击」模式提示栏、「投掷射程内」标签与「🗡️ 投掷攻击」确认按钮，并支持手动切换与一键提交右侧 HUD
			const mockSession = {
				flow: { constructor: { name: "WeaponAttackFlow" }, state: flowState },
				kind: "WeaponAttackFlow",
				actor: knifeMech,
				token: selfTok,
				reach: 5,
				rangeLabel: "威胁 1 / 投掷 5",
				aoe: [],
				collapsed: false,
				title: "攻击：战术匕首",
				lastIds: [],
			};
			const tpRows = [
				{ token: scoutTok, id: "tok_scout", name: "斥侯", img: "", side: "enemy", distance: 5, inRange: true, targeted: true, last: false },
			];
			const tpThrownHtml = L.targetPanelHTML(mockSession, tpRows);
			ok(
				tpThrownHtml.includes("投掷攻击") &&
				tpThrownHtml.includes("5 格 · 投掷射程内") &&
				tpThrownHtml.includes('data-act="toggle-thrown"') &&
				tpThrownHtml.includes('data-act="submit-hud"') &&
				tpThrownHtml.includes("🗡️ 投掷攻击"),
				"目标面板在选中 5 格目标时清晰显示「投掷攻击」状态栏、「5 格 · 投掷射程内」标识与底部「🗡️ 投掷攻击」一键开火按钮"
			);

			const prevPickerSetting = log.settingValues["lancer-cn.targetPicker"];
			log.settingValues["lancer-cn.targetPicker"] = true;
			ctx.game.user.targets = new Set([scoutTok]);
			class WeaponAttackFlow {
				constructor() { this.state = flowState; }
			}
			const wfInst = new WeaponAttackFlow();
			L.openTargetPicker(wfInst);
			const toggledVal = L.toggleTargetPanelThrownMode();
			ok(toggledVal === false && flowState.data.acc_diff.weapon.thrown === false, "点击「切为近战」可手动切换为近战模式并同步改写右侧面板 weapon.thrown=false");
			const toggledBack = L.toggleTargetPanelThrownMode();
			ok(toggledBack === true && flowState.data.acc_diff.weapon.thrown === true, "再次点击「切为投掷」恢复投掷模式并同步 weapon.thrown=true");
			let hudSubmitClicked = 0;
			const fakeSubmitBtn = { click() { hudSubmitClicked += 1; } };
			const fakeForm = { querySelector: sel => (sel.includes("submit") ? fakeSubmitBtn : null) };
			ctx.document = {
				getElementById: () => null,
				querySelector: sel => (sel === "#accdiff-hud" ? fakeForm : null),
			};
			ok(L.submitActiveHud() === true && hudSubmitClicked === 1, "点击目标面板「🗡️ 投掷攻击」按钮直接触发右侧 #accdiff-hud 的掷骰提交");
			ctx.document = prevDoc192;
			L.closeTargetPicker(wfInst, false);
			log.settingValues["lancer-cn.targetPicker"] = prevPickerSetting;

			ctx.game.user.targets = prevTargets192;
			ctx.fromUuidSync = prevFromUuidSync192;
			ctx.canvas = prevCanvas192;
			ctx.document = prevDoc192;
		}

		// ---- v1.19.3 崩溃检定（Cascade Check）死按钮消除、天赋 NHP 支持与失效 Token UUID 兜底回归测试
		{
			const L = ctx.LancerCN;
			const prevUi193 = ctx.ui;
			const prevActors193 = ctx.game.actors;
			const prevFromUuidSync193 = ctx.fromUuidSync;
			const prevLancer193 = ctx.game.lancer;

			const infoLogs193 = [];
			ctx.ui = {
				notifications: {
					info: m => { infoLogs193.push(String(m)); },
					warn: m => { infoLogs193.push(String(m)); },
					error: m => { infoLogs193.push(String(m)); },
				},
			};

			const mkCascMech = (id, name, { items = [], pilotItems = [], type = "mech" } = {}) => {
				const flags = { "lancer-cn": {} };
				const statuses = new Set();
				const itemArr = [...items];
				itemArr.get = iid => itemArr.find(x => x.id === iid);
				return {
					id,
					uuid: `Actor.${id}`,
					name,
					type,
					isOwner: true,
					is_mech: () => type === "mech",
					is_npc: () => type === "npc",
					statuses,
					items: itemArr,
					getFlag: (sc, k) => flags[sc]?.[k],
					setFlag: async (sc, k, v) => { (flags[sc] ||= {})[k] = v; },
					unsetFlag: async (sc, k) => { if (flags[sc]) delete flags[sc][k]; },
					toggleStatusEffect: async (sid, { active }) => { active ? statuses.add(sid) : statuses.delete(sid); },
					update: async () => {},
					system: {
						heat: { value: 2, max: 6 },
						pilot: { value: { type: "pilot", items: pilotItems } },
					},
				};
			};

			// 1) COMP/CON、科技狂热者 III、已损毁 NHP 与 NPC：均判定为不可崩溃并给出对应中文原因，点击旧卡片按钮弹出明确提示而不静默失效
			const compconMech = mkCascMech("m_cc", "助理号", {
				items: [{ id: "i_cc", name: "COMP/CON 级助理单元", type: "mech_system", isAI: () => true, system: { lid: "ms_comp_con_class_assistant_unit", tags: [{ lid: "tg_ai" }] } }],
			});
			const tech3Mech = mkCascMech("m_t3", "启蒙号", {
				items: [{ id: "i_osiris", name: "欧西里斯级 NHP", type: "mech_system", isAI: () => true, system: { lid: "ms_osiris_class_nhp", tags: [{ lid: "tg_ai" }] } }],
				pilotItems: [{ type: "talent", system: { lid: "t_technophile", curr_rank: 3 } }],
			});
			const destroyedNhpMech = mkCascMech("m_dest", "战损号", {
				items: [{ id: "i_nhp_d", name: "塞赫美特级 NHP", type: "mech_system", isAI: () => true, system: { lid: "ms_sekhmet_class_nhp", destroyed: true, tags: [{ lid: "tg_ai" }] } }],
			});
			const aiNpc = mkCascMech("n_ai", "AI敌兵", {
				type: "npc",
				items: [{ id: "i_npc_ai", name: "战术心智", type: "mech_system", isAI: () => true, system: { lid: "npcf_ai", tags: [{ lid: "tg_ai" }] } }],
			});

			ok(!L.collectCascadeableSources(compconMech).eligible && L.collectCascadeableSources(compconMech).blockedReason.includes("免疫层流"), "仅携带 COMP/CON 助理单元时判定无需层流检定");
			ok(!L.collectCascadeableSources(tech3Mech).eligible && L.collectCascadeableSources(tech3Mech).blockedReason.includes("科技狂热者 III"), "具备科技狂热者 III 时判定全部 NHP 免疫崩溃");
			ok(!L.collectCascadeableSources(destroyedNhpMech).eligible && L.collectCascadeableSources(destroyedNhpMech).blockedReason.includes("已损毁"), "NHP 已在系统创伤中损毁时明确提示已损毁原因");
			ok(!L.collectCascadeableSources(aiNpc).eligible, "NPC 角色不生成崩溃检定按钮");

			ctx.fromUuidSync = u => (u === compconMech.uuid ? compconMech : null);
			infoLogs193.length = 0;
			const ccRes = await L.executeCascadeCheck(compconMech.uuid);
			ok(ccRes === false && infoLogs193.some(m => m.includes("COMP/CON")), "点击旧结构卡上仅含 COMP/CON 机甲的崩溃检定按钮时，立即弹出中文原因提示而不再静默无反应");

			// 2) 驾驶员天赋自带 NHP（偶像破坏者 II「不稳定 NHP」、科技狂热者 II「学生级 NHP」）自动插入按钮并可正常掷骰与关机稳定
			const iconoMech = mkCascMech("m_icono", "狂信机甲", {
				pilotItems: [
					{ type: "talent", system: { lid: "t_iconoclast", curr_rank: 2 } },
					{ type: "talent", system: { lid: "t_technophile", curr_rank: 2 } },
				],
			});
			const iconoSrc = L.collectCascadeableSources(iconoMech);
			ok(iconoSrc.eligible === true && iconoSrc.talentNhps.length === 2, "科技狂热者 II「学生级 NHP」与偶像破坏者 II「不稳定 NHP」均识别为可崩溃 NHP");

			const cascSteps = new Map([
				["structureInsertCascadeRollButton", async () => true],
				["initCascadeData", async () => false],
				["cascadeRoll", async st => { st.data.result = { roll: { total: 1 } }; return true; }],
				["cascadeUpdateItems", async () => true],
			]);
			ctx.game.lancer = { ...(prevLancer193 || {}), flowSteps: cascSteps, flows: new Map() };
			L.patchLancerFlows();

			const structBtnStateCompcon = { actor: compconMech, data: { embedButtons: [] } };
			await cascSteps.get("structureInsertCascadeRollButton")(structBtnStateCompcon, {});
			ok(structBtnStateCompcon.data.embedButtons.length === 0, "仅携带免崩溃 AI 的机甲在结构/过热卡上不再误插无效崩溃检定按钮");

			const structBtnStateIcono = { actor: iconoMech, data: { embedButtons: [] } };
			await cascSteps.get("structureInsertCascadeRollButton")(structBtnStateIcono, {});
			ok(structBtnStateIcono.data.embedButtons.some(b => b.includes('data-flow-type="cascade"')), "仅携带天赋自带 NHP（不稳定/学生级 NHP）的机甲在结构/过热卡上自动补齐崩溃检定按钮");

			const initIconoSt = { actor: iconoMech, data: { ai_systems: [] } };
			const initIconoOk = await cascSteps.get("initCascadeData")(initIconoSt, {});
			await cascSteps.get("cascadeRoll")(initIconoSt, {});
			await cascSteps.get("cascadeUpdateItems")(initIconoSt, {});
			ok(initIconoOk === true && initIconoSt.data.desc.includes("不稳定 NHP") && !L.collectCascadeableSources(iconoMech).eligible, "天赋 NHP 崩溃检定掷出 1 后写入崩溃状态并阻止重复检定");

			await L.beginBasicAction(iconoMech, "shutDown");
			ok(L.collectCascadeableSources(iconoMech).eligible === true, "执行「关机」动作后自动稳定崩溃中的天赋 NHP");

			// 3) 旧卡片携带已移除 Token 的失效 UUID（Scene.s_old.Token.t_gone.Actor.m_real）时，自动回退解析至 game.actors 中的基础机甲并正常触发 CascadeFlow
			const realNhpMech = mkCascMech("m_real", "重部署机甲", {
				items: [{ id: "i_os", name: "欧西里斯级 NHP", type: "mech_system", isAI: () => true, system: { lid: "ms_osiris_class_nhp", tags: [{ lid: "tg_ai" }] } }],
			});
			ctx.fromUuidSync = () => null; // 模拟旧 Token 已从场景删除，fromUuidSync 返回 null
			ctx.game.actors = { get: id => (id === "m_real" ? realNhpMech : null), [Symbol.iterator]: function* () { yield realNhpMech; } };
			let cascadeFlowActorPassed = null;
			class MockCascadeFlow {
				constructor(actorArg) { cascadeFlowActorPassed = actorArg; }
				async begin() { return true; }
			}
			ctx.game.lancer.flows = new Map([["CascadeFlow", MockCascadeFlow]]);
			let clickStopped = false;
			const mockCascadeBtn = {
				dataset: { flowType: "cascade", actorId: "Scene.s_old.Token.t_gone.Actor.m_real" },
				closest(sel) { return sel.includes("data-flow-type") ? this : null; },
			};
			L.onCascadeButtonClick({
				target: mockCascadeBtn,
				preventDefault() {},
				stopPropagation() {},
				stopImmediatePropagation() { clickStopped = true; },
			});
			await new Promise(r => setTimeout(r, 10));
			ok(clickStopped === true && cascadeFlowActorPassed === realNhpMech, "当卡片上的旧 Token UUID 已失效时，点击崩溃检定按钮仍自动回退解析至基础机甲角色并启动 CascadeFlow");

			ctx.game.lancer = prevLancer193;
			ctx.fromUuidSync = prevFromUuidSync193;
			ctx.game.actors = prevActors193;
			ctx.ui = prevUi193;
		}

		// ---- v1.20.0 核心规则书勘误与苏丹专业牌照同步回归测试
		{
			const L = ctx.LancerCN;
			const prevUi120 = ctx.ui;
			const prevLancer120 = ctx.game.lancer;
			const prevCombat120 = ctx.game.combat;
			const prevCanvas120 = ctx.canvas;
			const prevUser120 = ctx.game.user;
			const prevFromUuidSync120 = ctx.fromUuidSync;
			const prevChatMsg120 = ctx.ChatMessage;

			const warnLogs120 = [];
			ctx.ui = {
				notifications: {
					info: m => { warnLogs120.push(String(m)); },
					warn: m => { warnLogs120.push(String(m)); },
					error: m => { warnLogs120.push(String(m)); },
				},
			};

			const docMap120 = {};
			ctx.fromUuidSync = u => docMap120[u] ?? prevFromUuidSync120?.(u) ?? null;

			const mkPilot120 = (id, talents = [], coreBonuses = []) => ({
				id,
				uuid: `Actor.${id}`,
				type: "pilot",
				isOwner: true,
				items: [
					...talents.map(([lid, rank]) => ({ type: "talent", system: { lid, curr_rank: rank } })),
					...coreBonuses.map(lid => ({ type: "core_bonus", system: { lid } })),
				],
			});

			const mkMech120 = (id, name, { frameLid = "mf_standard_pattern_i_everest", pilot = null, items = [], hp = 12, hpMax = 12, struct = 4, structMax = 4, armor = 0, heat = 0, heatMax = 6, sensors = 10, statuses = [] } = {}) => {
				const flags = { "lancer-cn": {} };
				const stSet = new Set(statuses);
				const itemArr = [...items];
				itemArr.get = iid => itemArr.find(x => x.id === iid);
				const m = {
					id,
					uuid: `Actor.${id}`,
					name,
					type: "mech",
					isOwner: true,
					is_mech: () => true,
					is_npc: () => false,
					is_deployable: () => false,
					hasHeatcap: () => heatMax > 0,
					statuses: stSet,
					items: itemArr,
					getFlag: (sc, k) => flags[sc]?.[k],
					setFlag: async (sc, k, v) => { (flags[sc] ||= {})[k] = v; },
					unsetFlag: async (sc, k) => { if (flags[sc]) delete flags[sc][k]; },
					toggleStatusEffect: async (sid, { active }) => { active ? stSet.add(sid) : stSet.delete(sid); },
					update: async patch => {
						if (patch["system.heat.value"] !== undefined) m.system.heat.value = patch["system.heat.value"];
					},
					system: {
						armor,
						sensor_range: sensors,
						hp: { value: hp, max: hpMax },
						overshield: { value: 0 },
						structure: { value: struct, max: structMax },
						stress: { value: 4, max: 4 },
						heat: { value: heat, max: heatMax },
						burn: 0,
						statuses: {},
						action_tracker: { reaction: true },
						pilot: { value: pilot },
						loadout: { frame: { value: { system: { lid: frameLid } } } },
					},
				};
				for (const it of itemArr) {
					it.actor = m;
					it.parent = m;
					if (it.uuid) docMap120[it.uuid] = it;
				}
				docMap120[m.uuid] = m;
				return m;
			};

			const mkWpn120 = (id, name, lid, size, wType, { range = [{ type: "Range", val: 10 }], damage = [{ type: "Kinetic", val: "1d6" }], tags = [], profiles = null, selectedIdx = 0 } = {}) => {
				const profList = profiles ?? [{
					name,
					type: wType,
					range,
					damage,
					tags: tags.map(t => ({ ...t })),
					all_tags: tags.map(t => ({ ...t })),
				}];
				return {
					id,
					uuid: `Item.${id}`,
					name,
					type: "mech_weapon",
					is_mech_weapon: () => true,
					currentProfile: function () { return this.system.profiles[this.system.selected_profile_index] ?? this.system.active_profile; },
					getTags: function () { return this.currentProfile()?.all_tags ?? []; },
					getFlag: () => undefined,
					system: {
						lid,
						size,
						tags: tags.map(t => ({ ...t })),
						all_tags: tags.map(t => ({ ...t })),
						selected_profile_index: selectedIdx,
						active_profile: profList[selectedIdx] ?? profList[0],
						profiles: profList,
					},
				};
			};

			const createdCards120 = [];
			ctx.ChatMessage = {
				...(prevChatMsg120 || {}),
				getSpeaker: o => ({ actor: o?.actor?.name }),
				create: async data => {
					const f = JSON.parse(JSON.stringify(data.flags ?? {}));
					const msg = {
						id: `c120_${createdCards120.length}`,
						isAuthor: true,
						content: data.content ?? "",
						flags: f,
						getFlag: (sc, k) => f?.[sc]?.[k],
						setFlag: async (sc, k, v) => { (f[sc] ||= {})[k] = v; },
						updateSource: patch => {
							for (const [pk, pv] of Object.entries(patch ?? {})) {
								const segs = pk.split(".");
								let cur = msg;
								for (let si = 0; si < segs.length - 1; si++) cur = (cur[segs[si]] ||= {});
								cur[segs[segs.length - 1]] = pv;
							}
						},
					};
					L.onPreCreateBasicCard(msg);
					createdCards120.push(msg);
					await L.onCreateChatMessage(msg, {}, ctx.game.user?.id);
					return msg;
				},
			};

			const steps120 = new Map([
				["initActivationData", async st => { st.data ||= {}; return true; }],
				["initAttackData", async st => {
					st.data = {
						...(st.data || {}),
						attack_type: st.item?.currentProfile?.()?.type === "Melee" ? "Melee" : "Ranged",
						acc_diff: {
							base: { accuracy: 0, difficulty: 0 },
							weapon: { seeking: false, engaged: false, inaccurate: false, arcing: false },
							targets: st.targets ?? [],
						},
					};
					return true;
				}],
				["initTechAttackData", async st => {
					st.data = {
						...(st.data || {}),
						attack_type: "Tech",
						acc_diff: {
							base: { accuracy: 0, difficulty: 0 },
							targets: st.targets ?? [],
						},
					};
					return true;
				}],
				["initStatRollData", async st => {
					st.data ||= { path: st.path ?? "system.hull", acc_diff: { base: { accuracy: 0, difficulty: 0 } } };
					return true;
				}],
				["printStatRollCard", async () => true],
				["rollAttacks", async () => true],
				["printAttackCard", async st => {
					const targets = (st.cardTargets ?? []).map(t => ({ id: t.uuid, uuid: t.uuid, hit: Boolean(t.hit), crit: Boolean(t.crit) }));
					st._card = await ctx.ChatMessage.create({
						content: `<div class="lancer-attack"></div>`,
						flags: {
							lancer: {
								attackData: {
									attackerUuid: st.actor?.uuid,
									attackerItemUuid: st.item?.uuid ?? null,
									targets,
								},
							},
							...(st.extraCardFlags ? { "lancer-cn": st.extraCardFlags } : {}),
						},
					});
					return true;
				}],
				["printTechAttackCard", async st => {
					const targets = (st.cardTargets ?? []).map(t => ({ id: t.uuid, uuid: t.uuid, hit: Boolean(t.hit), crit: Boolean(t.crit) }));
					st._card = await ctx.ChatMessage.create({
						content: `<div class="lancer-tech-attack"></div>`,
						flags: {
							lancer: {
								attackData: {
									attackerUuid: st.actor?.uuid,
									attackerItemUuid: st.item?.uuid ?? null,
									invade: Boolean(st.data?.invade),
									targets,
								},
							},
						},
					});
					return true;
				}],
				["printDamageCard", async st => {
					if (typeof st.onPrint === "function") await st.onPrint();
					return true;
				}],
			]);
			ctx.game.lancer = { ...(prevLancer120 || {}), flowSteps: steps120, flows: new Map() };
			L.patchLancerFlows();

			// 1) 伏卧起身文案：明确标注不算作移动、不触发守望
			const standUpPlain = L.BASIC_ACTIONS.standUp.effect.replace(/<[^>]+>/g, "");
			ok(
				standUpPlain.includes("不算作移动") && standUpPlain.includes("不会触发守望"),
				"基础动作「起身」明确说明不算作移动且不触发守望"
			);

			// 2) 受扰（Jammed）与黑客 II（骇./杀、抑制维生系统、干扰驾驶舱）限制与解除
			ctx.game.user = { ...(prevUser120 || {}), id: "u120", isGM: false, targets: new Set() };
			const jammedMech = mkMech120("m_jam", "受扰机甲", { statuses: ["jammed"] });
			const allyJammed = mkMech120("m_jam_ally", "受扰友军", { statuses: ["jammed"] });
			const normalMech = mkMech120("m_norm", "支援机甲");
			ok(Boolean(L.techActionBlockReason(jammedMech)), "处于受扰（Jammed）状态的机甲被 techActionBlockReason 拦截科技动作");

			const jamTechAct = { actor: jammedMech, item: { name: "入侵", system: {} }, data: { action: { activation: "Quick Tech", name: "入侵" } } };
			ok(await steps120.get("initActivationData")(jamTechAct) === false, "非 GM 玩家在受扰状态下无法发起快速科技动作");

			const allyJamTok = { actor: allyJammed, document: { uuid: allyJammed.uuid, name: allyJammed.name } };
			ctx.game.user.targets = new Set([allyJamTok]);
			ok(await L.beginBasicAction(normalMech, "bolster") === false, "受扰友军无法受益于「强化（Bolster）」科技动作");
			ctx.game.user.targets = new Set();

			await L.setCombatState(normalMech, { hackSlashLocked: true, disableLifeSupport: true, jamCockpit: true });
			ok(Boolean(L.techActionBlockReason(normalMech)), "黑客 II「骇./杀」锁定期间阻止机甲进行科技动作");
			ok(await L.beginBasicAction(normalMech, "mountDismount") === false, "黑客 II「干扰驾驶舱」生效期间阻止驾驶员上下机甲");
			const saveRollSt = { actor: normalMech, data: { path: "system.hull", title: "机体豁免", acc_diff: { base: { accuracy: 0, difficulty: 0 } } } };
			await steps120.get("initStatRollData")(saveRollSt);
			ok(saveRollSt.data.acc_diff.base.difficulty === 1, "黑客 II「抑制维生系统」使所有豁免承受 +1 难度");

			await steps120.get("printStatRollCard")({ actor: normalMech, data: { path: "system.sys", title: "系统检定", result: { roll: { total: 12 } } } });
			ok(!L.getCombatState(normalMech).hackSlashLocked && !L.getCombatState(normalMech).disableLifeSupport, "成功通过系统检定（>=10）后自动解除「骇./杀」与「抑制维生系统」");
			await steps120.get("printStatRollCard")({ actor: normalMech, data: { path: "system.eng", title: "工程检定", result: { roll: { total: 10 } } } });
			ok(!L.getCombatState(normalMech).jamCockpit, "成功通过工程检定（>=10）后自动解除「干扰驾驶舱」");

			await L.setCombatState(normalMech, { hackSlashLocked: true, disableLifeSupport: true, jamCockpit: true });
			await L.beginBasicAction(normalMech, "shutDown");
			ok(!L.getCombatState(normalMech).hackSlashLocked && !L.getCombatState(normalMech).disableLifeSupport && !L.getCombatState(normalMech).jamCockpit, "执行「关机」动作一并清除黑客 II 三种入侵持续效果");

			// 3) 潜行者 II「埋伏（Ambush）」：未命中不触发；武器命中与科技攻击命中均触发机体豁免（缓慢+受损+禁反应，无伏卧）
			const infPilot = mkPilot120("p_inf", [["t_infiltrator", 2]]);
			const infRifle = mkWpn120("w_inf", "突击步枪", "mw_assault_rifle", "Main", "Rifle");
			const infMech = mkMech120("m_inf", "潜行机甲", { pilot: infPilot, items: [infRifle], statuses: ["hidden"] });
			const infTarget = mkMech120("m_inft", "标靶机甲");

			// 3a) 武器首次攻击未命中：消耗本回合首次攻击名额，但不挂埋伏豁免
			const infMissAtk = { actor: infMech, item: infRifle, targets: [], data: null };
			await steps120.get("initAttackData")(infMissAtk);
			infMissAtk.data.hit_results = [{ target: { actor: infTarget }, total: 5, hit: false, crit: false }];
			await steps120.get("rollAttacks")(infMissAtk);
			const infMissCardSt = { actor: infMech, item: infRifle, cardTargets: [{ uuid: infTarget.uuid, hit: false, crit: false }] };
			await steps120.get("printAttackCard")(infMissCardSt);
			const missCls = L.analyzeCard(infMissCardSt._card);
			ok(L.getCombatState(infMech).usedInfiltratorAmbush === true && !(missCls?.saves ?? []).some(s => s.failStatuses?.includes("impaired")), "潜行者 II「埋伏」在首次攻击未命中时不生成机体豁免");

			// 3b) 新一回合科技攻击命中：同样触发埋伏机体豁免（缓慢+受损+禁反应，且不含伏卧）
			await L.setCombatState(infMech, { usedInfiltratorAmbush: false, startedTurnHidden: true });
			const infTechHit = { actor: infMech, item: { uuid: "Item.t_inv", name: "入侵", system: {} }, targets: [], data: { title: "破碎讯号（快速科技）", invade: true } };
			docMap120["Item.t_inv"] = infTechHit.item;
			await steps120.get("initTechAttackData")(infTechHit);
			infTechHit.data.hit_results = [{ target: { actor: infTarget }, total: 16, hit: true, crit: false }];
			await steps120.get("rollAttacks")(infTechHit);
			const infTechCardSt = { actor: infMech, item: infTechHit.item, data: infTechHit.data, cardTargets: [{ uuid: infTarget.uuid, hit: true, crit: false }] };
			await steps120.get("printTechAttackCard")(infTechCardSt);
			const techAmbushCls = L.analyzeCard(infTechCardSt._card);
			const ambushSave = (techAmbushCls?.saves ?? []).find(s => s.key === "hull");
			ok(
				L.getCombatState(infMech).usedInfiltratorAmbush === true
				&& Boolean(ambushSave)
				&& ambushSave.failStatuses.includes("slow")
				&& ambushSave.failStatuses.includes("impaired")
				&& !ambushSave.failStatuses.includes("prone")
				&& ambushSave.noReactionsUntilTurnEnd === true,
				"潜行者 II「埋伏」支持科技攻击命中触发机体豁免（缓慢+受损+禁反应，绝不误挂伏卧）"
			);

			// 4) 重炮手 I & III「掩护火力 / 夹叉火力」：双目标按目标独立解除
			const hgPilot = mkPilot120("p_hg", [["t_heavy_gunner", 3]]);
			const hmg = mkWpn120("w_hmg", "重机枪", "mw_heavy_machine_gun", "Heavy", "Cannon");
			const hgMech = mkMech120("m_hg", "重炮机甲", { pilot: hgPilot, items: [hmg] });
			const enemyA = mkMech120("m_ea", "敌机甲A", { statuses: ["impaired"] });
			const enemyB = mkMech120("m_eb", "敌机甲B", { statuses: ["impaired"] });
			const enemyC = mkMech120("m_ec", "敌机甲C", { statuses: ["impaired"] });
			await L.setCombatState(hgMech, { heavyGunnerReactionArmed: true, coveringFireTargets: [enemyA.uuid, enemyB.uuid, enemyC.uuid] });
			ctx.game.actors = [hgMech, enemyA, enemyB, enemyC];
			ctx.game.actors.get = id => [hgMech, enemyA, enemyB, enemyC].find(a => a.id === id) ?? null;

			// 对 A 开出掩护火力反应射击 → 仅移除 A 并清 A 的受损，B 与 C 保持掩护火力与受损
			await steps120.get("printAttackCard")({ actor: hgMech, item: hmg, cardTargets: [{ uuid: enemyA.uuid, hit: true, crit: false }] });
			ok(
				!enemyA.statuses.has("impaired")
				&& enemyB.statuses.has("impaired")
				&& L.getCombatState(hgMech).coveringFireTargets.length === 2
				&& L.getCombatState(hgMech).coveringFireTargets.includes(enemyB.uuid),
				"重炮手 III「夹叉火力」：对目标 A 开火仅解除 A 的掩护火力与受损，其余目标继续维持"
			);

			// B 对重炮手造成伤害 → 仅解除 B，C 仍保留！
			const prevProtoDmgCalc = ctx.CONFIG.Actor.documentClass.prototype.damageCalc;
			ctx.CONFIG.Actor.documentClass.prototype.damageCalc = async function (d) {
				const loss = Number(d?.Kinetic) || 0;
				this.system.hp.value = Math.max(0, (Number(this.system.hp.value) || 0) - loss);
				return d;
			};
			L.patchTrueblackDamageCalc();
			hgMech.system.hp.value = 12;
			await ctx.CONFIG.Actor.documentClass.prototype.damageCalc.call(hgMech, { Kinetic: 4 }, { multiple: 1, dmgCtx: { attackerUuid: enemyB.uuid } });
			if (prevProtoDmgCalc) ctx.CONFIG.Actor.documentClass.prototype.damageCalc = prevProtoDmgCalc;
			ok(
				!enemyB.statuses.has("impaired")
				&& enemyC.statuses.has("impaired")
				&& L.getCombatState(hgMech).coveringFireTargets.length === 1
				&& L.getCombatState(hgMech).coveringFireTargets[0] === enemyC.uuid,
				"重炮手 III：当目标 B 对重炮手造成伤害时，仅解除 B 的掩护火力，目标 C 依旧保留"
			);

			// 5) 领袖 II「公开频道」：仅允许在【其他友方玩家角色】回合触发下达命令反应，拦截 NPC 回合与自身回合
			const leaderMech = mkMech120("m_ldr", "指挥机甲");
			const allyPcMech = mkMech120("m_ally_pc", "队友机甲");
			allyPcMech.hasPlayerOwner = true;
			const npcTurnActor = { id: "n_turn", uuid: "Actor.n_turn", name: "敌方突击兵", type: "npc", is_npc: () => true, hasPlayerOwner: false };
			const leaderActItem = { type: "talent", system: { lid: "t_leader" } };
			ctx.game.combat = { started: true, active: true, round: 1, turn: 0, combatant: { id: "c_npc", actor: npcTurnActor } };
			ok(
				await steps120.get("initActivationData")({ actor: leaderMech, item: leaderActItem, data: { action: { activation: "Reaction", name: "公开频道" } } }) === false,
				"领袖 II「公开频道」反应在敌方 NPC 回合被自动拦截"
			);
			ctx.game.combat = { started: true, active: true, round: 1, turn: 1, combatant: { id: "c_self", actor: leaderMech } };
			ok(
				await steps120.get("initActivationData")({ actor: leaderMech, item: leaderActItem, data: { action: { activation: "Reaction", name: "公开频道" } } }) === false,
				"领袖 II「公开频道」反应在自身回合被自动拦截（自身回合应使用免费动作下达命令）"
			);
			ctx.game.combat = { started: true, active: true, round: 1, turn: 2, combatant: { id: "c_ally", actor: allyPcMech } };
			ok(
				await steps120.get("initActivationData")({ actor: leaderMech, item: leaderActItem, data: { action: { activation: "Reaction", name: "公开频道" } } }) === true,
				"领袖 II「公开频道」反应在其他友方 PC 回合正常放行"
			);
			ctx.game.combat = prevCombat120;

			// 6) 风暴使者 III「大规模攻击」豁免解析：成功时减半并伏卧，失败时晕眩并伏卧
			const torrentSaves = L.parseSavesInText("线形区域内的所有角色必须通过机体豁免，否则受到 2d6 点爆炸伤害，伏卧，并晕眩直到其下一回合结束。成功时，目标受到一半伤害并伏卧。");
			ok(
				torrentSaves.length === 1
				&& torrentSaves[0].key === "hull"
				&& torrentSaves[0].halfOnSuccess === true
				&& torrentSaves[0].passStatuses.includes("prone")
				&& torrentSaves[0].failStatuses.includes("stunned")
				&& torrentSaves[0].failStatuses.includes("prone"),
				"风暴使者 III「大规模攻击」准确解析：失败晕眩+伏卧、成功减半伤害+伏卧"
			);

			// 7) 德川「辉光（Radiance）」与被动「界限突破」射程/威胁叠加 + 迅子长枪危险区无限次后焰
			const tokuLaser = mkWpn120("w_toku_r", "步枪", "mw_smartgun", "Main", "Rifle", { range: [{ type: "Range", val: 10 }], damage: [{ type: "Energy", val: "4" }] });
			const tokuBlade = mkWpn120("w_toku_m", "火炬", "mw_torch", "Main", "Melee", { range: [{ type: "Threat", val: 1 }], damage: [{ type: "Energy", val: "1d6" }] });
			const tokuMech = mkMech120("m_toku", "德川", { frameLid: "mf_tokugawa", items: [tokuLaser, tokuBlade], statuses: ["dangerzone", "exposed"] });
			await L.setCoreState(tokuMech, { active: true, frameLid: "mf_tokugawa" });
			ok(
				L.attackReach({ constructor: { name: "WeaponAttackFlow" }, state: { item: tokuLaser, actor: tokuMech } }).reach === 20
				&& L.overwatchThreatVal(tokuBlade, tokuMech) === 4,
				"德川开启「辉光」且处于暴露「界限突破」时：远程射程 10+5(辉光)+5(界限突破)=20，近战威胁 1+2(辉光)+1(界限突破)=4"
			);

			const tachyon = mkWpn120("w_tach", "迅子长枪", "mw_tachyon_lance", "Superheavy", "Cannon", { range: [{ type: "Range", val: 20 }], damage: [{ type: "Energy", val: "2d6" }, { type: "Burn", val: "8" }] });
			tokuMech.items.push(tachyon);
			tachyon.actor = tokuMech;
			const tachRiders1 = L.collectWeaponAttackRiders(null, { targets: [{ hit: true, crit: false }] }, tachyon, tokuMech, 12);
			const tachRiders2 = L.collectWeaponAttackRiders(null, { targets: [{ hit: false, crit: false }] }, tachyon, tokuMech, 12);
			ok(
				tachRiders1.some(r => r.kind === "tachyonBackblast") && tachRiders2.some(r => r.kind === "tachyonBackblast"),
				"迅子长枪在超温危域每次攻击（无论命中与否、不限 1/轮）均生成 4 燃烧 + 2 热度后焰按钮"
			);

			// 8) 湮灭巢房（mw_annihilation_nexus）爆发中心：仅允许以自身或【己方部署的无人机】为中心，拒绝敌方或队友无人机
			const hydraMech = mkMech120("m_hydra", "九头蛇", { sensors: 10 });
			const hydraTok = { id: "t_hydra", center: { x: 50, y: 50 }, actor: hydraMech, document: { id: "t_hydra", uuid: "Scene.s.Token.t_hydra", name: "九头蛇", disposition: 1 } };
			const ownDroneActor = {
				id: "d_own", uuid: "Actor.d_own", name: "食尸鬼无人机", type: "deployable",
				is_deployable: () => true, statuses: new Set(),
				system: { type: "Drone", deployer: { id: hydraMech.uuid, value: hydraMech } },
			};
			const allyDroneActor = {
				id: "d_ally", uuid: "Actor.d_ally", name: "队友无人机", type: "deployable",
				is_deployable: () => true, statuses: new Set(),
				system: { type: "Drone", deployer: { id: "Actor.m_other", value: null } },
			};
			const ownDroneTok = { id: "t_d_own", center: { x: 350, y: 50 }, actor: ownDroneActor, document: { id: "t_d_own", uuid: "Scene.s.Token.t_d_own", name: "食尸鬼无人机", disposition: 1 } };
			const allyDroneTok = { id: "t_d_ally", center: { x: 250, y: 50 }, actor: allyDroneActor, document: { id: "t_d_ally", uuid: "Scene.s.Token.t_d_ally", name: "队友无人机", disposition: 1 } };
			ctx.canvas = {
				grid: {
					size: 100, distance: 1, isGridless: false,
					measurePath: ([a, b]) => ({ spaces: Math.round(Math.hypot(b.x - a.x, b.y - a.y) / 100) }),
				},
				tokens: { controlled: [hydraTok], placeables: [hydraTok, ownDroneTok, allyDroneTok] },
			};
			const annihWpn = mkWpn120("w_annih", "湮灭巢房", "mw_annihilation_nexus", "Superheavy", "Nexus");
			const annihSess = { actor: hydraMech, token: hydraTok, flow: { state: { item: annihWpn } } };
			ok(L.isOwnDroneTokenOf(ownDroneTok, hydraMech) === true && L.isOwnDroneTokenOf(allyDroneTok, hydraMech) === false, "isOwnDroneTokenOf 严格校验 deployer 归属，排除队友或敌方无人机");
			ctx.game.user.targets = new Set([allyDroneTok]);
			ok(await L.resolveAnnihilationBurstOrigin(annihSess) === undefined, "锁定队友无人机放置湮灭巢房爆发模板时被拦截并提示需选自己的无人机");
			ctx.game.user.targets = new Set([ownDroneTok]);
			ok(await L.resolveAnnihilationBurstOrigin(annihSess) === ownDroneTok, "锁定感应范围内己方无人机时允许以其为中心放置爆发 2 模板");
			ctx.game.user.targets = new Set();

			// 9) 布里阿柔斯骨架（cb_briareos_frame）：1 点与 0 点结构均享全伤害抗性（除热度），且 0 HP + 0 结构不自动挂被击倒
			const briPilot = mkPilot120("p_bri", [], ["cb_briareos_frame"]);
			const briMech = mkMech120("m_bri", "不灭巨人", { pilot: briPilot, hp: 0, struct: 0, armor: 0 });
			const briPrev0 = L.previewDamageCalc(briMech, [{ type: "Kinetic", amount: 6 }]);
			ok(briPrev0.hpLoss === 3 && briPrev0.notes.some(n => /布里阿柔斯/.test(n)), "布里阿柔斯骨架在 0 点结构时同样生效非热度全伤害抗性（6 → 3）");
			await L.onUpdateActorStatus(briMech, { system: { hp: { value: 0 }, structure: { value: 0 } } }, {}, "u1");
			ok(!briMech.statuses.has("downandout"), "装备布里阿柔斯骨架的机甲在 0 HP + 0 结构时不会自动挂上「被击倒（Down and Out）」");

			// 10) 苏丹专业牌照自动化：模块化步枪「突击」反应准度、瓦亚维亚导弹飞行/高处准度与非飞行难度、弹道臂盾展开姿态
			const modRifle = mkWpn120("w_modr", "模块化先进战斗步枪", "mw_pl_modular_rifle", "Main", "Rifle", {
				profiles: [
					{ name: "进攻", type: "Rifle", range: [{ type: "Range", val: 10 }], damage: [{ type: "Kinetic", val: "1d6" }], all_tags: [] },
					{ name: "DMR", type: "Rifle", range: [{ type: "Range", val: 12 }], damage: [{ type: "Kinetic", val: "1d6+3" }], all_tags: [] },
					{ name: "突击", type: "Rifle", range: [{ type: "Range", val: 8 }, { type: "Threat", val: 3 }], damage: [{ type: "Kinetic", val: "1d6" }], all_tags: [] },
				],
				selectedIdx: 2,
			});
			const suldanMech = mkMech120("m_sul", "苏丹佣兵", { items: [modRifle] });
			ok(L.isModularRifleReactionProfile(modRifle) === true, "模块化战斗步枪第 3 档案「突击」被识别为反应攻击 +1 准度档案");
			const modOwSt = { actor: suldanMech, item: modRifle, targets: [], data: { _lancerCnReactionSnap: true } };
			await steps120.get("initAttackData")(modOwSt);
			ok(modOwSt.data.acc_diff.base.accuracy === 1, "模块化战斗步枪「突击」档案在守望/反应射击中自动获得 +1 准度");

			const valkLauncher = mkWpn120("w_valk", "瓦亚维亚导弹", "mw_pl_valkyrie", "Main", "Launcher", { range: [{ type: "Range", val: 15 }] });
			const flyEnemy = mkMech120("m_fly", "飞行标靶", { statuses: ["flying"] });
			const groundEnemy = mkMech120("m_gnd", "地面标靶");
			const sulTok = { id: "t_sul", center: { x: 50, y: 50 }, elevation: 0, actor: suldanMech, document: { uuid: "Scene.s.Token.t_sul", elevation: 0, disposition: 1 } };
			const flyTok = { id: "t_fly", center: { x: 250, y: 50 }, elevation: 0, actor: flyEnemy, document: { uuid: "Scene.s.Token.t_fly", elevation: 0, disposition: -1 } };
			const highGroundTok = { id: "t_gnd", center: { x: 250, y: 150 }, elevation: 2, actor: groundEnemy, document: { uuid: "Scene.s.Token.t_gnd", elevation: 2, disposition: -1 } };
			suldanMech.token = sulTok.document;
			ctx.canvas.tokens.controlled = [sulTok];
			ctx.canvas.tokens.placeables = [sulTok, flyTok, highGroundTok];
			const valkTadFly = { target: flyTok, accuracy: 0, difficulty: 0, cover: 0 };
			const valkTadHighGnd = { target: highGroundTok, accuracy: 0, difficulty: 0, cover: 0 };
			await steps120.get("initAttackData")({ actor: suldanMech, item: valkLauncher, targets: [valkTadFly, valkTadHighGnd], data: null });
			ok(
				valkTadFly.accuracy === 1 && valkTadFly.difficulty === 0
				&& valkTadHighGnd.accuracy === 1 && valkTadHighGnd.difficulty === 1,
				"瓦亚维亚导弹（mw_pl_valkyrie）：对飞行目标 +1 准度无难度；对高处非飞行目标同时结算高处 +1 准度与非飞行 +1 难度"
			);

			const buckler = mkWpn120("w_buck", "弹道臂盾", "mw_pl_buckler", "Main", "Melee", { range: [{ type: "Threat", val: 1 }] });
			buckler.system.on_crit = "当弹道板伸出时，目标伏卧。";
			buckler.system.active_profile.on_crit = "当弹道板伸出时，目标伏卧。";
			suldanMech.items.push(buckler);
			buckler.actor = suldanMech;
			const buckRetractedCls = L.classifyAttackCard(buckler, null, 14, suldanMech);
			ok(!buckRetractedCls.autoCritStatuses.includes("prone"), "弹道臂盾收起期间会心一击不会误挂伏卧");
			await L.executeTalentSheetAction(suldanMech, "toggle-buckler-stance");
			ok(L.getCombatState(suldanMech).bucklerExtended === true && suldanMech.statuses.has("slow"), "开启「弹道臂盾展开姿态」后自动标记缓慢");
			const buckPrevRxn = L.previewDamageCalc(suldanMech, [{ type: "Kinetic", amount: 6 }], { reactionAttack: true });
			const buckPrevNorm = L.previewDamageCalc(suldanMech, [{ type: "Kinetic", amount: 6 }], {});
			const buckCritCls = L.classifyAttackCard(buckler, null, 14, suldanMech);
			ok(
				buckPrevRxn.hpLoss === 3 && buckPrevNorm.hpLoss === 6 && buckCritCls.autoCritStatuses.includes("prone"),
				"弹道臂盾展开姿态期间：仅对反应攻击享受伤害抗性（6→3），且使用臂盾会心一击自动附加伏卧"
			);

			ctx.ChatMessage = prevChatMsg120;
			ctx.fromUuidSync = prevFromUuidSync120;
			ctx.game.user = prevUser120;
			ctx.canvas = prevCanvas120;
			ctx.game.combat = prevCombat120;
			ctx.game.lancer = prevLancer120;
			ctx.ui = prevUi120;
		}

		// ---- v1.21.0 扩展规则自动化与词典同步回归测试
		{
			const L = ctx.LancerCN;
			const prevUi121 = ctx.ui;
			const prevLancer121 = ctx.game.lancer;
			const prevCombat121 = ctx.game.combat;
			const prevCanvas121 = ctx.canvas;
			const prevUser121 = ctx.game.user;
			const prevUsers121 = ctx.game.users;
			const prevSocket121 = ctx.game.socket;
			const prevActors121 = ctx.game.actors;
			const prevFromUuidSync121 = ctx.fromUuidSync;
			const prevChatMsg121 = ctx.ChatMessage;
			const prevRoll121 = ctx.Roll;

			const warnLogs121 = [];
			ctx.ui = {
				notifications: {
					info: m => { warnLogs121.push(String(m)); },
					warn: m => { warnLogs121.push(String(m)); },
					error: m => { warnLogs121.push(String(m)); },
				},
			};

			const docMap121 = {};
			ctx.fromUuidSync = u => docMap121[u] ?? prevFromUuidSync121?.(u) ?? null;
			ctx.game.users = { activeGM: { isSelf: true } };
			ctx.canvas = { tokens: { controlled: [], placeables: [] } };

			const mkPilot121 = (id, talents = [], { grit = 0, countersByLid = {} } = {}) => ({
				id,
				uuid: `Actor.${id}`,
				type: "pilot",
				isOwner: true,
				system: { grit },
				items: talents.map(([lid, rank]) => ({
					type: "talent",
					system: {
						lid,
						curr_rank: rank,
						...(countersByLid[lid] ? { counters: countersByLid[lid] } : {}),
					},
				})),
			});

			const mkMech121 = (id, name, { frameLid = "mf_standard_pattern_i_everest", pilot = null, items = [], hp = 12, heat = 0, heatMax = 6, evasion = 10, edef = 10, save = 12, isOwner = true, statuses = [] } = {}) => {
				const flags = { "lancer-cn": {} };
				const stSet = new Set(statuses);
				const itemArr = [...items];
				itemArr.get = iid => itemArr.find(x => x.id === iid);
				const m = {
					id,
					uuid: `Actor.${id}`,
					name,
					type: "mech",
					isOwner,
					is_mech: () => true,
					is_npc: () => false,
					is_deployable: () => false,
					hasHeatcap: () => heatMax > 0,
					statuses: stSet,
					items: itemArr,
					getFlag: (sc, k) => flags[sc]?.[k],
					setFlag: async (sc, k, v) => { (flags[sc] ||= {})[k] = v; },
					unsetFlag: async (sc, k) => { if (flags[sc]) delete flags[sc][k]; },
					toggleStatusEffect: async (sid, { active }) => { active ? stSet.add(sid) : stSet.delete(sid); },
					update: async patch => {
						if (patch["system.heat.value"] !== undefined) m.system.heat.value = patch["system.heat.value"];
						if (patch["system.overshield.value"] !== undefined) m.system.overshield.value = patch["system.overshield.value"];
						if (patch["system.burn"] !== undefined) m.system.burn = patch["system.burn"];
						if (patch["system.action_tracker.reaction"] !== undefined) m.system.action_tracker.reaction = patch["system.action_tracker.reaction"];
					},
					system: {
						grit: pilot?.system?.grit ?? 0,
						evasion,
						edef,
						save,
						hull: 0,
						agi: 0,
						sys: 0,
						eng: 0,
						hp: { value: hp, max: hp },
						overshield: { value: 0 },
						structure: { value: 4, max: 4 },
						stress: { value: 4, max: 4 },
						heat: { value: heat, max: heatMax },
						burn: 0,
						statuses: {},
						action_tracker: { reaction: true },
						pilot: pilot ? { value: pilot, id: pilot.id } : { value: null, id: null },
						loadout: { frame: { value: { system: { lid: frameLid } } } },
					},
				};
				for (const it of itemArr) {
					it.actor = m;
					it.parent = m;
					if (it.uuid) docMap121[it.uuid] = it;
				}
				docMap121[m.uuid] = m;
				return m;
			};

			const createdCards121 = [];
			ctx.ChatMessage = {
				...(prevChatMsg121 || {}),
				getSpeaker: o => ({ actor: o?.actor?.name }),
				create: async data => {
					const f = JSON.parse(JSON.stringify(data.flags ?? {}));
					const msg = {
						id: `c121_${createdCards121.length}`,
						isAuthor: true,
						content: data.content ?? "",
						flags: f,
						getFlag: (sc, k) => f?.[sc]?.[k],
						setFlag: async (sc, k, v) => { (f[sc] ||= {})[k] = v; },
						updateSource: patch => {
							for (const [pk, pv] of Object.entries(patch ?? {})) {
								const segs = pk.split(".");
								let cur = msg;
								for (let si = 0; si < segs.length - 1; si++) cur = (cur[segs[si]] ||= {});
								cur[segs[segs.length - 1]] = pv;
							}
						},
					};
					L.onPreCreateBasicCard(msg);
					createdCards121.push(msg);
					await L.onCreateChatMessage(msg, {}, ctx.game.user?.id);
					return msg;
				},
			};

			// 1) 8 组扩展 LID 别名双向对齐（骨架 + 天赋 + 系统）与碾碎机「鲁莽挥击」按钮
			const aliasPilot = mkPilot121("p_alias", [
				["t_ext_mind_reader", 2],
				["t_ext_void_native", 1],
				["t_ext_household_guard", 1],
				["t_ext_blackthumb", 3],
				["t_ext_crusher", 1],
			]);
			const aliasMech = mkMech121("m_alias", "别名测试机", {
				frameLid: "mf_ch_wodeng",
				pilot: aliasPilot,
				items: [
					{ id: "s_un", type: "mech_system", name: "不稳定 NHP", system: { lid: "ms_ext_unstable_nhp" } },
					{ id: "s_peb", type: "mech_system", name: "人因故障", system: { lid: "ms_ext_human_error" } },
				],
			});
			ok(
				L.mechFrameLid(aliasMech) === "mf_ext_wodeng"
				&& L.FRAME_LID_ALIASES.mf_ch_tizona === "mf_kkca_tizona"
				&& L.FRAME_LID_ALIASES.mf_ext_retiarius === "mf_ch_retiarius"
				&& L.talentRank(aliasMech, "t_empath") === 2
				&& L.talentRank(aliasMech, "t_spaceborn") === 1
				&& L.talentRank(aliasMech, "t_house_guard") === 1
				&& L.talentRank(aliasMech, "t_black_thumb") === 3
				&& L.hasMechSystem(aliasMech, "ms_iconoclast") === true
				&& L.hasMechSystem(aliasMech, "ms_pebcac") === true,
				"8 处扩展 LID 别名（提泽纳剑/沃登/网斗士/不稳定 NHP/共情者/太空民/家族禁卫/黑拇指/人因故障）全部正确归一化"
			);
			const crusherHtml = L.renderTalentControlHTML(aliasMech);
			ok(crusherHtml.includes("鲁莽挥击") && !crusherHtml.includes("鲁莽摇摆"), "碾碎机 I 战术栏开关标题已同步更新为「鲁莽挥击」");

			// 2) 演说家 II & III（mf_orator）：R3 初始 2 骰、激励固定 +1 准度且清除状况、反间补全后半句、挫败无受伤提前解除、1/轮限制及 0→1 涨骰
			const oratorPilot = mkPilot121("p_ora", [["mf_orator", 3]], {
				countersByLid: { mf_orator: [{ lid: "ctr_voice_of_reason", value: 1, default_value: 1 }] },
			});
			const oratorMech = mkMech121("m_ora", "演说机甲", { pilot: oratorPilot });
			ok(L.getTalentDie(oratorMech, "orator") === 2, "演说家 III 在共用 R2 默认值 1 的计数器时自动按 R3 初始 2 枚演说家骰读取");
			await L.setTalentDie(oratorMech, "orator", 3);
			ctx.game.user = { ...(prevUser121 || {}), id: "u121", isGM: false, targets: new Set() };
			ctx.game.combat = { id: "cmb_ora", started: true, round: 1, turn: 0 };
			const oraOk1 = await L.executeTalentSheetAction(oratorMech, "oratorSpend:1:激励");
			const oraCard1 = createdCards121.at(-1)?.content ?? "";
			const oraOk2SameRound = await L.executeTalentSheetAction(oratorMech, "oratorSpend:1:激励");
			ok(
				oraOk1 === true
				&& oraOk2SameRound === false
				&& L.getTalentDie(oratorMech, "orator") === 2
				&& oraCard1.includes("+1 准度")
				&& !oraCard1.includes("+3 准度")
				&& oraCard1.includes("状况"),
				"演说家 II「激励」持有 3 枚消耗 1 枚时固定赋予 +1 准度（清除状况），且严格受 1/轮限制拦截同轮第二次消耗"
			);
			ctx.game.combat = { id: "cmb_ora", started: true, round: 2, turn: 0 };
			await L.setTalentDie(oratorMech, "orator", 3);
			await L.executeTalentSheetAction(oratorMech, "oratorSpend:2:反间");
			const convinceHtml = createdCards121.at(-1)?.content ?? "";
			ctx.game.combat = { id: "cmb_ora", started: true, round: 3, turn: 0 };
			await L.setTalentDie(oratorMech, "orator", 3);
			await L.executeTalentSheetAction(oratorMech, "oratorSpend:3:挫败");
			const demorHtml = createdCards121.at(-1)?.content ?? "";
			ok(
				convinceHtml.includes("也不能成为盟友系统或特性的目标")
				&& !demorHtml.includes("提前解除")
				&& L.getTalentDie(oratorMech, "orator") === 0,
				"演说家「反间」包含不可作为盟友目标条款，「挫败」已移除旧版受伤提前解除条款"
			);
			await L.setCombatState(oratorMech, { attackedOrForcedSaveThisTurn: false });
			const oraTurnCombat = {
				round: 3,
				previous: { combatantId: "co1" },
				current: { combatantId: "co2" },
				combatants: [
					{ id: "co1", name: "演说机甲", actor: oratorMech, token: { uuid: oratorMech.uuid } },
					{ id: "co2", name: "木桩", actor: aliasMech, token: { uuid: aliasMech.uuid } },
				],
			};
			oraTurnCombat.combatants.get = cid => oraTurnCombat.combatants.find(c => c.id === cid);
			await L.onUpdateCombatTurnEnd(oraTurnCombat, { turn: 1 }, { direction: 1 });
			ok(L.getTalentDie(oratorMech, "orator") === 1, "演说家骰扣至 0 枚时，未攻击回合结束正常从 0 恢复至 1 枚");

			// 3) 战场分析师 I–III（t_field_analyst）：对敌锁定阻止涨骰（扫描不阻止）、保骰 ±1 vs 耗骰、多目标指定下标与 2/轮上限
			const faPilot = mkPilot121("p_fa", [["t_field_analyst", 3]]);
			const faMech = mkMech121("m_fa", "情报分析机", { pilot: faPilot });
			const faEnemyA = mkMech121("m_fae1", "敌机甲甲", { evasion: 12 });
			const faEnemyB = mkMech121("m_fae2", "敌机甲乙", { evasion: 12 });
			ctx.game.actors = [faMech, faEnemyA, faEnemyB];
			ctx.game.actors.get = aid => [faMech, faEnemyA, faEnemyB].find(a => a.id === aid) ?? null;

			await L.setTalentDie(faMech, "analyst", 2);
			await L.setCombatState(faMech, { attackedOrForcedSaveThisTurn: false, affectedHostileThisTurn: false });
			const faEnemyTok = { id: "t_fae1", actor: faEnemyA, document: { uuid: faEnemyA.uuid, name: faEnemyA.name, disposition: -1 } };
			ctx.game.user.targets = new Set([faEnemyTok]);
			await L.beginBasicAction(faMech, "lockon");
			ctx.game.user.targets = new Set();
			const faCombat = {
				round: 1,
				previous: { combatantId: "cf1" },
				current: { combatantId: "cf2" },
				combatants: [
					{ id: "cf1", name: "情报分析机", actor: faMech, token: { uuid: faMech.uuid } },
					{ id: "cf2", name: "敌机甲甲", actor: faEnemyA, token: { uuid: faEnemyA.uuid } },
				],
			};
			faCombat.combatants.get = cid => faCombat.combatants.find(c => c.id === cid);
			await L.onUpdateCombatTurnEnd(faCombat, { turn: 1 }, { direction: 1 });
			ok(L.getTalentDie(faMech, "analyst") === 2, "战场分析师 II：本回合对敌方执行「锁定」属于影响敌对角色行动，回合末不涨情报骰");

			// 纯扫描不置位 affectedHostileThisTurn，回合末正常 +2 涨至 4
			await L.setCombatState(faMech, { attackedOrForcedSaveThisTurn: false, affectedHostileThisTurn: false });
			await ctx.ChatMessage.create({
				content: `<div class="card"><div class="lancer-header">扫描</div><div class="effect-text">扫描敌方机甲获取数值信息。</div></div>`,
				flags: { lancer: { actionData: { actor: faMech.uuid, action: { lid: "act_scan", name: "扫描" } } } },
			});
			await L.onUpdateCombatTurnEnd(faCombat, { turn: 1 }, { direction: 1 });
			ok(L.getTalentDie(faMech, "analyst") === 4, "战场分析师 II：本回合仅执行「扫描」不影响涨骰，回合末正常 +2（2 → 4）");

			// 多目标攻击卡：第 1 次选保骰 +1 调整目标 #1（11→12 命中，情报骰保留 4），第 2 次新回合耗骰 +4 调整目标 #0（9→13 命中，情报骰重置 1），同轮第 3 次因 2/轮上限被拦截！
			const mkAtkCard121 = (id, targets) => {
				const f = { lancer: { attackData: { attackerUuid: aliasMech.uuid, targets } }, "lancer-cn": {} };
				return {
					id,
					isAuthor: true,
					content: `<div class="lancer-attack"></div>`,
					flags: f,
					getFlag: (sc, k) => f?.[sc]?.[k],
					setFlag: async (sc, k, v) => { (f[sc] ||= {})[k] = v; },
				};
			};
			ctx.game.combat = { id: "cmb_fa", started: true, round: 2, turn: 0 };
			const aoeMsg = mkAtkCard121("aoe_fa", [
				{ uuid: faEnemyA.uuid, total: 9, hit: false, crit: false },
				{ uuid: faEnemyB.uuid, total: 11, hit: false, crit: false },
			]);
			await L.executeFieldAnalystReaction(aoeMsg, L.analyzeCard(aoeMsg), "add:base", { targetIndex: 1 });
			ok(
				L.getTalentDie(faMech, "analyst") === 4
				&& aoeMsg.flags.lancer.attackData.targets[0].total === 9
				&& aoeMsg.flags.lancer.attackData.targets[1].total === 12
				&& aoeMsg.flags.lancer.attackData.targets[1].hit === true,
				"战场分析师 II/III：支持指定调整多目标攻击中的第 2 个目标，且选择「保骰 +1」时保留当前高点数情报骰（4）"
			);
			ctx.game.combat.turn = 1; // 同一轮的下一个角色回合（手动模拟换回合恢复反应徽章）
			faMech.system.action_tracker.reaction = true;
			await L.executeFieldAnalystReaction(aoeMsg, L.analyzeCard(aoeMsg), "add:die", { targetIndex: 0 });
			ctx.game.combat.turn = 2; // 同一轮的第 3 个角色回合
			faMech.system.action_tracker.reaction = true;
			const thirdMsg = mkAtkCard121("single_fa3", [{ uuid: faEnemyA.uuid, total: 10, hit: false, crit: false }]);
			const faThirdRes = await L.executeFieldAnalystReaction(thirdMsg, L.analyzeCard(thirdMsg), "sub:base");
			ok(
				L.getTalentDie(faMech, "analyst") === 1
				&& aoeMsg.flags.lancer.attackData.targets[0].total === 13
				&& faThirdRes === false,
				"战场分析师「优越情报 / 激活干扰」严格执行每轮至多 2 次（2/轮）上限，同轮第 3 次触发被自动拦截"
			);

			// 4) 偶像破坏者（t_iconoclast）countMechNHPs 精确计数 + R1 层流检定 + 猎犬级伙伴礼宾单元拉动 3 格
			const icono1Pilot = mkPilot121("p_ico1", [["t_iconoclast", 1], ["t_technophile", 1]]);
			const icono1Mech = mkMech121("m_ico1", "狂信一号", {
				pilot: icono1Pilot,
				items: [
					{ id: "ai_cc", type: "mech_system", name: "助理级 COMP/CON 单元", system: { lid: "ms_comp_con_class_assistant_unit", tags: [{ lid: "tg_ai" }, { lid: "tg_no_cascade" }] } },
					{ id: "ai_hound", type: "mech_system", name: "“猎犬级”伙伴礼宾单元", system: { lid: "ms_ch_hound", tags: [{ lid: "tg_ai" }] } },
					{ id: "ai_serv", type: "mech_system", name: "侍从级 NHP", system: { lid: "ms_technophile_1", tags: [{ lid: "tg_ai" }, { lid: "tg_no_cascade" }] } },
					{ id: "ai_os", type: "mech_system", name: "欧西里斯级 NHP", system: { lid: "ms_osiris_class_nhp", tags: [{ lid: "tg_ai" }] } },
					{ id: "ai_un_dest", type: "mech_system", name: "不稳定 NHP", system: { lid: "ms_iconoclast", destroyed: true } },
				],
			});
			ok(
				L.countMechNHPs(icono1Mech) === 1,
				"countMechNHPs 排除 COMP/CON、猎犬级、侍从级等免层流 AI，且不稳定 NHP（ms_iconoclast）损毁时不再通过天赋回退重复 +1（仅计欧西里斯 = 1）"
			);
			const r1PurePilot = mkPilot121("p_ico_r1", [["t_iconoclast", 1]]);
			const r1PureMech = mkMech121("m_ico_r1", "初阶偶像破坏者", { pilot: r1PurePilot });
			const r1CascSrc = L.collectCascadeableSources(r1PureMech);
			ok(r1CascSrc.eligible === true && r1CascSrc.talentNhps.some(t => t.key === "unstable_nhp"), "仅点 1 级偶像破坏者的机甲正常识别「不稳定 NHP」并允许进行层流检定");

			const houndOnlyMech = mkMech121("m_hound", "战车御手", {
				items: [{ id: "h1", type: "mech_system", name: "“猎犬级”伙伴礼宾单元", system: { lid: "ms_ch_hound", tags: [{ lid: "tg_ai" }] } }],
			});
			ctx.game.lancer = { ...(prevLancer121 || {}), flows: new Map() };
			ctx.Roll = class { constructor() {} async evaluate() { return { total: 1 }; } };
			await L.executeCascadeCheck(houndOnlyMech);
			ok(
				!houndOnlyMech.items[0].system.cascading
				&& /拉动 3 空间/.test(createdCards121.at(-1)?.content ?? ""),
				"猎犬级伙伴礼宾单元在层流检定掷出 1 时不进入层流状态，改为提示由 GM 选择方向拉动 3 空间"
			);

			// 5) 黑拇指 II/III（t_black_thumb）：拦截敌方目标、跨玩家 GM Socket 维修结算、复合状况二选一
			const bt3Pilot = mkPilot121("p_bt3", [["t_black_thumb", 3]]);
			const bt3Mech = mkMech121("m_bt3", "工程母舰", { pilot: bt3Pilot });
			const btAllyMech = mkMech121("m_bt_ally", "队友机甲", { isOwner: false, heat: 4, statuses: ["slow", "immobilized", "impaired", "jammed"] });
			btAllyMech.system.burn = 3;
			const btEnemyMech = mkMech121("m_bt_enemy", "敌方重甲", { isOwner: false, statuses: ["slow"] });
			btEnemyMech.system.burn = 5;
			const btSelfTok = { id: "t_bt_s", x: 0, y: 0, center: { x: 50, y: 50 }, actor: bt3Mech, document: { uuid: bt3Mech.uuid, disposition: 1 } };
			const btAllyTok = { id: "t_bt_a", x: 100, y: 0, center: { x: 150, y: 50 }, actor: btAllyMech, document: { uuid: btAllyMech.uuid, disposition: 1 } };
			const btEnemyTok = { id: "t_bt_e", x: 100, y: 0, center: { x: 150, y: 50 }, actor: btEnemyMech, document: { uuid: btEnemyMech.uuid, disposition: -1 } };
			bt3Mech.token = btSelfTok.document;
			ctx.canvas = {
				grid: { size: 100, distance: 1, isGridless: false, measurePath: ([a, b]) => ({ spaces: Math.round(Math.hypot(b.x - a.x, b.y - a.y) / 100) }) },
				tokens: { controlled: [btSelfTok], placeables: [btSelfTok, btAllyTok, btEnemyTok] },
			};
			const emitted121 = [];
			ctx.game.users = { activeGM: { isSelf: true } };
			ctx.game.socket = { emit: (_ch, payload) => { emitted121.push(payload); } };

			// 5a) 选中敌方机甲点击战场修复 → 被拦截，敌方不加护盾也不清缓慢
			ctx.game.user.targets = new Set([btEnemyTok]);
			await ctx.ChatMessage.create({
				content: `<div class="card"><div class="lancer-header">黑拇指：战场修复</div><div class="effect-text">获得 2 护盾并清除缓慢或固定。</div></div>`,
				flags: { lancer: { actionData: { actor: bt3Mech.uuid, action: { name: "黑拇指：战场修复" } } } },
			});
			ok(btEnemyMech.system.overshield.value === 0 && btEnemyMech.statuses.has("slow") && emitted121.length === 0, "黑拇指 III 选中敌方目标时自动拦截，绝不误给敌机加护盾或清状况");

			// 5b) 选中非本人拥有的邻接友方机甲执行扑灭 / 战场修复 / 操控排气阀 → 发出 blackThumbRepair Socket 并由 GM 端生效
			ctx.game.user.targets = new Set([btAllyTok]);
			for (const actN of ["黑拇指：扑灭", "黑拇指：战场修复", "黑拇指：操控排气阀"]) {
				await ctx.ChatMessage.create({
					content: `<div class="card"><div class="lancer-header">${actN}</div><div class="effect-text">${actN}</div></div>`,
					flags: { lancer: { actionData: { actor: bt3Mech.uuid, action: { name: actN } } } },
				});
			}
			for (const p of emitted121) await L.handleModuleSocketMessage(p);
			ctx.game.user.targets = new Set();
			ok(
				btAllyMech.system.burn === 0
				&& btAllyMech.system.overshield.value === 2
				&& btAllyMech.system.heat.value === 2
				&& btAllyMech.statuses.has("resistance_burn")
				&& !bt3Mech.statuses.has("resistance_burn"),
				"黑拇指 III 对其他玩家的邻接友方机甲执行三种维修动作时，通过 GM Socket 正常清零燃烧、赋予 2 护盾、冷却 2 热度，且燃烧抗性挂在友军而非自身"
			);

			// 6) 人因故障（ms_pebcac）：拦截受扰（Jammed）目标，且 d6=5 仅造成等于实际所清除热度数的能量伤害
			const pebTargetJammed = mkMech121("m_peb_j", "受扰队友", { statuses: ["jammed"] });
			const pebJamTok = { id: "t_pj", actor: pebTargetJammed, document: { uuid: pebTargetJammed.uuid, disposition: 1 } };
			ctx.game.user.targets = new Set([pebJamTok]);
			const prevCardCnt = createdCards121.length;
			await ctx.ChatMessage.create({
				content: `<div class="card"><div class="lancer-header">人因故障</div><div class="effect-text">人因故障</div></div>`,
				flags: { lancer: { actionData: { actor: bt3Mech.uuid, action: { name: "人因故障" } } } },
			});
			ok(createdCards121.length === prevCardCnt + 1 && !/副作用 d6/.test(createdCards121.at(-1)?.content ?? ""), "人因故障（PEBCAC）对处于受扰（Jammed）状况的目标自动拦截");

			const pebTargetHot1 = mkMech121("m_peb_h1", "微热队友", { heat: 1 });
			const pebHotTok = { id: "t_ph1", actor: pebTargetHot1, document: { uuid: pebTargetHot1.uuid, disposition: 1 } };
			ctx.game.user.targets = new Set([pebHotTok]);
			let pebRolls = [5, 6]; // 第 1 骰出副作用 5，第 2 骰冷却 1d6 = 6（但目标仅有 1 点热度，实际只清 1 点并造成 1 点能量伤害！）
			ctx.Roll = class { constructor() {} async evaluate() { return { total: pebRolls.shift() ?? 1 }; } };
			await ctx.ChatMessage.create({
				content: `<div class="card"><div class="lancer-header">人因故障</div><div class="effect-text">人因故障</div></div>`,
				flags: { lancer: { actionData: { actor: bt3Mech.uuid, action: { name: "人因故障" } } } },
			});
			ctx.game.user.targets = new Set();
			const pebCard5 = createdCards121.at(-1);
			const pebInfo5 = L.analyzeCard(pebCard5);
			ok(
				pebTargetHot1.system.heat.value === 0
				&& (pebCard5?.content ?? "").includes("1 点能量伤害")
				&& pebInfo5?.nonAttackDamage?.damage?.[0]?.val === "1",
				"人因故障 d6=5：当目标当前仅有 1 点热度而冷却掷出 6 时，实际清除 1 点热度且邻接能量伤害严格按实际清除量（1 点）计算"
			);

			// 7) 其余扩展勘误联动：白巫蛾（固化 4+毅力 & 超激活爆裂离散）、蒲公英（爆发 4）、游骑兵（受伤解除接地隐形）、帝王之眼（豁免成功仍吃 2 AP 能量）、沃登反火力套组（消耗守望并锁定）、树绳妖（仅无法离舱/无驾驶员时豁免失败晕眩）
			const wwPilot = mkPilot121("p_ww", [], { grit: 3 });
			const wwMech = mkMech121("m_ww", "白巫蛾", { frameLid: "mf_white_witch", pilot: wwPilot });
			await L.beginBasicAction(wwMech, "brace");
			ok(wwMech.system.overshield.value === 7, "白巫蛾「固化」受身护盾按 4 + 毅力（4 + 3 = 7）结算而非固定 5");
			await L.activateCorePower(wwMech);
			await L.executeCoreAction(wwMech, "whiteWitchBurst");
			const wwBurstInfo = L.analyzeCard(createdCards121.at(-1));
			ok(
				wwBurstInfo?.nonAttackDamage?.damage?.[0]?.val === "1"
				&& wwBurstInfo?.nonAttackDamage?.unconditionalDamage === true
				&& wwBurstInfo?.saves?.[0]?.key === "hull"
				&& wwBurstInfo?.saves?.[0]?.failStatuses?.includes("shredded"),
				"白巫蛾「超激活铁磁爆裂」造成无条件 1 AP 动能伤害，并迫使机体豁免对抗伏卧+固定+离散"
			);

			ok(L.CP_PROFILES.mf_lancaster_alt_taraxacum.buttons[0].act === "placeBurst4", "蒲公英核心主动模板按钮已更正为爆发 4（placeBurst4）");

			const rangerMech = mkMech121("m_rng", "游骑兵", { frameLid: "mf_swallowtail_alt_swallowtail_ranger_variant", statuses: ["cover_soft"] });
			const rngCombat = {
				round: 1,
				previous: { combatantId: "crg1" },
				current: { combatantId: "crg2" },
				combatants: [
					{ id: "crg1", name: "游骑兵", actor: rangerMech, token: { uuid: rangerMech.uuid } },
					{ id: "crg2", name: "木桩", actor: aliasMech, token: { uuid: aliasMech.uuid } },
				],
			};
			rngCombat.combatants.get = cid => rngCombat.combatants.find(c => c.id === cid);
			await L.onUpdateCombatTurnEnd(rngCombat, { turn: 1 }, { direction: 1 });
			ok(rangerMech.statuses.has("invisible") && L.getCombatState(rangerMech).groundedInvisible === true, "游骑兵在软性掩护中结束回合时触发「接地」获得隐形");
			const prevDmgCalc121 = ctx.CONFIG.Actor.documentClass.prototype.damageCalc;
			ctx.CONFIG.Actor.documentClass.prototype.damageCalc = async function (d) {
				this.system.hp.value = Math.max(0, this.system.hp.value - (Number(d?.Kinetic) || 0));
				return d;
			};
			L.patchTrueblackDamageCalc();
			await ctx.CONFIG.Actor.documentClass.prototype.damageCalc.call(rangerMech, { Kinetic: 2 }, { multiple: 1 });
			if (prevDmgCalc121) ctx.CONFIG.Actor.documentClass.prototype.damageCalc = prevDmgCalc121;
			ok(!rangerMech.statuses.has("invisible") && !L.getCombatState(rangerMech).groundedInvisible, "游骑兵在受到实际伤害时立即解除「接地」隐形");

			const impEyeItem = { id: "s_eye", uuid: "Item.s_eye", type: "mech_system", name: "帝王之眼", system: { lid: "ms_the_imperial_eye" } };
			docMap121[impEyeItem.uuid] = impEyeItem;
			const impEyeDmg = L.parseNonAttackDamage("被电击的角色受到2穿甲能量伤害，并必须通过工程豁免，否则被击退2格、伏卧，并陷入离散状态，直到其下一回合结束。", wwMech, impEyeItem);
			let capturedEyeTargets = null;
			class MockEyeDmgFlow {
				constructor(_u, d) { capturedEyeTargets = d.hit_results; }
				async begin() { return true; }
			}
			ctx.game.lancer = { ...(prevLancer121 || {}), flows: new Map([["DamageRollFlow", MockEyeDmgFlow]]) };
			docMap121["Scene.s.Token.eye_pass"] = { uuid: "Scene.s.Token.eye_pass", object: btEnemyTok, actor: btEnemyMech };
			const eyeCard = {
				getFlag: (_sc, k) => (k === "saveResults" ? { "Scene.s.Token.eye_pass": { uuid: "Scene.s.Token.eye_pass", passed: true, halfOnSuccess: false, noDamageOnSuccess: false } } : null),
			};
			await L.rollNonAttackDamage(eyeCard, { actor: wwMech, title: "帝王之眼", nonAttackDamage: impEyeDmg });
			ok(impEyeDmg?.unconditionalDamage === true && Array.isArray(capturedEyeTargets) && capturedEyeTargets.length === 1, "帝王之眼：即使目标工程豁免成功（免除击退/伏卧/离散），2 点穿甲能量伤害依然自动命中该目标");

			const cfMech = mkMech121("m_cf", "沃登", { frameLid: "mf_ext_wodeng" });
			emitted121.length = 0;
			ctx.game.combat = { id: "cmb_cf", started: true, round: 1, turn: 0 };
			ctx.game.user.targets = new Set([btEnemyTok]);
			await ctx.ChatMessage.create({
				content: `<div class="card"><div class="lancer-header">反火力套组</div><div class="effect-text">反火力套组</div></div>`,
				flags: { lancer: { actionData: { actor: cfMech.uuid, action: { name: "反火力套组", activation: "Reaction" } } } },
			});
			for (const p of emitted121) await L.handleModuleSocketMessage(p);
			ctx.game.user.targets = new Set();
			const owAvailAfterCf = L.checkReactionAvailability(cfMech, { kind: "overwatch", label: "守望", roundFlag: "usedOverwatchRound" });
			ok(
				L.getCombatState(cfMech).usedOverwatchRound === true
				&& btEnemyMech.statuses.has("lockon")
				&& owAvailAfterCf.ok === false,
				"沃登 III「反火力套组」触发后自动为锁定的攻击者施加锁定，并消耗本轮守望次数（1/轮）"
			);

			const bvMech = mkMech121("m_bv", "树绳妖", { frameLid: "mf_ext_banshee_vine", save: 14 });
			const pilotedVictim = mkMech121("m_bv_p", "有人机甲", { pilot: wwPilot });
			const unpilotedVictim = mkMech121("m_bv_u", "无人子机", { pilot: null });
			const pvTok = { id: "t_bvp", name: "有人机甲", actor: pilotedVictim, document: { uuid: pilotedVictim.uuid, name: "有人机甲" } };
			const uvTok = { id: "t_bvu", name: "无人子机", actor: unpilotedVictim, document: { uuid: unpilotedVictim.uuid, name: "无人子机" } };
			ctx.canvas.tokens.controlled = [];
			const bvCard = await ctx.ChatMessage.create({
				content: `<div class="card"><div class="lancer-header">面部附着者/胸腔爆裂者</div><div class="effect-text">选择感应内一个敌方角色进行系统豁免。</div></div>`,
				flags: { lancer: { actionData: { actor: bvMech.uuid, action: { core_active: true, name: "面部附着者/胸腔爆裂者" } } } },
			});
			const bvInfo = L.analyzeCard(bvCard);
			ctx.Roll = class { constructor() {} async evaluate() { return { total: 5 }; } }; // 豁免失败 (5 < 14)
			ctx.game.user.targets = new Set([pvTok, uvTok]);
			await L.executeCardSave(bvCard, bvInfo.saves[0]);
			ctx.game.user.targets = new Set();
			ok(
				!pilotedVictim.statuses.has("stunned")
				&& unpilotedVictim.statuses.has("stunned"),
				"树绳妖「面部附着者/胸腔爆裂者」系统豁免失败时：普通有人机甲仅提示下马移动而不晕眩，无驾驶员/无法离舱目标自动改为晕眩"
			);

			ctx.Roll = prevRoll121;
			ctx.ChatMessage = prevChatMsg121;
			ctx.fromUuidSync = prevFromUuidSync121;
			ctx.game.actors = prevActors121;
			ctx.game.socket = prevSocket121;
			ctx.game.users = prevUsers121;
			ctx.game.user = prevUser121;
			ctx.canvas = prevCanvas121;
			ctx.game.combat = prevCombat121;
			ctx.game.lancer = prevLancer121;
			ctx.ui = prevUi121;
		}

		// ---- v1.21.1 投掷近战武器（刺枪 vs 匕首 + 猎人 II「匕首戏法」）真实 Foundry Collection 回归测试
		{
			const L = ctx.LancerCN;
			const prevLancer1211 = ctx.game.lancer;
			const prevSettingsGet1211 = ctx.game.settings.get;
			const prevSettingsMap1211 = ctx.game.settings.settings;
			const prevCanvas1211 = ctx.canvas;
			const prevTargets1211 = ctx.game.user.targets;
			const prevFromUuidSync1211 = ctx.fromUuidSync;
			const prevSetTimeout1211 = ctx.setTimeout;

			// 模拟真实 Foundry VTT EmbeddedCollection（继承自 Map，无 Array.prototype.flatMap）
			class FakeFoundryCollection extends Map {
				constructor(entries = []) {
					super();
					for (const item of entries) this.set(item.id, item);
				}
				[Symbol.iterator]() { return this.values(); }
				filter(fn) { return Array.from(this.values()).filter(fn); }
				find(fn) { return Array.from(this.values()).find(fn); }
				some(fn) { return Array.from(this.values()).some(fn); }
				map(fn) { return Array.from(this.values()).map(fn); }
			}
			// 模拟真实 foundryvtt-lancer 的 Tag 类（读 game.settings.get("lancer", "tagConfig")）
			class FakeLancerTag {
				constructor(data) {
					this.lid = data.lid;
					this.val = String(data.val ?? "");
					const cfg = ctx.game.settings.get("lancer", "tagConfig")?.[data.lid];
					this.name = cfg?.name ?? "...";
					this.description = cfg?.description ?? "Tag not found";
					this.hidden = cfg?.hidden ?? false;
				}
				get is_thrown() { return this.lid === "tg_thrown"; }
				get num_val() { const n = Number.parseInt(this.val, 10); return Number.isNaN(n) ? null : n; }
				tierVal() { return this.val; }
				save() { return { lid: this.lid, val: this.val }; }
				copy() { return new FakeLancerTag(this.save()); }
			}

			const fakeSettingsMap = new Map([["lancer.tagConfig", {}]]);
			ctx.game.settings.settings = fakeSettingsMap;
			ctx.game.settings.get = (ns, key) => {
				if (ns === "lancer" && key === "tagConfig") {
					return {
						tg_thrown: { lid: "tg_thrown", name: "投掷{VAL}", description: "可将武器投向{VAL}格内目标。", hidden: false },
						tg_knockback: { lid: "tg_knockback", name: "击退{VAL}", description: "命中击退{VAL}格。", hidden: false },
					};
				}
				if (ns === "lancer" && key === "tag_config") {
					throw new Error("lancer.tag_config is not a registered game setting");
				}
				return prevSettingsGet1211(ns, key);
			};

			const mkColWpn = (id, name, lid, size, range, tags) => {
				const tagObjs = tags.map(t => new FakeLancerTag(t));
				const prof = {
					type: "Melee",
					range: range.map(r => ({ ...r })),
					all_range: range.map(r => ({ ...r })),
					tags: tagObjs.map(t => t.copy()),
					all_tags: tagObjs.map(t => t.copy()),
					damage: [{ type: "Kinetic", val: size === "Main" ? "1d6" : "1d3+1" }],
				};
				return {
					id,
					uuid: `Actor.m_col_hunter.Item.${id}`,
					name,
					type: "mech_weapon",
					is_mech_weapon: () => true,
					currentProfile: () => prof,
					getTags: () => prof.all_tags,
					isLoading: () => false,
					isLimited: () => false,
					system: {
						lid,
						size,
						destroyed: false,
						selected_profile_index: 0,
						active_profile: prof,
						profiles: [prof],
						tags: tagObjs.map(t => t.copy()),
						all_tags: tagObjs.map(t => t.copy()),
					},
				};
			};

			const warPikeCol = mkColWpn("wp_pike", "刺枪", "mw_war_pike", "Main", [{ type: "Threat", val: 3 }], [{ lid: "tg_knockback", val: "1" }, { lid: "tg_thrown", val: "5" }]);
			const tacKnifeCol = mkColWpn("wp_tac", "战术匕首", "mw_tactical_knife", "Auxiliary", [{ type: "Threat", val: 1 }], [{ lid: "tg_thrown", val: "3" }]);
			const segKnifeCol = mkColWpn("wp_seg", "多段刀", "mw_segment_knife", "Auxiliary", [{ type: "Threat", val: 1 }], []);
			const foldKnifeCol = mkColWpn("wp_fold", "翘曲匕首", "mw_fold_knife", "Auxiliary", [{ type: "Threat", val: 1 }], []);

			const colFlags = {};
			const colPilot = {
				id: "p_col_hunter",
				uuid: "Actor.p_col_hunter",
				type: "pilot",
				is_pilot: () => true,
				itemTypes: { talent: [{ type: "talent", system: { lid: "t_hunter", curr_rank: 3 } }] },
				items: new FakeFoundryCollection([{ id: "tal_h", type: "talent", system: { lid: "t_hunter", curr_rank: 3 } }]),
			};
			const colMech = {
				id: "m_col_hunter",
				uuid: "Actor.m_col_hunter",
				name: "猎人纳尔逊",
				type: "mech",
				is_mech: () => true,
				isOwner: true,
				statuses: new Set(),
				items: new FakeFoundryCollection([warPikeCol, tacKnifeCol, segKnifeCol, foldKnifeCol]),
				getFlag: (ns, k) => colFlags[`${ns}.${k}`],
				setFlag: async (ns, k, v) => { colFlags[`${ns}.${k}`] = v; },
				system: {
					pilot: { value: colPilot },
					loadout: { frame: { value: { system: { lid: "mf_nelson" } } } },
				},
			};
			for (const w of colMech.items) { w.actor = colMech; w.parent = colMech; }

			// 1) 清空标签类缓存后，面对无 .flatMap() 的 Foundry EmbeddedCollection，resolveLancerTagClass 与 applyKnifeJugglerTags 必须零异常且构造真实 Tag 实例
			L.resetCachedTagClass();
			ok(typeof colMech.items.flatMap === "undefined", "测试夹具的 actor.items 正确模拟真实 Foundry EmbeddedCollection（无 flatMap 方法）");
			let knifeJugglerErr = null;
			try {
				L.applyKnifeJugglerTags(tacKnifeCol, colMech);
				L.applyKnifeJugglerTags(segKnifeCol, colMech);
				L.applyKnifeJugglerTags(foldKnifeCol, colMech);
			} catch (err) {
				knifeJugglerErr = err;
			}
			ok(
				!knifeJugglerErr
				&& tacKnifeCol.system.active_profile.all_tags.some(t => t instanceof FakeLancerTag && t.lid === "tg_thrown" && t.val === "5" && t.name === "投掷{VAL}")
				&& segKnifeCol.system.active_profile.all_tags.some(t => t instanceof FakeLancerTag && t.lid === "tg_thrown" && t.val === "5")
				&& foldKnifeCol.system.active_profile.all_tags.some(t => t instanceof FakeLancerTag && t.lid === "tg_thrown" && t.val === "5"),
				"真实 Foundry Collection（无 flatMap）下：猎人 II「匕首戏法」对战术匕首/多段刀/翘曲匕首注入投掷 5 不再崩溃，并正确复用 Tag 类与 tagConfig 译名"
			);

			// 2) 模拟真实 WeaponAttackFlow 步骤链（initAttackData -> setAttackTags -> printAttackCard）：刺枪与战术匕首/多段刀均能顺利完成冷缓存投掷流程并标记离手
			L.resetCachedTagClass();
			const selfTokC = { id: "tc_self", center: { x: 50, y: 50 }, actor: colMech, visible: true, document: { id: "tc_self", uuid: "Scene.sc.Token.tc_self", name: "猎人纳尔逊", disposition: 1 } };
			const enemyActC = { id: "a_ec", uuid: "Actor.a_ec", name: "斥候", type: "npc", statuses: new Set(), getFlag: () => undefined, system: { statuses: {} } };
			const enemyTokC = { id: "tc_enemy", center: { x: 550, y: 50 }, actor: enemyActC, visible: true, document: { id: "tc_enemy", uuid: "Scene.sc.Token.tc_enemy", name: "斥候", disposition: -1, actor: enemyActC } };
			enemyTokC.document.object = enemyTokC;
			ctx.canvas = {
				grid: {
					size: 100, distance: 1, isGridless: false,
					getOffset: pt => ({ i: Math.floor(pt.y / 100), j: Math.floor(pt.x / 100) }),
					getCenterPoint: off => ({ x: off.j * 100 + 50, y: off.i * 100 + 50 }),
					measurePath: ([a, b]) => ({ spaces: Math.round(Math.hypot(b.x - a.x, b.y - a.y) / 100) }),
				},
				tokens: { controlled: [selfTokC], placeables: [selfTokC, enemyTokC], get: id => (id === "tc_enemy" ? enemyTokC : id === "tc_self" ? selfTokC : null) },
			};
			ctx.fromUuidSync = u => {
				if (u === "Scene.sc.Token.tc_enemy") return enemyTokC.document;
				if (u === colMech.uuid) return colMech;
				for (const w of colMech.items) if (w.uuid === u) return w;
				return prevFromUuidSync1211?.(u);
			};
			ctx.game.user.targets = new Set([enemyTokC]);

			const stepsC = new Map([
				["initAttackData", async st => {
					st.data.attack_type = "Melee";
					st.data.acc_diff = {
						weapon: { melee: true, thrown: st.item.system.active_profile.all_tags.some(t => t.lid === "tg_thrown"), seeking: false },
						base: { accuracy: 0, difficulty: 0 },
						targets: [{ targetUuid: "Scene.sc.Token.tc_enemy", accuracy: 0, difficulty: 0, cover: 1 }],
					};
					return true;
				}],
				["setAttackTags", async st => { st.data.tags = [...st.item.system.active_profile.all_tags]; return true; }],
				["printAttackCard", async () => true],
			]);
			ctx.game.lancer = { flowSteps: stepsC, flows: new Map() };
			L.patchLancerFlows();

			// 重置战术匕首的 all_tags 为未升级态（模拟首次攻击冷启动）
			tacKnifeCol.system.active_profile.all_tags = [new FakeLancerTag({ lid: "tg_thrown", val: "3" })];
			tacKnifeCol.system.all_tags = [new FakeLancerTag({ lid: "tg_thrown", val: "3" })];
			const tacFlowState = { actor: colMech, item: tacKnifeCol, data: {} };
			const tacInitOk = await stepsC.get("initAttackData")(tacFlowState);
			const tacTagsOk = await stepsC.get("setAttackTags")(tacFlowState);
			ok(
				tacInitOk === true
				&& tacTagsOk === true
				&& tacFlowState.data.acc_diff.weapon.thrown === true
				&& tacFlowState.data.tags.some(t => t.lid === "tg_thrown" && t.val === "5"),
				"战术匕首冷启动执行 initAttackData + setAttackTags 不崩溃，正确识别 5 格远投并写入投掷 5 标签"
			);

			// 3) 右侧准度面板勾选非「投掷」复选框（如「精准」）不应错误冻结 manualThrownOverride；仅勾选「投掷（*）」时才锁定手动覆盖
			ctx.setTimeout = fn => { fn(); return 1; };
			const prevPicker1211 = log.settingValues["lancer-cn.targetPicker"];
			log.settingValues["lancer-cn.targetPicker"] = true;
			class WeaponAttackFlow {}
			const hudFlow = new WeaponAttackFlow();
			hudFlow.state = tacFlowState;
			tacFlowState.data.acc_diff.weapon.thrown = false;
			L.openTargetPicker(hudFlow);
			L.onHudZoneChange({
				target: {
					type: "checkbox",
					closest: sel => (sel === "#accdiff-hud" ? {} : sel === "label" ? { textContent: "精准 (+1)" } : null),
				},
			});
			ok(L.targetSession()?.manualThrownOverride === undefined || L.targetSession()?.manualThrownOverride === null, "在右侧面板勾选「精准 (+1)」不会误冻结投掷手动覆盖标记");
			tacFlowState.data.acc_diff.weapon.thrown = true;
			L.onHudZoneChange({
				target: {
					type: "checkbox",
					closest: sel => (sel === "#accdiff-hud" ? {} : sel === "label" ? { textContent: "投掷（*）" } : null),
				},
			});
			ok(L.targetSession()?.manualThrownOverride === true, "在右侧面板手动切换「投掷（*）」复选框才会写入 manualThrownOverride");
			L.closeTargetPicker(hudFlow, false);
			log.settingValues["lancer-cn.targetPicker"] = prevPicker1211;

			// 4) 猎人 III「蔑刃」若底层 flow.begin() 抛出异常，应自动回滚 usedHunterDisdainful 不浪费本轮次数
			class ThrowingFlow {
				async begin() { throw new Error("mock flow crash"); }
			}
			ctx.game.lancer.flows.set("WeaponAttackFlow", ThrowingFlow);
			let caughtDisdainErr = false;
			try { await L.triggerHunterDisdainful(colMech, tacKnifeCol.id); } catch { caughtDisdainErr = true; }
			ok(caughtDisdainErr && L.getCombatState(colMech).usedHunterDisdainful === false, "猎人 III「蔑刃」在攻击流程异常中断时自动回滚本轮已用标记");

			// 5) makeThrownTag 在仅注册 tagConfig（不注册 tag_config）且无 Tag 类时，正确读取中文配置不抛异常
			L.resetCachedTagClass();
			const fbTag = L.makeThrownTag(5, null);
			ok(fbTag.lid === "tg_thrown" && fbTag.val === "5" && fbTag.name === "投掷{VAL}" && fbTag.is_thrown === true, "makeThrownTag 优先读取真实设置键 tagConfig 并在回退对象中保留完整 Tag 接口");

			ctx.setTimeout = prevSetTimeout1211;
			ctx.fromUuidSync = prevFromUuidSync1211;
			ctx.game.user.targets = prevTargets1211;
			ctx.canvas = prevCanvas1211;
			ctx.game.settings.get = prevSettingsGet1211;
			ctx.game.settings.settings = prevSettingsMap1211;
			ctx.game.lancer = prevLancer1211;
		}

		// ---- v1.22.0 实桌四项修复回归测试：领袖领导骰全链路、角色表滚动位置锁定、原型武器受限计数、模因火花 NHP 数量绑定
		{
			const prevActors122 = ctx.game.actors;
			const prevCanvas122 = ctx.canvas;
			const prevTargets122 = ctx.game.user?.targets;
			const prevUsers122 = ctx.game.users;
			const prevSocket122 = ctx.game.socket;
			const prevChat122 = ctx.ChatMessage;
			const prevRoll122 = ctx.Roll;
			const prevFromUuidSync122 = ctx.fromUuidSync;
			const prevLancer122 = ctx.game.lancer;
			const prevDoc122 = ctx.document;
			const prevFoundry122 = ctx.foundry;
			const prevRAF122 = ctx.requestAnimationFrame;

			const emitted122 = [];
			const createdMsgs122 = [];
			const mockActors122 = new Map();
			const mockItems122 = new Map();

			ctx.game.socket = { emit: (ch, msg) => emitted122.push({ ch, msg }) };
			ctx.game.users = { activeGM: { isSelf: true } };
			ctx.game.actors = Object.assign([...mockActors122.values()], {
				get: id => mockActors122.get(id) ?? null,
				[Symbol.iterator]: () => mockActors122.values(),
			});
			ctx.fromUuidSync = u => {
				if (mockItems122.has(u)) return mockItems122.get(u);
				for (const a of mockActors122.values()) {
					if (a.uuid === u) return a;
					const it = (a.items ?? []).find(i => i?.uuid === u || i?.id === u);
					if (it) return it;
				}
				return null;
			};
			ctx.ChatMessage = {
				getSpeaker: o => ({ actor: o?.actor?.id ?? o?.actor?.name ?? "" }),
				create: async d => {
					const m = {
						id: `m122_${createdMsgs122.length + 1}`,
						...d,
						isAuthor: true,
						getFlag(ns, k) { return this.flags?.[ns]?.[k]; },
						async setFlag(ns, k, v) { (this.flags ||= {})[ns] ||= {}; this.flags[ns][k] = v; },
					};
					createdMsgs122.push(m);
					return m;
				},
			};

			const mkMech122 = (id, name, { isOwner = true, pilot = null, items = [], hp = 12, limitedBonus = 0 } = {}) => {
				const flags = {};
				const m = {
					id, uuid: `Actor.${id}`, name, type: "mech", is_mech: () => true, isOwner, hasPlayerOwner: true,
					flags, items,
					statuses: new Set(),
					system: {
						pilot: { value: pilot, id: pilot?.id ?? null },
						hp: { value: hp, max: hp },
						overshield: { value: 0 },
						heat: { value: 0, max: 6 },
						burn: 0,
						armor: 1,
						structure: { value: 4, max: 4 },
						stress: { value: 4, max: 4 },
						loadout: { limited_bonus: limitedBonus, systems: items.filter(i => i.type === "mech_system").map(i => ({ id: i.id, value: i })) },
					},
					getFlag(ns, k) { return this.flags?.[ns]?.[k]; },
					async setFlag(ns, k, v) { (this.flags ||= {})[ns] ||= {}; this.flags[ns][k] = v; },
					async unsetFlag(ns, k) { if (this.flags?.[ns]) delete this.flags[ns][k]; },
					async update(patch) {
						for (const [k, v] of Object.entries(patch ?? {})) {
							if (k === "system.hp.value") this.system.hp.value = v;
							if (k === "system.burn") this.system.burn = v;
						}
					},
					reset() { this._resetCalls = (this._resetCalls || 0) + 1; },
					sheet: { rendered: false, render() { this._renders = (this._renders || 0) + 1; } },
				};
				for (const it of items) {
					it.actor = m;
					it.parent = m;
					if (it.uuid) mockItems122.set(it.uuid, it);
				}
				mockActors122.set(id, m);
				return m;
			};

			// 1) 领袖天赋（t_leader）：默认初始化 3/5/6（绕过上游 ctr_leader default_value: 0）、发放给队友、禁止重复/自有骰时禁用、+1 准度 / R3 +1d6 伤害 / R3 -1d6 减伤、自由动作归还、休息回 1、场景结束清除队友领导骰
			const makeLeaderTalent = (rank, ctrVal = 0, ctrMax = 6) => {
				const t = {
					id: `tl_${rank}_${Math.random().toString(36).slice(2, 6)}`,
					type: "talent",
					is_talent: () => true,
					isOwner: true,
					system: {
						lid: "t_leader",
						curr_rank: rank,
						counters: [{ lid: "ctr_leader", name: "领导骰", value: ctrVal, min: 0, max: ctrMax }],
					},
					async update(u) {
						if (u["system.counters"]) this.system.counters = u["system.counters"];
					},
				};
				return t;
			};

			const ldrTalent1 = makeLeaderTalent(1, 0, 6);
			const ldrPilot1 = { id: "p_ldr1", type: "pilot", is_pilot: () => true, isOwner: true, items: [ldrTalent1], itemTypes: { talent: [ldrTalent1] }, system: { active_mech: { value: null } } };
			const ldrMech1 = mkMech122("m_ldr1", "指挥官一号", { pilot: ldrPilot1 });
			ldrPilot1.system.active_mech.value = ldrMech1;
			ldrTalent1.actor = ldrPilot1;
			ldrTalent1.parent = ldrPilot1;

			ok(L.getTalentDie(ldrMech1, "leader") === 3, "领袖 I 原生 ctr_leader.value 为 0 且未记录 flag 时，自动初始化为 3 颗领导骰");
			await L.syncLeaderCounter(ldrMech1);
			ok(
				ldrTalent1.system.counters[0].value === 3 && ldrTalent1.system.counters[0].max === 3 && ldrMech1.flags["lancer-cn"]?.talentDice?.leader === 3,
				"syncLeaderCounter 将领袖 I 的 talentDice 与 ctr_leader 同步为 3/3"
			);

			// 升级至领袖 III（R1→R3）：自动补增上限至 6 并同步计数器
			ldrTalent1.system.curr_rank = 3;
			await L.syncLeaderCounter(ldrMech1);
			ok(
				L.getTalentDie(ldrMech1, "leader") === 6 && ldrTalent1.system.counters[0].max === 6 && ldrTalent1.system.counters[0].value === 6,
				"领袖升级至 III 级后，领导骰自动增至 6/6 并同步更新 ctr_leader 上限"
			);

			// 消耗至 0 颗后不再被误回满，且休息可回 1 颗
			await L.setTalentDie(ldrMech1, "leader", 0);
			await L.syncLeaderCounter(ldrMech1);
			ok(L.getTalentDie(ldrMech1, "leader") === 0, "手动/消耗至 0 颗领导骰后 syncLeaderCounter 保持为 0 不误回满");
			await L.restRecoverLeaderDie(ldrMech1);
			ok(L.getTalentDie(ldrMech1, "leader") === 1, "领袖剩余 0 颗领导骰时点击休息回复 1 颗");
			await L.setTalentDie(ldrMech1, "leader", 6);

			// 发放领导骰给队友（支持跨玩家 GM socket）
			const allyMech122 = mkMech122("m_ally122", "突击队友", { isOwner: false });
			ctx.canvas = { tokens: { placeables: [
				{ id: "tok_l1", name: "指挥官一号", actor: ldrMech1, document: { uuid: ldrMech1.uuid, disposition: 1 } },
				{ id: "tok_a1", name: "突击队友", actor: allyMech122, document: { uuid: allyMech122.uuid, disposition: 1 } },
			] } };
			emitted122.length = 0;
			const giveRes = await L.giveLeaderDie(ldrMech1, allyMech122, { order: "集火重甲" });
			ok(giveRes?.ok === true && L.getTalentDie(ldrMech1, "leader") === 5, "向队友发放领导骰后领袖剩余骰数减 1（6→5）");
			const setRecSock = emitted122.find(e => e.msg?.action === "setReceivedLeaderDie");
			ok(Boolean(setRecSock && setRecSock.msg.payload?.leaderRank === 3 && setRecSock.msg.payload?.order === "集火重甲"), "跨玩家发放领导骰时通过 GM socket 同步至队友机甲");
			// 模拟 GM 端接收 socket 写入队友机甲
			allyMech122.isOwner = true;
			await L.handleModuleSocketMessage(setRecSock.msg);
			ok(L.getReceivedLeaderDie(allyMech122)?.fromName === "指挥官一号" && L.getReceivedLeaderDie(allyMech122)?.leaderRank === 3, "GM 处理 setReceivedLeaderDie 后队友机甲正确持有来自领袖 III 的领导骰");
			// 禁止向已持有领导骰的队友重复发放
			const dupGive = await L.giveLeaderDie(ldrMech1, allyMech122, { order: "重复" });
			ok(dupGive === false && L.getTalentDie(ldrMech1, "leader") === 5, "队友已持有领导骰时禁止重复发放且不扣减领袖骰数");

			// 队友机甲战术栏展示 +1 准度、R3 +1d6 伤害、-1d6 减伤与归还按钮
			const allyBarHtml = L.renderTalentControlHTML(allyMech122);
			ok(
				allyBarHtml.includes("领导骰（来自 指挥官一号") && allyBarHtml.includes("leaderArm:acc") && allyBarHtml.includes("leaderArm:dmg") && allyBarHtml.includes("leaderReduceDmg") && allyBarHtml.includes("leaderReturn"),
				"即使队友无其他天赋，收到领袖 III 领导骰后机甲战术栏也渲染 +1 准度、+1d6 伤害、-1d6 减伤与归还按钮"
			);

			// 另一名自身还有领导骰的队友：禁止使用他人领导骰，但仍可归还
			const otherLdrT = makeLeaderTalent(1, 0, 6);
			const otherLdrP = { id: "p_ldr2", type: "pilot", is_pilot: () => true, isOwner: true, items: [otherLdrT], itemTypes: { talent: [otherLdrT] }, system: { active_mech: { value: null } } };
			const otherLdrM = mkMech122("m_ldr2", "副队长", { pilot: otherLdrP });
			otherLdrP.system.active_mech.value = otherLdrM;
			await L.giveLeaderDie(ldrMech1, otherLdrM, { order: "掩护" });
			ok(L.canUseReceivedLeaderDie(otherLdrM).ok === false && await L.armReceivedLeaderDie(otherLdrM, "acc") === false, "自身仍有剩余领导骰时不能使用来自其他角色的领导骰");
			// 归还领导骰（跨玩家 GM socket 回退至领袖池）
			ldrMech1.isOwner = false;
			emitted122.length = 0;
			const retOk = await L.returnLeaderDie(otherLdrM);
			const retSock = emitted122.find(e => e.msg?.action === "returnLeaderDie");
			ok(retOk === true && !L.getReceivedLeaderDie(otherLdrM) && Boolean(retSock), "即使自身有领导骰无法使用他人骰子，仍可以自由动作归还并通过 GM socket 退回");
			ldrMech1.isOwner = true;
			await L.handleModuleSocketMessage(retSock.msg);
			ok(L.getTalentDie(ldrMech1, "leader") === 5, "GM 处理 returnLeaderDie 后领袖领导骰数量正确 +1（4→5）");

			// 队友预激活 +1 准度：注入攻击/科技/技能检定，取消时不消耗，出卡后消耗
			const flowSteps122 = new Map([
				["initAttackData", async () => true],
				["printAttackCard", async () => true],
				["initTechAttackData", async () => true],
				["printTechAttackCard", async () => true],
				["initStatRollData", async () => true],
				["printStatRollCard", async () => true],
				["setDamageTags", async () => true],
				["printDamageCard", async () => true],
			]);
			ctx.game.lancer = { flowSteps: flowSteps122, flows: new Map() };
			L.patchLancerFlows();
			await L.armReceivedLeaderDie(allyMech122, "acc");
			const atkSt122 = { actor: allyMech122, item: null, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [] } } };
			await flowSteps122.get("initAttackData")(atkSt122, {});
			ok(atkSt122.data.acc_diff.base.accuracy === 1 && Boolean(L.getReceivedLeaderDie(allyMech122)), "预激活领导骰 +1 准度在 initAttackData 正确加 +1 准度，且确认出卡前未提前消耗（取消安全）");
			await flowSteps122.get("printAttackCard")(atkSt122, {});
			ok(!L.getReceivedLeaderDie(allyMech122), "攻击卡实际输出后自动消耗队友持有的领导骰");

			// 科技攻击与技能检定同样消费预激活的领导骰 +1 准度
			await L.giveLeaderDie(ldrMech1, allyMech122, { order: "科技入侵" });
			await L.armReceivedLeaderDie(allyMech122, "acc");
			const techSt122 = { actor: allyMech122, item: null, data: { attack_type: "Tech", acc_diff: { base: { accuracy: 0, difficulty: 0 }, targets: [] } } };
			await flowSteps122.get("initTechAttackData")(techSt122, {});
			ok(techSt122.data.acc_diff.base.accuracy === 1 && Boolean(L.getReceivedLeaderDie(allyMech122)), "预激活领导骰 +1 准度在 initTechAttackData 生效且取消安全");
			await flowSteps122.get("printTechAttackCard")(techSt122, {});
			ok(!L.getReceivedLeaderDie(allyMech122), "科技攻击卡输出后自动消耗领导骰");

			await L.giveLeaderDie(ldrMech1, allyMech122, { order: "机动" });
			await L.armReceivedLeaderDie(allyMech122, "acc");
			const statSt122 = { actor: allyMech122, item: null, data: { path: "system.agi", title: "敏捷检定", acc_diff: { base: { accuracy: 0, difficulty: 0 } } } };
			await flowSteps122.get("initStatRollData")(statSt122, {});
			ok(statSt122.data.acc_diff.base.accuracy === 1 && Boolean(L.getReceivedLeaderDie(allyMech122)), "预激活领导骰 +1 准度在 initStatRollData 生效且取消安全");
			await flowSteps122.get("printStatRollCard")(statSt122, {});
			ok(!L.getReceivedLeaderDie(allyMech122), "技能检定卡输出后自动消耗领导骰");

			// R3 预激活 +1d6 额外伤害
			await L.giveLeaderDie(ldrMech1, allyMech122, { order: "猛攻" });
			await L.armReceivedLeaderDie(allyMech122, "dmg");
			const dmgSt122 = { actor: allyMech122, item: null, data: { attack_type: "Melee", damage: [{ type: "Kinetic", val: "1d6" }], bonus_damage: [], hit_results: [] } };
			await flowSteps122.get("setDamageTags")(dmgSt122, {});
			ok(dmgSt122.data.bonus_damage.some(b => b.val === "1d6") && Boolean(L.getReceivedLeaderDie(allyMech122)), "领袖 III 领导骰预激活 +1d6 伤害正确注入 bonus_damage 且取消安全");
			await flowSteps122.get("printDamageCard")(dmgSt122, {});
			ok(!L.getReceivedLeaderDie(allyMech122), "伤害卡输出后自动消耗 R3 领导骰");

			// R3 -1d6 减伤（roll 1d6 = 4，预览与实际结算减 4 点伤；含伤害卡内联 leaderDamageReduction）
			await L.giveLeaderDie(ldrMech1, allyMech122, { order: "防守" });
			ctx.Roll = class { constructor(f) { this.formula = f; } async evaluate() { this.total = 4; return this; } async toMessage() {} };
			const redRes = await L.useLeaderDieReduceDamage(allyMech122);
			ok(redRes?.ok === true && redRes.amount === 4 && !L.getReceivedLeaderDie(allyMech122), "领袖 III 领导骰减伤掷出 1d6=4 并消耗领导骰");
			const redPrev = L.previewDamageCalc(allyMech122, [{ type: "Kinetic", amount: 8 }], { multiple: 1, ap: false, paracausal: false });
			ok(redPrev.hpLoss === 3 && redPrev.notes.includes("领导骰 -4"), `领导骰 -4 正确参与伤害预览计算（8 - 1 护甲 - 4 领导骰 = 3 HP，实际 ${redPrev.hpLoss}）`);

			// 发放领导骰聊天卡（leaderDieCard）渲染队友一键归还按钮
			const ldrCardMsg = createdMsgs122.find(m => m.flags?.["lancer-cn"]?.leaderDieCard);
			await L.giveLeaderDie(ldrMech1, allyMech122, { order: "归还测试" });
			const latestLdrCard = createdMsgs122.at(-1);
			const chatInserted = [];
			const mockChatRoot = {
				querySelector: s => (s === ".message-content" ? { insertAdjacentHTML: (_p, h) => chatInserted.push(h), querySelector: () => ({ addEventListener: () => {} }) } : null),
			};
			L.onRenderChatMessage(latestLdrCard, mockChatRoot);
			ok(
				Boolean(ldrCardMsg) && chatInserted.some(h => h.includes("data-lancer-cn-leader-return") && h.includes("自由动作归还领导骰")),
				"发放领导骰聊天卡渲染队友一键「自由动作归还领导骰」按钮"
			);
			await L.returnLeaderDie(allyMech122, { message: latestLdrCard });
			ok(latestLdrCard.flags["lancer-cn"].leaderDieCard.status === "returned", "归还领导骰后聊天卡标记为 returned");

			// 场景结束：清除队友未用完的领导骰，保留领袖自身未用完的领导骰
			await L.giveLeaderDie(ldrMech1, allyMech122, { order: "留存" });
			const ldrBeforeEnd = L.getTalentDie(ldrMech1, "leader");
			await L.resetSceneTalentState(allyMech122);
			await L.resetSceneTalentState(ldrMech1);
			ok(!L.getReceivedLeaderDie(allyMech122) && L.getTalentDie(ldrMech1, "leader") === ldrBeforeEnd, "场景结束清除队友持有的领导骰，领袖自身剩余领导骰跨场景保留");

			// 2) 角色表 / 物品表滚动位置锁定：保存/恢复 .window-content & .scroll-body、渲染期间屏蔽伪滚动事件、onTalentItemChanged 不在普通计数器更新时整表 reset、needsManualSheetRefresh 防重复重绘
			const mkScrollEl = (sel, initTop = 0) => {
				const listeners = {};
				return {
					scrollTop: initTop,
					scrollLeft: 0,
					matches: s => s === sel,
					addEventListener: (ev, fn) => { (listeners[ev] ||= []).push(fn); },
					fire: ev => (listeners[ev] || []).forEach(fn => fn()),
				};
			};
			const winContent = mkScrollEl(".window-content", 340);
			const scrollBody = mkScrollEl(".scroll-body", 180);
			let activeTab122 = "loadout";
			const winEl122 = {
				closest: s => (s.includes(".window-app") ? winEl122 : null),
				matches: () => false,
				addEventListener: () => {},
				querySelector: s => {
					if (s.includes("data-tab") && s.includes("active")) return { dataset: { tab: activeTab122 } };
					if (s === ".window-content") return winContent;
					if (s === ".scroll-body") return scrollBody;
					return null;
				},
			};
			const mockSheetApp = {
				appId: 77,
				rendered: true,
				options: { classes: ["lancer", "sheet", "actor", "mech"] },
				element: [winEl122],
			};
			L.bindSheetScrollTracker(mockSheetApp, winEl122);
			L.captureSheetScroll(mockSheetApp, winEl122);
			// 模拟重绘时容器被重置或被浏览器锚定推到底部
			winContent.scrollTop = 999;
			scrollBody.scrollTop = 0;
			let rafCb = null;
			ctx.requestAnimationFrame = fn => { rafCb = fn; return 1; };
			L.restoreSheetScroll(mockSheetApp, winEl122);
			ok(winContent.scrollTop === 340 && scrollBody.scrollTop === 180, "restoreSheetScroll 同步恢复 .window-content (340) 与 .scroll-body (180) 的滚动位置");
			winContent.scrollTop = 700;
			if (rafCb) rafCb();
			ok(winContent.scrollTop === 340, "下一帧 rAF 保护再次纠偏布局后的滚动漂移");

			// 测试 _render 包装：渲染期间触发的伪 scroll 事件不得覆盖已保存位置，渲染完毕自动还原
			class MockActorSheet122 {
				async _render() {
					winContent.scrollTop = 920;
					winContent.fire("scroll"); // 模拟 DOM 替换时的伪 scroll 事件
				}
			}
			ctx.foundry = { ...(prevFoundry122 ?? {}), appv1: { sheets: { ActorSheet: MockActorSheet122 } } };
			L.patchSheetScrollPreservation();
			const shInst = Object.assign(new MockActorSheet122(), { rendered: true, options: { classes: ["lancer", "sheet"] }, element: [winEl122] });
			L.bindSheetScrollTracker(shInst, winEl122);
			winContent.scrollTop = 260;
			winContent.fire("scroll");
			await shInst._render(false);
			ok(winContent.scrollTop === 260, "_render 包装在渲染期屏蔽伪 scroll 并在重绘结束后精确还原 scrollTop (260)");

			// onTalentItemChanged：仅修改 counters 时不触发机甲 reset() 与重复重绘，仅升级 curr_rank 时触发
			ldrMech1._resetCalls = 0;
			ldrMech1.sheet.rendered = true;
			ldrMech1.sheet._renders = 0;
			L.onTalentItemChanged(ldrTalent1, { system: { counters: [{ lid: "ctr_leader", value: 2, max: 6 }] } });
			ok(ldrMech1._resetCalls === 0 && ldrMech1.sheet._renders === 0, "onTalentItemChanged 在仅更新天赋计数器时不触发机甲整表 reset 与重复重绘");
			L.onTalentItemChanged(ldrTalent1, { system: { curr_rank: 3 } });
			ok(ldrMech1._resetCalls === 1 && ldrMech1.sheet._renders === 1, "onTalentItemChanged 在天赋等级变化时正常重算衍生属性并刷新");
			ldrMech1.apps = { 77: ldrMech1.sheet };
			ldrMech1.sheet.appId = 77;
			ok(L.needsManualSheetRefresh(ldrMech1) === false, "当角色表已注册在 actor.apps 中时 needsManualSheetRefresh 返回 false 避免二次重绘");
			ldrMech1.apps = {};
			ok(L.needsManualSheetRefresh(ldrMech1) === true, "当角色表未注册在 actor.apps 中时 needsManualSheetRefresh 返回 true 兜底刷新");

			// 3) 原型武器（mw_prototype_2）掷骰式受限计数：未掷前无 .limited-card 时自动注入掷骰按钮、掷骰后显示 +/- 与剩余计数、文字内受限公式点击直达 rollLimited
			const protoWpn122 = {
				id: "wp_proto2",
				uuid: "Actor.m_proto.Item.wp_proto2",
				documentName: "Item",
				type: "mech_weapon",
				name: "原型武器 II",
				flags: {},
				system: {
					lid: "mw_prototype_2",
					uses: { value: 0, max: 0 },
					active_profile: { all_tags: [{ is_limited: true, lid: "tg_limited", val: "1d6+2" }] },
				},
				getTags() { return this.system.active_profile.all_tags; },
				getFlag(ns, k) { return this.flags?.[ns]?.[k]; },
				async update(u) {
					if (`flags.lancer-cn.limitedRoll` in u) {
						(this.flags["lancer-cn"] ||= {}).limitedRoll = u["flags.lancer-cn.limitedRoll"];
					}
					if ("system.uses" in u) {
						this.system.uses.value = u["system.uses"];
						this.system.uses.max = L.diceLimitedMax(this);
					}
				},
			};
			const protoMech122 = mkMech122("m_proto", "DF-1A", { items: [protoWpn122], limitedBonus: 2 });
			// 构造未掷骰前无 .limited-card 的武器 DOM 骨架
			const injectedHtml = [];
			const flexRowMock = { insertAdjacentHTML: (_pos, html) => injectedHtml.push(html) };
			const wpnElMock = {
				dataset: { uuid: protoWpn122.uuid },
				querySelector: s => (s === ".lancer-body > .flexrow, .flexrow" ? flexRowMock : null),
			};
			const sheetRootMock = {
				querySelectorAll: s => (s.includes(".set[data-uuid*='Item']") ? [wpnElMock] : []),
				querySelector: () => null,
			};
			L.enhanceDiceLimitedElements(sheetRootMock, protoMech122);
			ok(
				injectedHtml.some(h => h.includes("lancer-cn-dice-limited") && h.includes("掷 1d6+2") && h.includes(protoWpn122.uuid)),
				"原型武器未掷受限前即便系统隐藏了 .limited-card，模组仍自动注入「受限：未掷」与「掷 1d6+2」按钮"
			);
			ok(await L.adjustLimitedUses(protoWpn122, -1) === null, "未掷受限次数前手动减次返回 null 并提示先掷骰");
			ctx.Roll = class { constructor(f) { this.formula = f; } async evaluate() { this.total = 5; return this; } async toMessage() {} };
			const rolledMax = await L.rollLimited(protoWpn122);
			ok(rolledMax === 7 && protoWpn122.system.uses.value === 7 && L.diceLimitedMax(protoWpn122) === 7, "原型武器掷出 1d6+2=5 且机甲受限加值 +2 时，上限与剩余次数记为 7");
			ok(await L.adjustLimitedUses(protoWpn122, -1) === 6 && protoWpn122.system.uses.value === 6, "adjustLimitedUses(-1) 正确将剩余次数从 7 扣减至 6");
			ok(await L.adjustLimitedUses(protoWpn122, 5) === 7 && protoWpn122.system.uses.value === 7, "adjustLimitedUses(+5) 正确钳制在受限上限 7 不溢出");
			// 掷骰后再次渲染：注入 - / 7 / 7 / + 与重掷按钮
			injectedHtml.length = 0;
			L.enhanceDiceLimitedElements(sheetRootMock, protoMech122);
			ok(
				injectedHtml.some(h => h.includes("7 / 7") && h.includes('data-lancer-cn-limited-step="-1"') && h.includes('data-lancer-cn-limited-step="1"')),
				"原型武器掷出受限次数后，卡片上清晰显示剩余次数「7 / 7」与 - / + 快捷计数按钮"
			);
			// 点击说明文字里的「1d6+2」（含「受限」上下文）自动走 rollLimited
			ctx.Roll = class { constructor(f) { this.formula = f; } async evaluate() { this.total = 6; return this; } async toMessage() {} };
			const linkEl = {
				dataset: { formula: "1d6+2" },
				closest: s => {
					if (s === ".lancer-cn-roll") return linkEl;
					if (s === "[data-uuid]") return { dataset: { uuid: protoWpn122.uuid } };
					if (s.includes(".effect-text")) return { textContent: "此外，每次全面维修时，重新掷1d6+2决定这武器的受限次数" };
					return null;
				},
			};
			L.onDiceClick({ target: linkEl, preventDefault() {}, stopPropagation() {} });
			await new Promise(r => setTimeout(r, 10));
			ok(protoWpn122.getFlag("lancer-cn", "limitedRoll") === 6 && protoWpn122.system.uses.value === 8, "点击原型武器说明文字里的「1d6+2」受限公式直接触发 rollLimited 并更新剩余次数（6+2=8）");

			// 原型武器独立物品表（onRenderItemSheet）同样注入受限掷骰与剩余计数栏
			const itemSheetInserted = [];
			const itemStatusRow = { insertAdjacentHTML: (_p, h) => itemSheetInserted.push(h) };
			const itemRootMock = {
				querySelector: s => (s === ".sheet-body" ? itemStatusRow : null),
				querySelectorAll: s => (s === ".card .lancer-header" ? [{ textContent: "STATUS", parentElement: { querySelector: () => itemStatusRow } }] : []),
			};
			L.onRenderItemSheet({ item: protoWpn122, element: [itemRootMock] }, itemRootMock);
			ok(
				itemSheetInserted.some(h => h.includes("8 / 8") && h.includes('data-lancer-cn-limited-step="-1"')),
				"打开原型武器独立物品表（ItemSheet）时同样注入受限掷骰与 +/- 剩余计数控件"
			);

			// 4) 偶像破坏者「模因火花」伤害绑定机甲内 NHP 数量（覆盖 TALENT :: 偶像破坏者 1 无 uuid 卡片、不稳定 NHP 卡片、侍从级 NHP 无 tg_no_cascade 正常计入、动态点击重算与战术栏快捷按钮）
			const icoPilot122 = {
				id: "p_ico122", type: "pilot", is_pilot: () => true, isOwner: true,
				items: [
					{ id: "ti1", type: "talent", system: { lid: "t_iconoclast", curr_rank: 3 } },
					{ id: "tt1", type: "talent", system: { lid: "t_technophile", curr_rank: 1 } },
				],
				itemTypes: {
					talent: [
						{ id: "ti1", type: "talent", system: { lid: "t_iconoclast", curr_rank: 3 } },
						{ id: "tt1", type: "talent", system: { lid: "t_technophile", curr_rank: 1 } },
					],
				},
				system: { active_mech: { value: null } },
			};
			const icoMech122 = mkMech122("m_ico122", "赫尔墨斯", {
				pilot: icoPilot122,
				items: [
					{ id: "nhp_un", type: "mech_system", name: "不稳定 NHP", system: { lid: "ms_iconoclast", type: "AI", tags: [{ lid: "tg_unique" }] } },
					{ id: "nhp_os", type: "mech_system", name: "欧西里斯级 NHP", system: { lid: "ms_osiris_class_nhp", type: "AI", tags: [{ lid: "tg_ai" }] } },
					{ id: "nhp_sv", type: "mech_system", name: "侍从级 NHP", system: { lid: "ms_technophile_1", type: "AI", tags: [{ lid: "tg_ai" }, { lid: "tg_unique" }] } },
					{ id: "ai_cc2", type: "mech_system", name: "COMP/CON", system: { lid: "ms_comp_con_class_assistant_unit", type: "AI", tags: [{ lid: "tg_ai" }, { lid: "tg_no_cascade" }] } },
					{ id: "ai_ent", type: "mech_system", name: "纠缠共意识装置", system: { lid: "ms_entangled_co-consciousness_rig", type: "AI", tags: [{ lid: "tg_ai" }] } },
				],
			});
			icoPilot122.system.active_mech.value = icoMech122;

			const nhpList122 = L.listMechNHPs(icoMech122);
			ok(
				nhpList122.count === 3 && nhpList122.names.includes("不稳定 NHP") && nhpList122.names.includes("欧西里斯级 NHP") && nhpList122.names.includes("侍从级 NHP"),
				`listMechNHPs 正确计入不稳定 NHP、欧西里斯与不带 tg_no_cascade 的侍从级 NHP（共 3 个），排除 COMP/CON 与纠缠共意识装置（实际：${nhpList122.count}）`
			);

			// 复现真实日志「// TALENT :: 偶像破坏者 1 // 海侵」（无 data-uuid，发言者为机甲或驾驶员）
			const realLogCard = {
				id: "msg_hermes_log",
				speaker: { actor: icoMech122.id },
				content: `<div class="card clipped-bot"><div class="lancer-header lancer-talent">// TALENT :: 偶像破坏者 1 //</div><span class="major">海侵</span><div class="effect-text">你可以选择为你的机甲装备一个 不稳定 NHP 系统。模因火花：对射程3内的一个角色造成 1 AP 能量伤害。你的机甲上每有一个未被摧毁的 NHP（包括这个），火花就造成 +1 伤害。</div></div>`,
				getFlag: () => undefined,
			};
			const realLogInfo = L.analyzeCard(realLogCard, null);
			ok(
				realLogInfo?.nonAttackDamage?.memeticSpark === true && realLogInfo.nonAttackDamage.damage?.[0]?.val === "4" && realLogInfo.nonAttackDamage.ap === true,
				`复现真实日志「TALENT :: 偶像破坏者 1 // 海侵」（无 data-uuid）绑定机甲 3 NHP = 4 点穿甲能量（不再误打 1 点，实际：${realLogInfo?.nonAttackDamage?.damage?.[0]?.val}）`
			);

			// Rank 2「内化火花」仍保持固定 2 点穿甲能量（不被模因火花误覆盖）
			const r2SparkCard = {
				id: "msg_r2_spark",
				speaker: { actor: icoMech122.id },
				content: `<div class="card clipped-bot"><div class="lancer-header lancer-primary">// 内化火花 //</div><div class="effect-text">投射出线形3的闪电弧。线形内你所选的角色受到 2 AP 能量伤害。</div></div>`,
				getFlag: () => undefined,
			};
			const r2Info = L.analyzeCard(r2SparkCard, null);
			ok(r2Info?.nonAttackDamage?.damage?.[0]?.val === "2" && !r2Info?.nonAttackDamage?.memeticSpark, "偶像破坏者 II「内化火花」保持固定 2 点穿甲能量，不被模因火花公式误覆盖");

			// Rank 3「超然」卡含「模因火花获得 +4 伤害」与「超然骰」，不被误判为模因火花出伤卡
			const r3Card = {
				id: "msg_r3_trans",
				speaker: { actor: icoMech122.id },
				content: `<div class="card clipped-bot"><div class="lancer-header lancer-talent">// TALENT :: 偶像破坏者 3 //</div><div class="effect-text">获得超然骰：一个从 3 开始的 d3。模因火花获得 +4 伤害和 +5 射程。</div></div>`,
				getFlag: () => undefined,
			};
			ok(!L.analyzeCard(r3Card, null)?.nonAttackDamage?.memeticSpark, "偶像破坏者 III「超然」说明卡不被误识别为模因火花出伤卡");

			// 动态重算：当欧西里斯 NHP 被摧毁后，点击先前已发出的模因火花卡片仍按实时 2 NHP = 3 点伤害结算；激活超然后变为 3+4 = 7 点
			let capturedDmgFlowArgs = null;
			class MockDmgFlow122 {
				constructor(_u, d) { capturedDmgFlowArgs = d; this.state = { data: d }; }
				async begin() { return true; }
			}
			ctx.game.lancer.flows.set("DamageRollFlow", MockDmgFlow122);
			icoMech122.items[1].system.destroyed = true; // 欧西里斯损毁 → 剩 2 NHP
			await L.rollNonAttackDamage(realLogCard, realLogInfo);
			ok(capturedDmgFlowArgs?.damage?.[0]?.val === "3" && capturedDmgFlowArgs?.ap === true, `rollNonAttackDamage 点击时实时重算 NHP 数量（损毁 1 个后 1+2=3 AP 能量，实际：${capturedDmgFlowArgs?.damage?.[0]?.val}）`);
			await L.setCombatState(icoMech122, { transcendActive: true });
			await L.rollNonAttackDamage(realLogCard, realLogInfo);
			ok(capturedDmgFlowArgs?.damage?.[0]?.val === "7", `激活「超然」后模因火花实时结算 1+2+4=7 AP 能量（实际：${capturedDmgFlowArgs?.damage?.[0]?.val}）`);

			// 机甲战术栏直出「⚡ 模因火花」快捷按钮
			const icoBarHtml = L.renderTalentControlHTML(icoMech122);
			ok(
				icoBarHtml.includes('data-lancer-cn-talent-act="memeticSpark"') && icoBarHtml.includes("7 AP 能量") && icoBarHtml.includes("2 NHP"),
				"机甲战术栏直接显示实时绑定 NHP 数量与超然状态的「⚡ 模因火花」快捷按钮"
			);

			// 5) 彗尾蛾（mf_ext_comet_moth）核心主动「天眼」：场景持续非瞬发、按感应距离与严格相对高度过滤、强化按科技动作校验受扰而敌方锁定为直接施加
			ok(
				L.CP_PROFILES.mf_ext_comet_moth?.label === "天眼" && !L.CP_PROFILES.mf_ext_comet_moth?.instant,
				"彗尾蛾核心主动「天眼」名称校准为「天眼」且为场景持续状态（非 instant）"
			);
			const makeStatusActor122 = (id, name, { statuses = [], sensorRange = 10, frameLid = null } = {}) => {
				const stSet = new Set(statuses);
				const a = {
					id, uuid: `Actor.${id}`, name, type: "mech", is_mech: () => true, isOwner: true,
					statuses: stSet,
					items: frameLid ? [{ type: "frame", system: { lid: frameLid } }] : [],
					system: { sensor_range: sensorRange, loadout: { frame: { value: frameLid ? { system: { lid: frameLid } } : null } } },
					flags: {},
					getFlag(ns, k) { return this.flags?.[ns]?.[k]; },
					async setFlag(ns, k, v) { (this.flags ||= {})[ns] ||= {}; this.flags[ns][k] = v; },
					async toggleStatusEffect(sid, { active }) {
						if (active) stSet.add(sid);
						else stSet.delete(sid);
					},
				};
				mockActors122.set(id, a);
				return a;
			};
			const cmSelf = makeStatusActor122("m_cm_self", "彗尾蛾", { sensorRange: 10, frameLid: "mf_ext_comet_moth" });
			const cmAllyLow = makeStatusActor122("m_cm_a1", "下方友军");
			const cmAllyJam = makeStatusActor122("m_cm_a2", "受扰友军", { statuses: ["jammed"] });
			const cmAllySameElev = makeStatusActor122("m_cm_a3", "同高友军");
			const cmAllyFar = makeStatusActor122("m_cm_a4", "超感应友军");
			const cmFoeLow = makeStatusActor122("m_cm_f1", "下方敌军");
			const cmFoeHigh = makeStatusActor122("m_cm_f2", "高空敌军");
			const cmNeutralLow = makeStatusActor122("m_cm_n1", "中立单位");
			const mkTok122 = (id, a, gx, elev, disp) => ({
				id, name: a.name, actor: a,
				x: gx * 100, y: 0, center: { x: gx * 100 + 50, y: 50 },
				document: { uuid: a.uuid, elevation: elev, disposition: disp, width: 1, height: 1 },
			});
			ctx.canvas = {
				grid: {
					size: 100, distance: 1, type: 1,
					measurePath: ([p, q]) => ({ spaces: Math.round(Math.hypot((q.x ?? 0) - (p.x ?? 0), (q.y ?? 0) - (p.y ?? 0)) / 100) }),
				},
				tokens: {
					placeables: [
						mkTok122("t_cm_s", cmSelf, 0, 3, 1),
						mkTok122("t_cm_a1", cmAllyLow, 3, 0, 1),
						mkTok122("t_cm_a2", cmAllyJam, 4, 1, 1),
						mkTok122("t_cm_a3", cmAllySameElev, 2, 3, 1),
						mkTok122("t_cm_a4", cmAllyFar, 15, 0, 1),
						mkTok122("t_cm_f1", cmFoeLow, 5, 2, -1),
						mkTok122("t_cm_f2", cmFoeHigh, 3, 4, -1),
						mkTok122("t_cm_n1", cmNeutralLow, 2, 0, 0),
					],
				},
			};
			await L.executeCoreAction(cmSelf, "cometMothAll");
			ok(
				cmAllyLow.statuses.has("bolster")
				&& !cmAllyJam.statuses.has("bolster")
				&& !cmAllySameElev.statuses.has("bolster")
				&& !cmAllyFar.statuses.has("bolster")
				&& cmFoeLow.statuses.has("lockon")
				&& !cmFoeHigh.statuses.has("lockon")
				&& !cmNeutralLow.statuses.has("lockon"),
				"天眼仅强化感应内且高度低于自身、未受扰的盟友，并仅锁定感应内且高度低于自身的敌对角色（排除同高/更高、超感应与中立单位）"
			);
			// 彗尾蛾自身受扰时：跳过强化（科技动作），但仍直接对下方敌军施加锁定
			cmAllyLow.statuses.clear();
			cmFoeLow.statuses.clear();
			cmSelf.statuses.add("jammed");
			await L.executeCoreAction(cmSelf, "cometMothAll");
			ok(
				!cmAllyLow.statuses.has("bolster") && cmFoeLow.statuses.has("lockon"),
				"彗尾蛾自身受扰时天眼跳过盟友「强化」（科技动作），但仍直接对感应内下方敌对角色施加「锁定」"
			);

			ctx.game.actors = prevActors122;
			ctx.canvas = prevCanvas122;
			ctx.game.user.targets = prevTargets122;
			ctx.game.users = prevUsers122;
			ctx.game.socket = prevSocket122;
			ctx.ChatMessage = prevChat122;
			ctx.Roll = prevRoll122;
			ctx.fromUuidSync = prevFromUuidSync122;
			ctx.game.lancer = prevLancer122;
			ctx.document = prevDoc122;
			ctx.foundry = prevFoundry122;
			ctx.requestAnimationFrame = prevRAF122;
		}

		// ---- v1.23.0 独立「动作」页签（机甲 <战斗//动作> / 驾驶员 <步战//动作>）与装备/核心/天赋动作汇总回归测试
		{
			const prevFromUuidSync123 = ctx.fromUuidSync;
			const prevUi123 = ctx.ui;
			const warns123 = [];
			ctx.ui = { ...(prevUi123 ?? {}), notifications: { ...(prevUi123?.notifications ?? {}), warn: m => warns123.push(m), info() {}, error() {} } };

			// 轻量级树形模拟 DOM，支持 nav/tab 注入、appendChild 搬移原生节点、classList.toggle 与 querySelector(All)
			const mkDomNode = (tag, { classes = [], dataset = {}, attrs = {}, html = "" } = {}) => {
				const clsSet = new Set(classes);
				const listeners = new Map();
				const node = {
					tagName: tag.toUpperCase(),
					parentNode: null,
					children: [],
					dataset: { ...dataset },
					attrs: { ...attrs },
					style: {},
					scrollTop: 0,
					scrollLeft: 0,
					onclick: null,
					rawHtml: html,
					classList: {
						add: c => clsSet.add(c),
						remove: c => clsSet.delete(c),
						contains: c => clsSet.has(c),
						toggle: (c, force) => {
							const next = force === undefined ? !clsSet.has(c) : Boolean(force);
							if (next) clsSet.add(c); else clsSet.delete(c);
							return next;
						},
					},
					addEventListener(type, fn, opts) {
						const arr = listeners.get(type) ?? [];
						arr.push({ fn, capture: Boolean(opts?.capture) });
						listeners.set(type, arr);
					},
					dispatchClick(target = node) {
						// 先触发祖先 capture 监听，再触发自身 onclick
						const chain = [];
						for (let cur = target; cur; cur = cur.parentNode) chain.unshift(cur);
						for (const anc of chain) {
							for (const l of (anc._listeners?.get("click") ?? [])) {
								if (l.capture) l.fn({ target, currentTarget: anc, preventDefault() {}, stopPropagation() {} });
							}
						}
						if (typeof target.onclick === "function") {
							target.onclick({ target, currentTarget: target, preventDefault() {}, stopPropagation() {} });
						}
					},
					_listeners: listeners,
					appendChild(child) {
						if (child.parentNode) {
							const idx = child.parentNode.children.indexOf(child);
							if (idx >= 0) child.parentNode.children.splice(idx, 1);
						}
						child.parentNode = node;
						node.children.push(child);
						return child;
					},
					insertAfter(child) {
						if (!node.parentNode) return child;
						if (child.parentNode) {
							const oldIdx = child.parentNode.children.indexOf(child);
							if (oldIdx >= 0) child.parentNode.children.splice(oldIdx, 1);
						}
						const idx = node.parentNode.children.indexOf(node);
						child.parentNode = node.parentNode;
						node.parentNode.children.splice(idx + 1, 0, child);
						return child;
					},
					insertAdjacentHTML(pos, snippet) {
						// 解析顶层标签的 class 与 data-* 以便后续 querySelector 命中，并保留完整 rawHtml
						const mTag = snippet.match(/^\s*<([a-z0-9-]+)([^>]*)>/i);
						const tName = mTag ? mTag[1] : "div";
						const attrStr = mTag ? mTag[2] : "";
						const cMatch = attrStr.match(/class="([^"]*)"/i);
						const cList = cMatch ? cMatch[1].split(/\s+/).filter(Boolean) : [];
						const ds = {};
						for (const dm of attrStr.matchAll(/data-([a-z0-9-]+)="([^"]*)"/gi)) {
							const camel = dm[1].replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
							ds[camel] = dm[2];
						}
						const created = mkDomNode(tName, { classes: cList, dataset: ds, html: snippet });
						// 解析内部关键容器 div（供 .lancer-cn-util-host / .lancer-cn-core-card / .lancer-cn-talent-bar 等嵌套查询与搬移）
						const innerSnippet = mTag ? snippet.slice(mTag[0].length) : snippet;
						for (const dm of innerSnippet.matchAll(/<div\b[^>]*class="([^"]*)"[^>]*>/gi)) {
							const dClasses = dm[1].split(/\s+/).filter(Boolean);
							if (dClasses.some(c => /^lancer-cn-(?:util-host|core-card|talent-bar|leader-pilot-bar|act-row)$/.test(c))) {
								created.appendChild(mkDomNode("div", { classes: dClasses }));
							}
						}
						// 也解析内部带有 data-lancer-cn-* 的按钮节点供 onclick 绑定与点击测试
						for (const bm of snippet.matchAll(/<button\b([^>]*)>/gi)) {
							const bAttrs = bm[1];
							const bDs = {};
							for (const dm of bAttrs.matchAll(/data-([a-z0-9-]+)="([^"]*)"/gi)) {
								const camel = dm[1].replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
								bDs[camel] = dm[2];
							}
							if (Object.keys(bDs).length) {
								const bNode = mkDomNode("button", { dataset: bDs });
								created.appendChild(bNode);
							}
						}
						if (pos === "afterend") node.insertAfter(created);
						else if (pos === "afterbegin") {
							created.parentNode = node;
							node.children.unshift(created);
						} else {
							node.appendChild(created);
						}
					},
					matches(sel) {
						const parts = sel.split(",").map(s => s.trim()).filter(Boolean);
						return parts.some(part => {
							const clean = part.replace(/^:scope\s*>\s*/, "");
							// 只处理单层选择器（组合选择器由 descendant 匹配处理）
							if (/\s/.test(clean)) return false;
							const reqClasses = [...clean.matchAll(/\.([a-zA-Z0-9_-]+)/g)].map(m => m[1]);
							if (!reqClasses.every(c => clsSet.has(c))) return false;
							for (const am of clean.matchAll(/\[data-([a-z0-9-]+)(?:="([^"]*)")?\]/gi)) {
								const camel = am[1].replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
								if (!(camel in node.dataset)) return false;
								if (am[2] !== undefined && String(node.dataset[camel]) !== am[2]) return false;
							}
							return true;
						});
					},
					closest(sel) {
						for (let cur = node; cur; cur = cur.parentNode) {
							if (cur.matches(sel)) return cur;
						}
						return null;
					},
					querySelectorAll(sel) {
						const parts = sel.split(",").map(s => s.trim()).filter(Boolean);
						const found = [];
						const seen = new Set();
						const walkAll = cur => {
							for (const ch of cur.children) {
								for (const p of parts) {
									const direct = p.startsWith(":scope >");
									const bodyP = p.replace(/^:scope\s*>\s*/, "");
									const segs = bodyP.split(/\s+/).filter(Boolean);
									if (direct && ch.parentNode !== node) continue;
									if (segs.length === 1) {
										if (ch.matches(segs[0]) && !seen.has(ch)) { seen.add(ch); found.push(ch); }
									} else if (segs.length >= 2) {
										if (ch.matches(segs[segs.length - 1])) {
											let okAnc = true;
											let anc = ch.parentNode;
											for (let si = segs.length - 2; si >= 0; si--) {
												while (anc && anc !== node.parentNode && !anc.matches(segs[si])) anc = anc.parentNode;
												if (!anc || anc === node.parentNode) { okAnc = false; break; }
												anc = anc.parentNode;
											}
											if (okAnc && !seen.has(ch)) { seen.add(ch); found.push(ch); }
										}
									}
								}
								walkAll(ch);
							}
						};
						walkAll(node);
						return found;
					},
					querySelector(sel) { return node.querySelectorAll(sel)[0] ?? null; },
					allHtml() { return [node.rawHtml, ...node.children.map(c => c.allHtml())].join(""); },
				};
				return node;
			};

			// 构建带完整武器、改装、系统、骨架、天赋的机甲与驾驶员
			const flowCalls123 = [];
			const itemRegistry123 = new Map();
			const regItem = it => { itemRegistry123.set(it.uuid, it); return it; };
			ctx.fromUuidSync = u => itemRegistry123.get(u) ?? (typeof prevFromUuidSync123 === "function" ? prevFromUuidSync123(u) : null);

			const wpnMounted = regItem({
				id: "w_m1", uuid: "Actor.m123.Item.w_m1", type: "mech_weapon", name: "突击步枪",
				system: {
					size: "Main", equipped: true, destroyed: false, loaded: true, selected_profile_index: 0,
					profiles: [{ name: "默认", type: "Rifle", range: [{ type: "Range", val: 10 }], damage: [{ type: "Kinetic", val: "1d6" }], actions: [{ name: "点射模式", activation: "Protocol", detail: "提升稳定度" }] }],
					actions: [], tags: [],
				},
				beginWeaponAttackFlow: async () => { flowCalls123.push(["weaponAttack", "w_m1"]); return true; },
				beginActivationFlow: async p => { flowCalls123.push(["activation", "w_m1", p]); return true; },
			});
			const wpnUnloaded = regItem({
				id: "w_m2", uuid: "Actor.m123.Item.w_m2", type: "mech_weapon", name: "反器材步枪",
				system: {
					size: "Heavy", equipped: true, destroyed: false, loaded: false, selected_profile_index: 0,
					profiles: [{ name: "默认", type: "Rifle", range: [{ type: "Range", val: 20 }], damage: [{ type: "Kinetic", val: "2d6" }], tags: [{ lid: "tg_loading" }] }],
					actions: [], tags: [{ lid: "tg_loading" }],
				},
				beginWeaponAttackFlow: async () => { flowCalls123.push(["weaponAttack", "w_m2"]); return true; },
			});
			const wpnSpare = regItem({
				id: "w_spare", uuid: "Actor.m123.Item.w_spare", type: "mech_weapon", name: "仓库备用刀",
				system: { size: "Auxiliary", equipped: false, destroyed: false, profiles: [{ type: "Melee" }], actions: [] },
				beginWeaponAttackFlow: async () => { flowCalls123.push(["weaponAttack", "w_spare"]); return true; },
			});
			const wpnDestroyed = regItem({
				id: "w_dead", uuid: "Actor.m123.Item.w_dead", type: "mech_weapon", name: "损毁副枪",
				system: { size: "Auxiliary", equipped: true, destroyed: true, profiles: [{ type: "CQB" }], actions: [] },
				beginWeaponAttackFlow: async () => { flowCalls123.push(["weaponAttack", "w_dead"]); return true; },
			});
			const modMounted = regItem({
				id: "mod_1", uuid: "Actor.m123.Item.mod_1", type: "weapon_mod", name: "电击花环",
				system: { equipped: true, destroyed: false, actions: [{ name: "引爆电弧", activation: "Free", detail: "消耗目标燃烧" }] },
				beginActivationFlow: async p => { flowCalls123.push(["activation", "mod_1", p]); return true; },
			});
			const frame123 = regItem({
				id: "fr_1", uuid: "Actor.m123.Item.fr_1", type: "frame", name: "埃弗勒斯",
				system: {
					lid: "mf_standard_pattern_i_everest",
					core_system: {
						name: "超频引擎", active_name: "超空间燃料喷射", activation: "Protocol",
						active_effect: "本场景全检定 +1 准度",
						active_actions: [{ name: "超空间燃料喷射", activation: "Protocol" }],
						passive_actions: [{ name: "紧急排气", activation: "Free", detail: "核心被动示例" }],
					},
					traits: [{ name: "主动式动力推进", actions: [{ name: "动力推进", activation: "Free", detail: "1/场景获得一次免费动作" }] }],
				},
				beginCoreActiveFlow: async p => { flowCalls123.push(["coreActive", "fr_1", p]); return true; },
				beginActivationFlow: async p => { flowCalls123.push(["activation", "fr_1", p]); return true; },
			});
			const sysAction = regItem({
				id: "sys_act", uuid: "Actor.m123.Item.sys_act", type: "mech_system", name: "H0R_OS 系统升级 I",
				system: {
					type: "Tech", equipped: true, destroyed: false,
					actions: [{ name: "木偶系统", activation: "Invade", detail: "强迫目标移动" }],
				},
				beginActivationFlow: async p => { flowCalls123.push(["activation", "sys_act", p]); return true; },
			});
			const sysLimited = regItem({
				id: "sys_lim", uuid: "Actor.m123.Item.sys_lim", type: "mech_system", name: "烟雾弹",
				system: {
					type: "System", equipped: true, destroyed: false,
					uses: { value: 2, max: 3 }, tags: [{ lid: "tg_limited", val: 3, is_limited: true }],
					effect: "投掷爆发 1 烟雾提供软掩护", actions: [],
				},
				isLimited: () => true,
				beginSystemFlow: async () => { flowCalls123.push(["systemUse", "sys_lim"]); return true; },
			});
			const sysPassive = regItem({
				id: "sys_pas", uuid: "Actor.m123.Item.sys_pas", type: "mech_system", name: "个人化",
				system: { type: "System", equipped: true, destroyed: false, effect: "+2 HP", actions: [], tags: [] },
			});
			const sysUnequipped = regItem({
				id: "sys_un", uuid: "Actor.m123.Item.sys_un", type: "mech_system", name: "未装备炮台",
				system: { type: "Deployable", equipped: false, destroyed: false, actions: [{ name: "展开", activation: "Quick" }] },
			});
			const talLeader123 = regItem({
				id: "tal_l123", uuid: "Actor.p123.Item.tal_l123", type: "talent", name: "领袖",
				system: {
					lid: "t_leader", curr_rank: 2,
					ranks: [
						{ name: "现场指挥官", actions: [{ name: "下达指令", activation: "Free", detail: "分发领导骰" }] },
						{ name: "公开频道", actions: [{ name: "频道指令", activation: "Reaction", trigger: "友方回合开始", detail: "以反应分发领导骰" }] },
						{ name: "振奋军心", actions: [{ name: "未解锁三阶动作", activation: "Free", detail: "不应出现" }] },
					],
				},
				beginActivationFlow: async p => { flowCalls123.push(["activation", "tal_l123", p]); return true; },
			});
			const pilotWpn123 = regItem({
				id: "pw_123", uuid: "Actor.p123.Item.pw_123", type: "pilot_weapon", name: "中型签名武器",
				system: { equipped: true, loaded: true, tags: [], actions: [] },
				beginWeaponAttackFlow: async () => { flowCalls123.push(["weaponAttack", "pw_123"]); return true; },
			});
			const pilotGear123 = regItem({
				id: "pg_123", uuid: "Actor.p123.Item.pg_123", type: "pilot_gear", name: "电磁爪钩",
				system: { equipped: true, actions: [{ name: "发射爪钩", activation: "Quick", detail: "移动至多 5 格" }] },
				beginActivationFlow: async p => { flowCalls123.push(["activation", "pg_123", p]); return true; },
			});

			const mechFlags123 = { coreState: { active: true, frameLid: "mf_standard_pattern_i_everest" }, talentDice: { leader: 5 } };
			const pilot123 = {
				id: "p123", uuid: "Actor.p123", type: "pilot", name: "测试驾驶员", isOwner: true,
				items: [talLeader123, pilotWpn123, pilotGear123],
				itemTypes: { talent: [talLeader123], reserve: [] },
				system: {
					loadout: { weapons: [{ value: pilotWpn123 }], armor: [], gear: [{ value: pilotGear123 }] },
					active_mech: { value: null },
				},
				getFlag: (_m, k) => (k === "talentDice" ? mechFlags123.talentDice : undefined),
				setFlag: async () => {},
			};
			const mech123 = {
				id: "m123", uuid: "Actor.m123", type: "mech", name: "测试机甲", isOwner: true,
				statuses: new Set(),
				items: [frame123, wpnMounted, wpnUnloaded, wpnSpare, wpnDestroyed, modMounted, sysAction, sysLimited, sysPassive, sysUnequipped],
				system: {
					core_energy: 1, core_active: true,
					pilot: { value: pilot123 },
					loadout: {
						frame: { value: frame123 },
						weapon_mounts: [
							{ type: "Main", bracing: false, slots: [{ weapon: { value: wpnMounted }, mod: { value: modMounted } }] },
							{ type: "Heavy", bracing: false, slots: [{ weapon: { value: wpnUnloaded }, mod: null }] },
							{ type: "Auxiliary", bracing: true, slots: [{ weapon: { value: wpnDestroyed }, mod: null }] },
						],
						systems: [{ value: sysAction }, { value: sysLimited }, { value: sysPassive }],
					},
				},
				getFlag: (_m, k) => {
					if (k === "coreState") return mechFlags123.coreState;
					if (k === "talentDice") return mechFlags123.talentDice;
					return undefined;
				},
				setFlag: async () => {},
			};
			pilot123.system.active_mech.value = mech123;

			// 1) collectSheetItemActions 精确收集已挂载/已装备/已解锁动作并排除备用/被动/未解锁项
			const collected123 = L.collectSheetItemActions(mech123);
			ok(
				collected123.weapons.length === 3
				&& collected123.weapons.some(w => w.uuid === wpnMounted.uuid && !w.unloaded && !w.destroyed)
				&& collected123.weapons.some(w => w.uuid === wpnUnloaded.uuid && w.unloaded)
				&& collected123.weapons.some(w => w.uuid === wpnDestroyed.uuid && w.destroyed && w.bracing)
				&& !collected123.weapons.some(w => w.uuid === wpnSpare.uuid),
				"collectSheetItemActions 只收集已挂载武器并准确标注未装填、副挂载占用与已损毁状态，不混入仓库备用武器"
			);
			ok(
				collected123.frameActions.some(a => a.kind === "coreActive" && a.path === "system.core_system")
				&& collected123.frameActions.some(a => a.kind === "activation" && a.path === "system.core_system.passive_actions.0")
				&& collected123.frameActions.some(a => a.kind === "activation" && a.path === "system.traits.0.actions.0"),
				"collectSheetItemActions 收集骨架核心主动、核心被动动作与骨架特性动作"
			);
			ok(
				collected123.gearActions.some(a => a.uuid === sysAction.uuid && a.path === "system.actions.0")
				&& collected123.gearActions.some(a => a.uuid === sysLimited.uuid && a.kind === "systemUse" && a.usesText === "2/3")
				&& collected123.gearActions.some(a => a.uuid === wpnMounted.uuid && a.path === "system.profiles.0.actions.0")
				&& collected123.gearActions.some(a => a.uuid === modMounted.uuid && a.path === "system.actions.0")
				&& !collected123.gearActions.some(a => a.uuid === sysPassive.uuid || a.uuid === sysUnequipped.uuid),
				"collectSheetItemActions 收集已装备系统动作、受限系统使用、武器档案动作与改装动作，跳过纯被动与未装备系统"
			);
			ok(
				collected123.talentActions.length === 2
				&& collected123.talentActions[0].path === "system.ranks.0.actions.0"
				&& collected123.talentActions[1].path === "system.ranks.1.actions.0",
				"collectSheetItemActions 仅收集驾驶员已解锁天赋阶级的动作，跳过未解锁的高阶动作"
			);

			// 2) 构建模拟机甲表 DOM，校验独立 <战斗//动作> 页签与原生战斗工具搬移、配装页净空
			const buildMechSheetDom = () => {
				const win = mkDomNode("div", { classes: ["window-app", "lancer", "sheet", "actor", "mech"] });
				const content = win.appendChild(mkDomNode("section", { classes: ["window-content"] }));
				const form = content.appendChild(mkDomNode("form"));
				const nav = form.appendChild(mkDomNode("nav", { classes: ["lancer-tabs"], dataset: { group: "primary" } }));
				nav.appendChild(mkDomNode("a", { classes: ["item", "lancer-tab", "medium", "active"], dataset: { tab: "stats" } }));
				nav.appendChild(mkDomNode("a", { classes: ["item", "lancer-tab", "medium"], dataset: { tab: "loadout" } }));
				nav.appendChild(mkDomNode("a", { classes: ["item", "lancer-tab", "medium"], dataset: { tab: "talents" } }));
				nav.appendChild(mkDomNode("a", { classes: ["item", "lancer-tab", "medium"], dataset: { tab: "effects" } }));
				const body = form.appendChild(mkDomNode("section", { classes: ["sheet-body"] }));
				const statsPane = body.appendChild(mkDomNode("div", { classes: ["tab", "stats", "active"], dataset: { group: "primary", tab: "stats" } }));
				const loadoutPane = body.appendChild(mkDomNode("div", { classes: ["tab", "loadout"], dataset: { group: "primary", tab: "loadout" } }));
				const frameCard = loadoutPane.appendChild(mkDomNode("div", { classes: ["card", "core-wrapper"] }));
				const combatUtilCard = loadoutPane.appendChild(mkDomNode("div", { classes: ["card", "clipped", "native-combat-utils"] }));
				const utilGrid = combatUtilCard.appendChild(mkDomNode("div", { classes: ["lancer-flow-button-grid"] }));
				utilGrid.appendChild(mkDomNode("button", { classes: ["lancer-flow-button"], dataset: { flowType: "BasicAttack" } }));
				const loadoutCard = loadoutPane.appendChild(mkDomNode("div", { classes: ["card", "native-loadout"] }));
				body.appendChild(mkDomNode("div", { classes: ["tab", "talents"], dataset: { group: "primary", tab: "talents" } }));
				body.appendChild(mkDomNode("div", { classes: ["tab", "effects"], dataset: { group: "primary", tab: "effects" } }));
				return { win, content, form, nav, body, statsPane, loadoutPane, frameCard, combatUtilCard, loadoutCard };
			};

			const dom1 = buildMechSheetDom();
			const mechApp123 = { actor: mech123, element: [dom1.win], _tabs: [{ _navSelector: ".lancer-tabs", active: "stats" }], rendered: true };
			L.onRenderActorSheet(mechApp123, [dom1.form]);

			const navTabs1 = dom1.nav.children.map(c => c.dataset.tab);
			const actPane1 = dom1.body.querySelector('.tab[data-tab="actions"]');
			const actNav1 = dom1.nav.querySelector('.item[data-tab="actions"]');
			ok(
				navTabs1.join(",") === "stats,loadout,actions,talents,effects" && /战斗\/\/动作/.test(actNav1?.rawHtml ?? ""),
				"机甲表在 <机甲//配装> 后注入独立 <战斗//动作> 页签（data-tab=actions）"
			);
			ok(
				Boolean(dom1.combatUtilCard.closest(".lancer-cn-util-host"))
				&& dom1.combatUtilCard.closest('.tab[data-tab="actions"]') === actPane1
				&& !dom1.loadoutPane.children.includes(dom1.combatUtilCard),
				"原生「战斗工具」卡片原节点直接搬移至 <战斗//动作> 基础动作卡的战斗工具行（保留全部原生监听器且不残留于配装页）"
			);
			ok(
				dom1.loadoutPane.children.length === 2
				&& dom1.loadoutPane.children[0] === dom1.frameCard
				&& dom1.loadoutPane.children[1] === dom1.loadoutCard
				&& !dom1.loadoutPane.querySelector(".lancer-cn-basic")
				&& !dom1.loadoutPane.querySelector(".lancer-cn-resist")
				&& !dom1.loadoutPane.querySelector(".lancer-cn-talent-bar")
				&& !dom1.loadoutPane.querySelector(".lancer-cn-core-bar"),
				"<机甲//配装> 页签彻底净空，仅保留骨架与挂载配装卡片"
			);
			ok(
				Boolean(actPane1.querySelector(".lancer-cn-core-card"))
				&& Boolean(actPane1.querySelector(".lancer-cn-item-actions"))
				&& Boolean(actPane1.querySelector(".lancer-cn-talent-bar"))
				&& Boolean(actPane1.querySelector(".lancer-cn-basic"))
				&& Boolean(actPane1.querySelector(".lancer-cn-resist")),
				"<战斗//动作> 页签集中收纳核心协议控制、武装/核心/系统/天赋动作、战术栏、基础动作与抗性开关"
			);

			// 3) 点击页签切换 + 重绘后保持停留在 <战斗//动作> 并恢复滚动位置 + 切回原生页签清除 active
			dom1.nav.dispatchClick(actNav1);
			ok(
				actNav1.classList.contains("active") && actPane1.classList.contains("active")
				&& !dom1.statsPane.classList.contains("active") && mechApp123._tabs[0].active === "actions",
				"点击 <战斗//动作> 立即切换页签并同步 Foundry _tabs.active"
			);
			dom1.content.scrollTop = 240;
			L.captureSheetScroll(mechApp123, dom1.form);

			// 模拟点击动作页内按钮触发 Actor 更新 → Foundry 重绘全新 DOM（初始激活 stats，尚未注入 actions）
			const dom2 = buildMechSheetDom();
			mechApp123.element = [dom2.win];
			L.onRenderActorSheet(mechApp123, [dom2.form]);
			const actNav2 = dom2.nav.querySelector('.item[data-tab="actions"]');
			const actPane2 = dom2.body.querySelector('.tab[data-tab="actions"]');
			ok(
				actNav2.classList.contains("active") && actPane2.classList.contains("active")
				&& !dom2.statsPane.classList.contains("active") && dom2.content.scrollTop === 240,
				"机甲表在 <战斗//动作> 内触发重绘后仍停留在 <战斗//动作> 页签，且精确恢复该页签滚动位置（240px）"
			);

			// 切回 <机甲//配装> 后，重绘不再强拉回 actions
			const loadoutNav2 = dom2.nav.querySelector('.item[data-tab="loadout"]');
			dom2.nav.dispatchClick(loadoutNav2);
			ok(!actNav2.classList.contains("active") && !actPane2.classList.contains("active"), "切回原生页签时立即清除 <战斗//动作> 的 active 状态");

			// 4) 点击新动作汇总按钮调用对应原生 Flow（武器攻击、核心主动、系统/天赋/改装/武器档案激活、受限系统使用、损毁拦截）
			const itemActBtns = actPane2.querySelectorAll("[data-lancer-cn-item-act]");
			ok(itemActBtns.length >= 9 && itemActBtns.every(b => typeof b.onclick === "function"), "所有武装/核心/系统/天赋快捷动作按钮均已绑定点击事件");
			for (const [actType, uuid, path] of [
				["weaponAttack", wpnMounted.uuid, ""],
				["coreActive", frame123.uuid, "system.core_system"],
				["activation", frame123.uuid, "system.traits.0.actions.0"],
				["activation", sysAction.uuid, "system.actions.0"],
				["systemUse", sysLimited.uuid, ""],
				["activation", wpnMounted.uuid, "system.profiles.0.actions.0"],
				["activation", modMounted.uuid, "system.actions.0"],
				["activation", talLeader123.uuid, "system.ranks.1.actions.0"],
			]) {
				const btn = itemActBtns.find(b => b.dataset.lancerCnItemAct === actType && b.dataset.itemUuid === uuid && (b.dataset.itemPath || "") === path);
				ok(Boolean(btn), `应渲染 ${actType} 按钮（${uuid}${path ? " · " + path : ""}）`);
				if (btn) await L.onSheetButton(mechApp123, btn);
			}
			const deadBtn = itemActBtns.find(b => b.dataset.itemUuid === wpnDestroyed.uuid);
			if (deadBtn) await L.onSheetButton(mechApp123, deadBtn);
			ok(
				flowCalls123.length === 8
				&& flowCalls123[0][0] === "weaponAttack" && flowCalls123[0][1] === "w_m1"
				&& flowCalls123[1][0] === "coreActive" && flowCalls123[1][2] === "system.core_system"
				&& flowCalls123[2][0] === "activation" && flowCalls123[2][2] === "system.traits.0.actions.0"
				&& flowCalls123[3][0] === "activation" && flowCalls123[3][2] === "system.actions.0"
				&& flowCalls123[4][0] === "systemUse" && flowCalls123[4][1] === "sys_lim"
				&& flowCalls123[5][0] === "activation" && flowCalls123[5][2] === "system.profiles.0.actions.0"
				&& flowCalls123[6][0] === "activation" && flowCalls123[6][2] === "system.actions.0"
				&& flowCalls123[7][0] === "activation" && flowCalls123[7][2] === "system.ranks.1.actions.0"
				&& warns123.some(w => /损毁/.test(w)),
				"点击各类动作汇总按钮精确触发原生 WeaponAttack / CoreActive / Activation / System Flow，损毁装备弹窗拦截不发流程"
			);

			// 5) 非拥有者观察者打开机甲表：不注入空 <战斗//动作> 页签，也不搬移原生战斗工具
			const obsDom = buildMechSheetDom();
			L.onRenderActorSheet({ actor: { ...mech123, isOwner: false }, element: [obsDom.win] }, [obsDom.form]);
			ok(!obsDom.nav.querySelector('.item[data-tab="actions"]') && obsDom.combatUtilCard.parentNode === obsDom.loadoutPane, "非拥有者查看机甲表时不注入空动作页签、不改动配装页");

			// 6) 驾驶员表独立 <步战//动作> 页签：从 <叙事> 搬离战斗工具与步战动作，且 <战术> 保留领导骰面板
			const pWin = mkDomNode("div", { classes: ["window-app", "lancer", "sheet", "actor", "pilot"] });
			const pContent = pWin.appendChild(mkDomNode("section", { classes: ["window-content"] }));
			const pForm = pContent.appendChild(mkDomNode("form"));
			const pNav = pForm.appendChild(mkDomNode("nav", { classes: ["lancer-tabs"], dataset: { group: "primary" } }));
			for (const t of ["cloud", "dossier", "narrative", "tactical", "loadout", "effects"]) {
				pNav.appendChild(mkDomNode("a", { classes: ["item", "lancer-tab", "medium", ...(t === "tactical" ? ["active"] : [])], dataset: { tab: t } }));
			}
			const pBody = pForm.appendChild(mkDomNode("section", { classes: ["sheet-body", "scroll-body"] }));
			const pNarr = pBody.appendChild(mkDomNode("div", { classes: ["tab", "narrative"], dataset: { group: "primary", tab: "narrative" } }));
			const pUtilCard = pNarr.appendChild(mkDomNode("div", { classes: ["card", "clipped"] }));
			pUtilCard.appendChild(mkDomNode("div", { classes: ["lancer-flow-button-grid"] })).appendChild(mkDomNode("button", { dataset: { flowType: "BasicAttack" } }));
			const pTact = pBody.appendChild(mkDomNode("div", { classes: ["tab", "tactical", "active"], dataset: { group: "primary", tab: "tactical" } }));
			pTact.appendChild(mkDomNode("div", { classes: ["flexrow"] }));

			L.onRenderActorSheet({ actor: pilot123, element: [pWin], _tabs: [{ _navSelector: ".lancer-tabs", active: "tactical" }] }, [pForm]);
			const pNavOrder = pNav.children.map(c => c.dataset.tab);
			const pActPane = pBody.querySelector('.tab[data-tab="actions"]');
			ok(
				pNavOrder.join(",") === "cloud,dossier,narrative,actions,tactical,loadout,effects"
				&& /步战\/\/动作/.test(pNav.querySelector('.item[data-tab="actions"]')?.rawHtml ?? "")
				&& Boolean(pUtilCard.closest(".lancer-cn-util-host"))
				&& pUtilCard.closest('.tab[data-tab="actions"]') === pActPane
				&& !pNarr.querySelector(".lancer-cn-basic")
				&& Boolean(pActPane.querySelector(".lancer-cn-basic"))
				&& Boolean(pActPane.querySelector(".lancer-cn-item-actions"))
				&& Boolean(pActPane.querySelector(".lancer-cn-leader-pilot-bar"))
				&& Boolean(pTact.querySelector(".lancer-cn-leader-pilot-bar")),
				"驾驶员表在 <叙事> 后注入独立 <步战//动作> 页签，搬离战斗工具与步战动作并在动作/战术页保留领导骰面板"
			);

			// 7) v1.26.0 方案 A 紧凑一屏布局断言：3 卡合一、基础动作多列紧凑芯片与 3 组分类、自爆图标修复、内联战术栏与样式规则
			ok(
				actPane1.children.length === 3
				&& actPane1.children[0].classList.contains("lancer-cn-item-actions")
				&& actPane1.children[1].classList.contains("lancer-cn-basic")
				&& actPane1.children[2].classList.contains("lancer-cn-resist"),
				"方案 A：<战斗//动作> 页签压缩为 3 张紧凑卡片（武装与专属动作 / 基础动作与战斗工具 / 抗性开关），无多余碎标题栏"
			);
			const compactBasicHtml = L.basicActionsHTML("mech", { withUtilHost: true });
			ok(
				!compactBasicHtml.includes("lancer-flow-button")
				&& /lancer-cn-act-btn/.test(compactBasicHtml)
				&& /进攻科技/.test(compactBasicHtml) && /反应姿态/.test(compactBasicHtml) && /机甲应急/.test(compactBasicHtml) && /lancer-cn-util-host/.test(compactBasicHtml)
				&& /lancer-tech/.test(compactBasicHtml) && /lancer-reaction/.test(compactBasicHtml) && /lancer-quick/.test(compactBasicHtml),
				"基础动作全面改为紧凑彩色芯片并按「进攻科技 / 反应姿态 / 机甲应急 / 战斗工具」左标行排布，不再每个按钮撑满整行"
			);
			ok(L.BASIC_ACTIONS.selfDestruct.icon === "fas fa-bomb", "修复「自爆」图标为 Foundry v13 存在的 fas fa-bomb（不再因缺失字形显示空白）");
			const inlineTalentRow = L.renderTalentControlHTML(mech123, { inline: true });
			ok(
				/lancer-cn-act-row lancer-cn-talent-bar/.test(inlineTalentRow) && !/<div class="card/.test(inlineTalentRow),
				"renderTalentControlHTML({ inline: true }) 输出紧凑左标行并入首卡，避免单个战术按钮独占一整张红头卡片"
			);
			ok(
				/\.lancer-cn-act-row \{ display: grid; grid-template-columns: 62px 1fr;/.test(script)
				&& /\.lancer-cn-util-host > \.card > \.lancer-header \{ display: none !important; \}/.test(script),
				"SHEET_SCROLL_FIX_STYLE 包含紧凑左标网格与原生战斗工具收窄规则"
			);

			ctx.fromUuidSync = prevFromUuidSync123;
			ctx.ui = prevUi123;
		}

		// ---- v1.24.0 聊天栏「任意掷骰」快捷按钮与骰盘弹窗回归测试
		{
			const prevRoll124 = ctx.Roll;
			const prevChat124 = ctx.ChatMessage;
			const prevUi124 = ctx.ui;
			const prevFoundry124 = ctx.foundry;
			const prevSettingsGet124 = ctx.game?.settings?.get;
			const prevSystem124 = ctx.game?.system;

			const rolled124 = [];
			const warns124 = [];
			ctx.game.system = { id: "lancer" };
			ctx.game.settings.get = (ns, k) => (ns === "core" && k === "rollMode" ? "gmroll" : (typeof prevSettingsGet124 === "function" ? prevSettingsGet124(ns, k) : undefined));
			ctx.ui = { ...(prevUi124 ?? {}), notifications: { warn: m => warns124.push(m), info() {}, error() {} } };
			ctx.ChatMessage = { ...(prevChat124 ?? {}), getSpeaker: () => ({ alias: "测试指挥官" }) };
			class MockRoll124 {
				constructor(formula) { this.formula = formula; this.total = 13; }
				static validate(f) { return /^\s*(\d*d\d+|[\d()+\-*\s]+)(?:[a-z0-9+\-*\s()]*)$/i.test(f) && !/bad|invalid/i.test(f); }
				async evaluate() { return this; }
				async toMessage(data, opts) { rolled124.push({ formula: this.formula, data, opts }); return { data, opts }; }
			}
			ctx.Roll = MockRoll124;

			// 1) 钩子注册与公式规范化 / 构建器
			ok(typeof hooks.renderChatInput === "function" && typeof hooks.renderChatLog === "function" && typeof hooks.renderChatNotifications === "function", "已注册 Foundry v13 renderChatInput / renderChatLog / renderChatNotifications 钩子注入任意掷骰按钮");
			ok(
				L.normalizeDiceFormula("  /r  d20 ＋ 1D6  ") === "1d20 + 1D6"
				&& L.normalizeDiceFormula("/gmroll 2d6－1") === "2d6-1"
				&& L.normalizeDiceFormula("   ") === "",
				"normalizeDiceFormula 兼容全角符号、裸 d20 前缀补 1 与误输入 /r /gmroll 斜杠命令"
			);
			ok(
				L.buildQuickDiceFormula(3, 6, 2) === "3d6+2"
				&& L.buildQuickDiceFormula(2, 20, -1) === "2d20-1"
				&& L.buildQuickDiceFormula(1, 100, 0) === "1d100",
				"buildQuickDiceFormula 正确拼装数量×面数±修正公式"
			);

			// 2) rollQuickDice：继承当前 core.rollMode、支持附注与显式可见度、空公式/非法公式中文拦截
			const r1 = await L.rollQuickDice("d20＋1d6", { flavor: "临时运气检定" });
			ok(
				Boolean(r1) && rolled124.length === 1
				&& rolled124[0].formula === "1d20+1d6"
				&& rolled124[0].data.speaker?.alias === "测试指挥官"
				&& rolled124[0].data.flavor === "临时运气检定（1d20+1d6）"
				&& rolled124[0].opts.rollMode === "gmroll",
				"rollQuickDice 自动采用聊天栏当前 rollMode 与发言人并发送带附注的掷骰消息"
			);
			const r2 = await L.rollQuickDice("2d6+3", { rollMode: "blindroll" });
			ok(
				Boolean(r2) && rolled124.length === 2
				&& rolled124[1].formula === "2d6+3"
				&& rolled124[1].data.flavor === "任意掷骰：2d6+3"
				&& rolled124[1].opts.rollMode === "blindroll",
				"rollQuickDice 支持显式指定盲骰等可见度并在无附注时生成清晰标题"
			);
			const rBad1 = await L.rollQuickDice("   ");
			const rBad2 = await L.rollQuickDice("invalid_formula");
			ok(
				rBad1 === null && rBad2 === null && rolled124.length === 2 && warns124.length === 2,
				"rollQuickDice 对空公式与格式错误公式弹出中文警告并安全中止"
			);

			// 3) 聊天栏按钮注入（Foundry v13 #chat-controls .control-buttons，幂等防重，回退到 textarea 上方）
			const mkChatEl = (cls = "") => {
				const children = [];
				const listeners = new Map();
				const el = {
					className: cls,
					dataset: {},
					style: {},
					children,
					parentNode: null,
					innerHTML: "",
					attrs: {},
					setAttribute(k, v) { this.attrs[k] = v; },
					addEventListener(type, fn) { (listeners.get(type) ?? listeners.set(type, []).get(type)).push(fn); },
					trigger(type) { for (const fn of listeners.get(type) ?? []) fn({ preventDefault() {}, stopPropagation() {}, currentTarget: el }); },
					append(ch) { ch.parentNode = el; children.push(ch); },
					prepend(ch) { ch.parentNode = el; children.unshift(ch); },
					insertBefore(ch, ref) { ch.parentNode = el; const i = children.indexOf(ref); if (i >= 0) children.splice(i, 0, ch); else children.push(ch); },
					querySelector(sel) {
						if (sel.includes("lancer-cn-quick-dice-btn")) {
							const walkBtn = n => {
								if (String(n.className).includes("lancer-cn-quick-dice-btn")) return n;
								for (const c of n.children ?? []) { const f = walkBtn(c); if (f) return f; }
								return null;
							};
							return walkBtn(el);
						}
						return el._slots?.[sel] ?? null;
					},
				};
				return el;
			};
			const fakeDoc124 = { createElement: () => mkChatEl() };
			const ctrlBtns124 = mkChatEl("control-buttons");
			const exportBtn124 = mkChatEl("ui-control icon");
			ctrlBtns124.append(exportBtn124);
			const chatRoot124 = mkChatEl("chat-sidebar");
			chatRoot124.ownerDocument = fakeDoc124;
			chatRoot124.append(ctrlBtns124);
			chatRoot124._slots = { "#chat-controls .control-buttons, .chat-controls .control-buttons, .control-buttons": ctrlBtns124 };

			ok(
				L.addChatDiceButton({}, chatRoot124) === true
				&& ctrlBtns124.children.length === 2
				&& ctrlBtns124.children[0].className.includes("lancer-cn-quick-dice-btn")
				&& L.addChatDiceButton({}, chatRoot124) === false
				&& ctrlBtns124.children.length === 2,
				"addChatDiceButton 在 #chat-controls .control-buttons 前置注入「掷骰」按钮且重复渲染不重复插入"
			);

			// 3b) Foundry v13 renderChatInput(app, elements) 对象形态（elements["#chat-controls"] 本身即 #chat-controls，位于悬浮 #chat-notifications 中）
			const v13CtrlBtns = mkChatEl("control-buttons");
			v13CtrlBtns.append(mkChatEl("ui-control icon"));
			const v13ControlsEl = mkChatEl("chat-controls");
			v13ControlsEl.ownerDocument = fakeDoc124;
			v13ControlsEl.matches = sel => /#chat-controls|\.chat-controls/.test(sel);
			v13ControlsEl.append(v13CtrlBtns);
			v13ControlsEl._slots = { ".control-buttons": v13CtrlBtns };
			ok(
				L.addChatDiceButton({}, { "#chat-controls": v13ControlsEl }) === true
				&& v13CtrlBtns.children.length === 2
				&& v13CtrlBtns.children[0].className.includes("lancer-cn-quick-dice-btn")
				&& L.addChatDiceButton({}, { "#chat-controls": v13ControlsEl }) === false,
				"兼容 Foundry v13 renderChatInput 的 { '#chat-controls': el } 对象参数并直接挂载到悬浮/侧栏聊天控制条"
			);

			// 3c) 无显式 html 参数时全局扫描 document 中的 #chat-controls（覆盖 ready 阶段聊天框已移入 #chat-notifications 的情形）
			const prevDoc124 = ctx.document;
			const floatCtrlBtns = mkChatEl("control-buttons");
			const floatControlsEl = mkChatEl("chat-controls");
			floatControlsEl.ownerDocument = fakeDoc124;
			floatControlsEl.matches = sel => /#chat-controls|\.chat-controls/.test(sel);
			floatControlsEl.append(floatCtrlBtns);
			floatControlsEl._slots = { ".control-buttons": floatCtrlBtns };
			ctx.document = {
				...fakeDoc124,
				querySelectorAll: sel => (sel.includes("#chat-controls") ? [floatControlsEl] : []),
				getElementById: () => null,
			};
			ok(
				L.addChatDiceButton() === true
				&& floatCtrlBtns.children.length === 1
				&& floatCtrlBtns.children[0].className.includes("lancer-cn-quick-dice-btn"),
				"无参调用 addChatDiceButton() 时自动全局扫描 #chat-controls（含悬浮 #chat-notifications 与弹出聊天窗）"
			);
			ctx.document = prevDoc124;

			// 4) 左键打开 DialogV2 快捷骰盘，右键直接速掷 1d20
			let dialogWaitArgs = null;
			ctx.foundry = {
				...(prevFoundry124 ?? {}),
				applications: {
					api: {
						DialogV2: {
							async wait(cfg) {
								dialogWaitArgs = cfg;
								return { formula: "3d6+1", flavor: "对话框自定义", rollMode: "selfroll" };
							},
						},
					},
				},
			};
			const injectedBtn124 = ctrlBtns124.children[0];
			injectedBtn124.trigger("click");
			await new Promise(r => setTimeout(r, 0));
			ok(
				Boolean(dialogWaitArgs) && /1d20\+1d6/.test(dialogWaitArgs.content) && /1d100/.test(dialogWaitArgs.content)
				&& rolled124.length === 3 && rolled124[2].formula === "3d6+1" && rolled124[2].opts.rollMode === "selfroll",
				"左键点击聊天栏「掷骰」按钮弹出快捷骰盘（含常用骰与 LANCER 速掷）并按提交公式与可见度掷骰"
			);
			injectedBtn124.trigger("contextmenu");
			await new Promise(r => setTimeout(r, 0));
			ok(
				rolled124.length === 4 && rolled124[3].formula === "1d20" && /快捷掷骰/.test(rolled124[3].data.flavor),
				"右键点击聊天栏「掷骰」按钮无需弹窗直接速掷 1d20"
			);

			// 5) 回退位置：若无 #chat-controls，回退到 #chat-message 文本框正上方
			const formRoot124 = mkChatEl("chat-form");
			formRoot124.ownerDocument = fakeDoc124;
			const textarea124 = mkChatEl("chat-input");
			formRoot124.append(textarea124);
			formRoot124._slots = { "#chat-message, textarea.chat-input, textarea": textarea124 };
			ok(
				L.addChatDiceButton({}, formRoot124) === true
				&& formRoot124.children.length === 2
				&& formRoot124.children[0].className === "lancer-cn-chat-dice-bar"
				&& formRoot124.children[1] === textarea124,
				"无 #chat-controls 时自动回退在聊天输入框上方生成工具条"
			);

			// 6) 快捷骰盘预设覆盖全部标准面数骰与 LANCER 准度/难度速掷
			ok(
				L.QUICK_DICE_PRESETS.standard.map(x => x[0]).join(",") === "1d2,1d3,1d4,1d6,1d8,1d10,1d12,1d20,1d100"
				&& L.QUICK_DICE_PRESETS.lancer.some(x => x[0] === "1d20+2d6kh1")
				&& L.QUICK_DICE_PRESETS.lancer.some(x => x[0] === "1d20-2d6kh1"),
				"快捷骰盘覆盖 1d2–1d100 全套标准面数骰及 LANCER 准度/难度速掷"
			);
			ok(/\.lancer-cn-quick-dice-btn/.test(script), "SHEET_SCROLL_FIX_STYLE 包含聊天栏掷骰按钮样式");

			ctx.Roll = prevRoll124;
			ctx.ChatMessage = prevChat124;
			ctx.ui = prevUi124;
			ctx.foundry = prevFoundry124;
			if (ctx.game?.settings) ctx.game.settings.get = prevSettingsGet124;
			ctx.game.system = prevSystem124;
		}

		// ---- v1.25.0 定制涂装作业（个人涂装，ms_custom_paint_job）首次结构伤害自动先判定回归测试
		{
			const prevRoll125 = ctx.Roll;
			const prevChat125 = ctx.ChatMessage;
			const prevLancer125 = ctx.game.lancer;
			const prevUi125 = ctx.ui;

			const paintMsgs125 = [];
			let nextD6 = 6;
			class MockPaintRoll125 {
				constructor(formula) { this.formula = formula; this.total = nextD6; }
				async evaluate() { return this; }
				async toMessage(data) { paintMsgs125.push({ formula: this.formula, total: this.total, data }); return data; }
			}
			ctx.Roll = MockPaintRoll125;
			ctx.ChatMessage = { ...(prevChat125 ?? {}), getSpeaker: ({ actor } = {}) => ({ alias: actor?.name ?? "" }) };
			ctx.ui = { ...(prevUi125 ?? {}), notifications: { info() {}, warn() {}, error() {} } };

			let origStructCalls = 0;
			const flowSteps125 = new Map([
				["preStructureRollChecks", async () => { origStructCalls++; return true; }],
			]);
			ctx.game.lancer = { ...(prevLancer125 ?? {}), flowSteps: flowSteps125 };
			L.patchLancerFlows();
			const wrappedPreStruct = flowSteps125.get("preStructureRollChecks");

			const mkPaintMech = ({ hp = 0, structure = 4, equipped = true, lid = "ms_custom_paint_job", sysName = "定制涂装作业" } = {}) => {
				const flags = {};
				const paintItem = { id: "sys_cpj", uuid: "Actor.m125.Item.sys_cpj", type: "mech_system", name: sysName, system: { lid, equipped, destroyed: false } };
				const m = {
					id: "m125", uuid: "Actor.m125", type: "mech", name: "涂装机甲", isOwner: true,
					is_mech: () => true,
					statuses: new Set(),
					items: [paintItem],
					system: {
						hp: { value: hp, max: 12 },
						structure: { value: structure, max: 4 },
						loadout: { systems: equipped ? [{ value: paintItem }] : [] },
					},
					getFlag: (_ns, k) => flags[k],
					setFlag: async (_ns, k, v) => { flags[k] = v; },
					unsetFlag: async (_ns, k) => { delete flags[k]; },
					update: async patch => {
						if ("system.hp.value" in patch) m.system.hp.value = patch["system.hp.value"];
						if ("system.structure.value" in patch) m.system.structure.value = patch["system.structure.value"];
					},
				};
				return m;
			};

			// 1) 未装备、HP > 0、无剩余结构或结构重掷时不误触发
			const unequippedMech = mkPaintMech({ hp: 0, equipped: false });
			ok(!L.canTriggerCustomPaintJob(unequippedMech), "未装备定制涂装作业时不触发自动判定");
			const healthyMech = mkPaintMech({ hp: 5, equipped: true });
			ok(!L.canTriggerCustomPaintJob(healthyMech), "HP 仍大于 0 时误点结构按钮不消耗定制涂装作业");
			const zeroStructMech = mkPaintMech({ hp: 0, structure: 0, equipped: true });
			ok(!L.canTriggerCustomPaintJob(zeroStructMech) && !L.canTriggerCustomPaintJob(mkPaintMech({ hp: 0 }), { data: { reroll_data: { structure: 3 } } }), "剩余结构为 0 或结构检定重掷时不触发定制涂装作业");

			// 2) 首次结构伤害掷出 6：回到 1 HP、免除本次结构伤害、跳过原生 StructureFlow、标为已用
			const luckyMech = mkPaintMech({ hp: -7, structure: 4, equipped: true });
			nextD6 = 6;
			const res6 = await wrappedPreStruct({ actor: luckyMech, data: {} });
			ok(
				res6 === false
				&& origStructCalls === 0
				&& luckyMech.system.hp.value === 1
				&& luckyMech.system.structure.value === 4
				&& L.getCombatState(luckyMech).usedCustomPaintJob === true
				&& paintMsgs125.length === 1
				&& paintMsgs125[0].formula === "1d6"
				&& /刮花了你的漆/.test(paintMsgs125[0].data.flavor),
				"首次触发结构伤害且定制涂装掷出 6 时：回到 1 HP、跳过结构伤害流程、标记已消耗并发送 1d6 成功提示卡"
			);

			// 3) 同一全面维修内再次触发结构伤害（即使跨场景重置）不再触发定制涂装，直接走原生结构流程
			await L.resetSceneTalentState(luckyMech);
			ok(L.getCombatState(luckyMech).usedCustomPaintJob === true, "场景结束不重置定制涂装作业的已消耗状态（按规则仅全面维修重置）");
			luckyMech.system.hp.value = -2;
			const resSecond = await wrappedPreStruct({ actor: luckyMech, data: {} });
			ok(resSecond === true && origStructCalls === 1 && paintMsgs125.length === 1, "已消耗后再次触发结构伤害直接进入原生结构流程，不重复判定定制涂装");

			// 4) 全面维修后自动重置为可用；掷出 1–5 时标记已用、发送未生效卡、不改 HP 并无缝继续原生结构流程
			await L.resetFullRepairTalentState(luckyMech);
			ok(!L.getCombatState(luckyMech).usedCustomPaintJob && L.canTriggerCustomPaintJob(luckyMech), "全面维修后定制涂装作业自动恢复可用");
			nextD6 = 4;
			const res4 = await wrappedPreStruct({ actor: luckyMech, data: {} });
			ok(
				res4 === true
				&& origStructCalls === 2
				&& luckyMech.system.hp.value === -2
				&& L.getCombatState(luckyMech).usedCustomPaintJob === true
				&& paintMsgs125.length === 2
				&& /未生效/.test(paintMsgs125[1].data.flavor),
				"首次结构伤害掷出 1–5 时：标记已消耗、发送未生效 1d6 卡、不改 HP 并无缝继续结算原生结构伤害"
			);

			// 5) 兼容中文别名「个人涂装」+ 机甲表战术栏状态显示与手动切换重置
			const aliasMech = mkPaintMech({ hp: 0, lid: "", sysName: "个人涂装" });
			ok(
				Boolean(L.findCustomPaintJobSystem(aliasMech))
				&& /toggleCustomPaint/.test(L.renderTalentControlHTML(aliasMech))
				&& /定制涂装：可用/.test(L.renderTalentControlHTML(aliasMech)),
				"兼容自定义名称「个人涂装」，并在机甲战术栏显示「定制涂装：可用」状态按钮"
			);
			await L.executeTalentSheetAction(aliasMech, "toggleCustomPaint");
			const afterToggleOff = L.renderTalentControlHTML(aliasMech);
			await L.executeTalentSheetAction(aliasMech, "toggleCustomPaint");
			const afterToggleOn = L.renderTalentControlHTML(aliasMech);
			ok(
				/定制涂装：已用/.test(afterToggleOff) && /定制涂装：可用/.test(afterToggleOn),
				"机甲战术栏点击定制涂装按钮可手动切换已用 / 可用状态，方便撤销伤害或房规重置"
			);

			ctx.Roll = prevRoll125;
			ctx.ChatMessage = prevChat125;
			ctx.game.lancer = prevLancer125;
			ctx.ui = prevUi125;
		}

		// ---- v1.27.0 被推（非自愿移动）与守望（Overwatch）全套判定修复回归测试
		{
			const prevCombat127 = ctx.game.combat;
			const prevCanvas127 = ctx.canvas;
			const prevUsers127 = ctx.game.users;
			const prevChat127 = ctx.ChatMessage;
			const prevConfig127 = ctx.CONFIG;

			const owMsgs127 = [];
			ctx.ChatMessage = {
				...(prevChat127 ?? {}),
				getSpeaker: ({ actor } = {}) => ({ alias: actor?.name ?? "" }),
				create: async data => { owMsgs127.push(data); return data; },
			};
			ctx.CONFIG = {
				...(prevConfig127 ?? {}),
				Token: {
					movement: {
						actions: {
							walk: { teleport: false },
							fly: { teleport: false },
							forced: { teleport: true },
							teleport: { teleport: true },
							blink: { teleport: false },
							displace: { teleport: false },
						},
					},
				},
			};
			ctx.game.users = { activeGM: { isSelf: true } };

			const grid127 = {
				size: 100, distance: 1, isGridless: false,
				getOffset: pt => ({ i: Math.floor(pt.y / 100), j: Math.floor(pt.x / 100) }),
				getCenterPoint: off => ({ x: off.j * 100 + 50, y: off.i * 100 + 50 }),
				measurePath: ([p, q]) => ({ spaces: Math.max(Math.abs(Math.floor(p.x / 100) - Math.floor(q.x / 100)), Math.abs(Math.floor(p.y / 100) - Math.floor(q.y / 100))) }),
			};
			const mkActor127 = (id, name, { type = "mech", statuses = [], items = [], mounts = null, pilotItems = [] } = {}) => {
				const flags = {};
				const st = new Set(statuses);
				return {
					id, uuid: `Actor.${id}`, name, type, isOwner: true,
					is_mech: () => type === "mech",
					is_npc: () => type === "npc",
					statuses: st,
					items,
					system: {
						action_tracker: { reaction: true },
						pilot: pilotItems.length ? { value: { items: pilotItems, itemTypes: { talent: pilotItems } } } : null,
						loadout: mounts ? { weapon_mounts: mounts, systems: [] } : {},
					},
					getFlag: (_ns, k) => flags[k],
					setFlag: async (_ns, k, v) => { flags[k] = v; },
				};
			};
			const wShotgun = { id: "w_sg127", uuid: "Item.w_sg127", name: "霰弹枪", type: "mech_weapon", system: { size: "Main", active_profile: { type: "CQB", range: [{ type: "Threat", val: 3 }], tags: [] } } };
			const wSword = { id: "w_sw127", uuid: "Item.w_sw127", name: "战术刃", type: "mech_weapon", system: { size: "Main", active_profile: { type: "Melee", range: [{ type: "Threat", val: 1 }], tags: [] } } };
			const pcWatcher = mkActor127("pc_w127", "玩家先锋", {
				items: [wShotgun],
				mounts: [{ bracing: false, slots: [{ weapon: { value: wShotgun } }] }],
				pilotItems: [{ type: "talent", system: { lid: "t_vanguard", curr_rank: 3 } }],
			});
			const npcWatcher = mkActor127("npc_w127", "敌方近卫", {
				type: "npc",
				items: [{ id: "nw127", uuid: "Item.nw127", name: "充能刃", type: "npc_feature", system: { type: "Weapon", weapon_type: "Main Melee", range: [{ type: "Threat", val: 1 }], tags: [] } }],
			});
			const pcMover = mkActor127("pc_m127", "玩家突击", { items: [wSword], mounts: [{ bracing: false, slots: [{ weapon: { value: wSword } }] }] });
			const npcMover = mkActor127("npc_m127", "敌方杂兵", { type: "npc" });

			const mkTok127 = (id, actor, x, y, disp, elev = 0) => {
				const doc = { id, uuid: `Scene.s127.Token.${id}`, name: actor.name, x, y, elevation: elev, width: 1, height: 1, disposition: disp, movementAction: "walk", actor };
				const tok = { id, uuid: doc.uuid, name: actor.name, x, y, elevation: elev, center: { x: x + 50, y: y + 50 }, actor, document: doc };
				doc.object = tok;
				return tok;
			};
			const tPcW = mkTok127("tpw", pcWatcher, 0, 0, 1, 0);
			const tNpcW = mkTok127("tnw", npcWatcher, 0, 200, -1, 0);
			const tPcM = mkTok127("tpm", pcMover, 100, 200, 1, 0);
			const tNpcM = mkTok127("tnm", npcMover, 100, 0, -1, 0);

			const allToks127 = [tPcW, tNpcW, tPcM, tNpcM];
			ctx.canvas = {
				grid: grid127,
				tokens: { placeables: allToks127, get: id => allToks127.find(t => t.id === id) ?? null },
			};
			ctx.game.combat = { id: "c127", started: true, round: 1, turn: 0, combatant: { id: "cb_pc", tokenId: tPcM.id, actor: pcMover } };
			L.resetOverwatchPromptDedup();
			L.seedLastKnownTokenPositions();

			// 1) Foundry v13 强制移动（forced）、传送（teleport）、闪现（blink）、置换（displace）不触发守望
			ctx.game.combat.combatant = { id: "cb_npc", tokenId: tNpcM.id, actor: npcMover };
			tNpcM.document.x = 100; tNpcM.x = 100; L.recordTokenPosition(tNpcM.document);
			tNpcM.document.x = 300; tNpcM.x = 300;
			owMsgs127.length = 0;
			await L.onOverwatchTokenUpdate(tNpcM.document, { x: 300 }, { movement: { [tNpcM.id]: { origin: { x: 100, y: 0, elevation: 0 }, passed: { waypoints: [{ x: 100, y: 0, action: "walk" }, { x: 300, y: 0, action: "forced" }] } } } }, "gm1");
			ok(owMsgs127.length === 0, "Foundry v13 强制移动（movementAction=forced）绝不触发守望");

			tNpcM.document.x = 100; L.recordTokenPosition(tNpcM.document);
			tNpcM.document.x = 300;
			await L.onOverwatchTokenUpdate(tNpcM.document, { x: 300, movementAction: "teleport" }, {}, "gm1");
			await L.onOverwatchTokenUpdate(tNpcM.document, { x: 400, movementAction: "displace" }, {}, "gm1");
			ok(owMsgs127.length === 0, "Foundry v13 传送（teleport）与置换（displace）绝不触发守望");

			// 2) 他人回合内普通拖动（模拟 GM 结算击退/推/拉时未切 forced 模式）：绝不误触发守望！
			ctx.game.combat.combatant = { id: "cb_pc", tokenId: tPcW.id, actor: pcWatcher }; // 当前是玩家先锋的回合！
			tNpcM.document.x = 100; tNpcM.document.movementAction = "walk"; L.recordTokenPosition(tNpcM.document);
			tNpcM.document.x = 200;
			owMsgs127.length = 0;
			await L.onOverwatchTokenUpdate(tNpcM.document, { x: 200 }, {}, "gm1");
			ok(owMsgs127.length === 0, "在玩家回合内拖动被击退/被推的敌方棋子（即使未切换 forced 模式）不误触发守望");

			// 3) 固定（immobilized）/ 晕眩（stunned）/ 关机（shutdown）单位被拖动必属非自愿移动：绝不触发守望！
			ctx.game.combat.combatant = { id: "cb_npc", tokenId: tNpcM.id, actor: npcMover };
			npcMover.statuses.add("immobilized");
			tNpcM.document.x = 100; L.recordTokenPosition(tNpcM.document);
			tNpcM.document.x = 200;
			owMsgs127.length = 0;
			await L.onOverwatchTokenUpdate(tNpcM.document, { x: 200 }, {}, "gm1");
			ok(owMsgs127.length === 0, "处于「固定」状态的角色被推/拉移动时不触发守望");
			npcMover.statuses.delete("immobilized");

			npcMover.statuses.add("stunned");
			tNpcM.document.x = 100; L.recordTokenPosition(tNpcM.document);
			tNpcM.document.x = 200;
			await L.onOverwatchTokenUpdate(tNpcM.document, { x: 200 }, {}, "gm1");
			ok(owMsgs127.length === 0, "处于「晕眩」状态的角色被推/拉移动时不触发守望");
			npcMover.statuses.delete("stunned");

			// 4) H0R_OS I「木偶系统」（Puppet Systems）例外：即使在施法者回合且用 forced 模式，按规则仍正常触发守望！
			ctx.game.combat.combatant = { id: "cb_pc", tokenId: tPcW.id, actor: pcWatcher };
			L.resetOverwatchPromptDedup();
			L.trackPuppetSystemsFromMessage({
				content: "<p>木偶系统：目标以直线朝你选择的方向移动至多等于其速度的距离。此移动无视交战，并正常引发反应。</p>",
				flags: { lancer: { attackData: { targets: [{ uuid: tNpcM.uuid, hit: true }] } } },
			});
			tNpcM.document.x = 100; L.recordTokenPosition(tNpcM.document);
			tNpcM.document.x = 200;
			owMsgs127.length = 0;
			await L.onOverwatchTokenUpdate(tNpcM.document, { x: 200 }, { movement: { [tNpcM.id]: { origin: { x: 100, y: 0, elevation: 0 }, passed: { waypoints: [{ x: 100, y: 0 }, { x: 200, y: 0, action: "forced" }] } } } }, "gm1");
			ok(
				owMsgs127.length === 1 && /木偶系统移动/.test(owMsgs127[0].content) && owMsgs127[0].flags["lancer-cn"].overwatchPrompt.puppetMove === true,
				"H0R_OS I「木偶系统」强制移动在施法者回合内按规则正确触发守望并标注说明"
			);

			// 5) 多人联机修复：玩家在自己客户端移动机甲（GM 端没有 preUpdateToken），GM 端经 options.movement.origin 或 lastKnownTokenPos 仍准确触发守望！
			ctx.game.combat.combatant = { id: "cb_pcm", tokenId: tPcM.id, actor: pcMover };
			L.resetOverwatchPromptDedup();
			tPcM.document.x = 100; tPcM.document.y = 200; tPcM.document.elevation = 0;
			L.recordTokenPosition(tPcM.document); // GM 端仅有上次位置缓存，未调用 onPreUpdateTokenOverwatch
			tPcM.document.x = 200;
			owMsgs127.length = 0;
			await L.onOverwatchTokenUpdate(tPcM.document, { x: 200 }, {}, "player_user_id");
			ok(owMsgs127.length === 1 && owMsgs127[0].flags["lancer-cn"].overwatchPrompt.watchers[0].watcherName === "敌方近卫", "多人联机中玩家自主移动（GM 端无 preUpdateToken）时，GM 端仍能依靠跨端位置缓存准确触发守望");

			// 6) 3D 高度差判定：高空飞行（高度 5）飞越地面威胁 1 敌人头顶不触发地面近战守望；垂直起飞出威胁则触发
			L.resetOverwatchPromptDedup();
			tPcM.document.x = 0; tPcM.document.y = 200; tPcM.document.elevation = 5;
			L.recordTokenPosition(tPcM.document);
			tPcM.document.x = 200;
			owMsgs127.length = 0;
			await L.onOverwatchTokenUpdate(tPcM.document, { x: 200 }, {}, "player_user_id");
			ok(owMsgs127.length === 0, "高度 5 飞越地面威胁 1 敌人头顶时按 3D 距离（5 > 1）不误触发地面近战守望");

			tPcM.document.x = 100; tPcM.document.y = 200; tPcM.document.elevation = 0;
			L.recordTokenPosition(tPcM.document);
			tPcM.document.elevation = 3;
			owMsgs127.length = 0;
			await L.onOverwatchTokenUpdate(tPcM.document, { elevation: 3 }, {}, "player_user_id");
			ok(owMsgs127.length === 1, "在敌方地面威胁内垂直起飞（elevation 0 → 3）正确触发守望");

			// 7) 折线路径擦边进入先锋 III「永远警惕」威胁（起点 5 格 → 途经 2 格 → 终点 5 格）
			ctx.game.combat.combatant = { id: "cb_npc", tokenId: tNpcM.id, actor: npcMover };
			L.resetOverwatchPromptDedup();
			tNpcM.document.x = 500; tNpcM.document.y = 0; tNpcM.document.elevation = 0;
			L.recordTokenPosition(tNpcM.document);
			tNpcM.document.x = 500; tNpcM.document.y = 400;
			owMsgs127.length = 0;
			await L.onOverwatchTokenUpdate(tNpcM.document, { y: 400 }, {
				movement: {
					[tNpcM.id]: {
						origin: { x: 500, y: 0, elevation: 0 },
						passed: { waypoints: [{ x: 500, y: 0, action: "walk" }, { x: 200, y: 0, action: "walk" }, { x: 500, y: 400, action: "walk" }] },
					},
				},
			}, "gm1");
			ok(
				owMsgs127.length === 1 && owMsgs127[0].flags["lancer-cn"].overwatchPrompt.watchers[0].weapons[0].triggerMode === "vanguardEnter",
				"折线路径从威胁外途经先锋 III CQB 威胁内再离开时，正确捕获中间路径点并触发「永远警惕」守望"
			);

			// 8) 爆米花先攻 turn=null 与 turn=0 区分，以及空挂载点不回退未装备仓库武器
			ctx.game.combat.turn = null;
			ctx.game.combat.combatant = null;
			const idleStamp = L.currentCombatStamp();
			ctx.game.combat.turn = 0;
			ctx.game.combat.combatant = { id: "cb_a" };
			const turn0Stamp = L.currentCombatStamp();
			ok(idleStamp.turnKey !== turn0Stamp.turnKey && /_tidle$/.test(idleStamp.turnKey), "LANCER 爆米花先攻回合间隙（turn=null）与第 0 回合（turn=0）使用不同 turnKey，不再冲突");

			const emptyMountMech = mkActor127("em127", "卸武机", {
				items: [wSword],
				mounts: [{ bracing: false, slots: [{ weapon: null }] }],
			});
			ok(L.eligibleOverwatchWeapons(emptyMountMech).length === 0, "挂载点全为空时，守望不错误回退使用仓库里未挂载的备用武器");

			// ---- v1.27.1 NPC 守望每轮多次触发根因修复回归测试
			const prevMsgs1271 = ctx.game.messages;
			const prevFromUuid1271 = ctx.fromUuidSync;
			const prevFlows1271 = ctx.game.lancer.flows;
			const prevFlowSteps1271 = ctx.game.lancer.flowSteps;
			const prevFoundry1271 = ctx.foundry;
			const prevActors1271 = ctx.game.actors;
			const prevTargets1271 = ctx.game.user.targets;

			const docMap1271 = {};
			const msgList1271 = [];
			const msgMap1271 = new Map();
			ctx.game.messages = {
				values: () => msgList1271.values(),
				get: id => msgMap1271.get(id) ?? null,
			};
			ctx.ChatMessage = {
				getSpeaker: ({ actor } = {}) => ({ actor: actor?.id }),
				create: async data => {
					const id = `ow1271_${msgList1271.length + 1}`;
					const m = {
						id,
						...data,
						isAuthor: true,
						flags: JSON.parse(JSON.stringify(data.flags ?? {})),
						getFlag(sc, k) { return this.flags?.[sc]?.[k]; },
						async setFlag(sc, k, v) { ((this.flags ??= {})[sc] ??= {})[k] = v; },
					};
					msgList1271.push(m);
					msgMap1271.set(id, m);
					owMsgs127.push(m);
					return m;
				},
			};

			const mkSynNpc1271 = (tokId, baseId, name, extraItems = []) => {
				const a = mkActor127(`${tokId}_${baseId}`, name, { type: "npc", items: extraItems });
				a.id = baseId;
				a.isToken = true;
				a.uuid = `Scene.s127.Token.${tokId}.Actor.${baseId}`;
				a.system.action_tracker = { protocol: true, move: 4, full: true, quick: true, reaction: true, free: true };
				a.update = async patch => {
					if ("system.action_tracker.reaction" in patch) a.system.action_tracker.reaction = patch["system.action_tracker.reaction"];
				};
				a.toggleStatusEffect = async (sid, { active } = {}) => {
					if (active) a.statuses.add(sid);
					else a.statuses.delete(sid);
					return active;
				};
				const tok = mkTok127(tokId, a, 0, 0, -1, 0);
				a.token = tok.document;
				tok.document.actorId = baseId;
				docMap1271[tok.uuid] = tok.document;
				docMap1271[a.uuid] = a;
				return { actor: a, tok };
			};

			const npcRifle1271 = { id: "nw_rif1", uuid: "Scene.s127.Token.tnpc_a.Actor.npc_base_a.Item.nw_rif1", name: "突击步枪", type: "npc_feature", is_npc_feature: () => true, is_weapon: () => true, system: { type: "Weapon", weapon_type: "Main Rifle", range: [{ type: "Range", val: 10 }, { type: "Threat", val: 3 }], tags: [] } };
			const { actor: synNpcA, tok: tokNpcA } = mkSynNpc1271("tnpc_a", "npc_base_a", "突击手 1", [npcRifle1271]);
			const pc1Act1271 = mkActor127("pc1_1271", "玩家机甲 1");
			const pc2Act1271 = mkActor127("pc2_1271", "玩家机甲 2");
			const tokPc1 = mkTok127("tpc1", pc1Act1271, 100, 0, 1, 0);
			const tokPc2 = mkTok127("tpc2", pc2Act1271, 0, 100, 1, 0);
			docMap1271[tokPc1.uuid] = tokPc1.document;
			docMap1271[tokPc2.uuid] = tokPc2.document;
			docMap1271[pc1Act1271.uuid] = pc1Act1271;
			docMap1271[pc2Act1271.uuid] = pc2Act1271;
			ctx.fromUuidSync = u => docMap1271[u] ?? prevFromUuid1271?.(u) ?? null;
			ctx.canvas.tokens.placeables = [tokNpcA, tokPc1, tokPc2];
			ctx.canvas.tokens.controlled = [];
			ctx.canvas.tokens.get = id => ctx.canvas.tokens.placeables.find(t => t.id === id) ?? null;

			const combs1271 = [
				{ id: "cb_pc1", tokenId: "tpc1", actorId: pc1Act1271.id, actor: pc1Act1271, token: tokPc1.document },
				{ id: "cb_pc2", tokenId: "tpc2", actorId: pc2Act1271.id, actor: pc2Act1271, token: tokPc2.document },
				{ id: "cb_npca", tokenId: "tnpc_a", actorId: synNpcA.id, actor: synNpcA, token: tokNpcA.document },
			];
			combs1271.get = cid => combs1271.find(c => c.id === cid);
			ctx.game.combat = {
				id: "cmb1271", started: true, round: 1, turn: 0,
				combatant: combs1271[0],
				previous: { combatantId: null },
				current: { combatantId: "cb_pc1" },
				combatants: combs1271,
			};
			ctx.game.user.isGM = true;
			ctx.game.user.targets = new Set([tokPc1]);
			ctx.game.actors = [pc1Act1271, pc2Act1271];

			// 1) GM 不点聊天卡、直接从 NPC 角色表掷武器骰履行守望：自动消耗 usedOverwatchRound + 回写提醒卡，同轮后续回合绝不再次触发
			L.resetOverwatchPromptDedup();
			owMsgs127.length = 0;
			L.onPreUpdateTokenOverwatch(tokPc1.document, { x: 200 });
			tokPc1.document.x = 200; tokPc1.x = 200;
			await L.onOverwatchTokenUpdate(tokPc1.document, { x: 200 }, {}, "p1");
			ok(owMsgs127.length === 1, "第 1 轮玩家 1 在 NPC 威胁内移动触发第 1 次守望提醒卡");
			const cardR1T0 = owMsgs127[0];

			const steps1271 = new Map([
				["initAttackData", async st => {
					st.data = {
						...(st.data ?? {}),
						title: st.item?.name ?? "",
						attack_type: "Ranged",
						acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: { melee: false, thrown: false, engaged: false }, targets: [{ target: tokPc1, targetUuid: tokPc1.uuid, accuracy: 0, difficulty: 0, cover: 0 }] },
					};
					return true;
				}],
				["printAttackCard", async () => true],
				["initSystemUseData", async () => true],
			]);
			ctx.game.lancer.flowSteps = steps1271;
			L.patchLancerFlows();
			const directNpcAtkState = { actor: synNpcA, item: npcRifle1271, data: {} };
			await steps1271.get("initAttackData")(directNpcAtkState, {});
			await steps1271.get("printAttackCard")(directNpcAtkState, {});
			ok(
				directNpcAtkState.data._lancerCnOverwatchAttack === true
				&& L.getCombatState(synNpcA).usedOverwatchRound === true
				&& synNpcA.system.action_tracker.reaction === false
				&& cardR1T0.flags["lancer-cn"].overwatchPrompt.watchers[0].triggeredWeaponName === "突击步枪",
				"GM 直接从 NPC 角色表在他人回合掷武器骰履行守望时，自动标记本轮已守望、扣减反应并回写提醒卡"
			);

			// 切换到同轮玩家 2 回合：反应标记恢复，但本轮守望仍锁定，玩家 2 移动不再触发守望
			ctx.game.combat.turn = 1;
			ctx.game.combat.combatant = combs1271[1];
			ctx.game.combat.previous = { combatantId: "cb_pc1" };
			ctx.game.combat.current = { combatantId: "cb_pc2" };
			await L.onUpdateCombatTurnEnd(ctx.game.combat, { turn: 1 }, { direction: 1 });
			ok(
				synNpcA.system.action_tracker.reaction === true && L.getCombatState(synNpcA).usedOverwatchRound === true,
				"同轮换到下一回合时仅恢复每回合反应标记，绝不误清 NPC 的每轮守望锁定"
			);
			owMsgs127.length = 0;
			L.onPreUpdateTokenOverwatch(tokPc2.document, { x: 0, y: 200 });
			tokPc2.document.y = 200; tokPc2.y = 200;
			await L.onOverwatchTokenUpdate(tokPc2.document, { y: 200 }, {}, "p2");
			ok(owMsgs127.length === 0, "同一轮内 NPC 已发动过守望后，后续其他玩家移动绝不会再次触发该 NPC 守望");

			// 2) 进入第 2 轮：单次原子重置清空 usedOverwatchRound；旧卡自动显示过期；已消耗后同轮旧卡禁用按钮且 GM 重复触发需二次确认
			ctx.game.combat.round = 2;
			ctx.game.combat.turn = 0;
			ctx.game.combat.combatant = combs1271[0];
			ctx.game.combat.previous = { combatantId: "cb_pc2" };
			ctx.game.combat.current = { combatantId: "cb_pc1" };
			await L.onUpdateCombatTurnEnd(ctx.game.combat, { round: 2, turn: 0 }, { direction: 1 });
			ok(L.getCombatState(synNpcA).usedOverwatchRound === false, "进入新一轮后 NPC 的每轮守望次数正确重置");

			// 旧轮提醒卡（若未触发）在新轮渲染时自动标为过期
			const staleR1Card = {
				id: "stale_r1",
				flags: { "lancer-cn": { overwatchPrompt: { roundKey: "cmb1271_r1", turnKey: "cmb1271_r1_t0_cb_pc1", moverUuid: tokPc1.uuid, moverName: "玩家机甲 1", dismissed: false, watchers: [{ watcherUuid: tokNpcA.uuid, watcherName: "突击手 1", triggeredWeaponName: null, weapons: [{ id: "nw_rif1", name: "突击步枪", threat: 3 }] }] } } },
				getFlag(sc, k) { return this.flags?.[sc]?.[k]; },
			};
			let staleR1Html = "";
			L.onRenderChatMessage(staleR1Card, { querySelector: sel => (sel === ".message-content" ? { insertAdjacentHTML: (_p, h) => { staleR1Html = h; }, querySelector: () => null } : null) });
			ok(staleR1Html.includes("上一轮守望提示已过期") && !staleR1Html.includes("data-lancer-cn-overwatch="), "上一轮残留的未点击守望提醒卡在跨轮后自动失效，不再显示可点武器按钮");

			// 第 2 轮：Turn 0 产生 Card A（GM 暂未点）→ Turn 1 产生 Card B（GM 点击发动守望）→ Card A 渲染立即显示本轮守望已消耗
			tokPc1.document.x = 100; tokPc1.x = 100;
			L.recordTokenPosition(tokPc1.document, { x: 100, y: 0, elevation: 0 });
			owMsgs127.length = 0;
			L.onPreUpdateTokenOverwatch(tokPc1.document, { x: 200 });
			tokPc1.document.x = 200; tokPc1.x = 200;
			await L.onOverwatchTokenUpdate(tokPc1.document, { x: 200 }, {}, "p1");
			const cardR2A = owMsgs127[0];
			let owFlowExecCount = 0;
			ctx.game.lancer.flows = new Map([
				["WeaponAttackFlow", class {
					constructor() { this.state = { actor: synNpcA, item: npcRifle1271, data: {} }; }
					async begin() { owFlowExecCount += 1; return true; }
				}],
			]);
			const okR2First = await L.executeOverwatchAttack(synNpcA, { weaponId: "nw_rif1", targetTokenOrUuid: tokPc1.uuid });
			ok(okR2First === true && owFlowExecCount === 1 && L.getCombatState(synNpcA).usedOverwatchRound === true, "第 2 轮 NPC 首次点击守望正常执行并锁定本轮守望");

			let cardR2AHtml = "";
			L.onRenderChatMessage(cardR2A, { querySelector: sel => (sel === ".message-content" ? { insertAdjacentHTML: (_p, h) => { cardR2AHtml = h; }, querySelector: () => null } : null) });
			ok(cardR2AHtml.includes("本轮守望已消耗") && !cardR2AHtml.includes("data-lancer-cn-overwatch="), "同轮其他未点击的旧守望卡在 NPC 已消耗守望后自动关闭按钮，显示「本轮守望已消耗」");

			// GM 在同轮再次尝试发动该 NPC 守望时弹出确认框：取消则拦截，确认才允许越权
			let gmConfirmPrompts = 0;
			let gmConfirmAnswer = false;
			ctx.foundry = { ...(prevFoundry1271 ?? {}), applications: { api: { DialogV2: { confirm: async () => { gmConfirmPrompts += 1; return gmConfirmAnswer; } } } } };
			const blockedGmRepeat = await L.executeOverwatchAttack(synNpcA, { weaponId: "nw_rif1", targetTokenOrUuid: tokPc2.uuid });
			ok(blockedGmRepeat === false && gmConfirmPrompts === 1 && owFlowExecCount === 1, "GM 误点已消耗守望的 NPC 时弹出越权确认框，取消即拦截不再静默连发");
			gmConfirmAnswer = true;
			const allowedGmRepeat = await L.executeOverwatchAttack(synNpcA, { weaponId: "nw_rif1", targetTokenOrUuid: tokPc2.uuid });
			ok(allowedGmRepeat === true && gmConfirmPrompts === 2 && owFlowExecCount === 2, "GM 在越权确认框主动确认后仍可按需放行");

			// 3) 哨兵「子夜之眼」不再把敌方施加的缓慢误判为无限守望；仅主动激活「子夜之眼」才变为 1/回合；且「自反式打击 / 护卫」消耗本轮守望
			const sentinelFeatEye = { id: "sf_eye", uuid: "Item.sf_eye", name: "子夜之眼", type: "npc_feature", system: { lid: "npcf_cn_sentinel_3", type: "System" } };
			const sentinelFeatGuard = { id: "sf_bg", uuid: "Item.sf_bg", name: "护卫", type: "npc_feature", system: { lid: "npcf_cn_sentinel_7", type: "Reaction", tags: [{ lid: "tg_reaction" }] } };
			const { actor: synSent, tok: tokSent } = mkSynNpc1271("tsent", "npc_base_sent", "哨兵测试", [sentinelFeatEye, sentinelFeatGuard]);
			synSent.statuses.add("slow");
			ok(!L.hasUnlimitedOverwatchPerRound(synSent), "哨兵仅被敌方施加「缓慢」但未主动开启「子夜之眼」时，绝不误解锁无限每轮守望");
			const eyeCardMsg = {
				id: "eye_msg_1",
				isAuthor: true,
				content: `<div class="card clipped-bot" data-uuid="${synSent.uuid}"><div class="lancer-header">// 子夜之眼 //</div><div class="effect-text">哨兵缓慢，但守望的 1/回合取代 1/轮。</div></div>`,
				flags: { "lancer-cn": { cardItemMeta: { actorUuid: synSent.uuid, itemUuid: sentinelFeatEye.uuid } } },
				getFlag(sc, k) { return this.flags?.[sc]?.[k]; },
				async setFlag(sc, k, v) { ((this.flags ??= {})[sc] ??= {})[k] = v; },
			};
			docMap1271[sentinelFeatEye.uuid] = sentinelFeatEye;
			await L.onCreateChatMessage(eyeCardMsg, {}, ctx.game.user.id);
			ok(L.getCombatState(synSent).eyeOfMidnightActive === true && L.unlimitedOverwatchReason(synSent) === "子夜之眼", "哨兵主动激活「子夜之眼」后正确进入 1/回合守望模式");
			await L.onCreateChatMessage(eyeCardMsg, {}, ctx.game.user.id);
			ok(L.getCombatState(synSent).eyeOfMidnightActive === false && !L.hasUnlimitedOverwatchPerRound(synSent) && !synSent.statuses.has("slow"), "哨兵再次激活「子夜之眼」终止后解除缓慢并恢复 1/轮守望限制");

			// 哨兵「自反式打击 / 护卫」反应消耗 usedOverwatchRound
			const bgState = { actor: synSent, item: sentinelFeatGuard, data: { title: "自反式打击" } };
			await steps1271.get("initSystemUseData")(bgState, {});
			ok(L.getCombatState(synSent).usedOverwatchRound === true, "哨兵触发「护卫 / 自反式打击」反应时同步消耗本轮守望次数");

			// 4) GM 从侧边栏打开非链接 NPC 基础角色卡执行守望时，canonicalCombatActor 自动归一到场上唯一合成指示物，防止状态与地图棋子脱节
			const baseNpcClone = mkActor127("npc_base_a", "突击手基础卡", { type: "npc", items: [npcRifle1271] });
			baseNpcClone.isToken = false;
			baseNpcClone.token = null;
			ok(L.canonicalCombatActor(baseNpcClone) === synNpcA, "非链接 NPC 基础角色在场景有唯一指示物时自动归一到该合成指示物角色");

			// 5) 爆米花先攻空闲回合（turn === null）内，2 秒内连续拖格不会重复弹出多张守望提醒卡
			const { actor: synNpcIdle, tok: tokNpcIdle } = mkSynNpc1271("tnpc_idle", "npc_base_idle", "守卫 NPC", [npcRifle1271]);
			ctx.canvas.tokens.placeables = [tokNpcIdle, tokPc1];
			ctx.game.combat.turn = null;
			ctx.game.combat.combatant = null;
			L.resetOverwatchPromptDedup();
			owMsgs127.length = 0;
			tokPc1.document.x = 100; tokPc1.x = 100;
			L.onPreUpdateTokenOverwatch(tokPc1.document, { x: 200 });
			tokPc1.document.x = 200; tokPc1.x = 200;
			await L.onOverwatchTokenUpdate(tokPc1.document, { x: 200 }, {}, "p1");
			L.onPreUpdateTokenOverwatch(tokPc1.document, { x: 300 });
			tokPc1.document.x = 300; tokPc1.x = 300;
			await L.onOverwatchTokenUpdate(tokPc1.document, { x: 300 }, {}, "p1");
			ok(owMsgs127.length === 1, "爆米花先攻回合间隙（turn=null）内连续拖格触发 12 秒去重，不再连发多张守望提醒卡");

			ctx.game.messages = prevMsgs1271;
			ctx.fromUuidSync = prevFromUuid1271;
			ctx.game.lancer.flows = prevFlows1271;
			ctx.game.lancer.flowSteps = prevFlowSteps1271;
			ctx.foundry = prevFoundry1271;
			ctx.game.actors = prevActors1271;
			ctx.game.user.targets = prevTargets1271;

			ctx.game.combat = prevCombat127;
			ctx.canvas = prevCanvas127;
			ctx.game.users = prevUsers127;
			ctx.ChatMessage = prevChat127;
			ctx.CONFIG = prevConfig127;
		}
		// ---- v1.28.0 全量 32+ 项天赋自动化补完（核心 + 官方扩展 + 第三方扩展）回归测试
		{
			const prevCombat128 = ctx.game.combat;
			const prevCanvas128 = ctx.canvas;
			const prevUsers128 = ctx.game.users;
			const prevChat128 = ctx.ChatMessage;
			const prevMsgs128 = ctx.game.messages;
			const prevFromUuid128 = ctx.fromUuidSync;
			const prevFlows128 = ctx.game.lancer.flows;
			const prevFlowSteps128 = ctx.game.lancer.flowSteps;
			const prevRoll128 = ctx.Roll;
			const prevTargets128 = ctx.game.user.targets;

			const chats128 = [];
			const actorMap128 = new Map();
			const tokenMap128 = new Map();
			const rollQueue128 = [];

			ctx.Roll = class TestRoll128 {
				constructor(formula) {
					this.formula = String(formula);
					this.total = 0;
					this.terms = [];
					this.dice = [];
				}
				async evaluate() {
					const q = rollQueue128.length ? rollQueue128.shift() : null;
					if (typeof q === "number") {
						this.total = q;
						this.terms = [{ faces: 20, results: [{ result: q, active: true }] }];
						this.dice = this.terms;
					} else if (q && typeof q === "object") {
						this.total = Number(q.total ?? 10);
						this.terms = q.terms ?? [{ faces: q.faces ?? 6, results: (q.results ?? [this.total]).map(r => ({ result: r, active: true })) }];
						this.dice = this.terms;
					} else {
						// 确定性解析基础常量（如 "10+2" 或 "1" 或 "1d3+3"）
						let sum = 0;
						for (const m of this.formula.matchAll(/([+-]?)\s*(?:(\d*)d(\d+)(?:k[hl]?\d+)?|(\d+))/gi)) {
							const sign = m[1] === "-" ? -1 : 1;
							if (m[3]) sum += sign * (Number(m[2] || 1) * Math.min(Number(m[3]), 4));
							else if (m[4]) sum += sign * Number(m[4]);
						}
						this.total = sum;
						this.terms = [{ faces: 20, results: [{ result: this.total, active: true }] }];
						this.dice = this.terms;
					}
					return this;
				}
				async getTooltip() { return ""; }
				async toMessage(data) { return ctx.ChatMessage.create(data ?? {}); }
			};

			ctx.ChatMessage = {
				getSpeaker: ({ actor } = {}) => ({ actor: actor?.id ?? "" }),
				create: async data => {
					const m = {
						id: `m128_${chats128.length + 1}`,
						content: data?.content ?? "",
						flags: JSON.parse(JSON.stringify(data?.flags ?? {})),
						isAuthor: true,
						getFlag(ns, key) { return this.flags?.[ns]?.[key]; },
						async setFlag(ns, key, val) { this.flags[ns] = this.flags[ns] ?? {}; this.flags[ns][key] = val; },
					};
					chats128.push(m);
					return m;
				},
			};
			ctx.game.messages = { contents: chats128, get: id => chats128.find(m => m.id === id), [Symbol.iterator]: () => chats128[Symbol.iterator]() };
			ctx.game.users = { activeGM: { id: "u1", isSelf: true }, contents: [{ id: "u1", isGM: true, active: true }] };
			ctx.game.user.isGM = true;
			ctx.game.user.id = "u1";
			ctx.game.user.targets = new Set();

			const mkItem128 = (id, name, type, sys = {}) => {
				const it = {
					id, uuid: `Item.${id}`, name, type,
					system: { destroyed: false, loaded: true, ...sys },
					getTags: () => sys.tags ?? sys.profiles?.[0]?.tags ?? [],
					currentProfile: () => sys.profiles?.[0] ?? null,
					async update(patch) {
						for (const [k, v] of Object.entries(patch)) {
							const segs = k.split(".");
							let cur = it;
							for (let i = 0; i < segs.length - 1; i++) { cur[segs[i]] = cur[segs[i]] ?? {}; cur = cur[segs[i]]; }
							cur[segs[segs.length - 1]] = v;
						}
					},
				};
				return it;
			};

			const mkMech128 = (id, name, { talents = [], items = [], frameLid = "mf_standard_pattern_i_everest", hp = 12, maxHp = 12, heat = 0, maxHeat = 6, burn = 0, armor = 1, size = 1, evasion = 10, edef = 10, grit = 2, repairs = 4, structure = 4, type = "mech", ownerUuid = null } = {}) => {
				const pilot = {
					id: `p_${id}`, uuid: `Actor.p_${id}`, name: `${name}驾驶员`, type: "pilot", isOwner: true,
					system: { grit, active_mech: null },
					itemTypes: { talent: talents.map(([lid, rank]) => ({ type: "talent", system: { lid, curr_rank: rank, counters: [] } })) },
					items: talents.map(([lid, rank]) => ({ type: "talent", system: { lid, curr_rank: rank, counters: [] } })),
				};
				const flags = {};
				const statuses = new Set();
				const actor = {
					id, uuid: `Actor.${id}`, name, type, isOwner: true,
					statuses, flags,
					items: [
						...(type === "mech" ? [{ type: "frame", system: { lid: frameLid } }] : []),
						...items,
					],
					system: {
						hp: { value: hp, max: maxHp },
						heat: { value: heat, max: maxHeat },
						overshield: { value: 0 },
						burn, armor, size, evasion, edef, speed: 4, save: 12, grit,
						hull: 2, agi: 1, sys: 1, eng: 1,
						repairs: { value: repairs, max: repairs },
						structure: { value: structure, max: structure },
						stress: { value: 4, max: 4 },
						resistances: {},
						statuses: {},
						action_tracker: { reaction: true },
						pilot: type === "mech" ? { value: pilot } : undefined,
						...(ownerUuid ? { owner: ownerUuid, deployer: ownerUuid } : {}),
					},
					getFlag(ns, k) { return flags?.[ns]?.[k]; },
					async setFlag(ns, k, v) { flags[ns] = flags[ns] ?? {}; flags[ns][k] = v; },
					async unsetFlag(ns, k) { if (flags?.[ns]) delete flags[ns][k]; },
					async toggleStatusEffect(st, { active } = {}) {
						if (active === false) statuses.delete(st);
						else if (active === true) statuses.add(st);
						else if (statuses.has(st)) statuses.delete(st); else statuses.add(st);
						actor.system.statuses[st] = statuses.has(st);
					},
					async update(patch) {
						for (const [k, v] of Object.entries(patch)) {
							const segs = k.split(".");
							let cur = actor;
							for (let i = 0; i < segs.length - 1; i++) { cur[segs[i]] = cur[segs[i]] ?? {}; cur = cur[segs[i]]; }
							cur[segs[segs.length - 1]] = v;
						}
					},
					async damageCalc(dmg, opts = {}) {
						const total = (Number(dmg?.Kinetic) || 0) + (Number(dmg?.Energy) || 0) + (Number(dmg?.Explosive) || 0) + (Number(dmg?.Burn) || 0) + (Number(dmg?.Variable) || 0);
						const ht = Number(dmg?.Heat) || 0;
						actor.system.hp.value = Math.max(0, actor.system.hp.value - total);
						if (ht > 0) actor.system.heat.value += ht;
						if (opts?.addBurn !== false && Number(dmg?.Burn) > 0) actor.system.burn += Number(dmg.Burn);
						return { total, ht };
					},
				};
				if (type === "mech") pilot.system.active_mech = { value: actor };
				actorMap128.set(actor.uuid, actor);
				return actor;
			};

			const mkTok128 = (id, actor, gx, gy, disp = 1) => {
				const doc = {
					id, uuid: `Scene.s128.Token.${id}`, name: actor.name,
					x: gx * 100, y: gy * 100, width: 1, height: 1, elevation: 0, disposition: disp, hidden: false, actor,
					getOccupiedGridSpaceOffsets: ({ x = doc.x, y = doc.y } = {}) => [{ i: Math.round(x / 100), j: Math.round(y / 100) }],
				};
				const tok = {
					id, uuid: doc.uuid, name: actor.name, x: doc.x, y: doc.y, document: doc, actor,
					center: { x: doc.x + 50, y: doc.y + 50 },
					setTarget: () => {},
				};
				doc.object = tok;
				actor.token = doc;
				tokenMap128.set(doc.uuid, doc);
				return tok;
			};

			ctx.fromUuidSync = u => tokenMap128.get(u) ?? actorMap128.get(u) ?? null;
			ctx.canvas = {
				grid: {
					size: 100, distance: 1, isGridless: false,
					getOffset: pt => ({ i: Math.floor(pt.x / 100), j: Math.floor(pt.y / 100) }),
					getCenterPoint: o => ({ x: o.i * 100 + 50, y: o.j * 100 + 50 }),
					measurePath: ([p, q]) => {
						const dx = Math.abs(Math.round((p.x - q.x) / 100));
						const dy = Math.abs(Math.round((p.y - q.y) / 100));
						const d = Math.max(dx, dy);
						return { spaces: d, distance: d };
					},
				},
				tokens: { placeables: [], controlled: [], get: id => ctx.canvas.tokens.placeables.find(t => t.id === id) },
			};
			ctx.game.combat = { id: "c128", round: 1, turn: 0, started: true, combatant: null, combatants: [] };

			// 绑定并重置 Flow 步骤便于直接驱动 initAttackData / rollAttacks / initStatRollData / rollCheck / printStatRollCard / checkBurnResult / preStructureRollChecks
			const baseSteps128 = new Map();
			baseSteps128.set("initAttackData", async () => true);
			baseSteps128.set("rollAttacks", async state => {
				const tads = state.data.acc_diff?.targets ?? [];
				state.data.attack_rolls = {
					roll: "1d20+2",
					targeted: tads.map(t => ({
						targetUuid: t.target?.document?.uuid ?? t.target?.uuid,
						roll: "1d20+2",
						usedLockOn: Boolean(t.plugins?.lockOn?.data),
					})),
				};
				state.data.attack_results = [];
				state.data.hit_results = [];
				for (const td of state.data.attack_rolls.targeted) {
					const r = await new ctx.Roll(td.roll).evaluate();
					const doc = ctx.fromUuidSync(td.targetUuid);
					const ta = doc?.actor;
					const defV = state.data.is_smart ? (ta?.system?.edef ?? 10) : (ta?.system?.evasion ?? 10);
					state.data.attack_results.push({ roll: r, tt: "" });
					state.data.hit_results.push({
						target: doc?.object,
						total: String(r.total).padStart(2, "0"),
						usedLockOn: td.usedLockOn,
						hit: r.total >= defV,
						crit: state.data.attack_type !== "Tech" && r.total >= 20,
					});
				}
				state.data.has_normal_hit = state.data.hit_results.some(h => h.hit && !h.crit);
				state.data.has_crit_hit = state.data.hit_results.some(h => h.crit);
				return true;
			});
			baseSteps128.set("initStatRollData", async () => true);
			baseSteps128.set("rollCheck", async state => {
				const r = await new ctx.Roll(state.data.roll_str).evaluate();
				state.data.result = { roll: r, tt: "" };
				return true;
			});
			baseSteps128.set("printStatRollCard", async state => {
				const m = await ctx.ChatMessage.create({ content: "<div class='card'>STAT</div>", flags: {} });
				// 触发 preCreateChatMessage 写入 statRollMeta
				m.updateSource = patch => {
					for (const [k, v] of Object.entries(patch)) {
						const parts = k.split(".");
						let c = m;
						for (let i = 0; i < parts.length - 1; i++) { c[parts[i]] = c[parts[i]] ?? {}; c = c[parts[i]]; }
						c[parts[parts.length - 1]] = v;
					}
				};
				L.onPreCreateBasicCard(m);
				return true;
			});
			baseSteps128.set("preStructureRollChecks", async () => true);
			baseSteps128.set("preOverheatRollChecks", async () => true);
			baseSteps128.set("checkBurnResult", async state => {
				if (Number(state.data.check_total) >= 10) await state.actor.update({ "system.burn": 0 });
				return true;
			});
			baseSteps128.set("applyStabilizeUpdates", async () => true);
			ctx.game.lancer.flowSteps = baseSteps128;
			const launchedFlows128 = [];
			ctx.game.lancer.flows = new Map([
				["WeaponAttackFlow", class MockAtk128 {
					constructor(itemRef, opts) { this.itemRef = itemRef; this.opts = opts; this.state = { data: {} }; }
					async begin() { launchedFlows128.push({ type: "WeaponAttackFlow", itemRef: this.itemRef, title: this.opts?.title }); return true; }
				}],
				["DamageRollFlow", class MockDmg128 {
					constructor(ref, opts) { this.ref = ref; this.opts = opts; this.state = { data: { ...opts } }; }
					async begin() { launchedFlows128.push({ type: "DamageRollFlow", title: this.opts?.title, damage: this.opts?.damage }); return true; }
				}],
				["StatRollFlow", class MockStat128 {
					constructor(ref, opts) { this.ref = ref; this.opts = opts; this.state = { data: { ...opts, acc_diff: { base: { accuracy: 0, difficulty: 0 } }, roll_str: "1d20+1" } }; }
					async begin() {
						const a = ctx.fromUuidSync(this.ref)?.actor ?? ctx.fromUuidSync(this.ref);
						await baseSteps128.get("initStatRollData")({ actor: a, data: this.state.data }, {});
						await baseSteps128.get("rollCheck")({ actor: a, data: this.state.data }, {});
						launchedFlows128.push({ type: "StatRollFlow", title: this.opts?.title, acc: this.state.data.acc_diff.base.accuracy, diff: this.state.data.acc_diff.base.difficulty, rollStr: this.state.data.roll_str });
						return true;
					}
				}],
			]);
			L.patchLancerFlows();
			// 确保 damageCalc 也经过 patchTrueblackDamageCalc（在本地测试对象上手动绑定原型）
			const OrigProto128 = ctx.CONFIG?.Actor?.documentClass?.prototype;
			const applyDmgCalcPatch128 = act => {
				if (OrigProto128?.damageCalc?.lancerCn) {
					const origFn = act.damageCalc;
					act.damageCalc = async function (dmg, opts) {
						const saved = OrigProto128.damageCalc;
						const p = L.previewDamageCalc(this, Object.entries(dmg).map(([type, amount]) => ({ type, amount })), opts);
						if (p?.blackThumbShieldTriggered) {
							await L.setCombatState(this, { blackThumbShield: false });
							return origFn.call(this, { Kinetic: 0, Energy: 0, Explosive: 0, Burn: 0, Heat: 0, Variable: 0 }, opts);
						}
						if (p?.sysopCounterTriggered) {
							await L.setCombatState(this, { sysopCountermeasures: false });
							const srcU = opts?.dmgCtx?.attackerUuid;
							if (srcU) {
								const sa = ctx.fromUuidSync(srcU)?.actor ?? ctx.fromUuidSync(srcU);
								if (sa) await sa.update({ "system.heat.value": (sa.system.heat.value || 0) + 2 });
								await L.setActorStatus(srcU, "impaired", true);
							}
							return origFn.call(this, p.finalTypes, opts);
						}
						return origFn.call(this, dmg, opts);
					};
				}
			};

			// ---- Batch 1 测试 ----
			// 1. 处刑人 I/II/III（回锋斩 / 大刀斩 / 无处可逃）
			const hBlade128 = mkItem128("w_hblade", "重刃大剑", "mech_weapon", { size: "Heavy", active_profile: { type: "Melee", damage: [{ type: "Kinetic", val: "2d6" }], range: [{ type: "Threat", val: 2 }] } });
			const execMech = mkMech128("exec", "处刑机", { talents: [["t_executioner", 3]], items: [hBlade128] });
			const foe1 = mkMech128("foe1", "敌机一", { type: "npc" });
			const foe2 = mkMech128("foe2", "敌机二", { type: "npc" });
			const tokExec = mkTok128("t_exec", execMech, 0, 0, 1);
			const tokFoe1 = mkTok128("t_foe1", foe1, 1, 0, -1);
			const tokFoe2 = mkTok128("t_foe2", foe2, 0, 1, -1);
			ctx.canvas.tokens.placeables = [tokExec, tokFoe1, tokFoe2];
			const execMsg = {
				id: "m_exec", isAuthor: true, content: "",
				flags: { lancer: { attackData: { attackerUuid: execMech.uuid, attackerItemUuid: hBlade128.uuid, targets: [{ uuid: tokFoe1.uuid, hit: true, crit: true }, { uuid: tokFoe2.uuid, hit: false, crit: false }] } } },
				getFlag(ns, k) { return this.flags?.[ns]?.[k]; },
			};
			const execRiders = L.collectWeaponAttackRiders(execMsg, execMsg.flags.lancer.attackData, hBlade128, execMech);
			ok(execRiders.some(r => r.kind === "executionerBackswing"), "处刑人 I：重型近战命中显示「回锋斩」半伤自由攻击按钮");
			ok(execRiders.some(r => r.kind === "executionerWideArc"), "处刑人 II：重型近战会心显示「大刀斩」3 动能溅射按钮");
			ok(execRiders.some(r => r.kind === "executionerNoEscape"), "处刑人 III：近战失手显示「无处可逃」重掷按钮");
			launchedFlows128.length = 0;
			await L.executeCardRider(execMsg, { actor: execMech, item: hBlade128, attack: execMsg.flags.lancer.attackData }, "executionerBackswing");
			ok(L.getCombatState(execMech).usedExecutionerBackswing === true && launchedFlows128.some(f => f.type === "WeaponAttackFlow" && /回锋斩/.test(f.title)), "处刑人 I「回锋斩」消耗本轮次数并拉起半伤 WeaponAttackFlow");
			await L.executeCardRider(execMsg, { actor: execMech, item: hBlade128, attack: execMsg.flags.lancer.attackData }, "executionerWideArc");
			ok(L.getCombatState(execMech).usedExecutionerWideArc === true && launchedFlows128.some(f => f.type === "DamageRollFlow" && /大刀斩/.test(f.title)), "处刑人 II「大刀斩」消耗本轮次数并掷 3 动能伤害");
			await L.executeCardRider(execMsg, { actor: execMech, item: hBlade128, attack: execMsg.flags.lancer.attackData }, "executionerNoEscape");
			ok(L.getCombatState(execMech).usedExecutionerNoEscape === true && launchedFlows128.some(f => f.type === "WeaponAttackFlow" && /无处可逃/.test(f.title)), "处刑人 III「无处可逃」消耗本轮次数并拉起重掷");

			// 2. 模范 I/II/III（模范印记 / 果敢支援 / 惩戒 / 至死方休 +3 难度）
			const exMech = mkMech128("exemp", "模范骑士", { talents: [["t_exemplar", 3]], items: [hBlade128] });
			const allyMech = mkMech128("ally1", "友军甲", { talents: [["t_tactician", 3], ["t_house_guard", 3]] });
			const tokEx = mkTok128("t_ex", exMech, 0, 0, 1);
			const tokAlly = mkTok128("t_ally", allyMech, 1, 1, 1);
			ctx.canvas.tokens.placeables = [tokEx, tokAlly, tokFoe1, tokFoe2];
			await L.applyExemplarMark(exMech, tokFoe1.uuid, { duel: true });
			ok(L.getCombatState(foe1).exemplarMarkedByUuid === tokEx.uuid && L.getCombatState(exMech).exemplarDuelTargetUuid === tokFoe1.uuid, "模范 I/III：施加印记并建立至死方休决斗绑定");
			ok(Boolean(L.findDefenderReactionActor([{ uuid: tokFoe1.uuid, hit: false, crit: false }], "exemplarValiant", { attacker: allyMech })), "模范 I：友军攻击模范印记目标失手时识别「果敢支援」反应");
			ok(Boolean(L.findDefenderReactionActor([{ uuid: tokAlly.uuid, hit: true, crit: false }], "exemplarPunishment", { attacker: foe1 })), "模范 II：印记目标攻击射程 3 内非模范友军时识别「惩戒」守望");
			const duelState = {
				actor: exMech, item: hBlade128,
				data: { attack_type: "Melee", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: tokFoe2, accuracy: 0, difficulty: 0, cover: 0 }] } },
			};
			await baseSteps128.get("initAttackData")(duelState, {});
			ok(duelState.data.acc_diff.targets[0].difficulty === 3, "模范 III「至死方休」：攻击非决斗目标自动承受 +3 难度");
			const foeAttackExState = {
				actor: foe1, item: hBlade128,
				data: { attack_type: "Melee", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: tokEx, accuracy: 0, difficulty: 0, cover: 0 }] } },
			};
			await baseSteps128.get("initAttackData")(foeAttackExState, {});
			ok(foeAttackExState.data.acc_diff.targets[0].difficulty === 0 && L.getCombatState(foe1).exemplarDuelTempPaused === true, "模范 III：决斗敌方攻击模范时不吃 +3 难度并暂缓其 +3 难度至模范下回合开始");

			// 3. 攻城专家 I/II/III
			const cannon128 = mkItem128("w_can", "攻城大炮", "mech_weapon", { size: "Heavy", active_profile: { type: "Cannon", damage: [{ type: "Explosive", val: "2d6" }], range: [{ type: "Range", val: 15 }] } });
			const siegeMech = mkMech128("siege", "攻城机", { talents: [["t_siege_specialist", 3]], items: [cannon128] });
			const jackCard = L.analyzeCard({
				id: "m_jack", content: "<div class='card'><div class='lancer-header'>风钻弹</div><div class='effect-text'>自动对物件造成 10 动能 AP 伤害，邻接角色击退 2 并受 2 动能。</div></div>",
				flags: { lancer: { actionData: { actorUuid: siegeMech.uuid, action: { name: "风钻弹", detail: "10 动能 AP" } } } },
				getFlag(ns, k) { return this.flags?.[ns]?.[k]; },
			});
			ok(jackCard?.nonAttackDamage?.ap === true && jackCard?.weaponRiders?.some(r => r.kind === "siegeJackhammerSplash"), "攻城专家 I「风钻弹」：自动识别 10 AP 物件伤害 + 2 动能邻接溅射按钮");
			const siegeRiders = L.collectWeaponAttackRiders({ getFlag: () => null }, { targets: [{ uuid: tokFoe1.uuid, hit: true, crit: true }] }, cannon128, siegeMech);
			ok(siegeRiders.some(r => r.kind === "siegeImpact") && siegeRiders.some(r => r.kind === "siegeCollateral"), "攻城专家 II/III：大炮会心卡显示「冲击」与「附带损害」按钮");
			await L.executeTalentSheetAction(siegeMech, "siegeImpact");
			ok(L.getCombatState(siegeMech).usedSiegeImpact === true, "攻城专家 II：战术栏一键触发「冲击」并记录 1/轮已用");

			// 4. 观察员 I/II/III + 演说家 II「探究」双骰取高
			const spotMech = mkMech128("spot", "观察员机", { talents: [["t_spotter", 3], ["mf_orator", 2]] });
			const shooterMech = mkMech128("shoot", "射手甲", { talents: [["t_drone_commander", 3]] });
			const tokSpot = mkTok128("t_spot", spotMech, 0, 0, 1);
			const tokShoot = mkTok128("t_shoot", shooterMech, 1, 0, 1);
			ctx.canvas.tokens.placeables = [tokSpot, tokShoot, tokFoe1];
			ok(L.hasAdjacentSpotter(shooterMech) === true, "观察员 I：正确检测到邻接的友方观察员");
			rollQueue128.push(7, 17);
			const spotRollState = {
				actor: shooterMech, item: cannon128,
				data: { attack_type: "Ranged", is_smart: false, acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: tokFoe1, accuracy: 0, difficulty: 0, cover: 0, plugins: { lockOn: { data: true } } }] } },
			};
			await baseSteps128.get("rollAttacks")(spotRollState, {});
			ok(Number(spotRollState.data.hit_results[0].total) === 17 && spotRollState.data.hit_results[0].hit === true, "观察员 I「入微」：邻接观察员消耗锁定时自动掷两次取高（7 vs 17 → 取 17 命中）");
			// 演说家 II「探究」也走同一双骰取高通道
			ctx.canvas.tokens.placeables = [tokShoot, tokFoe1]; // 移走观察员确保仅由探究触发
			await L.setCombatState(foe1, { oratorInvestigateReady: true });
			rollQueue128.push(5, 16);
			const invState = {
				actor: shooterMech, item: cannon128,
				data: { attack_type: "Ranged", is_smart: false, acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: tokFoe1, accuracy: 0, difficulty: 0, cover: 0 }] } },
			};
			await baseSteps128.get("rollAttacks")(invState, {});
			ok(Number(invState.data.hit_results[0].total) === 16 && L.getCombatState(foe1).oratorInvestigateReady === false, "演说家 II「探究」：对目标下次攻击自动双骰取高并消耗标记");
			// 观察员 II「全视」锁定输出情报 + 回合末未移动免费再锁
			ctx.game.user.targets = new Set([tokFoe1]);
			chats128.length = 0;
			await L.beginBasicAction(spotMech, "lockon");
			ok(chats128.some(m => m.content.includes("全视") && m.content.includes("装甲")), "观察员 II「全视」：锁定卡片自动附带目标装甲/速度/回避/电防/HP 情报");
			ctx.game.combat.combatants = [{ id: "cb_spot", actor: spotMech, token: tokSpot.document, name: spotMech.name }, { id: "cb_f1", actor: foe1, token: tokFoe1.document, name: foe1.name }];
			ctx.game.combat.previous = { combatantId: "cb_spot" };
			ctx.game.combat.current = { combatantId: "cb_f1" };
			ctx.game.combat.turn = 1;
			ctx.game.combat.combatant = ctx.game.combat.combatants[1];
			chats128.length = 0;
			await L.onUpdateCombatTurnEnd(ctx.game.combat, { turn: 1 }, {});
			ok(chats128.some(m => Boolean(m.getFlag("lancer-cn", "spotterFreeLockonPrompt"))), "观察员 II「全视」：未移动且执行过锁定时，回合结束自动弹出免费锁定卡");

			// 5. 无人机指挥官 II/III
			const droneRiders = L.collectWeaponAttackRiders({ getFlag: () => null }, { targets: [{ uuid: tokFoe1.uuid, hit: true, setConditions: { lockon: false } }] }, cannon128, shooterMech);
			ok(droneRiders.some(r => r.kind === "droneEnergized"), "无人机指挥官 II：消耗锁定的攻击卡显示「高能虫群」按钮");
			const allyDrone = mkMech128("drone1", "炮塔无人机", { type: "deployable", hp: 5, maxHp: 5, ownerUuid: shooterMech.uuid });
			const tokDrone = mkTok128("t_drone1", allyDrone, 2, 0, 1);
			ctx.game.user.targets = new Set([tokDrone]);
			await L.onCreateChatMessage({
				id: "m_invig", isAuthor: true, content: "<div class='card'><div class='lancer-header'>生机盎然</div><div class='effect-text'>队友得到 4 护盾</div></div>",
				flags: { lancer: { actionData: { actorUuid: shooterMech.uuid, action: { name: "生机盎然" } } } },
				getFlag(ns, k) { return this.flags?.[ns]?.[k]; },
				async setFlag(ns, k, v) { this.flags[ns] = this.flags[ns] ?? {}; this.flags[ns][k] = v; },
			}, {}, "u1");
			ok(allyDrone.system.overshield.value === 4, "无人机指挥官 III「生机盎然」：自动为锁定的友军/无人机赋予 4 点护盾");

			// 6. 战术家 I/III + 混合作战 I + 家族禁卫 II/III
			const caMech = mkMech128("ca", "混战禁卫", { talents: [["t_combined_arms", 1], ["t_house_guard", 3], ["t_tactician", 3]] });
			const protectedAlly = mkMech128("prot", "被掩护队友");
			const tokCa = mkTok128("t_ca", caMech, 0, 0, 1);
			const tokProt = mkTok128("t_prot", protectedAlly, 2, 0, 1); // 距 caMech 2 格（家族禁卫 R2 范围）
			const tokHostileAdj = mkTok128("t_hadj", foe1, 0, 1, -1); // 与 caMech 邻接交战
			ctx.canvas.tokens.placeables = [tokCa, tokProt, tokHostileAdj];
			ok(L.hasCombinedArmsShieldSoftCover(caMech, tokCa) === true, "混合作战 I「锋刃之盾」：交战时自动获得软性掩护");
			ok(L.hasHouseGuardAuraCover(protectedAlly, tokProt) === true, "家族禁卫 II「大护法」：射程 2 内友军自动获得软性掩护");
			const hgState = {
				actor: foe1, item: cannon128,
				data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: { seeking: false }, targets: [{ target: tokProt, accuracy: 0, difficulty: 0, cover: 0 }] } },
			};
			await baseSteps128.get("initAttackData")(hgState, {});
			ok(hgState.data.acc_diff.targets[0].cover === 1, "家族禁卫 II：远程攻击射程 2 内友军时自动写入 cover = 1 软性掩护");
			// 战术家 I：友军邻接目标时近战 +1 准度
			const tokTac = mkTok128("t_tac", allyMech, 1, 1, 1); // allyMech 有战术家 3，tokCa 与 tokHostileAdj 邻接
			ctx.canvas.tokens.placeables = [tokCa, tokTac, tokHostileAdj];
			const flankState = {
				actor: allyMech, item: hBlade128,
				data: { attack_type: "Melee", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: tokHostileAdj, accuracy: 0, difficulty: 0, cover: 0 }] } },
			};
			await baseSteps128.get("initAttackData")(flankState, {});
			ok(flankState.data.acc_diff.base.accuracy === 1 && L.getCombatState(allyMech).usedTacticianFlank === true, "战术家 I「乘虚而入」：攻击已与友军交战目标近战 +1 准度并标记 1/轮");
			ok(Boolean(L.findTacticianR3ForHitTarget(caMech, tokHostileAdj.uuid)), "战术家 III「集火」：识别对无掩护命中目标的半伤守望机会");
			ok(Boolean(L.findHouseGuardR3ForAlly(protectedAlly)), "家族禁卫 III「军团之盾」：识别保护射程 2 友军的禁卫机甲");

			// 7. 散兵 III「迂回」：每轮首次反应攻击自动失手
			const skirMech = mkMech128("skir", "散兵机", { talents: [["t_skirmisher", 3]] });
			const tokSkir = mkTok128("t_skir", skirMech, 3, 0, 1);
			rollQueue128.push(19, 19);
			const weaveState1 = {
				actor: foe1, item: cannon128,
				data: { attack_type: "Ranged", _lancerCnOverwatchAttack: true, acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: tokSkir, accuracy: 0, difficulty: 0, cover: 0 }] } },
			};
			await baseSteps128.get("rollAttacks")(weaveState1, {});
			ok(weaveState1.data.hit_results[0].hit === false && L.getCombatState(skirMech).usedSkirmisherWeaveRound === true, "散兵 III「迂回」：本轮首次反应攻击强制自动失手并标记已用");
			const weaveState2 = {
				actor: foe1, item: cannon128,
				data: { attack_type: "Ranged", _lancerCnOverwatchAttack: true, acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: tokSkir, accuracy: 0, difficulty: 0, cover: 0 }] } },
			};
			await baseSteps128.get("rollAttacks")(weaveState2, {});
			ok(weaveState2.data.hit_results[0].hit === true, "散兵 III「迂回」：同轮第二次反应攻击照常命中");

			// 8. 系统管理员 I「接种」+ III「侵略性对策」
			const sysopMech = mkMech128("sysop", "系统管理员", { talents: [["t_sysop", 3]] });
			const bolAlly = mkMech128("bolally", "强化盟友");
			const tokBolAlly = mkTok128("t_bolally", bolAlly, 4, 0, 1);
			ctx.game.user.targets = new Set([tokBolAlly]);
			await L.beginBasicAction(sysopMech, "bolster");
			ok(L.getCombatState(bolAlly).sysopInoculatedBolster === true && L.getCombatState(bolAlly).sysopCountermeasures === true && L.getCombatState(sysopMech).usedSysopCounterRound === true, "系统管理员 I/III：强化自动写入接种长效标记与 1/轮侵略性对策");
			const counterPrev = L.previewDamageCalc(bolAlly, [{ type: "Heat", amount: 3 }], { dmgCtx: { attackerUuid: tokFoe1.uuid } });
			ok(counterPrev.heatGain === 0 && counterPrev.sysopCounterTriggered === true, "系统管理员 III「侵略性对策」：敌方热度预览自动归 0 并标记反制");
			applyDmgCalcPatch128(bolAlly);
			foe1.system.heat.value = 0;
			await bolAlly.damageCalc({ Kinetic: 0, Energy: 0, Explosive: 0, Burn: 0, Heat: 3, Variable: 0 }, { dmgCtx: { attackerUuid: tokFoe1.uuid } });
			ok(bolAlly.system.heat.value === 0 && foe1.system.heat.value === 2 && foe1.statuses.has("impaired") && L.getCombatState(bolAlly).sysopCountermeasures === false, "系统管理员 III「侵略性对策」：实际抵消热度，反制攻击者 +2 热度并施加受损");

			// 9. 碾碎机 I 破绽（负面效应）
			const crushMech = mkMech128("crush", "碾碎机", { talents: [["t_ext_crusher", 3]], items: [hBlade128] });
			const tokCrush = mkTok128("t_crush", crushMech, 5, 0, 1);
			await L.setTalentConfig(crushMech, { crusherReckless: true });
			const crAtkState = {
				actor: crushMech, item: hBlade128,
				data: { attack_type: "Melee", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: tokFoe1, accuracy: 0, difficulty: 0, cover: 0 }] } },
			};
			await baseSteps128.get("initAttackData")(crAtkState, {});
			ok(crAtkState.data.acc_diff.base.accuracy === 1 && L.getCombatState(crushMech).crusherRecklessExposed === true, "碾碎机 I「鲁莽挥击」：己方 +1 准度同时留下破绽标记");
			const crRetalState = {
				actor: foe1, item: hBlade128,
				data: { attack_type: "Melee", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: tokCrush, accuracy: 0, difficulty: 0, cover: 0 }] } },
			};
			await baseSteps128.get("initAttackData")(crRetalState, {});
			ok(crRetalState.data.acc_diff.targets[0].accuracy === 1, "碾碎机 I：对手下一次攻击自动获得 +1 准度");
			rollQueue128.push(15);
			await baseSteps128.get("rollAttacks")(crRetalState, {});
			ok(L.getCombatState(crushMech).crusherRecklessExposed === false, "碾碎机 I：破绽标记在承受一次攻击后自动消耗");

			// ---- Batch 2 测试 ----
			// 10. 读心者 I/II/III（d20=10 / 如我所令 / 主观性共享）
			const empMech = mkMech128("empath", "读心者", { talents: [["t_empath", 3]] });
			const empAlly = mkMech128("empally", "读心盟友");
			const tokEmpAlly = mkTok128("t_empally", empAlly, 1, 2, 1);
			ctx.game.user.targets = new Set([tokEmpAlly]);
			await L.executeTalentSheetAction(empMech, "empathR1");
			ok(L.getCombatState(empAlly).empathTake10Next === true && L.getCombatState(empMech).usedEmpathR1Scene === true, "读心者 I「共感先觉」：赋予盟友下掷 d20=10");
			const empCheckState = { actor: empAlly, data: { path: "system.hull", title: "机体检定", roll_str: "1d20+2" } };
			await baseSteps128.get("rollCheck")(empCheckState, {});
			ok(empCheckState.data.roll_str === "10+2" && empCheckState.data.result.roll.total === 12 && L.getCombatState(empAlly).empathTake10Next === false, "读心者 I：rollCheck 自动将 1d20 替换为 10 并消耗标记");
			await L.executeTalentSheetAction(empMech, "empathR2");
			chats128.length = 0;
			await baseSteps128.get("preStructureRollChecks")({ actor: empAlly, data: {} }, {});
			ok(chats128.some(m => m.content.includes("如我所令")) && L.getCombatState(empAlly).empathR2Armed === false, "读心者 II「如我所令」：结构检定前自动给出双骰备选结果");

			// 11. 爆破专家 I/II/III + 工兵 I/II/III
			const demoMech = mkMech128("demo", "爆破工兵", {
				talents: [["t_demolitionist", 3], ["t_ext_sapper", 3]],
				items: [
					mkItem128("s_mine", "集束地雷", "mech_system", { uses: { value: 1, max: 3 }, tags: [{ lid: "tg_mine", is_mine: true }] }),
					mkItem128("s_tb", "爆破者工具箱", "mech_system", { lid: "ms_ext_sapper_toolbox", uses: { value: 2, max: 4 } }),
				],
			});
			const grenItem = mkItem128("s_gren", "破片榴弹", "mech_system", { tags: [{ lid: "tg_grenade", is_grenade: true }], profiles: [{ range: [{ type: "Range", val: 5 }] }] });
			const mineItem = mkItem128("s_mine_r", "反装甲地雷", "mech_system", { tags: [{ lid: "tg_mine", is_mine: true }], profiles: [{ range: [] }] });
			ok(L.attackReach({ state: { actor: demoMech, item: grenItem } }).reach === 8, "爆破专家 II「四分卫」：榴弹射程自动 +3（5 → 8）");
			ok(L.attackReach({ state: { actor: demoMech, item: mineItem } }).reach === 3, "爆破专家 II「四分卫」：无射程地雷自动获得射程 3");
			const mineCardInfo = L.analyzeCard({
				id: "m_minecard", content: "<div class='card'><div class='lancer-header'>反装甲地雷</div><div class='effect-text'>目标须通过敏捷豁免否则伏卧</div></div>",
				flags: { lancer: { actionData: { actorUuid: demoMech.uuid } }, "lancer-cn": { cardItemMeta: { actorUuid: demoMech.uuid, itemUuid: demoMech.items[1].uuid } } },
				getFlag(ns, k) { return this.flags?.[ns]?.[k]; },
			});
			ok(mineCardInfo?.weaponRiders?.some(r => r.kind === "demolitionistMineBonus") && mineCardInfo?.weaponRiders?.some(r => r.kind === "sapperToolbox:limpet"), "爆破专家 III + 工兵 II/III：地雷卡自动渲染小心手雷增伤与工具箱四模式按钮");
			const undetonMine = mkMech128("dep_mine", "未引爆地雷", { type: "deployable", hp: 5, maxHp: 5, ownerUuid: demoMech.uuid });
			undetonMine.system.type = "Mine";
			ctx.canvas.tokens.placeables = [mkTok128("t_dm", undetonMine, 3, 3, 1)];
			const recRes = await L.recoverUndetonatedMineCharges(demoMech, { notify: false });
			ok(recRes.recovered === 1 && recRes.toolboxRecovered === 1, "爆破专家 I / 工兵 III：场景结束自动回收未引爆地雷受限充能与爆破者工具箱充能");

			// 12. 太空民 I/II/III
			const sbMech = mkMech128("spaceborn", "太空民", { talents: [["t_spaceborn", 3]], size: 2 });
			await L.executeTalentSheetAction(sbMech, "spacebornEva");
			ok(sbMech.system.heat.value === 3, "太空民 I「虚空为家」：大小 2 机甲分流 EVA 飞行自动承受 3 点热度（大小+1）");
			sbMech.statuses.add("prone");
			await L.beginBasicAction(sbMech, "standUp");
			ok(L.getCombatState(sbMech).spacebornFreeMoveTurn === true, "太空民 II「海腿子」：起身激活 2 格免反应自由移动");
			await L.setCombatState(foe1, { spacebornBullied: true });
			const sbSaveState = { actor: foe1, data: { path: "system.hull", title: "机体豁免对抗击退", acc_diff: { base: { accuracy: 0, difficulty: 0 } } } };
			await baseSteps128.get("initStatRollData")(sbSaveState, {});
			ok(sbSaveState.data.acc_diff.base.difficulty === 1, "太空民 III「好战者」：目标对抗击退/伏卧/缓慢/固定豁免自动 +1 难度");

			// 13. 科技狂热者 II/III NHP 重掷 + 潜行者 III 幕后操纵者 + 枪侠 II 还火 + 决斗士 II/III + 主宰 II/III + 王牌 II/III + 羁绊 II/III + 工程师 II + 机械师 I/III + 黑拇指个人护盾
			const techMech = mkMech128("tech2", "科技狂", { talents: [["t_technophile", 2], ["t_infiltrator", 3], ["t_duelist", 3], ["t_gunslinger", 2], ["t_juggernaut", 3], ["t_ace", 3], ["t_engineer", 2], ["t_grease_monkey", 3]] });
			const auxGun = mkItem128("w_auxg", "手枪", "mech_weapon", { size: "Auxiliary", active_profile: { type: "CQB", range: [{ type: "Range", val: 5 }] } });
			const protoGun = mkItem128("w_proto", "原型炮", "mech_weapon", { lid: "mw_prototype_1", size: "Main", uses: { value: 2, max: 5 }, active_profile: { type: "Cannon", range: [{ type: "Range", val: 10 }] } });
			techMech.items.push(auxGun, protoGun);
			const tokTech = mkTok128("t_tech2", techMech, 2, 2, 1);
			chats128.length = 0;
			await baseSteps128.get("printStatRollCard")({ actor: techMech, data: { path: "system.hull", title: "机体检定", result: { roll: { total: 8 } } } }, {});
			const statCardMsg = chats128[chats128.length - 1];
			ok(Boolean(statCardMsg?.getFlag("lancer-cn", "statRollMeta")), "科技狂热者 II/III：机甲检定卡自动写入 statRollMeta 供 NHP 1/轮重掷按钮渲染");
			// 潜行者 III 失匿触发幕后操纵者
			techMech.statuses.add("hidden");
			chats128.length = 0;
			await L.setActorStatus(tokTech.uuid, "hidden", false);
			ok(chats128.some(m => m.content.includes("幕后操纵者")), "潜行者 III「幕后操纵者」：解除匿迹时自动发出闪光弹系统豁免与自由移动卡");
			// 枪侠 II 还火识别
			ok(Boolean(L.findDefenderReactionActor([{ uuid: tokTech.uuid, hit: true, crit: false }], "gunslingerReturnFire", { attacker: foe1, item: cannon128 })), "枪侠 II「还火」：远程命中带副远程武器的枪侠时识别反击反应");
			// 主宰 III 势如破竹
			techMech.system.heat.value = 0;
			rollQueue128.push(5);
			await L.executeTalentSheetAction(techMech, "juggernautUnstoppable");
			ok(techMech.system.heat.value === 5 && L.getCombatState(techMech).usedJuggernautUnstoppableRound === true, "主宰 III「势如破竹」：自承 1d3+3 热度并标记本轮已用");
			// 王牌 II 补燃器
			techMech.system.heat.value = 0;
			rollQueue128.push(5);
			await L.executeTalentSheetAction(techMech, "aceAfterburner");
			ok(techMech.system.heat.value === 3, "王牌 II「补燃器」：掷 1d6 = 5 格额外飞行并自动承受一半热度（+3）");
			// 工程师 II 移除屏蔽
			techMech.system.heat.value = 0;
			await L.setTalentConfig(techMech, { engineerRemoveShield: true });
			await baseSteps128.get("initAttackData")({ actor: techMech, item: protoGun, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [] } } }, {});
			ok(techMech.system.heat.value === 2 && L.getTalentConfig(techMech).engineerRemoveShield === false, "工程师 II「移除反应炉屏蔽」：原型武器攻击自动自承 +2 热度");
			// 机械师 I 违规扩容 + III 强力靠山
			techMech.system.repairs.value = 4;
			await L.executeTalentSheetAction(techMech, "greaseMonkeyUpgrade");
			ok(techMech.system.repairs.value === 2 && protoGun.system.uses.value === 3, "机械师 I「违规容量升级」：消耗 2 维修将受限武器充能 +1");
			techMech.system.structure.value = 2;
			await L.executeTalentSheetAction(techMech, "greaseMonkeySupply");
			ok(techMech.system.structure.value === 3 && protoGun.system.uses.value === 4 && L.getCombatState(techMech).usedGreaseMonkeySupplyMission === true, "机械师 III「强力靠山」：不耗维修恢复 +1 结构与全受限 +1 充能");
			// 黑拇指个人护盾
			const btMech = mkMech128("bt1", "黑拇指", { talents: [["t_black_thumb", 2]] });
			await L.setCombatState(btMech, { blackThumbShield: true });
			const btPrev = L.previewDamageCalc(btMech, [{ type: "Kinetic", amount: 9 }], {});
			ok(btPrev.hpLoss === 0 && btPrev.blackThumbShieldTriggered === true, "黑拇指 I/II「个人护盾」：预览与结算将下次伤害归 0");
			// 羁绊 II 保护代承伤害
			const bondMech = mkMech128("bond", "羁绊卫士", { talents: [["t_bonded", 3]], hp: 12, maxHp: 12 });
			const bondMate = mkMech128("bmate", "知己机甲", { hp: 12, maxHp: 12 });
			const tokBond = mkTok128("t_bond", bondMech, 0, 0, 1);
			const tokBMate = mkTok128("t_bmate", bondMate, 1, 0, 1);
			ctx.canvas.tokens.placeables = [tokBond, tokBMate, tokFoe1];
			ok(Boolean(L.findDefenderReactionActor([{ uuid: tokBMate.uuid, hit: false, crit: false }], "bondedCoverMe", { attacker: foe1 })), "羁绊 III「掩护我！」：攻击知己时识别守望反制按钮");
			await L.executeBondedProtect(bondMech, bondMate, { damage: [{ type: "Kinetic", amount: 4 }] }, {});
			ok(bondMech.system.hp.value === 8 && bondMate.system.hp.value === 12 && L.getCombatState(bondMech).usedBondedProtectRound === true, "羁绊 II「日舞 · 保护」：消耗反应由羁绊机甲代承伤害");

			// ---- Batch 3 测试（第三方扩展天赋全覆盖）----
			// 14. 刀锋舞者 I/II/III
			const bdMech = mkMech128("bd", "刀锋舞者", { talents: [["t_ext_blade_dancer", 3]] });
			const tokBd = mkTok128("t_bd", bdMech, 2, 0, 1);
			const bdReacState = {
				actor: foe1, item: hBlade128,
				data: { attack_type: "Melee", _lancerCnOverwatchAttack: true, acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: tokBd, accuracy: 0, difficulty: 0, cover: 0 }] } },
			};
			await baseSteps128.get("initAttackData")(bdReacState, {});
			ok(bdReacState.data.acc_diff.targets[0].difficulty === 1, "刀锋舞者 I「战斗节奏」：针对刀锋舞者的反应攻击自动 +1 难度");
			await L.setCombatState(bdMech, { bladeDancerDervishActive: true });
			rollQueue128.push(4);
			chats128.length = 0;
			await baseSteps128.get("rollAttacks")(bdReacState, {});
			ok(L.getCombatState(bdMech).bladeDancerEntranceReady === true && chats128.some(m => m.content.includes("连锁反击")), "刀锋舞者 II/III：反应攻击失手触发「入场」+1 准度备战与「连锁反击」提示");
			const mainSword = mkItem128("w_msw", "战术长剑", "mech_weapon", { size: "Main", active_profile: { type: "Melee" } });
			const bdAtkState = { actor: bdMech, item: mainSword, data: { attack_type: "Melee", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [] } } };
			await baseSteps128.get("initAttackData")(bdAtkState, {});
			ok(bdAtkState.data.acc_diff.base.accuracy === 1 && L.getCombatState(bdMech).bladeDancerEntranceReady === false, "刀锋舞者 II「入场」：下次主近战攻击自动 +1 准度并消耗标记");

			// 15. 游击队 I/II/III
			const guerMech = mkMech128("guer", "游击手", { talents: [["t_ext_guerrilla", 3]] });
			const tokGuer = mkTok128("t_guer", guerMech, 3, 0, 1);
			await L.beginBasicAction(guerMech, "disengage");
			ok(L.getCombatState(guerMech).guerrillaGhostTurnsLeft === 1, "游击队 I「战鬼」：脱离自动激活对己攻击 +1 难度直至下回合结束");
			await L.executeTalentSheetAction(guerMech, "guerrillaAmbush");
			ok(guerMech.statuses.has("hidden") && L.getCombatState(guerMech).guerrillaAmbushTurnsLeft === 1, "游击队 III「灵活快攻」：自动隐匿并激活首击 +1 准度");

			// 16. 角斗士 I/II/III（招牌攻击配置、R3 二发扣热、武器射程与攻击注入）
			const gladMech = mkMech128("glad", "角斗士", { talents: [["t_ext_gladiator", 3]], items: [mainSword] });
			await L.promptGladiatorSignatureDialog(gladMech, { setup: "threat2", finish: "apOverkill", taunt: "defDiff" });
			ok(L.attackReach({ state: { actor: gladMech, item: mainSword } }).reach === 3, "角斗士 I「招牌攻击 · +2 威胁」：近战武器威胁射程自动提升");
			const gladAtk = { actor: gladMech, item: mainSword, data: { attack_type: "Melee", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [] } } };
			await baseSteps128.get("initAttackData")(gladAtk, {});
			ok(L.getCombatState(gladMech).gladiatorTauntDiffTurnsLeft === 1 && L.getCombatState(gladMech).gladiatorActiveCombo === null, "角斗士 II：招牌攻击自动注入吆喝 +1 难度并消耗就绪态");
			rollQueue128.push(5);
			gladMech.system.heat.value = 0;
			await L.promptGladiatorSignatureDialog(gladMech, { setup: "thrown5", finish: "crit18", taunt: "critEngJammed" });
			ok(gladMech.system.heat.value === 5 && L.getCombatState(gladMech).gladiatorUsedCount === 2, "角斗士 III「有备而来」：同场景二发招牌攻击自承 1d6+1 热度并记录 2/2");

			// 17. 砖匠 I/III（满血可展开全抗 + 步步为营半血治疗溢出转护盾）
			const brickMech = mkMech128("brick", "砖匠", { talents: [["t_ext_bricklayer", 3]] });
			const wallDep = mkMech128("walldep", "可展开掩体", { type: "deployable", hp: 10, maxHp: 10, armor: 0, ownerUuid: brickMech.uuid });
			const brickPrevFull = L.previewDamageCalc(wallDep, [{ type: "Kinetic", amount: 6 }], {});
			ok(brickPrevFull.hpLoss === 3 && brickPrevFull.notes.some(n => n.includes("砖匠抗风化")), "砖匠 I「抗风化」：满 HP 可展开物自动获得全伤害抗性（6 → 3）");
			wallDep.system.hp.value = 8;
			const brickPrevHurt = L.previewDamageCalc(wallDep, [{ type: "Kinetic", amount: 6 }], {});
			ok(brickPrevHurt.hpLoss === 6, "砖匠 I「抗风化」：非满 HP 时不再享受全抗性");
			const tokWall = mkTok128("t_wall", wallDep, 1, 0, 1);
			ctx.game.user.targets = new Set([tokWall]);
			await L.onCreateChatMessage({
				id: "m_brick3", isAuthor: true, content: "<div class='card'><div class='lancer-header'>步步为营</div><div class='effect-text'>修复邻近可展开物</div></div>",
				flags: { lancer: { actionData: { actorUuid: brickMech.uuid, action: { name: "步步为营" } } } },
				getFlag(ns, k) { return this.flags?.[ns]?.[k]; },
				async setFlag(ns, k, v) { this.flags[ns] = this.flags[ns] ?? {}; this.flags[ns][k] = v; },
			}, {}, "u1");
			ok(wallDep.system.hp.value === 10 && wallDep.system.overshield.value === 3, "砖匠 III「步步为营」：回复一半最大 HP（8+5→10）并将溢出 3 点自动转为护盾");

			// 18. 剃刀人 I/III（神经连接 + 全脑同步）
			const razorMech = mkMech128("razor", "剃刀人", { talents: [["t_ext_razorman", 3]], hp: 0, maxHp: 10, grit: 2 });
			const tokRazor = mkTok128("t_razor", razorMech, 4, 0, 1);
			ok(Boolean(L.findDefenderReactionActor([{ uuid: tokRazor.uuid, hit: true, crit: false }], "razormanNeuralLink", { attacker: foe1 })), "剃刀人 I「神经连接」：反应攻击命中剃刀人时识别 4+ 免伤按钮");
			await L.activateRazormanBrainSync(razorMech);
			ok(razorMech.system.hp.value === 1 && L.getCombatState(razorMech).razormanBrainSyncActive === true && L.getCombatState(razorMech).usedRazormanBrainSync === true, "剃刀人 III「全脑同步」：HP 锁为 1 并标记 1/全面维修已用");
			const syncMsg = await ctx.ChatMessage.create({ content: "sync", flags: { "lancer-cn": { razormanSyncPrompt: { uuid: tokRazor.uuid, name: razorMech.name, diff: 0, resolved: false } } } });
			rollQueue128.push(12);
			const syncOk = await L.executeRazormanSyncCheck(syncMsg);
			ok(syncOk === true && L.getCombatState(razorMech).razormanBrainSyncActive === true, "剃刀人 III「全脑同步」：意志检定 10+ 维持机甲激活");

			// 19. 垃圾佬 II/III（避雷针 + 伽马洪灾减半清除燃烧）
			const junkMech = mkMech128("junk", "垃圾佬", { talents: [["t_ext_junker", 3]], burn: 4 });
			rollQueue128.push(3);
			await L.triggerJunkerLightningRod(junkMech, 4);
			ok(junkMech.system.heat.value === 3, "垃圾佬 II「避雷针」：自承 1d3+1 热度并发出工程豁免反导燃烧卡");
			foe1.system.burn = 6;
			await L.setCombatState(foe1, { gammaFlooded: true });
			await baseSteps128.get("checkBurnResult")({ actor: foe1, data: { check_total: 14 } }, {});
			ok(foe1.system.burn === 3, "垃圾佬 III「伽马洪灾」：受淹没目标燃烧检定成功仅能清除一半燃烧（6 → 3）");

			// 20. 拾荒者 I/II/III（储备表 / 回收武器 / 战利品与异域装药）
			const scavMech = mkMech128("scav", "拾荒者", { talents: [["t_ext_scavenger", 3]] });
			rollQueue128.push(2);
			await L.executeTalentSheetAction(scavMech, "scavengerReserve");
			ok(L.getCombatState(scavMech).usedScavengerReserveMission === true, "拾荒者 I「讨，借，偷」：1d3 随机抽取储备表并标记 1/任务");
			rollQueue128.push(2);
			await L.executeTalentSheetAction(scavMech, "scavengerSalvageAtk", { formula: "1d3", buttonLabel: "主武器" });
			ok(scavMech.system.heat.value === 2, "拾荒者 II「捡到归我」：发射回收主武器自动承受 1d3 热度");
			rollQueue128.push(5);
			await L.executeTalentSheetAction(scavMech, "scavengerSpoils");
			ok(L.getTalentConfig(scavMech).scavengerExoticCharge === true, "拾荒者 III「战利品」：掷出 5 自动在战术栏装配异域弹药装药");

			// 恢复全局测试上下文
			ctx.game.combat = prevCombat128;
			ctx.canvas = prevCanvas128;
			ctx.game.users = prevUsers128;
			ctx.ChatMessage = prevChat128;
			ctx.game.messages = prevMsgs128;
			ctx.fromUuidSync = prevFromUuid128;
			ctx.game.lancer.flows = prevFlows128;
			ctx.game.lancer.flowSteps = prevFlowSteps128;
			ctx.Roll = prevRoll128;
			ctx.game.user.targets = prevTargets128;
		}

		// ---- v1.29.0 底座 10 项系统性修复 + 核心规则书 P1 全部 54 项机甲系统回归测试
		{
			const prevCombat129 = ctx.game.combat;
			const prevCanvas129 = ctx.canvas;
			const prevUsers129 = ctx.game.users;
			const prevChat129 = ctx.ChatMessage;
			const prevMsgs129 = ctx.game.messages;
			const prevFromUuid129 = ctx.fromUuidSync;
			const prevFlows129 = ctx.game.lancer.flows;
			const prevFlowSteps129 = ctx.game.lancer.flowSteps;
			const prevRoll129 = ctx.Roll;
			const prevTargets129 = ctx.game.user.targets;
			const prevIsGM129 = ctx.game.user.isGM;

			const chats129 = [];
			const actorMap129 = new Map();
			const tokenMap129 = new Map();
			const itemMap129 = new Map();
			const rollQueue129 = [];
			const flowCalls129 = [];

			ctx.Roll = class TestRoll129 {
				constructor(formula) {
					this.formula = String(formula);
					this.total = 0;
					this.terms = [];
					this.dice = [];
				}
				async evaluate() {
					const q = rollQueue129.length ? rollQueue129.shift() : null;
					if (typeof q === "number") {
						this.total = q;
						this.terms = [{ faces: 20, results: [{ result: q, active: true }] }];
						this.dice = this.terms;
					} else {
						let sum = 0;
						for (const m of this.formula.matchAll(/([+-]?)\s*(?:(\d*)d(\d+)(?:k[hl]?\d+)?|(\d+))/gi)) {
							const sign = m[1] === "-" ? -1 : 1;
							if (m[3]) sum += sign * (Number(m[2] || 1) * Math.min(Number(m[3]), 4));
							else if (m[4]) sum += sign * Number(m[4]);
						}
						this.total = sum;
						this.terms = [{ faces: 20, results: [{ result: this.total, active: true }] }];
						this.dice = this.terms;
					}
					return this;
				}
				async getTooltip() { return ""; }
				async toMessage(data) { return ctx.ChatMessage.create(data ?? {}); }
			};

			ctx.ChatMessage = {
				getSpeaker: ({ actor } = {}) => ({ actor: actor?.id ?? "" }),
				create: async data => {
					const m = {
						id: `m129_${chats129.length + 1}`,
						content: data?.content ?? "",
						flags: JSON.parse(JSON.stringify(data?.flags ?? {})),
						isAuthor: true,
						getFlag(ns, key) { return this.flags?.[ns]?.[key]; },
						async setFlag(ns, key, val) { this.flags[ns] = this.flags[ns] ?? {}; this.flags[ns][key] = val; },
					};
					chats129.push(m);
					return m;
				},
			};
			ctx.game.messages = { contents: chats129, get: id => chats129.find(m => m.id === id), [Symbol.iterator]: () => chats129[Symbol.iterator]() };
			ctx.game.users = { activeGM: { id: "u1", isSelf: true }, contents: [{ id: "u1", isGM: true, active: true }] };
			ctx.game.user.isGM = true;
			ctx.game.user.id = "u1";
			ctx.game.user.targets = new Set();

			const mkItem129 = (id, name, type, sys = {}) => {
				const it = {
					id, uuid: `Item.${id}`, name, type, isOwner: true,
					system: { destroyed: false, loaded: true, ...sys },
					getTags: () => sys.tags ?? sys.profiles?.[0]?.tags ?? [],
					currentProfile: () => sys.profiles?.[0] ?? null,
					async update(patch) {
						for (const [k, v] of Object.entries(patch)) {
							const segs = k.split(".");
							let cur = it;
							for (let i = 0; i < segs.length - 1; i++) { cur[segs[i]] = cur[segs[i]] ?? {}; cur = cur[segs[i]]; }
							cur[segs[segs.length - 1]] = v;
						}
					},
				};
				itemMap129.set(it.uuid, it);
				return it;
			};

			const mkActor129 = (id, name, {
				type = "mech", frameLid = "mf_standard_pattern_i_everest", items = [], talents = [],
				hp = 12, maxHp = 12, heat = 0, maxHeat = 6, burn = 0, armor = 1, size = 1,
				evasion = 10, edef = 10, grit = 2, speed = 4, save = 12, sensor = 10,
				hull = 1, agi = 1, sys = 1, eng = 1, structure = 4, stress = 4,
				ownerUuid = null, lid = "", tags = [],
			} = {}) => {
				const pilot = type === "mech" ? {
					id: `p_${id}`, uuid: `Actor.p_${id}`, name: `${name}驾驶员`, type: "pilot", isOwner: true,
					system: { grit },
					itemTypes: { talent: talents.map(([tl, rk]) => ({ type: "talent", system: { lid: tl, curr_rank: rk, counters: [] } })) },
					items: talents.map(([tl, rk]) => ({ type: "talent", system: { lid: tl, curr_rank: rk, counters: [] } })),
				} : null;
				const flags = {};
				const statuses = new Set();
				const actor = {
					id, uuid: `Actor.${id}`, name, type, isOwner: true,
					statuses, flags,
					items: [
						...(type === "mech" ? [{ type: "frame", system: { lid: frameLid } }] : []),
						...items,
					],
					getTags: () => tags,
					is_mech: () => type === "mech",
					is_npc: () => type === "npc",
					is_deployable: () => type === "deployable",
					system: {
						lid, tags,
						hp: { value: hp, max: maxHp },
						heat: { value: heat, max: maxHeat },
						overshield: { value: 0 },
						burn, armor, size, evasion, edef, speed, save, grit, sensor_range: sensor,
						hull, agi, sys, eng,
						repairs: { value: 4, max: 4 },
						structure: { value: structure, max: structure },
						stress: { value: stress, max: stress },
						resistances: {},
						statuses: {},
						action_tracker: { reaction: true },
						pilot: pilot ? { value: pilot } : undefined,
						...(ownerUuid ? { owner: ownerUuid, deployer: ownerUuid } : {}),
					},
					getFlag(ns, k) { return flags?.[ns]?.[k]; },
					async setFlag(ns, k, v) { flags[ns] = flags[ns] ?? {}; flags[ns][k] = v; },
					async unsetFlag(ns, k) { if (flags?.[ns]) delete flags[ns][k]; },
					async toggleStatusEffect(st, { active } = {}) {
						const want = active === undefined ? !statuses.has(st) : Boolean(active);
						if (want) statuses.add(st); else statuses.delete(st);
						actor.system.statuses[st] = want;
					},
					async update(patch) {
						for (const [k, v] of Object.entries(patch)) {
							const segs = k.split(".");
							let cur = actor;
							for (let i = 0; i < segs.length - 1; i++) { cur[segs[i]] = cur[segs[i]] ?? {}; cur = cur[segs[i]]; }
							cur[segs[segs.length - 1]] = v;
						}
					},
					async damageCalc(dmgObj, opts = {}) {
						const pv = L.previewDamageCalc(actor, dmgObj, opts);
						if (!pv) return;
						actor.system.overshield.value = Math.max(0, (Number(actor.system.overshield.value) || 0) - pv.osLoss);
						actor.system.hp.value = Math.max(0, (Number(actor.system.hp.value) || 0) - pv.hpLoss);
						if (pv.heatAdd > 0) actor.system.heat.value = (Number(actor.system.heat.value) || 0) + pv.heatAdd;
						if (pv.burnAdd > 0) actor.system.burn = (Number(actor.system.burn) || 0) + pv.burnAdd;
					},
				};
				for (const it of actor.items) { it.actor = actor; it.parent = actor; }
				actorMap129.set(actor.uuid, actor);
				return actor;
			};

			const tokens129 = [];
			const templates129 = [];
			const mkTok129 = (id, actor, gx, gy, disp = 1) => {
				const doc = {
					id, uuid: `Scene.s129.Token.${id}`, name: actor.name, actor,
					x: gx * 100, y: gy * 100, width: 1, height: 1, elevation: 0, disposition: disp, hidden: false,
					flags: {},
					getFlag(ns, k) { return this.flags?.[ns]?.[k]; },
					async setFlag(ns, k, v) { this.flags[ns] = this.flags[ns] ?? {}; this.flags[ns][k] = v; },
					async update(patch) {
						for (const [k, v] of Object.entries(patch)) {
							const segs = k.split(".");
							let cur = doc;
							for (let i = 0; i < segs.length - 1; i++) { cur[segs[i]] = cur[segs[i]] ?? {}; cur = cur[segs[i]]; }
							cur[segs[segs.length - 1]] = v;
						}
					},
				};
				const tok = {
					id, uuid: doc.uuid, name: actor.name, actor, document: doc,
					x: gx * 100, y: gy * 100, center: { x: gx * 100 + 50, y: gy * 100 + 50 },
					setTarget: () => {},
				};
				doc.object = tok;
				actor.token = doc;
				tokenMap129.set(doc.uuid, doc);
				tokens129.push(tok);
				return tok;
			};

			ctx.fromUuidSync = u => tokenMap129.get(u) ?? actorMap129.get(u) ?? itemMap129.get(u) ?? null;
			ctx.canvas = {
				scene: {
					id: "s129",
					grid: { size: 100, distance: 1 },
					dimensions: { size: 100, distance: 1 },
					templates: templates129,
					regions: [],
					async createEmbeddedDocuments(type, docs) {
						if (type === "MeasuredTemplate") {
							const created = docs.map((d, i) => ({
								id: `tmpl_${templates129.length + i + 1}`,
								...d,
								getFlag(ns, k) { return this.flags?.[ns]?.[k]; },
							}));
							templates129.push(...created);
							return created;
						}
						return [];
					},
					async deleteEmbeddedDocuments(type, ids) {
						if (type === "MeasuredTemplate") {
							for (const id of ids) {
								const idx = templates129.findIndex(t => t.id === id);
								if (idx >= 0) templates129.splice(idx, 1);
							}
						}
					},
				},
				grid: { size: 100, distance: 1, measurePath: pts => ({ spaces: Math.max(Math.abs(Math.round((pts[1].x - pts[0].x) / 100)), Math.abs(Math.round((pts[1].y - pts[0].y) / 100))) }) },
				tokens: { placeables: tokens129, controlled: [], get: id => tokens129.find(t => t.id === id) },
			};
			ctx.game.combat = {
				id: "c129", started: true, round: 1, turn: 0,
				combatants: [],
				combatant: null,
			};

			const steps129 = new Map([
				["checkItemLimited", async state => {
					const cost = Number(state.data.action?.cost ?? 1);
					const u = state.item?.system?.uses;
					const cur = typeof u === "object" ? Number(u.value) : Number(u);
					if (cost > 0 && cur < cost) return false;
					if (cost > 0 && state.item?.update) await state.item.update(typeof u === "object" ? { "system.uses.value": cur - cost } : { "system.uses": cur - cost });
					return true;
				}],
				["applySelfHeat", async state => {
					const h = Number(state.data.self_heat) || 0;
					if (h > 0 && state.actor?.update) {
						await state.actor.update({ "system.heat.value": (Number(state.actor.system.heat.value) || 0) + h });
					}
					return true;
				}],
				["updateOverchargeActor", async state => {
					const h = Number(state.data.overcharge_heat) || 0;
					if (h > 0 && state.actor?.update) {
						await state.actor.update({ "system.heat.value": (Number(state.actor.system.heat.value) || 0) + h });
					}
					return true;
				}],
				["initActivationData", async state => true],
				["initSystemUseData", async state => true],
				["initAttackData", async state => true],
				["initTechAttackData", async state => true],
				["rollAttacks", async state => {
					const targets = state.data.acc_diff?.targets ?? [];
					state.data.attack_results = [];
					state.data.hit_results = [];
					for (const tad of targets) {
						const r = await new ctx.Roll("1d20+2").evaluate();
						const tAct = tad.target?.actor;
						const def = state.data.attack_type === "Tech" ? (Number(tAct?.system?.edef) || 10) : (Number(tAct?.system?.evasion) || 10);
						const hit = r.total >= def;
						const crit = state.data.attack_type !== "Tech" && r.total >= 20;
						state.data.attack_results.push({ roll: r, tt: "" });
						state.data.hit_results.push({ target: tad.target, total: String(r.total), hit, crit });
					}
					state.data.has_normal_hit = state.data.hit_results.some(h => h.hit && !h.crit);
					state.data.has_crit_hit = state.data.hit_results.some(h => h.crit);
					return true;
				}],
				["initDamageData", async state => true],
				["setDamageTags", async state => true],
				["rollReliable", async state => true],
				["rollNormalDamage", async state => {
					state.data.damage_results = [];
					for (const d of state.data.damage ?? []) {
						const r = await new ctx.Roll(String(d.val)).evaluate();
						state.data.damage_results.push({ roll: r, d_type: d.type });
					}
					return true;
				}],
				["rollCritDamage", async state => true],
				["printAttackCard", async state => true],
				["printTechAttackCard", async state => true],
				["printDamageCard", async state => true],
				["applyStabilizeUpdates", async state => {
					if (state.data.option1 === "Cool" && state.actor?.update) await state.actor.update({ "system.heat.value": 0 });
					return true;
				}],
				["preOverheatRollChecks", async state => true],
				["printStructureCard", async state => {
					await ctx.ChatMessage.create({ content: "<div class='card'><div class='lancer-header'>STRUCTURE</div></div>", flags: { "lancer-cn": { tableStatuses: { actorUuid: state.actor?.uuid, statuses: [], kind: "structure" } } } });
					return true;
				}],
				["printOverheatCard", async state => true],
				["initStatRollData", async state => {
					const k = String(state.data.path ?? "system.sys").split(".").pop();
					state.data.bonus = Number(state.actor?.system?.[k]) || 0;
					state.data.acc_diff = state.data.acc_diff ?? { base: { accuracy: 0, difficulty: 0 } };
					return true;
				}],
				["rollCheck", async state => {
					const r = await new ctx.Roll(state.data.roll_str || "1d20").evaluate();
					state.data.result = { roll: r, tt: "" };
					return true;
				}],
				["checkBurnResult", async state => true],
				["checkItemDestroyed", async state => true],
				["checkWeaponLoaded", async state => true],
				["checkItemCharged", async state => true],
				["showAttackHUD", async state => true],
				["setAttackTags", async state => true],
				["structureInsertCascadeRollButton", async state => true],
			]);
			ctx.game.lancer.flowSteps = steps129;
			ctx.game.lancer.flows = new Map([
				["WeaponAttackFlow", class MockWAF129 {
					constructor(uuid, data) { this.uuid = uuid; this.state = { data: { ...data } }; }
					async begin() { flowCalls129.push({ flow: "WeaponAttackFlow", uuid: this.uuid, data: this.state.data }); return true; }
				}],
				["BasicAttackFlow", class MockBAF129 {
					constructor(uuid, data) { this.uuid = uuid; this.state = { data: { ...data } }; }
					async begin() { flowCalls129.push({ flow: "BasicAttackFlow", uuid: this.uuid, data: this.state.data }); return true; }
				}],
				["DamageRollFlow", class MockDRF129 {
					constructor(uuid, data) { this.uuid = uuid; this.state = { actor: actorMap129.get(uuid), data: { ...data } }; }
					async begin() {
						flowCalls129.push({ flow: "DamageRollFlow", uuid: this.uuid, data: this.state.data });
						await steps129.get("rollNormalDamage")(this.state, {});
						return true;
					}
				}],
				["StatRollFlow", class MockSRF129 {
					constructor(uuid, data) { this.uuid = uuid; this.state = { actor: actorMap129.get(uuid), data: { path: data?.path ?? "system.hull", title: data?.title ?? "", roll_str: "1d20" } }; }
					async begin(d) {
						if (d) Object.assign(this.state.data, d);
						await steps129.get("initStatRollData")(this.state, {});
						this.state.data.roll_str = `1d20+${this.state.data.bonus || 0}`;
						await steps129.get("rollCheck")(this.state, {});
						return true;
					}
				}],
				["OverheatFlow", class MockOHF129 {
					constructor(uuid, data) { this.uuid = uuid; this.state = { actor: actorMap129.get(uuid), data: { ...data } }; }
					async begin(d) {
						flowCalls129.push({ flow: "OverheatFlow", uuid: this.uuid, reroll_data: d?.reroll_data ?? this.state.data.reroll_data });
						return true;
					}
				}],
			]);
			L.patchLancerFlows();

			const mkActionCard129 = (actor, item, actName, detailHtml = "") => ({
				id: `mc129_${chats129.length + 1}`,
				isAuthor: true,
				content: `<div class="card" data-uuid="${item?.uuid ?? actor.uuid}"><div class="lancer-header">${actName}</div><div class="effect-text">${detailHtml || item?.system?.effect || ""}</div></div>`,
				flags: { lancer: { actionData: { actorUuid: actor.uuid, system: item?.id, action: { name: actName, detail: detailHtml } } } },
				getFlag(ns, k) { return this.flags?.[ns]?.[k]; },
				async setFlag(ns, k, v) { this.flags[ns] = this.flags[ns] ?? {}; this.flags[ns][k] = v; },
			});
			const mkAtkMsg129 = (attActor, item, targets, { isTech = false, invade = false, actionName = "", effectText = "", flagsExtra = {} } = {}) => ({
				id: `ma129_${chats129.length + 1}`,
				isAuthor: true,
				content: `<div class="card"><div class="lancer-header">${actionName || item?.name || "攻击"}</div><div class="effect-text">${effectText}</div></div>`,
				flags: {
					lancer: { attackData: { attackerUuid: attActor.token?.uuid ?? attActor.uuid, attackerItemUuid: item?.uuid ?? null, ...(isTech ? { invade } : {}), targets } },
					"lancer-cn": {
						...(isTech ? { techActionMeta: { title: actionName || item?.name || "", actionName: actionName || item?.name || "", effect: effectText, invade } } : {}),
						...flagsExtra,
					},
				},
				getFlag(ns, k) { return this.flags?.[ns]?.[k]; },
				async setFlag(ns, k, v) { this.flags[ns] = this.flags[ns] ?? {}; this.flags[ns][k] = v; },
				async update(patch) {
					if (patch?.["flags.lancer.attackData"]) this.flags.lancer.attackData = patch["flags.lancer.attackData"];
				},
			});

			// === A. 底座 10 项系统性修复回归验证 ===
			// #1 受限动作 action.cost = 0 扣次与 0 次拦截 + 非消耗副动作豁免
			const limSys129 = mkItem129("sys_lim1", "阿格尼级NHP", "mech_system", {
				lid: "ms_agni_class_nhp", uses: { value: 1, max: 1 }, tags: [{ lid: "tg_limited", val: 1 }],
				actions: [{ name: "阿格尼协定", activation: "Protocol", cost: 0 }],
			});
			const limMech = mkActor129("lim_m", "受限机甲", { items: [limSys129] });
			const limSt1 = { actor: limMech, item: limSys129, data: { action: limSys129.system.actions[0] } };
			ok(await steps129.get("checkItemLimited")(limSt1, {}) === true && limSt1.data.cost === 1, "底座#1：受限动作 action.cost=0 正确修正 state.data.cost=1 以便扣次");
			limSys129.system.uses.value = 0;
			const limSt2 = { actor: limMech, item: limSys129, data: { action: limSys129.system.actions[0] } };
			ok(await steps129.get("checkItemLimited")(limSt2, {}) === false, "底座#1：受限剩余 0 次时正确拦截激活");
			ok(L.isNonConsumingLimitedAction({ system: { lid: "ms_iceout_drone" } }, { name: "移动冰遁无人机" }) === true, "底座#1：移动冰遁无人机副动作不误扣受限次数");
			ok(L.isNonConsumingLimitedAction({ system: { lid: "ms_grounding_charges" } }, { name: "引爆接地地雷" }) === true, "底座#1：引爆接地地雷副动作不误扣受限次数");

			// #2 parseNonAttackDamage 吞动词丢热度/燃烧 + 误合并 + 浩劫炸药数值减半
			const dMark = L.parseNonAttackDamage("成功的话，他们受到2热度、被锁定，并在锁定解除前无法受益于软性掩护。");
			ok(dMark?.damage?.some(d => d.type === "Heat" && d.val === "2"), "底座#2：标光正确解析 2 热度");
			const dHavokG = L.parseNonAttackDamage("受影响区域内的角色必须通过敏捷豁免，否则受到2燃烧；成功的话受到1燃烧。");
			ok(dHavokG?.damage?.length === 1 && dHavokG.damage[0].type === "Burn" && dHavokG.damage[0].val === "2", "底座#2：浩劫凝固汽油手榴弹正确解析 2 燃烧且不合并成功减半段");
			const svHavokG = L.parseSavesInText("受影响区域内的角色必须通过敏捷豁免，否则受到2燃烧；成功的话受到1燃烧。", { dc: 12 });
			ok(svHavokG[0]?.halfOnSuccess === true, "底座#2：浩劫手榴弹识别「成功的话受到1燃烧」为 halfOnSuccess=true");
			const dHavokM = L.parseNonAttackDamage("受影响区域内的角色必须通过敏捷豁免，否则受到4燃烧；成功的话受到2燃烧。");
			const svHavokM = L.parseSavesInText("受影响区域内的角色必须通过敏捷豁免，否则受到4燃烧；成功的话受到2燃烧。", { dc: 12 });
			ok(dHavokM?.damage?.length === 1 && dHavokM.damage[0].val === "4" && svHavokM[0]?.halfOnSuccess === true, "底座#2：浩劫地雷正确解析 4 燃烧与 halfOnSuccess=true");
			const dVents = L.parseNonAttackDamage("受影响区域内的角色受到2热度和2燃烧。");
			ok(dVents?.damage?.some(d => d.type === "Heat" && d.val === "2") && dVents?.damage?.some(d => d.type === "Burn" && d.val === "2"), "底座#2：爆炸性通风正确解析 2 热度 + 2 燃烧");
			const dProm = L.parseNonAttackDamage("命中的话，他们受到4热度，并在场景余下时间内，每当他们在回合结束时距离你超过射程3，就受到2热度。");
			ok(dProm?.damage?.some(d => d.type === "Heat" && d.val === "4"), "底座#2：普罗米修斯之链正确解析 4 热度");
			const dSpike = L.parseNonAttackDamage("下一次受击受到1d6爆炸伤害。对物件和地形造成20 AP动能伤害。");
			ok(dSpike?.damage?.every(d => d.val !== "20"), "底座#2：自动剔除物件/地形专属伤害段（不误滚 20 AP）");

			// #3 自热三大缺陷 + 热度抗性对自热/超限/addHeatCompat 生效
			ok(L.isZeroSelfHeatSecondaryAction({ system: { lid: "ms_scylla_class_nhp" } }, { name: "释放斯库拉反应" }) === true, "底座#3：斯库拉级 NHP 释放反应免吃物品级 +2 自热");
			ok(L.isZeroSelfHeatSecondaryAction({ system: { lid: "ms_hardlight_defense_system" } }, { name: "关闭硬光防御系统" }) === true, "底座#3：关闭硬光防御系统协议免吃物品级 +2 自热");
			const encActState = { actor: limMech, item: mkItem129("sys_enc0", "飞地模式支援护盾", "mech_system", { lid: "ms_enclave_pattern_support_shield" }), data: { self_heat: 0, action: { name: "瞬场干预", activation: "Reaction", heat_cost: 2 } } };
			await steps129.get("initActivationData")(encActState, {});
			ok(Number(encActState.data.self_heat) === 2, "底座#3：initActivationData 补读 action.heat_cost（飞地瞬场干预 2 自热）");
			const hrMech = mkActor129("hr_m", "抗热机甲", { heat: 0, maxHeat: 10 });
			await L.setCombatState(hrMech, { deepWellHeatResist: true });
			await steps129.get("applySelfHeat")({ actor: hrMech, data: { self_heat: 5 } }, {});
			ok(hrMech.system.heat.value === 3, "底座#3：applySelfHeat 套用深井冷源热度抗性（5 → 3）");
			await steps129.get("updateOverchargeActor")({ actor: hrMech, data: { overcharge_heat: 4 } }, {});
			ok(hrMech.system.heat.value === 5, "底座#3：updateOverchargeActor 超限自热套用热度抗性（+4 → +2，总 5）");
			await L.addHeatCompat(hrMech, 3, { external: false });
			ok(hrMech.system.heat.value === 7, "底座#3：addHeatCompat 套用热度抗性（+3 → +2，总 7）");

			// #4 豁免与状态解析 8 处 Bug
			const smiteItem = mkItem129("sys_smite0", "惩击", "mech_system", { lid: "ms_smite", type: "Tech" });
			const smiteCls = L.classifyTechAttackCard(mkAtkMsg129(limMech, smiteItem, [], { isTech: true, invade: true, actionName: "惩击", effectText: "你受到1d6 AP能量伤害，你的目标必须通过系统豁免，否则陷入晕眩直到其下一回合结束。每个角色每场景只会因这效果晕眩一次。" }), { invade: true, targets: [] }, smiteItem, limMech, null, 12);
			ok(!smiteCls.autoHitStatuses.includes("stunned") && smiteCls.saves.some(s => s.key === "sys" && s.failStatuses.includes("stunned")), "底座#4：惩击不再跳过系统豁免直接自动晕眩");
			ok(L.statusesIn("目标被推开、伏卧并陷入缓慢。", { strict: false }).includes("prone"), "底座#4：STATUS_NOT_BEFORE 修复「、」后漏挂伏卧（帝王之眼）");
			const svCurtain = L.parseSavesInText("目标必须通过系统豁免，否则受扰；成功的话陷入受损而非受扰。", { dc: 12 });
			ok(svCurtain[0]?.passStatuses.includes("impaired") && !svCurtain[0]?.passStatuses.includes("jammed"), "底座#4：谢幕 AEM 豁免成功剔除「而非受扰」不双挂");
			const svThorn = L.parseSavesInText("目标陷入固定（可用快速动作通过工程豁免移除）。", { dc: 12 });
			ok(svThorn.length === 0, "底座#4：荆棘手雷括号内恢复豁免不误生前置豁免按钮");
			const svShackle = L.parseSavesInText("受影响的角色可以用快速动作尝试通过系统豁免来结束这效果，否则它持续到场景结束。", { dc: 12 });
			ok(svShackle.length === 0, "底座#4：天界枷锁「否则持续到场景结束」恢复豁免不误生前置豁免按钮");
			const svArmorLock = L.parseSavesInText("你的机体与敏捷豁免不会失败，且免疫伏卧。", { dc: 12 });
			ok(svArmorLock.length === 0, "底座#4：装甲锁定镀层被动「不会失败」不误出豁免按钮");
			const svTss3 = L.parseSavesInText("被穿过的角色必须通过机体豁免，否则伏卧。撞上障碍物的角色必须通过机体豁免，否则晕眩。", { dc: 12 });
			ok(svTss3.length === 2 && svTss3[0].failStatuses.includes("prone") && svTss3[1].failStatuses.includes("stunned"), "底座#4：力量总成 III 双机体豁免拆分为独立豁免不合并误晕");
			const svStasis = L.parseSavesInText("直到其下一回合结束，他们陷入晕眩，对所有伤害和效果免疫。敌对角色可以通过工程豁免来避免这效果。", { dc: 12 });
			ok(svStasis[0]?.key === "eng" && svStasis[0].failStatuses.includes("stunned"), "底座#4：静滞发生器回溯前句提取 failStatuses=['stunned']");
			const scTarget = mkActor129("sc_t", "晕眩冠冕受害者", { agi: 0, sys: 0 });
			const scTok = mkTok129("t_sct", scTarget, 1, 0, -1);
			ctx.canvas.tokens.controlled = [scTok];
			const stuncrownMsg = mkActionCard129(limMech, mkItem129("sys_sc0", "晕眩冠冕", "mech_system", { lid: "ms_stuncrown" }), "晕眩冠冕", "区域内敌对角色必须通过敏捷豁免，否则陷入受扰状态；并通过系统豁免，否则陷入受损状态。");
			const scInfo = L.analyzeCard(stuncrownMsg);
			ok(scInfo.saves.length === 2, "底座#4：晕眩冠冕解析出敏捷与系统双豁免");
			rollQueue129.push(5, 18);
			await L.executeCardSave(stuncrownMsg, scInfo.saves[0]);
			await L.executeCardSave(stuncrownMsg, scInfo.saves[1]);
			const scSr = stuncrownMsg.getFlag("lancer-cn", "saveResults");
			ok(Object.keys(scSr).length === 2 && Object.values(scSr).some(r => r.saveKey === "agi" && !r.passed) && Object.values(scSr).some(r => r.saveKey === "sys" && r.passed), "底座#4：晕眩冠冕双豁免使用复合键分别记录结果互不覆盖");
			ctx.canvas.tokens.controlled = [];

			// #5 部署物掩护圈与标签缺口（耶利哥、冰川冰块、虫巢 alliesOnly、tg_invulnerable/tg_resistall、无人机拥有者反应）
			const jeriDep = mkActor129("jeri_d", "A型耶利哥可展开掩体", { type: "deployable", lid: "dep_jericho_deployable_cover" });
			const iceBlockDep = mkActor129("iceb_d", "冰川冰块", { type: "deployable" });
			const hiveDep = mkActor129("hive_d", "虫巢无人机", { type: "deployable", lid: "dep_hive_drone" });
			ok(L.inferDeployableCoverSpec({ name: "A型耶利哥可展开掩体", actor: jeriDep }, jeriDep)?.cover === "hard", "底座#5：A型耶利哥可展开掩体正确匹配自动硬掩护圈");
			ok(L.inferDeployableCoverSpec({ name: "冰川冰块", actor: iceBlockDep }, iceBlockDep)?.cover === "hard", "底座#5：冰川冰块含线形 5 时不再误跳过自动硬掩护圈");
			ok(L.inferDeployableCoverSpec({ name: "虫巢无人机", actor: hiveDep }, hiveDep)?.alliesOnly === true, "底座#5：虫巢无人机掩护圈标记 alliesOnly=true");
			const invulDep = mkActor129("invul_d", "静滞护盾", { type: "deployable", tags: [{ lid: "tg_invulnerable" }] });
			ok(L.previewDamageCalc(invulDep, [{ type: "Kinetic", amount: 8 }], {}).hpLoss === 0, "底座#5：tg_invulnerable 在 previewDamageCalc 中免疫全部伤害");
			const resAllDep = mkActor129("resall_d", "暴风无人机", { type: "deployable", lid: "dep_tempest_drone", armor: 0, tags: [{ lid: "tg_resistall" }] });
			ok(L.previewDamageCalc(resAllDep, [{ type: "Kinetic", amount: 8 }], {}).hpLoss === 4, "底座#5：tg_resistall（暴风无人机）在 previewDamageCalc 中正确全伤害减半");

			// #6 通用绑定护盾值与破盾清理
			const osMech = mkActor129("os_m", "阿刻索受护者", { hp: 10, maxHp: 10, armor: 0 });
			await L.grantBoundOvershield(osMech, 6, { acesoOvershieldActive: true });
			ok(osMech.system.overshield.value === 6 && L.getCombatState(osMech).acesoOvershieldActive === true && L.isStatusImmune(osMech, "impaired") && L.isStatusImmune(osMech, "jammed"), "底座#6 & 阿刻索稳定器：赋予护盾绑定并自动免疫受损/受扰");
			await L.handleOvershieldDepletion(osMech, 6, 0);
			ok(L.getCombatState(osMech).acesoOvershieldActive === false && !L.isStatusImmune(osMech, "impaired"), "底座#6：护盾归零自动解除绑定免疫");

			// #7 selfStatusesIn 与 isPersistentAoEText
			ok(L.selfStatusesIn("启动时，你立即与实空间错相，变得无形。").auto.includes("intangible"), "底座#7：selfStatusesIn 识别「变得无形」→ intangible");
			ok(L.selfStatusesIn("你陷入隐形，直到你受到伤害或你下一回合结束为止。").auto.includes("invisible"), "底座#7：selfStatusesIn 不再因持续时间子句中的「或」将主动光学迷彩降级");
			ok(L.selfStatusesIn("清除锁定，并获得隐形和匿迹。").auto.includes("invisible"), "底座#7：selfStatusesIn 按分句检查清除，不误杀蔓生手雷隐形");
			ok(L.isPersistentAoEText("该区域在本场景剩余时间内成为困难地形。") === true, "底座#7：isPersistentAoEText 识别蒺藜持续区域模板");

			// #8 扩展炸药/炸弹 Mine 识别与回收
			const expMineItem = mkItem129("exp_mine", "霜冻炸药", "mech_system", { lid: "ms_piof_frost_explosives", uses: { value: 0, max: 2 }, tags: [{ lid: "tg_limited", val: 2 }], deployables: [{ name: "霜冻地雷", type: "Mine" }] });
			const expMineMech = mkActor129("exp_mm", "爆破手", { talents: [["t_demolitionist", 1]], items: [expMineItem] });
			const mineDep = mkActor129("exp_mdep", "霜冻地雷", { type: "deployable", hp: 5, maxHp: 5, ownerUuid: expMineMech.uuid });
			mkTok129("t_emdep", mineDep, 5, 5, 1);
			const recMine = await L.recoverUndetonatedMineCharges(expMineMech);
			ok(recMine.recovered === 1 && expMineItem.system.uses.value === 1, "底座#8：无 tg_mine 标签但含 Mine 部署物的扩展炸药正确回收受限充能");

			// #9 2/轮 反应限次与 tg_danger_zone 前置校验
			const r2Mech = mkActor129("r2_m", "双反应机甲", { heat: 1, maxHeat: 8 });
			const c1 = await L.consumeReaction(r2Mech, { kind: "scyllaSkirmish", label: "斯库拉", maxPerRound: 2, roundCountKey: "usedActRoundCnt_scylla" });
			await L.setCombatState(r2Mech, { reactionsUsedTurn: 0 });
			const c2 = await L.consumeReaction(r2Mech, { kind: "scyllaSkirmish", label: "斯库拉", maxPerRound: 2, roundCountKey: "usedActRoundCnt_scylla" });
			await L.setCombatState(r2Mech, { reactionsUsedTurn: 0 });
			ctx.game.user.isGM = false;
			const c3 = await L.consumeReaction(r2Mech, { kind: "scyllaSkirmish", label: "斯库拉", maxPerRound: 2, roundCountKey: "usedActRoundCnt_scylla" });
			ok(c1.ok && c2.ok && !c3.ok, "底座#9：2/轮 反应允许 2 次并正确拦截第 3 次");
			const dzItem = mkItem129("sys_pg0", "等离子护手", "mech_system", { lid: "ms_plasma_gauntlet", tags: [{ lid: "tg_danger_zone" }] });
			ok(L.checkDangerZoneTagGate(r2Mech, dzItem, "等离子护手") === false, "底座#9：非超温危域正确拦截 tg_danger_zone 系统");
			r2Mech.system.heat.value = 4;
			ok(L.checkDangerZoneTagGate(r2Mech, dzItem, "等离子护手") === true, "底座#9：进入超温危域放行 tg_danger_zone 系统");
			ctx.game.user.isGM = true;

			// #10 现有代码小错误修正（弹药库文案、爆破者工具箱 LID、傀儡系统正则、弹出能源核心 useCurrentTargets）
			ok(script.includes("电击弹（能量+邻接1AP能量）") && script.includes("猎人弹（爆炸+击退2+机体豁免伏卧，耗2充能）"), "底座#10：弹药库 I/II 下拉文案已修正");
			ok(script.includes("ms_ext_demolitions_toolkit"), "底座#10：爆破者工具箱 LID 正则已修正为 ms_ext_demolitions_toolkit");
			const ejectCls = L.classifyTechAttackCard(mkAtkMsg129(limMech, mkItem129("sys_h1", "H0R_OS I", "mech_system", { lid: "ms_h0r_os_system_upgrade_i", type: "Tech" }), [], { isTech: true, invade: true, actionName: "弹出能源核心", effectText: "令其陷入受扰状态。与目标邻接的角色受到2能量伤害。" }), { invade: true, targets: [] }, null, limMech, null, 12);
			ok(ejectCls.techRiders.some(r => r.kind === "extraDmg" && r.useCurrentTargets === true), "底座#10：弹出能源核心额外 2 能量标记 useCurrentTargets=true");

			// === B. 核心 P1 — GMS & IPS-N（11 项） ===
			const ally1 = mkActor129("ally1", "友军一号", { hp: 12, maxHp: 12, armor: 0, evasion: 10, edef: 10, grit: 2 });
			const tokAlly1 = mkTok129("t_ally1", ally1, 1, 0, 1);
			const enemy1 = mkActor129("enemy1", "敌军一号", { type: "npc", hp: 15, maxHp: 15, armor: 0, evasion: 10, edef: 10, heat: 0, maxHeat: 8 });
			const tokEnemy1 = mkTok129("t_enemy1", enemy1, 2, 0, -1);

			// 1. 耶利哥（已在底座#5验过）；2. 炮塔无人机
			const turOwner = mkActor129("tur_own", "炮塔主人", { items: [mkItem129("sys_td", "炮塔无人机", "mech_system", { lid: "ms_turret_drones" })] });
			mkTok129("t_turown", turOwner, 0, 0, 1);
			const turDep = mkActor129("tur_dep", "炮塔无人机", { type: "deployable", lid: "dep_turret_drone", hp: 5, maxHp: 5, ownerUuid: turOwner.uuid });
			mkTok129("t_turdep", turDep, 1, 1, 1);
			ok(Boolean(L.findTurretDroneForHit(ally1, [{ uuid: tokEnemy1.uuid, hit: true, crit: false }])), "GMS/IPS-N #2：炮塔无人机识别盟友命中 10 格内目标触发跨角色反应");
			ok(!L.findTurretDroneForHit(turOwner, [{ uuid: tokEnemy1.uuid, hit: true, crit: false }]), "GMS/IPS-N #2：炮塔无人机不触发拥有者自身攻击");

			// 3. 三式护盾（双向 +2 难度 + 回合初解除）
			const t3Mech = mkActor129("t3_m", "三式护盾机", { items: [mkItem129("sys_t3", "三式护盾", "mech_system", { lid: "ms_type_3_projected_shield" })] });
			const tokT3 = mkTok129("t_t3", t3Mech, 0, 2, 1);
			ctx.game.user.targets = new Set([tokEnemy1]);
			await L.onCreateChatMessage(mkActionCard129(t3Mech, t3Mech.items[1], "三式护盾"), {}, "u1");
			const t3Atk = { actor: t3Mech, item: mkItem129("w_t3r", "步枪", "mech_weapon", { profiles: [{ type: "Rifle", range: [{ type: "Range", val: 10 }], damage: [{ type: "Kinetic", val: "1d6" }] }] }), data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: tokEnemy1, accuracy: 0, difficulty: 0, cover: 0 }] } } };
			await steps129.get("initAttackData")(t3Atk, {});
			ok(t3Atk.data.acc_diff.targets[0].difficulty === 2, "GMS/IPS-N #3：三式护盾双向 +2 难度生效");

			// 4. 塞赫麦特级 NHP（近战会心 +1d6、禁远程、免费近战交火、收回控制权自晕）
			const sekhRanged = mkItem129("w_sekh_r", "突击步枪", "mech_weapon", { profiles: [{ type: "Rifle", range: [{ type: "Range", val: 10 }], damage: [{ type: "Kinetic", val: "1d6" }] }] });
			const sekhMelee = mkItem129("w_sekh_m", "链锯斧", "mech_weapon", { profiles: [{ type: "Melee", range: [{ type: "Threat", val: 1 }], damage: [{ type: "Kinetic", val: "1d6" }] }] });
			const sekhMech = mkActor129("sekh_m", "黑胡子", { items: [mkItem129("sys_sekh", "塞赫麦特级NHP", "mech_system", { lid: "ms_sekhmet_class_nhp" }), sekhRanged, sekhMelee] });
			await L.onCreateChatMessage(mkActionCard129(sekhMech, sekhMech.items[1], "塞赫麦特协定"), {}, "u1");
			ok(L.getCombatState(sekhMech).sekhmetActive === true, "GMS/IPS-N #4：塞赫麦特协定激活状态写入");
			ctx.game.user.isGM = false;
			ok(await steps129.get("initAttackData")({ actor: sekhMech, item: sekhRanged, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [] } } }, {}) === false, "GMS/IPS-N #4：塞赫麦特激活期间拦截远程武器攻击");
			ctx.game.user.isGM = true;
			const sekhDmgSt = { actor: sekhMech, item: sekhMelee, data: { attack_type: "Melee", has_crit_hit: true, damage: [{ type: "Kinetic", val: "1d6" }], bonus_damage: [] } };
			await steps129.get("rollReliable")(sekhDmgSt, {});
			ok(sekhDmgSt.data.bonus_damage.some(b => b.val === "1d6"), "GMS/IPS-N #4：塞赫麦特近战会心自动注入 +1d6 额外伤害");
			await L.executeTalentSheetAction(sekhMech, "sekhmetRelinquish");
			ok(L.getCombatState(sekhMech).sekhmetActive === false && sekhMech.statuses.has("stunned"), "GMS/IPS-N #4：收回控制权解除协定并自挂晕眩");

			// 5. 阿尔戈大盾（邻接盟友全伤抗性）
			const argoMech = mkActor129("argo_m", "德雷克", { items: [mkItem129("sys_argo", "阿尔戈大盾", "mech_system", { lid: "ms_argonaut_shield" })] });
			mkTok129("t_argo", argoMech, 0, 0, 1);
			ctx.game.user.targets = new Set([tokAlly1]);
			await L.onCreateChatMessage(mkActionCard129(argoMech, argoMech.items[1], "阿尔戈大盾"), {}, "u1");
			ok(L.previewDamageCalc(ally1, [{ type: "Kinetic", amount: 8 }], {}).hpLoss === 4, "GMS/IPS-N #5：阿尔戈大盾赋予邻接盟友全伤害抗性（8 → 4）");
			await L.executeTalentSheetAction(argoMech, "argonautClear");

			// 6. 埃癸斯护盾发生器（爆发 1 内减 1 护盾骰掷 1d6 减伤）
			const aegisOwner = mkActor129("aeg_o", "埃癸斯主人", {});
			const aegisDep = mkActor129("aeg_d", "埃癸斯护盾发生器", { type: "deployable", lid: "dep_aegis_shield_generator", hp: 10, maxHp: 10, ownerUuid: aegisOwner.uuid });
			await L.setCombatState(aegisDep, { aegisShieldDice: 3 });
			mkTok129("t_aegd", aegisDep, 1, 0, 1);
			ok(Boolean(L.findAegisGeneratorFor(ally1)), "GMS/IPS-N #6：埃癸斯护盾发生器识别爆发 1 内受击盟友");

			// 7. 阿刻索稳定器（已在底座#6 验证）；8. 装甲锁定镀层（擒拿允许受身 +2 自热 + 受击+1难 + 自动成功 + 免疫伏卧）
			const alpMech = mkActor129("alp_m", "纳尔逊", { items: [mkItem129("sys_alp", "装甲锁定镀层", "mech_system", { lid: "ms_armor_lock_plating" })] });
			await alpMech.toggleStatusEffect("grappled", { active: true });
			ok(L.canReactWhileGrappled(alpMech, "brace") === true, "GMS/IPS-N #8：装甲锁定镀层允许在擒拿中执行受身");
			await L.beginBasicAction(alpMech, "brace");
			ok(!alpMech.statuses.has("grappled") && alpMech.system.heat.value === 2 && L.getCombatState(alpMech).armorLockUntilTurnEnd === true && L.isStatusImmune(alpMech, "prone"), "GMS/IPS-N #8：装甲锁定镀层受身解除擒拿、+2自热并免疫伏卧");

			// 9. 罗兰弹仓（装填后下次装填武器 +1d6 爆炸 + 机体豁免伏卧）
			const loadGun = mkItem129("w_load1", "手炮", "mech_weapon", { loaded: true, profiles: [{ type: "CQB", range: [{ type: "Range", val: 5 }], damage: [{ type: "Kinetic", val: "1d6" }], tags: [{ lid: "tg_loading", is_loading: true }] }] });
			const rolMech = mkActor129("rol_m", "雷利", { items: [mkItem129("sys_rol", "“罗兰”弹仓", "mech_system", { lid: "ms_roland_chamber" }), loadGun] });
			await L.armRolandChamberIfEquipped(rolMech);
			const rolAtk = { actor: rolMech, item: loadGun, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [] } } };
			await steps129.get("initAttackData")(rolAtk, {});
			ok(rolAtk.data._lancerCnRolandAttack === true && L.getCombatState(rolMech).rolandChamberArmed === false, "GMS/IPS-N #9：罗兰弹仓装填武装并在装填武器攻击时触发");
			const rolDmgSt = { actor: rolMech, item: loadGun, data: { attack_type: "Ranged", lancerCnDamageMod: { rolandChamberBonus: true }, damage: [{ type: "Kinetic", val: "1d6" }], bonus_damage: [] } };
			await steps129.get("rollReliable")(rolDmgSt, {});
			ok(rolDmgSt.data.bonus_damage.some(b => b.type === "Explosive" && b.val === "1d6"), "GMS/IPS-N #9：罗兰弹仓自动注入 +1d6 爆炸额外伤害");

			// 10. 攻城槌（冲撞命中附 2 动能 / 10 AP 物件按钮）
			const ramMech = mkActor129("ram_m", "托尔图加", { items: [mkItem129("sys_ram", "攻城槌", "mech_system", { lid: "ms_siege_ram" })] });
			const ramRiders = L.collectWeaponAttackRiders(mkAtkMsg129(ramMech, null, [{ uuid: tokEnemy1.uuid, hit: true, crit: false }], { flagsExtra: { basicAction: "ram" } }), { targets: [{ uuid: tokEnemy1.uuid, hit: true, crit: false }] }, null, ramMech, 12);
			ok(ramRiders.some(r => r.kind === "siegeRamDamage") && ramRiders.some(r => r.kind === "siegeRamObject"), "GMS/IPS-N #10：攻城槌冲撞命中自动附带 2 动能与 10 AP 物件按钮");

			// 11. 超密度装甲（开关自挂缓慢 + >3 格外全伤抗性 + >3 格输出减半）
			const hdMech = mkActor129("hd_m", "超密度托尔图加", { armor: 0, items: [mkItem129("sys_hd", "超密度装甲", "mech_system", { lid: "ms_hyperdense_armor" })] });
			const tokHd = mkTok129("t_hd", hdMech, 0, 5, 1);
			const farFoe = mkActor129("far_f", "远距敌机", { type: "npc", armor: 0 });
			const tokFar = mkTok129("t_far", farFoe, 6, 5, -1);
			await L.executeTalentSheetAction(hdMech, "hyperdenseToggle");
			ok(hdMech.statuses.has("slow") && L.isCoreSustainedSlow(hdMech) === true, "GMS/IPS-N #11：超密度装甲开启自挂且受保护缓慢");
			ok(L.previewDamageCalc(hdMech, [{ type: "Kinetic", amount: 8 }], { dmgCtx: { attackerUuid: tokFar.uuid } }).hpLoss === 4, "GMS/IPS-N #11：超密度装甲对 3 格外来袭伤害获得抗性（8 → 4）");
			ok(L.previewDamageCalc(farFoe, [{ type: "Kinetic", amount: 8 }], { dmgCtx: { attackerUuid: tokHd.uuid } }).hpLoss === 4, "GMS/IPS-N #11：超密度装甲对 3 格外目标输出减半（8 → 4）");

			// === C. 核心 P1 — SSC（15 项） ===
			// 12. 冰遁无人机（爆发 1 禁科技 & 免疫科技攻击）
			const iceDep = mkActor129("ice_d", "冰遁无人机", { type: "deployable", lid: "dep_iceout_drone", hp: 5, maxHp: 5 });
			mkTok129("t_iced", iceDep, 8, 0, 1);
			const iceVictim = mkActor129("ice_v", "冰遁内机甲", {});
			const tokIceV = mkTok129("t_icev", iceVictim, 8, 1, 1);
			ok(Boolean(L.techActionBlockReason(iceVictim)), "SSC #12：冰遁无人机爆发 1 内拦截执行科技动作");
			ctx.game.user.isGM = false;
			ok(await steps129.get("initTechAttackData")({ actor: enemy1, data: { attack_type: "Tech", acc_diff: { base: { accuracy: 0, difficulty: 0 }, targets: [{ target: tokIceV, accuracy: 0, difficulty: 0, plugins: { invisibility: { data: 0 } } }] } } }, {}) === false, "SSC #12：冰遁无人机爆发 1 内目标免疫科技攻击拦截");
			ctx.game.user.isGM = true;

			// 13. 核心虹吸（首次 +1 准度，后续 +1 难度）
			const csMech = mkActor129("cs_m", "死神之首", { items: [mkItem129("sys_cs", "核心虹吸", "mech_system", { lid: "ms_core_siphon" })] });
			await L.onCreateChatMessage(mkActionCard129(csMech, csMech.items[1], "核心虹吸"), {}, "u1");
			const csAtk1 = { actor: csMech, item: sekhRanged, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [] } } };
			await steps129.get("initAttackData")(csAtk1, {});
			const csAtk2 = { actor: csMech, item: sekhRanged, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [] } } };
			await steps129.get("initAttackData")(csAtk2, {});
			ok(csAtk1.data.acc_diff.base.accuracy === 1 && csAtk2.data.acc_diff.base.difficulty === 1, "SSC #13：核心虹吸首次攻击 +1 准度、后续攻击 +1 难度");

			// 14. 动能补偿器（远程失手自动武装下次远程 +1 准度）
			const kcMech = mkActor129("kc_m", "动能补偿机", { items: [mkItem129("sys_kc", "动能补偿器", "mech_system", { lid: "ms_kinetic_compensator" }), sekhRanged] });
			rollQueue129.push(3);
			await steps129.get("rollAttacks")({ actor: kcMech, item: sekhRanged, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, targets: [{ target: tokEnemy1, accuracy: 0, difficulty: 0 }] } } }, {});
			ok(L.getCombatState(kcMech).kineticCompensatorReady === true, "SSC #14：动能补偿器在远程攻击失手后自动充能");
			const kcNext = { actor: kcMech, item: sekhRanged, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [] } } };
			await steps129.get("initAttackData")(kcNext, {});
			ok(kcNext.data.acc_diff.base.accuracy === 1 && L.getCombatState(kcMech).kineticCompensatorReady === false, "SSC #14：动能补偿器为下次远程攻击注入 +1 准度并消耗");

			// 15. 神经刺（伯劳代码攻击前 +2 热 + 海市蜃楼视目标隐形）
			const dwMech = mkActor129("dw_m", "暮翼", { items: [mkItem129("sys_ns", "神经刺", "mech_system", { lid: "ms_neurospike", type: "Tech" }), mkItem129("sys_fl", "闪烁力场投影器", "mech_system", { lid: "ms_flicker_field_projector" })] });
			const tokDw = mkTok129("t_dw", dwMech, 4, 4, 1);
			await L.onCreateChatMessage(mkAtkMsg129(dwMech, dwMech.items[1], [{ uuid: tokEnemy1.uuid, hit: true, crit: false }], { isTech: true, invade: true, actionName: "伯劳代码" }), {}, "u1");
			ok(L.getCombatState(enemy1).shrikeCodeTurnsLeft === 1, "SSC #15：神经刺「伯劳代码」命中挂上攻击前自热标记");
			enemy1.system.heat.value = 0;
			rollQueue129.push(5);
			await steps129.get("rollAttacks")({ actor: enemy1, item: sekhRanged, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, targets: [{ target: tokDw, accuracy: 0, difficulty: 0, plugins: { invisibility: { data: 0 } } }] } } }, {});
			ok(enemy1.system.heat.value === 2, "SSC #15：伯劳代码生效目标每次攻击自动先受 2 热度");
			await L.onCreateChatMessage(mkAtkMsg129(dwMech, dwMech.items[1], [{ uuid: tokEnemy1.uuid, hit: true, crit: false }], { isTech: true, invade: true, actionName: "海市蜃楼" }), {}, "u1");
			const mirAtk = { actor: enemy1, item: sekhRanged, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: tokDw, accuracy: 0, difficulty: 0, cover: 0, plugins: { invisibility: { data: 0 } } }] } } };
			await steps129.get("initAttackData")(mirAtk, {});
			ok(mirAtk.data.acc_diff.targets[0].plugins.invisibility.data === 1, "SSC #15：神经刺「海市蜃楼」令目标攻击时视施放者为隐形");
			await L.setCombatState(enemy1, { shrikeCodeTurnsLeft: 0, mirageTurnsLeft: 0, mirageInvisibleUuid: null });

			// 16. 闪烁力场投影器（推进充能，下次被攻击视同隐形并消耗）
			await L.onCreateChatMessage(mkActionCard129(dwMech, null, "推进"), {}, "u1");
			ok(L.getCombatState(dwMech).flickerFieldReady === true, "SSC #16：闪烁力场投影器推进后自动充能");
			const flAtk = { actor: enemy1, item: sekhRanged, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: tokDw, accuracy: 0, difficulty: 0, cover: 0, plugins: { invisibility: { data: 0 } } }] } } };
			await steps129.get("initAttackData")(flAtk, {});
			ok(flAtk.data.acc_diff.targets[0].plugins.invisibility.data === 1, "SSC #16：闪烁力场投影器令下次受击强制视同隐形");
			rollQueue129.push(5);
			await steps129.get("rollAttacks")(flAtk, {});
			ok(L.getCombatState(dwMech).flickerFieldReady === false, "SSC #16：闪烁力场投影器在攻击投出后自动消耗");

			// 17. 反应织物（受身自动隐形）& 18. 主动光学迷彩（开启隐形 + 受伤自动破隐）
			const mmMech = mkActor129("mm_m", "金属斑蝶", { armor: 0, items: [mkItem129("sys_rw", "反应织物", "mech_system", { lid: "ms_reactive_weave" }), mkItem129("sys_ac", "主动光学迷彩", "mech_system", { lid: "ms_active_camouflage" })] });
			await L.beginBasicAction(mmMech, "brace");
			ok(mmMech.statuses.has("invisible") && L.getCombatState(mmMech).reactiveWeaveTurnsLeft === 1, "SSC #17：反应织物受身自动赋予隐形至下回合末");
			await mmMech.toggleStatusEffect("invisible", { active: false });
			await L.onCreateChatMessage(mkActionCard129(mmMech, mmMech.items[2], "主动光学迷彩"), {}, "u1");
			ok(mmMech.statuses.has("invisible") && L.getCombatState(mmMech).activeCamoTurnsLeft === 2, "SSC #18：主动光学迷彩自动挂隐形并记录跨回合计数");

			// 19. 特拉洛克级 NHP（自挂保护固定 + 失手重掷按钮）
			const tlaMech = mkActor129("tla_m", "帝王蝶", { items: [mkItem129("sys_tla", "特拉洛克级NHP", "mech_system", { lid: "ms_tlaloc_class_nhp" })] });
			await L.onCreateChatMessage(mkActionCard129(tlaMech, tlaMech.items[1], "特拉洛克协定"), {}, "u1");
			ok(tlaMech.statuses.has("immobilized") && L.isCoreSustainedImmobilized(tlaMech) === true, "SSC #19：特拉洛克协定自挂且受保护固定");
			const tlaRiders = L.collectWeaponAttackRiders(mkAtkMsg129(tlaMech, sekhRanged, [{ uuid: tokEnemy1.uuid, hit: false, crit: false }]), { targets: [{ uuid: tokEnemy1.uuid, hit: false, crit: false }] }, sekhRanged, tlaMech, 12);
			ok(tlaRiders.some(r => r.kind === "tlalocReroll"), "SSC #19：特拉洛克协定激活时攻击失手提供重掷按钮");

			// 20. 猎人逻辑套件「跟踪猎物」 & 21. FADE 斗篷（无形 + 回合初 1d6 检定）
			const mcMech = mkActor129("mc_m", "丧钟", { items: [mkItem129("sys_hl", "猎人逻辑套件", "mech_system", { lid: "ms_hunter_logic_suite", type: "Tech" }), mkItem129("sys_fc", "FADE斗篷", "mech_system", { lid: "ms_fade_cloak" })] });
			const tokMc = mkTok129("t_mc", mcMech, 5, 4, 1);
			await L.onCreateChatMessage(mkAtkMsg129(mcMech, mcMech.items[1], [{ uuid: tokEnemy1.uuid, hit: true, crit: false }], { isTech: true, invade: true, actionName: "跟踪猎物" }), {}, "u1");
			const spAtk = { actor: enemy1, item: sekhRanged, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: tokMc, accuracy: 0, difficulty: 0, cover: 0, plugins: { invisibility: { data: 0 } } }] } } };
			await steps129.get("initAttackData")(spAtk, {});
			ok(spAtk.data.acc_diff.targets[0].plugins.invisibility.data === 1, "SSC #20：猎人逻辑套件「跟踪猎物」令猎物攻击时视施放者隐形");
			await L.setCombatState(enemy1, { stalkPreyByUuid: null });
			await L.onCreateChatMessage(mkActionCard129(mcMech, mcMech.items[2], "FADE斗篷"), {}, "u1");
			ok(mcMech.statuses.has("intangible") && L.getCombatState(mcMech).fadeCloakActive === true, "SSC #21：FADE 斗篷激活进入无形");
			rollQueue129.push(2);
			ctx.game.combat = { id: "c129", started: true, round: 1, turn: 1, previous: { combatantId: "cb0" }, current: { combatantId: "cb_mc" }, combatants: [{ id: "cb_mc", actor: mcMech, token: tokMc.document }] };
			await L.onUpdateCombatTurnEnd(ctx.game.combat, { turn: 1 }, {});
			ok(!mcMech.statuses.has("intangible"), "SSC #21：FADE 斗篷回合初掷出 1–3 自动回到实空间");

			// 22. 莲花投射器 & 23. 标光 & 24. 可伸缩剖面 & 25. 雅典娜级 NHP & 26. LB/OC 隐形场
			const swMech = mkActor129("sw_m", "燕尾蝶", {
				items: [
					mkItem129("sys_mk", "标光", "mech_system", { lid: "ms_markerlight", type: "Tech" }),
					mkItem129("sys_rp", "可伸缩剖面", "mech_system", { lid: "ms_retractable_profile" }),
					mkItem129("sys_cf", "LB/OC隐形场", "mech_system", { lid: "ms_lb_oc_cloaking_field" }),
				],
			});
			const tokSw = mkTok129("t_sw", swMech, 10, 0, 1);
			const lotusDep = mkActor129("lot_d", "莲花投射器", { type: "deployable", lid: "dep_lotus_projector", hp: 5, maxHp: 5, ownerUuid: swMech.uuid });
			mkTok129("t_lotd", lotusDep, 12, 0, 1);
			const sneakEnemy = mkActor129("sneak_e", "隐匿敌机", { type: "npc" });
			const tokSneak = mkTok129("t_sneak", sneakEnemy, 12, 1, -1);
			ok(L.isHostileInLotusBurst(sneakEnemy, tokSneak) === true, "SSC #22：莲花投射器识别爆发 2 内敌方角色");
			ctx.game.user.isGM = false;
			ok(await L.beginBasicAction(sneakEnemy, "npcHide") === false, "SSC #22：莲花投射器爆发 2 内禁止敌方躲藏");
			ctx.game.user.isGM = true;
			await L.onCreateChatMessage(mkAtkMsg129(swMech, swMech.items[1], [{ uuid: tokEnemy1.uuid, hit: true, crit: false }], { isTech: true, invade: false, actionName: "标光" }), {}, "u1");
			ok(enemy1.statuses.has("lockon") && L.getCombatState(enemy1).markerlightNoSoftCover === true && L.getCombatState(swMech).markerlightTargetUuid === tokEnemy1.uuid, "SSC #23：标光命中自动挂锁定、标记无视软掩护并记录会心升级窗口");
			const mkAtk = { actor: ally1, item: sekhRanged, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: tokEnemy1, accuracy: 0, difficulty: 0, cover: 1, plugins: { invisibility: { data: 0 } } }] } } };
			await steps129.get("initAttackData")(mkAtk, {});
			ok(mkAtk.data.acc_diff.targets[0].cover === 0, "SSC #23：标光锁定期间自动剥离目标软掩护（1 → 0）");
			const mkHitMsg = mkAtkMsg129(ally1, sekhRanged, [{ uuid: tokEnemy1.uuid, hit: true, crit: false }]);
			ok(Boolean(L.findMarkerlightReactor(mkHitMsg.flags.lancer.attackData.targets, ally1)), "SSC #23：盟友普通命中标光目标时识别反应升级会心按钮");
			await L.executeCardRider(mkHitMsg, { actor: ally1, item: sekhRanged, attack: mkHitMsg.flags.lancer.attackData }, "markerlightCrit");
			ok(mkHitMsg.flags.lancer.attackData.targets[0].crit === true, "SSC #23：标光反应成功将盟友普通命中升级为会心一击");
			await L.onCreateChatMessage(mkActionCard129(swMech, swMech.items[2], "可伸缩剖面"), {}, "u1");
			ok(swMech.statuses.has("slow") && L.getCombatState(swMech).retractableProfileActive === true, "SSC #24：可伸缩剖面收拢自挂受保护缓慢");
			ctx.game.user.isGM = false;
			ok(await steps129.get("initAttackData")({ actor: swMech, item: sekhRanged, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [] } } }, {}) === false, "SSC #24：可伸缩剖面激活期间拦截发起攻击");
			ctx.game.user.isGM = true;
			const rpInc = { actor: enemy1, item: sekhRanged, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: tokSw, accuracy: 0, difficulty: 0, cover: 0 }] } } };
			await steps129.get("initAttackData")(rpInc, {});
			ok(rpInc.data.acc_diff.targets[0].difficulty === 1, "SSC #24：可伸缩剖面令来袭远程攻击自动 +1 难度");
			await L.executeTalentSheetAction(swMech, "retractableToggle");
			// 25. 雅典娜级 NHP 持久溅射 3 区域
			templates129.push({ id: "athena_t1", x: 1450, y: 50, distance: 3, flags: { "lancer-cn": { persistent: true, athenaZoneOwnerUuid: tokSw.uuid, ownerDisposition: 1 } }, getFlag(ns, k) { return this.flags?.[ns]?.[k]; } });
			const athFoe = mkActor129("ath_f", "雅典娜区内敌机", { type: "npc" });
			const tokAthF = mkTok129("t_athf", athFoe, 14, 0, -1);
			ok(L.isHostileInAthenaZone(athFoe, tokAthF) === true && L.isStatusImmune(athFoe, "invisible") === true, "SSC #25：雅典娜模拟场内敌方禁止陷入隐形");
			const athAtk = { actor: ally1, item: sekhRanged, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: tokAthF, accuracy: 0, difficulty: 0, cover: 2, plugins: { invisibility: { data: 1 } } }] } } };
			await steps129.get("initAttackData")(athAtk, {});
			ok(athAtk.data.acc_diff.targets[0].cover === 0 && athAtk.data.acc_diff.targets[0].plugins.invisibility.data === -1, "SSC #25：雅典娜模拟场内敌方无视掩护与隐形");
			// 26. LB/OC 隐形场（自挂缓慢 + 爆发 2 自身/盟友隐形 + 晕眩自动终止）
			const cfAlly = mkActor129("cf_a", "隐形场友军", {});
			mkTok129("t_cfa", cfAlly, 10, 1, 1);
			await L.onCreateChatMessage(mkActionCard129(swMech, swMech.items[3], "LB/OC隐形场"), {}, "u1");
			ok(swMech.statuses.has("slow") && swMech.statuses.has("invisible") && cfAlly.statuses.has("invisible"), "SSC #26：LB/OC 隐形场同步自身缓慢与爆发 2 自身+盟友隐形");
			await L.setActorStatus(tokSw.uuid, "stunned", true);
			ok(L.getCombatState(swMech).cloakingFieldActive === false && !swMech.statuses.has("invisible") && !cfAlly.statuses.has("invisible"), "SSC #26：LB/OC 隐形场受晕眩自动终止并清除双方隐形");

			// === D. 核心 P1 — HORUS（13 项） ===
			// 27. 虫群之躯（3/6/9 动能不误合 3+9=12，静止递增，移动清零）
			const sbItem = mkItem129("sys_swb", "虫群之躯", "mech_system", { lid: "ms_swarm_body" });
			const sbMech = mkActor129("sb_m", "炎魔", { items: [sbItem] });
			const tokSb = mkTok129("t_sb", sbMech, 20, 0, 1);
			await L.onCreateChatMessage(mkActionCard129(sbMech, sbItem, "虫群之躯", "否则受到3动能伤害。最多9动能伤害。"), {}, "u1");
			const sbInfo1 = L.analyzeCard(mkActionCard129(sbMech, sbItem, "虫群之躯", "否则受到3动能伤害。最多9动能伤害。"));
			ok(sbInfo1.nonAttackDamage?.damage?.length === 1 && sbInfo1.nonAttackDamage.damage[0].val === "3", "HORUS #27：虫群之躯第 1 层精确输出 3 动能（不误合 3+9=12）");
			await L.setCombatState(sbMech, { swarmBodyStacks: 1, swarmBodyTurnKey: "active", movedThisTurn: false });
			ctx.game.combat = { id: "c129", started: true, round: 1, turn: 2, previous: { combatantId: "cb_sb" }, current: { combatantId: "cb_other" }, combatants: [{ id: "cb_sb", actor: sbMech, token: tokSb.document }, { id: "cb_other", actor: ally1, token: tokAlly1.document }] };
			await L.onUpdateCombatTurnEnd(ctx.game.combat, { turn: 2 }, {});
			ok(L.getCombatState(sbMech).swarmBodyStacks === 2, "HORUS #27：虫群之躯静止完整回合末叠层 1 → 2（6 动能）");

			// 28. 超挂钩（单盟友连结、共享热度与状况、借用较高系统值）
			const gobMech = mkActor129("gob_m", "哥布林", { sys: 4, sensor: 20, items: [mkItem129("sys_mh", "超挂钩", "mech_system", { lid: "ms_metahook" })] });
			mkTok129("t_gob", gobMech, 20, 2, 1);
			const mhAlly = mkActor129("mh_a", "低系统盟友", { sys: 0, heat: 0, maxHeat: 8 });
			const tokMhA = mkTok129("t_mha", mhAlly, 22, 2, 1);
			ctx.game.user.targets = new Set([tokMhA]);
			await L.onCreateChatMessage(mkActionCard129(gobMech, gobMech.items[1], "超挂钩"), {}, "u1");
			const sysCheckSt = { actor: mhAlly, data: { path: "system.sys", title: "系统检定", acc_diff: { base: { accuracy: 0, difficulty: 0 } } } };
			await steps129.get("initStatRollData")(sysCheckSt, {});
			ok(sysCheckSt.data.bonus === 4, "HORUS #28：超挂钩令连结盟友在系统检定中借用哥布林较高系统值（0 → 4）");
			await L.addHeatCompat(gobMech, 2, { external: true });
			ok(mhAlly.system.heat.value === 2, "HORUS #28：超挂钩任一方承受热度自动同步传递至另一方");
			await L.setActorStatus(gobMech.token.uuid, "impaired", true);
			ok(mhAlly.statuses.has("impaired"), "HORUS #28：超挂钩任一方获得状况自动同步施加至另一方");
			await L.executeTalentSheetAction(gobMech, "metahookClear");

			// 29. //蝎子 V70.1（未命中敌方科技攻击触发反制按钮）
			const scorpMech = mkActor129("scorp_m", "戈尔贡", { items: [mkItem129("sys_scorp", "//蝎子 V70.1", "mech_system", { lid: "ms___scorpion_v70.1" }), mkItem129("sys_mon", "监控模块", "mech_system", { lid: "ms_monitor_module" }), mkItem129("sys_scy", "斯库拉级NHP", "mech_system", { lid: "ms_scylla_class_nhp" }), sekhRanged] });
			const tokScorp = mkTok129("t_scorp", scorpMech, 25, 0, 1);
			const missTech = L.classifyTechAttackCard(mkAtkMsg129(enemy1, null, [{ uuid: tokScorp.uuid, hit: false, crit: false }], { isTech: true, invade: true, actionName: "入侵" }), { invade: true, targets: [{ uuid: tokScorp.uuid, hit: false, crit: false }] }, null, enemy1, null, 10);
			ok(missTech.techRiders.some(r => r.kind === "scorpionCounter"), "HORUS #29：//蝎子 V70.1 在敌方科技未命中时挂载反制按钮");

			// 30. 监控模块（1d3 充能绑定邻接盟友 + 敌攻弹反应半伤交火）
			const monAlly = mkActor129("mon_a", "受监控友军", {});
			const tokMonA = mkTok129("t_mona", monAlly, 25, 1, 1);
			rollQueue129.push(2);
			ctx.game.user.targets = new Set([tokMonA]);
			await L.onCreateChatMessage(mkActionCard129(scorpMech, scorpMech.items[2], "监控模块"), {}, "u1");
			ok(L.getCombatState(scorpMech).monitorCharges === 2 && Boolean(L.findMonitorReactorFor([{ uuid: tokMonA.uuid, hit: true }], enemy1)), "HORUS #30：监控模块掷 1d3 充能绑定邻接盟友并识别反应半伤交火");

			// 31. 斯库拉级 NHP（激活识别 3 格内受击 2/轮 反应半伤交火）
			await L.onCreateChatMessage(mkActionCard129(scorpMech, scorpMech.items[3], "释放斯库拉"), {}, "u1");
			ok(L.getCombatState(scorpMech).scyllaActive === true && Boolean(L.findScyllaReactorFor([{ uuid: tokMonA.uuid, hit: true }], enemy1)), "HORUS #31：斯库拉级 NHP 激活并识别 3 格内盟友受击 2/轮 半伤反击");

			// 32. 暴风无人机（tg_resistall + 邻接识别）
			mkTok129("t_resall", resAllDep, 28, 0, 1);
			const tdVic = mkActor129("td_v", "暴风邻接者", { type: "npc" });
			const tokTdV = mkTok129("t_tdv", tdVic, 28, 1, -1);
			ok(Boolean(L.findAdjacentTempestDrone(tdVic, tokTdV)), "HORUS #32：暴风无人机正确识别邻接角色触发机体豁免（4 能量 + 击退 3）");

			// 33. 刺客无人机（溅射 2 标持久 + 区域拒止毅力远程攻击按钮）
			const assItem = mkItem129("sys_ass", "刺客无人机", "mech_system", { lid: "ms_assassin_drone" });
			const assInfo = L.analyzeCard(mkActionCard129(gobMech, assItem, "区域拒止", "锁定溅射2区域。你可以用无人机对其进行远程攻击，造成3动能伤害。"));
			ok(assInfo.persistentAoE === true && assInfo.weaponRiders?.some(r => r.kind === "assassinDenialAttack"), "HORUS #33：刺客无人机溅射 2 标持久并挂载区域拒止毅力远程攻击按钮");

			// 34. 惩击「灼烧」（动态按大小 1+ 邻接角色 ×2 算热度，上限 6）
			const searHit = mkActor129("sear_t", "灼烧目标", { type: "npc", size: 1 });
			const tokSearT = mkTok129("t_seart", searHit, 32, 0, -1);
			mkTok129("t_searb1", mkActor129("sb1", "大块头1", { size: 1 }), 32, 1, 1);
			mkTok129("t_searb2", mkActor129("sb2", "大块头2", { size: 2 }), 33, 0, 1);
			const searCls = L.classifyTechAttackCard(mkAtkMsg129(limMech, smiteItem, [{ uuid: tokSearT.uuid, hit: true, crit: false }], { isTech: true, invade: true, actionName: "灼烧", effectText: "你受到1d6 AP能量伤害，每有一个大小1或以上邻接角色造成2热度，最多6热度。" }), { invade: true, targets: [{ uuid: tokSearT.uuid, hit: true, crit: false }] }, smiteItem, limMech, null, 12);
			ok(searCls.techRiders.some(r => r.kind === "extraDmg" && r.damage?.[0]?.type === "Heat" && r.damage[0].val === "4"), "HORUS #34：惩击「灼烧」动态计算 2 个大小 1+ 邻接角色 → 4 热度");

			// 35. 雷电发生器（区分常态 2 能量 vs 超温危域 4 AP 能量 + 回合初自动激活）
			const lgItem = mkItem129("sys_lg", "雷电发生器", "mech_system", { lid: "ms_lightning_generator" });
			const lgMech = mkActor129("lg_m", "蝎尾狮", { heat: 1, maxHeat: 6, items: [lgItem] });
			const lgNormal = L.analyzeCard(mkActionCard129(lgMech, lgItem, "雷电发生器", "受到1热度，造成2能量伤害。超温危域提升至4 AP能量伤害。"));
			ok(lgNormal.nonAttackDamage?.damage?.length === 1 && lgNormal.nonAttackDamage.damage[0].val === "2" && lgNormal.nonAttackDamage.ap === false, "HORUS #35：雷电发生器常态精确输出 2 能量非 AP（不合并 1热+2+4）");
			lgMech.system.heat.value = 4;
			const lgDz = L.analyzeCard(mkActionCard129(lgMech, lgItem, "雷电发生器", "受到1热度，造成2能量伤害。超温危域提升至4 AP能量伤害。"));
			ok(lgDz.nonAttackDamage?.damage?.[0]?.val === "4" && lgDz.nonAttackDamage.ap === true, "HORUS #35：雷电发生器超温危域自动升级为 4 能量 AP");
			chats129.length = 0;
			ctx.game.combat = { id: "c129", started: true, round: 1, turn: 3, previous: { combatantId: "cb0" }, current: { combatantId: "cb_lg" }, combatants: [{ id: "cb_lg", actor: lgMech, token: null }] };
			await L.onUpdateCombatTurnEnd(ctx.game.combat, { turn: 3 }, {});
			ok(lgMech.system.heat.value === 5 && chats129.some(m => m.content.includes("雷电发生器") && m.content.includes("4 AP")), "HORUS #35：雷电发生器超温危域回合初自动激活（+1 自热 + 4 AP 能量卡）");

			// 36. 积极系统同步（普罗米修斯之链 >3 格回合末 +2 热 + 逐出教门邻接友方各 +3 热）
			const minoMech = mkActor129("mino_m", "牛头怪", { items: [mkItem129("sys_assync", "积极系统同步", "mech_system", { lid: "ms_aggressive_system_sync", type: "Tech" })] });
			mkTok129("t_mino", minoMech, 40, 0, 1);
			const chainFoe = mkActor129("ch_f", "被链敌机", { type: "npc", heat: 0, maxHeat: 10 });
			const tokChF = mkTok129("t_chf", chainFoe, 45, 0, -1);
			await L.onCreateChatMessage(mkAtkMsg129(minoMech, minoMech.items[1], [{ uuid: tokChF.uuid, hit: true, crit: false }], { isTech: true, invade: false, actionName: "普罗米修斯之链" }), {}, "u1");
			ctx.game.combat = { id: "c129", started: true, round: 1, turn: 4, previous: { combatantId: "cb_chf" }, current: { combatantId: "cb_mino" }, combatants: [{ id: "cb_chf", actor: chainFoe, token: tokChF.document }, { id: "cb_mino", actor: minoMech, token: minoMech.token }] };
			await L.onUpdateCombatTurnEnd(ctx.game.combat, { turn: 4 }, {});
			ok(chainFoe.system.heat.value === 2, "HORUS #36：普罗米修斯之链在目标回合末距施放者 >3 格自动施加 2 热度");

			// 37. 猎手锁定（场景单目标 + 1/轮 +3 额外伤害）& 38. 荷鲁斯之眼（无视隐形 + 透视情报）& 39. 西西弗斯级 NHP（概率吞食替换 d20 + 过期清理）
			const pegMech = mkActor129("peg_m", "天马", {
				sensor: 15,
				items: [
					mkItem129("sys_hlock", "猎手锁定", "mech_system", { lid: "ms_hunter_lock" }),
					mkItem129("sys_eoh", "荷鲁斯之眼", "mech_system", { lid: "ms_eye_of_horus" }),
					mkItem129("sys_sisy", "西西弗斯级NHP", "mech_system", { lid: "ms_sisyphus_class_nhp" }),
					sekhRanged,
				],
			});
			mkTok129("t_peg", pegMech, 40, 5, 1);
			ctx.game.user.targets = new Set([tokChF]);
			await L.onCreateChatMessage(mkActionCard129(pegMech, pegMech.items[1], "猎手锁定"), {}, "u1");
			const hlDmgSt = { actor: pegMech, item: sekhRanged, data: { attack_type: "Ranged", hit_results: [{ target: tokChF, hit: true, crit: false }], damage: [{ type: "Kinetic", val: "1d6" }], bonus_damage: [] } };
			await steps129.get("rollReliable")(hlDmgSt, {});
			ok(hlDmgSt.data.bonus_damage.some(b => b.val === "3") && L.getCombatState(pegMech).usedHunterLockRound === true, "HORUS #37：猎手锁定 1/轮首次近远程命中自动注入 +3 额外伤害");
			await L.onCreateChatMessage(mkActionCard129(pegMech, pegMech.items[2], "荷鲁斯之眼"), {}, "u1");
			const eohAtk = { actor: pegMech, item: sekhRanged, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: tokChF, accuracy: 0, difficulty: 0, cover: 0, plugins: { invisibility: { data: 1 } } }] } } };
			await steps129.get("initAttackData")(eohAtk, {});
			ok(eohAtk.data.acc_diff.targets[0].plugins.invisibility.data === -1, "HORUS #38：荷鲁斯之眼感应内强制无视隐形");
			rollQueue129.push(19, 4);
			await L.onCreateChatMessage(mkActionCard129(pegMech, pegMech.items[3], "扭曲概率"), {}, "u1");
			ok(L.getCombatState(pegMech).sisyphusRolls?.[0] === 19 && L.getCombatState(pegMech).sisyphusTurnsLeft === 2, "HORUS #39：西西弗斯「扭曲概率」预存 [19, 4] 并设置 2 回合衰减");
			ctx.game.user.targets = new Set();
			await L.executeTalentSheetAction(pegMech, "sisyphusUse:0");
			const sisyChk = { actor: pegMech, data: { path: "system.hull", roll_str: "1d20+2" } };
			await steps129.get("rollCheck")(sisyChk, {});
			ok(sisyChk.data.roll_str === "19+2" && L.getCombatState(pegMech).sisyphusPendingSub === null, "HORUS #39：西西弗斯「概率吞食」替换下次检定 d20 为 19 并消耗");

			// === E. 核心 P1 — HA（15 项） ===
			// 40. 攻城稳定器（自挂保护固定 + 远程 +5 射程 + 禁近战与 5 格内远程）
			const barbMech = mkActor129("barb_m", "巴巴罗萨", { items: [mkItem129("sys_ss", "攻城稳定器", "mech_system", { lid: "ms_siege_stabilizers" }), sekhRanged, sekhMelee] });
			mkTok129("t_barb", barbMech, 50, 0, 1);
			await L.onCreateChatMessage(mkActionCard129(barbMech, barbMech.items[1], "攻城稳定器"), {}, "u1");
			ok(barbMech.statuses.has("immobilized") && L.attackReach({ state: { actor: barbMech, item: sekhRanged } }).reach === 15, "HA #40：攻城稳定器伸出自挂固定且远程射程 +5（10 → 15）");
			ctx.game.user.isGM = false;
			ok(await steps129.get("initAttackData")({ actor: barbMech, item: sekhMelee, data: { attack_type: "Melee", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [] } } }, {}) === false, "HA #40：攻城稳定器伸出期间拦截近战攻击");
			const nearFoe = mkActor129("near_f", "近距敌机", { type: "npc" });
			const tokNear = mkTok129("t_near", nearFoe, 53, 0, -1);
			ok(await steps129.get("initAttackData")({ actor: barbMech, item: sekhRanged, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: tokNear, accuracy: 0, difficulty: 0 }] } } }, {}) === false, "HA #40：攻城稳定器伸出期间拦截射程 5 内远程攻击");
			ctx.game.user.isGM = true;

			// 41. 爆炸性通风 & 42. 浩劫炸药（已在底座#2 验证） & 43. 自动冷却器 & 44. 阿格尼级 NHP
			const gengMech = mkActor129("geng_m", "成吉思汗", {
				heat: 5, maxHeat: 10,
				items: [
					mkItem129("sys_ev", "爆炸性通风", "mech_system", { lid: "ms_explosive_vents" }),
					mkItem129("sys_acool", "自动冷却器", "mech_system", { lid: "ms_auto_cooler" }),
					mkItem129("sys_agni", "阿格尼级NHP", "mech_system", { lid: "ms_agni_class_nhp" }),
				],
			});
			await L.onCreateChatMessage(mkActionCard129(gengMech, gengMech.items[2], "自动冷却器"), {}, "u1");
			chats129.length = 0;
			ctx.game.combat = { id: "c129", started: true, round: 2, turn: 0, previous: { combatantId: "cb0" }, current: { combatantId: "cb_geng" }, combatants: [{ id: "cb_geng", actor: gengMech, token: null }] };
			await L.onUpdateCombatTurnEnd(ctx.game.combat, { round: 2, turn: 0 }, {});
			ok(gengMech.system.heat.value === 0 && chats129.some(m => m.content.includes("自动冷却器")) && chats129.some(m => m.content.includes("爆炸性通风")), "HA #41 & #43：自动冷却器回合初全清热度并自动联动触发爆炸性通风（1/轮）");
			gengMech.system.heat.value = 6;
			await L.onCreateChatMessage(mkActionCard129(gengMech, gengMech.items[3], "阿格尼协定"), {}, "u1");
			chats129.length = 0;
			ctx.game.combat = { id: "c129", started: true, round: 2, turn: 1, previous: { combatantId: "cb_geng" }, current: { combatantId: "cb_other" }, combatants: [{ id: "cb_geng", actor: gengMech, token: null }, { id: "cb_other", actor: ally1, token: tokAlly1.document }] };
			await L.onUpdateCombatTurnEnd(ctx.game.combat, { turn: 1 }, {});
			ok(gengMech.system.heat.value === 0 && chats129.some(m => m.content.includes("阿格尼级 NHP") && m.content.includes("2 燃烧")), "HA #44：阿格尼协定回合末自动全清热度并释放爆发 2 排气波");

			// 45. 静滞插销 & 46. 静滞发生器
			const napMech = mkActor129("nap_m", "拿破仑", { grit: 3, items: [mkItem129("sys_sbolt", "静滞插销", "mech_system", { lid: "ms_stasis_bolt" }), mkItem129("sys_sgen", "静滞发生器", "mech_system", { lid: "ms_stasis_generator" })] });
			const tokNap = mkTok129("t_nap", napMech, 60, 0, 1);
			await L.onCreateChatMessage(mkActionCard129(napMech, napMech.items[1], "静滞插销充能"), {}, "u1");
			const sbHitMsg = mkAtkMsg129(enemy1, sekhRanged, [{ uuid: tokNap.uuid, hit: true, crit: false, total: 14 }]);
			rollQueue129.push(18);
			await L.executeCardRider(sbHitMsg, { actor: enemy1, item: sekhRanged, attack: sbHitMsg.flags.lancer.attackData }, "stasisBoltDeflect");
			ok(sbHitMsg.flags.lancer.attackData.targets[0].hit === false && L.getCombatState(napMech).stasisBoltCharged === false, "HA #45：静滞插销「封锁点」对抗胜出翻转远程攻击为未命中并耗尽充能");
			ctx.game.user.targets = new Set([tokNap]);
			await L.executeCardRider(null, { actor: napMech }, "stasisWillingAlly");
			ok(napMech.statuses.has("stunned") && L.getCombatState(napMech).stasisImmune === true && L.previewDamageCalc(napMech, [{ type: "Kinetic", amount: 10 }], {}).hpLoss === 0 && L.isStatusImmune(napMech, "impaired") === true, "HA #46：静滞发生器赋予晕眩与全伤害/全状态免疫");

			// 47. 飞地模式支援护盾 & 48. 硬光防御系统 & 49. 诺亚级 NHP
			const salMech = mkActor129("sal_m", "萨拉丁", {
				heat: 0, maxHeat: 10,
				items: [
					mkItem129("sys_enc", "飞地模式支援护盾", "mech_system", { lid: "ms_enclave_pattern_support_shield" }),
					mkItem129("sys_hlf", "硬光防御系统", "mech_system", { lid: "ms_hardlight_defense_system" }),
					mkItem129("sys_noah", "诺亚级NHP", "mech_system", { lid: "ms_noah_class_nhp" }),
				],
			});
			const tokSal = mkTok129("t_sal", salMech, 70, 0, 1);
			const salAlly = mkActor129("sal_a", "萨拉丁友军", { armor: 0 });
			const tokSalA = mkTok129("t_sala", salAlly, 71, 0, 1);
			const outFoe = mkActor129("out_f", "穹顶外敌机", { type: "npc" });
			const tokOutF = mkTok129("t_outf", outFoe, 76, 0, -1);
			await L.onCreateChatMessage(mkActionCard129(salMech, salMech.items[1], "飞地模式支援护盾"), {}, "u1");
			ok(salMech.statuses.has("immobilized") && L.isAttackFromOutsideEnclaveDome(tokOutF, tokSalA) === true, "HA #47：飞地模式支援护盾展开自挂固定并识别穹顶外攻击");
			const encHitMsg = mkAtkMsg129(outFoe, sekhRanged, [{ uuid: tokSalA.uuid, hit: true, crit: false }]);
			await L.executeCardRider(encHitMsg, { actor: outFoe, item: sekhRanged, attack: encHitMsg.flags.lancer.attackData }, "enclaveIntervene");
			ok(salMech.system.heat.value === 2 && L.getCombatState(salAlly).enclaveSingleResist === true && L.previewDamageCalc(salAlly, [{ type: "Kinetic", amount: 8 }], {}).hpLoss === 4, "HA #47：飞地瞬场干预反应 +2 自热并赋予目标单次全伤抗性（8 → 4）");
			await L.onCreateChatMessage(mkActionCard129(salMech, salMech.items[2], "硬光防御系统"), {}, "u1");
			ok(L.getCombatState(salMech).hardlightActive === true, "HA #48：硬光防御系统展开记录持续固定");
			await L.onCreateChatMessage(mkActionCard129(salMech, salMech.items[2], "关闭硬光防御系统"), {}, "u1");
			ok(L.getCombatState(salMech).hardlightActive === false, "HA #48：硬光防御系统关闭协议清除激活态");
			await L.setCombatState(salMech, { reactionsUsedTurn: 0 });
			salMech.system.action_tracker.reaction = true;
			await L.onCreateChatMessage(mkActionCard129(salMech, salMech.items[3], "洪水方舟"), {}, "u1");
			ok(salMech.statuses.has("slow") && L.getCombatState(salMech).noahDiluvianTurnsLeft === 2, "HA #49：诺亚级 NHP 洪水方舟自挂受保护缓慢");
			const noahHitMsg = mkAtkMsg129(outFoe, sekhRanged, [{ uuid: tokSalA.uuid, hit: true, crit: false }]);
			salMech.system.heat.value = 0;
			rollQueue129.push(5);
			await L.executeCardRider(noahHitMsg, { actor: outFoe, item: sekhRanged, attack: noahHitMsg.flags.lancer.attackData }, "noahDeflect");
			ok(salMech.system.heat.value === 2 && noahHitMsg.flags.lancer.attackData.targets[0].hit === false, "HA #49：洪水方舟反应掷出 4+（+1/+1 共 2 自热）强制远程攻击失手");
			ok(Boolean(L.findNoahReactor(noahHitMsg.flags.lancer.attackData.targets, outFoe, "retaliate")), "HA #49：洪水方舟识别远程未命中挂载 4 动能反伤按钮");

			// 50. 反应炉稳定器（过热卡注入重掷按钮且传 reroll_data 不双扣压力）
			const sherMech = mkActor129("sher_m", "谢尔曼", { items: [mkItem129("sys_rstab", "反应炉稳定器", "mech_system", { lid: "ms_reactor_stabilizer" })] });
			const ohCard = await ctx.ChatMessage.create({
				content: "<div class='card'><div class='lancer-header'>OVERHEAT</div></div>",
				flags: { "lancer-cn": { tableStatuses: { actorUuid: sherMech.uuid, statuses: [], kind: "overheat", reactorStab: { actorUuid: sherMech.uuid, remStress: 3 } } } },
			});
			let clickedRsHandler = null;
			const fakeOhContent = {
				insertAdjacentHTML: (_p, html) => { fakeOhRoot._html = html; },
				querySelector: sel => (sel === ".lancer-cn-status-row" && fakeOhRoot._html ? { addEventListener: (_e, fn) => { clickedRsHandler = fn; }, remove: () => {} } : null),
			};
			const fakeOhRoot = {
				querySelector: sel => (sel === ".lancer-cn-status-row" ? null : fakeOhContent),
			};
			L.onRenderChatMessage(ohCard, fakeOhRoot);
			ok(String(fakeOhRoot._html ?? "").includes("反应炉稳定器"), "HA #50：反应炉稳定器在过热表卡注入重掷过热检定按钮");
			flowCalls129.length = 0;
			if (clickedRsHandler) await clickedRsHandler({ target: { closest: () => ({ dataset: { lancerCnReactorStab: "1" } }) } });
			ok(flowCalls129.some(c => c.flow === "OverheatFlow" && c.reroll_data?.stress === 3) && ohCard.getFlag("lancer-cn", "reactorStabUsed") === true, "HA #50：点击反应炉稳定器按钮以 reroll_data 重掷过热检定防双扣压力");

			// 51. 外置电池 & 52. 深井实验性冷源 & 53. 路西法级 NHP & 54. 等离子护手
			const extBat = mkItem129("sys_ebat", "外置电池", "mech_system", { lid: "ms_external_batteries" });
			const tokuMelee = mkItem129("w_tokum", "热能长矛", "mech_weapon", { profiles: [{ type: "Melee", range: [{ type: "Threat", val: 1 }], damage: [{ type: "Kinetic", val: "1d6" }] }] });
			const energyGun = mkItem129("w_egun", "激光步枪", "mech_weapon", { profiles: [{ type: "Rifle", range: [{ type: "Range", val: 10 }], damage: [{ type: "Energy", val: "1d6" }] }] });
			const tokuMech = mkActor129("toku_m", "德川", {
				frameLid: "mf_tokugawa", hp: 12, maxHp: 12, armor: 2, heat: 5, maxHeat: 8,
				items: [
					extBat,
					mkItem129("sys_dw", "深井实验性冷源", "mech_system", { lid: "ms_deep_well_heat_sink" }),
					mkItem129("sys_luc", "路西法级NHP", "mech_system", { lid: "ms_lucifer_class_nhp" }),
					mkItem129("sys_pg", "等离子护手", "mech_system", { lid: "ms_plasma_gauntlet", tags: [{ lid: "tg_danger_zone" }] }),
					tokuMelee,
					energyGun,
				],
			});
			await tokuMech.toggleStatusEffect("exposed", { active: true });
			ok(L.overwatchThreatVal(tokuMelee, tokuMech) === 3, "HA #51：外置电池对德川暴露动态转能量近战武器补齐 +1 威胁（1+1+1=3）");
			await tokuMech.toggleStatusEffect("exposed", { active: false });
			rollQueue129.push(4);
			await L.onCreateChatMessage({ id: "m_ebat_s", content: "STRUCT", flags: { "lancer-cn": { tableStatuses: { actorUuid: tokuMech.uuid, statuses: [], kind: "structure" } } }, getFlag(ns, k) { return this.flags?.[ns]?.[k]; }, async setFlag() {} }, {}, "u1");
			ok(extBat.system.destroyed === true && tokuMech.system.hp.value === 8, "HA #51：外置电池承受结构伤害自动标为损毁并造成不可减免 1d6 AP 超因果爆炸伤（无视 2 护甲，12 → 8）");
			ctx.game.combat = { id: "c129", started: true, round: 3, turn: 0, previous: { combatantId: "cb0" }, current: { combatantId: "cb_toku" }, combatants: [{ id: "cb_toku", actor: tokuMech, token: null }] };
			await L.onUpdateCombatTurnEnd(ctx.game.combat, { round: 3, turn: 0 }, {});
			ok(L.getCombatState(tokuMech).deepWellHeatResist === true && tokuMech.statuses.has("resistance_heat"), "HA #52：深井实验性冷源在超温危域回合初自动赋予本回合热度抗性");
			await steps129.get("applySelfHeat")({ actor: tokuMech, item: tokuMech.items[3], data: { self_heat: 4, title: "路西法协定" } }, {});
			ok(tokuMech.system.heat.value === 7 && L.getCombatState(tokuMech).luciferBonusHeat === 7, "HA #52 & #53：路西法自热吃深井冷源减半（5+2=7）并快照当前总热度 7");
			const lucDmgSt = { actor: tokuMech, item: energyGun, data: { attack_type: "Ranged", damage: [{ type: "Energy", val: "1d6" }], bonus_damage: [] } };
			await steps129.get("rollReliable")(lucDmgSt, {});
			ok(lucDmgSt.data.bonus_damage.some(b => b.val === "7") && L.getCombatState(tokuMech).luciferBonusHeat === 0, "HA #53：路西法自动将快照热度 +7 注入本回合下次能量武器攻击并消耗");
			await L.onCreateChatMessage(mkActionCard129(tokuMech, tokuMech.items[4], "等离子护手"), {}, "u1");
			ok(tokuMech.statuses.has("stunned") && L.getCombatState(tokuMech).plasmaGauntletStunned === true, "HA #54：等离子护手自挂晕眩直至下回合开始");
			tokuMech.system.heat.value = 0;
			await L.setCombatState(tokuMech, { deepWellHeatResist: false });
			await tokuMech.toggleStatusEffect("resistance_heat", { active: false });
			rollQueue129.push(14);
			await L.rollNonAttackDamage(null, { actor: tokuMech, item: tokuMech.items[4], title: "等离子护手", nonAttackDamage: { damage: [{ type: "Energy", val: "4d6" }], ap: true } });
			ok(tokuMech.system.heat.value === 7, "HA #54：等离子护手掷出减免前伤害 14 自动承受一半反冲自热（7）");

			// 恢复全局测试上下文
			ctx.game.combat = prevCombat129;
			ctx.canvas = prevCanvas129;
			ctx.game.users = prevUsers129;
			ctx.ChatMessage = prevChat129;
			ctx.game.messages = prevMsgs129;
			ctx.fromUuidSync = prevFromUuid129;
			ctx.game.lancer.flows = prevFlows129;
			ctx.game.lancer.flowSteps = prevFlowSteps129;
			ctx.Roll = prevRoll129;
			ctx.game.user.targets = prevTargets129;
			ctx.game.user.isGM = prevIsGM129;
		}

		// ---- v1.30.0 底座强化 + 核心规则书 P2(26)/P3(22) + 官方补充书 P1(17)/P2-P3(17) 全部 82 项系统回归测试
		{
			const prevCombat130 = ctx.game.combat;
			const prevCanvas130 = ctx.canvas;
			const prevUsers130 = ctx.game.users;
			const prevChat130 = ctx.ChatMessage;
			const prevMsgs130 = ctx.game.messages;
			const prevFromUuid130 = ctx.fromUuidSync;
			const prevFlows130 = ctx.game.lancer.flows;
			const prevFlowSteps130 = ctx.game.lancer.flowSteps;
			const prevRoll130 = ctx.Roll;
			const prevTargets130 = ctx.game.user.targets;
			const prevIsGM130 = ctx.game.user.isGM;

			const chats130 = [];
			const actorMap130 = new Map();
			const tokenMap130 = new Map();
			const itemMap130 = new Map();
			const rollQueue130 = [];
			const tokens130 = [];
			const templates130 = [];
			const regions130 = [];

			ctx.Roll = class TestRoll130 {
				constructor(formula) {
					this.formula = String(formula);
					this.total = 0;
					this.terms = [];
					this.dice = [];
				}
				async evaluate() {
					const q = rollQueue130.length ? rollQueue130.shift() : null;
					if (typeof q === "number") {
						this.total = q;
					} else {
						let sum = 0;
						for (const m of this.formula.matchAll(/([+-]?)\s*(?:(\d*)d(\d+)(?:k[hl]?\d+)?|(\d+))/gi)) {
							const sign = m[1] === "-" ? -1 : 1;
							if (m[3]) sum += sign * (Number(m[2] || 1) * Math.min(Number(m[3]), 4));
							else if (m[4]) sum += sign * Number(m[4]);
						}
						this.total = sum;
					}
					this.terms = [{ faces: 20, results: [{ result: this.total, active: true }] }];
					this.dice = this.terms;
					return this;
				}
				async getTooltip() { return ""; }
				async toMessage(data) { return ctx.ChatMessage.create(data ?? {}); }
			};

			ctx.ChatMessage = {
				getSpeaker: ({ actor } = {}) => ({ actor: actor?.id ?? "" }),
				create: async data => {
					const m = {
						id: `m130_${chats130.length + 1}`,
						content: data?.content ?? "",
						flags: JSON.parse(JSON.stringify(data?.flags ?? {})),
						isAuthor: true,
						getFlag(ns, key) { return this.flags?.[ns]?.[key]; },
						async setFlag(ns, key, val) { this.flags[ns] = this.flags[ns] ?? {}; this.flags[ns][key] = val; },
					};
					chats130.push(m);
					return m;
				},
			};
			ctx.game.messages = { contents: chats130, get: id => chats130.find(m => m.id === id), [Symbol.iterator]: () => chats130[Symbol.iterator]() };
			ctx.game.users = { activeGM: { id: "u1", isSelf: true }, contents: [{ id: "u1", isGM: true, active: true }] };
			ctx.game.user.isGM = true;
			ctx.game.user.id = "u1";
			ctx.game.user.targets = new Set();

			const mkItem130 = (id, name, type, sys = {}) => {
				const it = {
					id, uuid: `Item.${id}`, name, type, isOwner: true,
					system: { destroyed: false, loaded: true, cascading: false, ...sys },
					getTags: () => sys.tags ?? sys.profiles?.[0]?.tags ?? [],
					currentProfile: () => sys.profiles?.[0] ?? null,
					async update(patch) {
						for (const [k, v] of Object.entries(patch)) {
							const segs = k.split(".");
							let cur = it;
							for (let i = 0; i < segs.length - 1; i++) { cur[segs[i]] = cur[segs[i]] ?? {}; cur = cur[segs[i]]; }
							cur[segs[segs.length - 1]] = v;
						}
					},
				};
				itemMap130.set(it.uuid, it);
				return it;
			};

			const mkActor130 = (id, name, {
				type = "mech", frameLid = "mf_standard_pattern_i_everest", items = [], talents = [],
				hp = 12, maxHp = 12, heat = 0, maxHeat = 8, burn = 0, armor = 1, size = 1,
				evasion = 10, edef = 10, grit = 2, speed = 4, save = 12, sensor = 10,
				hull = 1, agi = 1, sys = 1, eng = 1, structure = 4, maxStructure = 4, stress = 4, repairs = 4,
				ownerUuid = null, lid = "", tags = [],
			} = {}) => {
				const pilot = type === "mech" ? {
					id: `p_${id}`, uuid: `Actor.p_${id}`, name: `${name}驾驶员`, type: "pilot", isOwner: true,
					system: { grit },
					itemTypes: { talent: talents.map(([tl, rk]) => ({ type: "talent", system: { lid: tl, curr_rank: rk, counters: [] } })) },
					items: talents.map(([tl, rk]) => ({ type: "talent", system: { lid: tl, curr_rank: rk, counters: [] } })),
				} : null;
				const flags = {};
				const statuses = new Set();
				const effects = [];
				const actor = {
					id, uuid: `Actor.${id}`, name, type, isOwner: true,
					statuses, flags, effects,
					items: [
						...(type === "mech" ? [{ type: "frame", system: { lid: frameLid } }] : []),
						...items,
					],
					getTags: () => tags,
					is_mech: () => type === "mech",
					is_npc: () => type === "npc",
					is_deployable: () => type === "deployable",
					system: {
						lid, tags,
						hp: { value: hp, max: maxHp },
						heat: { value: heat, max: maxHeat },
						overshield: { value: 0 },
						burn, armor, size, evasion, edef, speed, save, grit, sensor_range: sensor,
						hull, agi, sys, eng,
						repairs: { value: repairs, max: Math.max(repairs, 4) },
						structure: { value: structure, max: maxStructure },
						stress: { value: stress, max: stress },
						resistances: {},
						statuses: {},
						action_tracker: { reaction: true },
						pilot: pilot ? { value: pilot } : undefined,
						...(ownerUuid ? { owner: ownerUuid, deployer: ownerUuid } : {}),
					},
					getFlag(ns, k) { return flags?.[ns]?.[k]; },
					async setFlag(ns, k, v) { flags[ns] = flags[ns] ?? {}; flags[ns][k] = v; },
					async unsetFlag(ns, k) { if (flags?.[ns]) delete flags[ns][k]; },
					async toggleStatusEffect(st, { active } = {}) {
						const want = active === undefined ? !statuses.has(st) : Boolean(active);
						if (want) statuses.add(st); else statuses.delete(st);
						actor.system.statuses[st] = want;
					},
					async createEmbeddedDocuments(docType, list) {
						if (docType === "ActiveEffect") {
							const created = list.map((e, idx) => ({
								...e,
								id: `ae_${id}_${effects.length + idx + 1}`,
								getFlag(ns, k) { return this.flags?.[ns]?.[k]; },
							}));
							effects.push(...created);
							return created;
						}
						return [];
					},
					async deleteEmbeddedDocuments(docType, ids) {
						if (docType === "ActiveEffect") {
							for (const did of ids) {
								const ix = effects.findIndex(e => e.id === did);
								if (ix >= 0) effects.splice(ix, 1);
							}
						}
					},
					async update(patch) {
						for (const [k, v] of Object.entries(patch)) {
							const segs = k.split(".");
							let cur = actor;
							for (let i = 0; i < segs.length - 1; i++) { cur[segs[i]] = cur[segs[i]] ?? {}; cur = cur[segs[i]]; }
							cur[segs[segs.length - 1]] = v;
						}
					},
				};
				for (const it of actor.items) { it.actor = actor; it.parent = actor; }
				actorMap130.set(actor.uuid, actor);
				return actor;
			};

			const scene130 = {
				id: "s130",
				grid: { size: 100, distance: 1 },
				dimensions: { size: 100 },
				tokens: [],
				templates: templates130,
				regions: regions130,
				async createEmbeddedDocuments(docType, list) {
					if (docType === "Region") {
						const created = list.map((r, i) => ({
							...r, id: `reg130_${regions130.length + i + 1}`,
							flags: JSON.parse(JSON.stringify(r.flags ?? {})),
							getFlag(ns, k) { return this.flags?.[ns]?.[k]; },
							async setFlag(ns, k, v) { this.flags[ns] = this.flags[ns] ?? {}; this.flags[ns][k] = v; },
						}));
						regions130.push(...created);
						return created;
					}
					if (docType === "Token") {
						const created = [];
						for (const spec of list) {
							const tid = `sp130_${tokens130.length + 1}`;
							const subActor = mkActor130(`a_${tid}`, spec.name ?? "构造体", {
								type: "deployable",
								hp: spec.delta?.system?.hp?.value ?? 10,
								maxHp: spec.delta?.system?.hp?.max ?? 10,
								heat: spec.delta?.system?.heat?.value ?? 0,
								maxHeat: spec.delta?.system?.heat?.max ?? 5,
								evasion: spec.delta?.system?.evasion ?? 5,
								edef: spec.delta?.system?.edef ?? 5,
								size: spec.width ?? 1,
							});
							const tok = mkTok130(tid, subActor, (spec.x || 0) / 100, (spec.y || 0) / 100, spec.disposition ?? 1, spec.width ?? 1, spec.flags ?? {});
							created.push(tok.document);
						}
						return created;
					}
					return [];
				},
				async deleteEmbeddedDocuments(docType, ids) {
					if (docType === "Region") {
						for (const id of ids) {
							const ix = regions130.findIndex(r => r.id === id);
							if (ix >= 0) regions130.splice(ix, 1);
						}
					} else if (docType === "Token") {
						for (const id of ids) {
							const ix = tokens130.findIndex(t => t.id === id);
							if (ix >= 0) tokens130.splice(ix, 1);
							const ix2 = scene130.tokens.findIndex(t => t.id === id);
							if (ix2 >= 0) scene130.tokens.splice(ix2, 1);
						}
					} else if (docType === "MeasuredTemplate") {
						for (const id of ids) {
							const ix = templates130.findIndex(t => t.id === id);
							if (ix >= 0) templates130.splice(ix, 1);
						}
					}
				},
			};

			const mkTok130 = (id, actor, gx, gy, disp = 1, sz = 1, initFlags = {}) => {
				const doc = {
					id, uuid: `Scene.s130.Token.${id}`, name: actor.name, actor, actorId: actor.id, parent: scene130,
					x: gx * 100, y: gy * 100, width: sz, height: sz, elevation: 0, disposition: disp, hidden: false,
					flags: JSON.parse(JSON.stringify(initFlags)),
					getFlag(ns, k) { return this.flags?.[ns]?.[k]; },
					async setFlag(ns, k, v) { this.flags[ns] = this.flags[ns] ?? {}; this.flags[ns][k] = v; },
					async update(patch) { Object.assign(this, patch); },
				};
				const tok = {
					id, uuid: doc.uuid, name: actor.name, actor, document: doc,
					get x() { return doc.x; },
					get y() { return doc.y; },
					get center() { return { x: doc.x + (doc.width * 100) / 2, y: doc.y + (doc.height * 100) / 2 }; },
					setTarget() {},
				};
				doc.object = tok;
				actor.token = doc;
				tokens130.push(tok);
				scene130.tokens.push(doc);
				tokenMap130.set(doc.uuid, doc);
				return tok;
			};

			ctx.canvas = {
				scene: scene130,
				grid: {
					size: 100, distance: 1, isGridless: false,
					getOffset: ({ x, y }) => ({ i: Math.round(x / 100), j: Math.round(y / 100) }),
					getCenterPoint: ({ i, j }) => ({ x: i * 100 + 50, y: j * 100 + 50 }),
					measurePath: pts => ({ spaces: Math.max(Math.abs(Math.round((pts[1].x - pts[0].x) / 100)), Math.abs(Math.round((pts[1].y - pts[0].y) / 100))) }),
				},
				tokens: { placeables: tokens130, controlled: [], get: id => tokens130.find(t => t.id === id) ?? null },
			};
			ctx.fromUuidSync = u => tokenMap130.get(u) ?? actorMap130.get(u) ?? itemMap130.get(u) ?? null;

			const steps130 = new Map([
				["consumeCorePower", async () => true],
				["checkItemLimited", async () => true],
				["setAttackTags", async () => true],
				["applySelfHeat", async state => {
					const v = Number(state?.data?.self_heat) || 0;
					if (v > 0 && state?.actor?.system?.heat) state.actor.system.heat.value += v;
					return true;
				}],
				["updateOverchargeActor", async () => true],
				["initActivationData", async () => true],
				["initSystemUseData", async () => true],
				["applyRecharge", async () => true],
				["printSystemCard", async () => true],
				["printGenericCard", async () => true],
				["printGenericHTML", async () => true],
				["initAttackData", async () => true],
				["rollAttacks", async () => true],
				["setDamageTags", async () => true],
				["showDamageHUD", async () => true],
				["rollReliable", async () => true],
				["rollNormalDamage", async () => true],
				["rollCritDamage", async () => true],
				["printDamageCard", async () => true],
				["preStructureRollChecks", async () => true],
				["rollStructureTable", async () => true],
				["secondaryStructureRoll", async state => {
					const r = await new ctx.Roll("1d6").evaluate();
					const tot = Number(r.total) || 1;
					state.data = {
						...(state.data ?? {}),
						title: tot <= 3 ? "Weapon Destruction" : "System Destruction",
						desc: tot <= 3 ? "A weapon is destroyed." : "A system is destroyed.",
						result: { roll: r, total: String(tot) },
					};
					return true;
				}],
				["noStructureRemaining", async () => true],
				["checkStructureMultipleOnes", async () => true],
				["structureInsertDismembermentButton", async () => true],
				["structureInsertSecondaryRollButton", async () => true],
				["rollOverheatTable", async () => true],
				["printStructureCard", async () => true],
				["structureInsertCascadeRollButton", async () => true],
				["initCascadeData", async () => true],
				["cascadeRoll", async () => true],
				["cascadeUpdateItems", async () => true],
				["rollBurnCheck", async () => true],
				["checkBurnResult", async () => true],
				["preOverheatRollChecks", async () => true],
				["printOverheatCard", async () => true],
				["initStatRollData", async () => true],
				["rollCheck", async () => true],
				["printStatRollCard", async () => true],
			]);
			ctx.game.lancer.flowSteps = steps130;
			ctx.game.lancer.flows = new Map([
				["StatRollFlow", class TestStat130 {
					constructor(uuid, data) { this.actor = ctx.fromUuidSync(uuid); this.state = { actor: this.actor, data: { ...data, acc_diff: { base: { accuracy: 0, difficulty: 0 } } } }; }
					async begin(d) {
						if (d) Object.assign(this.state.data, d);
						await steps130.get("initStatRollData")(this.state, {});
						const r = await new ctx.Roll("1d20").evaluate();
						this.state.data.result = { roll: r };
						return true;
					}
				}],
				["DamageRollFlow", class TestDmg130 {
					constructor(uuid, data) { this.actor = ctx.fromUuidSync(uuid); this.state = { actor: this.actor, data: { ...data } }; }
					async begin() { return true; }
				}],
			]);
			L.patchLancerFlows();

			// 为测试环境提供真实挂接了 patchTrueblackDamageCalc 的 damageCalc 原型方法（接收 Lancer 原生对象签名 { Kinetic, Energy, ... }）
			const FakeActorCls130 = class {
				async damageCalc(dmgObj, opts = {}) {
					const entries = Array.isArray(dmgObj)
						? dmgObj
						: Object.entries(dmgObj ?? {}).map(([type, amount]) => ({ type, amount }));
					const pv = L.previewDamageCalc(this, entries, opts);
					if (!pv) return;
					this.system.overshield.value = Math.max(0, (Number(this.system.overshield.value) || 0) - (Number(pv.overshieldUsed) || 0));
					this.system.hp.value = Math.max(0, (Number(this.system.hp.value) || 0) - (Number(pv.hpLoss) || 0));
					if (pv.heatGain > 0) this.system.heat.value = (Number(this.system.heat.value) || 0) + pv.heatGain;
					if (pv.burnGain > 0) this.system.burn = (Number(this.system.burn) || 0) + pv.burnGain;
				}
			};
			const prevLancerActorCls130 = ctx.CONFIG.Actor.documentClass;
			ctx.CONFIG.Actor.documentClass = FakeActorCls130;
			L.patchTrueblackDamageCalc();
			const bindDamageCalc130 = a => { a.damageCalc = FakeActorCls130.prototype.damageCalc; return a; };

			const mkActionCard130 = (actor, item, title, effectHtml = "") => ({
				id: `ac130_${Math.random().toString(36).slice(2, 8)}`,
				speaker: { actor: actor.id },
				content: `<div class="card" data-uuid="${item?.uuid ?? actor.uuid}"><div class="lancer-header">${title}</div><div class="effect-text">${effectHtml || item?.system?.effect || ""}</div></div>`,
				flags: { lancer: { actionData: { actorUuid: actor.uuid, system: item?.id, action: { name: title, detail: effectHtml } } } },
				isAuthor: true,
				getFlag(ns, k) { return this.flags?.[ns]?.[k]; },
				async setFlag(ns, k, v) { this.flags[ns] = this.flags[ns] ?? {}; this.flags[ns][k] = v; },
			});
			const mkAtkMsg130 = (actor, item, targets, { isTech = false, invade = false, actionName = "", effectText = "" } = {}) => ({
				id: `am130_${Math.random().toString(36).slice(2, 8)}`,
				speaker: { actor: actor.id },
				content: `<div class="card"><div class="lancer-header">${actionName || item?.name || "攻击"}</div><div class="effect-text">${effectText}</div></div>`,
				flags: {
					lancer: { attackData: { attackerUuid: actor.token?.uuid ?? actor.uuid, attackerItemUuid: item?.uuid ?? null, ...(isTech ? { invade } : {}), targets } },
					"lancer-cn": {
						...(isTech ? { techActionMeta: { title: actionName || item?.name || "", actionName: actionName || item?.name || "", effect: effectText, invade } } : {}),
					},
				},
				isAuthor: true,
				getFlag(ns, k) { return this.flags?.[ns]?.[k]; },
				async setFlag(ns, k, v) { this.flags[ns] = this.flags[ns] ?? {}; this.flags[ns][k] = v; },
				async update(patch) {
					if (patch?.["flags.lancer.attackData"]) this.flags.lancer.attackData = patch["flags.lancer.attackData"];
				},
			});

			// === 1. 底座强化解析器与共享引擎测试 ===
			const pcpSaves = L.parseSavesInText("排斥：敌对角色必须通过机体豁免，否则向指定方向推动3格；吸引：角色必须通过机体豁免，否则陷入固定状态。", 12);
			ok(pcpSaves.length === 2 && pcpSaves[0].saveId !== pcpSaves[1].saveId && pcpSaves[1].failStatuses.includes("immobilized"), "v1.30 底座：同属性双豁免（排斥/吸引）拆分为两条独立豁免");
			const tss3Saves = L.parseSavesInText("被其穿过的所有角色必须通过机体豁免，否则伏卧。如果目标撞上物件或地形，则停止移动，受到1d6动能伤害，并必须通过机体豁免，否则陷入晕眩状态。", 12);
			ok(tss3Saves.length === 2 && tss3Saves[0].failStatuses.includes("prone") && tss3Saves[1].failStatuses.includes("stunned"), "v1.30 底座：力量总成 III 穿过/撞墙双机体豁免准确拆分");
			const empSaves = L.parseSavesInText("所有不具生物标签的角色必须通过系统豁免，否则陷入晕眩状态。", 12);
			ok(empSaves.length === 1 && empSaves[0].excludeBiological === true, "v1.30 底座：EMP 脉冲正确识别 excludeBiological 标记");
			const flakSaves = L.parseSavesInText("飞行角色必须通过系统豁免，否则受到2d6爆炸伤害并立即着陆，直到其下一回合结束前不能飞行。", 12);
			ok(flakSaves.length === 1 && flakSaves[0].stripFlyingOnFail === true, "v1.30 底座：高射炮/弹跳地雷正确识别迫降 stripFlyingOnFail 标记");
			const wwSaves = L.parseSavesInText("目标必须通过敏捷豁免，否则清除全部燃烧并陷入缓慢。", 12);
			ok(wwSaves.length === 1 && wwSaves[0].clearBurnOnFail === true, "v1.30 底座：白浴密封喷雾正确识别 clearBurnOnFail 标记");
			ok(L.selfStatusesIn("你陷入晕眩状态，直到你下一回合结束。").auto.includes("stunned"), "v1.30 底座：selfStatusesIn 识别自身负面状态（晕眩）");
			ok(L.isPersistentAoEText("直到你下一回合结束，制造一个溅射3的致盲强光区域。") === true, "v1.30 底座：闪光手榴弹持续区域识别为持久 AoE");
			ok(L.isPersistentAoEText("激活后在爆发1区域内引爆，角色必须通过敏捷豁免，否则直到其下一回合结束只对邻接空格有视线。") === false, "v1.30 底座：闪光地雷瞬间引爆不被误判为持久 AoE");

			// 万用基板（ms_omnibus_plate）协同引擎
			const kiddMech = bindDamageCalc130(mkActor130("kidd_m", "基德", {
				items: [
					mkItem130("sys_omni", "万用基板", "mech_system", { lid: "ms_omnibus_plate" }),
					mkItem130("sys_pebcac", "人因故障", "mech_system", { lid: "ms_pebcac", type: "Tech", actions: [{ name: "人因故障", activation: "Quick Tech" }] }),
					mkItem130("sys_forge2", "“锻炉二型”副官班组", "mech_system", { lid: "ms_forge_2_subaltern_squad" }),
				],
			}));
			const tokKidd = mkTok130("t_kidd", kiddMech, 0, 0, 1);
			const plateDep = mkActor130("dep_omni", "万用基板", { type: "deployable", lid: "dep_万用基板", hp: 10, maxHp: 10, ownerUuid: kiddMech.uuid });
			mkTok130("t_omni", plateDep, 2, 0, 1);
			const utilDep = mkActor130("dep_util", "多功能无人机", { type: "deployable", lid: "dep_多功能无人机", hp: 5, maxHp: 5, ownerUuid: kiddMech.uuid });
			const tokUtil = mkTok130("t_util", utilDep, 2, 0, 1);
			ok(L.isDeployableOnOmnibusPlate(tokUtil, utilDep) === true, "v1.30 万用基板：识别置于基板上的大小 1 无人机");
			ok(L.deployableBurstRadius(tokUtil, 2) === 3 && L.deployableAdjRange(tokUtil) === 2, "v1.30 万用基板：爆发 +1（2 → 3）且邻接触发范围扩至 2 格");
			ok(L.previewDamageCalc(utilDep, [{ type: "Kinetic", amount: 8 }], {}).hpLoss === 4, "v1.30 万用基板：基板上无人机获得全伤害抗性（8 → 4）");
			const farAllyU = mkActor130("ally_u3", "距3格盟友", {});
			mkTok130("t_au3", farAllyU, 5, 0, 1);
			const farFoeU = mkActor130("foe_u3", "距3格敌机", { type: "npc" });
			mkTok130("t_fu3", farFoeU, 5, 0, -1);
			ok(L.utilityDroneAuraFor(farAllyU).acc === 1 && L.utilityDroneAuraFor(farFoeU).diff === 1, "Official P1 多功能无人机 + 万用基板：爆发 3 生效（盟友 +1 准、敌方 +1 难）");
			const utilStat = { actor: farAllyU, data: { path: "system.hull", title: "机体豁免", acc_diff: { base: { accuracy: 0, difficulty: 0 } } } };
			await steps130.get("initStatRollData")(utilStat, {});
			ok(utilStat.data.acc_diff.base.accuracy === 1, "Official P1 多功能无人机：initStatRollData 自动为盟友注入 +1 准度");

			// === 2. 核心规则书 P2（26 项全覆盖） ===
			const p2WpnLoad = mkItem130("w_load130", "重型装填炮", "mech_weapon", { loaded: false, tags: [{ lid: "tg_loading", is_loading: true }], profiles: [{ type: "Cannon", range: [{ type: "Range", val: 10 }], damage: [{ type: "Explosive", val: "2d6" }], tags: [{ lid: "tg_loading", is_loading: true }] }] });
			const p2Mech = bindDamageCalc130(mkActor130("p2_m", "P2测试机", {
				size: 2, heat: 3, maxHeat: 8, burn: 3, armor: 0,
				items: [
					p2WpnLoad,
					mkItem130("sys_smoke", "A型烟雾弹", "mech_system", { lid: "ms_pattern_a_smoke_charges" }),
					mkItem130("sys_stab", "稳定结构", "mech_system", { lid: "ms_stable_structure" }),
					mkItem130("sys_t1f", "一式飞行系统", "mech_system", { lid: "ms_type_i_flight_system" }),
					mkItem130("sys_cable", "强化缆绳", "mech_system", { lid: "ms_reinforced_cabling" }),
					mkItem130("sys_feed", "外部弹药进给器", "mech_system", { lid: "ms_external_ammo_feed" }),
					mkItem130("sys_sing", "奇点动力", "mech_system", { lid: "ms_singularity_motivator" }),
					mkItem130("sys_inter", "拦截场", "mech_system", { lid: "ms_interdiction_field" }),
					mkItem130("sys_flasha", "闪现锚点", "mech_system", { lid: "ms_flash_anchor" }),
					mkItem130("sys_bulw", "壁垒模组", "mech_system", { lid: "ms_bulwark_mods" }),
					mkItem130("sys_expc", "扩张间隔", "mech_system", { lid: "ms_expanded_compartment" }),
					mkItem130("sys_ramj", "冲压式喷气发动机", "mech_system", { lid: "ms_ramjet" }),
				],
			}));
			const tokP2 = mkTok130("t_p2", p2Mech, 10, 0, 1);
			const p2Enemy = bindDamageCalc130(mkActor130("p2_e", "P2敌机", { type: "npc", heat: 0, maxHeat: 10, tags: [] }));
			const tokP2E = mkTok130("t_p2e", p2Enemy, 12, 0, -1);

			// P2 #1 烟雾弹 / #2 稳定结构 / #3 一式飞行 / #4 强化缆绳 / #5 便携掩体 / #6 补给无人机
			const regBefore = regions130.length;
			ctx.game.user.targets = new Set([tokP2]);
			await L.executeCardRider(null, { actor: p2Mech }, "placeSmokeCover:2");
			ok(regions130.length === regBefore + 1 && regions130[regions130.length - 1].flags["lancer-cn"].tempSmokeRegion === true, "Core P2 #1：A 型烟雾弹生成临时软掩护区");
			const stabStat = { actor: p2Mech, data: { path: "system.hull", title: "避免击退与伏卧豁免", acc_diff: { base: { accuracy: 0, difficulty: 0 } } } };
			await steps130.get("initStatRollData")(stabStat, {});
			ok(stabStat.data.acc_diff.base.accuracy === 1, "Core P2 #2：稳定结构在避免击退/伏卧豁免中自动 +1 准度");
			await L.executeTalentSheetAction(p2Mech, "typeIFlightToggle");
			p2Mech.system.heat.value = 0;
			ctx.game.combat = { id: "c130", started: true, round: 1, turn: 1, previous: { combatantId: "cb_p2" }, current: { combatantId: "cb_kidd" }, combatants: [{ id: "cb_p2", actor: p2Mech, token: tokP2.document }, { id: "cb_kidd", actor: kiddMech, token: tokKidd.document }] };
			await L.onUpdateCombatTurnEnd(ctx.game.combat, { turn: 1 }, {});
			ok(p2Mech.system.heat.value === 3, "Core P2 #3：一式飞行系统（大小 2）回合末承受 2+1=3 热度");
			ctx.game.user.targets = new Set([tokP2E]);
			chats130.length = 0;
			await L.executeCardRider(null, { actor: p2Mech }, "cablePullDownContest");
			ok(chats130.some(m => m.flags?.["lancer-cn"]?.contest?.kind === "cablePullDown"), "Core P2 #4：强化缆绳「拖倒」发起机体对抗卡");
			const bunkerDep = mkActor130("dep_bunk", "便携掩体", { type: "deployable", lid: "dep_便携掩体", hp: 10, maxHp: 10, ownerUuid: p2Mech.uuid });
			mkTok130("t_bunk", bunkerDep, 10, 0, 1);
			const farAtkTok = mkTok130("t_farb", mkActor130("far_b", "远程炮兵", { type: "npc" }), 18, 0, -1);
			ok(L.isInsidePortableBunkerForExternalAoE(p2Mech, tokP2, farAtkTok) === true && L.previewDamageCalc(p2Mech, [{ type: "Explosive", amount: 8 }], { dmgCtx: { isAoe: true, attackerUuid: farAtkTok.uuid } }).hpLoss === 4, "Core P2 #5：便携掩体内角色对外部范围伤害获得抗性（8 → 4）");
			const restockDep = mkActor130("dep_restock", "补给无人机", { type: "deployable", lid: "dep_补给无人机", hp: 5, maxHp: 5, ownerUuid: p2Mech.uuid });
			mkTok130("t_restock", restockDep, 10, 1, 1);
			p2Mech.system.heat.value = 5;
			await p2Mech.toggleStatusEffect("impaired", { active: true });
			p2WpnLoad.system.loaded = false;
			rollQueue130.push(4);
			await L.executeCardRider(null, { actor: p2Mech }, "activateRestockDrone");
			ok(p2Mech.system.heat.value === 1 && !p2Mech.statuses.has("impaired") && p2WpnLoad.system.loaded === true && restockDep.system.hp.value === 0, "Core P2 #6：补给无人机冷却 1d6、清状况、装填武器并自毁解体");

			// P2 #7 白浴 / #8 蒺藜 / #9 充能标桩 / #10 周边指令基板 / #11 磁能盾 / #12 追踪漏洞 / #13 绿洲墙 / #14 奇点动力
			p2Mech.system.burn = 4;
			ctx.game.user.targets = new Set([tokP2]);
			await L.executeCardRider(null, { actor: p2Mech }, "whitewashAlly");
			ok(p2Mech.system.burn === 0 && p2Mech.statuses.has("slow"), "Core P2 #7：白浴密封喷雾清除全部燃烧并施加缓慢");
			await p2Mech.toggleStatusEffect("slow", { active: false });
			const regBeforeCal = regions130.length;
			await L.executeCardRider(null, { actor: p2Mech }, "placeCaltropZone");
			ok(regions130.length === regBeforeCal + 1 && regions130[regions130.length - 1].flags["lancer-cn"].caltropZone === true, "Core P2 #8：蒺藜发射器铺设溅射 1 蒺藜困难区");
			ctx.canvas.tokens.controlled = [tokP2E];
			rollQueue130.push(2);
			await L.executeCardSave(mkActionCard130(p2Mech, mkItem130("sys_stake", "充能标桩", "mech_system", { lid: "ms_charged_stake" }), "充能标桩"), { key: "hull", path: "system.hull", label: "机体豁免", dc: 12, failStatuses: ["immobilized"] });
			ok(Boolean(L.getCombatState(p2Enemy).chargedStakeByUuid) && p2Enemy.statuses.has("immobilized") && L.isCoreSustainedImmobilized(p2Enemy) === true, "Core P2 #9：充能标桩豁免失败绑定受保护固定");
			rollQueue130.push(18);
			await L.executeCardRider(null, { actor: p2Enemy }, "chargedStakeEscape");
			ok(!L.getCombatState(p2Enemy).chargedStakeByUuid && !p2Enemy.statuses.has("immobilized"), "Core P2 #9：充能标桩拔桩机体豁免成功解除固定");
			const pcpDep = mkActor130("dep_pcp", "周边指令基板", { type: "deployable", lid: "dep_周边指令基板", hp: 5, maxHp: 5, ownerUuid: p2Mech.uuid });
			const tokPcp = mkTok130("t_pcp", pcpDep, 14, 0, 1);
			rollQueue130.push(3);
			const pcpMsg = await ctx.ChatMessage.create({ content: "周边指令基板", flags: { "lancer-cn": { pcpTokenId: tokPcp.id } } });
			await L.executeCardSave(pcpMsg, { key: "hull", path: "system.hull", label: "吸引·机体豁免", dc: 12, failStatuses: ["immobilized"] });
			ok(L.getCombatState(p2Enemy).pcpAttractTokenId === tokPcp.id && p2Enemy.statuses.has("immobilized"), "Core P2 #10：周边指令基板「吸引」豁免失败绑定固定");
			await L.onCoverAuraDeleteToken(tokPcp.document);
			ok(!L.getCombatState(p2Enemy).pcpAttractTokenId && !p2Enemy.statuses.has("immobilized"), "Core P2 #10：摧毁周边指令基板自动释放被固定目标");
			ctx.game.user.targets = new Set([tokP2]);
			await L.executeCardRider(null, { actor: p2Mech }, "toggleMagneticShieldResist");
			ok(p2Mech.statuses.has("resistance_kinetic") && p2Mech.statuses.has("resistance_explosive"), "Core P2 #11：磁能盾一键切换动能与爆炸抗性");
			await L.executeCardRider(null, { actor: p2Mech }, "toggleMagneticShieldResist");
			await L.onCreateChatMessage(mkAtkMsg130(p2Mech, mkItem130("sys_tbug", "追踪漏洞", "mech_system", { lid: "ms_tracking_bug", type: "Tech" }), [{ uuid: tokP2E.uuid, hit: true, crit: false }], { isTech: true, actionName: "追踪漏洞" }), {}, "u1");
			ctx.game.user.isGM = false;
			ok(Boolean(L.getCombatState(p2Enemy).trackingBugByUuid) && await L.beginBasicAction(p2Enemy, "npcHide") === false, "Core P2 #12：追踪漏洞命中标记并禁止目标躲藏");
			ctx.game.user.isGM = true;
			await L.executeCardRider(null, { actor: p2Mech }, "toggleOasisWallResist");
			ok(p2Mech.statuses.has("resistance_energy"), "Core P2 #13：绿洲墙一键切换能量抗性");
			await L.executeCardRider(null, { actor: p2Mech }, "toggleOasisWallResist");
			chats130.length = 0;
			await p2Mech.damageCalc({ Kinetic: 3 }, { dmgCtx: { attackerUuid: tokP2E.uuid } });
			ok(chats130.some(m => m.flags?.["lancer-cn"]?.singularityPrompt?.actorUuid), "Core P2 #14：奇点动力受击后弹出 1/轮反应瞬移提示卡");

			// P2 #15 虫巢无人机 / #16 哨兵无人机 / #17 EMP 脉冲 / #18 病毒逻辑套件 / #19 拦截场 / #20 自动装填无人机 / #21 外部弹药进给器 / #22 夹钳炸弹 / #23 超立方体 / #24 静滞护盾 / #25 闪现锚点 / #26 冗余系统升级
			const hiveDep = mkActor130("dep_hive", "虫巢无人机", { type: "deployable", lid: "dep_虫巢无人机", hp: 5, maxHp: 5, ownerUuid: p2Mech.uuid });
			mkTok130("t_hive", hiveDep, 20, 0, 1);
			const hiveFoe = mkActor130("hive_f", "虫巢敌机", { type: "npc" });
			const tokHiveF = mkTok130("t_hivef", hiveFoe, 22, 0, -1);
			ok(Boolean(L.findHostileHiveDroneFor(hiveFoe, tokHiveF)), "Core P2 #15：虫巢无人机识别爆发 2 范围内敌对目标");
			const sentDep = mkActor130("dep_sent", "哨兵无人机", { type: "deployable", lid: "dep_哨兵无人机", hp: 5, maxHp: 5, ownerUuid: p2Mech.uuid });
			mkTok130("t_sent", sentDep, 24, 0, 1);
			ok(Boolean(L.findHostileSentinelDroneForAttacker(hiveFoe, tokHiveF)), "Core P2 #16：哨兵无人机识别爆发 2 内发动攻击的敌方");
			const bioFoe = mkActor130("bio_f", "生物敌兵", { type: "npc", tags: [{ lid: "tg_biological", is_biological: true }] });
			const tokBioF = mkTok130("t_biof", bioFoe, 26, 0, -1);
			ctx.canvas.tokens.controlled = [tokBioF, tokHiveF];
			rollQueue130.push(2);
			const empCard = mkActionCard130(p2Mech, mkItem130("sys_emp", "EMP脉冲", "mech_system", { lid: "ms_emp_pulse" }), "EMP脉冲");
			const empRes1 = await L.executeCardSave(empCard, { key: "sys", path: "system.sys", label: "系统豁免", dc: 12, failStatuses: ["stunned"], excludeBiological: true });
			ok(empRes1.length === 1 && !bioFoe.statuses.has("stunned") && hiveFoe.statuses.has("stunned") && L.getCombatState(hiveFoe).empPulsedScene === true, "Core P2 #17：EMP 脉冲跳过生物单位并对机械敌方施加 1/场景晕眩");
			await hiveFoe.toggleStatusEffect("stunned", { active: false });
			ctx.canvas.tokens.controlled = [tokHiveF];
			rollQueue130.push(2);
			await L.executeCardSave(empCard, { key: "sys", path: "system.sys", label: "系统豁免", dc: 12, failStatuses: ["stunned"], excludeBiological: true });
			ok(!hiveFoe.statuses.has("stunned"), "Core P2 #17：EMP 脉冲同一目标每场景二次豁免失败不再晕眩");
			await L.onCreateChatMessage(mkAtkMsg130(p2Mech, mkItem130("sys_vls", "病毒逻辑套件", "mech_system", { lid: "ms_viral_logic_suite", type: "Tech" }), [{ uuid: tokHiveF.uuid, hit: true, crit: false }], { isTech: true, invade: true, actionName: "放逐" }), {}, "u1");
			hiveFoe.system.heat.value = 0;
			await L.onOverwatchTokenUpdate(tokHiveF.document, { x: 2600, y: 0 }, { _preMoveSnap: { x: 2200, y: 0, elevation: 0 } }, "u1");
			ok(hiveFoe.system.heat.value === 6, "Core P2 #18：病毒逻辑套件「放逐」自愿移动 4 格承受 6 热度上限（4×2 封顶 6）");
			await L.onCreateChatMessage(mkActionCard130(p2Mech, p2Mech.items.find(i => i.system?.lid === "ms_interdiction_field"), "拦截场"), {}, "u1");
			ok(p2Mech.statuses.has("slow") && L.getCombatState(p2Mech).interdictionFieldActive === true, "Core P2 #19：拦截场开启自挂受保护缓慢");
			await L.executeTalentSheetAction(p2Mech, "interdictionFieldOff");
			ok(!p2Mech.statuses.has("slow") && L.getCombatState(p2Mech).interdictionFieldActive === false, "Core P2 #19：关闭拦截场自动解除缓慢");
			const autoDep = mkActor130("dep_auto", "自动装填无人机", { type: "deployable", lid: "dep_自动装填无人机", hp: 5, maxHp: 5, ownerUuid: p2Mech.uuid });
			const tokAuto = mkTok130("t_auto", autoDep, 10, 1, 1);
			p2WpnLoad.system.loaded = false;
			await L.executeTalentSheetAction(p2Mech, `autoloaderReload:${tokAuto.id}`);
			ok(p2WpnLoad.system.loaded === true && L.getCombatState(autoDep).usedAutoloaderRound === true, "Core P2 #20：自动装填无人机 1/轮装填装填武器并标记本轮已用");
			p2WpnLoad.system.loaded = false;
			await L.onCreateChatMessage(mkActionCard130(p2Mech, p2Mech.items.find(i => i.system?.lid === "ms_external_ammo_feed"), "外置供弹系统"), {}, "u1");
			ok(p2WpnLoad.system.loaded === true && L.getCombatState(p2Mech).usedExternalAmmoFeedRound === true, "Core P2 #21：外置供弹系统（1/轮）立即装填 1 件装填武器并记录本轮已用");
			ctx.canvas.tokens.controlled = [tokHiveF];
			rollQueue130.push(2);
			await L.executeCardSave(mkActionCard130(p2Mech, mkItem130("sys_cbomb", "夹钳炸弹", "mech_system", { lid: "ms_clamp_bombs" }), "夹钳炸弹"), { key: "eng", path: "system.eng", label: "工程豁免", dc: 12, failStatuses: [] });
			ok(Boolean(L.getCombatState(hiveFoe).clampBombAttached), "Core P2 #22：夹钳炸弹工程豁免失败成功附着目标");
			await L.onOverwatchTokenUpdate(tokHiveF.document, { x: 3000, y: 0 }, { _preMoveSnap: { x: 2600, y: 0, elevation: 0 } }, "u1");
			ok(!L.getCombatState(hiveFoe).clampBombAttached, "Core P2 #22：主动移动达到 4 格自动甩脱夹钳炸弹");
			ctx.game.user.targets = new Set([tokP2]);
			await L.executeCardRider(null, { actor: p2Mech }, "tesseractWillingAlly");
			ok(p2Mech.statuses.has("immobilized") && p2Mech.statuses.has("flying") && tokP2.document.elevation === 6, "Core P2 #23：超立方体精准聚焦自愿友军浮空 6 格（固定+飞行）");
			await L.executeTalentSheetAction(p2Mech, "tesseractDescend");
			ok(!p2Mech.statuses.has("flying") && tokP2.document.elevation === 0, "Core P2 #23：超立方体浮空无害沉降归零");
			chats130.length = 0;
			rollQueue130.push(5);
			await L.executeCardRider(null, { actor: p2Mech }, "stasisBarrierSwallow");
			ok(chats130.some(m => m.content.includes("完全吞噬")), "Core P2 #24：静滞护盾 1d6 掷出 4+ 吞噬攻击");
			await L.onCreateChatMessage(mkActionCard130(p2Mech, p2Mech.items.find(i => i.system?.lid === "ms_flash_anchor"), "闪现锚点"), {}, "u1");
			ok(L.getCombatState(p2Mech).flashAnchorImmune === true && L.isStatusImmune(p2Mech, "prone") === true, "Core P2 #25：闪现锚点激活至下回合初免疫伏卧");
			const rsuInfo = L.analyzeCard(mkActionCard130(p2Mech, mkItem130("sys_rsu", "冗余系统升级", "mech_system", { lid: "ms_redundant_systems_upgrade", tags: [{ lid: "tg_limited", val: 1 }] }), "冗余系统升级", "以快速动作执行稳住阵脚。"));
			ok(Boolean(rsuInfo), "Core P2 #26：冗余系统升级受限快速稳住阵脚动作正常解析与计数");

			// === 3. 核心规则书 P3（22 项全覆盖） ===
			ok(L.ignoresDifficultTerrain(p2Mech) === true, "Core P3：壁垒模组自动无视困难地形");
			await L.executeTalentSheetAction(p2Mech, "passengerControlToggle");
			ok(p2Mech.statuses.has("impaired") && p2Mech.statuses.has("slow") && L.isCoreSustainedSlow(p2Mech) === true, "Core P3：扩张间隔交由乘客控制挂受损与受保护缓慢");
			await L.executeTalentSheetAction(p2Mech, "passengerControlToggle");
			await L.onCreateChatMessage(mkActionCard130(p2Mech, p2Mech.items.find(i => i.system?.lid === "ms_ramjet"), "冲压式喷气发动机"), {}, "u1");
			ok(L.getCombatState(p2Mech).ramjetActive === true, "Core P3：冲压式喷气发动机激活标记推进+2与近战击退 2");
			const bbInfo = L.analyzeCard(mkActionCard130(p2Mech, mkItem130("sys_bb", "BB突破/爆破炸药", "mech_system", { lid: "ms_bb_breach_blast_charges" }), "破门炸药", "物件自动受到30 AP爆炸伤害。"));
			ok(bbInfo.weaponRiders?.some(r => r.kind === "objectDamage:30:Explosive:ap"), "Core P3：BB 突破/爆破炸药挂载 30 AP 物件爆炸快捷按钮");
			const webDep = mkActor130("dep_web", "网颚陷阱", { type: "deployable", lid: "dep_网颚陷阱", hp: 5, maxHp: 5, ownerUuid: p2Mech.uuid });
			const tokWeb = mkTok130("t_web", webDep, 28, 0, 1);
			ctx.canvas.tokens.controlled = [tokHiveF];
			rollQueue130.push(2);
			await L.executeCardSave(await ctx.ChatMessage.create({ content: "网颚陷阱", flags: { "lancer-cn": { webjawTokenId: tokWeb.id } } }), { key: "hull", path: "system.hull", label: "机体豁免", dc: 12, failStatuses: ["immobilized"] });
			ok(L.getCombatState(hiveFoe).webjawSnareTokenId === tokWeb.id && hiveFoe.statuses.has("immobilized"), "Core P3：网颚陷阱豁免失败绑定固定");
			webDep.system.hp.value = 0;
			await L.onCoverAuraActorUpdate(webDep, { system: { hp: { value: 0 } } });
			ok(!L.getCombatState(hiveFoe).webjawSnareTokenId && !hiveFoe.statuses.has("immobilized"), "Core P3：网颚陷阱 HP 归零自动释放被固定角色");

			// 黑冰模块（家族禁卫 I 2 格联动 + 计数器同步）、H0R_OS I/II/III、欧西里斯、刀剑律法、高射炮/滚筒/搁浅、阿修罗、科技狂热者、自走兵器库损毁校验
			const biItem = mkItem130("sys_bi", "黑冰模块", "mech_system", { lid: "ms_black_ice_module", counters: [{ name: "黑冰", value: 0 }] });
			const biMech = mkActor130("bi_m", "禁卫黑冰机", { talents: [["t_house_guard", 1]], items: [biItem] });
			mkTok130("t_bi", biMech, 35, 0, 1);
			const biAlly = mkActor130("bi_a", "2格友军", {});
			const tokBiA = mkTok130("t_bia", biAlly, 37, 0, 1);
			const biRollSt = { actor: p2Enemy, data: { attack_type: "Tech", acc_diff: { base: { accuracy: 0, difficulty: 0 }, targets: [{ target: tokBiA, accuracy: 0, difficulty: 0 }] }, hit_results: [] } };
			await steps130.get("rollAttacks")(biRollSt, {});
			ok(biRollSt.data.acc_diff.targets[0].difficulty === 1 && biItem.system.counters[0].value === 1, "Core P3：黑冰模块配合家族禁卫 I 于 2 格内生效（+1 难度）并同步系统计数器");

			const gob130 = mkActor130("gob130", "哥布林130", {
				items: [
					mkItem130("sys_h1", "H0R_OS I", "mech_system", { lid: "ms_h0r_os_system_upgrade_i", type: "Tech" }),
					mkItem130("sys_h2", "H0R_OS II", "mech_system", { lid: "ms_h0r_os_system_upgrade_ii", type: "Tech" }),
					mkItem130("sys_h3", "H0R_OS III", "mech_system", { lid: "ms_h0r_os_system_upgrade_iii", type: "Tech" }),
					mkItem130("sys_osi", "欧西里斯级NHP", "mech_system", { lid: "ms_osiris_class_nhp", type: "Tech" }),
					mkItem130("sys_asura", "阿修罗级NHP", "mech_system", { lid: "ms_asura_class_nhp", actions: [{ name: "阿修罗协定", activation: "Protocol" }] }),
					mkItem130("sys_wa1", "弹药库 I", "mech_system", { lid: "ms_walking_armory_1", destroyed: true, uses: { value: 6, max: 6 } }),
				],
				talents: [["t_walking_armory", 2]],
			});
			mkTok130("t_gob130", gob130, 40, 0, 1);
			await L.onCreateChatMessage(mkAtkMsg130(gob130, gob130.items[1], [{ uuid: tokP2E.uuid, hit: true, crit: false }], { isTech: true, invade: true, actionName: "弹出能源核心" }), {}, "u1");
			ok(L.getCombatState(p2Enemy).ejectPowerCoresHitScene === true, "Core P3：H0R_OS I「弹出能源核心」记录每目标每场景 1 次标记");
			ctx.game.user.targets = new Set([tokP2E]);
			const tokCntBefore = tokens130.length;
			await L.executeCardRider(null, { actor: gob130 }, "spawnHorosConstruct:idealImage");
			ok(tokens130.length === tokCntBefore + 1 && L.inferDeployableCoverSpec(tokens130[tokens130.length - 1].document)?.cover === "hard", "Core P3：H0R_OS II 一键部署大小 2 理想影像（自动硬性掩护）");
			await L.executeCardRider(null, { actor: gob130 }, "spawnHorosConstruct:sigils");
			const sigilTok = tokens130.find(t => t.document?.flags?.["lancer-cn"]?.horosSigilOwner);
			ok(Boolean(sigilTok), "Core P3：H0R_OS III「维度纹章」一键生成 3 枚数据构造体");
			p2Enemy.system.heat.value = 0;
			await L.onOverwatchTokenUpdate(tokP2E.document, { x: sigilTok.x, y: sigilTok.y }, { _preMoveSnap: { x: sigilTok.x + 200, y: sigilTok.y, elevation: 0 } }, "u1");
			ok(p2Enemy.system.heat.value === 2 && !tokens130.some(t => t.id === sigilTok.id), "Core P3：穿过维度纹章自动承受 2 热度且该构造体消失");
			await L.onCreateChatMessage(mkAtkMsg130(gob130, gob130.items[3], [{ uuid: tokP2E.uuid, hit: true, crit: false }], { isTech: true, invade: true, actionName: "天界枷锁" }), {}, "u1");
			ok(Boolean(L.getCombatState(p2Enemy).celestialShackles) && L.getCombatState(gob130).celestialShacklesTargetUuid === tokP2E.uuid, "Core P3：H0R_OS III「天界枷锁」记录原位坐标与施放者回传按钮");
			await L.executeTalentSheetAction(gob130, "celestialShacklesSnap");
			ok(!L.getCombatState(p2Enemy).celestialShackles && !L.getCombatState(gob130).celestialShacklesTargetUuid, "Core P3：天界枷锁自由动作回传并清除标记");
			await L.onCreateChatMessage(mkAtkMsg130(gob130, gob130.items[4], [{ uuid: tokP2E.uuid, hit: true, crit: false }], { isTech: true, invade: true, actionName: "抛入杜阿特" }), {}, "u1");
			ok(L.getCombatState(gob130).usedOsirisRound === true && L.getCombatState(gob130).osirisGate === 2, "Core P3：欧西里斯命中标记 1/轮并推进至第二门");
			p2Enemy.system.action_tracker.reaction = true;
			await L.executeCardRider(mkAtkMsg130(gob130, null, [{ uuid: tokP2E.uuid, hit: true, crit: false }], { isTech: true }), { actor: gob130 }, "lawOfBladesConsumeReaction");
			ok(L.getCombatState(p2Enemy).reactionsUsedTurn >= 1, "Core P3：刀剑律法一键消耗命中目标反应额度");
			await p2Enemy.toggleStatusEffect("flying", { active: true });
			ctx.canvas.tokens.controlled = [tokP2E];
			rollQueue130.push(2);
			await L.executeCardSave(mkActionCard130(p2Mech, mkItem130("sys_flak", "高射炮发射器", "mech_system", { lid: "ms_flak_launcher" }), "高射炮发射器"), { key: "agi", path: "system.agi", label: "敏捷豁免", dc: 12, failStatuses: [], stripFlyingOnFail: true });
			ok(!p2Enemy.statuses.has("flying") && L.getCombatState(p2Enemy).noFlyUntilTurnEnd === true && L.isStatusImmune(p2Enemy, "flying") === true, "Core P3：高射炮/弹跳地雷迫降并禁飞至下回合结束");
			rollQueue130.push(2);
			await L.executeCardSave(mkActionCard130(p2Mech, mkItem130("sys_grav", "搁浅炸药", "mech_system", { lid: "ms_grounding_charges" }), "重力手榴弹"), { key: "agi", path: "system.agi", label: "敏捷豁免", dc: 12, failStatuses: ["slow"] });
			ok(L.getCombatState(p2Enemy).gravityGrenadeSlow === true && L.isCoreSustainedSlow(p2Enemy) === true, "Core P3：搁浅炸药「重力手榴弹」施加持续缓慢直至整回合不自愿移动");
			await L.onCreateChatMessage(mkActionCard130(gob130, gob130.items[5], "阿修罗协定"), {}, "u1");
			ctx.game.user.isGM = false;
			ok(L.getCombatState(gob130).usedAsuraScene === true && await steps130.get("initActivationData")({ actor: gob130, item: gob130.items[5], data: { action: { name: "阿修罗协定", activation: "Protocol" } } }, {}) === false, "Core P3：阿修罗级 NHP 每场景 1 次使用限制拦截二次触发");
			ctx.game.user.isGM = true;
			ok(L.hasWalkingArmoryCharges(gob130, "thumper") === false, "Core P3：弹药库系统损毁时自走兵器库不再允许装载特殊弹药");

			// === 4. 官方补充书 P1（17 项全覆盖） ===
			// #1 紧急维修模块（0 骰跳过结构表 + 回满血）
			const ermItem = mkItem130("sys_erm", "紧急维修模块", "mech_system", { lid: "ms_emergency_repair_module", uses: { value: 1, max: 1 } });
			const ermMech = bindDamageCalc130(mkActor130("erm_m", "兰开斯特P1", { hp: 2, maxHp: 12, structure: 3, maxStructure: 4, repairs: 4, items: [ermItem] }));
			mkTok130("t_erm", ermMech, 50, 0, 1);
			await L.setCombatState(ermMech, { emergencyRepairStructReduce: true });
			const ermRes = await steps130.get("rollStructureTable")({ actor: ermMech, data: { remStruct: 3 } }, {});
			ok(ermRes === false && ermMech.system.hp.value === 12 && L.getCombatState(ermMech).emergencyRepairStructReduce === false, "Official P1 #1：紧急维修模块少掷 1 颗结构骰降至 0 骰直接跳过结构表并回满 HP");

			// #2 多功能无人机（已在上方验证）
			// #3 FABI（非因果律 + 仅命中消耗）
			const fabiItem = mkItem130("sys_fabi", "FABI", "mech_system", { lid: "ms_field_approved_brass_ignorant_modifications" });
			const fabiWpn = mkItem130("w_fabi", "突击步枪", "mech_weapon", { profiles: [{ type: "Rifle", range: [{ type: "Range", val: 10 }], damage: [{ type: "Kinetic", val: "1d6" }] }] });
			const fabiMech = bindDamageCalc130(mkActor130("fabi_m", "FABI机甲", { items: [fabiItem, fabiWpn] }));
			ctx.game.user.targets = new Set();
			await L.onCreateChatMessage(mkActionCard130(fabiMech, fabiItem, "临场全武适配傻瓜式改造"), {}, "u1");
			const fabiMiss = mkAtkMsg130(fabiMech, fabiWpn, [{ uuid: tokP2E.uuid, hit: false, crit: false }]);
			await L.onCreateChatMessage(fabiMiss, {}, "u1");
			ok(L.getCombatState(fabiMech).fabiArmed === true && fabiMiss.flags["lancer-cn"]?.cpDamageMod?.paracausal === true, "Official P1 #3：FABI 赋予不可减免且失手不消耗增能");
			const fabiHit = mkAtkMsg130(fabiMech, fabiWpn, [{ uuid: tokP2E.uuid, hit: true, crit: false }]);
			await L.onCreateChatMessage(fabiHit, {}, "u1");
			ok(L.getCombatState(fabiMech).fabiArmed === false, "Official P1 #3：FABI 命中后消耗增能标记");

			// #4 “烟囱”冷源（抗性前全局抢先吸热 + 满 6 爆发归零）
			const smokeDep = mkActor130("dep_ss", "“烟囱”冷源", { type: "deployable", lid: "dep_smokestack_heatsink", hp: 10, maxHp: 10, heat: 0, maxHeat: 6, ownerUuid: fabiMech.uuid });
			mkTok130("t_ss", smokeDep, 52, 0, 1);
			mkTok130("t_fabi", fabiMech, 52, 1, 1);
			fabiMech.system.heat.value = 0;
			await L.addHeatCompat(fabiMech, 4, { external: false });
			ok(fabiMech.system.heat.value === 0 && smokeDep.system.heat.value === 4, "Official P1 #4：烟囱冷源邻接优先代吸 4 热度（机甲保持 0 热）");
			chats130.length = 0;
			await L.addHeatCompat(fabiMech, 2, { external: false });
			ok(smokeDep.system.hp.value === 0 && smokeDep.statuses.has("downandout") && chats130.some(m => m.content.includes("烟囱") && m.content.includes("1d6+3 穿甲能量")), "Official P1 #4：烟囱冷源达 6 热度自动爆发解体（1d6+3 穿甲能量）");

			// #5 钉刺螺旋（双侧受保护固定 + 目标命中施放者解除）
			const wwMech = bindDamageCalc130(mkActor130("ww_m", "白女巫", {
				grit: 2,
				items: [
					mkItem130("sys_pspire", "钉刺螺旋", "mech_system", { lid: "ms_pinning_spire" }),
					mkItem130("sys_symp", "共感护盾", "mech_system", { lid: "ms_sympathetic_shield" }),
					mkItem130("sys_camus", "加缪之锋", "mech_system", { lid: "ms_camuss_razor" }),
					mkItem130("sys_ferro", "铁磁钉壁", "mech_system", { lid: "ms_ferrospike_barrier" }),
				],
			}));
			const tokWw = mkTok130("t_ww", wwMech, 60, 0, 1);
			const spireFoe = bindDamageCalc130(mkActor130("sp_f", "被钉敌机", { type: "npc" }));
			const tokSpF = mkTok130("t_spf", spireFoe, 61, 0, -1);
			ctx.game.user.targets = new Set([tokSpF]);
			await L.onCreateChatMessage(mkActionCard130(wwMech, wwMech.items[1], "钉刺螺旋"), {}, "u1");
			ok(wwMech.statuses.has("immobilized") && spireFoe.statuses.has("immobilized") && L.isCoreSustainedImmobilized(spireFoe) === true, "Official P1 #5：钉刺螺旋同步施放者与目标双侧受保护固定");
			await L.onCreateChatMessage(mkAtkMsg130(spireFoe, fabiWpn, [{ uuid: tokWw.uuid, hit: true, crit: false }]), {}, "u1");
			ok(!wwMech.statuses.has("immobilized") && !spireFoe.statuses.has("immobilized"), "Official P1 #5：被钉目标武器命中施放者自动解除双侧钉刺螺旋");

			// #6 共感护盾 & #7 加缪之锋
			const sympAlly = bindDamageCalc130(mkActor130("symp_a", "共感友军", { hp: 12, maxHp: 12, armor: 0 }));
			const tokSympA = mkTok130("t_sympa", sympAlly, 60, 1, 1);
			ctx.game.user.targets = new Set([tokSympA]);
			await L.onCreateChatMessage(mkActionCard130(wwMech, wwMech.items[2], "共感护盾"), {}, "u1");
			ok(sympAlly.system.overshield.value === 6 && L.getCombatState(sympAlly).sympatheticShieldCasterUuid, "Official P1 #6：共感护盾赋予 4+毅力=6 护盾并绑定动能转伤");
			chats130.length = 0;
			await sympAlly.damageCalc({ Kinetic: 4 }, { dmgCtx: { attackerUuid: tokSpF.uuid } });
			ok(sympAlly.system.overshield.value === 2 && chats130.some(m => m.flags?.["lancer-cn"]?.argonautShareCard?.entries?.[0]?.amount === 4 && m.content.includes("共感护盾")), "Official P1 #6：共感护盾护盾承伤（6 → 2）并发布等量减免前 4 动能传导结算卡给白女巫");
			await L.onCreateChatMessage(mkActionCard130(wwMech, wwMech.items[3], "加缪之锋"), {}, "u1");
			ok(L.getCombatState(wwMech).camusRazorArmed === true && Boolean(L.findCamusRazorReactor([{ uuid: tokSympA.uuid, hit: true }], spireFoe, fabiWpn)), "Official P1 #7：加缪之锋预备就绪并识别 5 格内动能/爆炸攻击触发干预");

			// #8 广域支配 / #9 列王记 / #10 君王步态（帝王 3 护盾破盾联动）
			const empMech = bindDamageCalc130(mkActor130("emp_m", "帝王", {
				grit: 2, heat: 5, maxHeat: 10, armor: 0,
				items: [
					mkItem130("sys_dom", "广域支配", "mech_system", { lid: "ms_dominions_breadth" }),
					mkItem130("sys_shah", "列王记", "mech_system", { lid: "ms_shahnameh" }),
					mkItem130("sys_wok", "君王步态", "mech_system", { lid: "ms_the_walk_of_kings" }),
					mkItem130("sys_ev_e", "爆炸性通风", "mech_system", { lid: "ms_explosive_vents" }),
				],
			}));
			const tokEmp = mkTok130("t_emp", empMech, 70, 0, 1);
			const empAlly = bindDamageCalc130(mkActor130("emp_a", "帝王友军", { hp: 12, maxHp: 12, armor: 0 }));
			const tokEmpA = mkTok130("t_empa", empAlly, 71, 0, 1);
			ctx.game.user.targets = new Set([tokEmpA]);
			await L.onCreateChatMessage(mkActionCard130(empMech, empMech.items[1], "广域支配"), {}, "u1");
			chats130.length = 0;
			await empAlly.damageCalc({ Kinetic: 2 }, { dmgCtx: { attackerUuid: tokSpF.uuid } });
			ok(empAlly.system.overshield.value === 0 && chats130.some(m => m.content.includes("广域支配") && m.content.includes("2 穿甲能量")), "Official P1 #8：广域支配破盾自动释放爆发 2 电脉冲");
			ctx.game.user.targets = new Set([tokEmp]);
			await L.onCreateChatMessage(mkActionCard130(empMech, empMech.items[2], "列王记"), {}, "u1");
			ok(empMech.system.overshield.value === 6 && L.actorHasHeatResistance(empMech, { external: true }) === true && L.actorHasHeatResistance(empMech, { external: false }) === false, "Official P1 #9：列王记仅对外部来源热度提供抗性（不对自热生效）");
			chats130.length = 0;
			await empMech.damageCalc({ Kinetic: 8 }, { dmgCtx: { attackerUuid: tokSpF.uuid } });
			ok(empMech.system.heat.value === 0 && chats130.some(m => m.content.includes("列王记") && m.content.includes("清除全部热度")), "Official P1 #9：列王记破盾自动清除全部热度");
			ctx.game.user.targets = new Set([tokEmp]);
			await L.onCreateChatMessage(mkActionCard130(empMech, empMech.items[3], "君王步态"), {}, "u1");
			const empMelee = mkItem130("w_empm", "礼仪刃", "mech_weapon", { profiles: [{ type: "Melee", range: [{ type: "Threat", val: 1 }], damage: [{ type: "Energy", val: "1d6" }] }] });
			chats130.length = 0;
			const wokAtk = mkAtkMsg130(empMech, empMelee, [{ uuid: tokSpF.uuid, hit: true, crit: false }]);
			await L.onCreateChatMessage(wokAtk, {}, "u1");
			ok(wokAtk.flags["lancer-cn"]?.cpDamageMod?.ap === true && chats130.some(m => m.content.includes("君王步态") && m.content.includes("爆发 1")), "Official P1 #10：君王步态赋予近战 AP 且 1/回合近战命中释放爆发 1 脉冲");

			// #11 猎人之艺二式 / #12 硬点强化 / #13 高速机动喷口 / #14 反线性时间 / #15 错乱年代表 / #16 狄律摩斯 / #17 死缓
			const jkCard = L.analyzeCard(mkActionCard130(empMech, mkItem130("sys_jk2", "猎人之艺，二式", "mech_system", { lid: "ms_jäger_kunst_ii" }), "猎人之艺，二式", "失败方受到1d6动能伤害；可以自承2 AP动能伤害重掷。"));
			ok(jkCard.nonAttackDamage?.damage?.[0]?.val === "1d6" && jkCard.weaponRiders?.some(r => r.kind === "jagerKunstContest"), "Official P1 #11：猎人之艺，二式拆离败者伤害并挂载致命交锋对抗按钮");
			const calMech = bindDamageCalc130(mkActor130("cal_m", "卡利班", {
				armor: 0,
				items: [
					mkItem130("sys_hp", "硬点强化", "mech_system", { lid: "ms_hardpoint_reinforcement" }),
					mkItem130("sys_rmj", "高速机动喷口", "mech_system", { lid: "ms_rapid_maneuver_jets" }),
				],
			}));
			const tokCal = mkTok130("t_cal", calMech, 80, 0, 1);
			ctx.game.combat = { id: "c130", started: true, round: 1, turn: 2, combatant: { actor: calMech, token: tokCal.document }, combatants: [{ id: "cb_cal", actor: calMech, token: tokCal.document }] };
			ok(L.previewDamageCalc(calMech, [{ type: "Kinetic", amount: 8 }], {}).hpLoss === 4, "Official P1 #12：硬点强化在己方回合且未缓慢/固定时赋予非热度全伤抗性（8 → 4）");
			await calMech.toggleStatusEffect("slow", { active: true });
			ok(L.previewDamageCalc(calMech, [{ type: "Kinetic", amount: 8 }], {}).hpLoss === 8, "Official P1 #12：硬点强化陷入缓慢时自动失效");
			await calMech.toggleStatusEffect("slow", { active: false });
			await L.executeTalentSheetAction(calMech, "rapidManeuverJets");
			ok(calMech.system.heat.value === 1 && calMech.system.overshield.value === 3 && calMech.statuses.has("flying"), "Official P1 #13：高速机动喷口 1/轮推进赋予 +1 热、+3 护盾与飞行");
			const rwAlly = mkActor130("rw_a", "受损盟友", {});
			const tokRwA = mkTok130("t_rwa", rwAlly, 81, 0, 1);
			await rwAlly.toggleStatusEffect("jammed", { active: true });
			ctx.game.user.targets = new Set([tokRwA]);
			await L.onCreateChatMessage(mkActionCard130(calMech, mkItem130("sys_rw", "反线性时间", "mech_system", { lid: "ms_rewrite" }), "反线性时间"), {}, "u1");
			ok(!rwAlly.statuses.has("jammed") && calMech.statuses.has("jammed") && L.getCombatState(calMech).rewriteTurnsLeft === 2, "Official P1 #14：反线性时间将盟友受扰转移至施放者并倒计时 2 回合");
			await calMech.toggleStatusEffect("jammed", { active: false });
			const lichMech = bindDamageCalc130(mkActor130("lich_m", "巫妖", {
				items: [
					mkItem130("sys_chrono", "错乱年代表", "mech_system", { lid: "ms_unhinge_chronoflow" }),
					mkItem130("sys_didy", "狄律摩斯级NHP", "mech_system", { lid: "ms_didymos_class_nhp" }),
					mkItem130("sys_stay", "死缓", "mech_system", { lid: "ms_stay_of_execution" }),
					mkItem130("sys_tear", "彷徨梦魇", "mech_system", { lid: "ms_tear_firmament" }),
				],
			}));
			const tokLich = mkTok130("t_lich", lichMech, 90, 0, 1);
			const slowFoe = bindDamageCalc130(mkActor130("sl_f", "缓慢术敌机", { type: "npc", armor: 0, hp: 10, maxHp: 10, burn: 3 }));
			const tokSlF = mkTok130("t_slf", slowFoe, 91, 0, -1);
			ctx.canvas.tokens.controlled = [tokSlF];
			rollQueue130.push(2);
			await L.executeCardSave(mkActionCard130(lichMech, lichMech.items[1], "缓慢术"), { key: "sys", path: "system.sys", label: "系统豁免", dc: 12, failStatuses: ["slow"] });
			ok(L.getCombatState(slowFoe).chronoflowSlow === true && L.checkReactionAvailability(slowFoe, { kind: "overwatch", label: "守望" }).ok === false, "Official P1 #15：错乱年代表「缓慢术」禁止目标使用反应");
			await slowFoe.damageCalc({ Kinetic: 2 }, { dmgCtx: { attackerUuid: tokLich.uuid } });
			ok(L.getCombatState(slowFoe).chronoflowSlow === false && !slowFoe.statuses.has("slow"), "Official P1 #15：缓慢术目标受伤后自动解除时间流与缓慢");
			ctx.game.user.targets = new Set([tokSlF]);
			await L.executeCardRider(null, { actor: lichMech }, "didymosTimeSplit");
			const didyFields = tokens130.filter(t => t.document?.flags?.["lancer-cn"]?.didymosField?.originTokenId === tokSlF.id);
			ok(tokSlF.document.hidden === true && didyFields.length === 2, "Official P1 #16：狄律摩斯「时裂」隐藏原棋子并生成 2 片悖论能量场");
			await L.resolveDidymosFieldCollapse(didyFields[0].document, "测试毁坏");
			ok(tokSlF.document.hidden === false && tokens130.filter(t => t.document?.flags?.["lancer-cn"]?.didymosField?.originTokenId === tokSlF.id).length === 0, "Official P1 #16：任一悖论能量场坍缩立即在另一场位合体还原原棋子");
			ctx.game.user.targets = new Set([tokSlF]);
			await L.executeCardRider(null, { actor: lichMech }, "stayWillingTarget");
			ok(L.getCombatState(slowFoe).stayOfExecutionImmune === true && L.previewDamageCalc(slowFoe, [{ type: "Kinetic", amount: 10 }], {}).hpLoss === 0 && L.isStatusImmune(slowFoe, "impaired") === true, "Official P1 #17：死缓冻结期间全伤害与全状态免疫");
			ctx.game.combat = { id: "c130", started: true, round: 2, turn: 0, previous: { combatantId: "cb_slf" }, current: { combatantId: "cb_lich" }, combatants: [{ id: "cb_slf", actor: slowFoe, token: tokSlF.document }, { id: "cb_lich", actor: lichMech, token: tokLich.document }] };
			await L.onUpdateCombatTurnEnd(ctx.game.combat, { round: 2, turn: 0 }, {});
			ok(L.getCombatState(slowFoe).stayOfExecutionImmune === false && L.getCombatState(slowFoe).stayOfExecutionStunned === true && slowFoe.statuses.has("stunned"), "Official P1 #17：死缓时间冻结到期自动转入不可免疫晕眩并暂停燃烧结算");
			await L.setActorStatus(tokSlF.uuid, "stunned", false);
			ok(slowFoe.statuses.has("stunned"), "Official P1 #17：死缓晕眩禁止常规手段提前清除");
			ctx.game.combat = { id: "c130", started: true, round: 3, turn: 0, previous: { combatantId: "cb_slf" }, current: { combatantId: "cb_lich" }, combatants: [{ id: "cb_slf", actor: slowFoe, token: tokSlF.document }, { id: "cb_lich", actor: lichMech, token: tokLich.document }] };
			await L.onUpdateCombatTurnEnd(ctx.game.combat, { round: 3, turn: 0 }, {});
			ok(L.getCombatState(slowFoe).stayOfExecutionStunned === false && !slowFoe.statuses.has("stunned"), "Official P1 #17：死缓晕眩在下一回合结束时自动解除");

			// === 5. 官方补充书 P2 + P3（17 项全覆盖） ===
			// #1 人因故障（PEBCAC：拦截受扰、停层流、清科技效果、科技免疫 2→1→0）
			const pebTarget = mkActor130("peb_t", "层流友军", { items: [mkItem130("nhp_c", "测试NHP", "mech_system", { cascading: true })] });
			const tokPebT = mkTok130("t_pebt", pebTarget, 100, 0, 1);
			await pebTarget.toggleStatusEffect("jammed", { active: true });
			ctx.game.user.targets = new Set([tokPebT]);
			ctx.game.user.isGM = false;
			ok(await steps130.get("initActivationData")({ actor: kiddMech, item: kiddMech.items[2], data: { action: { name: "人因故障", activation: "Quick Tech" } } }, {}) === false, "Official P2 #1：人因故障拦截对受扰目标使用");
			ctx.game.user.isGM = true;
			await pebTarget.toggleStatusEffect("jammed", { active: false });
			await L.setCombatState(pebTarget, { banishActive: true, purifyingCode: { mode: "add", byUuid: tokSpF.uuid, turnsLeft: 1 } });
			await L.onCreateChatMessage(mkActionCard130(kiddMech, kiddMech.items[2], "人因故障"), {}, "u1");
			ok(pebTarget.items[1].system.cascading === false && !L.getCombatState(pebTarget).banishActive && !L.getCombatState(pebTarget).purifyingCode && L.getCombatState(pebTarget).pebcacTechImmuneTurnsLeft === 2, "Official P2 #1：人因故障停止层流、清除科技效果并开启全科技免疫");
			ctx.game.user.targets = new Set([tokPebT]);
			ok(await L.beginBasicAction(kiddMech, "lockon") === false && await L.beginBasicAction(kiddMech, "bolster") === false, "Official P2 #1：人因故障重启免疫期间阻挡锁定与强化");
			const pebTechAtk = { actor: spireFoe, data: { attack_type: "Tech", hit_results: [{ target: tokPebT, hit: true, crit: false }], acc_diff: { base: { accuracy: 0, difficulty: 0 }, targets: [] } } };
			await steps130.get("rollAttacks")(pebTechAtk, {});
			ok(pebTechAtk.data.hit_results[0].hit === false, "Official P2 #1：人因故障重启免疫期间使科技攻击自动失效");

			// #2 万用基板（已在上方验证）
			// #3 锻炉二型副官班组（施工中 → 回合初自动完工 +10 HP → 热阻尼站清燃烧 + 融合装甲包 +1 装甲 + 场景末清理）
			ctx.game.combat = { id: "c130", started: true, round: 1, turn: 0, combatants: [{ id: "cb_kidd", actor: kiddMech, token: tokKidd.document }] };
			const empProj = mkActor130("dep_emp", "炮兵阵地", { type: "deployable", lid: "dep_炮兵阵地", hp: 5, maxHp: 5, ownerUuid: kiddMech.uuid });
			const tokEmpProj = mkTok130("t_empproj", empProj, 102, 0, 1);
			await L.onCoverAuraCreateToken(tokEmpProj.document);
			ok(tokEmpProj.document.getFlag("lancer-cn", "projectPending") === true && L.inferDeployableCoverSpec(tokEmpProj.document) === null, "Official P2 #3：锻炉二型「炮兵阵地」施工期间不提供掩护");
			const tdProj = mkActor130("dep_tdp", "热阻尼站", { type: "deployable", lid: "dep_热阻尼站", hp: 5, maxHp: 5, ownerUuid: kiddMech.uuid });
			const tokTdProj = mkTok130("t_tdproj", tdProj, 104, 0, 1);
			await L.onCoverAuraCreateToken(tokTdProj.document);
			const burnAlly = mkActor130("ba_130", "着火友军", { burn: 4 });
			mkTok130("t_ba130", burnAlly, 105, 0, 1);
			const apProj = mkActor130("dep_app", "装甲包", { type: "deployable", lid: "dep_装甲包", hp: 5, maxHp: 5, ownerUuid: kiddMech.uuid });
			const tokApProj = mkTok130("t_approj", apProj, 0, 1, 1);
			await L.onCoverAuraCreateToken(tokApProj.document);
			ctx.game.combat = { id: "c130", started: true, round: 2, turn: 0, previous: { combatantId: "cb_other" }, current: { combatantId: "cb_kidd" }, combatants: [{ id: "cb_kidd", actor: kiddMech, token: tokKidd.document }] };
			await L.onUpdateCombatTurnEnd(ctx.game.combat, { round: 2, turn: 0 }, {});
			ok(empProj.system.hp.max === 15 && empProj.system.hp.value === 15 && L.inferDeployableCoverSpec(tokEmpProj.document)?.cover === "hard", "Official P2 #3：锻炉二型「炮兵阵地」下回合初自动完工 +10 HP 并激活硬掩护");
			ok(burnAlly.system.burn === 0 && L.isBurnImmune(burnAlly) === true, "Official P2 #3：热阻尼站完工清除爆发 1 内友军全部燃烧并提供燃烧免疫");
			ok(L.renderTalentControlHTML(kiddMech).includes("融合装甲包"), "Official P2 #3：完工后的邻接装甲包在战术栏显示融合按钮");
			await L.executeTalentSheetAction(kiddMech, `fuseArmorPack:${tokApProj.id}`);
			ok(apProj.system.hp.value === 0 && kiddMech.effects.some(e => e.getFlag("lancer-cn", "cpEffectKey") === "forge2_armor_pack"), "Official P2 #3：融合装甲包销毁装置并挂载 +1 装甲场景 ActiveEffect");

			// #4 武备冗余（1-3 抵消武器摧毁 1/全修；4-6 提示不可摧毁；跨场景保留、全修重置）
			const armMech = mkActor130("arm_m", "武备冗余机", { items: [mkItem130("sys_armr", "武备冗余", "mech_system", { lid: "ms_armament_redundancy", tags: [{ lid: "tg_indestructible" }] })] });
			rollQueue130.push(2);
			const secSt1 = { actor: armMech, data: {} };
			await steps130.get("secondaryStructureRoll")(secSt1, {});
			ok(L.getCombatState(armMech).usedArmamentRedundancy === true && secSt1.data.title.includes("武备冗余"), "Official P2 #4：武备冗余在系统创伤 1-3 自动抵消武器摧毁（1/全面维修）");
			rollQueue130.push(5);
			const secSt2 = { actor: armMech, data: {} };
			await steps130.get("secondaryStructureRoll")(secSt2, {});
			ok(secSt2.data.desc.includes("不可摧毁"), "Official P2 #4：武备冗余在系统创伤 4-6 明确提示自身不可摧毁");
			await L.resetSceneTalentState(armMech);
			ok(L.getCombatState(armMech).usedArmamentRedundancy === true, "Official P2 #4：武备冗余消耗标记跨场景保留");
			await L.resetFullRepairTalentState(armMech);
			ok(!L.getCombatState(armMech).usedArmamentRedundancy, "Official P2 #4：全面维修自动重置武备冗余");

			// #5 帝王之眼（记录初始 3 格内敌方不触发；外部敌方入 3 格自动放电并消散）
			const eyeAlly = mkActor130("eye_a", "持眼友军", {});
			const tokEyeA = mkTok130("t_eyea", eyeAlly, 110, 0, 1);
			const eyeInFoe = mkActor130("eye_fi", "初始内敌", { type: "npc" });
			const tokEyeIn = mkTok130("t_eyein", eyeInFoe, 112, 0, -1);
			const eyeOutFoe = mkActor130("eye_fo", "外部来敌", { type: "npc" });
			const tokEyeOut = mkTok130("t_eyeout", eyeOutFoe, 115, 0, -1);
			ctx.game.user.targets = new Set([tokEyeA]);
			await L.onCreateChatMessage(mkActionCard130(empMech, mkItem130("sys_ieye", "帝王之眼", "mech_system", { lid: "ms_the_imperial_eye" }), "帝王之眼"), {}, "u1");
			ok(L.getCombatState(eyeAlly).imperialEyeArmed?.initialInsideIds?.includes(tokEyeIn.id), "Official P2 #5：帝王之眼记录初始就在 3 格内的敌方名单");
			chats130.length = 0;
			await L.onOverwatchTokenUpdate(tokEyeIn.document, { x: 11100, y: 0 }, { _preMoveSnap: { x: 11200, y: 0, elevation: 0 } }, "u1");
			ok(Boolean(L.getCombatState(eyeAlly).imperialEyeArmed), "Official P2 #5：初始在 3 格内的敌方未离开前移动不触发帝王之眼");
			await L.onOverwatchTokenUpdate(tokEyeOut.document, { x: 11300, y: 0 }, { _preMoveSnap: { x: 11500, y: 0, elevation: 0 } }, "u1");
			ok(!L.getCombatState(eyeAlly).imperialEyeArmed && chats130.some(m => m.content.includes("帝王之眼") && m.content.includes("2 穿甲能量")), "Official P2 #5：外部敌方进入 3 格触发帝王之眼放电（2 AP 能量 + 工程豁免）并消散");

			// #6 朔望之证（区域内敌方首击放电 1/回合）
			templates130.push({ id: "ayah_t1", x: 12050, y: 50, distance: 2, flags: { "lancer-cn": { persistent: true, ayahZoneOwnerUuid: tokEmp.uuid, ownerDisposition: 1 } }, getFlag(ns, k) { return this.flags?.[ns]?.[k]; } });
			const ayahFoe = mkActor130("ay_f", "朔望区内敌机", { type: "npc" });
			const tokAyahF = mkTok130("t_ayf", ayahFoe, 120, 0, -1);
			chats130.length = 0;
			await L.onCreateChatMessage(mkAtkMsg130(fabiMech, fabiWpn, [{ uuid: tokAyahF.uuid, hit: true, crit: false }]), {}, "u1");
			ok(L.getCombatState(empMech).usedAyahTurn === true && chats130.some(m => m.content.includes("朔望之证") && m.content.includes("2 穿甲能量")), "Official P2 #6：朔望之证在区域内敌方首次被武器命中时释放 2 AP 能量放电（1/回合）");

			// #7 弹跳利刃 / #8 钉刺充能 / #9 熔炉钳夹
			const ricoCard = L.analyzeCard(mkActionCard130(empMech, mkItem130("sys_rico", "弹跳利刃", "mech_system", { lid: "ms_ricochet_blades" }), "投掷弹跳利刃", "造成2动能伤害。再画出线形3，敏捷豁免否则1d6+3动能伤害。"));
			ok(ricoCard.nonAttackDamage?.damage?.[0]?.val === "2" && ricoCard.weaponRiders?.some(r => r.kind === "ricochetBounce"), "Official P2 #7：弹跳利刃拆分初段 2 动能与二段弹跳敏捷豁免按钮");
			ctx.canvas.tokens.controlled = [tokAyahF];
			rollQueue130.push(2);
			await L.executeCardSave(mkActionCard130(calMech, mkItem130("sys_spike", "钉刺充能", "mech_system", { lid: "ms_spike_charges" }), "钉刺榴弹"), { key: "agi", path: "system.agi", label: "敏捷豁免", dc: 12, failStatuses: [] });
			ok(L.getCombatState(ayahFoe).spikeChargeCount === 1 && L.renderTalentControlHTML(calMech).includes("引爆钉刺榴弹"), "Official P2 #8：钉刺榴弹豁免失败附着目标并在施放者战术栏显示反应引爆按钮");
			chats130.length = 0;
			await L.setCombatState(calMech, { reactionsUsedTurn: 0 });
			calMech.system.action_tracker.reaction = true;
			await L.executeTalentSheetAction(calMech, "spikeDetonateAll");
			ok(!L.getCombatState(ayahFoe).spikeChargeByUuid && chats130.some(m => m.content.includes("钉刺充能") && m.content.includes("1d6+3")), "Official P2 #8：反应引爆钉刺榴弹清除全部附着并发布 1d6+3 动能+击退 3 结算卡");
			await L.onCreateChatMessage(mkActionCard130(calMech, mkItem130("sys_fclamp", "熔炉钳夹", "mech_system", { lid: "ms_forge_clamps" }), "熔炉钳夹"), {}, "u1");
			ok(calMech.statuses.has("immobilized") && L.isStatusImmune(calMech, "prone") === true && L.isCoreSustainedImmobilized(calMech) === true, "Official P2 #9：熔炉钳夹施加受保护固定与伏卧免疫");
			await L.executeTalentSheetAction(calMech, "forgeClampsOff");
			ok(!calMech.statuses.has("immobilized") && L.getCombatState(calMech).forgeClampsActive === false, "Official P2 #9：协定松开熔炉钳夹自动解除固定");

			// #10 献祭（喷射熔渣 + 烧灼穿刺） & #11 净化代码（裂痕_加法 / 裂痕_减法）
			const immoItem = mkItem130("sys_immo", "献祭", "mech_system", { lid: "ms_immolate", type: "Tech" });
			const regBeforeSlag = regions130.length;
			await L.executeCardRider(null, { actor: calMech, attack: { targets: [{ uuid: tokAyahF.uuid, hit: true }] } }, "immolateSlagTerrain");
			ok(regions130.length === regBeforeSlag + 1 && regions130[regions130.length - 1].flags["lancer-cn"].immolateSlagRegion === true, "Official P2 #10：献祭「喷射熔渣」生成爆发 2 熔渣困难区");
			await L.onCreateChatMessage(mkAtkMsg130(calMech, immoItem, [{ uuid: tokAyahF.uuid, hit: true, crit: false }], { isTech: true, invade: true, actionName: "烧灼穿刺" }), {}, "u1");
			ayahFoe.system.burn = 0;
			await L.onOverwatchTokenUpdate(tokAyahF.document, { x: 12400, y: 0 }, { _preMoveSnap: { x: 12000, y: 0, elevation: 0 } }, "u1");
			ok(ayahFoe.system.burn === 6, "Official P2 #10：献祭「烧灼穿刺」主动移动 4 格承受 6 点燃烧上限");
			const puriItem = mkItem130("sys_puri", "净化代码", "mech_system", { lid: "ms_purifying_code", type: "Tech" });
			await L.onCreateChatMessage(mkAtkMsg130(calMech, puriItem, [{ uuid: tokAyahF.uuid, hit: true, crit: false }], { isTech: true, invade: true, actionName: "裂痕_加法" }), {}, "u1");
			chats130.length = 0;
			ctx.game.combat = { id: "c130", started: true, round: 3, turn: 1, previous: { combatantId: "cb_ayf" }, current: { combatantId: "cb_cal" }, combatants: [{ id: "cb_ayf", actor: ayahFoe, token: tokAyahF.document }, { id: "cb_cal", actor: calMech, token: tokCal.document }] };
			await L.onUpdateCombatTurnEnd(ctx.game.combat, { turn: 1 }, {});
			ok(!L.getCombatState(ayahFoe).purifyingCode && chats130.some(m => m.content.includes("裂痕_加法") && m.content.includes("1d6+2")), "Official P2 #11：净化代码「裂痕_加法」在孤立目标回合末催化引爆 1d6+2 AP 爆炸并结束");

			// #12 彷徨梦魇（区域禁反应 + 非施放者回合初系统豁免） & #13 终决机密（受击弹反应瞬移）
			templates130.push({ id: "tear_t1", x: 13050, y: 50, distance: 2, flags: { "lancer-cn": { persistent: true, tearFirmamentOwnerUuid: tokLich.uuid } }, getFlag(ns, k) { return this.flags?.[ns]?.[k]; } });
			const tearFoe = bindDamageCalc130(mkActor130("tf_130", "梦魇区内敌机", { type: "npc", armor: 0, hp: 12, maxHp: 12 }));
			const tokTearF = mkTok130("t_tf130", tearFoe, 130, 0, -1);
			ok(L.checkReactionAvailability(tearFoe, { kind: "overwatch", label: "守望" }).ok === false && L.findTearFirmamentZoneFor(lichMech, tokLich) === null, "Official P2 #12：彷徨梦魇禁止区域内非施放者使用反应（不影响施放者自身）");
			chats130.length = 0;
			ctx.game.combat = { id: "c130", started: true, round: 3, turn: 2, previous: { combatantId: "cb_cal" }, current: { combatantId: "cb_tf" }, combatants: [{ id: "cb_cal", actor: calMech, token: tokCal.document }, { id: "cb_tf", actor: tearFoe, token: tokTearF.document }] };
			await L.onUpdateCombatTurnEnd(ctx.game.combat, { turn: 2 }, {});
			ok(chats130.some(m => m.content.includes("彷徨梦魇") && m.content.includes("系统豁免")), "Official P2 #12：非施放者在彷徨梦魇区域内开始回合自动触发系统豁免卡");
			ctx.game.user.targets = new Set([tokTearF]);
			await L.executeCardRider(null, { actor: lichMech }, "unravelWillingTarget");
			chats130.length = 0;
			await L.setCombatState(lichMech, { reactionsUsedTurn: 0 });
			lichMech.system.action_tracker.reaction = true;
			await tearFoe.damageCalc({ Kinetic: 3 }, { dmgCtx: { attackerUuid: tokCal.uuid } });
			ok(chats130.some(m => m.flags?.["lancer-cn"]?.unravelPrompt?.targetUuid === tokTearF.uuid), "Official P2 #13：终决机密目标受击自动弹出反应瞬移 4 格提示卡");

			// #14 力量总成 I / #15 力量总成 III / #16 铁磁钉壁 / #17 震荡开膛手
			const tokCntTss = tokens130.length;
			await L.executeCardRider(null, { actor: calMech }, "tss1SpawnTerrain");
			ok(tokens130.length === tokCntTss + 1 && L.inferDeployableCoverSpec(tokens130[tokens130.length - 1].document)?.cover === "hard", "Official P2 #14：力量总成套组 I 一键生成大小 1 硬性掩护岩石掩体（10 HP/5 回避）");
			ctx.game.user.targets = new Set([tokTearF]);
			await L.onCreateChatMessage(mkActionCard130(calMech, mkItem130("sys_tss3", "力量总成套组 III", "mech_system", { lid: "ms_total_strength_suite_iii" }), "力量总成套组 III"), {}, "u1");
			ok(tearFoe.statuses.has("prone"), "Official P2 #15：力量总成套组 III 自动结束擒拿并对推动目标施加伏卧");
			const fBar1 = mkActor130("dep_fb1", "铁磁钉壁", { type: "deployable", lid: "dep_铁磁钉壁", hp: 20, maxHp: 20, size: 2, ownerUuid: wwMech.uuid });
			const tokFb1 = mkTok130("t_fb1", fBar1, 140, 0, 1, 2);
			await L.onCoverAuraCreateToken(tokFb1.document);
			ok(tokFb1.document.getFlag("lancer-cn", "barrierPending") === true && L.inferDeployableCoverSpec(tokFb1.document) === null, "Official P3 #16：铁磁钉壁部署当回合未固化不提供硬掩护");
			const fBar2 = mkActor130("dep_fb2", "铁磁钉壁", { type: "deployable", lid: "dep_铁磁钉壁", hp: 20, maxHp: 20, size: 2, ownerUuid: wwMech.uuid });
			const tokFb2 = mkTok130("t_fb2", fBar2, 145, 0, 1, 2);
			await L.onCoverAuraCreateToken(tokFb2.document);
			ok(!tokens130.some(t => t.id === tokFb1.id) && tokens130.some(t => t.id === tokFb2.id), "Official P3 #16：部署新铁磁钉壁自动消解同一部署者的旧屏障（上限 1 道）");
			ctx.game.combat = { id: "c130", started: true, round: 4, turn: 0, previous: { combatantId: "cb_other" }, current: { combatantId: "cb_ww" }, combatants: [{ id: "cb_ww", actor: wwMech, token: tokWw.document }] };
			await L.onUpdateCombatTurnEnd(ctx.game.combat, { round: 4, turn: 0 }, {});
			ok(tokFb2.document.getFlag("lancer-cn", "barrierPending") === false && L.inferDeployableCoverSpec(tokFb2.document)?.cover === "hard", "Official P3 #16：部署者下回合初铁磁钉壁自动固化为硬性掩护");
			chats130.length = 0;
			await L.onOverwatchTokenUpdate(tokTearF.document, { x: 14500, y: 0 }, { _preMoveSnap: { x: 14200, y: 0, elevation: 0 } }, "u1");
			ok(L.getCombatState(tearFoe).usedFerrospikeRound === true && chats130.some(m => m.content.includes("铁磁钉壁") && m.content.includes("1d6 穿甲动能")), "Official P3 #16：移入固化铁磁钉壁空间每轮首次触发 1d6 穿甲动能伤害卡");
			const seisInfo = L.analyzeCard(mkActionCard130(calMech, mkItem130("sys_seis", "震荡开膛手", "mech_system", { lid: "ms_seismic_pulse" }), "震荡开膛手", "区域内角色必须通过机体豁免，否则伏卧；所有物件和地形自动受到10穿甲能量伤害。爆炸波及角色必须通过敏捷豁免，否则受到2d6爆炸伤害；成功则伤害减半。"));
			ok(seisInfo.saves.length === 2 && seisInfo.weaponRiders?.some(r => r.kind === "objectDamage:10:Energy:ap"), "Official P3 #17：震荡开膛手解析双豁免（机体伏卧 + 敏捷 2d6 爆炸减半）并挂载 10 AP 物件能量按钮");

			// 恢复全部全局测试上下文
			ctx.CONFIG.Actor.documentClass = prevLancerActorCls130;
			ctx.game.combat = prevCombat130;
			ctx.canvas = prevCanvas130;
			ctx.game.users = prevUsers130;
			ctx.ChatMessage = prevChat130;
			ctx.game.messages = prevMsgs130;
			ctx.fromUuidSync = prevFromUuid130;
			ctx.game.lancer.flows = prevFlows130;
			ctx.game.lancer.flowSteps = prevFlowSteps130;
			ctx.Roll = prevRoll130;
			ctx.game.user.targets = prevTargets130;
			ctx.game.user.isGM = prevIsGM130;
		}

		// ---- v1.31.0 第三方扩展与专业牌照 126 项全量自动化与共享解析器回归测试（312/312 零遗漏收口）
		{
			const L = ctx.LancerCN;
			const prevCombat131 = ctx.game.combat;
			const prevCanvas131 = ctx.canvas;
			const prevUsers131 = ctx.game.users;
			const prevChat131 = ctx.ChatMessage;
			const prevMsgs131 = ctx.game.messages;
			const prevFromUuid131 = ctx.fromUuidSync;
			const prevFlows131 = ctx.game.lancer.flows;
			const prevFlowSteps131 = ctx.game.lancer.flowSteps;
			const prevRoll131 = ctx.Roll;
			const prevTargets131 = ctx.game.user.targets;
			const prevIsGM131 = ctx.game.user.isGM;
			const prevActorCls131 = ctx.CONFIG.Actor.documentClass;

			const posted131 = [];
			const actorMap131 = new Map();
			const tokenList131 = [];
			ctx.ChatMessage = {
				getSpeaker: ({ actor } = {}) => ({ actor: actor?.id ?? null, alias: actor?.name ?? "" }),
				create: async data => {
					const m = {
						id: `m131_${posted131.length + 1}`,
						...data,
						flags: data.flags ?? {},
						getFlag: (mod, k) => m.flags?.[mod]?.[k],
						setFlag: async (mod, k, v) => { m.flags[mod] = { ...(m.flags[mod] ?? {}), [k]: v }; return m; },
						update: async patch => { Object.assign(m, patch); return m; },
					};
					posted131.push(m);
					return m;
				},
			};
			ctx.game.messages = { contents: posted131, get: id => posted131.find(m => m.id === id) };
			ctx.game.users = { activeGM: { isSelf: true, id: "gm131" } };
			ctx.game.user.isGM = false;
			ctx.game.user.targets = new Set();
			ctx.fromUuidSync = u => actorMap131.get(u) ?? null;
			ctx.canvas = {
				grid: {
					size: 100,
					type: 1,
					getOffset: pt => ({ i: Math.round((pt?.y ?? 0) / 100), j: Math.round((pt?.x ?? 0) / 100) }),
					getCenterPoint: off => ({ x: (off?.j ?? 0) * 100 + 50, y: (off?.i ?? 0) * 100 + 50 }),
					measurePath: pts => {
						const a = pts[0], b = pts[pts.length - 1];
						const dist = Math.max(Math.abs(Math.round(((b?.x ?? 0) - (a?.x ?? 0)) / 100)), Math.abs(Math.round(((b?.y ?? 0) - (a?.y ?? 0)) / 100)));
						return { distance: dist, spaces: dist };
					},
				},
				scene: {
					grid: { size: 100 },
					dimensions: { size: 100 },
					tokens: tokenList131,
					createEmbeddedDocuments: async (_type, docs) => docs.map((d, i) => ({ id: `spawn131_${i}`, ...d })),
					deleteEmbeddedDocuments: async () => [],
				},
				tokens: { placeables: tokenList131, get: id => tokenList131.find(t => t.id === id) },
			};
			let rollQueue131 = [];
			ctx.Roll = class FakeRoll131 {
				constructor(formula) { this.formula = String(formula); this.total = 0; this.terms = []; }
				async evaluate() {
					if (rollQueue131.length) {
						this.total = rollQueue131.shift();
					} else if (/^\d+$/.test(this.formula.trim())) {
						this.total = Number(this.formula.trim());
					} else if (/1d20\s*\+\s*(\d+)/.test(this.formula)) {
						this.total = 12 + Number(this.formula.match(/1d20\s*\+\s*(\d+)/)[1]);
					} else {
						this.total = 4;
					}
					return this;
				}
				async getTooltip() { return ""; }
				async toMessage(data) { return ctx.ChatMessage.create(data ?? {}); }
			};

			const mkActor131 = (id, name, { type = "mech", x = 0, y = 0, disp = 1, size = 1, hp = 12, maxHp = 12, heat = 0, maxHeat = 8, burn = 0, os = 0, grit = 2, repairs = 4, structure = 4, maxStruct = 4, sensor = 10, save = 12, items = [], flags = {}, statuses = [], ownerId = null } = {}) => {
				const stSet = new Set(statuses);
				const flagStore = { "lancer-cn": { combatState: { ...(flags.combatState ?? {}) }, ...flags } };
				const actor = {
					id, uuid: `Actor.${id}`, name, type, isOwner: true,
					is_mech: () => type === "mech",
					is_npc: () => type === "npc",
					is_deployable: () => type === "deployable",
					statuses: stSet,
					items,
					system: {
						size, grit, save, sensor_range: sensor, armor: 1, evasion: 10, edef: 10, speed: 4, hull: 2, agi: 2, sys: 2, eng: 2,
						hp: { value: hp, max: maxHp },
						heat: { value: heat, max: maxHeat },
						burn,
						overshield: { value: os },
						repairs: { value: repairs, max: 4 },
						structure: { value: structure, max: maxStruct },
						statuses: {},
						resistances: {},
						deployer: ownerId ? { value: `Actor.${ownerId}` } : null,
					},
					getFlag: (mod, k) => flagStore[mod]?.[k],
					setFlag: async (mod, k, v) => { flagStore[mod] = { ...(flagStore[mod] ?? {}), [k]: v }; return actor; },
					unsetFlag: async (mod, k) => { if (flagStore[mod]) delete flagStore[mod][k]; return actor; },
					toggleStatusEffect: async (st, { active } = {}) => { if (active) stSet.add(st); else stSet.delete(st); return active; },
					update: async patch => {
						for (const [k, v] of Object.entries(patch)) {
							const segs = k.split(".");
							let cur = actor;
							for (let i = 0; i < segs.length - 1; i++) { cur[segs[i]] = cur[segs[i]] ?? {}; cur = cur[segs[i]]; }
							cur[segs[segs.length - 1]] = v;
						}
						return actor;
					},
				};
				const tokDoc = {
					id: `tok_${id}`, uuid: `Scene.s1.Token.tok_${id}`, name, x: x * 100, y: y * 100, width: size, height: size, elevation: 0, disposition: disp, actor,
					flags: { "lancer-cn": {} },
					getFlag: (mod, k) => tokDoc.flags[mod]?.[k],
					setFlag: async (mod, k, v) => { tokDoc.flags[mod] = { ...(tokDoc.flags[mod] ?? {}), [k]: v }; return tokDoc; },
					update: async patch => { Object.assign(tokDoc, patch); return tokDoc; },
				};
				const tok = { id: tokDoc.id, uuid: tokDoc.uuid, name, x: tokDoc.x, y: tokDoc.y, center: { x: tokDoc.x + 50, y: tokDoc.y + 50 }, document: tokDoc, actor };
				actor.token = tokDoc;
				actorMap131.set(actor.uuid, actor);
				actorMap131.set(tokDoc.uuid, tokDoc);
				tokenList131.push(tok);
				return { actor, tok, tokDoc };
			};
			const mkSys131 = (lid, name, { uses = 2, maxUses = 2, tags = [], actions = [] } = {}) => ({
				id: `it_${lid}`, uuid: `Item.${lid}`, name, type: "mech_system",
				system: { lid, destroyed: false, uses: { value: uses, max: maxUses }, tags, actions },
				update: async patch => {
					if (patch["system.uses.value"] !== undefined) { /* handled below */ }
					for (const [k, v] of Object.entries(patch)) {
						const segs = k.split(".");
						let cur = itObj;
						for (let i = 0; i < segs.length - 1; i++) { cur[segs[i]] = cur[segs[i]] ?? {}; cur = cur[segs[i]]; }
						cur[segs[segs.length - 1]] = v;
					}
					return itObj;
				},
			});
			const mkSysItem = (lid, name, opts = {}) => {
				const it = {
					id: `it_${lid}`, uuid: `Item.${lid}`, name, type: "mech_system",
					system: { lid, destroyed: false, uses: { value: opts.uses ?? 2, max: opts.maxUses ?? 2 }, tags: opts.tags ?? [], actions: opts.actions ?? [] },
					update: async patch => {
						for (const [k, v] of Object.entries(patch)) {
							const segs = k.split(".");
							let cur = it;
							for (let i = 0; i < segs.length - 1; i++) { cur[segs[i]] = cur[segs[i]] ?? {}; cur = cur[segs[i]]; }
							cur[segs[segs.length - 1]] = v;
						}
						return it;
					},
				};
				return it;
			};

			// 1. 共享解析器升级验证（文本自热 / 误报过滤 / 分离伤害 / 自状态 / 豁免拆分 / 动态掩护半径）
			ok(L.extractTextSelfHeat("（3 <b>热度</b>（自身））测试") === "3", "v1.31 解析器：extractTextSelfHeat 识别括号内自热 3");
			ok(L.extractTextSelfHeat("承受 5 热度（自身），建立辉光城") === "5", "v1.31 解析器：extractTextSelfHeat 识别「承受 X 热度（自身）」");
			const sz2Dummy = { system: { size: 2 } };
			ok(L.extractTextSelfHeat("激活时受到等同你的大小 +1 的热度", sz2Dummy) === "3", "v1.31 解析器：extractTextSelfHeat 按体型计算「矿道」掘进 大小+1=3 热度");
			ok(L.parseNonAttackDamage("承受 3 热度（自身），在射程 5 创造空间回声") === null, "v1.31 解析器：伊贝吉协定自热不再误报为敌方伤害按钮");
			ok(L.parseNonAttackDamage("自己受到 1 热度，给予盟友；或者自己受到 3 热度，任选两项") === null, "v1.31 解析器：密特拉协定自热不再误报为敌方伤害按钮");
			const eraDmg = L.parseNonAttackDamage("当你受到近战攻击命中时，攻击者受到 2 爆炸伤害。在擒拿时，以完整动作造成 6 爆炸伤害同时自身离散。", null, { system: { lid: "ms_ch_reactive_armor" } });
			ok(eraDmg?.damage?.length === 1 && eraDmg.damage[0].val === "6" && eraDmg.damage[0].type === "Explosive", "v1.31 解析器：爆破/反应装甲 ERA 完整动作仅提取 6 爆炸（不再误合并 2+6）");
			const shearDmg = L.parseNonAttackDamage("沿方向引爆线形 5：必须通过工程豁免否则受到 2d6 动能伤害（成功减半）。每回合首次穿越它的角色受到 2 穿甲动能伤害。");
			ok(shearDmg?.damage?.length === 1 && shearDmg.damage[0].val === "2d6" && shearDmg.ap === false, "v1.31 解析器：剪切地雷主伤保持 2d6 非穿甲（不被次句 2 AP 污染）");
			const razorDmg = L.parseNonAttackDamage("剃刀地雷：任何非飞行角色穿过该区域每移动 1 空间受到 1 穿甲动能伤害；在该区域伏卧受到 1d6 穿甲动能伤害。");
			ok(razorDmg?.damage?.length === 1 && razorDmg.damage[0].val === "1d6" && razorDmg.ap === true, "v1.31 解析器：剃刀地雷不再合并 1 AP 与 1d6 AP");
			const thornSaves = L.parseSavesInText("自己晕眩至下一回合结束；攻击者受到 4d6 AP 能量伤害，工程豁免失败晕眩，成功受损和缓慢至其下一回合结束。");
			ok(thornSaves.length === 1 && thornSaves[0].failStatuses.includes("stunned") && !thornSaves[0].failStatuses.includes("impaired") && thornSaves[0].passStatuses.includes("impaired") && thornSaves[0].passStatuses.includes("slow"), "v1.31 解析器：尖竹钉「成功受损和缓慢」精确分拆失败晕眩 vs 成功受损+缓慢");
			const usSaves = L.parseSavesInText("迫使他们进行系统豁免；失败则受损直到对方下一回合结束。");
			ok(usSaves.length === 1 && usSaves[0].failStatuses.includes("impaired"), "v1.31 解析器：拒签投降书「；失败则受损」跨分号正确提取受损");
			const ogunSelf = L.selfStatusesIn("你将获得全部伤害的抗性（包括触发的攻击或豁免），并且在你下一回合结束前机体或敏捷豁免或检定不会失败。");
			ok(ogunSelf.auto.length === 5 && ogunSelf.manual.length === 0, "v1.31 解析器：奥贡级 NHP 五种抗性自动归入 auto（不再被「机体或敏捷」降为 manual）");
			const cbnSelf = L.selfStatusesIn("以一个协定，你可完全密封机甲，你会受损但获得燃烧抗性直到你下一回合开始。");
			ok(cbnSelf.auto.includes("impaired") && cbnSelf.auto.includes("resistance_burn"), "v1.31 解析器：CBNRN 密封技术同时提取自受损与燃烧抗性");
			const ventSelf = L.selfStatusesIn("激活该系统时你会缓慢。");
			ok(ventSelf.auto.includes("slow"), "v1.31 解析器：局部灭菌气口提取自缓慢");
			const overgSelf = L.selfStatusesIn("受影响区域内的盟友角色清除锁定，并获得隐形与匿迹直到其下一回合结束。");
			ok(overgSelf.manual.includes("invisible") && overgSelf.manual.includes("hidden"), "v1.31 解析器：蔓生手雷同时识别隐形与匿迹");
			ok(L.isPersistentAoEText("受影响区域内目标的所有攻击 +1 准度，且敌对角色无法匿迹，持续到你下一回合结束。"), "v1.31 解析器：脉冲手雷识别为持久 AoE");
			const smokeDep = mkActor131("sm131", "烟雾发生器", { type: "deployable", x: 1, y: 1 });
			smokeDep.actor.system.lid = "dep_烟雾发生器";
			ok(L.inferDeployableCoverSpec(smokeDep.tokDoc)?.radius === 1, "v1.31 掩护：烟雾发生器初始爆发 1 软掩护");
			await smokeDep.tokDoc.setFlag("lancer-cn", "smokeGenRadius", 3);
			ok(L.inferDeployableCoverSpec(smokeDep.tokDoc)?.radius === 3, "v1.31 掩护：烟雾发生器动态扩张至爆发 3 软掩护");
			const wallDep = mkActor131("cw131", "陶粒墙体", { type: "deployable", x: 2, y: 1 });
			wallDep.actor.system.lid = "dep_陶粒墙体";
			ok(L.inferDeployableCoverSpec(wallDep.tokDoc)?.cover === "hard", "v1.31 掩护：纳米陶粒墙体自动提供硬性掩护");

			// 2. EXT P1/P2/P3 核心机制验证
			const extMech = mkActor131("ext131", "扩展测试机", {
				x: 0, y: 0, disp: 1, heat: 5, maxHeat: 8, burn: 2, grit: 2,
				items: [
					mkSysItem("ms_ext_unsigned_surrender", "拒签投降书"),
					mkSysItem("ms_ext_cbnrn_sealing", "CBNRN 密封技术"),
					mkSysItem("ms_ext_evaporative_cooling_plating", "蒸发冷却镀层"),
					mkSysItem("ms_ext_comet_ew_ecm", "EW/ECM 阵列"),
					mkSysItem("ms_ext_ifrit_entangler", "纠缠约束器"),
					mkSysItem("ms_ext_wodeng_giant_bag", "巨质包"),
					mkSysItem("ms_ext_agrippa_optimizer", "系统优化程序"),
					mkSysItem("ms_ext_agrippa_parvati", "帕尔瓦蒂级 NHP"),
				],
			});
			const enemy131 = mkActor131("en131", "敌方测试机", { x: 2, y: 0, disp: -1, hp: 10, maxHp: 10, statuses: ["lockon"] });
			const ally131 = mkActor131("al131", "友方测试机", { x: 1, y: 0, disp: 1, hp: 10, maxHp: 10 });
			ok(L.isDangerousTerrainIgnoredFor(extMech.actor) === true, "EXT P1：CBNRN 密封技术被动忽略危险地形");
			await extMech.actor.setFlag("lancer-cn", "combatState", { unsignedSurrenderActive: true });
			ok(L.isCoreSustainedImmobilized(extMech.actor) === true && L.isStatusImmune(extMech.actor, "prone") === true && L.isImmuneToForcedMove(extMech.actor) === true, "EXT P1：拒签投降书受保护固定且免疫伏卧与强制移动");
			const evapPrev = L.previewDamageCalc(extMech.actor, [{ type: "Heat", amount: 3 }], { dmgCtx: { attackerUuid: enemy131.actor.uuid } });
			ok(evapPrev.heatGain === 2, `EXT P1：蒸发冷却镀层被动减少 1 点外部热度（3→${evapPrev.heatGain}）`);
			const evapMin = L.previewDamageCalc(extMech.actor, [{ type: "Heat", amount: 1 }], { dmgCtx: { attackerUuid: enemy131.actor.uuid } });
			ok(evapMin.heatGain === 1, "EXT P1：蒸发冷却镀层外部热度最低保留 1 点");
			ok(L.findEwEcmReactor(enemy131.actor, [{ uuid: ally131.tokDoc.uuid }])?.id === "ext131", "EXT P1：EW/ECM 阵列识别锁定敌对攻击盟友并触发预示警报");
			await extMech.actor.setFlag("lancer-cn", "combatState", { mobiusAnchorTargetUuid: enemy131.actor.uuid });
			await enemy131.actor.setFlag("lancer-cn", "combatState", { mobiusAnchorByUuid: extMech.actor.uuid, mobiusAnchorDc: 12 });
			enemy131.actor.statuses.add("immobilized");
			await L.breakMobiusAnchorByCaster(extMech.actor, "测试移动");
			ok(!enemy131.actor.getFlag("lancer-cn", "combatState")?.mobiusAnchorByUuid && !enemy131.actor.statuses.has("immobilized"), "EXT P1：莫比乌斯锚定在施放者移动/攻击时自动解除目标固定");

			// 3. CH P1/P2 核心机制验证
			const chMech = mkActor131("ch131", "战车测试机", {
				x: 5, y: 0, disp: 1, grit: 2,
				items: [
					mkSysItem("ms_ch_fold_carbine", "可部署侦察卡宾枪"),
					mkSysItem("ms_ch_geometry", "可变几何机体"),
					mkSysItem("ms_ch_reactive_armor", "爆破/反应装甲（ERA）分层"),
					mkSysItem("ms_ch_ogun", "奥贡级 NHP"),
					mkSysItem("ms_ch_ecm", "ECM 发射器"),
					mkSysItem("ms_ch_adaptive_coating", "视合适应性涂装"),
					mkSysItem("ms_ch_swallow", "浸吞模块"),
				],
			});
			const vCarb = L.buildVirtualFoldCarbineItem(chMech.actor);
			ok(vCarb.type === "mech_weapon" && vCarb.system.size === "Main" && vCarb.currentProfile().type === "CQB" && vCarb.currentProfile().range[0].val === 8 && vCarb.currentProfile().damage[0].val === "1d6+1", "CH P1：可部署侦察卡宾枪生成虚拟主型 CQB 武器（射程 8 · 1d6+1 动能）");
			await chMech.actor.setFlag("lancer-cn", "combatState", { chOgunTurnsLeft: 2, chEcmTurnsLeft: 2, chGeometryMode: "braced" });
			const ogunPrev = L.previewDamageCalc(chMech.actor, [{ type: "Kinetic", amount: 10 }, { type: "Heat", amount: 4 }], { ap: true });
			ok(ogunPrev.hpLoss === 5 && ogunPrev.heatGain === 2, `CH P1：奥贡级 NHP 钢铁之主赋予全伤害（含热度）抗性（HP ${ogunPrev.hpLoss} / 热 ${ogunPrev.heatGain}）`);
			ok(L.isCoreSustainedSlow(chMech.actor) === true, "CH P1：可变几何机体稳固形态维持受保护缓慢");
			ok(L.isInsideChEcmBurst(chMech.actor, chMech.tok) === true, "CH P1：ECM 发射器爆发 1 区域激活判定生效");
			await enemy131.actor.setFlag("lancer-cn", "combatState", { chFlytrapByUuid: chMech.actor.uuid, chFlytrapDc: 12 });
			ok(L.isStatusImmune(enemy131.actor, "invisible") === true && L.isStatusImmune(enemy131.actor, "hidden") === true, "CH P1：捕蝇夹示踪感染阻止目标进入隐形与匿迹");

			// 4. K/KCA P1/P2 核心机制验证
			const kkMech = mkActor131("kk131", "骑士测试机", {
				x: 1, y: 1, disp: 1, grit: 2,
				items: [
					mkSysItem("ms_kkca_transdomain_plating", "跨域镀层"),
					mkSysItem("ms_kkca_rps_fools_guard", "RPS：愚人卫士"),
					mkSysItem("ms_kkca_emergency_laminate", "紧急层板"),
				],
			});
			await kkMech.actor.setFlag("lancer-cn", "combatState", { kkcaTransdomainActive: true, kkcaEmergencyLaminateActive: true });
			kkMech.actor.system.overshield.value = 4;
			ok(L.isStatusImmune(kkMech.actor, "impaired") === true, "KKCA P1：紧急层板持盾期间免疫受损");
			ok(L.findTransdomainGuard([{ uuid: ally131.tokDoc.uuid }], enemy131.actor)?.guard?.id === "kk131", "KKCA P1：跨域镀层识别邻接盟友受击并触发 4+ 转火护卫");
			const engEn = mkActor131("enfg131", "交战敌机", { x: 1, y: 2, disp: -1 });
			ok(L.isEnemyLockedByFoolsGuard(engEn.actor, ally131.actor) === true, "KKCA P1：RPS 愚人卫士压制交战敌方使其无法对其他盟友发动守望");
			await engEn.actor.setFlag("lancer-cn", "combatState", { kkcaSuppressionNoReactTurnsLeft: 2 });
			ok(Boolean(L.hasReactionSuppressionFromThirdParty(engEn.actor)), "KKCA P2：抑制榴弹压制目标反应与协定");

			// 5. PI-OF P1/P2/P3 核心机制验证
			const piofMech = mkActor131("pi131", "开拓测试机", {
				x: 10, y: 0, disp: 1, grit: 2,
				items: [
					mkSysItem("ms_piof_tt7_snowblind", "TT.7 雪盲"),
					mkSysItem("ms_piof_all_terrain_muscle", "全地形合成肌"),
					mkSysItem("ms_piof_damping_pump_alloy", "阻尼泵合金"),
				],
			});
			const piNear = mkActor131("pin131", "雪盲区内机甲", { x: 11, y: 0, disp: 1 });
			await piofMech.actor.setFlag("lancer-cn", "combatState", { snowblindActive: true, piofCeramicShieldActive: true });
			piofMech.actor.system.overshield.value = 6;
			ok(L.isInsideSnowblindField(piNear.actor, piNear.tok) === true && Boolean(L.techActionBlockReason(piNear.actor)) && Boolean(L.techTargetImmuneReason(piNear.actor)), "PI-OF P1：TT.7 雪盲爆发 2 阻止科技动作并赋予科技目标免疫");
			ok(L.isStatusImmune(piofMech.actor, "prone") === true && L.isImmuneToForcedMove(piofMech.actor) === true, "PI-OF P1：陶制外层涂料持盾期间免疫伏卧与强制移动");
			const atPrev = L.previewDamageCalc(piofMech.actor, [{ type: "Kinetic", amount: 5 }], { ap: true, dmgCtx: { isDangerousTerrain: true } });
			ok(atPrev.overshieldUsed === 3 && atPrev.hpLoss === 0, `PI-OF P2：全地形合成肌赋予危险地形伤害抗性（5→3 护盾承伤，实际 os=${atPrev.overshieldUsed} hp=${atPrev.hpLoss}）`);
			const dampPrev = L.previewDamageCalc(piofMech.actor, [{ type: "Kinetic", amount: 8 }], { dmgCtx: { dampingNegate: true } });
			ok(dampPrev.hpLoss === 0 && dampPrev.overshieldUsed === 0, "PI-OF P1：阻尼泵合金泥浆盾构完全抵消伤害");
			await piNear.actor.setFlag("lancer-cn", "combatState", { piofLeechByUuid: piofMech.actor.uuid, piofLeechDc: 12 });
			const leechGranted = await L.applyOvershieldCompat(piNear.actor, 5);
			ok(leechGranted === false && piNear.actor.system.overshield.value === 0, "PI-OF P1：水蛭地雷附着阻止目标获得任何护盾");
			// 斯卡蒂深度冻结破盾自动解固定与受扰
			await piNear.actor.setFlag("lancer-cn", "combatState", { piofSkadiFreezeByUuid: piofMech.actor.uuid, piofSkadiFreezeDc: 12 });
			piNear.actor.statuses.add("immobilized");
			piNear.actor.statuses.add("jammed");
			await L.handleOvershieldDepletion(piNear.actor, 10, 0);
			ok(!piNear.actor.statuses.has("immobilized") && !piNear.actor.statuses.has("jammed") && !piNear.actor.getFlag("lancer-cn", "combatState")?.piofSkadiFreezeByUuid, "PI-OF P1：斯卡蒂级 NHP 深度冻结在 10 护盾归零时自动破冰解除固定与受扰");
			// 弹簧锁播种机爆发 2 抑制危险地形
			const seederDep = mkActor131("sd131", "弹簧锁播种机", { type: "deployable", x: 11, y: 1, disp: 1 });
			seederDep.actor.system.lid = "dep_弹簧锁播种机";
			ok(L.isDangerousTerrainIgnoredFor(piNear.actor, piNear.tok) === true, "PI-OF P3：弹簧锁播种机爆发 2 抑制危险地形效果");

			// 6. 专业牌照 PL P1/P2/P3 核心机制验证
			const plMech = mkActor131("pl131", "专业牌照测试机", {
				x: 20, y: 0, disp: 1, heat: 3, maxHeat: 8, grit: 2,
				items: [
					mkSysItem("ms_pl_fcs_relay", "FCS 战术网络中继"),
					mkSysItem("ms_pl_coolwind", "“凉风”温控器"),
					mkSysItem("ms_pl_kkca_guard", "「代誓」守护铠"),
					mkSysItem("ms_pl_gravity_vane", "重力风向标"),
				],
			});
			const plAlly = mkActor131("pla131", "专业牌照盟友", { x: 21, y: 0, disp: 1, heat: 4, maxHeat: 8 });
			const adsDep = mkActor131("ads131", "主动防御系统", { type: "deployable", x: 20, y: 1, disp: 1 });
			adsDep.actor.system.lid = "dep_主动防御系统";
			const wtDep = mkActor131("wt131", "天候塔", { type: "deployable", x: 21, y: 1, disp: 1 });
			wtDep.actor.system.lid = "dep_天候塔";
			await wtDep.tokDoc.setFlag("lancer-cn", "weatherMode", "condense");
			const banDep = mkActor131("bn131", "家徽纹章旗", { type: "deployable", x: 20, y: 2, disp: 1 });
			banDep.actor.system.lid = "dep_家徽纹章旗";
			ok(L.isAllyInActiveDefenseField(plAlly.actor, plAlly.tok) === true, "PL P1：主动防御系统爆发 2 覆盖盟友拦截场");
			ok(L.findWeatherTowerAffecting(plAlly.tok)[0]?.mode === "condense", "PL P1：天候塔爆发 3 读取当前天候模式（冷凝）");
			ok(Boolean(L.isAllyInKkcaBannerBurst(plAlly.actor, plAlly.tok)), "PL P1：家徽纹章旗爆发 2 覆盖盟友抗控光环");
			ok(L.findPlGuardInterceptor(plAlly.actor)?.id === "pl131", "PL P1：「代誓」守护铠识别射程 5 内受击盟友可拦截");
			await L.triggerPlFcsRelayOnLockonConsumed(plMech.actor);
			ok((Number(plAlly.actor.getFlag("lancer-cn", "combatState")?.plFcsNextAccTurnsLeft) || 0) === 2, "PL P1：FCS 战术网络中继在消耗锁定时 1/轮向感应内盟友赋予 +1 准度");
			await plMech.actor.setFlag("lancer-cn", "combatState", { plGravityVaneActive: true });
			ok(Boolean(L.techActionBlockReason(plMech.actor)), "PL P2：重力风向标激活期间阻止科技动作");
			// 静态零遗漏校验：确认 126 个第三方扩展与专业牌照机甲系统 LID 全部显式覆盖于 lancer-cn.mjs
			const mjsSrc131 = fs.readFileSync(path.join(ROOT, "source/fvtt/module/scripts/lancer-cn.mjs"), "utf8");
			const expectedTp126 = [
				"ms_ext_informant_vald","ms_ext_curtain_aem","ms_ext_anti_surveillance","ms_ext_needle_and_thread","ms_ext_fallen_mask",
				"ms_ext_unsigned_surrender","ms_ext_cbnrn_sealing","ms_ext_gas_grenade_dispenser","ms_ext_local_sterilization_vent","ms_ext_bloodhound_sniffer",
				"ms_ext_thresher_drone","ms_ext_jump_drive","ms_ext_boarding_rail","ms_ext_lens_codex","ms_ext_sonic_explosives","ms_ext_insight_proto_mind",
				"ms_ext_judas_exploit","ms_ext_radiant_plume","ms_ext_iridescent_holoscales","ms_ext_flame_retardant_unit","ms_ext_ionizing_explosives",
				"ms_ext_em_induction_welder","ms_ext_evaporative_cooling_plating","ms_ext_offering_arrow","ms_ext_wodeng_turret_mount","ms_ext_wodeng_giant_bag",
				"ms_ext_wodeng_counterfire","ms_ext_comet_sabr","ms_ext_comet_white_star","ms_ext_comet_ew_ecm","ms_ext_ifrit_threader","ms_ext_ifrit_entangler",
				"ms_ext_ifrit_superflow","ms_ext_ifrit_ivan","ms_ext_agrippa_tower","ms_ext_agrippa_crane","ms_ext_agrippa_optimizer","ms_ext_agrippa_parvati",
				"ms_ext_demolitions_toolkit","ms_ch_skates","ms_ch_fold_carbine","ms_ch_geometry","ms_ch_reactive_armor","ms_ch_repair_pipeline","ms_ch_ogun",
				"ms_ch_saboteur","ms_ch_ecm","ms_ch_flytrap","ms_ch_thorn","ms_ch_cascade_collapse","ms_ch_falling_star","ms_ch_serpent_fang","ms_ch_swallow",
				"ms_ch_shatter_palm","ms_ch_shield_array","ms_ch_evasive_array","ms_ch_arcturus","ms_ch_holo_bombs","ms_ch_adaptive_coating","ms_ch_nightjar",
				"ms_ch_echo_mirage","ms_kkca_cricket_art_2","ms_kkca_trickster_kit","ms_kkca_archer_companion","ms_kkca_emergency_laminate",
				"ms_kkca_transdomain_plating","ms_kkca_suppression_explosives","ms_kkca_pankration_gambit","ms_kkca_bulwark_engine","ms_kkca_babieca_mount",
				"ms_kkca_rps_fools_guard","ms_kkca_rps_chariot_guard","ms_kkca_rps_world_guard","ms_kkca_valkyrie_weave","ms_kkca_emergency_shunt",
				"ms_kkca_aurora_aegis","ms_piof_overgrowth_explosives","ms_piof_tt7_snowblind","ms_piof_greenbath_kit","ms_piof_carbon_steel_autosaw",
				"ms_piof_ghillie_cloak","ms_piof_overgrowth_charges","ms_piof_smoke_generator","ms_piof_trap_explosives","ms_piof_tt6_strongman",
				"ms_piof_viper_drone","ms_piof_parvati_nhp","ms_piof_cherenkov_manifold","ms_piof_cicada_chatter","ms_piof_shock_explosives",
				"ms_piof_grease_explosives","ms_piof_mercury_nhp","ms_piof_all_terrain_muscle","ms_piof_spike_driver","ms_piof_seismic_explosives",
				"ms_piof_frost_explosives","ms_piof_springlock_seeder","ms_piof_avalanche_charge","ms_piof_skadi_nhp","ms_piof_damping_pump_alloy",
				"ms_piof_amphora_drone","ms_piof_resupply_explosives","ms_piof_ceramic_coating","ms_piof_nano_ceramsite","ms_pl_sentry_drone",
				"ms_pl_active_defense","ms_pl_fcs_relay","ms_pl_mitra","ms_pl_atg_bombs","ms_pl_coolwind","ms_pl_hsc","ms_pl_tazo_worm","ms_pl_disgust_reflex",
				"ms_pl_scan_bombs","ms_pl_self_bridge","ms_pl_ontological_pulse","ms_pl_gravity_vane","ms_pl_tactical_belt","ms_pl_weapon_pod",
				"ms_pl_piof_workbench","ms_pl_piof_tunnel","ms_pl_piof_weather","ms_pl_kkca_banner","ms_pl_kkca_challenge","ms_pl_kkca_guard","ms_pl_kkca_triumph",
			];
			const missingTp = expectedTp126.filter(id => !mjsSrc131.includes(id));
			ok(expectedTp126.length === 126 && missingTp.length === 0, `v1.31.0 全量零遗漏：全部 126 项第三方与专业牌照机甲系统均已显式覆盖（缺失：${missingTp.join(", ") || "无"}）`);

			ctx.CONFIG.Actor.documentClass = prevActorCls131;
			ctx.game.combat = prevCombat131;
			ctx.canvas = prevCanvas131;
			ctx.game.users = prevUsers131;
			ctx.ChatMessage = prevChat131;
			ctx.game.messages = prevMsgs131;
			ctx.fromUuidSync = prevFromUuid131;
			ctx.game.lancer.flows = prevFlows131;
			ctx.game.lancer.flowSteps = prevFlowSteps131;
			ctx.Roll = prevRoll131;
			ctx.game.user.targets = prevTargets131;
			ctx.game.user.isGM = prevIsGM131;
		}

		// ---- v1.32.0 武器自动化阶段 1 全量回归测试（底座 B1-B11 + 17/17 武器改装 + 8/8 步战武器 + 核心规则书 85/85 武器）
		{
			const L = ctx.LancerCN;
			const prevCombat132 = ctx.game.combat;
			const prevCanvas132 = ctx.canvas;
			const prevUsers132 = ctx.game.users;
			const prevChat132 = ctx.ChatMessage;
			const prevMsgs132 = ctx.game.messages;
			const prevFromUuid132 = ctx.fromUuidSync;
			const prevFlows132 = ctx.game.lancer.flows;
			const prevFlowSteps132 = ctx.game.lancer.flowSteps;
			const prevRoll132 = ctx.Roll;
			const prevTargets132 = ctx.game.user.targets;
			const prevIsGM132 = ctx.game.user.isGM;

			const posted132 = [];
			const actorMap132 = new Map();
			const tokenList132 = [];
			const regions132 = [];
			ctx.ChatMessage = {
				getSpeaker: ({ actor } = {}) => ({ actor: actor?.id ?? null, alias: actor?.name ?? "" }),
				create: async data => {
					const m = {
						id: `m132_${posted132.length + 1}`,
						...data,
						flags: data.flags ?? {},
						getFlag: (mod, k) => m.flags?.[mod]?.[k],
						setFlag: async (mod, k, v) => { m.flags[mod] = { ...(m.flags[mod] ?? {}), [k]: v }; return m; },
						update: async patch => { Object.assign(m, patch); return m; },
					};
					posted132.push(m);
					return m;
				},
			};
			ctx.game.messages = { contents: posted132, get: id => posted132.find(m => m.id === id) };
			ctx.game.users = { activeGM: { isSelf: true, id: "gm132" } };
			ctx.game.user.isGM = false;
			ctx.game.user.targets = new Set();
			ctx.fromUuidSync = u => actorMap132.get(u) ?? null;
			ctx.canvas = {
				grid: {
					size: 100,
					type: 1,
					getOffset: pt => ({ i: Math.round((pt?.y ?? 0) / 100), j: Math.round((pt?.x ?? 0) / 100) }),
					getCenterPoint: off => ({ x: (off?.j ?? 0) * 100 + 50, y: (off?.i ?? 0) * 100 + 50 }),
					measurePath: pts => {
						const a = pts[0], b = pts[pts.length - 1];
						const dist = Math.max(Math.abs(Math.round(((b?.x ?? 0) - (a?.x ?? 0)) / 100)), Math.abs(Math.round(((b?.y ?? 0) - (a?.y ?? 0)) / 100)));
						return { distance: dist, spaces: dist };
					},
				},
				scene: {
					grid: { size: 100 },
					dimensions: { size: 100 },
					tokens: tokenList132,
					regions: regions132,
					createEmbeddedDocuments: async (type, docs) => {
						const created = docs.map((d, i) => ({ id: `${type}132_${regions132.length + i + 1}`, ...d, setFlag: async (mod, k, v) => { d.flags = d.flags ?? {}; d.flags[mod] = { ...(d.flags[mod] ?? {}), [k]: v }; } }));
						if (type === "Region") regions132.push(...created);
						return created;
					},
					deleteEmbeddedDocuments: async (type, ids) => {
						if (type === "Region") {
							for (let i = regions132.length - 1; i >= 0; i--) {
								if (ids.includes(regions132[i].id)) regions132.splice(i, 1);
							}
						}
						return ids;
					},
				},
				tokens: { placeables: tokenList132, get: id => tokenList132.find(t => t.id === id), controlled: [] },
			};
			let rollQueue132 = [];
			ctx.Roll = class FakeRoll132 {
				constructor(formula) { this.formula = String(formula); this.total = 0; this.terms = [{ faces: 6, results: [{ result: 4, active: true }] }]; }
				async evaluate() {
					if (rollQueue132.length) {
						this.total = rollQueue132.shift();
					} else if (/^\d+$/.test(this.formula.trim())) {
						this.total = Number(this.formula.trim());
					} else if (/1d3\s*\+\s*1/i.test(this.formula)) {
						this.total = 3;
					} else if (/1d20/i.test(this.formula)) {
						this.total = 12;
					} else {
						this.total = 4;
					}
					return this;
				}
				async getTooltip() { return ""; }
				async toMessage(data) { return ctx.ChatMessage.create(data ?? {}); }
			};

			const mkWeapon132 = (id, lid, name, {
				type = "mech_weapon",
				size = "Main",
				weaponType = "Rifle",
				damage = [{ type: "Kinetic", val: "1d6" }],
				range = [{ type: "Range", val: 10 }],
				tags = [],
				all_tags = null,
				profiles = null,
				selected_profile_index = 0,
				loaded = true,
				uses = null,
				mod = null,
				effect = "",
				on_hit = "",
				on_attack = "",
				on_crit = "",
				actions = [],
				skirmishable = true,
				no_attack = false,
				destroyed = false,
				actor = null,
			} = {}) => {
				const w = {
					id,
					uuid: `Item.${id}`,
					name,
					type,
					actor,
					parent: actor,
					is_mech_weapon: () => type === "mech_weapon",
					is_pilot_weapon: () => type === "pilot_weapon",
					isLimited: () => Boolean(uses !== null || tags.some(t => t?.lid === "tg_limited" || t?.is_limited)),
					getTags: () => (profiles ? (profiles[w.system.selected_profile_index]?.tags ?? []) : tags),
					system: {
						lid,
						size,
						type: weaponType,
						damage,
						range,
						tags,
						...(all_tags ? { all_tags } : {}),
						...(profiles ? { profiles, selected_profile_index } : {}),
						active_profile: profiles ? profiles[selected_profile_index] : { type: weaponType, damage, range, tags, effect, on_hit, on_attack, on_crit, actions, skirmishable, no_attack },
						loaded,
						...(uses !== null ? { uses } : {}),
						...(mod ? { mod } : {}),
						effect,
						on_hit,
						on_attack,
						on_crit,
						actions,
						skirmishable,
						no_attack,
						destroyed,
					},
					update: async patch => {
						for (const [k, v] of Object.entries(patch)) {
							const clean = k.replace(/^system\./, "");
							if (clean === "uses.value") {
								if (typeof w.system.uses === "object" && w.system.uses) w.system.uses.value = v;
								else w.system.uses = v;
							} else {
								w.system[clean] = v;
							}
						}
						if (profiles && w.system.profiles[w.system.selected_profile_index]) {
							w.system.active_profile = w.system.profiles[w.system.selected_profile_index];
						}
						return w;
					},
				};
				if (mod && typeof mod === "object") mod.parent = w;
				actorMap132.set(w.uuid, w);
				return w;
			};

			const mkActor132 = (id, name, {
				type = "mech",
				frameLid = "mf_standard_pattern_i_everest",
				x = 0,
				y = 0,
				disp = 1,
				hp = 12,
				maxHp = 12,
				heat = 0,
				maxHeat = 6,
				burn = 0,
				repairs = 4,
				evasion = 10,
				edef = 10,
				save = 12,
				grit = 2,
				items = [],
				statuses = [],
				flags = {},
				pilot = null,
				activeMech = null,
				owner = null,
			} = {}) => {
				const stSet = new Set(statuses);
				const flagStore = { "lancer-cn": { combatState: { ...(flags.combatState ?? {}) }, ...flags } };
				const heatWriteLog = [];
				const actor = {
					id,
					uuid: `Actor.${id}`,
					name,
					type,
					isOwner: true,
					is_mech: () => type === "mech",
					is_pilot: () => type === "pilot",
					is_npc: () => type === "npc",
					is_deployable: () => type === "deployable",
					statuses: stSet,
					items: [],
					heatWriteLog,
					system: {
						hp: { value: hp, max: maxHp },
						heat: { value: heat, max: maxHeat },
						burn,
						repairs: { value: repairs, max: 4 },
						evasion,
						edef,
						save,
						grit,
						hull: 0,
						agi: 0,
						sys: 0,
						eng: 0,
						armor: 0,
						sensor_range: 10,
						resistances: { kinetic: false, energy: false, explosive: false, heat: false, burn: false },
						statuses: { impaired: stSet.has("impaired"), jammed: stSet.has("jammed"), stunned: stSet.has("stunned"), exposed: stSet.has("exposed"), dangerzone: stSet.has("dangerzone"), slow: stSet.has("slow") },
						action_tracker: { reaction: true },
						loadout: { frame: { value: { system: { lid: frameLid } } }, weapon_mounts: [] },
						...(pilot ? { pilot: { value: pilot } } : {}),
						...(activeMech ? { active_mech: { value: activeMech } } : {}),
						...(owner ? { owner } : {}),
					},
					getFlag: (mod, k) => flagStore[mod]?.[k],
					setFlag: async (mod, k, v) => { flagStore[mod] = { ...(flagStore[mod] ?? {}), [k]: v }; return actor; },
					unsetFlag: async (mod, k) => { if (flagStore[mod]) delete flagStore[mod][k]; return actor; },
					toggleStatusEffect: async (st, { active } = {}) => {
						const want = active !== undefined ? Boolean(active) : !stSet.has(st);
						if (want) stSet.add(st); else stSet.delete(st);
						if (st in actor.system.statuses) actor.system.statuses[st] = want;
						return want;
					},
					update: async patch => {
						for (const [k, v] of Object.entries(patch)) {
							if (k === "system.heat.value") {
								heatWriteLog.push(v);
								actor.system.heat.value = v;
							} else if (k === "system.hp.value") actor.system.hp.value = v;
							else if (k === "system.repairs.value") actor.system.repairs.value = v;
							else if (k === "system.burn") actor.system.burn = v;
							else if (k === "system.overshield.value") actor.system.overshield = { value: v };
						}
						return actor;
					},
					getActiveTokens: () => [tok],
				};
				for (const it of items) {
					it.actor = actor;
					it.parent = actor;
					actor.items.push(it);
				}
				actor.items.get = iid => actor.items.find(i => i.id === iid);
				const tok = {
					id: `tok_${id}`,
					name,
					actor,
					x: x * 100,
					y: y * 100,
					center: { x: x * 100 + 50, y: y * 100 + 50 },
					visible: true,
					document: {
						id: `tok_${id}`,
						uuid: `Scene.s1.Token.tok_${id}`,
						name,
						actor,
						x: x * 100,
						y: y * 100,
						disposition: disp,
						hidden: false,
						actorId: id,
						getOccupiedGridSpaceOffsets: () => [{ i: y, j: x }],
					},
				};
				actor.token = tok.document;
				tok.document.object = tok;
				actorMap132.set(actor.uuid, actor);
				actorMap132.set(tok.document.uuid, tok.document);
				tokenList132.push(tok);
				return { actor, tok };
			};

			const mkMsg132 = ({ actor, item = null, targets = [], flags = {}, content = "", isAttack = true } = {}) => {
				const mFlags = {
					lancer: isAttack
						? { attackData: { attackerUuid: actor?.uuid, attackerItemUuid: item?.uuid, targets } }
						: { actionData: { actorUuid: actor?.uuid, itemUuid: item?.uuid } },
					"lancer-cn": { ...flags },
				};
				const m = {
					id: `msg132_${posted132.length + 1}`,
					isAuthor: true,
					content,
					speaker: { actor: actor?.id },
					flags: mFlags,
					getFlag: (mod, k) => mFlags[mod]?.[k],
					setFlag: async (mod, k, v) => { mFlags[mod] = { ...(mFlags[mod] ?? {}), [k]: v }; return m; },
				};
				posted132.push(m);
				return m;
			};

			ctx.game.combat = { id: "c132", started: true, round: 1, turn: 0, combatants: [] };
			const steps132 = new Map([
				["checkWeaponLoaded", async state => {
					if (state?.item?.system?.loaded === false) return false;
					return true;
				}],
				["checkItemLimited", async state => {
					const u = state?.item?.system?.uses;
					const cur = typeof u === "object" && u ? Number(u.value) : Number(u);
					if (Number.isFinite(cur) && cur <= 0) return false;
					return true;
				}],
				["applySelfHeat", async state => {
					const sh = Number(state?.data?.self_heat ?? 2);
					if (state?.actor?.update) await state.actor.update({ "system.heat.value": (Number(state.actor.system?.heat?.value) || 0) + sh });
					return true;
				}],
				["initAttackData", async () => true],
				["rollAttacks", async () => true],
				["setDamageTags", async () => true],
				["showDamageHUD", async () => true],
				["rollReliable", async () => true],
				["rollNormalDamage", async () => true],
				["rollCritDamage", async () => true],
				["printAttackCard", async () => true],
				["printDamageCard", async () => true],
				["updateItemAfterAction", async () => true],
			]);
			ctx.game.lancer.flowSteps = steps132;
			ctx.game.lancer.flows = new Map([
				["DamageRollFlow", class FakeDmg132 {
					constructor(uuid, data) { this.actor = ctx.fromUuidSync(uuid); this.state = { actor: this.actor, data: { ...data } }; }
					async begin() { return true; }
				}],
			]);
			L.patchLancerFlows();

			// 1. B1: runWithPreResistedHeat 在写入 system.heat.value 前抢先热度抗性减半（不写超限裸热度、不触发假过热）
			{
				const { actor: resMech } = mkActor132("m132_b1", "抗热机", { heat: 5, maxHeat: 6, statuses: ["resistance_heat"] });
				await L.runWithPreResistedHeat(resMech, async () => {
					await resMech.update({ "system.heat.value": 7 });
				});
				ok(resMech.system.heat.value === 6, `B1 热度抗性抢先减半：5 + ceil(2/2) 应直接写入 6（实际 ${resMech.system.heat.value}）`);
				ok(!resMech.heatWriteLog.includes(7), `B1 写入日志绝不出现超限裸值 7（日志：${resMech.heatWriteLog.join(",")}）`);
			}

			// 2. B2: 多档案武器 weaponAllTagsOf 不再从 system.all_tags 串入未选档案的标签（攻城炮直射模式不漏装填/重火器）
			{
				const siegeW = mkWeapon132("w132_siege", "mw_siege_cannon", "攻城炮", {
					size: "Superheavy",
					weaponType: "Cannon",
					profiles: [
						{ name: "直射模式", type: "Cannon", damage: [{ type: "Explosive", val: "2d6" }], range: [{ type: "Range", val: 20 }, { type: "Blast", val: 1 }], tags: [{ lid: "tg_knockback", val: 1 }] },
						{ name: "攻城模式", type: "Cannon", damage: [{ type: "Explosive", val: "3d6" }], range: [{ type: "Range", val: 30 }, { type: "Blast", val: 2 }], tags: [{ lid: "tg_loading" }, { lid: "tg_ordnance" }, { lid: "tg_arcing" }] },
					],
					selected_profile_index: 0,
					all_tags: [{ lid: "tg_knockback", val: 1 }, { lid: "tg_loading" }, { lid: "tg_ordnance" }, { lid: "tg_arcing" }],
				});
				const dfTags = L.weaponAllTagsOf(siegeW).map(t => t.lid);
				ok(!dfTags.includes("tg_loading") && !dfTags.includes("tg_ordnance"), `B2 多档案隔离：攻城炮直射模式不应串入攻城模式的 loading/ordnance（实际 ${dfTags.join(",")}）`);
				siegeW.system.selected_profile_index = 1;
				siegeW.system.active_profile = siegeW.system.profiles[1];
				const smTags = L.weaponAllTagsOf(siegeW).map(t => t.lid);
				ok(smTags.includes("tg_loading") && smTags.includes("tg_ordnance"), `B2 切换攻城模式后应正确读取 loading/ordnance（实际 ${smTags.join(",")}）`);
			}

			// 3. B4: 4 把可选充能受限武器 0 充能可常规攻击与守望
			{
				ok(L.OPTIONAL_LIMITED_ATTACK_WEAPON_LIDS.size === 4, "B4 可选充能受限武器白名单应为 4 项");
				const legRifle = mkWeapon132("w132_leg", "mw_legionnaire_battle_rifle", "军团战士战斗步枪", {
					size: "Main",
					range: [{ type: "Range", val: 10 }, { type: "Threat", val: 2 }],
					tags: [{ lid: "tg_limited", val: 3 }],
					uses: { value: 0, max: 3 },
				});
				const { actor: gil } = mkActor132("m132_b4", "吉尔测试机", { items: [legRifle] });
				const chkLim = await steps132.get("checkItemLimited")({ actor: gil, item: legRifle, data: { cost: 1 } });
				ok(chkLim === true, "B4 可选充能武器 0 充能时 checkItemLimited 应放行");
				const owList = L.eligibleOverwatchWeapons(gil, 1);
				ok(owList.some(w => w.id === legRifle.id), "B4 可选充能武器 0 充能时仍应保留在守望候选列表");
			}

			// 4. B5: 免消耗重掷放行未装填武器并免除受限与自热
			{
				const loadW = mkWeapon132("w132_load", "mw_anti_materiel_rifle", "反器材步枪", {
					size: "Heavy",
					tags: [{ lid: "tg_loading" }, { lid: "tg_heat_self", val: 2 }],
					loaded: false,
				});
				const { actor: rMech } = mkActor132("m132_b5", "重掷测试机", { items: [loadW], heat: 1, maxHeat: 8 });
				let capturedFree = false;
				ctx.game.lancer.flows.set("WeaponAttackFlow", class FakeFreeFlow {
					constructor(_ref, opts) { this.state = { actor: rMech, item: loadW, data: { title: opts?.title ?? "" } }; }
					async begin() {
						const okLoad = await steps132.get("checkWeaponLoaded")(this.state);
						const okLim = await steps132.get("checkItemLimited")(this.state);
						const okHeat = await steps132.get("applySelfHeat")(this.state);
						capturedFree = Boolean(okLoad && okLim && okHeat && this.state.data._lancerCnFreeReroll);
						return true;
					}
				});
				await L.launchFreeRerollWeaponAttack(loadW, { title: "免耗重掷" });
				ok(capturedFree && rMech.system.heat.value === 1, "B5 免消耗重掷应放行未装填装填武器且不扣额外自热");
			}

			// 5. B6: 卡片解析器（排除触发语、句级 critOnly、被命中/拉向/拉近/未通过豁免、武器卡不扫 s.actions）
			{
				const trigSaves = L.parseSavesInText("当你迫使一名目标进行敏捷豁免时，目标受 2 能量。");
				ok(trigSaves.length === 0, `B6 触发从句「迫使…豁免时」不应生成豁免按钮（实际 ${trigSaves.length}）`);
				const critOnlySaves = L.parseSavesInText("命中造成 1d6 动能。会心一击时目标须通过系统豁免，否则受扰。");
				ok(critOnlySaves.length === 1 && critOnlySaves[0].critOnly === true, "B6 仅会心句应标记 critOnly: true");
				const pullSaves = L.parseSavesInText("受影响区域内的所有角色必须通过机体豁免，否则被向你拉近1d3+1格。");
				ok(pullSaves.length === 1 && pullSaves[0].isKnockbackOrProneSave === true, "B6「拉近」应识别为强移/伏卧豁免");
				const gravSaves = L.parseSavesInText("范围内角色必须通过机体豁免，否则拉向中心。");
				ok(gravSaves.length === 1 && gravSaves[0].isKnockbackOrProneSave === true, "B6「拉向」应识别为强移/伏卧豁免");
				const barW = mkWeapon132("w132_bar_parse", "mw_barbarossa_integrated", "末日导轨", {
					profiles: [
						{ name: "4", damage: [], range: [], tags: [], effect: "" },
						{ name: "3", damage: [{ type: "Explosive", val: "1d6" }], range: [{ type: "Range", val: 30 }], tags: [], effect: "" },
						{ name: "2", damage: [{ type: "Explosive", val: "2d6" }], range: [{ type: "Range", val: 30 }], tags: [], effect: "被命中的角色离散直到你的下一回合结束。" },
						{ name: "1", damage: [{ type: "Explosive", val: "3d6" }], range: [{ type: "Range", val: 30 }], tags: [], effect: "被命中的角色受损并离散，且须通过机体豁免否则晕眩。" },
					],
					selected_profile_index: 2,
				});
				const { actor: barAct } = mkActor132("m132_bar_p", "巴巴测试机", { frameLid: "mf_barbarossa", items: [barW] });
				const barCard = L.classifyAttackCard(barW, null, 12, barAct);
				ok((barCard?.autoHitStatuses ?? []).includes("shredded"), `B6/末日导轨：「被命中」应识别为 autoHitStatuses 离散（实际 ${JSON.stringify(barCard?.autoHitStatuses)}）`);
				const legNexW = mkWeapon132("w132_legnex_p", "mw_legion_nexus", "军团巢房", {
					actions: [{ name: "无人机压制", detail: "目标须通过敏捷豁免或机体豁免否则伏卧。" }],
				});
				const { actor: lnAct } = mkActor132("m132_ln_p", "吉尔巢房机", { items: [legNexW] });
				const lnCard = L.classifyAttackCard(legNexW, null, 12, lnAct);
				ok((lnCard?.saves ?? []).length === 0, `B6 武器攻击卡不应把 system.actions 里的协定豁免混入普通攻击卡（实际 ${lnCard?.saves?.length}）`);
			}

			// 6. B7: 步战驾驶员武器全员隔离（不泄漏机甲天赋/核心奖励、近战不吃掩护、古董对机甲 0 伤、招牌伤型与副武器标记）
			{
				const { actor: activeMech132 } = mkActor132("m132_b7_mech", "伴随重机甲", {
					items: [{ id: "tal_duel", type: "talent", system: { lid: "t_duelist", curr_rank: 3 } }],
				});
				const archaicMelee = mkWeapon132("pw132_arch", "pg_archaic_melee", "古董近战武器", {
					type: "pilot_weapon",
					weaponType: "Melee",
					damage: [{ type: "Kinetic", val: "1" }],
					range: [{ type: "Threat", val: 1 }],
					tags: [{ lid: "tg_archaic" }],
				});
				const lightSig = mkWeapon132("pw132_sig", "pg_light_signature", "轻型招牌武器", {
					type: "pilot_weapon",
					weaponType: "Rifle",
					damage: [{ type: "Variable", val: "1" }],
					range: [{ type: "Range", val: 5 }],
					tags: [{ lid: "tg_sidearm" }, { lid: "tg_set_damage_type" }],
				});
				const { actor: pilot132 } = mkActor132("p132_b7", "步战驾驶员", {
					type: "pilot",
					activeMech: activeMech132,
					items: [archaicMelee, lightSig],
				});
				ok(L.isPilotWeaponItem(archaicMelee) === true, "B7 isPilotWeaponItem 应识别 pilot_weapon");
				ok(L.itemBenefitsFromTalents(archaicMelee) === false && L.itemBenefitsFromCoreBonuses(archaicMelee) === false, "B7 步战武器绝不应受益于机甲天赋或核心奖励");
				const pState = { actor: pilot132, item: archaicMelee, data: { attack_type: "Melee", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: { melee: false }, targets: [] } } };
				await steps132.get("initAttackData")(pState);
				ok(pState.data.acc_diff.weapon.melee === true, "B7 近战步战武器应自动设置 acc_diff.weapon.melee = true 避免误吃掩护");
				const archVsMech = L.previewDamageCalc(activeMech132, [{ type: "Kinetic", amount: 4 }], { dmgCtx: { isArchaic: true } });
				ok(archVsMech.hpLoss === 0, `B7 古董武器对机甲应归零（实际 ${archVsMech.hpLoss}）`);
				const archVsPilot = L.previewDamageCalc(pilot132, [{ type: "Kinetic", amount: 2 }], { dmgCtx: { isArchaic: true } });
				ok(archVsPilot.hpLoss === 2, `B7 古董武器对驾驶员仍应正常造成 2 伤（实际 ${archVsPilot.hpLoss}）`);
				const pilotActHtml = L.renderItemActionsHTML(pilot132);
				ok(pilotActHtml.includes("副武器·快速") && pilotActHtml.includes("招牌伤型"), "B7 步战动作页应渲染副武器·快速徽标与招牌武器伤型选择器");
			}

			// 7. B9 & B11: 守望/危域/重火器门禁 + 可变伤型选择 + 击退/抛射标签徽章
			{
				const dzW = mkWeapon132("w132_dz", "mw_tokugawa_alt_enkidu_integrated", "等离子爪", {
					size: "Main",
					weaponType: "Melee",
					range: [{ type: "Threat", val: 3 }],
					tags: [{ lid: "tg_danger_zone" }],
				});
				const levW = mkWeapon132("w132_lev", "mw_leviathan_heavy_assault_cannon", "利维坦重型突击加农炮", {
					size: "Superheavy",
					weaponType: "Cannon",
					profiles: [
						{ name: "标准", type: "Cannon", range: [{ type: "Range", val: 8 }, { type: "Threat", val: 1 }], damage: [{ type: "Kinetic", val: "2d6+2" }], tags: [] },
						{ name: "旋转", type: "Cannon", range: [{ type: "Range", val: 8 }, { type: "Threat", val: 1 }], damage: [{ type: "Kinetic", val: "4d6+4" }], tags: [{ lid: "tg_inaccurate" }] },
					],
					selected_profile_index: 0,
				});
				const ordW = mkWeapon132("w132_ord", "mw_anti_materiel_rifle", "重火器步枪", {
					size: "Heavy",
					weaponType: "Rifle",
					range: [{ type: "Range", val: 20 }],
					tags: [{ lid: "tg_ordnance" }, { lid: "tg_knockback", val: 2 }, { lid: "tg_arcing" }],
				});
				const { actor: gateMech } = mkActor132("m132_b9", "门禁机甲", { heat: 1, maxHeat: 8, items: [dzW, levW, ordW] });
				const owBeforeDz = L.eligibleOverwatchWeapons(gateMech, 1).map(w => w.id);
				ok(!owBeforeDz.includes(dzW.id), "B9 非危域时 tg_danger_zone 武器不得进入守望列表");
				ok(owBeforeDz.includes(levW.id), "B9 利维坦标准形态（profile 0）应允许进入守望列表");
				const dzBlocked = await steps132.get("initAttackData")({ actor: gateMech, item: dzW, data: { attack_type: "Melee", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [] } } });
				ok(dzBlocked === false, "B9 非危域时 tg_danger_zone 武器 initAttackData 应拦截");
				await L.ensureCombatTurnState(gateMech);
				await L.setCombatState(gateMech, { movedThisTurn: true });
				const ordBlocked = await steps132.get("initAttackData")({ actor: gateMech, item: ordW, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [] } } });
				ok(ordBlocked === false, "B9 本回合已移动时 tg_ordnance 重火器 initAttackData 应拦截");
				const ghoulW = mkWeapon132("w132_ghoul", "mw_ghoul_nexus", "食尸鬼巢房", {
					weaponType: "Nexus",
					damage: [{ type: "Variable", val: "1d3+2" }],
					tags: [{ lid: "tg_set_damage_type" }],
				});
				gateMech.items.push(ghoulW);
				ghoulW.actor = gateMech;
				await L.executeTalentSheetAction(gateMech, "select", { field: `varDmgType:${L.weaponTrackKey(ghoulW)}`, val: "Energy" });
				const ghoulDmg = L.transformWeaponBaseDamage(ghoulW.system.damage, { actor: gateMech, item: ghoulW, data: {} });
				ok(ghoulDmg[0]?.type === "Energy", `B11/食尸鬼巢房：可变伤型应替换为所选 Energy（实际 ${ghoulDmg[0]?.type}）`);
				const ordMsg = mkMsg132({ actor: gateMech, item: ordW, targets: [{ uuid: "t1", hit: true }] });
				const badgeHtml = L.buildCardAutomationHTML(ordMsg, L.analyzeCard(ordMsg));
				ok(badgeHtml.includes("击退 2") && badgeHtml.includes("抛射"), "B11 攻击卡自动化栏应渲染击退 2 与抛射标签提示");
			}

			// 8. 全部 17 件武器改装关键行为回归
			{
				const underslungMod = { id: "mod_us", name: "下挂式冲击器", system: { lid: "wm_pl_underslung" } };
				const hostW = mkWeapon132("w132_us", "mw_assault_rifle", "带下挂步枪", { mod: underslungMod });
				const tcMod = { id: "mod_tc", name: "高热炸药", system: { lid: "wm_thermal_charge", uses: { value: 3, max: 3 } }, update: async p => { tcMod.system.uses.value = p["system.uses.value"] ?? tcMod.system.uses.value; } };
				const tcW = mkWeapon132("w132_tc", "mw_charged_blade", "充能剑", {
					weaponType: "Melee",
					damage: [{ type: "Energy", val: "1d3+3" }, { type: "Explosive", val: "1d6" }],
					range: [{ type: "Threat", val: 1 }],
					mod: tcMod,
				});
				const hardMod = { id: "mod_wh", name: "武器硬化", system: { lid: "wm_ch_weapon_hardening" } };
				const hardW = mkWeapon132("w132_wh", "mw_assault_rifle", "硬化步枪", { mod: hardMod });
				const adpMod = { id: "mod_adp", name: "自适应重量", system: { lid: "wm_ch_adaptive_weight" } };
				const adpW = mkWeapon132("w132_adp", "mw_tactical_melee_weapon", "战术近战", { weaponType: "Melee", range: [{ type: "Threat", val: 1 }], tags: [{ lid: "tg_thrown", val: 3 }], mod: adpMod });
				const superMod = { id: "mod_sm", name: "超巨质量模块", system: { lid: "wm_supermassive_mod" } };
				const superW = mkWeapon132("w132_sm", "mw_assault_rifle", "超巨步枪", { mod: superMod });
				const { actor: modMech } = mkActor132("m132_mods", "改装测试机", { statuses: ["jammed"], items: [hostW, tcW, hardW, adpW, superW] });

				const underslungSubW = mkWeapon132("w132_us_sub", "mw_pl_underslung_data", "下挂式冲击器（武器）", { weaponType: "CQB", damage: [{ type: "Explosive", val: "1d6" }] });
				modMech.items.push(underslungSubW);
				underslungSubW.actor = modMech;
				ok(L.itemBenefitsFromTalents(hostW) === true && L.itemBenefitsFromCoreBonuses(hostW) === true, "改装 wm_pl_underslung：主武器本身必须保留天赋与核心奖励收益");
				ok(L.itemBenefitsFromTalents(underslungSubW) === false && L.itemBenefitsFromCoreBonuses(underslungSubW) === false, "改装 mw_pl_underslung_data：下挂副武器本身不受益于天赋与核心奖励");
				const usRiders = L.collectWeaponAttackRiders(null, { targets: [{ uuid: "t1", hit: true }] }, underslungSubW, modMech, 12);
				ok(usRiders.some(r => r.kind === "underslungObjectBreach"), "改装 mw_pl_underslung_data：应提供 20 AP 破墙物件伤按钮");
				const tcStripped = L.transformWeaponBaseDamage(tcW.system.damage, { actor: modMech, item: tcW, data: {} });
				ok(tcStripped.length === 1 && tcStripped[0].type === "Energy", `改装 wm_thermal_charge：未激活时应剥离上游硬塞的 1d6 Explosive（实际 ${JSON.stringify(tcStripped)}）`);
				const hardState = { actor: modMech, item: hardW, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [] } } };
				const hardOk = await steps132.get("initAttackData")(hardState);
				ok(hardOk !== false && hardState.data.acc_diff.base.difficulty >= 1, "改装 wm_ch_weapon_hardening：受扰时应允许 +1 难度开火");
				await L.setTalentConfig(modMech, { adaptiveWeightMode: "threat" });
				const adpReach = L.attackReach({ state: { actor: modMech, item: adpW } });
				ok(adpReach.label.includes("威胁 2"), `改装 wm_ch_adaptive_weight：威胁 +1 应提升威胁至 2（实际 ${adpReach.label}）`);
				await L.setTalentConfig(modMech, { adaptiveWeightMode: "thrown" });
				ok(L.weaponThrownVal(adpW, modMech) === 6, `改装 wm_ch_adaptive_weight：投掷 +3 应由 3 升至 6（实际 ${L.weaponThrownVal(adpW, modMech)}）`);
				await L.setTalentConfig(modMech, { supermassiveOverclock: true });
				ok(L.weaponHasOrdnanceTag(superW) === true, "改装 wm_supermassive_mod：开启限位器调节后远程武器应获重火器标签");
			}

			// 9. 核心规则书 P1/P2/P3 关键武器回归（迅子/重力枪/末日导轨/刺鬃冠/突击&利维坦/湮灭巢房/拟态枪/自动炮/雷神之锤/冲击长枪/毗那喀/自动荚舱/斩首炮/电弧/湮灭者/碰锁/谢尔曼/原型/磁能/切割/摘菊/面纱/翘曲/纳米鞭/妖鬼/等离子喷射/舍罗伽）
			{
				const { actor: coreEnemy, tok: coreEnemyTok } = mkActor132("e132_1", "敌方测试机", { x: 4, y: 0, disp: -1, evasion: 14, hp: 10, maxHp: 10 });
				const { actor: coreAlly, tok: coreAllyTok } = mkActor132("a132_1", "友方测试机", { x: 2, y: 0, disp: 1, evasion: 15, hp: 4, maxHp: 12, repairs: 2 });

				// 拟态枪 attackReach 不再 NaN
				const mimicW = mkWeapon132("w132_mimic", "mw_mimic_gun", "拟态枪", { range: [{ type: "Range", val: "???" }] });
				const impLance = mkWeapon132("w132_imp", "mw_impact_lance", "冲击长枪", { weaponType: "Melee", range: [{ type: "Threat", val: 3 }], damage: [{ type: "Energy", val: "1d6" }] });
				const autogunW = mkWeapon132("w132_ag", "mw_autogun", "自动炮", { weaponType: "Cannon", range: [{ type: "Range", val: 15 }], damage: [{ type: "Kinetic", val: "3" }] });
				const pinakaW = mkWeapon132("w132_pin", "mw_pinaka_missiles", "毗那喀导弹", { size: "Superheavy", weaponType: "Launcher", range: [{ type: "Range", val: 20 }, { type: "Blast", val: 1 }], damage: [{ type: "Explosive", val: "2d6" }], tags: [{ lid: "tg_arcing" }, { lid: "tg_heat_self", val: 2 }] });
				const latchW = mkWeapon132("w132_lat", "mw_lancaster_integrated", "碰锁无人机", { weaponType: "Launcher", range: [{ type: "Range", val: 8 }], damage: [] });
				const veilW = mkWeapon132("w132_veil", "mw_veil_rifle", "面纱步枪", { weaponType: "Rifle", range: [{ type: "Line", val: 10 }], damage: [{ type: "Energy", val: "1d3+1" }] });
				const protoW = mkWeapon132("w132_proto", "mw_prototype_2", "原型武器 II", { weaponType: "Special", range: [{ type: "Threat", val: 1 }, { type: "Range", val: 10 }], damage: [{ type: "Variable", val: "1d6+2" }], tags: [{ lid: "tg_set_damage_type" }] });
				const ghastW = mkWeapon132("w132_ghast", "mw_ghast_nexus", "妖鬼巢房", { weaponType: "Nexus", range: [{ type: "Range", val: 10 }], damage: [{ type: "Explosive", val: "1d6+3" }] });
				const sharW = mkWeapon132("w132_shar", "mw_sharanga_missiles", "舍罗伽导弹", { weaponType: "Launcher", range: [{ type: "Range", val: 15 }], damage: [{ type: "Explosive", val: "3" }] });
				const engTal = { id: "tal_eng", type: "talent", system: { lid: "t_engineer", curr_rank: 3 } };
				const { actor: coreMech, tok: coreMechTok } = mkActor132("m132_core", "核心全武器测试机", {
					x: 0, y: 0, disp: 1, heat: 0, maxHeat: 10, repairs: 3,
					items: [mimicW, impLance, autogunW, pinakaW, latchW, veilW, protoW, ghastW, sharW, engTal],
				});

				await L.setCombatState(coreMech, { mimicValues: [14, 7, 19], mimicRolledRound: 1 });
				const mimicReach = L.attackReach({ state: { actor: coreMech, item: mimicW } });
				ok(mimicReach.reach === 14, `核心#9 拟态枪 attackReach 应解析 mimicValues[0] = 14（实际 ${mimicReach.reach}）`);

				const impReach = L.attackReach({ state: { actor: coreMech, item: impLance } });
				ok(impReach.aoe.some(a => a.type === "Line" && a.val === 3), "核心#12 冲击长枪 attackReach 应生成等长线形 3 模板");
				await L.onCreateChatMessage(mkMsg132({ actor: coreMech, item: impLance, targets: [{ uuid: coreEnemyTok.document.uuid, hit: true }, { uuid: coreAllyTok.document.uuid, hit: true }] }));
				ok(coreMech.system.heat.value === 1, `核心#12 冲击长枪攻击 2 名目标应额外承受 1 点自热（实际 ${coreMech.system.heat.value}）`);

				const agBlocked = await steps132.get("initAttackData")({ actor: coreMech, item: autogunW, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [] } } });
				ok(agBlocked === false, "核心#10 自动炮应拦截常规攻击");

				// 毗那喀延迟着弹声明 + 3d6 覆写
				await L.executeTalentSheetAction(coreMech, "pinakaDeclareDelay");
				ok(Boolean(L.getCombatState(coreMech).pinakaDelayed) && coreMech.statuses.has("slow"), "核心#13 毗那喀延迟声明应挂缓慢并记录延迟着弹");
				const pinDmg3d6 = L.transformWeaponBaseDamage(pinakaW.system.damage, { actor: coreMech, item: pinakaW, data: { _lancerCnPinakaDelayed3d6: true } });
				ok(pinDmg3d6[0]?.val === "3d6", `核心#13 毗那喀延迟着弹应将基础伤害升级为 3d6（实际 ${pinDmg3d6[0]?.val}）`);

				// 碰锁无人机：回避 8 命中判定 + 耗 1 维修回半血
				const latchRollState = {
					actor: coreMech,
					item: latchW,
					data: {
						attack_type: "Ranged",
						hit_results: [{ target: coreAllyTok, total: "09", hit: false, crit: false }],
						attack_results: [{ roll: { total: 9, formula: "1d20" } }],
						acc_diff: { targets: [] },
					},
				};
				await steps132.get("rollAttacks")(latchRollState);
				ok(latchRollState.data.hit_results[0].hit === true, "核心#18 碰锁无人机掷出 9 对回避 15 的友军应按固定回避 8 判为命中");
				const latchMsg = mkMsg132({ actor: coreMech, item: latchW, targets: [{ uuid: coreAllyTok.document.uuid, hit: true }] });
				await L.executeCardRider(latchMsg, L.analyzeCard(latchMsg), "latchDroneHeal");
				ok(coreAlly.system.hp.value === 10 && coreMech.system.repairs.value === 2, `核心#18 碰锁无人机耗 1 维修应回复一半 HP（4+6=10，实际 HP=${coreAlly.system.hp.value}, rep=${coreMech.system.repairs.value}）`);

				// 迅子长枪（危域快照控制后焰按钮）、重力枪（1d6 能量按钮）、电弧投射器（防重复命中）、湮灭者（不递归）、翘曲匕首/纳米机械鞭会心按钮、切割者/摘菊/等离子喷射器按钮
				const tachW = mkWeapon132("w132_tach", "mw_tachyon_lance", "迅子长枪", { effect: "危域时产生后焰。" });
				const gravW = mkWeapon132("w132_grav", "mw_gravity_gun", "重力枪", { damage: [] });
				const arcW = mkWeapon132("w132_arc", "mw_arc_projector", "电弧投射器", { tags: [{ lid: "tg_heat_self", val: 1 }] });
				const annW = mkWeapon132("w132_ann", "mw_annihilator", "湮灭者", { tags: [{ lid: "tg_ap" }, { lid: "tg_heat_self", val: 2 }] });
				const foldW = mkWeapon132("w132_fold", "mw_fold_knife", "翘曲匕首", { weaponType: "Melee" });
				const whipW = mkWeapon132("w132_whip", "mw_nanobot_whip", "纳米机械鞭", { weaponType: "Melee" });
				const cutW = mkWeapon132("w132_cut", "mw_cutter_mkii_plasma_torch", "切割者 Mk2", { weaponType: "Melee" });
				const daisyW = mkWeapon132("w132_daisy", "mw_daisy_cutter", "摘菊使者", { weaponType: "CQB" });
				const plasmaW = mkWeapon132("w132_plasma", "mw_plasma_thrower", "等离子体喷射器", { weaponType: "CQB" });
				coreMech.items.push(tachW, gravW, arcW, annW, foldW, whipW, cutW, daisyW, plasmaW);
				for (const w of [tachW, gravW, arcW, annW, foldW, whipW, cutW, daisyW, plasmaW]) w.actor = coreMech;
				const tachMsgNoDz = mkMsg132({ actor: coreMech, item: tachW, targets: [{ uuid: coreEnemyTok.document.uuid, hit: true }], flags: { tachyonBackblastDz: false } });
				const tachMsgDz = mkMsg132({ actor: coreMech, item: tachW, targets: [{ uuid: coreEnemyTok.document.uuid, hit: true }], flags: { tachyonBackblastDz: true } });
				ok(!L.collectWeaponAttackRiders(tachMsgNoDz, { targets: [{ uuid: coreEnemyTok.document.uuid, hit: true }] }, tachW, coreMech, 12).some(r => r.kind === "tachyonBackblast"), "核心#1 迅子长枪非危域快照不应显示后焰按钮");
				ok(L.collectWeaponAttackRiders(tachMsgDz, { targets: [{ uuid: coreEnemyTok.document.uuid, hit: true }] }, tachW, coreMech, 12).some(r => r.kind === "tachyonBackblastCover"), "核心#1 迅子长枪危域快照应显示后焰软掩护生成按钮");
				ok(L.collectWeaponAttackRiders(null, { targets: [{ uuid: coreEnemyTok.document.uuid, hit: false }] }, gravW, coreMech, 12).some(r => r.kind === "gravityGunDamage"), "核心#2 重力枪应提供 1d6 能量伤害按钮");
				await L.onCreateChatMessage(mkMsg132({ actor: coreMech, item: arcW, targets: [{ uuid: coreEnemyTok.document.uuid, hit: true }] }));
				const arcDupBlocked = await steps132.get("initAttackData")({ actor: coreMech, item: arcW, data: { attack_type: "Ranged", _lancerCnArcChainOriginUuid: coreEnemyTok.document.uuid, acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: coreEnemyTok, uuid: coreEnemyTok.document.uuid }] } } });
				ok(arcDupBlocked === false, "核心#16 电弧投射器连锁应拦截同一发射内重复命中同一目标");
				ok(L.collectWeaponAttackRiders(mkMsg132({ actor: coreMech, item: annW, flags: {} }), { targets: [{ uuid: coreEnemyTok.document.uuid, hit: true }] }, annW, coreMech, 12).some(r => r.kind === "annihilatorBurst1"), "核心#17 湮灭者主攻击命中应显示爆发 1 追加攻击按钮");
				ok(!L.collectWeaponAttackRiders(mkMsg132({ actor: coreMech, item: annW, flags: { annihilatorFollowup: true } }), { targets: [{ uuid: coreEnemyTok.document.uuid, hit: true }] }, annW, coreMech, 12).some(r => r.kind === "annihilatorBurst1"), "核心#17 湮灭者追加攻击不应递归再出追加攻击按钮");
				ok(L.collectWeaponAttackRiders(null, { targets: [{ uuid: coreEnemyTok.document.uuid, hit: true, crit: true }] }, foldW, coreMech, 12).some(r => r.kind === "foldKnifeTeleport"), "核心#27 翘曲匕首会心应提供传送 2 格按钮");
				ok(L.collectWeaponAttackRiders(null, { targets: [{ uuid: coreEnemyTok.document.uuid, hit: true, crit: true }] }, whipW, coreMech, 12).some(r => r.kind === "nanobotWhipPull"), "核心#28 纳米机械鞭会心应提供拉近至邻接按钮");
				ok(L.collectWeaponAttackRiders(null, { targets: [{ uuid: coreEnemyTok.document.uuid, hit: true }] }, cutW, coreMech, 12).some(r => r.kind === "cutterObjectDamage"), "核心#24 切割者 Mk2 应提供 10 AP 物件伤按钮");
				ok(L.collectWeaponAttackRiders(null, { targets: [{ uuid: coreEnemyTok.document.uuid, hit: true }] }, daisyW, coreMech, 12).some(r => r.kind === "daisyCutterSmoke"), "核心#25 摘菊使者应提供锥形 7 碎屑软掩护区生成按钮");
				ok(L.collectWeaponAttackRiders(null, { targets: [{ uuid: coreEnemyTok.document.uuid, hit: true }] }, plasmaW, coreMech, 12).some(r => r.kind === "plasmaThrowerHazard"), "核心#31 等离子体喷射器应提供燃烧危险区 1d6 能量按钮");

				// 磁能加农炮：豁免失败自动掷 1d3+1 拉近格数
				const magW = mkWeapon132("w132_mag", "mw_magnetic_cannon", "磁能加农炮", { weaponType: "Cannon", on_hit: "受影响区域内的所有角色必须通过机体豁免，否则被向你拉近1d3+1格。" });
				coreMech.items.push(magW);
				magW.actor = coreMech;
				const magMsg = mkMsg132({ actor: coreMech, item: magW, targets: [{ uuid: coreEnemyTok.document.uuid, hit: false }] });
				const magInfo = L.analyzeCard(magMsg);
				rollQueue132 = [5, 3]; // 豁免 5 (< 12 失败) + 拉近 1d3+1 = 3
				const magSaveRes = await L.executeCardSave(magMsg, magInfo.saves[0]);
				ok(magSaveRes.length === 1 && magSaveRes[0].passed === false && posted132.some(m => String(m.content || "").includes("拉近 3 格")), "核心#23 磁能加农炮机体豁免失败应自动掷 1d3+1 并播报拉近格数");

				// 跨角色反应：自动荚舱「自主突击」与斩首炮「咔嚓咔嚓」
				const autopodW = mkWeapon132("w132_ap", "mw_autopod", "自动荚舱", { weaponType: "Launcher", range: [{ type: "Range", val: 15 }] });
				const vorpalW = mkWeapon132("w132_vp", "mw_vorpal_gun", "斩首炮", { weaponType: "Cannon", range: [{ type: "Range", val: 5 }] });
				coreAlly.items.push(autopodW, vorpalW);
				autopodW.actor = coreAlly;
				vorpalW.actor = coreAlly;
				const lockAtkRiders = L.collectWeaponAttackRiders(null, { targets: [{ uuid: coreEnemyTok.document.uuid, hit: true, setConditions: { lockon: false } }] }, veilW, coreMech, 12);
				ok(lockAtkRiders.some(r => r.kind === "autopodStrike"), "核心#14 自动荚舱：射程 15 内盟友消锁攻击应触发「自主突击」跨角色反应按钮");
				const enemyAtkRiders = L.collectWeaponAttackRiders(null, { targets: [{ uuid: coreMechTok.document.uuid, hit: true }] }, veilW, coreEnemy, 12);
				ok(enemyAtkRiders.some(r => r.kind === "vorpalSnickerSnack"), "核心#15 斩首炮：射程 5 内敌方攻击盟友应触发「咔嚓咔嚓」跨角色反应按钮");

				// 谢尔曼全面维修重置 ZF4 = 1
				const zf4W = mkWeapon132("w132_zf4", "mw_sherman_integrated", "ZF4 固态堆芯", {
					profiles: [{ name: "1" }, { name: "2" }, { name: "3" }, { name: "4" }],
					selected_profile_index: 3,
				});
				const { actor: sherMech } = mkActor132("m132_sher", "谢尔曼", { frameLid: "mf_sherman", items: [zf4W] });
				await L.onFullRepair({ state: { actor: sherMech } }, true);
				ok(zf4W.system.selected_profile_index === 0, `核心#19 全面维修应将谢尔曼 ZF4 重置回 1 档（实际 index=${zf4W.system.selected_profile_index}）`);

				// 原型武器 II 配置（近战/远程类型、光学+1准、移除屏蔽 AoE 模板）
				await L.executeTalentSheetAction(coreMech, "configurePrototype", { weaponType: "Cannon", damageType: "Explosive", optOptics: true, optComputer: false, optRemoveShield: true });
				await L.setTalentConfig(coreMech, { engineerRemoveShield: true });
				const protoReachR = L.attackReach({ state: { actor: coreMech, item: protoW } });
				ok(L.weaponTypesOf(protoW)[0] === "Cannon" && protoReachR.aoe.some(a => a.type === "Cone" && a.val === 3) && protoReachR.aoe.some(a => a.type === "Line" && a.val === 5) && protoReachR.aoe.some(a => a.type === "Blast" && a.val === 1), "核心#20-22 原型武器配置为火炮并开启移除屏蔽应注入锥 3/线 5/溅 1");
				const protoAtkSt = { actor: coreMech, item: protoW, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [] } } };
				await steps132.get("initAttackData")(protoAtkSt);
				ok(protoAtkSt.data.acc_diff.base.accuracy >= 1, "核心#20-22 原型武器开启「调整光学」应 +1 准度");

				// 面纱步枪自动排除友军目标
				const veilSt = {
					actor: coreMech,
					item: veilW,
					data: {
						attack_type: "Ranged",
						acc_diff: {
							base: { accuracy: 0, difficulty: 0 },
							weapon: {},
							targets: [
								{ target: coreAllyTok, uuid: coreAllyTok.document.uuid },
								{ target: coreEnemyTok, uuid: coreEnemyTok.document.uuid },
							],
						},
					},
				};
				await steps132.get("initAttackData")(veilSt);
				ok(veilSt.data.acc_diff.targets.length === 1 && veilSt.data.acc_diff.targets[0].target === coreEnemyTok, "核心#26 面纱步枪应自动排除线形内的友方目标");

				// 妖鬼巢房：从已部署妖鬼无人机测距 + 无人机被毁禁攻
				const { actor: ghastDrone, tok: ghastDroneTok } = mkActor132("d132_ghast", "妖鬼无人机", {
					type: "deployable",
					x: 3,
					y: 0,
					disp: 1,
					hp: 10,
					maxHp: 10,
					owner: { id: coreMech.id },
				});
				ghastDrone.system.lid = "dep_ghast_drone";
				const candsGhast = L.targetCandidates({ flow: { state: { actor: coreMech, item: ghastW } }, actor: coreMech, token: coreMechTok, reach: 10 });
				const enemyRowGhast = candsGhast.find(r => r.id === coreEnemyTok.id);
				ok(enemyRowGhast && enemyRowGhast.distance === 1, `核心#30 妖鬼巢房应改为从妖鬼无人机(x=3)到敌方(x=4)测距 1 格（实际 ${enemyRowGhast?.distance}）`);
				ghastDrone.system.hp.value = 0;
				const ghastBlocked = await steps132.get("initAttackData")({ actor: coreMech, item: ghastW, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [] } } });
				ok(ghastBlocked === false, "核心#30 妖鬼无人机被毁后应拦截妖鬼巢房攻击");

				// 舍罗伽导弹目标面板最多 2 目标提示
				const sharHtml = L.targetPanelHTML({ title: "舍罗伽导弹", flow: { state: { actor: coreMech, item: sharW } }, aoe: [], collapsed: false }, [
					{ id: "t1", name: "E1", img: "", side: "enemy", distance: 5, inRange: true, targeted: true },
					{ id: "t2", name: "E2", img: "", side: "enemy", distance: 6, inRange: true, targeted: true },
					{ id: "t3", name: "E3", img: "", side: "enemy", distance: 7, inRange: true, targeted: true },
				]);
				ok(sharHtml.includes("舍罗伽导弹") && sharHtml.includes("3/2") && sharHtml.includes("超出上限"), "核心#32 舍罗伽导弹选超 2 目标时应在目标面板高亮提示");

				// 阶段 1 覆盖清单核对：13 件待处理改装 + 32 把核心规则书待处理机甲武器全部显式覆盖
				const mjsSrc132 = file("scripts/lancer-cn.mjs");
				const expectedPhase1Lids = [
					// 13 件待处理武器改装
					"wm_pl_underslung", "wm_thermal_charge", "wm_ext_seek_devour_canister", "wm_pl_optimized",
					"wm_ch_weapon_hardening", "wm_ch_interference", "wm_uncle_class_comp_con", "wm_throughbolt_rounds",
					"wm_shock_wreath", "wm_molten_wreathe", "wm_piof_fragmentation_rounds", "wm_ch_adaptive_weight", "wm_supermassive_mod",
					// 核心规则书 P1（18 项）
					"mw_tachyon_lance", "mw_gravity_gun", "mw_barbarossa_integrated", "mw_bristlecrown_flechette_launcher",
					"mw_assault_cannon", "mw_leviathan_heavy_assault_cannon", "mw_combat_drill", "mw_annihilation_nexus",
					"mw_mimic_gun", "mw_autogun", "mw_raleigh_integrated", "mw_impact_lance", "mw_pinaka_missiles",
					"mw_autopod", "mw_vorpal_gun", "mw_arc_projector", "mw_annihilator", "mw_lancaster_integrated",
					// 核心规则书 P2/P3（14 项）
					"mw_sherman_integrated", "mw_prototype_", "mw_magnetic_cannon", "mw_cutter_mkii_plasma_torch",
					"mw_daisy_cutter", "mw_veil_rifle", "mw_fold_knife", "mw_nanobot_whip", "mw_ghast_nexus",
					"mw_plasma_thrower", "mw_sharanga_missiles",
				];
				const missingPhase1 = expectedPhase1Lids.filter(id => !mjsSrc132.includes(id));
				ok(missingPhase1.length === 0, `v1.32.0 阶段 1 清单校验：全部待处理改装与核心武器均已显式覆盖（缺失：${missingPhase1.join(", ") || "无"}）`);
			}

			ctx.game.combat = prevCombat132;
			ctx.canvas = prevCanvas132;
			ctx.game.users = prevUsers132;
			ctx.ChatMessage = prevChat132;
			ctx.game.messages = prevMsgs132;
			ctx.fromUuidSync = prevFromUuid132;
			ctx.game.lancer.flows = prevFlows132;
			ctx.game.lancer.flowSteps = prevFlowSteps132;
			ctx.Roll = prevRoll132;
			ctx.game.user.targets = prevTargets132;
			ctx.game.user.isGM = prevIsGM132;
		}

		// ---- v1.33.0 武器自动化阶段 2 全量回归测试（官方补充书全部 20 项待处理武器 + 猎虎格斗臂套 → 核心+官方 109/109 100% 覆盖）
		{
			const L = ctx.LancerCN;
			const prevCombat133 = ctx.game.combat;
			const prevCanvas133 = ctx.canvas;
			const prevUsers133 = ctx.game.users;
			const prevChat133 = ctx.ChatMessage;
			const prevMsgs133 = ctx.game.messages;
			const prevFromUuid133 = ctx.fromUuidSync;
			const prevFlows133 = ctx.game.lancer.flows;
			const prevFlowSteps133 = ctx.game.lancer.flowSteps;
			const prevRoll133 = ctx.Roll;
			const prevTargets133 = ctx.game.user.targets;
			const prevIsGM133 = ctx.game.user.isGM;
			const prevActorCls133 = ctx.CONFIG.Actor.documentClass;

			const posted133 = [];
			const actorMap133 = new Map();
			const tokenList133 = [];
			const regions133 = [];
			ctx.ChatMessage = {
				getSpeaker: ({ actor } = {}) => ({ actor: actor?.id ?? null, alias: actor?.name ?? "" }),
				create: async data => {
					const m = {
						id: `m133_${posted133.length + 1}`,
						isAuthor: true,
						...data,
						flags: data.flags ?? {},
						getFlag: (mod, k) => m.flags?.[mod]?.[k],
						setFlag: async (mod, k, v) => { m.flags[mod] = { ...(m.flags[mod] ?? {}), [k]: v }; return m; },
						update: async patch => { Object.assign(m, patch); return m; },
					};
					posted133.push(m);
					return m;
				},
			};
			ctx.game.messages = { contents: posted133, get: id => posted133.find(m => m.id === id) };
			ctx.game.users = { activeGM: { isSelf: true, id: "gm133" } };
			ctx.game.user.isGM = false;
			ctx.game.user.targets = new Set();
			ctx.fromUuidSync = u => actorMap133.get(u) ?? null;
			ctx.canvas = {
				grid: {
					size: 100,
					type: 1,
					getOffset: pt => ({ i: Math.round((pt?.y ?? 0) / 100), j: Math.round((pt?.x ?? 0) / 100) }),
					getCenterPoint: off => ({ x: (off?.j ?? 0) * 100 + 50, y: (off?.i ?? 0) * 100 + 50 }),
					measurePath: pts => {
						const a = pts[0], b = pts[pts.length - 1];
						const dist = Math.max(Math.abs(Math.round(((b?.x ?? 0) - (a?.x ?? 0)) / 100)), Math.abs(Math.round(((b?.y ?? 0) - (a?.y ?? 0)) / 100)));
						return { distance: dist, spaces: dist };
					},
				},
				scene: {
					grid: { size: 100 },
					dimensions: { size: 100 },
					tokens: tokenList133,
					regions: regions133,
					createEmbeddedDocuments: async (type, docs) => {
						const created = docs.map((d, i) => ({ id: `${type}133_${regions133.length + i + 1}`, ...d, setFlag: async (mod, k, v) => { d.flags = d.flags ?? {}; d.flags[mod] = { ...(d.flags[mod] ?? {}), [k]: v }; } }));
						if (type === "Region") regions133.push(...created);
						return created;
					},
					deleteEmbeddedDocuments: async () => [],
				},
				tokens: { placeables: tokenList133, get: id => tokenList133.find(t => t.id === id), controlled: [] },
			};
			let rollQueue133 = [];
			ctx.Roll = class FakeRoll133 {
				constructor(formula) { this.formula = String(formula); this.total = 0; this.terms = []; }
				async evaluate() {
					if (rollQueue133.length) this.total = rollQueue133.shift();
					else if (/^\d+$/.test(this.formula.trim())) this.total = Number(this.formula.trim());
					else this.total = 5;
					return this;
				}
				async getTooltip() { return ""; }
				async toMessage(data) { return ctx.ChatMessage.create(data ?? {}); }
			};

			const mkWpn133 = (id, lid, name, {
				size = "Main", weaponType = "Rifle", damage = [{ type: "Kinetic", val: "1d6" }],
				range = [{ type: "Range", val: 10 }], tags = [], profiles = null, selected_profile_index = 0,
				loaded = true, uses = null, effect = "", on_hit = "", on_attack = "", actions = [], destroyed = false,
			} = {}) => {
				const w = {
					id, uuid: `Item.${id}`, name, type: "mech_weapon", actor: null, parent: null,
					is_mech_weapon: () => true, is_pilot_weapon: () => false,
					isLimited: () => Boolean(uses !== null || tags.some(t => t?.lid === "tg_limited")),
					getTags: () => (profiles ? (profiles[w.system.selected_profile_index]?.tags ?? []) : tags),
					system: {
						lid, size, type: weaponType, damage, range, tags,
						...(profiles ? { profiles, selected_profile_index } : {}),
						active_profile: profiles ? profiles[selected_profile_index] : { type: weaponType, damage, range, tags, effect, on_hit, on_attack, actions },
						loaded, ...(uses !== null ? { uses } : {}), effect, on_hit, on_attack, actions, destroyed,
					},
					update: async patch => {
						for (const [k, v] of Object.entries(patch)) {
							const clean = k.replace(/^system\./, "");
							if (clean === "uses.value") {
								if (typeof w.system.uses === "object" && w.system.uses) w.system.uses.value = v;
								else w.system.uses = v;
							} else w.system[clean] = v;
						}
						if (profiles && w.system.profiles[w.system.selected_profile_index]) {
							w.system.active_profile = w.system.profiles[w.system.selected_profile_index];
						}
						return w;
					},
				};
				actorMap133.set(w.uuid, w);
				return w;
			};

			const FakeActorCls133 = class {
				async damageCalc(dmgObj, opts = {}) {
					const entries = Array.isArray(dmgObj) ? dmgObj : Object.entries(dmgObj ?? {}).map(([type, amount]) => ({ type, amount }));
					const pv = L.previewDamageCalc(this, entries, opts);
					if (!pv) return;
					this.system.overshield.value = Math.max(0, (Number(this.system.overshield.value) || 0) - (Number(pv.overshieldUsed) || 0));
					this.system.hp.value = Math.max(0, (Number(this.system.hp.value) || 0) - (Number(pv.hpLoss) || 0));
					return pv;
				}
			};
			ctx.CONFIG.Actor.documentClass = FakeActorCls133;
			L.patchTrueblackDamageCalc();

			const mkAct133 = (id, name, {
				type = "mech", frameLid = "mf_standard_pattern_i_everest", x = 0, y = 0, disp = 1,
				hp = 12, maxHp = 12, heat = 0, maxHeat = 8, os = 0, structure = 4, armor = 0,
				save = 12, items = [], statuses = [], flags = {}, owner = null,
			} = {}) => {
				const stSet = new Set(statuses);
				const flagStore = { "lancer-cn": { combatState: { ...(flags.combatState ?? {}) }, ...flags } };
				const actor = Object.assign(new FakeActorCls133(), {
					id, uuid: `Actor.${id}`, name, type, isOwner: true,
					is_mech: () => type === "mech", is_pilot: () => type === "pilot",
					is_npc: () => type === "npc", is_deployable: () => type === "deployable",
					statuses: stSet, items: [], effects: [],
					system: {
						hp: { value: hp, max: maxHp }, heat: { value: heat, max: maxHeat },
						burn: 0, overshield: { value: os }, structure: { value: structure, max: 4 },
						repairs: { value: 4, max: 4 }, armor, evasion: 10, edef: 10, save, grit: 2,
						hull: 0, agi: 0, sys: 0, eng: 0, sensor_range: 10, core_energy: 1, core_active: false,
						resistances: { kinetic: false, energy: false, explosive: false, heat: false, burn: false },
						statuses: { impaired: stSet.has("impaired"), jammed: stSet.has("jammed"), stunned: stSet.has("stunned"), exposed: stSet.has("exposed"), dangerzone: stSet.has("dangerzone"), slow: stSet.has("slow") },
						action_tracker: { reaction: true },
						loadout: { frame: { value: { system: { lid: frameLid } } }, weapon_mounts: [] },
						...(owner ? { owner } : {}),
					},
					getFlag: (mod, k) => flagStore[mod]?.[k],
					setFlag: async (mod, k, v) => { flagStore[mod] = { ...(flagStore[mod] ?? {}), [k]: v }; return actor; },
					unsetFlag: async (mod, k) => { if (flagStore[mod]) delete flagStore[mod][k]; return actor; },
					toggleStatusEffect: async (st, { active } = {}) => {
						const want = active !== undefined ? Boolean(active) : !stSet.has(st);
						if (want) stSet.add(st); else stSet.delete(st);
						if (st in actor.system.statuses) actor.system.statuses[st] = want;
						return want;
					},
					update: async patch => {
						for (const [k, v] of Object.entries(patch)) {
							if (k === "system.heat.value") actor.system.heat.value = v;
							else if (k === "system.hp.value") actor.system.hp.value = v;
							else if (k === "system.overshield.value") actor.system.overshield.value = v;
							else if (k === "system.core_active") actor.system.core_active = v;
							else if (k === "system.core_energy") actor.system.core_energy = v;
						}
						return actor;
					},
					createEmbeddedDocuments: async () => [],
					deleteEmbeddedDocuments: async () => [],
					getActiveTokens: () => [tok],
				});
				for (const it of items) { it.actor = actor; it.parent = actor; actor.items.push(it); }
				actor.items.get = iid => actor.items.find(i => i.id === iid);
				const tok = {
					id: `tok_${id}`, name, actor, x: x * 100, y: y * 100,
					center: { x: x * 100 + 50, y: y * 100 + 50 }, visible: true,
					document: {
						id: `tok_${id}`, uuid: `Scene.s1.Token.tok_${id}`, name, actor,
						x: x * 100, y: y * 100, disposition: disp, hidden: false, actorId: id,
						getOccupiedGridSpaceOffsets: () => [{ i: y, j: x }],
					},
				};
				actor.token = tok.document;
				tok.document.object = tok;
				actorMap133.set(actor.uuid, actor);
				actorMap133.set(tok.document.uuid, tok.document);
				tokenList133.push(tok);
				return { actor, tok };
			};

			const mkMsg133 = ({ actor, item = null, targets = [], flags = {}, content = "", isAttack = true, actionName = "" } = {}) => {
				const mFlags = {
					lancer: isAttack
						? { attackData: { attackerUuid: actor?.uuid, attackerItemUuid: item?.uuid, targets } }
						: { actionData: { actorUuid: actor?.uuid, system: item?.id, action: { name: actionName } } },
					"lancer-cn": { ...flags },
				};
				const m = {
					id: `msg133_${posted133.length + 1}`, isAuthor: true, content,
					speaker: { actor: actor?.id }, flags: mFlags,
					getFlag: (mod, k) => mFlags[mod]?.[k],
					setFlag: async (mod, k, v) => { mFlags[mod] = { ...(mFlags[mod] ?? {}), [k]: v }; return m; },
				};
				posted133.push(m);
				return m;
			};

			const steps133 = new Map([
				["checkWeaponLoaded", async state => state?.item?.system?.loaded !== false],
				["checkItemLimited", async () => true],
				["setAttackTags", async () => true],
				["applySelfHeat", async () => true],
				["initAttackData", async () => true],
				["rollAttacks", async () => true],
				["setDamageTags", async () => true],
				["showDamageHUD", async () => true],
				["rollReliable", async () => true],
				["rollNormalDamage", async () => true],
				["rollCritDamage", async () => true],
				["printAttackCard", async () => true],
				["printDamageCard", async () => true],
				["updateItemAfterAction", async state => {
					if (state?.item && L.weaponAllTagsOf(state.item).some(t => t?.lid === "tg_loading")) {
						await state.item.update({ "system.loaded": false });
					}
					return true;
				}],
			]);
			ctx.game.lancer.flowSteps = steps133;
			ctx.game.lancer.flows = new Map([
				["DamageRollFlow", class FakeDmg133 {
					constructor(uuid, data) { this.actor = ctx.fromUuidSync(uuid); this.state = { actor: this.actor, data: { ...data } }; }
					async begin() { return true; }
				}],
			]);
			L.patchLancerFlows();
			ctx.game.combat = { id: "c133", started: true, round: 1, turn: 0, combatants: [] };

			const { actor: foe1, tok: foe1Tok } = mkAct133("e133_1", "敌方A", { x: 4, y: 0, disp: -1, hp: 10, maxHp: 10 });
			const { actor: foe2, tok: foe2Tok } = mkAct133("e133_2", "敌方B", { x: 9, y: 0, disp: -1, hp: 10, maxHp: 10 });
			const { actor: ally1, tok: ally1Tok } = mkAct133("a133_1", "友方甲", { x: 2, y: 0, disp: 1, os: 0 });
			const { actor: ally2, tok: ally2Tok } = mkAct133("a133_2", "友方乙", { x: 3, y: 0, disp: 1, os: 3 });

			// #1-#4: 恩奇都 + 吉尔伽美什三件套（军团战士战斗步枪 / 超热能剑 / 军团巢房）
			{
				const legR = mkWpn133("w133_lr", "mw_legionnaire_battle_rifle", "军团战士战斗步枪", { size: "Heavy", tags: [{ lid: "tg_limited", val: 3 }], uses: { value: 3, max: 3 } });
				const stBlade = mkWpn133("w133_stb", "mw_superthermal_blade", "超热能剑", { weaponType: "Melee", range: [{ type: "Threat", val: 1 }], tags: [{ lid: "tg_limited", val: 2 }, { lid: "tg_heat_self", val: 1 }], uses: { value: 2, max: 2 } });
				const legNex = mkWpn133("w133_ln", "mw_legion_nexus", "军团巢房", { size: "Superheavy", weaponType: "Nexus", damage: [{ type: "Kinetic", val: "3d6" }], tags: [{ lid: "tg_limited", val: 3 }], uses: { value: 3, max: 3 } });
				const { actor: gil } = mkAct133("m133_gil", "吉尔伽美什", { frameLid: "mf_gilgamesh", heat: 0, maxHeat: 8, items: [legR, stBlade, legNex] });
				await L.setTalentDie(gil, "gilgamesh", 6);
				await L.setTalentConfig(gil, { legionnaireRelCharges: 2, legionnairePushCharges: 1 });
				const lrSt = { actor: gil, item: legR, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [] } } };
				await steps133.get("initAttackData")(lrSt);
				ok(legR.system.uses.value === 0 && L.getTalentDie(gil, "gilgamesh") === 3 && lrSt.data._lancerCnExtraFlags?.legionnaireRel === 4 && lrSt.data._lancerCnExtraFlags?.legionnairePush === 1, "官方#2 军团战士步枪耗 2 可靠 + 1 推动充能应扣 3 次、降军备骰 6→3 并注可靠 4 与推动 1");

				// 超热能剑非危域 1/轮 -1 充能 + 3 自热
				const stbMsg = mkMsg133({ actor: gil, item: stBlade, targets: [{ uuid: foe1Tok.document.uuid, hit: true }] });
				await L.executeCardRider(stbMsg, L.analyzeCard(stbMsg), "superthermalHeat");
				ok(stBlade.system.uses.value === 1 && gil.system.heat.value === 3 && L.getCombatState(gil).usedSuperthermalRound === true, `官方#3 超热能剑非危域触发应扣 1 充能、自承 3 热并记 1/轮（uses=${stBlade.system.uses.value}, heat=${gil.system.heat.value}）`);

				// 军团巢房：部署 2 台军团无人机 → +4 额外伤害，压制协议赋予 +1 准度
				const { actor: ld1 } = mkAct133("d133_ld1", "军团无人机1", { type: "deployable", x: 1, y: 0, disp: 1, hp: 5, maxHp: 5, owner: { id: gil.id } });
				ld1.system.lid = "dep_legion_drone";
				const { actor: ld2 } = mkAct133("d133_ld2", "军团无人机2", { type: "deployable", x: 1, y: 1, disp: 1, hp: 5, maxHp: 5, owner: { id: gil.id } });
				ld2.system.lid = "dep_legion_drone";
				ok(L.findDeployedLegionDrones(gil).length === 2, "官方#4 findDeployedLegionDrones 应统计 2 台在场军团无人机");
				const lnDmgSt = { actor: gil, item: legNex, data: { damage: [{ type: "Kinetic", val: "3d6" }], bonus_damage: [], hit_results: [{ target: foe1Tok, hit: true }] } };
				await steps133.get("rollReliable")(lnDmgSt);
				ok(lnDmgSt.data.bonus_damage.some(b => String(b.val) === "4"), `官方#4 军团巢房 2 台在场无人机应注入 +4 额外伤害（实际 ${JSON.stringify(lnDmgSt.data.bonus_damage)}）`);
				ctx.game.user.targets = new Set([foe1Tok]);
				await L.executeTalentSheetAction(gil, "legionSuppress");
				const lnRollSt = { actor: gil, item: legNex, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: foe1Tok, uuid: foe1Tok.document.uuid, accuracy: 0, difficulty: 0 }] }, hit_results: [] } };
				await steps133.get("rollAttacks")(lnRollSt);
				ok(lnRollSt.data.acc_diff.targets[0].accuracy >= 1, "官方#4 军团压制协议应为军团巢房对该目标提供 +1 准度");
				ctx.game.user.targets = new Set();
			}

			// #5 & #6: 食人族 2 发弹仓与退壳爆发 + 融核步枪 "1-6" 不再崩成 -5
			{
				const cannW = mkWpn133("w133_can", "mw_hhs_155_cannibal", "HHS-155「食人族」", {
					size: "Heavy", weaponType: "CQB", tags: [{ lid: "tg_loading" }],
					profiles: [
						{ name: "单管", type: "CQB", damage: [{ type: "Kinetic", val: "2d6+4" }], range: [{ type: "Range", val: 3 }], tags: [{ lid: "tg_loading" }] },
						{ name: "双管", type: "CQB", damage: [{ type: "Kinetic", val: "3d6+4" }], range: [{ type: "Range", val: 3 }], tags: [{ lid: "tg_loading" }] },
					],
					selected_profile_index: 0, loaded: true,
				});
				const fusW = mkWpn133("w133_fus", "mw_fusion_rifle", "融核步枪", { weaponType: "Rifle", damage: [{ type: "Energy", val: "1-6" }], range: [{ type: "Range", val: 6 }] });
				const { actor: calMech } = mkAct133("m133_cal", "卡利班测试机", { x: 0, y: 0, items: [cannW, fusW] });
				await steps133.get("updateItemAfterAction")({ actor: calMech, item: cannW, data: {} });
				ok(cannW.system.loaded === true && L.cannibalShellsOf(calMech, cannW) === 1, `官方#5 食人族单管第 1 发后应保持已装填且剩 1 发（loaded=${cannW.system.loaded}, shells=${L.cannibalShellsOf(calMech, cannW)}）`);
				cannW.system.selected_profile_index = 1;
				cannW.system.active_profile = cannW.system.profiles[1];
				const dbBlocked = await steps133.get("initAttackData")({ actor: calMech, item: cannW, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [] } } });
				ok(dbBlocked === false, "官方#5 食人族仅剩 1 发时双管齐射应拦截");
				cannW.system.selected_profile_index = 0;
				cannW.system.active_profile = cannW.system.profiles[0];
				await steps133.get("updateItemAfterAction")({ actor: calMech, item: cannW, data: {} });
				ok(cannW.system.loaded === false && L.cannibalShellsOf(calMech, cannW) === 0, "官方#5 食人族单管第 2 发后应卸弹归零");
				const beforeCntC = posted133.length;
				cannW.system.loaded = true;
				await L.armRolandChamberIfEquipped(calMech, { reloadedItem: cannW });
				ok(L.cannibalShellsOf(calMech, cannW) === 2 && posted133.slice(beforeCntC).some(m => Boolean(m.getFlag("lancer-cn", "cannibalReloadBlastPrompt"))), "官方#5 食人族装填应恢复 2 发并弹出 5 动能退壳爆发提示卡");

				const fusDist4 = L.transformWeaponBaseDamage(fusW.system.damage, { actor: calMech, item: fusW, data: { hit_results: [{ target: foe1Tok, hit: true }] } });
				const fusDist9 = L.transformWeaponBaseDamage(fusW.system.damage, { actor: calMech, item: fusW, data: { hit_results: [{ target: foe2Tok, hit: true }] } });
				ok(fusDist4[0]?.val === "4" && fusDist9[0]?.val === "6", `官方#6 融核步枪按距夹取 1–6 能量（4格→${fusDist4[0]?.val}，9格→${fusDist9[0]?.val}，不再崩成 -5）`);
			}

			// #7-#11: D/D 288 + 因帕卡伊巨像爪 + 狼人电震利爪 + 黑券 + 铁磁流长枪
			{
				const ddW = mkWpn133("w133_dd", "mw_d_d_288", "D/D 288", {
					size: "Superheavy", weaponType: "Melee",
					profiles: [
						{ name: "未充能", type: "Melee", range: [{ type: "Threat", val: 1 }], damage: [{ type: "Kinetic", val: "1d6" }], tags: [] },
						{ name: "充能", type: "Melee", range: [{ type: "Threat", val: 3 }], damage: [{ type: "Explosive", val: "4d6+8" }], tags: [] },
					],
					selected_profile_index: 0,
				});
				const empW = mkWpn133("w133_emp", "mw_empakaai_alt_blackbeard_integrated", "“巨像”超温爪", { size: "Superheavy", weaponType: "Melee", range: [{ type: "Threat", val: 4 }], effect: "在掷骰前强迫目标机体豁免否则拉至邻接并擒拿。" });
				const bsW = mkWpn133("w133_bs", "mw_blackspot_targeting_laser", "“黑券”目标性辐射枪", { weaponType: "Rifle", range: [{ type: "Range", val: 15 }] });
				const ffW = mkWpn133("w133_ff", "mw_ferrofluid_lance", "铁磁流长枪", { weaponType: "Melee", range: [{ type: "Threat", val: 2 }], tags: [{ lid: "tg_round", val: 1 }], on_hit: "目标须通过机体豁免，否则固定。" });
				const { actor: zheng } = mkAct133("m133_zh", "郑和测试机", { items: [ddW, empW, bsW, ffW] });

				await L.onCreateChatMessage(mkMsg133({ actor: zheng, item: ddW, isAttack: false, actionName: "为D/D 288充能" }));
				ok(L.getCombatState(zheng).dd288Charging === true && zheng.statuses.has("slow") && zheng.statuses.has("cover_soft") && L.isCoreSustainedSlow(zheng), "官方#7 D/D 288 充能动作应挂缓慢+软掩护并入持续缓慢");
				await L.dischargeDd288(zheng, "自由动作释放");
				ok(!L.getCombatState(zheng).dd288Charging && !zheng.statuses.has("slow"), "官方#7 D/D 288 释放充能应切回未充能并解除缓慢");

				ok(L.canWeaponFireWhileJammed(empW) === true, "官方#8 巨像超温爪应在受扰白名单中");
				const empCard = mkMsg133({ actor: zheng, item: empW, targets: [{ uuid: foe1Tok.document.uuid, hit: true }] });
				const empInfo = L.analyzeCard(empCard);
				rollQueue133 = [3];
				await L.executeCardSave(empCard, empInfo.saves[0]);
				ok(zheng.statuses.has("grappled") && foe1.statuses.has("grappled") && foe1.statuses.has("immobilized"), "官方#8 巨像超温爪机体豁免失败应自动建立双方擒拿与目标固定");

				// 狼人电震利爪：非核心禁攻 + 友军结构伤升档 + 重/超重互斥
				const clawW = mkWpn133("w133_claw", "mw_integrated_shock_claws", "电震利爪", {
					size: "Superheavy", weaponType: "Melee",
					profiles: [{ name: "默认" }, { name: "受损" }, { name: "毁坏" }],
					selected_profile_index: 0,
				});
				const heavyOther = mkWpn133("w133_hv", "mw_heavy_machine_gun", "重机枪", { size: "Heavy", weaponType: "Cannon" });
				const { actor: lycan } = mkAct133("m133_lyc", "狼人", { frameLid: "mf_lycan", x: 1, y: 0, disp: 1, items: [clawW, heavyOther] });
				const clawNoCore = await steps133.get("initAttackData")({ actor: lycan, item: clawW, data: { attack_type: "Melee", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [] } } });
				ok(clawNoCore === false, "官方#9 电震利爪在狼嚎核心未激活时应拦截攻击");
				await L.onCreateChatMessage(mkMsg133({ actor: ally1, isAttack: false, flags: { tableStatuses: { actorUuid: ally1.uuid, kind: "structure", statuses: [] } } }));
				await L.activateCorePower(lycan);
				ok(clawW.system.selected_profile_index === 1, `官方#9 友军感应内受 1 次结构伤后启动狼嚎应自动切为受损档(1)（实际 ${clawW.system.selected_profile_index}）`);
				await L.onCreateChatMessage(mkMsg133({ actor: lycan, item: clawW, targets: [{ uuid: foe1Tok.document.uuid, hit: true }] }));
				const heavyBlocked = await steps133.get("initAttackData")({ actor: lycan, item: heavyOther, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [] } } });
				ok(heavyBlocked === false, "官方#9 同回合使用电震利爪后应拦截其他重型/超重型武器");

				// 黑券：命中后导引/巢房对其 +1 准度
				await L.onCreateChatMessage(mkMsg133({ actor: zheng, item: bsW, targets: [{ uuid: foe1Tok.document.uuid, hit: true }] }));
				const seekW = mkWpn133("w133_sk", "mw_ghoul_nexus", "测试巢房", { weaponType: "Nexus", tags: [{ lid: "tg_seeking" }] });
				const bsRollSt = { actor: zheng, item: seekW, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: { seeking: true }, targets: [{ target: foe1Tok, uuid: foe1Tok.document.uuid, accuracy: 0, difficulty: 0 }] }, hit_results: [] } };
				await steps133.get("rollAttacks")(bsRollSt);
				ok(bsRollSt.data.acc_diff.targets[0].accuracy >= 1, "官方#10 黑券命中后导引/巢房武器对目标应 +1 准度");

				// 铁磁流长枪：豁免失败双方不可常规清除固定 + 抛掷解除
				const ffMsg = mkMsg133({ actor: zheng, item: ffW, targets: [{ uuid: foe2Tok.document.uuid, hit: true }] });
				const ffInfo = L.analyzeCard(ffMsg);
				rollQueue133 = [2];
				await L.executeCardSave(ffMsg, ffInfo.saves[0]);
				ok(zheng.statuses.has("immobilized") && foe2.statuses.has("immobilized") && L.isCoreSustainedImmobilized(zheng) && L.isCoreSustainedImmobilized(foe2), "官方#11 铁磁流长枪豁免失败应令双方陷入不可常规清除的固定");
				await L.executeTalentSheetAction(zheng, "ferrofluidToss");
				ok(!zheng.statuses.has("immobilized") && !foe2.statuses.has("immobilized"), "官方#11 铁磁流长枪抛掷应同时解除双方固定");
			}

			// #12-#16: 寺岛之刃 + 剥皮者 + 骏逆回环 + 马拉松弧弓 + 解脱者
			{
				const teraW = mkWpn133("w133_tera", "mw_terashima_blade", "寺岛之刃", {
					weaponType: "Melee", range: [{ type: "Threat", val: 1 }],
					profiles: [{ name: "无架势" }, { name: "挑衅架势" }, { name: "暴风架势" }, { name: "尊主架势" }, { name: "气流架势" }],
					selected_profile_index: 3,
				});
				const rifleTmp = mkWpn133("w133_rf", "mw_assault_rifle", "突击步枪", { weaponType: "Rifle" });
				const calW = mkWpn133("w133_calw", "mw_caliban_integrated", "剥皮者", { weaponType: "CQB" });
				const retW = mkWpn133("w133_ret", "mw_retort_loop", "骏逆回环", {
					size: "Heavy", weaponType: "Cannon",
					profiles: [
						{ name: "0", damage: [{ type: "Kinetic", val: "3" }], tags: [] },
						{ name: "1", damage: [{ type: "Kinetic", val: "1d6+3" }], tags: [] },
						{ name: "2", damage: [{ type: "Kinetic", val: "2d6+3" }], tags: [] },
						{ name: "3", damage: [{ type: "Kinetic", val: "3d6+3" }], tags: [] },
					],
					selected_profile_index: 0,
				});
				const empBow = mkWpn133("w133_ebow", "mw_emperor_integrated", "马拉松弧弓", { weaponType: "Launcher", range: [{ type: "Line", val: 15 }] });
				const { actor: samurai, tok: samuraiTok } = mkAct133("m133_sam", "阿特拉斯测试机", { items: [teraW, rifleTmp, calW, retW, empBow] });

				const lordBlocked = await steps133.get("initAttackData")({ actor: samurai, item: rifleTmp, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [] } } });
				ok(lordBlocked === false, "官方#12 寺岛之刃「尊主架势」应拦截远程攻击");
				const missLordRiders = L.collectWeaponAttackRiders(null, { targets: [{ uuid: samuraiTok.document.uuid, hit: false, crit: false }] }, rifleTmp, foe1, 12);
				ok(missLordRiders.some(r => r.kind === "terashimaLordDeflect"), "官方#12 远程未命中尊主架势持有者应触发弹反按钮");
				await L.setActorStatus(samuraiTok.document.uuid, "stunned", true);
				ok(teraW.system.selected_profile_index === 0, "官方#12 陷入晕眩时寺岛之刃应自动退回无架势(0)");

				ok(L.collectWeaponAttackRiders(null, { targets: [{ uuid: foe1Tok.document.uuid, hit: false }] }, calW, samurai, 12).some(r => r.kind === "calibanButtstock"), "官方#13 剥皮者霰弹枪应提供枪托砸击 1 动能 + 击退 1 按钮");

				// 骏逆回环：受敌方伤害充能 0→1→2，开火快照 2d6+3 后清零归 0
				await samurai.damageCalc({ Kinetic: 3 }, { dmgCtx: { attackerUuid: foe1.uuid } });
				await samurai.damageCalc({ Kinetic: 3 }, { dmgCtx: { attackerUuid: foe1.uuid } });
				ok(retW.system.selected_profile_index === 2, `官方#14 骏逆回环受敌伤 2 次应升至 2 充能（实际 ${retW.system.selected_profile_index}）`);
				const retMsg = mkMsg133({ actor: samurai, item: retW, targets: [{ uuid: foe1Tok.document.uuid, hit: true }], flags: { attackProfileIndex: 2 } });
				await L.onCreateChatMessage(retMsg);
				ok(retW.system.selected_profile_index === 0 && retMsg.getFlag("lancer-cn", "cpDamageMod")?.retortCharges === 2, "官方#14 骏逆回环开火应快照 2 充能并立即清零归 0");
				const retDmg = L.transformWeaponBaseDamage(retW.system.profiles[0].damage, { actor: samurai, item: retW, data: { lancerCnDamageMod: { retortCharges: 2 } } });
				ok(retDmg[0]?.val === "2d6+3", `官方#14 骏逆回环伤害流应按快照充能掷 2d6+3（实际 ${retDmg[0]?.val}）`);

				// 马拉松弧弓：排除友军 + 无盾 2 / 有盾超充 +4
				const bowSt = { actor: samurai, item: empBow, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: ally1Tok, uuid: ally1Tok.document.uuid }, { target: ally2Tok, uuid: ally2Tok.document.uuid }, { target: foe1Tok, uuid: foe1Tok.document.uuid }] } } };
				await steps133.get("initAttackData")(bowSt);
				ok(bowSt.data.acc_diff.targets.length === 1 && bowSt.data.acc_diff.targets[0].target === foe1Tok, "官方#15 马拉松弧弓应排除线形内友军不予攻击");
				const bowMsg = mkMsg133({ actor: samurai, item: empBow, targets: [{ uuid: foe1Tok.document.uuid, hit: true }], flags: { emperorBowAllyUuids: [ally1Tok.document.uuid, ally2Tok.document.uuid] } });
				await L.executeCardRider(bowMsg, L.analyzeCard(bowMsg), "emperorBowShield");
				ok(ally1.system.overshield.value === 2 && ally2.system.overshield.value === 7 && L.getCombatState(ally2).emperorSuperchargeTurnsLeft === 2, `官方#15 马拉松弧弓应给无盾友军 2 护盾、有盾友军 3→7 超充（实际 ally1=${ally1.system.overshield.value}, ally2=${ally2.system.overshield.value}）`);

				// 解脱者：不足以破构/摧毁降为可靠 2 能量，足以破构保留全伤
				const unrLow = L.previewDamageCalc(foe1, [{ type: "Energy", amount: 6 }], { dmgCtx: { isUnraveler: true } });
				const unrBreak = L.previewDamageCalc(foe1, [{ type: "Energy", amount: 10 }], { dmgCtx: { isUnraveler: true } });
				ok(unrLow.hpLoss === 2 && unrLow.unravelerDowngraded === true && unrBreak.hpLoss === 10, `官方#16 解脱者 6 伤对 10 HP 应降为可靠 2（实际 ${unrLow.hpLoss}），10 伤破构保留全额（实际 ${unrBreak.hpLoss}）`);
			}

			// #17-#21: 克拉尔步枪 + 扭曲步枪 + 电箭巢房 + 熔渣炮 + 猎虎格斗臂套
			{
				const kraulW = mkWpn133("w133_kr", "mw_kraul_rifle", "克拉尔步枪", { weaponType: "CQB" });
				const warpW = mkWpn133("w133_wp", "mw_warp_rifle", "扭曲步枪", { weaponType: "Rifle", on_hit: "目标必须通过工程豁免，否则瞬间移动。" });
				const boltW = mkWpn133("w133_bn", "mw_bolt_nexus", "电箭巢房", { weaponType: "Nexus", profiles: [{ name: "默认" }, { name: "目标捕获" }], selected_profile_index: 0 });
				const slagW = mkWpn133("w133_sl", "mw_slag_cannon", "熔渣炮", { weaponType: "Cannon" });
				const xiaoW = mkWpn133("w133_xl", "mw_xiaoli_combat_sheathe", "“猎虎”格斗臂套", { weaponType: "Melee", range: [{ type: "Threat", val: 1 }] });
				const { actor: p2Mech } = mkAct133("m133_p2", "补充书 P2 机", { items: [kraulW, warpW, boltW, slagW, xiaoW] });

				await L.onCreateChatMessage(mkMsg133({ actor: p2Mech, item: kraulW, targets: [{ uuid: foe1Tok.document.uuid, hit: true }] }));
				ok(Boolean(L.getCombatState(foe1).kraulHarpoonedByUuid), "官方#17 克拉尔步枪命中应标记目标被鱼叉刺穿");
				await L.onOverwatchTokenUpdate(foe1Tok.document, { x: 500, y: 0 }, { movementAction: "teleport", _preMoveSnap: { x: 400, y: 0, elevation: 0 } });
				ok(!L.getCombatState(foe1).kraulHarpoonedByUuid, "官方#17 克拉尔目标瞬间移动应自动断开鱼叉缆绳");

				await foe1.damageCalc({ Energy: 5 }, { dmgCtx: { isWarpRifle: true } });
				const warpMsg = mkMsg133({ actor: p2Mech, item: warpW, targets: [{ uuid: foe1Tok.document.uuid, hit: true }] });
				const warpInfo = L.analyzeCard(warpMsg);
				rollQueue133 = [3];
				await L.executeCardSave(warpMsg, warpInfo.saves[0]);
				ok(posted133.some(m => String(m.content || "").includes("瞬间移动 5 格")), "官方#18 扭曲步枪工程豁免失败应联动实际伤害播报瞬间移动 5 格");

				await L.onCreateChatMessage(mkMsg133({ actor: p2Mech, item: boltW, targets: [{ uuid: foe1Tok.document.uuid, hit: true }] }));
				ok(boltW.system.selected_profile_index === 1, "官方#19 电箭巢房命中后应自动切换至「目标捕获」(1)");
				await steps133.get("initAttackData")({ actor: p2Mech, item: boltW, data: { attack_type: "Ranged", acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: foe2Tok, uuid: foe2Tok.document.uuid }] } } });
				ok(boltW.system.selected_profile_index === 0, "官方#19 电箭巢房攻击新目标应自动退回「默认」(0)");

				ok(L.collectWeaponAttackRiders(null, { targets: [{ uuid: foe1Tok.document.uuid, hit: true }] }, slagW, p2Mech, 12).some(r => r.kind === "slagCannonDeploy"), "官方#20 熔渣炮应提供一键部署熔渣堆按钮");
				const xlHtml = L.targetPanelHTML({ title: "猎虎格斗臂套", flow: { state: { actor: p2Mech, item: xiaoW } }, aoe: [], collapsed: false }, [
					{ id: "a", name: "E1", img: "", side: "enemy", distance: 1, inRange: true, targeted: true },
					{ id: "b", name: "E2", img: "", side: "enemy", distance: 1, inRange: true, targeted: true },
					{ id: "c", name: "E3", img: "", side: "enemy", distance: 1, inRange: true, targeted: true },
				]);
				ok(L.canWeaponFireWhileJammed(xiaoW) && xlHtml.includes("猎虎格斗臂套") && xlHtml.includes("3/2"), "官方#21 猎虎格斗臂套应入受扰白名单并在目标面板提示 2 目标上限");

				// 阶段 2 覆盖清单核对：全部 20 项待处理官方补充书武器 + 猎虎格斗臂套（109/109 核心+官方 100% 覆盖）
				const mjsSrc133 = file("scripts/lancer-cn.mjs");
				const expectedPhase2Lids = [
					"mw_legionnaire_battle_rifle", "mw_superthermal_blade", "mw_legion_nexus", "mw_hhs_155_cannibal",
					"mw_fusion_rifle", "mw_d_d_288", "mw_empakaai_alt_blackbeard_integrated", "mw_integrated_shock_claws",
					"mw_blackspot_targeting_laser", "mw_ferrofluid_lance", "mw_terashima_blade", "mw_caliban_integrated",
					"mw_retort_loop", "mw_emperor_integrated", "mw_unraveler",
					"mw_kraul_rifle", "mw_warp_rifle", "mw_bolt_nexus", "mw_slag_cannon", "mw_xiaoli_combat_sheathe",
				];
				const missingPhase2 = expectedPhase2Lids.filter(id => !mjsSrc133.includes(id));
				ok(missingPhase2.length === 0, `v1.33.0 阶段 2 清单校验：全部官方补充书武器均已显式覆盖（缺失：${missingPhase2.join(", ") || "无"}）`);
			}

			ctx.CONFIG.Actor.documentClass = prevActorCls133;
			ctx.game.combat = prevCombat133;
			ctx.canvas = prevCanvas133;
			ctx.game.users = prevUsers133;
			ctx.ChatMessage = prevChat133;
			ctx.game.messages = prevMsgs133;
			ctx.fromUuidSync = prevFromUuid133;
			ctx.game.lancer.flows = prevFlows133;
			ctx.game.lancer.flowSteps = prevFlowSteps133;
			ctx.Roll = prevRoll133;
			ctx.game.user.targets = prevTargets133;
			ctx.game.user.isGM = prevIsGM133;
		}

		// ---- v1.34.0 武器自动化阶段 3 全量回归测试（第三方扩展 & 专业牌照全部 83 项待处理武器 → 全库 203/203 机甲武器 + 17 改装 + 8 步战武器 100% 覆盖）
		{
			const L = ctx.LancerCN;
			const prevCombat134 = ctx.game.combat;
			const prevCanvas134 = ctx.canvas;
			const prevUsers134 = ctx.game.users;
			const prevChat134 = ctx.ChatMessage;
			const prevMsgs134 = ctx.game.messages;
			const prevFromUuid134 = ctx.fromUuidSync;
			const prevFlows134 = ctx.game.lancer.flows;
			const prevFlowSteps134 = ctx.game.lancer.flowSteps;
			const prevRoll134 = ctx.Roll;
			const prevTargets134 = ctx.game.user.targets;
			const prevIsGM134 = ctx.game.user.isGM;
			const prevActorCls134 = ctx.CONFIG.Actor.documentClass;

			const posted134 = [];
			const actorMap134 = new Map();
			const tokenList134 = [];
			const regions134 = [];
			ctx.ChatMessage = {
				getSpeaker: ({ actor } = {}) => ({ actor: actor?.id ?? null, alias: actor?.name ?? "" }),
				create: async data => {
					const m = {
						id: `m134_${posted134.length + 1}`,
						isAuthor: true,
						...data,
						flags: data.flags ?? {},
						getFlag: (mod, k) => m.flags?.[mod]?.[k],
						setFlag: async (mod, k, v) => { m.flags[mod] = { ...(m.flags[mod] ?? {}), [k]: v }; return m; },
						update: async patch => { Object.assign(m, patch); return m; },
					};
					posted134.push(m);
					return m;
				},
			};
			ctx.game.messages = { contents: posted134, get: id => posted134.find(m => m.id === id) };
			ctx.game.users = { activeGM: { isSelf: true, id: "gm134" } };
			ctx.game.user.isGM = false;
			ctx.game.user.targets = new Set();
			ctx.fromUuidSync = u => actorMap134.get(u) ?? null;
			ctx.canvas = {
				grid: {
					size: 100,
					type: 1,
					getOffset: pt => ({ i: Math.round((pt?.y ?? 0) / 100), j: Math.round((pt?.x ?? 0) / 100) }),
					getCenterPoint: off => ({ x: (off?.j ?? 0) * 100 + 50, y: (off?.i ?? 0) * 100 + 50 }),
					measurePath: pts => {
						const a = pts[0], b = pts[pts.length - 1];
						const dist = Math.max(Math.abs(Math.round(((b?.x ?? 0) - (a?.x ?? 0)) / 100)), Math.abs(Math.round(((b?.y ?? 0) - (a?.y ?? 0)) / 100)));
						return { distance: dist, spaces: dist };
					},
				},
				scene: {
					grid: { size: 100 },
					dimensions: { size: 100 },
					tokens: tokenList134,
					regions: regions134,
					createEmbeddedDocuments: async (type, docs) => {
						const created = docs.map((d, i) => ({
							id: `${type}134_${regions134.length + i + 1}`,
							...d,
							setFlag: async (mod, k, v) => { d.flags = d.flags ?? {}; d.flags[mod] = { ...(d.flags[mod] ?? {}), [k]: v }; },
						}));
						if (type === "Region") regions134.push(...created);
						return created;
					},
					deleteEmbeddedDocuments: async (type, ids) => {
						if (type === "Region") {
							for (const id of ids) {
								const idx = regions134.findIndex(r => r.id === id);
								if (idx >= 0) regions134.splice(idx, 1);
							}
						}
						return ids;
					},
				},
				tokens: { placeables: tokenList134, get: id => tokenList134.find(t => t.id === id), controlled: [] },
			};
			let rollQueue134 = [];
			ctx.Roll = class FakeRoll134 {
				constructor(formula) { this.formula = String(formula); this.total = 0; this.terms = []; }
				async evaluate() {
					if (rollQueue134.length) this.total = rollQueue134.shift();
					else if (/^\d+$/.test(this.formula.trim())) this.total = Number(this.formula.trim());
					else this.total = 5;
					return this;
				}
				async getTooltip() { return ""; }
				async toMessage(data) { return ctx.ChatMessage.create(data ?? {}); }
			};

			const mkActor134 = (id, name, { type = "mech", hp = 12, maxHp = 12, struct = 4, heat = 0, maxHeat = 8, burn = 0, armor = 1, os = 0, size = 1, grit = 2, repairs = 4, disp = 1, x = 0, y = 0, items = [], flags = {}, statuses = [] } = {}) => {
				const st = new Set(statuses);
				const aFlags = { "lancer-cn": { ...(flags["lancer-cn"] ?? {}) } };
				const effects = [];
				const actor = {
					id, uuid: `Actor.${id}`, type, name, isOwner: true, statuses: st, effects,
					items: [...items],
					system: {
						hp: { value: hp, max: maxHp },
						structure: { value: struct, max: struct },
						heat: { value: heat, max: maxHeat },
						burn, armor, size, grit, save: 12, sensor_range: 10, speed: 4,
						repairs: { value: repairs, max: repairs },
						overshield: { value: os, max: 10 },
						hull: 0, agi: 0, sys: 0, eng: 0,
						loadout: { frame: { value: { system: { lid: "mf_everest", core_system: { integrated: [] } } } }, weapon_mounts: [] },
					},
					flags: aFlags,
					getFlag: (mod, k) => aFlags[mod]?.[k],
					setFlag: async (mod, k, v) => { aFlags[mod] = { ...(aFlags[mod] ?? {}), [k]: v }; return actor; },
					unsetFlag: async (mod, k) => { if (aFlags[mod]) delete aFlags[mod][k]; return actor; },
					toggleStatusEffect: async (sid, { active } = {}) => { if (active) st.add(sid); else st.delete(sid); return true; },
					update: async patch => {
						for (const [k, v] of Object.entries(patch)) {
							if (k === "system.hp.value") actor.system.hp.value = v;
							else if (k === "system.heat.value") actor.system.heat.value = v;
							else if (k === "system.burn") actor.system.burn = v;
							else if (k === "system.overshield.value") actor.system.overshield.value = v;
							else if (k === "system.repairs.value") actor.system.repairs.value = v;
						}
						return actor;
					},
					createEmbeddedDocuments: async (kind, docs) => {
						if (kind === "ActiveEffect") {
							const created = docs.map((d, i) => ({
								id: `ef134_${effects.length + i + 1}`,
								...d,
								getFlag: (mod, k) => d.flags?.[mod]?.[k],
								update: async p => { Object.assign(d, p); },
							}));
							effects.push(...created);
							return created;
						}
						return [];
					},
					deleteEmbeddedDocuments: async (kind, ids) => {
						if (kind === "ActiveEffect") {
							for (const eid of ids) {
								const ix = effects.findIndex(e => e.id === eid);
								if (ix >= 0) effects.splice(ix, 1);
							}
						}
						return ids;
					},
					is_mech: () => type === "mech",
					is_npc: () => type === "npc",
					is_deployable: () => type === "deployable",
				};
				for (const it of actor.items) { it.parent = actor; it.actor = actor; }
				const tokDoc = {
					id: `tok_${id}`, uuid: `Scene.s134.Token.tok_${id}`, name, x, y, elevation: 0, disposition: disp, hidden: false, actor,
					flags: {},
					getFlag: (mod, k) => tokDoc.flags?.[mod]?.[k],
					setFlag: async (mod, k, v) => { tokDoc.flags[mod] = { ...(tokDoc.flags[mod] ?? {}), [k]: v }; },
					update: async patch => { Object.assign(tokDoc, patch); tok.x = tokDoc.x; tok.y = tokDoc.y; },
				};
				const tok = { id: tokDoc.id, uuid: tokDoc.uuid, name, x, y, center: { x: x + 50, y: y + 50 }, visible: true, actor, document: tokDoc };
				actor.token = tokDoc;
				actor.getActiveTokens = () => [tok];
				actorMap134.set(actor.uuid, actor);
				actorMap134.set(tokDoc.uuid, tokDoc);
				tokenList134.push(tok);
				return { actor, tok, tokDoc };
			};

			const mkWpn134 = (id, lid, name, { size = "Main", type = "Rifle", range = [{ type: "Range", val: 10 }], damage = [{ type: "Kinetic", val: "1d6" }], tags = [], profiles = null, uses = undefined, loaded = true, effect = "", on_attack = "", on_hit = "", on_crit = "", no_mods = false, no_bonus_damage = false, mod = null } = {}) => {
				const profList = profiles ?? [{ name, type, range, damage, tags, effect, on_attack, on_hit, on_crit }];
				const w = {
					id, uuid: `Item.${id}`, type: "mech_weapon", name,
					system: {
						lid, size, loaded, destroyed: false, selected_profile_index: 0, profiles: profList,
						active_profile: profList[0],
						effect, on_attack, on_hit, on_crit,
						...(no_mods ? { no_mods: true } : {}),
						...(no_bonus_damage ? { no_bonus_damage: true } : {}),
						...(mod ? { mod: { value: mod } } : {}),
						...(uses !== undefined ? { uses: { value: uses, max: uses } } : {}),
					},
					is_mech_weapon: () => true,
					isLoading: () => (w.system.profiles[w.system.selected_profile_index]?.tags ?? []).some(t => t.lid === "tg_loading"),
					isLimited: () => (w.system.profiles[w.system.selected_profile_index]?.tags ?? []).some(t => t.lid === "tg_limited"),
					update: async patch => {
						if ("system.loaded" in patch) w.system.loaded = patch["system.loaded"];
						if ("system.destroyed" in patch) w.system.destroyed = patch["system.destroyed"];
						if ("system.selected_profile_index" in patch) {
							w.system.selected_profile_index = patch["system.selected_profile_index"];
							w.system.active_profile = w.system.profiles[w.system.selected_profile_index] ?? w.system.profiles[0];
						}
						if ("system.uses.value" in patch) w.system.uses.value = patch["system.uses.value"];
						return w;
					},
				};
				actorMap134.set(w.uuid, w);
				return w;
			};

			// 注册精简 flowSteps 验证阶段 3 武器全链路
			const steps134 = new Map([
				["initAttackData", async state => {
					state.data.acc_diff = state.data.acc_diff ?? { base: { accuracy: 0, difficulty: 0 }, weapon: { accurate: false, inaccurate: false, engaged: false, thrown: false, seeking: false }, targets: [] };
					return true;
				}],
				["checkWeaponLoaded", async state => state.item?.system?.loaded !== false],
				["checkItemLimited", async () => true],
				["setAttackTags", async () => true],
				["applySelfHeat", async state => {
					const h = Number(state.data?.self_heat) || 0;
					if (h > 0 && state.actor) state.actor.system.heat.value = (Number(state.actor.system.heat.value) || 0) + h;
					return true;
				}],
				["updateItemAfterAction", async state => {
					if (state.item?.isLoading?.()) state.item.system.loaded = false;
					return true;
				}],
				["rollAttacks", async () => true],
				["printAttackCard", async state => {
					const targets = state.cardTargets ?? [{ uuid: "Scene.s134.Token.tok_en134", name: "敌机", hit: true, crit: false }];
					const msg = await ctx.ChatMessage.create({
						speaker: { actor: state.actor?.id },
						content: `<div class="lancer-header">${state.item?.name ?? "攻击"}</div>`,
						flags: { lancer: { attackData: { targets, attackerUuid: state.actor?.uuid, attackerItemUuid: state.item?.uuid } } },
					});
					state._card = msg;
					await L.onCreateChatMessage(msg);
					return true;
				}],
				["setDamageTags", async () => true],
				["rollNormalDamage", async state => {
					state.data.damage_results = state.data.damage_results ?? [];
					return true;
				}],
				["rollCritDamage", async state => {
					state.data.crit_damage_results = state.data.crit_damage_results ?? [];
					return true;
				}],
				["applyOverkillHeat", async () => true],
				["printDamageCard", async () => true],
				["applyStabilizeUpdates", async state => {
					if (state.actor) state.actor.system.heat.value = 0;
					return true;
				}],
			]);
			ctx.game.lancer.flowSteps = steps134;
			const launched134 = [];
			ctx.game.lancer.flows = new Map([
				["WeaponAttackFlow", class FakeWaf134 {
					constructor(itemOrUuid, opts = {}) { this.item = itemOrUuid; this.opts = opts; this.state = { data: {} }; }
					async begin() { launched134.push({ item: this.item, opts: this.opts }); return true; }
				}],
				["DamageRollFlow", class FakeDrf134 {
					constructor(uuid, opts = {}) { this.uuid = uuid; this.opts = opts; this.state = { data: { ...opts } }; }
					async begin() { launched134.push({ damageRoll: true, uuid: this.uuid, opts: this.opts }); return true; }
				}],
				["StatRollFlow", class FakeSrf134 {
					constructor(uuid, opts = {}) { this.uuid = uuid; this.opts = opts; this.state = { data: { ...opts, result: { total: rollQueue134.length ? rollQueue134.shift() : 5 } } }; }
					async begin() { return true; }
				}],
			]);
			ctx.game.combat = { round: 1, turn: 0, started: true, combatant: null, combatants: [] };
			L.patchLancerFlows();
			ctx.CONFIG.Actor.documentClass = class FakeActor134 {
				async damageCalc(d, o) {
					const tot = (d?.Kinetic || 0) + (d?.Energy || 0) + (d?.Explosive || 0);
					this.system.hp.value = Math.max(0, (Number(this.system.hp.value) || 0) - tot);
					return true;
				}
			};
			L.patchTrueblackDamageCalc();

			const { actor: p3Mech, tok: p3Tok } = mkActor134("p3m", "三方测试机", { x: 0, y: 0, disp: 1, armor: 1, grit: 2, repairs: 4 });
			const { actor: p3Enemy, tok: p3EnTok } = mkActor134("en134", "三方敌机", { type: "npc", x: 300, y: 0, disp: -1, hp: 10, maxHp: 10, struct: 0 });
			const { actor: p3Enemy2, tok: p3EnTok2 } = mkActor134("en134b", "三方敌机B", { type: "npc", x: 400, y: 0, disp: -1, hp: 10, maxHp: 10, struct: 0 });
			const { actor: p3Ally, tok: p3AllyTok } = mkActor134("al134", "三方友机", { x: 100, y: 0, disp: 1, hp: 6, maxHp: 12, repairs: 3 });

			// === 批次 1：10 项已有 P1 第三方武器修复验证 ===
			{
				// #1 mw_ext_wodeng_mk12：协定切换稳定器 + 持续固定 + 免疫强制移动 + 伏卧自动关闭
				const mk12W = mkWpn134("w_mk12", "mw_ext_wodeng_mk12", "Mk 12 底盘支援武器", {
					size: "Superheavy", type: "Cannon",
					profiles: [
						{ name: "标准", type: "Cannon", range: [{ type: "Range", val: 15 }], damage: [{ type: "Kinetic", val: "3d6" }], tags: [{ lid: "tg_inaccurate" }] },
						{ name: "稳定器激活", type: "Cannon", range: [{ type: "Range", val: 15 }], damage: [{ type: "Kinetic", val: "4d6" }], tags: [{ lid: "tg_loading" }] },
					],
				});
				p3Mech.items.push(mk12W);
				await L.setWodengMk12Stabilizer(p3Mech, true);
				ok(mk12W.system.selected_profile_index === 1 && L.isCoreSustainedImmobilized(p3Mech) && L.isImmuneToForcedMove(p3Mech), "三方P1#1 Mk 12 激活稳定器应切档 1、受持续固定保护并免疫强制移动");
				await L.setActorStatus(p3Tok.uuid, "prone", true);
				ok(!L.getCombatState(p3Mech).wodengMk12Stabilized && mk12W.system.selected_profile_index === 0, "三方P1#1 Mk 12 陷入伏卧应自动关闭稳定器并退回标准档");
				await L.setActorStatus(p3Tok.uuid, "prone", false);

				// #3 mw_ext_ifrit_slip：屏蔽武器改装 + 系统豁免 onAttack
				const slipW = mkWpn134("w_slip", "mw_ext_ifrit_slip", "滑移枪", {
					type: "CQB", range: [{ type: "Cone", val: 3 }], damage: [], no_mods: true,
					mod: { name: "高热炸药", system: { lid: "wm_thermal_charge" } },
					effect: "攻击时：受影响区域内角色必须通过系统豁免，否则受到 1d6 能量伤害，并被瞬间移动到你选择的方向 2 空间。",
				});
				const slipCls = L.classifyAttackCard(slipW, null, 12, p3Mech);
				ok(L.weaponModLidOf(slipW) === "" && slipCls.saves.some(s => s.key === "sys" && s.onAttack), "三方P1#3 滑移枪应屏蔽武器改装并令系统豁免按 onAttack 覆盖全区域");

				// #4 mw_ext_affinity_edge：禁常攻 + 1/回合非反应未命中反击
				const affW = mkWpn134("w_aff", "mw_ext_affinity_edge", "亲和之锋", { type: "Melee", range: [{ type: "Threat", val: 1 }], damage: [{ type: "Energy", val: "1d6" }] });
				p3Mech.items.push(affW);
				const affNorm = await steps134.get("initAttackData")({ actor: p3Mech, item: affW, data: {} });
				const affDef = L.findDefenderReactionActor([{ uuid: p3Tok.uuid, hit: false, crit: false }], "affinityEdgeCounter", { attacker: p3Enemy });
				ok(affNorm === false && Boolean(affDef?.reactor === p3Mech), "三方P1#4 亲和之锋应拦截常规攻击并在未命中时查找 1/回合非反应反击者");

				// #5 mw_piof_grim_harvest_scythe：已部署镰刀无人机测距与被毁禁攻
				const scytheW = mkWpn134("w_scy", "mw_piof_grim_harvest_scythe", "残酷收割", { size: "Superheavy", type: "Melee", range: [{ type: "Threat", val: 1 }], damage: [{ type: "Energy", val: "2d6" }] });
				const { actor: scyDep } = mkActor134("dep_scy", "镰刀无人机", { type: "deployable", hp: 0, maxHp: 10, x: 200, y: 0, disp: 1 });
				scyDep.system.lid = "dep_scythe_drone";
				scyDep.system.owner = { id: p3Mech.id };
				const scyBlocked = await steps134.get("initAttackData")({ actor: p3Mech, item: scytheW, data: {} });
				scyDep.system.hp.value = 10;
				const scyLive = L.findDeployedScytheDrone(p3Mech);
				ok(scyBlocked === false && Boolean(scyLive && !scyLive.destroyed), "三方P1#5 残酷收割镰刀无人机被毁时禁攻，存活时可识别用于测距");

				// #6 mw_kkca_chakram_chain：投掷后记录待下回合返航，且不被猎人 II 同回合吞掉
				const chakW = mkWpn134("w_chak", "mw_kkca_chakram_chain", "轮刃锁鞭", { size: "Auxiliary", type: "Melee", range: [{ type: "Threat", val: 1 }], tags: [{ lid: "tg_thrown", val: 5 }] });
				await L.markWeaponThrown(p3Mech, chakW, p3EnTok.uuid);
				ok(Boolean(L.getCombatState(p3Mech).chakramReturnPending), "三方P1#6 轮刃锁鞭投掷后应记录待下回合末自动返航状态");
				await L.retrieveThrownWeapon(p3Mech, "all", { notify: false });
				ok(!L.getCombatState(p3Mech).chakramReturnPending, "三方P1#6 手动拾回轮刃锁鞭后应清除待返航状态");

				// #7 mw_ch_demons_fang：受扰可用白名单
				const dfW = mkWpn134("w_df", "mw_ch_demons_fang", "恶魔之牙", { type: "Melee", range: [{ type: "Threat", val: 1 }], damage: [{ type: "Kinetic", val: "1d6+3" }] });
				ok(L.canWeaponFireWhileJammed(dfW), "三方P1#7 恶魔之牙应加入受扰可用白名单");

				// #8 mw_ch_shock_whip：会心系统豁免 critOnly=true 且成功受损
				const swW = mkWpn134("w_sw", "mw_ch_shock_whip", "休克鞭", { type: "Melee", effect: "<b>会心一击：</b>目标必须通过<b>系统</b>豁免否则<b>受扰</b>直至他们下一回合结束，成功则<b>受损</b>直到他们下一回合结束。" });
				const swCls = L.classifyAttackCard(swW, null, 12, p3Mech);
				ok(swCls.saves.length === 1 && swCls.saves[0].key === "sys" && swCls.saves[0].critOnly === true && swCls.saves[0].failStatuses.includes("jammed") && swCls.saves[0].passStatuses.includes("impaired"), "三方P1#8 休克鞭应解析为仅会心触发的系统豁免（败受扰/胜受损）");

				// #9 mw_ch_blackjack：张弓射程 15 + 2d6+3 动能 + 动作卡无假伤害按钮
				const bjW = mkWpn134("w_bj", "mw_ch_blackjack", "黑荚克战斗弓", { type: "Launcher", range: [{ type: "Range", val: 10 }], damage: [{ type: "Kinetic", val: "1d6+3" }] });
				p3Mech.items.push(bjW);
				const bjCard = L.analyzeCard({
					speaker: { actor: p3Mech.id },
					content: `<div class="lancer-header">张弓</div><div class="effect-text">射程增加到 15，并在下一次攻击时造成 2d6+3 动能伤害。</div>`,
					flags: { lancer: { actionData: { system: bjW.id, action: { name: "张弓", detail: "下一次攻击时造成 2d6+3 动能伤害" } } } },
					getFlag: (m, k) => (m === "lancer" && k === "actionData" ? { system: bjW.id, action: { name: "张弓" } } : undefined),
				});
				await L.setCombatState(p3Mech, { blackjackDrawn: true });
				const bjReach = L.attackReach({ state: { actor: p3Mech, item: bjW } });
				const bjDmg = L.transformWeaponBaseDamage([{ type: "Kinetic", val: "1d6+3" }], { actor: p3Mech, item: bjW, data: { lancerCnDamageMod: { blackjackDrawn: true } } });
				ok(!bjCard?.nonAttackDamage && bjReach.reach === 15 && bjDmg[0]?.val === "2d6+3", "三方P1#9 黑荚克「张弓」动作卡不出假伤害，激活后射程升至 15 且基础伤转为 2d6+3");
				await L.setCombatState(p3Mech, { blackjackDrawn: false });

				// #10 mw_pl_buckler：收起弹道板不经通用 selfAutoStatuses 误挂缓慢
				const bkW = mkWpn134("w_bk", "mw_pl_buckler", "弹道臂盾", { type: "Melee" });
				p3Mech.items.push(bkW);
				const bkAnalyze = L.analyzeCard({
					speaker: { actor: p3Mech.id },
					content: `<div class="lancer-header">伸缩弹道板</div><div class="effect-text">伸出期间自身缓慢，对反应攻击获得抗性。</div>`,
					flags: { lancer: { actionData: { system: bkW.id, action: { name: "伸缩弹道板" } } } },
					getFlag: (m, k) => (m === "lancer" && k === "actionData" ? { system: bkW.id, action: { name: "伸缩弹道板" } } : undefined),
				});
				ok(!(bkAnalyze?.selfAutoStatuses ?? []).includes("slow"), "三方P1#10 弹道臂盾伸缩动作卡应屏蔽通用 selfAutoStatuses 的 slow，避免收起时误挂");
			}

			// === 批次 2：15 项通用第三方扩展 P1 武器验证 ===
			{
				// 快循环导弹支架：可变伤型
				const fcW = mkWpn134("w_fc", "mw_ext_fast_cycle_missile_rack", "快循环导弹支架", { type: "Nexus", damage: [{ type: "Variable", val: "1d6+3" }] });
				await L.setTalentConfig(p3Mech, { varDmgTypes: { [L.weaponTrackKey(fcW)]: "Explosive" } });
				const fcDmg = L.transformWeaponBaseDamage([{ type: "Variable", val: "1d6+3" }], { actor: p3Mech, item: fcW, data: {} });
				ok(L.itemHasVariableDamage(fcW) && fcDmg[0]?.type === "Explosive", "通用P1#1 快循环导弹支架应支持 3 系可变伤型选择");

				// 绝唱归零长矛：保护盟友后 AP 且去不准
				const ssW = mkWpn134("w_ss", "mw_ext_swan_song_lance", "绝唱归零长矛", { size: "Heavy", type: "Rifle", tags: [{ lid: "tg_inaccurate" }] });
				await L.setCombatState(p3Mech, { swanSongArmed: true });
				const ssSt = { actor: p3Mech, item: ssW, data: { acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: { inaccurate: true }, targets: [] } } };
				await steps134.get("initAttackData")(ssSt);
				ok(ssSt.data.acc_diff.weapon.inaccurate === false, "通用P1#2 绝唱归零长矛在保护盟友充能后应失去不准并赋予 AP");
				await L.setCombatState(p3Mech, { swanSongArmed: false });

				// 仙境神经化学加农炮：失手减益 d20 <= 5 自动否决攻击
				await L.setCombatState(p3Mech, { wonderlandMisfireTurnsLeft: 2 });
				rollQueue134 = [3];
				const wlBlocked = await steps134.get("initAttackData")({ actor: p3Mech, item: ssW, data: {} });
				rollQueue134 = [12];
				const wlPass = await steps134.get("initAttackData")({ actor: p3Mech, item: ssW, data: {} });
				ok(wlBlocked === false && wlPass === true, "通用P1#4 仙境加农炮失手减益下 d20<=5 应自动否决攻击，>5 照常攻击");
				await L.setCombatState(p3Mech, { wonderlandMisfireTurnsLeft: 0 });

				// 激流捕鲸叉：撞墙持续固定保护
				await L.setCombatState(p3Enemy, { torrentPinned: true });
				ok(L.isCoreSustainedImmobilized(p3Enemy), "通用P1#5 激流捕鲸叉钉住状态应受持续固定保护");
				await L.setCombatState(p3Enemy, { torrentPinned: false });

				// 尖啸步枪：对离散目标最大化伤害
				const scrW = mkWpn134("w_scr", "mw_ext_screaming_rifle", "尖啸步枪", { type: "Rifle", damage: [{ type: "Explosive", val: "1d3+2" }] });
				p3Enemy.statuses.add("shredded");
				const scrDmg = L.transformWeaponBaseDamage([{ type: "Explosive", val: "1d3+2" }], { actor: p3Mech, item: scrW, data: { hit_results: [{ target: p3EnTok, hit: true }] } });
				ok(scrDmg[0]?.val === "5", "通用P1#7 尖啸步枪对离散目标应自动最大化为 5 爆炸伤害无需掷骰");
				p3Enemy.statuses.delete("shredded");

				// 日冕倾泻：距离 3（间隔 2 格）衰减 9 - 6 = 3 能量
				ok(L.coronaOutpouringDamage(p3Mech, p3EnTok) === 3 && L.coronaOutpouringDamage(p3Mech, p3AllyTok) === 9, "通用P1#9 日冕倾泻应按间隔格数准确衰减（邻接 9 / 距 3 格为 3）");

				// PT3 耀斑弓："1d3/充能" 展开不崩 + 热量/稳住每 5 充能 +1 + 跨场保留
				const fbW = mkWpn134("w_fb", "mw_ext_pt3_flare_bow", "PT3 耀斑弓", { type: "Rifle", damage: [{ type: "Energy", val: "1d3/充能" }], tags: [{ lid: "tg_overkill" }] });
				p3Mech.items.push(fbW);
				await L.setCombatState(p3Mech, { flareBowCharges: 1, flareBowHeatAcc: 0 });
				await L.advanceFlareBowHeat(p3Mech, 10);
				const fbCh = L.getCombatState(p3Mech).flareBowCharges;
				const fbDmg = L.transformWeaponBaseDamage([{ type: "Energy", val: "1d3/充能" }], { actor: p3Mech, item: fbW, data: { lancerCnDamageMod: { flareBowSpentCharges: fbCh } } });
				await L.resetSceneTalentState(p3Mech);
				ok(fbCh === 3 && fbDmg[0]?.val === "3d3" && L.getCombatState(p3Mech).flareBowCharges === 3, "通用P1#11 PT3 耀斑弓每 5 热 +1 充能、动态展开 3d3 且跨场景保留充能");

				// 台风型离子通道：双燃烧自热 5 → 1
				const ticW = mkWpn134("w_tic", "mw_ext_typhoon_ion_channel", "台风型离子通道", { type: "Cannon", tags: [{ lid: "tg_heat_self", val: 5 }] });
				p3Mech.system.heat.value = 0;
				p3Mech.system.burn = 2;
				p3Enemy.system.burn = 2;
				await steps134.get("applySelfHeat")({ actor: p3Mech, item: ticW, data: { self_heat: 5, hit_results: [{ target: p3EnTok }] } });
				ok(p3Mech.system.heat.value === 1, `通用P1#12 台风离子通道攻守双方均燃烧时自热应由 5 减至 1（实际 ${p3Mech.system.heat.value}）`);
				p3Mech.system.burn = 0; p3Enemy.system.burn = 0; p3Mech.system.heat.value = 0;

				// 曲刀：威胁 1d3+1 不可更改
				const scimW = mkWpn134("w_scim", "mw_ext_ifrit_scimitar", "曲刀", { type: "Melee", range: [{ type: "Threat", val: "1d3+1" }] });
				p3Mech.items.push(scimW);
				await L.setCombatState(p3Mech, { ifritScimitarThreat: 4 });
				ok(L.attackReach({ state: { actor: p3Mech, item: scimW } }).reach === 4 && L.overwatchThreatVal(scimW, p3Mech) === 4, "通用P1#15 曲刀应使用回合初 1d3+1 固定威胁且不再产生 NaN");
			}

			// === 批次 3：13 项 K/KCA + PI-OF P1 武器验证 ===
			{
				// 萨姆耶利反曲弓：0 箭禁攻，有箭开火后归零
				const samW = mkWpn134("w_sam", "mw_kkca_samyeli_bow", "萨姆耶利反曲弓", { type: "Launcher", range: [{ type: "Range", val: 8 }], damage: [{ type: "Kinetic", val: 3 }] });
				await L.setCombatState(p3Mech, { samyeliArrows: 0 });
				const samZero = await steps134.get("initAttackData")({ actor: p3Mech, item: samW, data: {} });
				await L.setCombatState(p3Mech, { samyeliArrows: 3 });
				const samOk = await steps134.get("initAttackData")({ actor: p3Mech, item: samW, data: {} });
				ok(samZero === false && samOk === true && L.getCombatState(p3Mech).samyeliArrows === 0, "K/KCA#1 萨姆耶利反曲弓 0 箭禁攻，有箭发射后重置为 0");

				// 脉冲盾：进入威胁 2 即可守望
				const psW = mkWpn134("w_ps", "mw_kkca_pulse_shield", "脉冲盾", { size: "Heavy", type: "Melee", range: [{ type: "Threat", val: 2 }] });
				p3Mech.items.push(psW);
				const psOw = L.eligibleOverwatchWeapons(p3Mech, { distStart: 4, distEnd: 2, distMinPath: 2, requireMatch: true });
				ok(psOw.some(w => w.id === "w_ps"), "K/KCA#2 脉冲盾应在敌方移入威胁 2 时即可触发守望");

				// 巴伦西亚 C 型长枪：3 矛头独立装填，装填恢复全部 3 个
				const valW = mkWpn134("w_val", "mw_kkca_valencia_lance", "巴伦西亚长枪", {
					type: "Melee", loaded: true,
					profiles: [
						{ name: "屠夫", type: "Melee", range: [{ type: "Threat", val: 3 }], tags: [{ lid: "tg_loading" }] },
						{ name: "电荷", type: "Melee", range: [{ type: "Threat", val: 3 }], tags: [{ lid: "tg_loading" }] },
						{ name: "爆轰", type: "Melee", range: [{ type: "Threat", val: 3 }], tags: [{ lid: "tg_loading" }] },
					],
				});
				p3Mech.items.push(valW);
				await L.setCombatState(p3Mech, { valenciaHeadsLoaded: [true, true, true] });
				await steps134.get("updateItemAfterAction")({ actor: p3Mech, item: valW, data: {} });
				const headsAfter0 = L.valenciaHeadsOf(p3Mech);
				const blockedHead0 = await steps134.get("initAttackData")({ actor: p3Mech, item: valW, data: {} });
				await L.armRolandChamberIfEquipped(p3Mech, { reloadedItem: valW });
				ok(valW.system.loaded === true && headsAfter0[0] === false && headsAfter0[1] === true && blockedHead0 === false && L.valenciaHeadsOf(p3Mech).every(Boolean), "K/KCA#3 巴伦西亚长枪 3 矛头应独立耗弹与拦截，重新装填一次恢复全部 3 矛头");

				// 动能滑膛枪：同轮大炮/刺刀互斥 + 刺刀命中自动装填
				const kmW = mkWpn134("w_km", "mw_kkca_kinetic_musket", "动能滑膛枪", {
					type: "Cannon", loaded: false,
					profiles: [
						{ name: "滑膛枪", type: "Cannon", range: [{ type: "Range", val: 8 }], tags: [{ lid: "tg_loading" }] },
						{ name: "刺刀", type: "Melee", range: [{ type: "Threat", val: 1 }], tags: [] },
					],
				});
				kmW.system.selected_profile_index = 1;
				kmW.system.active_profile = kmW.system.profiles[1];
				await L.setCombatState(p3Mech, { kineticMusketUsedModeRound: null });
				const kmBayoOk = await steps134.get("initAttackData")({ actor: p3Mech, item: kmW, data: {} });
				await steps134.get("printAttackCard")({ actor: p3Mech, item: kmW, cardTargets: [{ uuid: p3EnTok.uuid, hit: true, crit: false }] });
				kmW.system.selected_profile_index = 0;
				kmW.system.active_profile = kmW.system.profiles[0];
				const kmSameRoundBlocked = await steps134.get("initAttackData")({ actor: p3Mech, item: kmW, data: {} });
				ok(kmBayoOk === true && kmW.system.loaded === true && kmSameRoundBlocked === false, "K/KCA#4 动能滑膛枪刺刀命中应自动装填主炮，且同轮内禁再切滑膛枪开火");

				// 链轮：可靠 6+ 威胁 +1，可靠 10+ 注入机体豁免离散
				const cwW = mkWpn134("w_cw", "mw_kkca_chain_wheel", "链轮", { size: "Heavy", type: "Melee", range: [{ type: "Threat", val: 1 }], tags: [{ lid: "tg_overkill" }, { lid: "tg_reliable", val: 1 }] });
				await L.setCombatState(p3Mech, { chainWheelRelBonus: 9 });
				const cwCls = L.classifyAttackCard(cwW, null, 12, p3Mech);
				ok(L.overwatchThreatVal(cwW, p3Mech) === 2 && cwCls.saves.some(s => s.key === "hull" && s.failStatuses.includes("shredded")), "K/KCA#5 链轮可靠达 10+ 时应自动 +1 威胁并生成机体豁免离散");

				// 散射弓：常态不挂伏卧；耗 1 维修切溅射 2 并挂伏卧
				const scbW = mkWpn134("w_scb", "mw_piof_scatter_bow", "散射弓", { type: "Launcher", on_attack: "你可以消耗 1 维修来使溅射 2 区域代替原本的攻击，并在命中时伏卧目标。" });
				const scbNormCls = L.classifyAttackCard(scbW, null, 12, p3Mech);
				await L.setTalentConfig(p3Mech, { scatterBowRepair: true });
				const scbReach = L.attackReach({ state: { actor: p3Mech, item: scbW } });
				ok(!scbNormCls.autoHitStatuses.includes("prone") && scbReach.aoe.some(a => a.type === "Blast" && a.val === 2), "PI-OF#1 散射弓常态不误挂伏卧，勾选耗 1 维修后注入溅射 2 模板");
				await L.setTalentConfig(p3Mech, { scatterBowRepair: false });

				// 等离子投射器："X" 燃烧按距离动态展开 min(3, dist) 不崩
				const pcW = mkWpn134("w_pc", "mw_piof_plasma_caster", "等离子投射器", { type: "Cannon", range: [{ type: "Range", val: 3 }], damage: [{ type: "Energy", val: 2 }, { type: "Burn", val: "X" }] });
				const pcDmg = L.transformWeaponBaseDamage([{ type: "Energy", val: 2 }, { type: "Burn", val: "X" }], { actor: p3Mech, item: pcW, data: { hit_results: [{ target: p3EnTok, hit: true }] } });
				ok(pcDmg.find(d => d.type === "Burn")?.val === "3", "PI-OF#6 等离子投射器 \"X\" 燃烧应按目标距离动态算为 3 且不崩公式");

				// 火炉之锤：上泵态持续缓慢 + 1d6 爆炸 + 3 燃烧 + 会心伏卧
				const fhW = mkWpn134("w_fh", "mw_piof_furnace_hammer", "火炉之锤", { type: "Melee", damage: [{ type: "Kinetic", val: "1d6" }] });
				await L.setCombatState(p3Mech, { furnaceHammerPumped: true });
				const fhDmg = L.transformWeaponBaseDamage([{ type: "Kinetic", val: "1d6" }], { actor: p3Mech, item: fhW, data: { lancerCnDamageMod: { furnaceHammerPumped: true } } });
				const fhCls = L.classifyAttackCard(fhW, null, 12, p3Mech);
				ok(L.isCoreSustainedSlow(p3Mech) && fhDmg.some(d => d.type === "Explosive" && d.val === "1d6") && fhDmg.some(d => d.type === "Burn" && d.val === "3") && fhCls.autoCritStatuses.includes("prone"), "PI-OF#7 火炉之锤上泵态应受持续缓慢保护、转为 1d6 爆炸+3 燃烧且会心伏卧");
				await L.setCombatState(p3Mech, { furnaceHammerPumped: false });

				// TT.32 冰湖喷管：超温危域禁攻 + 移速减值 ActiveEffect 叠加
				const ilW = mkWpn134("w_il", "mw_piof_tt32_ice_lake_nozzle", "冰湖冷却剂喷管", { size: "Heavy", type: "CQB" });
				p3Mech.system.heat.value = 5; // danger zone (maxHeat=8)
				const ilDzBlocked = await steps134.get("initAttackData")({ actor: p3Mech, item: ilW, data: {} });
				await L.syncIceLakeSpeedEffect(p3Enemy, 4);
				ok(ilDzBlocked === false && p3Enemy.effects.some(e => e.changes?.[0]?.value === "-4"), "PI-OF#8 冰湖喷管超温危域应禁攻，且速度 -2 叠加应同步至 ActiveEffect");
				p3Mech.system.heat.value = 0;
				await L.syncIceLakeSpeedEffect(p3Enemy, 0);
			}

			// === 批次 4：9 项 C&H P1 武器验证 ===
			{
				// 马克胡特链锯剑：满伤（天然 20）连环追加 +3d6
				const mkcW = mkWpn134("w_mkc", "mw_ch_markov_chain", "马克胡特链锯剑", { size: "Heavy", type: "Melee", damage: [{ type: "Kinetic", val: "1d6+4" }] });
				const mkcSt = { actor: p3Mech, item: mkcW, data: { _lancerCnPureNat20Brutal: true, damage: [{ type: "Kinetic", val: "1d6+4" }], damage_results: [], targets: [{ target: p3EnTok, crit: false, damage: [{ type: "Kinetic", amount: 10 }] }] } };
				await L.rollMarkovChainBonus(mkcSt, "damage_results", false);
				ok(mkcSt.data.targets[0].damage[0].amount === 28, `C&H#2 马克胡特链锯剑伤害最大化时应连环追加 +3d6 满伤（+18 → 28，实际 ${mkcSt.data.targets[0].damage[0].amount}）`);

				// 传动化狼牙棒：3 个 6 追加 +10 并挂离散
				const wfW = mkWpn134("w_wf", "mw_ch_wolf_fang", "传动化狼牙棒", { size: "Superheavy", type: "Melee", damage: [{ type: "Kinetic", val: "3d6" }] });
				const wfSt = {
					actor: p3Mech, item: wfW,
					data: {
						damage: [{ type: "Kinetic", val: "3d6" }],
						damage_results: [{ roll: { terms: [{ faces: 6, results: [{ result: 6 }, { result: 6 }, { result: 6 }] }] } }],
						targets: [{ target: p3EnTok, crit: false, damage: [{ type: "Kinetic", amount: 18 }] }],
					},
				};
				await L.applyWolfFangSixesBonus(wfSt, "damage_results", false);
				ok(wfSt.data.targets[0].damage[0].amount === 28 && p3Enemy.statuses.has("shredded"), "C&H#3 传动化狼牙棒掷出 3 个 6 应追加 +10 伤害并自动挂离散");
				p3Enemy.statuses.delete("shredded");

				// 96 型盾炮：突击盾受身装甲保底 4
				await L.setCombatState(p3Mech, { model96ArmorFloorTurnsLeft: 2 });
				const m96Prev = L.previewDamageCalc(p3Mech, [{ type: "Kinetic", amount: 6 }]);
				ok(m96Prev.hpLoss === 2 && m96Prev.notes.some(n => n.includes("96型")), `C&H#5 96 型突击盾受身期间装甲保底应为 4（6 动能应仅扣 2 HP，实际 ${m96Prev.hpLoss}）`);
				await L.setCombatState(p3Mech, { model96ArmorFloorTurnsLeft: 0 });

				// 病毒匕首：不生第 2 个假系统豁免 + 感染后做科技触发 3 AP 能量
				const vdW = mkWpn134("w_vd", "mw_ch_virus_dagger", "病毒匕首", { size: "Auxiliary", type: "Melee", effect: "<b>命中：</b>目标必须通过<b>机体</b>豁免否则将被注入病毒有效载荷。他们下次进行科技动作或强迫角色进行<b>系统</b>豁免时将受到 <b>3 AP 能量伤害</b>，直到他们下一回合结束。" });
				const vdCls = L.classifyAttackCard(vdW, null, 12, p3Mech);
				await L.setCombatState(p3Enemy, { virusPayloadTurnsLeft: 2 });
				const vdTrig = await L.triggerVirusDaggerIfInfected(p3Enemy, "科技动作");
				ok(vdCls.saves.length === 1 && vdCls.saves[0].key === "hull" && vdTrig === true && L.getCombatState(p3Enemy).virusPayloadTurnsLeft === 0, "C&H#6 病毒匕首应仅解析机体豁免（无假系统豁免），感染后执行科技自动引爆 3 AP 能量");

				// 公牛反辐射导弹：记录科技来源后失去不准并获导引
				const bmW = mkWpn134("w_bm", "mw_ch_bull_missile", "公牛反辐射导弹", { type: "Launcher", tags: [{ lid: "tg_inaccurate" }] });
				p3Mech.items.push(bmW);
				await L.recordBullMissileTrigger(p3Mech, p3Enemy);
				const bmSt = { actor: p3Mech, item: bmW, data: { acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: { inaccurate: true, seeking: false }, targets: [{ target: p3EnTok }] } } };
				await steps134.get("initAttackData")(bmSt);
				ok(bmSt.data.acc_diff.weapon.inaccurate === false && bmSt.data.acc_diff.weapon.seeking === true, "C&H#7 公牛反辐射导弹记录敌方科技来源后应失去不准并获得导引");

				// 纠结加农炮：0 伤屏蔽额外伤害 + 常态豁免不误挂固定
				const tcW = mkWpn134("w_tc", "mw_ch_tangle_cannon", "纠结加农炮", {
					type: "Cannon", damage: [], no_bonus_damage: true,
					effect: "被命中的目标必须通过机体豁免。若他们失败则缓慢，并在所有机体和敏捷豁免和检定中 +2 难度。若撞墙则固定。",
				});
				const tcCls = L.classifyAttackCard(tcW, null, 12, p3Mech);
				const tcDmg = L.transformWeaponBaseDamage([{ type: "Kinetic", val: "1d6" }], { actor: p3Mech, item: tcW, data: {} });
				ok(tcDmg.length === 0 && !tcCls.saves.some(s => s.failStatuses.includes("immobilized")), "C&H#8 纠结加农炮应锁死 0 伤且常态机体豁免不误挂固定");

				// 爆炸锁链：常规攻击不卸弹，维持擒拿期间禁攻
				const ecW = mkWpn134("w_ec", "mw_ch_explosive_chain", "爆炸锁链", { size: "Heavy", type: "Melee", loaded: true, tags: [{ lid: "tg_loading" }] });
				await steps134.get("updateItemAfterAction")({ actor: p3Mech, item: ecW, data: {} });
				const ecStayedLoaded = ecW.system.loaded === true;
				p3Enemy.statuses.add("grappled");
				await L.setCombatState(p3Mech, { explosiveChainGrappleTargetUuid: p3EnTok.uuid });
				const ecBlocked = await steps134.get("initAttackData")({ actor: p3Mech, item: ecW, data: {} });
				ok(ecStayedLoaded && ecBlocked === false, "C&H#9 爆炸锁链常规攻击应保持已装填，维持锁链擒拿期间禁再攻击");
				p3Enemy.statuses.delete("grappled");
				await L.setCombatState(p3Mech, { explosiveChainGrappleTargetUuid: null });
			}

			// === 批次 5：10 项专业牌照 P1 武器验证 ===
			{
				// 哥瓦尔丹微型导弹：2 目标伤害 4 → 2 爆炸
				const gmW = mkWpn134("w_gm", "mw_pl_gorgon_micro", "哥瓦尔丹微型导弹", { size: "Auxiliary", type: "Launcher", damage: [{ type: "Explosive", val: 4 }] });
				const gm2 = L.transformWeaponBaseDamage([{ type: "Explosive", val: 4 }], { actor: p3Mech, item: gmW, data: { lancerCnDamageMod: { gorgonTwoTargets: true } } });
				ok(gm2[0]?.val === "2", "专牌P1#1 哥瓦尔丹微型导弹攻 2 目标时应改为 2 爆炸伤害");

				// 缇娜玻安导弹：过滤友军 + Profile 1 无锁定拦截、有锁定消耗且 +1 难度抵消锁定准度
				const garW = mkWpn134("w_gar", "mw_pl_garuda", "缇娜玻安导弹", {
					size: "Heavy", type: "Launcher",
					profiles: [{ name: "标准发射", type: "Launcher" }, { name: "锁定强化发射", type: "Launcher" }],
				});
				garW.system.selected_profile_index = 1;
				const garNoLock = await steps134.get("initAttackData")({ actor: p3Mech, item: garW, data: { acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: p3AllyTok }, { target: p3EnTok }] } } });
				p3Enemy.statuses.add("lockon");
				const garSt = { actor: p3Mech, item: garW, data: { acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: p3AllyTok }, { target: p3EnTok }] } } };
				const garOk = await steps134.get("initAttackData")(garSt);
				ok(garNoLock === false && garOk === true && garSt.data.acc_diff.targets.length === 1 && garSt.data.acc_diff.targets[0].usingLockOn === true && garSt.data.acc_diff.targets[0].difficulty === 1, "专牌P1#2 缇娜玻安导弹应过滤友军，强化态无锁定拦截、有锁定强制消锁且放弃 +1 准度");
				p3Enemy.statuses.delete("lockon");

				// 寻索弹射器：双类型 Rifle + Nexus
				const slW = mkWpn134("w_sl", "mw_pl_seeking_launcher", "寻索弹射器", { size: "Heavy", type: "Nexus" });
				const slTypes = L.weaponTypesOf(slW);
				ok(slTypes.includes("Rifle") && slTypes.includes("Nexus"), "专牌P1#3 寻索弹射器应同时视为步枪（Rifle）与巢房（Nexus）");

				// 北极星超频 + 热风锥形 5：未装填时拦截
				const polW = mkWpn134("w_pol", "mw_pl_polaris", "北极星镭射枪", { type: "Rifle", loaded: false });
				const hwW = mkWpn134("w_hw", "mw_pl_hotwind", "热风冲锋手枪", { size: "Auxiliary", type: "CQB", loaded: false });
				const polBlk = await steps134.get("initAttackData")({ actor: p3Mech, item: polW, data: {} });
				const hwBlk = await steps134.get("initAttackData")({ actor: p3Mech, item: hwW, data: {} });
				await L.setTalentConfig(p3Mech, { hotwindCone5: true });
				const hwCone = L.attackReach({ state: { actor: p3Mech, item: hwW } });
				ok(polBlk === false && hwBlk === false && hwCone.aoe.some(a => a.type === "Cone" && a.val === 5), "专牌P1#4/#6 北极星超频与热风锥形 5 射后未装填应禁再攻，热风锥形 5 应注入模板");
				await L.setTalentConfig(p3Mech, { hotwindCone5: false });

				// 等离子电浆盾：充能格挡抗性生效
				await L.setCombatState(p3Mech, { plasmaShieldResistActive: true });
				const psRes = L.previewDamageCalc(p3Mech, [{ type: "Energy", amount: 8 }]);
				ok(psRes.hpLoss === 4, `专牌P1#8 等离子电浆盾「充能格挡」激活时 8 能量（护甲 1 → 7 → 抗性减半 4）应仅受 4 点伤害（实际 ${psRes.hpLoss}）`);
				await L.setCombatState(p3Mech, { plasmaShieldResistActive: false });

				// 誓约决斗短剑：同挂载槽近战武器查找到招架反击武器
				const oathW = mkWpn134("w_oath", "mw_pl_kkca_oath", "誓约决斗短剑", { size: "Auxiliary", type: "Melee" });
				const partnerM = mkWpn134("w_part", "mw_tactical_melee_weapon", "战术近战武器", { size: "Main", type: "Melee" });
				p3Mech.items.push(oathW, partnerM);
				p3Mech.system.loadout.weapon_mounts = [{ slots: [{ weapon: { value: oathW } }, { weapon: { value: partnerM } }] }];
				ok(L.findOathPartnerMeleeWeapon(p3Mech) === partnerM, "专牌P1#9 誓约决斗短剑应准确查找同挂载槽的另一件近战武器用于招架反击");
				p3Mech.system.loadout.weapon_mounts = [];

				// 比武重骑枪：常态不挂伏卧；碎裂后全面维修前禁攻
				const jstW = mkWpn134("w_jst", "mw_pl_kkca_joust", "比武重骑枪", { size: "Heavy", type: "Melee", effect: "骑枪冲刺：命中时造成 +1d6 额外伤害，并使目标伏卧。" });
				const jstNormCls = L.classifyAttackCard(jstW, null, 12, p3Mech);
				await L.setCombatState(p3Mech, { joustShatteredUntilFullRepair: true });
				const jstBlk = await steps134.get("initAttackData")({ actor: p3Mech, item: jstW, data: {} });
				await L.resetSceneTalentState(p3Mech);
				const jstStillShattered = Boolean(L.getCombatState(p3Mech).joustShatteredUntilFullRepair);
				ok(!jstNormCls.autoHitStatuses.includes("prone") && jstBlk === false && jstStillShattered, "专牌P1#10 比武重骑枪常态不误挂伏卧，碎裂后跨场景保持禁攻直至全面维修");
				await L.resetFullRepairTalentState(p3Mech);
			}

			// === 批次 6：26 项 P2 & P3 第三方武器验证 ===
			{
				// 台风空爆投射器：仅 Profile 1（近防）无视交战惩罚，Profile 0（空爆）保留交战
				const typhW = mkWpn134("w_typh", "mw_ch_typhoon", "台风空爆投射器", {
					type: "Launcher",
					profiles: [{ name: "空爆", type: "Launcher" }, { name: "近防", type: "Launcher" }],
				});
				const tSt0 = { actor: p3Mech, item: typhW, data: { acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: { engaged: true }, targets: [] } } };
				await steps134.get("initAttackData")(tSt0);
				typhW.system.selected_profile_index = 1;
				const tSt1 = { actor: p3Mech, item: typhW, data: { acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: { engaged: true }, targets: [] } } };
				await steps134.get("initAttackData")(tSt1);
				ok(tSt0.data.acc_diff.weapon.engaged === true && tSt1.data.acc_diff.weapon.engaged === false, "P2#3 台风空爆投射器仅近防模式（profile 1）忽略交战，空爆模式保留交战惩罚");

				// 运动驱动器折叠场："立即被迫降落" 解析为 stripFlyingOnFail
				const kdW = mkWpn134("w_kd", "mw_pl_kinetic_driver", "运动驱动器", {
					size: "Superheavy", type: "Cannon",
					on_hit: "所有被命中的目标必须通过机体豁免否则伏卧。飞行角色未通过豁免则立即被迫降落（视同坠落但不受到伤害），然后伏卧。",
				});
				const kdCls = L.classifyAttackCard(kdW, null, 12, p3Mech);
				ok(kdCls.saves.some(s => s.key === "hull" && s.stripFlyingOnFail === true), "P2#7 运动驱动器折叠场应识别「立即被迫降落」并置位 stripFlyingOnFail");

				// 疣猪 GPMG 双目标校验（互距 <= 3）
				const gpW = mkWpn134("w_gp", "mw_ext_wodeng_gpmg", "疣猪 GPMG", {
					size: "Heavy", type: "Cannon",
					profiles: [{ name: "单目标", type: "Cannon" }, { name: "双目标", type: "Cannon" }],
				});
				gpW.system.selected_profile_index = 1;
				const { tok: farEnTok } = mkActor134("far134", "远敌", { type: "npc", x: 900, y: 0, disp: -1 });
				const gpTooFar = await steps134.get("initAttackData")({ actor: p3Mech, item: gpW, data: { acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: p3EnTok }, { target: farEnTok }] } } });
				const gpNearOk = await steps134.get("initAttackData")({ actor: p3Mech, item: gpW, data: { acc_diff: { base: { accuracy: 0, difficulty: 0 }, weapon: {}, targets: [{ target: p3EnTok }, { target: p3EnTok2 }] } } });
				ok(gpTooFar === false && gpNearOk === true, "P2#12 疣猪 GPMG 双目标应拦截互距 >3 格并放行互距 <=3 格");

				// 沙罗曼蛇狄火霰弹枪：同轮集中/扩散互斥
				const shW = mkWpn134("w_sh", "mw_ch_sharovski", "沙罗曼蛇狄火霰弹枪", {
					type: "CQB",
					profiles: [{ name: "集中", type: "CQB" }, { name: "扩散", type: "CQB" }],
				});
				await L.setCombatState(p3Mech, { sharovskiUsedProfileRound: null });
				const sh0Ok = await steps134.get("initAttackData")({ actor: p3Mech, item: shW, data: {} });
				shW.system.selected_profile_index = 1;
				const sh1Blk = await steps134.get("initAttackData")({ actor: p3Mech, item: shW, data: {} });
				ok(sh0Ok === true && sh1Blk === false, "P2#17 沙罗曼蛇狄火霰弹枪同轮内集中/扩散档案应互斥");

				// 赫塔卡重型战斗盾：交战体型 +1 级（1 → 2）
				const hsW = mkWpn134("w_hs", "mw_pl_heavy_shield", "赫塔卡重型战斗盾", { size: "Heavy", type: "Melee" });
				p3Mech.items.push(hsW);
				ok(L.effectiveGrappleSize(p3Mech) === 2, `P2#19 赫塔卡重型战斗盾应将 Size 1 机甲交战体型视为大一级（2，实际 ${L.effectiveGrappleSize(p3Mech)}）`);

				// 液压铆钉枪：钉住持续固定保护
				await L.setCombatState(p3Enemy, { rivetPinned: true });
				ok(L.isCoreSustainedImmobilized(p3Enemy), "P2#20 液压铆钉枪钉住应受持续固定保护");
				await L.setCombatState(p3Enemy, { rivetPinned: false });

				// 船工无人机武器 ×3 排除本体守望
				ok(L.NON_OVERWATCH_WEAPON_LIDS.has("mw_ext_crew_sword") && L.NON_OVERWATCH_WEAPON_LIDS.has("mw_ext_crew_rifle") && L.NON_OVERWATCH_WEAPON_LIDS.has("mw_ext_crew_cannon"), "P3 船工无人机 3 件武器均应排除出布莱本体守望列表");

				// 阶段 3 全部 83 项第三方 & 专业牌照武器覆盖清单一键核对（其中 mw_ext_fast_cycle_missile_rack / mw_ch_shock_whip 由通用引擎全覆盖，其余 81 项均有显式 LID 规则逻辑）
				const mjsSrc134 = file("scripts/lancer-cn.mjs");
				const expectedPhase3ExplicitLids = [
					// 10 existing P1 (9 explicit + shock_whip via generic sentenceCritOnly)
					"mw_ext_wodeng_mk12", "mw_ext_comet_swarm", "mw_ext_ifrit_slip", "mw_ext_affinity_edge",
					"mw_piof_grim_harvest_scythe", "mw_kkca_chakram_chain", "mw_ch_demons_fang", "mw_ch_blackjack", "mw_pl_buckler",
					// 15 ext P1 (14 explicit + fast_cycle_missile_rack via generic Variable damage)
					"mw_ext_swan_song_lance", "mw_ext_ea17_mortar", "mw_ext_wonderland_cannon", "mw_ext_torrent_harpoon",
					"mw_ext_bulkhead_auger", "mw_ext_screaming_rifle", "mw_ext_half_life_sun_lens", "mw_ext_corona_outpouring",
					"mw_ext_maelstrom_drill_extended", "mw_ext_pt3_flare_bow", "mw_ext_typhoon_ion_channel",
					"mw_ext_wodeng_sticky_launcher", "mw_ext_comet_archer", "mw_ext_ifrit_scimitar",
					// 13 K/KCA & PI-OF P1
					"mw_kkca_samyeli_bow", "mw_kkca_pulse_shield", "mw_kkca_valencia_lance", "mw_kkca_kinetic_musket", "mw_kkca_chain_wheel",
					"mw_piof_scatter_bow", "mw_piof_wildfire_missiles", "mw_piof_dazzle", "mw_piof_current_swarm",
					"mw_piof_grinder_uzi", "mw_piof_plasma_caster", "mw_piof_furnace_hammer", "mw_piof_tt32_ice_lake_nozzle",
					// 9 C&H P1
					"mw_ch_tether", "mw_ch_markov_chain", "mw_ch_wolf_fang", "mw_ch_clearing_nexus", "mw_ch_model96",
					"mw_ch_virus_dagger", "mw_ch_bull_missile", "mw_ch_tangle_cannon", "mw_ch_explosive_chain",
					// 10 PL P1
					"mw_pl_gorgon_micro", "mw_pl_garuda", "mw_pl_seeking_launcher", "mw_pl_polaris", "mw_pl_orion",
					"mw_pl_hotwind", "mw_pl_heavy_blaster", "mw_pl_plasma_shield", "mw_pl_kkca_oath", "mw_pl_kkca_joust",
					// 26 P2 + P3
					"mw_ext_chimera_claw", "mw_ext_maelstrom_drill_retracted", "mw_ch_typhoon", "mw_ch_wandering_blade",
					"mw_pl_valkyrie", "mw_pl_modular_rifle", "mw_pl_kinetic_driver", "mw_pl_underslung_data",
					"mw_ext_incendiary_grenade_launcher", "mw_ext_cluster_bomb_dispenser", "mw_ext_chain_spear",
					"mw_ext_wodeng_gpmg", "mw_ext_comet_hound", "mw_kkca_garrison_lance", "mw_piof_geomorph_wrecking_ball",
					"mw_piof_tt8_alpine_carbine", "mw_ch_sharovski", "mw_ch_cover_missile", "mw_pl_heavy_shield",
					"mw_pl_piof_rivet", "mw_pl_piof_drill", "mw_piof_apothecary_rifle",
					"mw_ext_crew_sword", "mw_ext_crew_rifle", "mw_ext_crew_cannon", "mw_piof_flintlock_pistol",
				];
				const missingPhase3 = expectedPhase3ExplicitLids.filter(id => !mjsSrc134.includes(id));
				ok(expectedPhase3ExplicitLids.length === 81 && missingPhase3.length === 0, `v1.34.0 阶段 3 清单校验：全部 83 项第三方与专业牌照武器（81 显式 + 2 通用引擎）均已覆盖（缺失：${missingPhase3.join(", ") || "无"}）`);

				// v1.34.1 异域装备接入运行时兼容校验（ACR-4 调换儿按距 Xd6+6、不明战斗对象防崩、悲恸之风 no_bonuses、超冷/冰破模块动能转伤、不可层流 AI 白名单）
				const { tok: farExoTok } = mkActor134("far134", "远距靶机", { type: "npc", x: 1100, y: 0, disp: -1 });
				const chgW = mkWpn134("w_chg", "mw_exo_iam_acr4_changeling", "ACR-4“调换儿”", { size: "Superheavy", type: "Rifle", range: [{ type: "Range", val: 20 }], damage: [{ type: "Energy", val: "1d6+6" }] });
				const chgDmg = L.transformWeaponBaseDamage([{ type: "Energy", val: "1d6+6" }], { actor: p3Mech, item: chgW, data: { hit_results: [{ target: farExoTok, hit: true }] } });
				ok(chgDmg[0]?.type === "Energy" && chgDmg[0]?.val === "3d6+6", `v1.34.1 ACR-4 调换儿在 11 格距离应动态展开为 3d6+6 能量（实际 ${chgDmg[0]?.val}）`);
				const ucoW = mkWpn134("w_uco", "mw_exo_unidentified_combat_object", "不明战斗对象", { size: "Heavy", type: "Melee", damage: [{ type: "Kinetic", val: "???" }] });
				const ucoDmg = L.transformWeaponBaseDamage([{ type: "Kinetic", val: "???" }], { actor: p3Mech, item: ucoW, data: {} });
				ok(ucoDmg[0]?.type === "Kinetic" && ucoDmg[0]?.val === "1d6+1", "v1.34.1 不明战斗对象 ??? 公式应兜底为 1d6+1 动能防崩");
				const scModW = mkWpn134("w_scmod", "mw_thermal_rifle", "热能步枪", {
					type: "Rifle", damage: [{ type: "Energy", val: "1d3+2" }, { type: "Burn", val: "2" }],
					mod: { name: "超冷模块", system: { lid: "wm_exo_supercool_mod" } },
				});
				const scModDmg = L.transformWeaponBaseDamage([{ type: "Energy", val: "1d3+2" }, { type: "Burn", val: "2" }], { actor: p3Mech, item: scModW, data: {} });
				ok(scModDmg.length === 1 && scModDmg[0].type === "Kinetic", "v1.34.1 超冷模块应将武器基础伤害转为动能并剥离燃烧/热度");
				const woeW = mkWpn134("w_woe", "mw_exo_woe_wind", "悲恸之风", { type: "Melee", damage: [{ type: "Kinetic", val: "2d6" }] });
				woeW.system.no_bonuses = true;
				const woeState = { actor: p3Mech, item: woeW, data: { tags: [], bonus_damage: [{ type: "Kinetic", val: "1d6" }], hit_results: [{ target: p3EnTok, hit: true }] } };
				await steps134.get("setDamageTags")(woeState);
				ok(woeState.data.bonus_damage.length === 0, "v1.34.1 悲恸之风（system.no_bonuses = true）应屏蔽额外伤害注入");
				const cascadeMech = {
					id: "c_exo", name: "异域层流测试机", type: "mech",
					items: [
						{ id: "m_b", type: "weapon_mod", name: "莽汉级", system: { lid: "mw_bounder_class_comp_con", tags: [{ lid: "tg_ai" }] } },
						{ id: "m_u", type: "weapon_mod", name: "山寨老爹", system: { lid: "wm_exo_tp_bootleg_uncle", tags: [{ lid: "tg_ai" }] } },
						{ id: "s_m", type: "mech_system", name: "马尔杜克级 NHP", system: { lid: "ms_exo_leg_marduk_nhp", type: "AI", tags: [{ lid: "tg_ai" }, { lid: "tg_exotic" }] } },
					],
					system: {},
				};
				const exoCasc = L.collectCascadeableSources(cascadeMech);
				ok(exoCasc.eligible === true && exoCasc.items.length === 1 && exoCasc.items[0].id === "s_m", "v1.34.1 莽汉级与山寨老爹应免疫 AI 层流，而异域 NHP（马尔杜克级）应正常纳入层流检定");
			}

			// ---- v1.38.0 工程师天赋与原型武器全链路回归（自动安装/1→2→3 升级/卸载、resetMounts 保护、备注导入回填、Item 本体写回、近战误判修复、智慧/能量联动、屏蔽分形态、全面维修重配卡）
			{
				let seq138 = 1;
				const mkProtoItem138 = (data, owner) => {
					const flags = JSON.parse(JSON.stringify(data.flags ?? {}));
					const sys = JSON.parse(JSON.stringify(data.system ?? {}));
					if (!sys.active_profile && Array.isArray(sys.profiles) && sys.profiles[0]) {
						sys.active_profile = sys.profiles[0];
					}
					const it = {
						id: data._id || `it138_${seq138++}`,
						uuid: `Actor.${owner.id}.Item.it138_${seq138}`,
						name: data.name || "物品",
						type: data.type || "mech_weapon",
						actor: owner,
						parent: owner,
						system: sys,
						flags,
						is_mech_weapon: () => (data.type || "mech_weapon") === "mech_weapon",
						getFlag: (ns, key) => key.split(".").reduce((o, k) => o?.[k], flags[ns]),
						update: async patch => {
							for (const [k, v] of Object.entries(patch)) {
								if (k === "system.profiles") {
									it.system.profiles = JSON.parse(JSON.stringify(v));
									it.system.active_profile = it.system.profiles[it.system.selected_profile_index || 0];
								} else if (k === "system.uses") {
									it.system.uses = typeof v === "object" ? v : { ...(it.system.uses ?? {}), value: v };
								} else if (k.startsWith("flags.")) {
									const [, ns, ...rest] = k.split(".");
									flags[ns] = flags[ns] ?? {};
									let cur = flags[ns];
									for (let i = 0; i < rest.length - 1; i++) { cur[rest[i]] = cur[rest[i]] ?? {}; cur = cur[rest[i]]; }
									cur[rest[rest.length - 1]] = v;
								}
							}
							return it;
						},
					};
					return it;
				};
				const mkEngMech138 = (id, name, { rank = 1, frameLid = "mf_deaths_head", notes = "", systems = [], coreBonuses = [] } = {}) => {
					const flags = {};
					const talent = rank > 0 ? { id: `tal_${id}`, type: "talent", system: { lid: "t_engineer", curr_rank: rank } } : null;
					const cbItems = coreBonuses.map((lid, idx) => ({ id: `cb_${id}_${idx}`, type: "core_bonus", system: { lid } }));
					const pilot = { id: `pilot_${id}`, type: "pilot", itemTypes: { talent: talent ? [talent] : [], core_bonus: cbItems }, items: [...(talent ? [talent] : []), ...cbItems] };
					const mech = {
						id, uuid: `Actor.${id}`, name, type: "mech", isOwner: true,
						is_mech: () => true,
						statuses: new Set(),
						flags,
						items: [
							{ id: `fr_${id}`, type: "frame", system: { lid: frameLid, core_system: { integrated: [] } } },
							...systems.map((lid, idx) => ({ id: `sys_${id}_${idx}`, type: "mech_system", system: { lid } })),
						],
						system: {
							notes,
							heat: { value: 0, max: 10 },
							bonuses: { flat: { ranged_attack: 1 } },
							pilot: { value: pilot, id: pilot.id },
							loadout: {
								limited_bonus: 1,
								weapon_mounts: [{ bracing: false, type: "Main", slots: [{ size: "Main", weapon: null, mod: null }] }],
							},
						},
						getFlag: (ns, key) => key.split(".").reduce((o, k) => o?.[k], flags[ns]),
						setFlag: async (ns, key, val) => {
							flags[ns] = flags[ns] ?? {};
							const parts = key.split(".");
							let cur = flags[ns];
							for (let i = 0; i < parts.length - 1; i++) { cur[parts[i]] = cur[parts[i]] ?? {}; cur = cur[parts[i]]; }
							cur[parts[parts.length - 1]] = val;
						},
						unsetFlag: async (ns, key) => { if (flags[ns]) delete flags[ns][key]; },
						update: async patch => {
							for (const [k, v] of Object.entries(patch)) {
								if (k === "system.loadout.weapon_mounts") mech.system.loadout.weapon_mounts = JSON.parse(JSON.stringify(v));
								else if (k === "system.heat.value") mech.system.heat.value = v;
							}
							return mech;
						},
						createEmbeddedDocuments: async (_docType, arr) => {
							const created = arr.map(d => mkProtoItem138(d, mech));
							mech.items.push(...created);
							return created;
						},
						deleteEmbeddedDocuments: async (_docType, ids) => {
							const del = new Set(ids);
							mech.items = mech.items.filter(x => !del.has(x.id));
							return ids;
						},
					};
					class MockLoadoutHelper138 {
						constructor(a) { this.actor = a; }
						async resetMounts() {
							await this.actor.update({ "system.loadout.weapon_mounts": [{ bracing: false, type: "Main", slots: [{ size: "Main", weapon: null, mod: null }] }] });
						}
					}
					mech.loadoutHelper = new MockLoadoutHelper138(mech);
					return { mech, pilot, talent };
				};

				// 1) 自动安装 I → 升级 II（保留受限）→ 升级 III（1d6+4 / 2d6 重置受限）→ resetMounts 保护 → 卸载
				const { mech: engMech, talent: engTal138 } = mkEngMech138("m138_eng", "工程师测试机", {
					rank: 1,
					frameLid: "mf_deaths_head",
					systems: ["ms_external_batteries"],
					coreBonuses: ["cb_auto_stabilizing_hardpoints"],
				});
				const rifle138 = mkProtoItem138({ _id: "w138_rifle", name: "突击步枪", type: "mech_weapon", system: { lid: "mw_assault_rifle", size: "Main", profiles: [{ type: "Rifle", range: [{ type: "Range", val: 10 }], damage: [{ type: "Kinetic", val: "1d6" }], tags: [] }] } }, engMech);
				engMech.items.push(rifle138);
				engMech.system.loadout.weapon_mounts[0].slots[0].weapon = rifle138.id;

				const r1Sync = await L.syncPrototypeWeaponOnMech(engMech, { allowCreate: true });
				const p1 = engMech.items.find(i => i.system?.lid === "mw_prototype_1");
				ok(r1Sync.action === "installed" && Boolean(p1) && engMech.system.loadout.weapon_mounts.some(mt => mt.type === "Integrated" && mt.slots.some(sl => sl.weapon === p1.id)), "v1.38.0 工程师 I 应自动在机甲内建挂载槽安装原型武器 I");
				await p1.update({ "flags.lancer-cn.limitedRoll": 5, "system.uses": { value: 4, max: 6 } });

				// 升级到 2 级：自动替换为 mw_prototype_2 并保留已掷受限与剩余次数
				engTal138.system.curr_rank = 2;
				const r2Sync = await L.syncPrototypeWeaponOnMech(engMech, { allowCreate: true });
				const p2 = engMech.items.find(i => i.system?.lid === "mw_prototype_2");
				ok(r2Sync.action === "upgraded" && Boolean(p2) && !engMech.items.some(i => i.system?.lid === "mw_prototype_1") && p2.getFlag("lancer-cn", "limitedRoll") === 5 && p2.system.uses.value === 4, "v1.38.0 工程师 I→II 升级应自动替换为原型武器 II 并保留已掷受限与剩余次数");

				// 未配置前 UI 不应提前暴露屏蔽开关，且核心奖励下拉框过滤内建原型武器、B11 不重复渲染伤型下拉框
				const barUnconf = L.renderTalentControlHTML(engMech, { inline: true });
				ok(barUnconf.includes("待选二级 2 项") && !barUnconf.includes("移除屏蔽") && !barUnconf.includes("伤型：") && !barUnconf.includes(`<option value="${p2.id}">`), "v1.38.0 未配置二改前不暴露屏蔽按钮、去除重复 B11 伤型选择器且自稳定下拉过滤内建原型武器");

				// 严格二选校验：仅选 1 项应拒绝
				const badPick = await L.executeTalentSheetAction(engMech, "configurePrototype", { weaponType: "Melee", damageType: "Energy", optOptics: true, optComputer: false, optRemoveShield: false });
				ok(badPick === false, "v1.38.0 工程师 II 配置仅选 1 项时应拦截拒绝");

				// 选满 2 项（近战 · 能量 · 电脑智慧 + 移除屏蔽）：写回 Item 本体 profiles[0]
				const okPick = await L.executeTalentSheetAction(engMech, "configurePrototype", { weaponType: "Melee", damageType: "Energy", optOptics: false, optComputer: true, optRemoveShield: true });
				const prof2 = p2.system.profiles[0];
				ok(okPick === true && prof2.type === "Melee" && prof2.range.length === 1 && prof2.range[0].type === "Threat" && prof2.damage[0].type === "Energy" && prof2.tags.some(t => t.lid === "tg_smart") && prof2.effect.includes("【当前配置】"), "v1.38.0 configurePrototype 应同步写回原型武器本体的类型/射程/伤型/智慧标签与配置摘要");
				ok(L.weaponAllTagsOf(p2).some(t => t.lid === "tg_smart") && L.maxWeaponRangeVal(p2, engMech) === 0, "v1.38.0 调整电脑应接入 weaponAllTagsOf(tg_smart)，近战原型武器 maxWeaponRangeVal 应为 0");

				// 近战原型武器攻击：修正误判为远程、撤销远程平直加值（以及未迁移旧 Special 武器上的死亡之首+1）、设置 melee=true / engaged=false，并由 setAttackTags 注入 tg_smart
				const meleeAtkState = {
					actor: engMech,
					item: p2,
					data: {
						attack_type: "Ranged",
						flat_bonus: 1,
						tags: [],
						acc_diff: { base: { accuracy: 0, difficulty: 0, flatBonus: 1 }, weapon: { melee: false, engaged: true, smart: false }, targets: [] },
					},
				};
				await L.setTalentConfig(engMech, { engineerRemoveShield: "burst1" });
				const meleeReachShield = L.attackReach({ state: { actor: engMech, item: p2 } });
				ok(meleeReachShield.reach === 1 && meleeReachShield.aoe.length === 1 && meleeReachShield.aoe[0].type === "Burst" && meleeReachShield.aoe[0].val === 1, `v1.38.0 近战原型武器开启爆发 1 屏蔽应返回 reach=1 + 爆发 1（实际 reach=${meleeReachShield.reach}）`);
				await steps134.get("initAttackData")(meleeAtkState);
				ok(meleeAtkState.data.attack_type === "Melee" && meleeAtkState.data.acc_diff.weapon.melee === true && meleeAtkState.data.acc_diff.weapon.engaged === false && meleeAtkState.data.acc_diff.weapon.smart === true && meleeAtkState.data.flat_bonus === 0 && engMech.system.heat.value === 2, `v1.38.0 近战原型武器应修正为 Melee、剥离远程加值、开启智慧并自承 +2 热度（actual type=${meleeAtkState.data.attack_type}, flat=${meleeAtkState.data.flat_bonus}, heat=${engMech.system.heat.value}）`);
				// 未写回本体的旧 Special 原型武器（仍带 Range 10）在死亡之首上同样应剥离 +1 死亡之首远程加值与 +1 远程平直加值
				const legacySpecialProto = mkProtoItem138({ _id: "w138_leg", name: "旧原型 II", type: "mech_weapon", system: { lid: "mw_prototype_2", size: "Main", profiles: [{ type: "Special", range: [{ type: "Threat", val: 1 }, { type: "Range", val: 10 }], damage: [{ type: "Variable", val: "1d6+2" }], tags: [] }] } }, engMech);
				const legacyMeleeState = { actor: engMech, item: legacySpecialProto, data: { attack_type: "Ranged", flat_bonus: 2, tags: [], acc_diff: { base: { accuracy: 0, difficulty: 0, flatBonus: 2 }, weapon: { melee: false, engaged: true, smart: false }, targets: [] } } };
				await steps134.get("initAttackData")(legacyMeleeState);
				ok(legacyMeleeState.data.attack_type === "Melee" && legacyMeleeState.data.flat_bonus === 0 && legacyMeleeState.data.acc_diff.weapon.melee === true, `v1.38.0 未迁移旧 Special 近战原型武器应同时剥离死亡之首 +1 与远程平直加值（actual flat=${legacyMeleeState.data.flat_bonus}）`);
				await steps134.get("setAttackTags")(meleeAtkState);
				ok(meleeAtkState.data.tags.some(t => t.lid === "tg_smart"), "v1.38.0 setAttackTags 应补齐调整电脑赋予的 tg_smart 标签");
				await steps134.get("printAttackCard")(meleeAtkState);
				ok(String(meleeAtkState.data.on_attack ?? "").includes("移除反应炉屏蔽") && String(meleeAtkState.data.on_attack ?? "").includes("+2 热度"), "v1.38.0 printAttackCard 应在攻击卡写入【原型武器强化】自热标注");

				// 近战能量原型武器 + 外置电池：过望威胁 +1（1→2）
				ok(L.overwatchThreatVal(p2, engMech) === 2, `v1.38.0 能量近战原型武器应触发外置电池威胁 +1（实际 ${L.overwatchThreatVal(p2, engMech)}）`);

				// 远程原型武器 + 屏蔽细分模式（锥 3 / 线 5 / 溅 1 射程 10）+ 能量外置电池 +5 射程
				await L.executeTalentSheetAction(engMech, "configurePrototype", { weaponType: "Rifle", damageType: "Energy", optOptics: true, optComputer: false, optRemoveShield: true });
				const rifleBaseReach = L.attackReach({ state: { actor: engMech, item: p2 } });
				ok(rifleBaseReach.reach === 15, `v1.38.0 远程能量原型武器 + 外置电池射程应为 15（实际 ${rifleBaseReach.reach}）`);
				await L.setTalentConfig(engMech, { engineerRemoveShield: "cone3" });
				const coneReach = L.attackReach({ state: { actor: engMech, item: p2 } });
				ok(coneReach.reach === 3 && coneReach.aoe.length === 1 && coneReach.aoe[0].type === "Cone", `v1.38.0 远程屏蔽选「锥形 3」应精准收紧射程为 3 且仅挂锥形 3 模板（实际 reach=${coneReach.reach}）`);
				await L.setTalentConfig(engMech, { engineerRemoveShield: "line5" });
				const lineReach = L.attackReach({ state: { actor: engMech, item: p2 } });
				ok(lineReach.reach === 5 && lineReach.aoe.length === 1 && lineReach.aoe[0].type === "Line", `v1.38.0 远程屏蔽选「线形 5」应精准收紧射程为 5 且仅挂线形 5 模板（实际 reach=${lineReach.reach}）`);
				await L.setTalentConfig(engMech, { engineerRemoveShield: "blast1" });
				const blastReach = L.attackReach({ state: { actor: engMech, item: p2 } });
				ok(blastReach.reach === 15 && blastReach.aoe.length === 1 && blastReach.aoe[0].type === "Blast", `v1.38.0 远程屏蔽选「溅射 1·射程 10」应保留射程(+外置电池=15)并仅挂溅射 1 模板（实际 reach=${blastReach.reach}）`);
				await L.setTalentConfig(engMech, { engineerRemoveShield: false });

				// 升级到 3 级：自动替换为 mw_prototype_3（1d6+4 伤害 / 2d6 受限，重置旧受限）
				engTal138.system.curr_rank = 3;
				const r3Sync = await L.syncPrototypeWeaponOnMech(engMech, { allowCreate: true });
				const p3 = engMech.items.find(i => i.system?.lid === "mw_prototype_3");
				ok(r3Sync.action === "upgraded" && Boolean(p3) && p3.system.profiles[0].damage[0].val === "1d6+4" && !p3.getFlag("lancer-cn", "limitedRoll"), "v1.38.0 工程师 II→III 升级应替换为原型武器 III（1d6+4 伤害 / 清空旧 1d6+2 受限记录）");

				// resetMounts 保护：原生重置挂载点后自动恢复原型武器内建挂载
				L.patchLoadoutResetMounts(engMech);
				await engMech.loadoutHelper.resetMounts();
				ok(engMech.system.loadout.weapon_mounts.some(mt => mt.type === "Integrated" && mt.slots.some(sl => sl.weapon === p3.id)), "v1.38.0 resetMounts 后应自动保留/恢复原型武器内建挂载");

				// 全面维修：自动重掷 2d6 受限并发出带「重新配置原型武器」标记的聊天卡
				posted134.length = 0;
				rollQueue134 = [9];
				await L.onFullRepair({ state: { actor: engMech } }, true);
				ok(p3.getFlag("lancer-cn", "limitedRoll") === 9 && posted134.some(m => m.flags?.["lancer-cn"]?.prototypeReconfigPrompt?.mechUuid === engMech.uuid), "v1.38.0 全面维修应自动重掷原型武器受限并发送带 prototypeReconfigPrompt 的重配提示卡");

				// 车卡器导出备注自动解析回填
				const { mech: impMech } = mkEngMech138("m138_imp", "导入机甲", {
					rank: 2,
					notes: "<p><b>【车卡器配置】</b></p><ul><li>原型武器（工程师 2 级）配置：大炮 · 爆炸伤害 · 强化：调整光学（+1准度）、调整电脑（智慧）</li></ul>",
				});
				await L.syncPrototypeWeaponOnMech(impMech, { allowCreate: true });
				const impCfg = L.prototypeWeaponConfig(impMech);
				const impP2 = impMech.items.find(i => i.system?.lid === "mw_prototype_2");
				ok(impCfg.configured && impCfg.weaponType === "Cannon" && impCfg.damageType === "Explosive" && impCfg.optOptics && impCfg.optComputer && !impCfg.optRemoveShield && impP2?.system?.profiles?.[0]?.type === "Cannon" && impP2?.system?.profiles?.[0]?.tags?.some(t => t.lid === "tg_smart"), "v1.38.0 从车卡器导出备注应自动解析并回填原型武器配置与武器本体");

				// 删除工程师天赋（rank=0, removeIfZero: true）：自动移除原型武器及内建挂载
				engTal138.system.curr_rank = 0;
				const rmSync = await L.syncPrototypeWeaponOnMech(engMech, { allowCreate: false, removeIfZero: true });
				ok(rmSync.action === "removed" && !engMech.items.some(i => /^mw_prototype_/.test(i.system?.lid || "")) && !engMech.system.loadout.weapon_mounts.some(mt => mt.type === "Integrated"), "v1.38.0 移除工程师天赋时应清理原型武器与其专属内建挂载槽");

				// 2) 静态护栏抓出的 3 处隐藏 Bug 专项回归：12 个跨权限 combatState 白名单键、4 个跨权限消息标记、破坏者无人机「突破」1/场景斩杀消耗与场景末重置
				const { actor: sockMech } = mkActor134("m138_sock", "跨权限回传测试机", { hp: 10, maxHp: 10, struct: 4, disp: 1 });
				const patch12 = {
					usedCustomPaintJob: true,
					smokestackHeat: 3,
					usedExemplarMarkTurn: true,
					gladiatorActiveCombo: { setup: "threat2", finish: "crit18" },
					gladiatorUsedCount: 2,
					gladiatorUsedOpts: { setup: ["threat2"] },
					spacebornFreeMoveTurn: true,
					hackSlashLocked: true,
					disableLifeSupport: true,
					jamCockpit: true,
					emergencyRepairFullHealPending: true,
					bracedUntilTurnEnd: true,
				};
				await L.handleModuleSocketMessage({ action: "patchCombatState", uuid: sockMech.uuid, patch: patch12 });
				const sockCs = L.getCombatState(sockMech);
				ok(
					Object.keys(patch12).every(k => JSON.stringify(sockCs[k]) === JSON.stringify(patch12[k])),
					"lint-fvtt 隐藏 Bug #1：全部 12 个新增 ALLOWED_SOCKET_COMBAT_STATE_KEYS 键应通过 GM Socket 完整写入不丢弃",
				);

				const sockMsg = await ctx.ChatMessage.create({ content: "测试消息", flags: {} });
				const msgFlags4 = {
					chainWheelRelBonus: 4,
					samyeliArrows: 3,
					plasmaShieldBonus: 2,
					damageMod: { ap: true },
				};
				for (const [fk, fv] of Object.entries(msgFlags4)) {
					await L.handleModuleSocketMessage({ action: "setMessageFlag", messageId: sockMsg.id, key: fk, value: fv });
				}
				ok(
					Object.entries(msgFlags4).every(([fk, fv]) => JSON.stringify(sockMsg.getFlag("lancer-cn", fk)) === JSON.stringify(fv)),
					"lint-fvtt 隐藏 Bug #2：全部 4 个新增 ALLOWED_SOCKET_MSG_FLAGS 标记应通过 GM Socket 完整写入不丢弃",
				);

				// Bug #3：破坏者无人机（ms_ch_saboteur）「突破」1/场景斩杀首次消耗 usedChSaboteurExecScene，同场景二次不复触发，场景结束自动重置
				const { actor: sabMech } = mkActor134("m138_sab", "破坏者测试机", { hp: 12, maxHp: 12, struct: 4, disp: 1 });
				const { actor: lowFoe, tok: lowFoeTok } = mkActor134("m138_foe", "残血敌机", { hp: 4, maxHp: 10, struct: 1, disp: -1, x: 100, y: 0 });
				await L.setCombatState(sabMech, { chSaboteurTargetUuid: lowFoe.uuid });
				const prevDlg138 = ctx.foundry?.applications?.api?.DialogV2;
				ctx.foundry = ctx.foundry ?? {};
				ctx.foundry.applications = ctx.foundry.applications ?? {};
				ctx.foundry.applications.api = ctx.foundry.applications.api ?? {};
				ctx.foundry.applications.api.DialogV2 = { wait: async () => ({ key: "breach" }) };
				try {
					ctx.game.user.targets = new Set([lowFoeTok]);
					posted134.length = 0;
					await L.executeCardRider({ flags: {} }, { actor: sabMech }, "saboteurOptionChoice");
					const firstCard = posted134[posted134.length - 1]?.content ?? "";
					ok(
						L.getCombatState(sabMech).usedChSaboteurExecScene === true && firstCard.includes("满足 1/场景斩杀条件"),
						"lint-fvtt 隐藏 Bug #3：破坏者无人机「突破」首次满足斩杀条件时应标记 usedChSaboteurExecScene=true 并播报斩杀条款",
					);
					await L.setCombatState(sabMech, { usedChSaboteurOptRound: false });
					posted134.length = 0;
					await L.executeCardRider({ flags: {} }, { actor: sabMech }, "saboteurOptionChoice");
					const secondCard = posted134[posted134.length - 1]?.content ?? "";
					ok(
						L.getCombatState(sabMech).usedChSaboteurExecScene === true && !secondCard.includes("满足 1/场景斩杀条件"),
						"lint-fvtt 隐藏 Bug #3：同场景再次执行「突破」不应重复触发 1/场景斩杀",
					);
					await L.resetSceneTalentState(sabMech);
					ok(
						!L.getCombatState(sabMech).usedChSaboteurExecScene,
						"lint-fvtt 隐藏 Bug #3：场景结束（resetSceneTalentState）后应重置 usedChSaboteurExecScene",
					);
				} finally {
					ctx.foundry.applications.api.DialogV2 = prevDlg138;
					ctx.game.user.targets = new Set();
				}
			}

			ctx.CONFIG.Actor.documentClass = prevActorCls134;
			ctx.game.combat = prevCombat134;
			ctx.canvas = prevCanvas134;
			ctx.game.users = prevUsers134;
			ctx.ChatMessage = prevChat134;
			ctx.game.messages = prevMsgs134;
			ctx.fromUuidSync = prevFromUuid134;
			ctx.game.lancer.flows = prevFlows134;
			ctx.game.lancer.flowSteps = prevFlowSteps134;
			ctx.Roll = prevRoll134;
			ctx.game.user.targets = prevTargets134;
			ctx.game.user.isGM = prevIsGM134;
		}
	}

	// ---- zip 与 dist
	const zipPath = path.join(ROOT, "dist/fvtt/lancer-cn.zip");
	ok(fs.existsSync(zipPath), "缺少 dist/fvtt/lancer-cn.zip，请运行 node tools/build-fvtt-module.js");
	if (fs.existsSync(zipPath)) {
		const buf = fs.readFileSync(zipPath);
		const eocd = buf.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
		const names = [];
		let p = buf.readUInt32LE(eocd + 16);
		for (let i = 0; i < buf.readUInt16LE(eocd + 10); i++) {
			const nlen = buf.readUInt16LE(p + 28), off = buf.readUInt32LE(p + 42), csize = buf.readUInt32LE(p + 20);
			const name = buf.slice(p + 46, p + 46 + nlen).toString("utf8");
			const lnlen = buf.readUInt16LE(off + 26), lxlen = buf.readUInt16LE(off + 28);
			const data = zlib.inflateRawSync(buf.slice(off + 30 + lnlen + lxlen, off + 30 + lnlen + lxlen + csize)).toString("utf8");
			names.push(name);
			ok(data === file(name), `zip 中的 ${name} 不是最新构建结果，请重新运行 node tools/build-fvtt-module.js`);
			p += 46 + nlen + buf.readUInt16LE(p + 30) + buf.readUInt16LE(p + 32);
		}
		ok(names.includes("module.json") && names.includes("lang/cn.json"), "zip 根目录应有 module.json 与 lang/cn.json");
	}
	for (const [name, text] of files) {
		const f = path.join(ROOT, "dist/fvtt/lancer-cn", name);
		ok(fs.existsSync(f) && fs.readFileSync(f, "utf8") === text, `dist/fvtt/lancer-cn/${name} 不是最新构建结果`);
	}
	console.log(`test-fvtt-module：${checks} 项检查，${failures ? failures + " 项失败" : "全部通过"}（译文 ${Object.keys(cn).length} 条，骨架插图 ${Object.keys(art).length} 个）`);
	process.exitCode = failures ? 1 : 0;
})();

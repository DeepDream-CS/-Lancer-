"use strict";

// 《死环实地指南》（Field Guide to the Dead Rings v1.26/1.27）核心部分：
// 阿纳克雷顿制造厂（AF）、3 项新状况、3 项新标签、5 项新天赋、16 项核心奖励、
// 10 件驾驶员装备、4 件 GMS 通用机甲装备、核心奖励/天赋内建装备，以及四大巨头 4 部骨架与 IPS-N 稔牌照。

const PACK = "死环实地指南";
const BOOK_ID = "dead_rings";

const manufacturers = [
	{
		id: "AF",
		name: "阿纳克雷顿制造厂",
		en_name: "Anacreton Fabrications",
		color: "#c87a28",
		quote: "理解并非前提。（Understanding is not a prerequisite.）",
		description:
			"阿纳克雷顿制造厂（Anacreton Fabrications，简称 AF）的创始人杰斯帕·阿纳克雷顿（Jespar Anacreton），在埃布勒撞击发生前曾是史密斯-岛野公司（SSC）的副因果技术专家与研发工程师，驻扎于托比埃工坊（Atelier Torbiere）的保密天钩站，负责“人造人计划”（Project HOMUNCULUS）的研发工作。作为项目副主管，阿纳克雷顿虽常遭主负责人玛琳·弗雷林（Marline Frellin）冷落，却恰恰是该项目得以推进的核心功臣。他一手推动了当时多款原型机的技术突破——这些原型机在复刻与应用荷鲁斯科技方面，比以往任何尝试都更接近成功。每一件被弗雷林判为废品的“失败”原型机，都被他悄悄存进了自己的私人备份硬盘。\n\n" +
			"埃布勒撞击爆发当晚，正在加班的阿纳克雷顿在撞击前短短数分钟侦测到了失控舰船的轨迹。他用米诺陶的圣礼代码对工坊的脊柱引力锚实施超频，险之又险地对整颗行星完成了空间锁定——虽未能保住行星外壳完整，却避免了彻底的毁灭性爆炸。趁着随后的混乱，阿纳克雷顿带走私人硬盘、清空了人造人计划的全部资料，乘一艘窃来的穿梭艇从天钩弹射逃生。降落在艾普西隆环 2 区的一块陆地碎片后，他建立了山铜城（Orichalcum）——一座依托高度自动化与尖端科技蓬勃发展、嵌于裂峰山腹之中、主要由次级体运作的城市，成为阿纳克雷顿在艾普西隆 2 区领地的首府。\n\n" +
			"阿纳克雷顿制造厂的机甲骨架倾注了创始人对秘术科技的热忱，坦然拥抱奇诡与未知所带来的一切锋芒与瑕疵。AF 摒弃了 SSC 对奢华考究的执念，将耐用性与驾驶员上手友好度置于设计首位。其机甲主打中近距离作战，配备强悍的动能武器与灵活多变的电子套件；在追求坚固可靠底盘、同时渴望以精妙新思路破解战局难题的驾驶员眼中，阿纳克雷顿制造厂常被拿来与 IPS-N 相提并论。",
	},
];

const tags = [
	{
		id: "tg_dr_keen",
		name: "锐利{VAL}",
		description: "在计算完所有其他修正后，此武器的会心一击阈值降低 {VAL}（例如，带有锐利 2 的武器在掷出 18+ 时即造成会心一击）。多个锐利效果可互相叠加。（《死环实地指南》新标签）",
	},
	{
		id: "tg_dr_exceed",
		name: "过载{VAL}",
		description: "当你使用带有过载 {VAL} 的武器发动攻击或启动该系统时，可以选择承受 {VAL} 点热度，以获得条目所列的强化效果。（《死环实地指南》新标签）",
	},
	{
		id: "tg_dr_recoil",
		name: "后坐",
		description: "使用此武器或系统后，你在下个回合开始前发动的下一次远程或近战攻击承受 +1 难度。（《死环实地指南》新标签）",
	},
];

const ext_rules = [
	{
		term: "踉跄",
		title: "新状况：踉跄（Staggered · 机甲专属）",
		html: "<p>处于<b>踉跄</b>状态的角色无法执行<b>自由动作</b>（包括<b>协定</b>与<b>超限</b>动作）或<b>反应</b>。</p><p class=\"muted\">来源：《死环实地指南》第 3 页。</p>",
	},
	{
		term: "易伤",
		title: "新状况：易伤（Vulnerable · 机甲专属）",
		html: "<p>敌对角色对处于<b>易伤</b>状态的角色发动攻击并命中时，可以选择消耗其易伤状况，以换取 <b>1d6 额外伤害</b>。</p><p class=\"muted\">来源：《死环实地指南》第 3 页。</p>",
	},
	{
		term: "剥甲",
		title: "新状况：剥甲（Stripped · 机甲专属）",
		html: "<p>处于<b>剥甲</b>状态的角色无法从<b>装甲</b>中受益。</p><p class=\"muted\">来源：《死环实地指南》第 3 页。</p>",
	},
];

const pilot_gear = [
	// ---- 2 套驾驶员硬甲 ----
	{
		id: "pg_dr_scrapcaster_hardsuit",
		name: "Scrapcaster Hardsuit",
		zh_name: "铸废硬甲",
		type: "Armor",
		tags: [{ id: "tg_personal_armor" }],
		bonuses: [
			{ id: "pilot_hp", val: 3 },
			{ id: "pilot_armor", val: 1 },
			{ id: "pilot_evasion", val: 8, replace: true },
			{ id: "pilot_edef", val: 8, replace: true },
			{ id: "pilot_speed", val: 4, replace: true },
		],
		effect: "作为一个<b>快速动作</b>，你可以摧毁一个邻接的大小 1 或更小的物体，并获得 <b>毅力 + 2 点护盾</b>。",
		actions: [
			{ name: "拆废成盾", activation: "Quick", detail: "摧毁一个邻接的大小 1 或更小的物体，并获得 毅力 + 2 点护盾。" },
		],
	},
	{
		id: "pg_dr_shuttle_raider_hardsuit",
		name: "Shuttle Raider Hardsuit",
		zh_name: "穿梭艇劫掠硬甲",
		type: "Armor",
		tags: [{ id: "tg_personal_armor" }],
		bonuses: [
			{ id: "pilot_hp", val: 2 },
			{ id: "pilot_armor", val: 2 },
			{ id: "pilot_evasion", val: 6, replace: true },
			{ id: "pilot_edef", val: 6, replace: true },
			{ id: "pilot_speed", val: 4, replace: true },
		],
		effect: "作为一个<b>完整动作</b>，你可以移动至多等同于你速度的格数，无视障碍物并摧毁路径上所有大小 1 或更小的物体。",
		actions: [
			{ name: "破障强袭", activation: "Full", detail: "移动至多等同于你速度的格数，无视障碍物并摧毁路径上所有大小 1 或更小的物体。" },
		],
	},
	// ---- 3 件驾驶员武器 ----
	{
		id: "pg_dr_repeater_rifle",
		name: "Repeater Rifle",
		zh_name: "连发步枪",
		type: "Weapon",
		range: [{ type: "Range", val: 12 }],
		damage: [{ type: "Variable", val: 3 }],
		tags: [{ id: "tg_pilot_weapon" }, { id: "tg_loading" }],
		effect: "本武器可连续射击两次才会进入未装填状态。对距离超过射程 6 的目标发动攻击时，本武器获得 <b>+1 准度</b>。",
	},
	{
		id: "pg_dr_trenchsweeper",
		name: "Trenchsweeper",
		zh_name: "清壕枪",
		type: "Weapon",
		range: [{ type: "Range", val: 5 }, { type: "Threat", val: 3 }],
		damage: [{ type: "Variable", val: 2 }],
		tags: [{ id: "tg_pilot_weapon" }, { id: "tg_ap" }],
	},
	{
		id: "pg_dr_shotblade",
		name: "Shotblade",
		zh_name: "霰弹刃",
		type: "Weapon",
		range: [{ type: "Threat", val: 1 }],
		damage: [{ type: "Variable", val: 1 }],
		tags: [{ id: "tg_pilot_weapon" }, { id: "tg_loading" }],
		effect: "本武器在未装填状态下依然可用于发动攻击。<b>命中时：</b>若本武器处于已装填状态，你可以选择消耗装填并额外造成 <b>+5 额外伤害</b>。",
	},
	// ---- 5 件驾驶员装备 ----
	{
		id: "pg_dr_scrapcrafter_tools",
		name: "Scrapcrafter Tools",
		zh_name: "废料工匠工具组",
		type: "Gear",
		tags: [{ id: "tg_gear" }],
		effect: "便携式电动金工与改装工具组，可在死环残骸场中轻松熔炼、重塑或改装机械与金属（叙事用工具）。",
		description: "无论是一整套便携工具、硬甲内建改装架，还是移动式金工装置，废料工匠装备在满地残骸、备件与碎石的死环都极具价值。它能让使用者轻松熔炼、重塑或改装机械与金属，通常配有太阳能电池或其他可再生电源；哪怕最简陋的型号也是电动的——尽管手摇发条用起来着实叫苦连天。",
	},
	{
		id: "pg_dr_short_range_signal_booster",
		name: "Short-Range Signal Booster",
		zh_name: "短程信号增强器",
		type: "Gear",
		tags: [{ id: "tg_gear" }],
		effect: "穿透凯斯勒残骸场强屏蔽效应的便携式通讯增幅器（叙事用装备）。",
		description: "正常环境下短距离通讯根本用不着信号增强器，但在死环内部，凯斯勒残骸场的屏蔽效应极其严重——若不借助增幅设备，讯号最多传出一两公里，糟糕时甚至传不出十几米。这种便携式增强器刚好能塞进背包或驾驶舱，但仍嫌沉重，难以单手持握或外挂在硬甲上。",
	},
	{
		id: "pg_dr_booster_board",
		name: "Booster Board",
		zh_name: "推进滑板",
		type: "Gear",
		tags: [{ id: "tg_gear" }],
		effect: "骑乘推进滑板期间，你的速度提高 <b>1 点</b>，无视困难地形，并可在零重力环境下正常移动。",
		description: "这种单人磁悬浮滑板常用于零重力机动、加速穿行与规避险恶地形，深受探险家、流浪者与雇佣兵的青睐。",
	},
	{
		id: "pg_dr_flashflare_lens",
		name: "Flashflare Lens",
		zh_name: "爆闪透镜",
		type: "Gear",
		tags: [{ id: "tg_gear" }, { id: "tg_limited", val: 3 }, { id: "tg_full_action" }],
		effect: "消耗 1 次充能触发以下效果：<b>耀斑透镜（锥形 3）</b>——受影响的角色必须通过一次<b>系统豁免</b>，否则直至其下个回合结束，无法对邻接空间以外的目标建立视线。",
		actions: [
			{
				name: "耀斑透镜",
				activation: "Full",
				range: [{ type: "Cone", val: 3 }],
				detail: "消耗 1 次充能：锥形 3 内受影响角色须通过系统豁免，否则直至下回合结束无法对邻接空间以外的目标建立视线。",
			},
		],
		description: "哪怕在零重力或真空环境下也同样简单高效的工具；这种一次性烧毁装置通过瞬间过热氩气，释放出令人目眩神迷的炽烈闪光。",
	},
	{
		id: "pg_dr_emergency_shielding",
		name: "Emergency Shielding",
		zh_name: "紧急护盾",
		type: "Gear",
		tags: [{ id: "tg_gear" }, { id: "tg_limited", val: 1 }],
		effect: "当你即将降至 0 HP 时，你可以消耗 1 次充能，改为保留 <b>1 点 HP</b>。",
		description: "这种背水一战的扩散护盾通常内置于硬甲，或像圆盘一样直接贴附在皮肤上。一旦佩戴者生命体征骤变或遭受休克，护盾便会瞬间倾泻全部电量抵消冲击，并立即启动伤情检伤协议、注射急救药剂以稳定伤势。",
	},
];

const talents = [
	{
		id: "t_dr_breacher",
		name: "Breacher",
		zh_name: "破门手",
		terse: "撞穿地形障碍、隔墙穿射与破障锥形冲击",
		description: "“世上本没有墙，只有门和窗。门很好懂——要么锁着，要么没锁，谁都能走没锁的门。至于当兵的，大多都会撬锁，大不了狠踹一脚。但懂得窗户奥妙的人寥寥无几：窗户不过是人们自以为穿不过去的门。在常人眼中，窗户是一道只能开关、供人张望的屏障；可门与窗真正的区别仅在于，窗户一旦被撞穿，就再也关不上了。正因如此，士兵们才总天真地以为躲在紧闭的窗后便万无一失。”",
		ranks: [
			{
				name: "强行突破",
				description: "1/轮，当你以任意方式移动时，你可以直接穿过一个大小不超过你自身大小 +1 的物体、可展开物或地形，并承受 3 点穿甲（AP）动能伤害。",
				html: "<p><b>1/轮</b>，当你以任意方式移动时，你可以直接穿过一个大小不超过你自身大小 +1 的物体、可展开物或地形，并承受 <b>3 点穿甲（AP）动能伤害</b>。</p>",
			},
			{
				name: "破障弹",
				description: "1/轮，当你使用大炮或步枪发动攻击时，你可以隔着原本会阻挡视线的障碍物指定目标；但该目标视为处于硬性掩护中（若此次攻击具有穿甲［AP］，则改为视为处于软性掩护中）。",
				html: "<p><b>1/轮</b>，当你使用<b>大炮</b>或<b>步枪</b>发动攻击时，你可以隔着原本会阻挡视线的障碍物指定目标；但该目标视为处于<b>硬性掩护</b>中（若此次攻击具有<b>穿甲［AP］</b>，则改为视为处于<b>软性掩护</b>中）。</p>",
			},
			{
				name: "破壳撞角",
				description: "当你使用强行突破时，你可以穿过任意大小的物体、可展开物或地形。从你穿出的位置起、沿你移动方向的锥形 3 范围内，所有由你选择的角色都必须通过一次敏捷豁免，否则受到 1d3+2 点动能伤害；豁免成功则伤害减半。",
				html: "<p>当你使用<b>强行突破</b>时，你可以穿过任意大小的物体、可展开物或地形。</p><p>从你穿出的位置起、沿你移动方向的<b>锥形 3</b> 范围内，所有由你选择的角色都必须通过一次<b>敏捷豁免</b>，否则受到 <b>1d3+2 点动能伤害</b>；豁免成功则伤害减半。</p>",
			},
		],
	},
	{
		id: "t_dr_sentinel",
		name: "Sentinel",
		zh_name: "哨卫",
		terse: "远程护盾协定、反应减伤与牺牲护盾保命",
		description: "“你或许追不上疾驰的骑兵，但照样能替他们挡下背后的冷枪。你可以化身坚盾，却无法同时身处战场的每一个角落——或者说，你真的做不到吗？”",
		ranks: [
			{
				name: "远距堡垒",
				description: "你获得哨卫协定（协定·盾牌）：1/轮，你承受 1 点热度，向感应范围内的一名友方角色投射远程护盾。在你更换目标或以自由动作关闭哨卫协定前，该名角色在机体豁免与敏捷豁免中获得 +1 准度。",
				html: "<p>你获得<b>哨卫协定（Sentinel Protocol）</b>。</p><div class=\"blk\"><div class=\"blk-h\">哨卫协定 <span class=\"muted\">协定 · 盾牌</span></div><p><b>1/轮</b>，你承受 <b>1 点热度</b>，向感应范围内的一名友方角色投射远程护盾。在你更换目标或以自由动作关闭哨卫协定前，该名角色在机体豁免与敏捷豁免中获得 <b>+1 准度</b>。此协定带有<b>盾牌</b>标签。</p></div>",
			},
			{
				name: "警觉护卫",
				description: "你获得介入（Intervene）反应（反应·1/轮·盾牌）：当受哨卫协定影响的友方角色因外部来源受到伤害时，将该伤害降低 1d6 点，随后哨卫协定效果结束。",
				html: "<p>你获得<b>介入（Intervene）</b>反应。该反应带有<b>盾牌</b>标签。</p><div class=\"blk\"><div class=\"blk-h\">介入 <span class=\"muted\">反应 · 每轮1次 · 盾牌</span></div><p><b>触发：</b>受哨卫协定影响的友方角色因外部来源受到伤害。</p><p>将该伤害降低 <b>1d6 点</b>，随后哨卫协定效果结束。</p></div>",
			},
			{
				name: "永恒死士",
				description: "1/场景，当你哨卫协定的目标因敌对行动即将承受结构伤害时，你可以牺牲护盾来庇护对方：该目标不再承受结构伤害，而是保留 1 点 HP，并可立即作为一项反应向任意方向滑移至多等同于其速度的格数，且无视交战与反应。随后护盾碎裂，你在本场景剩余时间内无法再对该角色使用哨卫协定。",
				html: "<p><b>1/场景</b>，当你哨卫协定的目标因敌对行动即将承受结构伤害时，你可以牺牲护盾来庇护对方：该目标不再承受结构伤害，而是保留 <b>1 点 HP</b>，并可立即作为一项反应向任意方向滑移至多等同于其速度的格数，且无视交战与反应。随后护盾碎裂，你在本场景剩余时间内无法再对该角色使用哨卫协定。</p>",
			},
		],
	},
	{
		id: "t_dr_black_hat",
		name: "Black Hat",
		zh_name: "黑帽黑客",
		terse: "削弱目标科技加准、三项恶毒入侵与科技连携",
		description: "“那些午夜节点可不是闹着玩的：密码库、机密蓝图、企业越权协议，甚至荷鲁斯的渗透脚本，全都唾手可得。哪怕最高耸的防火墙你也能钻出缝隙，把任何程序搅得比炒蛋还稀碎。现在唯一要操心的，就是别让自己也落得同样下场。”",
		ranks: [
			{
				name: "后门脚本",
				description: "你对处于受损或受扰状态的目标发动科技攻击时，获得 +1 准度。",
				html: "<p>你对处于<b>受损</b>或<b>受扰</b>状态的目标发动科技攻击时，获得 <b>+1 准度</b>。</p>",
			},
			{
				name: "恶毒代码",
				description: "你获得恶意软件包、压缩炸弹与击键记录器三项入侵选项。",
				html: "<p>你获得以下三项<b>入侵</b>选项：</p><div class=\"blk\"><div class=\"blk-h\">恶意软件包 <span class=\"muted\">入侵</span></div><p>直至目标的下个回合结束，每当目标执行一项会影响其他角色的动作时，该触发效果必须改为随机指定合法目标（不分敌我）。</p></div><div class=\"blk\"><div class=\"blk-h\">压缩炸弹 <span class=\"muted\">入侵</span></div><p>目标的感应范围变为 <b>3</b>，持续至其下个回合结束。</p></div><div class=\"blk\"><div class=\"blk-h\">击键记录器 <span class=\"muted\">入侵</span></div><p>直至目标的下个回合结束，每当目标执行任意动作或反应时，其受到 <b>2 点穿甲（AP）能量伤害</b>（上限累计 8 点）。</p></div>",
			},
			{
				name: "传播算法",
				description: "1/轮，当你以非入侵类的科技攻击命中目标时，你可以顺带对目标施加一项入侵效果。",
				html: "<p><b>1/轮</b>，当你以非入侵类的科技攻击命中目标时，你可以顺带对目标施加一项<b>入侵</b>效果。</p>",
			},
		],
	},
	{
		id: "t_dr_analog",
		name: "Analog",
		zh_name: "模拟派",
		terse: "主动受扰断网免疫科技与徒手冲撞擒拿强化",
		description: "“这他妈都写的什么玩意儿？！中继共轭套件、文件自动隔离副脚本、军械校准协议——听都没听过！这是卡拉金鸟语还是什么鬼？！哦，手册？我看那纸挺适合引火的，顺手塞反应堆里烧了。怪我咯？！滚你妈的，老子报名可不是来当软件工程师的，老子是来揍人的！闭上你的臭嘴，不然老子把通讯全掐了。受够了——［连接错误：用户已禁用通讯］”",
		ranks: [
			{
				name: "手动接管",
				description: "作为一项协定，你可以让自己陷入受扰状态，持续至你的下个回合开始。当你处于受扰状态时，你依然可以进行通讯并使用近战武器发动攻击，但你的所有武器攻击均承受 +2 难度。",
				html: "<p>作为一项<b>协定</b>，你可以让自己陷入<b>受扰</b>状态，持续至你的下个回合开始。当你处于受扰状态时，你依然可以进行通讯并使用近战武器发动攻击，但你的所有武器攻击均承受 <b>+2 难度</b>。</p>",
			},
			{
				name: "彻底断联",
				description: "当你处于受扰状态并成为除锁定外的科技动作目标时，攻击者必须先掷一枚 d6 并掷出 4+，否则该动作自动失败且攻击者收回该动作。当你处于受扰状态并成为智慧武器的目标时，该武器必须改以你的回避作为目标值。",
				html: "<p>当你处于<b>受扰</b>状态并成为除锁定外的科技动作目标时，攻击者必须先掷一枚 d6 并掷出 <b>4+</b>，否则该动作自动失败且攻击者收回该动作。当你处于受扰状态并成为<b>智慧</b>武器的目标时，该武器必须改以你的<b>回避</b>作为目标值。</p>",
			},
			{
				name: "想当年……",
				description: "1/轮，在你的回合结束时，你可以作为一项自由动作清除受扰状况。当你处于受扰状态时，你的非武器近战攻击基础伤害变为 3 点动能伤害（若其原本已造成伤害，则伤害提高 3 点）；此外，在你执行冲撞或擒拿之前或之后，你可以滑移 1 格。",
				html: "<p><b>1/轮</b>，在你的回合结束时，你可以作为一项<b>自由动作</b>清除<b>受扰</b>状况。</p><p>当你处于受扰状态时，你的非武器近战攻击基础伤害变为 <b>3 点动能伤害</b>（若其原本已造成伤害，则伤害提高 3 点）；此外，在你执行<b>冲撞</b>或<b>擒拿</b>之前或之后，你可以滑移 <b>1 格</b>。</p>",
			},
		],
	},
	{
		id: "t_dr_artificer",
		name: "Artificer",
		zh_name: "巧匠",
		terse: "自带可定制 0-SP 内建原型无人机与响应反应",
		description: "“指挥部说矿坑里那堆老骨架一无是处，三天后就得送进熔炉回炉炼弹壳。可你心里早有盘算，三天时间绰绰有余。没人说矿坑禁止入内——不管装没装在机甲身上，多一件武器就多一分胜算。”",
		ranks: [
			{
				name: "结构基底",
				exclusive: true,
				integrated: ["ms_dr_prototype_drone_1"],
				description: "当你执行全面维修时，你可以凭着一双巧手自行组装并装备一台随行部署的原型无人机（Prototype Drone）（0 SP 内建系统，大小 ½，HP 10，结构 2，装甲 0，回避 10，电子防御 10）。",
				html: "<p>当你执行<b>全面维修</b>时，你可以凭着一双巧手自行组装并装备一台随行部署的<b>原型无人机（Prototype Drone）</b>（0 SP 内建系统，自动列于机甲武器/内建栏，可自由定制作用范围、伤害类型与被动效果）。</p>",
			},
			{
				name: "响应套件",
				exclusive: true,
				integrated: ["ms_dr_prototype_drone_2"],
				description: "在原型无人机处于展开状态期间，你获得响应（Response）反应（受限 1d3+2，每次全面维修重掷）：全面维修时自选触发条件、属性与状况，目标豁免失败受 1d6 选定类型伤害并承受所选状况。",
				html: "<p>在原型无人机处于展开状态期间，你获得<b>响应（Response）</b>反应。该反应拥有 <b>1d3+2 次受限充能</b>，每次执行全面维修时重新掷骰决定。</p><div class=\"blk\"><div class=\"blk-h\">响应 <span class=\"muted\">反应 · 受限 1d3+2</span></div><p><b>触发：</b>执行全面维修时任选其一——敌对角色攻击爆发范围内角色/所选敌对角色发动攻击时；或爆发范围内敌对角色/所选敌对角色自愿移动时。</p><p>执行全面维修时选定一项属性与一项状况：目标必须通过所选属性（机体/敏捷/系统/工程）豁免，否则受到 <b>1d6 点</b>无人机选定类型的伤害，并承受所选状况（缓慢至下回合末、受损至下回合末或锁定）。</p></div>",
			},
			{
				name: "额外调校",
				exclusive: true,
				integrated: ["ms_dr_prototype_drone_3"],
				description: "响应反应改为造成 1d6+2 点伤害，且受限充能变为受限 1d6+2。",
				html: "<p><b>响应</b>反应改为造成 <b>1d6+2 点伤害</b>，且受限充能变为 <b>受限 1d6+2</b>。</p>",
			},
		],
	},
];

const core_bonuses = [
	// ---- GMS (2) ----
	{
		id: "cb_dr_extra_storage",
		name: "Extra Storage",
		zh_name: "扩容存储",
		source: "GMS",
		bonuses: [
			{ id: "sp", val: 2 },
			{ id: "tech_attack", val: 1 },
		],
		effect: "获得 +2 SP 与 +1 科技攻击。",
		html: "<p><i>通过加装额外固态存储并精调数据库，你可以提升底盘所能承载的总算力负荷。</i></p><p>获得 <b>+2 SP</b> 与 <b>+1 科技攻击</b>。</p>",
	},
	{
		id: "cb_dr_overclocked_ram",
		name: "Overclocked RAM",
		zh_name: "超频内存",
		source: "GMS",
		effect: "1/轮，当你以科技攻击命中时，你可以令其额外造成 +2 热度。当你以入侵命中掷骰掷出 20+ 时，你可以额外造成 +2 点穿甲（AP）能量伤害。",
		html: "<p><i>尽管违背出厂建议，但拆除底盘上的安全限流器能换来远超标称的数字运算性能。</i></p><p><b>1/轮</b>，当你以科技攻击命中时，你可以令其额外造成 <b>+2 热度</b>。当你以入侵命中掷骰掷出 <b>20+</b> 时，你可以额外造成 <b>+2 点穿甲（AP）能量伤害</b>。</p>",
	},
	// ---- IPS-N (2) ----
	{
		id: "cb_dr_hundred_eyes",
		name: "Hundred-Eyes Vigilance Suite",
		zh_name: "百眼警戒套件",
		source: "IPS-N",
		effect: "1/轮，当你作为反应的一部分发动远程或近战攻击时，你可以令该攻击获得可靠 4（若目标多于一名角色，则改为获得可靠 2）。",
		html: "<p><i>凭借顶级全向摄像头、快速响应软件与纯粹的弹药倾泻，反应射线的最低杀伤下限几乎板上钉钉。</i></p><p><b>1/轮</b>，当你作为反应的一部分发动远程或近战攻击时，你可以令该攻击获得<b>可靠 4</b>（若目标多于一名角色，则改为获得<b>可靠 2</b>）。</p>",
	},
	{
		id: "cb_dr_khryseos_template",
		name: "Khryseos Template",
		zh_name: "黄金律模板",
		source: "IPS-N",
		effect: "友方角色可以将你的机甲视为软性掩护。当你为友方角色提供掩护以抵御攻击时，这些友方角色针对该攻击获得额外装甲：软性掩护提供 +1 装甲，硬性掩护提供 +2 装甲（装甲上限仍为 4）。",
		html: "<p><i>基于黄金律模板打造的机甲专为绝对坚韧而生——厚重装甲板、磁锁关节与无数机械微调结构，使其成为守住任何防线的理想基石。</i></p><p>友方角色可以将你的机甲视为<b>软性掩护</b>。当你为友方角色提供掩护以抵御攻击时，这些友方角色针对该攻击获得额外装甲：软性掩护提供 <b>+1 装甲</b>，硬性掩护提供 <b>+2 装甲</b>（装甲上限仍为 4）。</p>",
	},
	// ---- SSC (2) ----
	{
		id: "cb_dr_golden_eye_array",
		name: "Golden Eye Array",
		zh_name: "黄金眼阵列",
		source: "SSC",
		effect: "1/轮，当你在发动攻击时消耗锁定，你可以令该攻击获得锐利 2。若此次攻击造成会心一击，目标再次陷入锁定，并油然而生一股囊中羞涩的挫败感。",
		html: "<p><i>作为 SSC 最早涉足独立进攻辅助领域的产物之一，GE-23 传感器阵列依托先进分析子程序与《SSC 独立底盘使用合同》第 XLIV 章第 8 段第 4 行，调用了全星系每一台 SSC 底盘数以百万小时计的实战数据。</i></p><p><b>1/轮</b>，当你在发动攻击时消耗<b>锁定</b>，你可以令该攻击获得<b>锐利 2</b>。若此次攻击造成<b>会心一击</b>，目标再次陷入<b>锁定</b>，并油然而生一股囊中羞涩的挫败感。</p>",
	},
	{
		id: "cb_dr_adaptive_nanoweave",
		name: "Adaptive Nanoweave",
		zh_name: "自适应纳米织网",
		source: "SSC",
		effect: "你免疫并非由你自身系统、天赋等造成的缓慢状况。当你处于匿迹或隐形状态时，你在所有并非由你自身动作、系统、天赋等引发的检定与豁免中获得 +1 准度。",
		html: "<p><i>纳米织网是金斑蝶“甲壳适应”软件的平级衍生版，旨在维持机动能力与隐蔽状态；作为副产品，改装后的机甲在遮蔽状态下也能获得全方位的环境适应增益。</i></p><p>你免疫并非由你自身系统、天赋等造成的<b>缓慢</b>状况。当你处于<b>匿迹</b>或<b>隐形</b>状态时，你在所有并非由你自身动作、系统、天赋等引发的检定与豁免中获得 <b>+1 准度</b>。</p>",
	},
	// ---- HORUS (2) ----
	{
		id: "cb_dr_lesson_of_the_blind_eye",
		name: "Lesson of the Blind Eye",
		zh_name: "盲眼之课",
		source: "HORUS",
		effect: "发动科技攻击时你可以无视隐形，改为承受 +1 难度。1/轮，当你成功搜索到一名目标时，你可以立即对其施加一项入侵效果。",
		html: "<p><i>“闭上双眼。世人教你于心中观想仇敌之形，可你何曾识得其真面目。你以为看不见的敌人便无从碾碎。眼见为实，然信念不过虚妄，皆生于对双目之依赖。敌之存续，唯系于你信其存续。莫再视之。”——《第三课注疏》，米拉多，“九千”首徒</i></p><p>发动科技攻击时你可以无视<b>隐形</b>，改为承受 <b>+1 难度</b>。<b>1/轮</b>，当你成功<b>搜索</b>到一名目标时，你可以立即对其施加一项<b>入侵</b>效果。</p>",
	},
	{
		id: "cb_dr_lesson_of_diffusion",
		name: "Lesson of Diffusion",
		zh_name: "弥散之课",
		source: "HORUS",
		bonuses: [
			{ id: "drone_min_evasion", val: 12 },
			{ id: "drone_min_edef", val: 12 },
		],
		effect: "你所有无人机的回避与电子防御若低于 12，则提升至 12。1/轮，当你的一台无人机对一名角色造成伤害时，你可以令该伤害获得穿甲（AP）标签，随后将该无人机向任意方向移动至多 3 格。",
		html: "<p><i>“当你寓于万物，你便是虚无之每一粒微尘。你将在每一缕清风中窥见神颜，见证一切终局。你将流转归返，穿行万物，分身化己，直至触及源头。于太初之际你终将明了，你即是一切之终，亦是一切之始。万物必将俯首于自身，亦即俯首于你。”——《第五课注疏》，米拉多，“九千”首徒</i></p><p>你所有无人机的<b>回避</b>与<b>电子防御</b>若低于 12，则提升至 <b>12</b>。<b>1/轮</b>，当你的一台无人机对一名角色造成伤害时，你可以令该伤害获得<b>穿甲（AP）</b>标签，随后将该无人机向任意方向移动至多 <b>3 格</b>。</p>",
	},
	// ---- HA (2) ----
	{
		id: "cb_dr_redeye_bulwarks",
		name: "Redeye Bulwarks",
		zh_name: "红眼壁垒",
		source: "HA",
		integrated: ["ms_dr_hardlight_parrying_shield"],
		effect: "你获得内建系统「硬光招架护盾」（0 SP，独特，不可摧毁，受限 3）：被远程或近战攻击命中时，消耗 1 充能将所受伤害降低 1d3+1 点（所有其他修正之后结算），并对攻击者造成等量燃烧伤害。",
		html: "<p><i>尽管维持常驻硬光屏障需要对底盘进行大规模改造，但只需安装几枚节点，便能在受击瞬间投射出足以灼伤攻击者的过热屏障。</i></p><p>你获得内建系统<b>硬光招架护盾（Hardlight Parrying Shield）</b>（0 SP，独特，不可摧毁，受限 3）。</p><div class=\"blk\"><div class=\"blk-h\">硬光招架 <span class=\"muted\">反应 · 每轮1次 · 受限 3</span></div><p><b>触发：</b>你被一次远程或近战攻击命中。</p><p>消耗 1 次充能。将所受伤害降低 <b>1d3+1 点</b>，并对攻击者造成等量的<b>燃烧伤害</b>。此伤害减免在所有其他修正之后结算。</p></div>",
	},
	{
		id: "cb_dr_redundant_subsystems",
		name: "Redundant Subsystems",
		zh_name: "冗余子系统",
		source: "HA",
		effect: "当你执行稳住阵脚（Stabilize）时，根据你所选的次要选项获得额外效果：装填（下一次装填武器攻击 +5 射程或 +1 威胁）；清除燃烧（下一次自愿移动 +3 格）；清除自身状况（获得 毅力 + 2 点护盾）；清除盟友状况（同时强化该盟友）。",
		html: "<p><i>效率，乃兵工厂之核心信条——更廉价、更迅捷、更强劲。既然此刻没有开火，就把这几秒空隙榨干用尽。</i></p><p>当你执行<b>稳住阵脚（Stabilize）</b>时，根据你所选的次要选项获得以下额外效果：</p><ul><li><b>装填：</b>你下一次使用装填武器发动攻击时，若为远程攻击则获得 <b>+5 射程</b>，若为近战攻击则获得 <b>+1 威胁</b>。</li><li><b>清除燃烧：</b>你下一次自愿移动时，额外移动 <b>3 格</b>。</li><li><b>清除自身状况：</b>你获得 <b>毅力 + 2 点护盾</b>。</li><li><b>清除盟友状况：</b>你同时<b>强化（Bolster）</b>该名盟友，即便你原本无法执行强化动作。</li></ul>",
	},
	// ---- AF (6) ----
	{
		id: "cb_dr_the_ends_and_the_means",
		name: "The Ends and The Means",
		zh_name: "不择手段",
		source: "AF",
		effect: "当你以远程武器攻击命中一名角色时，你下一次科技攻击额外造成 +1 热度，且命中时令目标陷入受损；当你以科技攻击命中一名角色时，你下一次远程武器攻击获得可靠 2，且命中时令目标陷入剥甲。上述状况均持续至目标的下个回合结束。",
		html: "<p><i>发言人 1（M.LOG_1.ENTRY_1）［AT-裁决官-热核备忘］：“这台原型机彻头彻尾令人失望。依赖多次接触大幅拖低了效率，更别提威力远逊预期。拆了重做。”</i></p><p>当你以远程武器攻击命中一名角色时，你下一次科技攻击额外造成 <b>+1 热度</b>，且命中时令目标陷入<b>受损</b>；当你以科技攻击命中一名角色时，你下一次远程武器攻击获得<b>可靠 2</b>，且命中时令目标陷入<b>剥甲</b>。上述状况均持续至目标的下个回合结束。</p>",
	},
	{
		id: "cb_dr_two_birds_with_one_stone",
		name: "Two Birds with One Stone",
		zh_name: "一石二鸟",
		source: "AF",
		effect: "1/轮，当你使用除锁定、扫描或入侵之外的科技选项时，你可以滑移 2 格并获得等同于毅力的护盾。",
		html: "<p><i>发言人 1（M.LOG_2.ENTRY_2）［AT-裁决官-热核备忘］：“收起你的大话，博士。高层要的是能与巫妖模式群比肩的减伤套件，你就拿这玩意儿糊弄我？滚回实验室，直到原型机无需接触就能触发你那‘时间折射’为止——我要的是随叫随到，听明白了吗？！把这堆垃圾扔进压实机。”</i></p><p><b>1/轮</b>，当你使用除锁定、扫描或入侵之外的科技选项时，你可以滑移 <b>2 格</b>并获得等同于<b>毅力</b>的护盾。</p>",
	},
	{
		id: "cb_dr_lightning_in_a_bottle",
		name: "Lightning In A Bottle",
		zh_name: "瓶中闪电",
		source: "AF",
		integrated: ["mw_dr_skysplitter_tesla_cannon"],
		effect: "你获得内建武器「裂空特斯拉炮」（主 CQB，内建，穿甲，受限 1，锥形 5，1d6+2 能量；攻击时每多包含一名目标，基础伤害 +2）。",
		html: "<p><i>发言人 2（M.LOG_2.ENTRY_3）［AT-裁决官-热核备忘］：“是，女士……不过压实机目前正在维修。上周报废的故障充能外骨骼和电弧投射器里留有未检出的残余电荷，把压实机炸塌了……我已经派底层团队去研究残骸了。”</i></p><p>你获得内建武器<b>裂空特斯拉炮（SKYSPLITTER Tesla Cannon）</b>（主 CQB，内建，穿甲，受限 1，锥形 5，1d6+2 能量，详情见机甲内建武器栏）。</p>",
	},
	{
		id: "cb_dr_an_eye_for_an_eye",
		name: "An Eye For An Eye",
		zh_name: "以眼还眼",
		source: "AF",
		effect: "当你在攻击中消耗目标的易伤状况时，该次伤害无视抗性。1/轮，作为一项反应，当你因一名敌对角色承受伤害或热度时，你可以令其陷入易伤状态。",
		html: "<p><i>发言人 2（M.LOG_1.ENTRY_2）［AT-裁决官-热核备忘］：“可是女士，只要将 1B 型与 5E 型原型机协同使用，其威力不仅达到基准线，甚至远超预期！亚原子旁路能最大化平均穿透力，只是需要多一个周期做前置校准。”</i></p><p>当你在攻击中消耗目标的<b>易伤</b>状况时，该次伤害<b>无视抗性</b>。<b>1/轮</b>，作为一项反应，当你因一名敌对角色承受伤害或热度时，你可以令其陷入<b>易伤</b>状态。</p>",
	},
	{
		id: "cb_dr_weight_of_the_world",
		name: "Weight of the World",
		zh_name: "苍穹之重",
		source: "AF",
		effect: "1/轮，在你使用一把带有后坐标签的武器发动攻击后，你可以作为一项自由动作，用该武器或另一把带有后坐标签的武器再发动一次攻击，但此次攻击仅造成一半的伤害、燃烧与热度。你在本回合剩余时间内无法再次使用以这种方式开火的武器发动攻击。",
		html: "<p><i>发言人 1（M.LOG_1.ENTRY_3）［AT-裁决官-热核备忘］：“记住你的职责，博士。你来这里不是为了摆弄私人爱好，而是要造出产品——必须能够独立、可靠、高效运作的产品，而不是这些……灾难。”</i></p><p><b>1/轮</b>，在你使用一把带有<b>后坐</b>标签的武器发动攻击后，你可以作为一项<b>自由动作</b>，用该武器或另一把带有后坐标签的武器再发动一次攻击，但此次攻击仅造成一半的伤害、燃烧与热度。你在本回合剩余时间内无法再次使用以这种方式开火的武器发动攻击。</p>",
	},
	{
		id: "cb_dr_drink_of_the_gods",
		name: "Drink of the Gods",
		zh_name: "诸神甘露",
		source: "AF",
		effect: "选定一个武器挂载点。1/轮，当你使用该挂载点上的武器发动攻击并命中时，你可以作为一项自由动作恢复 2 + 毅力 点 HP。",
		html: "<p><i>发言人 2（M.LOG_2.ENTRY_1）［AT-裁决官-热核备忘］：“如您所见，女士，改装武器命中目标瞬间，撞击迸发的物质会被反向镜像频率的纠缠牵引锁牢牢捕获，直接拉回持械者身上！我将这种现象命名为‘时间折射’。”</i></p><p>选定一个武器挂载点。<b>1/轮</b>，当你使用该挂载点上的武器发动攻击并命中时，你可以作为一项<b>自由动作</b>恢复 <b>2 + 毅力 点 HP</b>。</p>",
	},
];

// 四大巨头 4 部骨架（IPS-N 稔 + 3 台变体骨架：SSC 毒蝰 / HORUS 瓦拉格 / HA 弗赖伯格）
const frames = [
	{
		id: "mf_dr_minoru",
		name: "Minoru",
		zh_name: "稔",
		source: "IPS-N",
		mechtype: ["Support", "Artillery"],
		mounts: ["Flex", "Heavy"],
		stats: {
			structure: 4,
			stress: 4,
			size: 1,
			armor: 1,
			hp: 8,
			repcap: 4,
			evasion: 8,
			speed: 5,
			save: 10,
			sensor_range: 12,
			edef: 10,
			tech_attack: 0,
			sp: 7,
			heatcap: 5,
		},
		traits: [
			{
				name: "快速中继节点",
				description: "稔在处于<b>受扰</b>状态时仍可执行<b>反应</b>并进行通讯。",
			},
			{
				name: "先进传感器",
				description: "稔始终可以对位于其感应范围内的友方角色建立视线。此特性在稔处于<b>受扰</b>状态时失效。",
			},
			{
				name: "激励网络",
				description: "稔获得<b>激励</b>协定。",
				actions: [
					{
						name: "激励",
						activation: "Protocol",
						detail: "位于感应范围内且处于视线中的一名友方角色可以清除<b>受损</b>、<b>缓慢</b>或<b>锁定</b>。",
					},
				],
			},
		],
		core_system: {
			name: "“警觉”监控套件",
			passive_name: "战场评估",
			passive_effect: "你获得<b>瞭望</b>与<b>监察</b>反应。",
			passive_actions: [
				{
					name: "瞭望",
					activation: "Reaction",
					frequency: "1/round",
					trigger: "位于感应范围内的一名友方角色成为一次攻击的目标。",
					detail: "直至该动作结束，所有针对该目标的攻击承受 <b>+3 难度</b>，且造成的伤害无法超过武器的基础伤害。",
				},
				{
					name: "监察",
					activation: "Reaction",
					frequency: "1/round",
					trigger: "一名敌对角色在一名友方角色的威胁范围内开始移动。",
					detail: "目标在其威胁范围内开始移动的那名角色可以在目标移动前，立即对其执行一次<b>交火</b>，仅造成一半的伤害、燃烧与热度。即使目标原本不会触发反应，此反应依然可以触发。",
				},
			],
			active_name: "智能侦察瞄具",
			activation: "Quick",
			active_effect: "在本场景剩余时间内，你获得以下增益：<ul><li>当你使用<b>激励</b>协定时，在你与目标之间画一条直线。对位于该直线上或与之相邻的友方角色施加<b>强化</b>，并使位于该直线上或与之相邻的敌对角色获得<b>锁定</b>。</li><li>你的感应增加 <b>5</b>。</li><li>友方角色因你的反应而进行的攻击，其最终掷骰不会受到难度影响，并且无视会使其自动失手的效果。</li></ul>",
		},
		description: "<p>“稔”是 IPS-N 泰坦-恩克拉多斯实地项目的骄傲与心血结晶，堪称通讯与监控技术的巨擘。它那开创性的“警觉”监控套件——市面上唯一能够穿透实体物质维持网络且信号损耗为 0% 的传感器套件——将其原本就已极为稳健的指挥网络提升到了前所未有的高度。除了预期的中队指挥官职能之外，“稔”还具备作为完备武器平台运作的能力，是一台灵活且全面、几乎适用于任何局势的底盘。</p><p>遗憾的是，由于其绝大多数应用场景早已被基德等更为普及的 IPS-N 产品填补，“稔”在上市之初销量惨淡，剩余机体大多被送入深层封存或拆解报废。尽管在市场上折戟沉沙，“稔”依然偶见于干线安保中队以及长环带的跳蚤市场之中，并被一些性格古怪的驾驶员视作珍贵的收藏品。</p>",
	},
	{
		id: "mf_dr_asp",
		name: "Asp",
		zh_name: "毒蝰",
		source: "SSC",
		variant_of: "mf_ext_atlas",
		mechtype: ["Striker", "Controller"],
		mounts: ["Flex", "Flex"],
		stats: {
			structure: 4,
			stress: 4,
			size: 0.5,
			armor: 0,
			hp: 8,
			repcap: 3,
			evasion: 10,
			speed: 5,
			save: 12,
			sensor_range: 3,
			edef: 6,
			tech_attack: -2,
			sp: 6,
			heatcap: 4,
		},
		traits: [
			{
				name: "毒刺刚毛",
				description: "<b>1/回合</b>，当射程 3 内的一名角色被毒蝰的近战攻击打出<b>会心一击</b>、在与毒蝰的对抗检定中落败、或未能通过由毒蝰迫使进行的豁免时，其获得一个<b>毒液标记</b>。",
			},
			{
				name: "光敏纳米网",
				description: "<b>1/轮</b>，当毒蝰本应因进行攻击或迫使进行检定或豁免而失去<b>匿迹</b>时，改为迫使该目标立即针对毒蝰执行一次<b>搜索</b>动作。",
			},
			{
				name: "猎兵伏击",
				description: "处于<b>匿迹</b>状态时，毒蝰获得<b>猎兵伏击</b>反应。",
				actions: [
					{
						name: "猎兵伏击",
						activation: "Reaction",
						frequency: "1/round",
						trigger: "一名敌对角色移动至毒蝰射程 3 内。",
						detail: "立即使用近战武器以 <b>+1 准度</b>对触发该反应的角色执行一次<b>交火</b>。如果你的攻击导致目标承受结构伤害，你不会失去<b>匿迹</b>。",
					},
				],
			},
		],
		core_system: {
			name: "机械毒素刚毛套件",
			passive_name: "结构性出血",
			passive_effect: "在你的回合开始时，所有带有<b>毒液标记</b>的角色清除其毒液标记，并必须通过一次<b>工程豁免</b>，否则陷入<b>受损</b>直至其下个回合结束。<br><b>1/轮</b>，当你以近战攻击命中一名带有毒液标记的角色时，造成 <b>+1d6 额外动能伤害</b>。",
			active_name: "“无害”",
			activation: "Quick",
			active_effect: "在本场景剩余时间内，你获得以下效果：<ul><li>即使身处开阔地带、没有任何掩护，你也可以执行<b>躲藏</b>。使你现形的唯一途径是由其他角色对你执行<b>搜索</b>，或你按常规方式失去匿迹（例如攻击、迫使豁免等）。</li><li>执行<b>推进</b>动作不会使你失去匿迹。</li><li>当角色未能通过<b>结构性出血</b>的豁免时，还会以相同持续时间陷入<b>缓慢</b>。</li></ul>在激活期间，<b>1/轮</b>，当你在匿迹状态下进行一次近战或远程攻击时，你的目标还必须通过一次<b>机体豁免</b>，否则陷入<b>暴露</b>直至其下个回合结束。",
		},
		description: "<p>“毒蝰”最初被发现时，只是一名在长环带为沃拉多尔人效力的斯帕里保镖亲手改装的 SSC 阿特拉斯，堪称生物机械巧思的杰作。其创造者的姓名已不可考——负责回收这台机体的 SSC 奇异材料组在一次据称原因“毫不相干”的刺杀未遂事件中，被迫将其击毙。这具底盘比原版阿特拉斯略显厚重，虽牺牲了一丝机动性，却换来了容纳额外生化与数字系统的宝贵空间。</p><p>史密斯-岛野公司在回收与测试后对这款骨架进行了精细改良，使其专为高效注入那款创新毒液而生，将潜行与饱和渗透置于首位。尽管更为魁梧的体型让“毒蝰”不如阿特拉斯灵巧，SSC 却以一种创新型光敏纳米网在隐蔽性上予以补足，令“毒蝰”得以避开更为警觉的敌人耳目。</p><p>斯帕里人似乎对这款骨架颇为不屑，或许是因为它脱胎于同胞之死，又或许还因为它采用了大多数人眼中怯懦、愚蠢、甚至两者兼而有之的战术。尽管与经典阿特拉斯型号相比销量惨淡，“毒蝰”仍时常见于群星特工、联盟情报局成员之手，尤其深受那些受雇平息卡拉金内部纷争的“调停者”青睐。</p>",
	},
	{
		id: "mf_dr_varag",
		name: "Varag",
		zh_name: "瓦拉格",
		source: "HORUS",
		variant_of: "mf_goblin",
		mechtype: ["Controller", "Defender"],
		mounts: ["Main", "Flex"],
		stats: {
			structure: 4,
			stress: 4,
			size: 3,
			armor: 2,
			hp: 6,
			repcap: 4,
			evasion: 6,
			speed: 4,
			save: 11,
			sensor_range: 20,
			edef: 10,
			tech_attack: 2,
			sp: 7,
			heatcap: 5,
		},
		traits: [
			{
				name: "数字骨骼",
				description: "瓦拉格在每个场景开始时拥有 <b>毅力 + 2 点护盾</b>。当瓦拉格通过<b>拟像构形</b>获得护盾时，将其当前护盾值增加相应数值，而非替换原有护盾。通过此方式获得的护盾不能使瓦拉格的护盾超过 <b>毅力 + 8</b>。",
			},
			{
				name: "防御代码",
				description: "<b>1/轮</b>，当一名相邻友军被攻击命中时，瓦拉格可以作为<b>反应</b>对攻击者执行任意<b>快速科技</b>选项。",
			},
			{
				name: "守护者",
				description: "相邻的友方角色可以将瓦拉格用作<b>硬性掩护</b>。",
			},
			{
				name: "数据结构",
				description: "当一名敌对角色以<b>入侵</b>命中瓦拉格时，其可以放弃该入侵的效果，改为使瓦拉格失去 <b>1d3+2 点护盾</b>。",
			},
		],
		core_system: {
			name: "底盘投影流形",
			passive_name: "拟像构形",
			passive_effect: "<b>1/轮</b>，当你对一名敌对角色的科技攻击命中，或一名敌对角色未能通过由你执行的科技动作所迫使的豁免时，你获得 <b>毅力 + 2 点护盾</b>。",
			active_name: "解缚流形",
			activation: "Quick Tech",
			active_effect: "在本场景剩余时间内，在<b>爆发 2</b> 范围内获得以下效果：<ul><li>所有针对该区域内友方角色的非导引攻击承受 <b>+2 难度</b>。</li><li>敌对角色将该区域视作<b>困难地形</b>，且无法从该区域内向外建立视线。</li></ul>",
		},
		description: "<p>通过将元穹库 XOLOTL 传回的石板记录与 LRA.7726235-B 上部分破译的象形铭文进行交叉比对，[地点/细胞代号] 成功将戈尔贡的光投影延展技术与哥布林工具箱中的数据聚合拟像融为一体。</p><p>这一实验的产物便是哥布林图样组中一个罕见且鲜为人用的分支，在数个全联网圈子中被称作 HORUS 瓦拉格。通过在传统哥布林骨架上加装大量投影系统，这台骨架能够由数字构装体凝聚出一副庞大的“身躯”，看上去宛如半透明巨人核心处的一点微弱绿光。</p><p>尽管银河各处的情报机构都极度渴望获取破译 HORUS 象形铭文的方法，但瓦拉格的起源始终是个谜，其诞生过程一如哥布林本身般无人知晓。</p>",
	},
	{
		id: "mf_dr_freyberg",
		name: "Freyberg",
		zh_name: "弗赖伯格",
		source: "HA",
		variant_of: "mf_barbarossa",
		mechtype: ["Artillery"],
		mounts: ["Main", "Heavy"],
		stats: {
			structure: 4,
			stress: 4,
			size: 2,
			armor: 2,
			hp: 8,
			repcap: 4,
			evasion: 6,
			speed: 3,
			save: 11,
			sensor_range: 8,
			edef: 6,
			tech_attack: -2,
			sp: 6,
			heatcap: 8,
		},
		traits: [
			{
				name: "固定推进器",
				description: "弗赖伯格可以<b>悬停</b>，但在进行除标准移动以外的任何移动时都必须沿直线移动。当弗赖伯格在飞行或悬停期间陷入<b>固定</b>时，它不会坠落。",
			},
			{
				name: "“军团”集群被甲",
				description: "弗赖伯格将其<b>装填</b>远程武器同时视作带有<b>智慧</b>标签的<b>巢房</b>武器。",
			},
			{
				name: "优势分析阵列",
				description: "当弗赖伯格的<b>智慧</b>武器以高度低于自身的角色为目标时，获得<b>锐利 2</b>。",
			},
		],
		core_system: {
			name: "硫磺天谴毁灭炮",
			active_name: "“袖珍”锥形集束蜂群",
			activation: "Full",
			active_effect: "位于<b>锥形 51</b> 内的所有角色均必须通过一次<b>敏捷豁免</b>，否则承受 <b>2d6+2 穿甲（AP）爆炸伤害</b>。豁免成功则承受一半伤害。友方角色可以选择自动通过该豁免。区域内的物体与可展开物自动承受 <b>20 点穿甲（AP）爆炸伤害</b>。<br>只要存在可达路径，这股自导集束蜂群便能触及区域内的任意目标。",
		},
		description: "<p>弗赖伯格最初在赫西尼亚危机期间作为巴巴罗萨原型机研发，旨在清理植被并清除隐蔽目标，但未能赶在战事结束前完工部署，随后因设计过于特化而被封存归档。</p><p>弗赖伯格的部署性质使这款底盘背负起了末日先兆的恶名；每当它标志性的剪影浮现于地平线上，紧随其后的往往便是入侵辖境军团的倾巢之力。</p>",
	},
];

// 核心奖励内建武器 + GMS LL0 通用武器 + IPS-N 稔牌照武器
const weapons = [
	// ---- 核心奖励「瓶中闪电」内建武器 ----
	{
		id: "mw_dr_skysplitter_tesla_cannon",
		name: "SKYSPLITTER Tesla Cannon",
		zh_name: "裂空特斯拉炮",
		mount: "Main",
		type: "CQB",
		sp: 0,
		range: [{ type: "Cone", val: 5 }],
		damage: [{ type: "Energy", val: "1d6+2" }],
		tags: [{ id: "tg_ap" }, { id: "tg_limited", val: 1 }],
		on_attack: "在此次攻击持续期间，除第一个目标之外，每多包含一名目标，本武器的基础伤害提高 <b>2 点</b>。",
	},
	// ---- GMS LL0 通用武器（3 件） ----
	{
		id: "mw_dr_predator_nexus",
		name: "Predator Nexus",
		zh_name: "捕食者巢房",
		source: "GMS",
		license: "GMS",
		license_level: 0,
		mount: "Heavy",
		type: "Nexus",
		sp: 0,
		range: [{ type: "Range", val: 12 }],
		damage: [{ type: "Kinetic", val: "1d6+3" }],
		tags: [{ id: "tg_smart" }, { id: "tg_accurate" }],
	},
	{
		id: "mw_dr_heavy_assault_shotgun",
		name: "Heavy Assault Shotgun",
		zh_name: "重型突击霰弹枪",
		source: "GMS",
		license: "GMS",
		license_level: 0,
		mount: "Heavy",
		type: "CQB",
		sp: 0,
		range: [{ type: "Range", val: 5 }, { type: "Threat", val: 3 }],
		damage: [{ type: "Kinetic", val: "2d6+2" }],
		tags: [{ id: "tg_inaccurate" }, { id: "tg_reliable", val: 1 }],
	},
	{
		id: "mw_dr_tactical_rifle",
		name: "Tactical Rifle",
		zh_name: "战术步枪",
		source: "GMS",
		license: "GMS",
		license_level: 0,
		mount: "Auxiliary",
		type: "Rifle",
		sp: 0,
		range: [{ type: "Range", val: 10 }],
		damage: [{ type: "Kinetic", val: 2 }],
		tags: [{ id: "tg_ap" }],
	},
	// ---- IPS-N 稔牌照武器（2 件） ----
	{
		id: "mw_dr_tracer_carbine",
		name: "Tracer Carbine",
		zh_name: "追踪卡宾枪",
		source: "IPS-N",
		license: "Minoru",
		license_level: 1,
		mount: "Auxiliary",
		type: "Rifle",
		sp: 1,
		range: [{ type: "Range", val: 12 }],
		damage: [{ type: "Energy", val: 1 }],
		tags: [{ id: "tg_unique" }],
		on_hit: "目标获得<b>锁定</b>。",
		on_crit: "目标同时获得<b>易伤</b>。",
		description: "追踪卡宾枪射出的弹药不过是用塑钢与火药包裹的追踪芯片，一旦嵌入目标体内，便会将位置与骨架数据实时回传给整个中队。由于轻便易携，追踪卡宾枪常见于干线安保军官手中，用于鸣枪示警；倘若对方流露出敌意，随后而来的首轮齐射便会精准得多。",
	},
	{
		id: "mw_dr_lever_action_kill_rod_rifle",
		name: "Lever-Action Kill Rod Rifle",
		zh_name: "杠杆式杀伤杆步枪",
		source: "IPS-N",
		license: "Minoru",
		license_level: 2,
		mount: "Heavy",
		type: "Rifle",
		sp: 0,
		range: [{ type: "Range", val: 12 }],
		damage: [{ type: "Kinetic", val: "2d6+1" }],
		tags: [{ id: "tg_knockback", val: 2 }, { id: "tg_dr_recoil" }],
		on_crit: "目标被击倒并陷入<b>伏卧</b>。",
		description: "作为一款以独特清脆“叮”声闻名的古老摇篮步枪的放大改造型，杠杆式杀伤杆步枪被步兵们俗称为“漆枪”。它直接装填 20 厘米钨杆，可靠而精准，但由于抛射钨杆的推力极大，后坐力也相当可观。",
	},
];

// 内建系统（红眼壁垒、巧匠原型无人机 I/II/III）+ GMS LL0 系统 + IPS-N 稔牌照系统
const PROTOTYPE_DRONE_BASE_EFFECT =
	"原型无人机拥有 <b>2 点结构</b>。当原型无人机降至 0 HP 时，它承受 1 点结构伤害并掷 1d6：若掷出 4+，其陷入固定状态直至你的下个回合结束；否则它立即返回你的机甲，需消耗快速动作重新展开。无论结果如何，其 HP 均重置为满值。结构归 0 时该无人机被摧毁；休息期间你可每花费 1 次维修恢复其 1 点结构。仅当你机甲上没有其他合法系统可供摧毁时，原型无人机才能作为系统摧毁的目标。<br>" +
	"安装此系统或执行<b>全面维修</b>时，重新选择以下配置：<ul>" +
	"<li><b>作用范围：</b>力场（影响无人机周围爆发 2 内所有角色）或炮塔（展开时或协定指定射程 10 内单一目标）。</li>" +
	"<li><b>伤害类型：</b>动能、爆炸或能量。</li>" +
	"<li><b>被动效果：</b>瞄准套件（对受影响敌人攻击 +1 准度）；护盾投射器（敌人对受影响友军攻击 +1 难度）；压制火力（仅限炮塔范围；受影响角色回合开始时须过自选属性豁免，否则受 1d3+1 选定类型伤害，成功减半）。</li></ul>";

const systems = [
	// ---- 核心奖励「红眼壁垒」内建系统 ----
	{
		id: "ms_dr_hardlight_parrying_shield",
		name: "Hardlight Parrying Shield",
		zh_name: "硬光招架护盾",
		type: "Shield",
		sp: 0,
		tags: [{ id: "tg_unique" }, { id: "tg_indestructible" }, { id: "tg_limited", val: 3 }],
		effect: "由 HA 核心奖励「红眼壁垒」提供的 0 SP 不可摧毁内建系统。获得<b>硬光招架</b>反应。",
		actions: [
			{
				name: "硬光招架",
				activation: "Reaction",
				frequency: "1/round",
				trigger: "你被一次远程或近战攻击命中。",
				detail: "消耗 1 次充能。将所受伤害降低 <b>1d3+1 点</b>，并对攻击者造成等量的<b>燃烧伤害</b>。此伤害减免在所有其他修正之后结算。",
			},
		],
	},
	// ---- 天赋「巧匠 I/II/III」内建系统：原型无人机 ----
	{
		id: "ms_dr_prototype_drone_1",
		name: "Prototype Drone I",
		zh_name: "原型无人机 I",
		talent_item: true,
		talent_id: "t_dr_artificer",
		talent_rank: 1,
		type: "Drone",
		sp: 0,
		tags: [{ id: "tg_quick_action" }, { id: "tg_drone" }, { id: "tg_unique" }],
		effect: PROTOTYPE_DRONE_BASE_EFFECT,
		deployables: [
			{
				name: "原型无人机",
				type: "Drone",
				activation: "Quick",
				size: 0.5,
				hp: 10,
				armor: 0,
				evasion: 10,
				edef: 10,
				detail: "结构 2；全面维修时可重新配置作用范围（力场/炮塔）、伤害类型（动能/爆炸/能量）与被动效果（瞄准套件/护盾投射器/压制火力）。",
			},
		],
	},
	{
		id: "ms_dr_prototype_drone_2",
		name: "Prototype Drone II",
		zh_name: "原型无人机 II",
		talent_item: true,
		talent_id: "t_dr_artificer",
		talent_rank: 2,
		type: "Drone",
		sp: 0,
		tags: [{ id: "tg_quick_action" }, { id: "tg_drone" }, { id: "tg_unique" }, { id: "tg_limited", val: "1d3+2" }],
		effect: PROTOTYPE_DRONE_BASE_EFFECT,
		actions: [
			{
				name: "响应",
				activation: "Reaction",
				detail: "（受限 1d3+2，每次全面维修重掷；原型无人机展开期间可用）全面维修时选定触发条件（敌对攻击爆发内角色/所选敌人攻击，或爆发内/所选敌人自愿移动）、属性与状况：目标须过所选属性豁免，否则受 <b>1d6</b> 选定类型伤害并承受所选状况（缓慢至下回合末、受损至下回合末或锁定）。",
			},
		],
		deployables: [
			{
				name: "原型无人机",
				type: "Drone",
				activation: "Quick",
				size: 0.5,
				hp: 10,
				armor: 0,
				evasion: 10,
				edef: 10,
				detail: "结构 2；展开期间启用「响应」反应（1d6 伤害，受限 1d3+2）。",
			},
		],
	},
	{
		id: "ms_dr_prototype_drone_3",
		name: "Prototype Drone III",
		zh_name: "原型无人机 III",
		talent_item: true,
		talent_id: "t_dr_artificer",
		talent_rank: 3,
		type: "Drone",
		sp: 0,
		tags: [{ id: "tg_quick_action" }, { id: "tg_drone" }, { id: "tg_unique" }, { id: "tg_limited", val: "1d6+2" }],
		effect: PROTOTYPE_DRONE_BASE_EFFECT,
		actions: [
			{
				name: "响应（额外调校）",
				activation: "Reaction",
				detail: "（受限 1d6+2，每次全面维修重掷；原型无人机展开期间可用）全面维修时选定触发条件、属性与状况：目标须过所选属性豁免，否则受 <b>1d6+2</b> 选定类型伤害并承受所选状况（缓慢至下回合末、受损至下回合末或锁定）。",
			},
		],
		deployables: [
			{
				name: "原型无人机",
				type: "Drone",
				activation: "Quick",
				size: 0.5,
				hp: 10,
				armor: 0,
				evasion: 10,
				edef: 10,
				detail: "结构 2；展开期间启用强化版「响应」反应（1d6+2 伤害，受限 1d6+2）。",
			},
		],
	},
	// ---- GMS LL0 通用系统（1 项） ----
	{
		id: "ms_dr_type_1_repair_shielding",
		name: "Type-1 Repair Shielding",
		zh_name: "一型维修护盾",
		source: "GMS",
		license: "GMS",
		license_level: 0,
		type: "Shield",
		sp: 2,
		tags: [{ id: "tg_quick_action" }, { id: "tg_overshield" }, { id: "tg_shield" }, { id: "tg_limited", val: 3 }, { id: "tg_unique" }],
		effect: "作为一个快速动作消耗 1 次充能，令<b>射程 3</b> 内的一名友方机甲角色获得等同于你 <b>毅力 + 3</b> 的护盾。",
	},
	// ---- IPS-N 稔牌照系统（4 项） ----
	{
		id: "ms_dr_fire_at_will",
		name: "FIRE AT WILL",
		zh_name: "自由开火",
		source: "IPS-N",
		license: "Minoru",
		license_level: 1,
		type: "Tech",
		sp: 2,
		tags: [{ id: "tg_round", val: 1 }, { id: "tg_quick_tech" }, { id: "tg_unique" }],
		effect: "如果你本回合已执行过<b>交火</b>动作，则无法使用此科技选项；使用此科技选项后，你在本回合剩余时间内无法再执行交火。此动作视同执行一次交火动作。选择一名位于感应范围内且处于视线中的友方角色。其可以作为<b>反应</b>，对一名位于感应范围内的敌对角色执行一次<b>交火</b>。",
		description: "“东南方发现三名敌机，热成像侦测到西侧象限有不明目标正在合围！开火！”——干线安保 FF583 中队侦察操作员阿尔方斯",
	},
	{
		id: "ms_dr_advance_retreat_module",
		name: "ADVANCE/RETREAT Module",
		zh_name: "前进/撤退模块",
		source: "IPS-N",
		license: "Minoru",
		license_level: 2,
		type: "System",
		sp: 2,
		tags: [{ id: "tg_heat_self", val: 2 }, { id: "tg_unique" }],
		effect: "你获得<b>战术转移</b>反应。",
		actions: [
			{
				name: "战术转移",
				activation: "Reaction",
				frequency: "1/round",
				trigger: "视线内的一名友方角色进行了一次攻击。",
				detail: "在该动作结算后，其可以执行一次<b>推进</b>，无视交战且不触发反应。",
			},
		],
		description: "“动起来，动起来，都动起来！站在原地不动就等着挨枪子吧！”——干线安保 CL314 中队指挥官贝勒鲁斯",
	},
	{
		id: "ms_dr_amaterasu_comp_con",
		name: "AMATERASU-Class COMP/CON",
		zh_name: "天照级礼宾单元",
		source: "IPS-N",
		license: "Minoru",
		license_level: 3,
		type: "AI",
		sp: 3,
		tags: [{ id: "tg_ai" }, { id: "tg_unique" }],
		effect: "你的机甲获得 <b>AI</b> 标签与<b>旭日</b>完整科技选项。天照并非完整 NHP，因此无法进入层流。",
		actions: [
			{
				name: "旭日",
				activation: "Full Tech",
				detail: "直至本轮结束，每当位于感应范围内且处于视线中的一名友方角色开始其回合时，选择以下一项效果：<ul><li>其可以立即滑移 <b>3 格</b>。</li><li>其可以立即为一把未装填的非超重型武器重新装填。</li><li>其可以立即清除 <b>4 点热度</b>。</li><li>直至其本回合结束，其接下来的 3 次攻击获得<b>穿甲（AP）</b>。</li><li>直至其下个回合开始，其进行攻击时无视来自掩护的难度。</li></ul>",
			},
		],
		description: "天照级礼宾单元由哈里森军械库的科学家借助从“暗星-2”项目窃取的数据、沿用源自“路西法”活动模式的工艺开发而成，它将映射自“路西法”行为的管理策略与“叔叔”无与伦比的效率融为一体。IPS-N 最终就此起诉了哈里森军械库，而军械库智库评估后认为，干脆将“天照”拱手相让反而更为划算。",
	},
	{
		id: "ms_dr_burnout_signal_amplifier",
		name: "Burnout Signal Amplifier",
		zh_name: "燃尽信号放大器",
		source: "IPS-N",
		license: "Minoru",
		license_level: 3,
		type: "System",
		sp: 2,
		tags: [{ id: "tg_protocol" }, { id: "tg_heat_self", val: 2 }, { id: "tg_limited", val: 3 }, { id: "tg_unique" }],
		effect: "直至你下个回合开始，每当你执行一次<b>反应</b>时，位于感应范围内且处于视线中的一名友方角色可以滑移 <b>2 格</b>。",
		description: "每一次信号输出都会顺带向友军发出一道伴随无线电波，标定协同机动路线，让整个中队紧跟战局节奏。",
	},
];

module.exports = { PACK, BOOK_ID, manufacturers, tags, ext_rules, pilot_gear, talents, core_bonuses, frames, weapons, systems };

"use strict";

// 《星海法典 1.5.1》（Stellar Codex 1.5.1 · DataNinja 著）展示库源数据：
// 书籍元信息、自定义标签（宠物）、13 项核心奖励（四大厂商各 2 项 + GMS 奇异核心奖励 5 项）
// 以及 14 项驾驶员装备与星际宠物（8 件驾驶员装备 + 6 种星际宠物）。

const meta = {
	id: "stellar_codex",
	name: "星海法典 1.5.1",
	en: "Stellar Codex 1.5.1",
	version: "1.5.1",
	author: "DataNinja",
	badge: "第三方扩充 · 仅阅览分享",
	accent: "#6ec1e4",
	cover_image: "assets/img/showcase/stellar-codex/nightingale.png",
	subtitle: "四大巨头与 GMS 核心奖励 · 20 台跨星系变体机甲骨架 · 32 项奇异装备 · 14 项驾驶员装备与星际宠物",
	summary:
		"由 DataNinja 创作的第三方扩展内容包《Stellar Codex 1.5.1》完整中文典藏版，汇集奥恩伊斯特设计工场（ADY）、阿斯卡隆生物科技（ABT）、INDEX、棱镜（Prism）、虚空织者（Voidweavers）与四大巨头旗下的 20 台变体骨架、13 项核心奖励、32 项奇异装备与 14 项驾驶员装备/星际宠物。",
	intro_paragraphs: [
		"本册内容基于《Stellar Codex 1.5.1.lcp》与完整中文规则书全量收录，保留全部 20 台变体机甲原画、骨架设定与核心系统风味文本、全套数值与挂载点、13 项核心奖励（含 5 项视作奇异装备的 GMS 核心奖励）、32 项奇异机甲装备以及 14 项驾驶员装备与星际宠物。",
		"本页签内容仅作拓展阅览与团内分享参考，不会混入正式车卡器的骨架、核心奖励、异域奖励或驾驶员装备选单；若 GM 决定在特定战役中开放某项条目，可直接复制对应完整规则条文发给玩家。",
	],
	factions: [
		{ id: "ADY", name: "奥恩伊斯特设计工场", en: "Aun'Ist Design Yard", note: "专为奥恩部队与座天使打造的“色彩系列”与实战化变体（胭红、蔚蓝、苍蓝、玄黑、翠绿、樱红、曜黑、赭黄）。" },
		{ id: "ABT", name: "阿斯卡隆生物科技", en: "Ascalon Biotech", note: "以植生科技与生物回路见长的跨星系军工企业（浆果鹃、樱、植生科技底盘）。" },
		{ id: "INDEX", name: "INDEX", en: "INDEX", note: "痴迷于情报掌控、跨文明技术回收与秘密数据库藏的神秘组织（阿西莫夫、凡尔纳、全向感应套件）。" },
		{ id: "PRISM", name: "棱镜", en: "Prism", note: "专攻硬光投射、数字战场诱饵与实验性虚拟人格的前沿工场（天秤、室女、诱饵投射仪、“小步舞曲”虚拟人格）。" },
		{ id: "VOIDWEAVERS", name: "虚空织者", en: "Voidweavers", note: "自瞬空与虚无纹路中锻造稀世机体的隐秘工匠（白鸽、夜莺、命运之网）。" },
		{ id: "BIG4", name: "四大巨头 / LUX-Exotic", en: "IPS-N / SSC / HORUS / HA", note: "隶属或衍生自四大制造商的奇异变体原型（邦妮、蜂鸟、独角兽、托米丽司）。" },
	],
};

const tags = [
	{
		id: "tg_sc_pet",
		name: "宠物",
		en: "PET",
		description: "宠物没有战斗属性，无法参与机甲战斗。你同一时间至多只能携带一只宠物随行，但可以拥有任意数量的宠物。",
	},
];

const core_bonuses = [
	// ==================== IPS-N（2 项） ====================
	{
		id: "cb_sc_breaching_modifications",
		name: "Breaching Modifications",
		zh_name: "破障结构改装",
		source: "IPS-N",
		pdf_page: 2,
		description: "骨架的上层建筑经过精心构筑，内部留有强化伸缩腔室，令庞大的机身能够错位挪移、钻进看似绝无可能通过的狭窄空间——当然，附带的破门炸药也功不可没。",
		actions: [
			{
				name: "破障炸药",
				activation: "Free",
				frequency: "1/round",
				detail: "对一件相邻的物体或一处相邻地形区块造成 <b>20 点穿甲（AP）爆炸伤害</b>。",
			},
		],
		html:
			"<p>你的骨架经过改装，在穿行门道与走廊等狭窄空间时可视作<b>大小</b>减小 1 级（最低降至<b>大小 ½</b>）。超出该大小的机身部分可与物体及地形重叠，但你不视作占据这些空间，亦不可从这些空间或向这些空间测量射程。你必须在符合自身真实<b>大小</b>的空闲空间内结束回合。</p>" +
			"<p><b>1/轮</b>，作为<b>自由动作</b>，你可以对一件相邻的物体或一处相邻地形区块造成 <b>20 点穿甲（AP）爆炸伤害</b>。</p>",
	},
	{
		id: "cb_sc_cottus_microprinter",
		name: "Cottus Microprinter",
		zh_name: "科托斯微型打印机",
		source: "IPS-N",
		pdf_page: 2,
		description: "与大多数临近失效才启动的应急系统相比，“科托斯”的响应要果决得多：一旦侦测到关键部件（按驾驶员预设的优先级序列）濒临损毁，它便会立刻派出白蚀纳米虫群实施加固抢修。",
		html: "<p><b>1/场景</b>，当你在<b>结构伤害表</b>上掷骰时，忽略此次结果。此效果可在看到最终掷骰结果后再决定触发。</p>",
	},

	// ==================== SSC（2 项） ====================
	{
		id: "cb_sc_adaptive_algorithms",
		name: "Adaptive Algorithms",
		zh_name: "自适应镜像算法",
		source: "SSC",
		pdf_page: 2,
		description: "脱胎自 DHIYED 的镜像代码，能够迅捷适应敌方的机动与攻势。",
		html: "<p>当你被一次<b>近战</b>或<b>远程</b>攻击命中时，在本场景结束前下一次针对你的近战或远程攻击须额外掷 <b>1d6</b>：掷出 <b>5+</b> 时，该攻击失手。此效果不与<b>隐形（Invisible）</b>叠加。</p>",
	},
	{
		id: "cb_sc_hypercooled_thrusters",
		name: "Hypercooled Thrusters",
		zh_name: "超冷推进器",
		source: "SSC",
		pdf_page: 2,
		description: "极其高效的冷却回路，能在高速机动途中顺势排散多余热量。",
		html: "<p><b>1/轮</b>，当你执行<b>推进（Boost）</b>时，你可以清除 <b>2 热度</b>。</p>",
	},

	// ==================== HORUS（2 项） ====================
	{
		id: "cb_sc_lesson_of_the_devouring_void",
		name: "The Lesson of the Devouring Void",
		zh_name: "吞噬虚空之课",
		source: "HORUS",
		pdf_page: 2,
		description: "“面对冷酷无情的宇宙，没有任何教诲是绝对的。你必须学会亲手书写自己的法则。”——佚名",
		actions: [
			{
				name: "吞噬虚空之课",
				activation: "Protocol",
				frequency: "1/scene",
				detail: "陷入<b>无形（Intangible）</b>状态，持续至你的下个回合开始。",
			},
		],
		html: "<p>获得 <b>+2 SP</b>。</p><p><b>1/场景</b>，作为<b>协定（Protocol）</b>，陷入<b>无形（Intangible）</b>状态，持续至你的下个回合开始。</p>",
	},
	{
		id: "cb_sc_lesson_of_the_infinite_gaze",
		name: "The Lesson of the Infinite Gaze",
		zh_name: "无尽凝视之课",
		source: "HORUS",
		pdf_page: 2,
		description: "“在学习之前，你必须先有勇气真正地‘看见’。”——佚名",
		html: "<p>你可以无视<b>感应</b>范围与视线限制，对带有<b>锁定（Lock On）</b>状态的角色发动<b>科技攻击</b>，但必须在本次攻击中消耗该锁定。</p>",
	},

	// ==================== HA（2 项） ====================
	{
		id: "cb_sc_gemini_reactor",
		name: "Gemini Reactor",
		zh_name: "双子反应堆",
		source: "HA",
		pdf_page: 2,
		description: "该骨架未采用单一冷核，而是内置两座成对协同的微型反应堆。这种分布式架构允许其中一座在受损时短暂停机，而不影响整体作战效能。",
		html: "<p><b>1/场景</b>，当你在<b>过热表（Overheating Table）</b>上掷骰时，忽略此次结果。此效果可在看到最终掷骰结果后再决定触发。</p>",
	},
	{
		id: "cb_sc_vampire_capacitors",
		name: "Vampire Capacitors",
		zh_name: "汲热电容器",
		source: "HA",
		pdf_page: 2,
		description: "最初作为星舰应急散热器研制，汲热电容器即便不与目标直接贴靠，也能迅速侦测并中和骤升的热峰。",
		actions: [
			{
				name: "汲热电容器",
				activation: "Reaction",
				frequency: "1/round",
				trigger: "射程 8 内的一名盟友角色承受热度。",
				detail: "代其承受该热度；以此方式承受的热度降低 <b>1</b>（在结算抗性前生效，最低降至 <b>1</b>）。",
			},
		],
		html: "<p><b>1/轮</b>，当<b>射程 8</b> 内的一名盟友角色承受热度时，你可以作为<b>反应</b>代其承受该热度。以此方式承受的热度降低 <b>1</b>（在结算抗性前生效，最低降至 <b>1</b>）。</p>",
	},

	// ==================== GMS 奇异核心奖励（5 项，均视作 1 件奇异装备） ====================
	{
		id: "cb_sc_floratech_chassis",
		name: "Floratech Chassis",
		zh_name: "植生科技底盘",
		source: "GMS",
		origin_faction: "阿斯卡隆生物科技 (ABT)",
		counts_as_exotic: true,
		pdf_page: 3,
		tags: [{ id: "tg_exotic" }],
		description: "阿斯卡隆（Ascalon）的生物机甲素以顽强著称，但再坚韧的草木终有一死。然而枯萎亦孕育新生——前沿植生科技能够在主系统濒死之际，借助储藏的种苗迅速自我更替。",
		html:
			"<p>当你执行<b>稳住阵脚（Stabilize）</b>并回复 HP 时，在回复 HP 之前，先获得等同于你当前 HP 数值的<b>护盾（Overshield）</b>。</p>" +
			"<p><b>1/任务</b>，当你的机甲即将被摧毁（Wrecked）或发生<b>反应堆熔毁（Meltdown）</b>时，改为令其保持 <b>1 结构、1 压力与满额 HP</b>——忽略全部溢出伤害，并中止任何熔毁倒计时。此外，清除所有热度、燃烧、异常状态与敌方效果，并获得对伤害的<b>免疫（Immunity）</b>，持续至你的下个回合开始。</p>" +
			"<p class=\"sc-rule-note\">此核心奖励视作一件奇异装备（Exotic Gear），计入每台机甲至多 2 件奇异装备上限。</p>",
	},
	{
		id: "cb_sc_omnisensor_package",
		name: "Omnisensor Package",
		zh_name: "全向感应套件",
		source: "GMS",
		origin_faction: "INDEX",
		counts_as_exotic: true,
		pdf_page: 3,
		tags: [{ id: "tg_exotic" }],
		description: "INDEX 在一切领域——包括实战——都力求掌控情报优势。其旗下机甲往往装配了自家技师所能研造（或窃取）的最顶尖传感器，所获情报更会瞬时同步至整个中队的每位驾驶员。",
		html:
			"<p>与你相邻的敌对角色无法受益于<b>隐形（Invisible）</b>、<b>躲藏（Hidden）</b>或任何<b>掩护（Cover）</b>。</p>" +
			"<p class=\"sc-rule-note\">此核心奖励视作一件奇异装备（Exotic Gear），计入每台机甲至多 2 件奇异装备上限。</p>",
	},
	{
		id: "cb_sc_decoy_projectors",
		name: "Decoy Projectors",
		zh_name: "诱饵投射仪",
		source: "GMS",
		origin_faction: "棱镜 (Prism)",
		counts_as_exotic: true,
		pdf_page: 3,
		tags: [{ id: "tg_exotic" }],
		description: "棱镜（Prism）开战时，数字战场的交锋丝毫不亚于实体厮杀。战场上转瞬便布满感应幻影，令任何试图锁死目标的企图都沦为徒劳。",
		actions: [
			{
				name: "诱饵瞬移",
				activation: "Protocol",
				frequency: "1/mission",
				detail: "瞬间移动至多 <b>10 格</b>。",
			},
		],
		html:
			"<p>当你执行<b>推进（Boost）</b>时，你在本回合结束前的移动均不触发<b>反应</b>。此外，即使你处于<b>缓慢（Slowed）</b>状态，依然可以执行推进。</p>" +
			"<p><b>1/任务</b>，你可以作为<b>协定（Protocol）</b>瞬间移动至多 <b>10 格</b>。</p>" +
			"<p class=\"sc-rule-note\">此核心奖励视作一件奇异装备（Exotic Gear），计入每台机甲至多 2 件奇异装备上限。</p>",
	},
	{
		id: "cb_sc_web_of_fate",
		name: "Web of Fate",
		zh_name: "命运之网",
		source: "GMS",
		origin_faction: "虚空织者 (Voidweavers)",
		counts_as_exotic: true,
		pdf_page: 3,
		tags: [{ id: "tg_exotic" }],
		description: "编织者（Weavers）坚信世间万物皆以某种方式紧密相连——但直接拨弄这些丝线难如登天。然而当其中一根丝线被剪断时，往往会出现顺势牵动另一根的契机……",
		html:
			"<p><b>1/轮</b>，当视线内一名非<b>低等兵（Grunt）</b>、非<b>无人机（Drone）</b>角色承受<b>结构伤害</b>或被摧毁时，你可以选择视线内的一名角色，将其朝任意方向推动至多 <b>3 格</b>。</p>" +
			"<p class=\"sc-rule-note\">此核心奖励视作一件奇异装备（Exotic Gear），计入每台机甲至多 2 件奇异装备上限。</p>",
	},
	{
		id: "cb_sc_hardlight_shield",
		name: "Hardlight Shield",
		zh_name: "硬光盾壁",
		source: "GMS",
		origin_faction: "奥恩硬光技术 (Aunic)",
		counts_as_exotic: true,
		pdf_page: 3,
		tags: [{ id: "tg_exotic" }],
		description: "尽管哈里逊兵工厂的营销话术天花乱坠，奥恩（Aunic）硬光技术至今仍无出其右者。将非奥恩机甲改装以适配此项技术通常是一场令人抓狂的煎熬，但对任何成功驾驭它的驾驶员而言，这一切都物超所值。",
		html:
			"<p>每个场景开始时，获得 <b>5 护盾（Overshield）</b>。只要你仍保有来自此效果的任意护盾，你便视作处于<b>硬性掩护（Hard Cover）</b>之下。</p>" +
			"<p>当你执行<b>稳住阵脚（Stabilize）</b>时，你可以选择将此护盾刷新回 <b>5</b>，以替代散热或消耗 1 点维修回复 HP。</p>" +
			"<p class=\"sc-rule-note\">此核心奖励视作一件奇异装备（Exotic Gear），计入每台机甲至多 2 件奇异装备上限。</p>",
	},
];

// 14 项驾驶员装备与星际宠物（8 件驾驶员装备 + 6 种星际宠物）
const pilot_gear = [
	// ==================== 驾驶员装备（8 件） ====================
	{
		id: "pg_sc_chronoscope",
		name: "Chronoscope",
		zh_name: "时景镜",
		type: "Gear",
		pdf_page: 49,
		tags: [{ id: "tg_limited", val: 1 }, { id: "tg_gear", name: "装备" }],
		description: "激活后，时景镜允许使用者从过去 24 小时中选取至多连续 10 分钟的时段。使用者及留在时景镜 5 米内的任何人都将看到当前所在位置于该时段内的景象——画面以实时流速播放且无法暂停。时景镜仅重现视觉影像，不还原其他感官，但使用者可手持装置四处走动以变换观察视角。一切电子录影设备皆无法捕捉时景镜的影像，任何记录都只能靠人工完成。",
	},
	{
		id: "pg_sc_grav_handle",
		name: "Grav Handle",
		zh_name: "重力提柄",
		type: "Gear",
		pdf_page: 49,
		tags: [{ id: "tg_gear", name: "装备" }],
		description: "贴附于无主物体表面并启动后，重力提柄会牢牢吸附并抵消其绝大部分重量，令搬运轻而易举。该装置可随时关闭取下——不过安全锁会阻止在物体尚未稳妥着陆时解除吸附。民用型号至多可作用于 40 立方米的物体，单次续航约 15 分钟，随后需重新充电。",
	},
	{
		id: "pg_sc_infinite_toolbox",
		name: "Infinite Toolbox",
		zh_name: "无尽工具箱",
		type: "Gear",
		pdf_page: 49,
		tags: [{ id: "tg_gear", name: "装备" }],
		description: "箱内并非实体工具，而是一池白蚀纳米虫储液。向箱体发送蓝图即可瞬时塑形出几乎任何简易工具或冷兵器，总量不超过箱内纳米虫质量上限（遗憾的是，无法制造电子元件）。使用完毕后可将工具放回箱内回收质量——坊间还流传着灰蚀纳米虫版本的传闻，据称能分解放入箱中的其他杂物以自我增殖。",
	},
	{
		id: "pg_sc_listening_bug",
		name: "Listening Bug",
		zh_name: "窃听虫",
		type: "Gear",
		pdf_page: 49,
		tags: [{ id: "tg_gear", name: "装备" }],
		description: "外形酷似一只约一英寸长的本土节肢昆虫，这只生物录音装置能理解并执行相当复杂的指令，只是缺乏自主变通能力。它可录制长达 2 小时的音频并依指令回放，同时几乎能骗过一切常规反窃听扫描。",
	},
	{
		id: "pg_sc_portable_stasis_chamber",
		name: "Portable Stasis Chamber",
		zh_name: "便携静滞舱",
		type: "Gear",
		pdf_page: 49,
		tags: [{ id: "tg_gear", name: "装备" }],
		description: "标准容量高达 1 立方米（另有背包式与手提箱式等紧凑型号）。舱体密封后，内部一切物品在功能上均陷入时间冻结，可无限期安全储运不稳定物质或活性有机物。作为副产品，即便静滞舱本身遭强力摧毁乃至炸得粉碎，舱内物品往往也能安然无恙。",
	},
	{
		id: "pg_sc_smartfabric_outfit",
		name: "Smartfabric Outfit",
		zh_name: "智织套装",
		type: "Gear",
		pdf_page: 49,
		tags: [{ id: "tg_gear", name: "装备" }],
		description: "这套服装由自适应自修复纤维织就，佩戴者几乎能在瞬息之间切换内置衣橱中的任意款式，以便融入人群、应对气候剧变，或（或许最重要的一点）彰显顶级时尚品位。它甚至能拆分成多件单品，或重新融合成礼服等整件华服。新增款式可通过快速扫描直接录入，也能在互联终端上花费数分钟（对完美主义者而言则可能是数小时）手动精调。",
	},
	{
		id: "pg_sc_sonic_nullifier",
		name: "Sonic Nullifier",
		zh_name: "静默晶石",
		type: "Gear",
		pdf_page: 49,
		tags: [{ id: "tg_limited", val: 1 }, { id: "tg_gear", name: "装备" }],
		description: "捏碎这颗漆黑宝石后，内蕴能量立刻弥散周遭并彻底抵消一切声响。半径 20 米内的区域将被死寂笼罩整整 1 小时——区域内万籁俱寂，身处其中的人也听不见外界传来的丝毫声音。",
	},
	{
		id: "pg_sc_tangle_vines",
		name: "Tangle Vines",
		zh_name: "纠缠藤蔓",
		type: "Gear",
		pdf_page: 49,
		tags: [{ id: "tg_limited", val: 1 }, { id: "tg_gear", name: "装备" }],
		description: "用力掷碎这枚静滞立方体后，内封的基因工程藤蔓便会破壳疯长，无视落点材质。纠缠藤蔓坚韧强悍，在短短 10 分钟的狂长期内便足以封死整条走廊，或将休眠中的机甲与穿梭艇缠得动弹不得。若不动用火焰，徒手清理往往耗时数小时——不过藤蔓会本能避开运转中的反应堆等炽热热源，因此在实战交火中难堪大用。若未被摧毁，藤蔓将在 24 小时后枯萎成灰。",
	},

	// ==================== 星际宠物（6 种） ====================
	{
		id: "pg_sc_pet_biobot",
		name: "Biobot",
		zh_name: "仿生宠偶",
		type: "Gear",
		pet: true,
		pdf_page: 50,
		tags: [{ id: "tg_sc_pet" }],
		description: "在广袤的人类星际散居圈中，无数地方根本无力——或纯粹不方便——再多养一张嘴。商业巨头自然顺势推出了畅销替代品！仿生宠偶在虚空舰船与空间站上最受欢迎，一是因为它们常自带磁吸爪或微推器以适应微重力环境……但更主要的原因，是任何亲眼见过真正活体动物的人都会觉得它们诡异得发毛。",
	},
	{
		id: "pg_sc_pet_firejay",
		name: "Firejay",
		zh_name: "火羽松鸦",
		type: "Gear",
		pet: true,
		pdf_page: 50,
		tags: [{ id: "tg_sc_pet" }],
		description: "得名于其如宝石般璀璨夺目的羽色，而非与火焰有任何渊源。火羽松鸦生性颇为虚荣，用几口美食就能轻松收买。遗憾的是，它们身上天然结晶的珍贵矿石导致野生种群急剧萎缩；但在人工繁育下它们反倒繁荣昌盛，最终沦为典型的身份象征型贵族宠物。",
	},
	{
		id: "pg_sc_pet_flickerfox",
		name: "Flickerfox",
		zh_name: "微光狐",
		type: "Gear",
		pet: true,
		pdf_page: 50,
		tags: [{ id: "tg_sc_pet" }],
		description: "乍看之下它宛若一只周身流光的四足小兽，但微光狐真正的本体其实是一颗能够天然投射硬光躯壳的几何形“头部”。没人彻底搞清它们为何（以及如何）做到这一点，主流假说认为这是一种抵御掠食者的演化防御。它们与人建立羁绊的过程颇为慢热，但一旦认主便会成为生死不渝的忠实伙伴。",
	},
	{
		id: "pg_sc_pet_miniature_sphinx",
		name: "Miniature Sphinx",
		zh_name: "袖珍斯芬克斯",
		type: "Gear",
		pet: true,
		pdf_page: 50,
		tags: [{ id: "tg_sc_pet" }],
		description: "斯芬克斯是一类具备微弱预知能力的生灵，令任何怀揣恶意者极难寻其踪迹。它们在星舰上备受追捧，堪称绝佳吉祥物——总能在危机酿成致命灾祸之前提前预警。船员们唯一要忍受的，就是一只兼具猫咪好奇心与人类对生拇指的小祖宗。",
	},
	{
		id: "pg_sc_pet_skyjelly",
		name: "Skyjelly",
		zh_name: "浮空水母",
		type: "Gear",
		pet: true,
		pdf_page: 50,
		tags: [{ id: "tg_sc_pet" }],
		description: "与海洋近亲颇为相似，浮空水母大多随风漂泊，凭借生物荧光躯体悠然浮游于天际。它们的触须会分泌诱捕飞虫的凝胶，而人们很快发现这种凝胶还能舒缓灼伤、防止创口感染（只要你不介意轻微至中度的酥麻感）。在机修工坊的角落里常能看见一只缓缓漂浮的浮空水母，以备不时之需。",
	},
	{
		id: "pg_sc_pet_voidwyrm",
		name: "Voidwyrm",
		zh_name: "虚空幼龙",
		type: "Gear",
		pet: true,
		pdf_page: 50,
		tags: [{ id: "tg_sc_pet" }],
		description: "栖息于星海深空的奇异生灵，体长小如家猫、大可逾越星舰，最古老的个体甚至疑似具备近光速航行能力。没人清楚它们究竟以何为食（或者是否进食），不过它们通常好奇心远胜攻击性——遗憾的是，成年虚空巨龙在凑近打量飞船时常常拿捏不好分寸。幼龙极易被闪亮物件吸引，爱在船舱或空间站里筑“巢”；虽颇爱捣蛋，却是捕鼠驱虫的一把好手。只是记得别等它长太大才请它搬家……",
	},
];

module.exports = { meta, tags, core_bonuses, pilot_gear };

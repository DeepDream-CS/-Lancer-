"use strict";

// 《星海法典 1.5.1》（Stellar Codex 1.5.1）展示库变体骨架（下半：HORUS 5 台 + HA 5 台）
// 全量保留原画路径、双语名称、工场派系、完整多段背景与核心系统风味、骨架特性与核心无人机。

const frames = [
	// ==================== HORUS（5 台变体骨架） ====================
	{
		id: "sc_mf_unicorn",
		slug: "unicorn",
		name: "Unicorn",
		zh_name: "独角兽",
		source: "HORUS",
		origin_faction_id: "BIG4",
		origin_faction: "HORUS 样式组",
		base_frame_id: "mf_pegasus",
		base_frame_zh: "飞马",
		base_frame_en: "Pegasus",
		license_note: "隶属 飞马（Pegasus）牌照 II · 变体骨架",
		mechtype: ["Artillery"],
		pdf_page: 25,
		image: "assets/img/showcase/stellar-codex/unicorn.png",
		stats: { size: 1, structure: 4, stress: 4, armor: 0, hp: 8, evasion: 8, edef: 10, heatcap: 6, repcap: 3, sensor_range: 10, tech_attack: 1, save: 10, speed: 4, sp: 7 },
		mounts: ["Flex", "Flex", "Flex", "Flex", "Heavy"],
		traits: [
			{
				name: "伏击捕食者",
				en: "Ambush Predator",
				description: "若独角兽在<b>软性掩护</b>区域内或处于<b>躲藏</b>状态时开始其回合，则直到其回合结束前，它的移动与动作不会触发<b>反应</b>。",
			},
			{
				name: "活体武装",
				en: "Living Weaponry",
				description: "独角兽在处于<b>受扰</b>状态时仍可进行远程攻击。",
			},
		],
		core_system: {
			name: "混沌基因组",
			en: "Chaos Genome",
			passive_name: "武库流变",
			passive_en: "Arsenal Flux",
			passive_effect:
				"<p>独角兽在任意时刻只能启用其非内建挂载点中的<b>三个</b>；未启用挂载点上的武器（包括以该挂载点作为支撑的超重型武器）无法用于发动攻击、不提供任何效果、无法装填，也不会受到系统创伤的影响。</p>" +
				"<p>独角兽在场景开始时选择要启用哪些挂载点，并可以以一个<b>协定</b>更改此选择。</p>",
			passive_actions: [
				{
					name: "切换启用挂载点",
					activation: "Protocol",
					detail: "重新选择你非内建挂载点中的 <b>3 个</b>保持启用（其余挂载点武器暂不生效）。",
				},
			],
			active_name: "序列重排",
			active_en: "Resequence",
			activation: "Protocol",
			efficient: true,
			active_effect: "独角兽所有带有<b>智慧</b>标签的武器失去智慧标签；其余所有武器获得<b>智慧</b>标签。此效果持续至独角兽的下一回合开始。",
			description:
				"“一谈到生命，大多数人类脑海里浮现的都是植物或动物——有机的存在。但以此眼光看待宇宙未免太狭隘了，不是吗？尤其是在火卫二事件令我们大开眼界之后。”\n\n" +
				"“生命所需的全部条件，不过是适应环境的能力。那么，为什么一台机甲不能是活的呢？为了更好地猎杀猎物而重新校准武器，探索何种手段行之有效、何种徒劳无功，为了生存不择手段。哪怕它由钢铁铸就，难道听起来还不像一个活生生的生命吗？”",
		},
		description: "独角兽最初被联盟情报局归类为数个彼此独立的样式组（参见档案：纳迦、佩利冬、风精），后来才被确认为单一的样式组，具备从根本上改变自身武器的能力。未经证实的报告称，该样式组或许还能从敌方身上复制武器数据，并将其分发至别处。",
	},
	{
		id: "sc_mf_viridian",
		slug: "viridian",
		name: "Viridian",
		zh_name: "翠绿",
		source: "HORUS",
		origin_faction_id: "ADY",
		origin_faction: "奥恩伊斯特设计工场 (ADY)",
		base_frame_id: "mf_manticore",
		base_frame_zh: "炎魔",
		base_frame_en: "Manticore",
		license_note: "隶属 炎魔（Manticore）牌照 II · 变体骨架",
		mechtype: ["Controller"],
		pdf_page: 27,
		image: "assets/img/showcase/stellar-codex/viridian.png",
		stats: { size: 1, structure: 4, stress: 4, armor: 1, hp: 8, evasion: 8, edef: 8, heatcap: 5, repcap: 3, sensor_range: 5, tech_attack: 2, save: 11, speed: 5, sp: 7 },
		mounts: ["Flex", "Heavy"],
		traits: [
			{
				name: "以太之网",
				en: "Aethereal Web",
				description: "翠绿可以使用<b>入侵</b>来发动<b>守望</b>，此时其视为具有<b>威胁 3</b>。",
			},
			{
				name: "通量屏蔽",
				en: "Flux Shielding",
				description: "在翠绿的回合期间，其对所有伤害拥有<b>抗性</b>。",
			},
			{
				name: "绊线",
				en: "Tripwire",
				description: "当翠绿承受结构伤害时（即使因此被摧毁），你可以对感应范围与视线内的一名角色施加一项<b>入侵</b>选项。",
			},
		],
		core_system: {
			name: "空间折叠",
			en: "Spatial Fold",
			active_name: "瞬步",
			active_en: "Flash Step",
			activation: "Free",
			efficient: true,
			active_effect: "翠绿瞬间移动至多等同于其<b>速度</b>的距离。",
			description:
				"翠绿织就的罗网并非只用于诱捕敌手。技艺娴熟的驾驶员还能借由苍穹丝线将互不相连的空间短暂束合，构筑起一道形似桥梁的通路。\n\n" +
				"这种苍穹编织手法曾被拿来与苍穹回廊相提并论，只不过它并不存在专属的终端节点。由此衍生出一种假说：只要足够多的翠绿协同运作，或许便能跨越星际、连通世界——不过此类理论迄今尚未经过验证。",
		},
		description: "与许多企图以蛮力硬闯敌方系统的同代机甲不同，翠绿采取了更为微妙的策略。当它在战场上穿行时，会在自身周围织就一张苍穹之网，静待敌人踏错一步。",
	},
	{
		id: "sc_mf_cerise",
		slug: "cerise",
		name: "Cerise",
		zh_name: "樱红",
		source: "HORUS",
		origin_faction_id: "ADY",
		origin_faction: "奥恩伊斯特设计工场 (ADY)",
		base_frame_id: "mf_ext_lich",
		base_frame_zh: "巫妖",
		base_frame_en: "Lich",
		license_note: "隶属 巫妖（Lich）牌照 II · 变体骨架",
		mechtype: ["Support"],
		pdf_page: 29,
		image: "assets/img/showcase/stellar-codex/cerise.png",
		stats: { size: 2, structure: 4, stress: 4, armor: 3, hp: 6, evasion: 6, edef: 8, heatcap: 5, repcap: 3, sensor_range: 8, tech_attack: 1, save: 10, speed: 3, sp: 7 },
		mounts: ["Main", "Flex"],
		traits: [
			{
				name: "迅捷",
				en: "Celerity",
				description: "<b>1/场景</b>，樱红可以以一个<b>快速动作</b>，允许感应范围与视线内的一名角色以一个<b>反应</b>执行<b>稳住阵脚</b>。",
				actions: [
					{
						name: "迅捷",
						en: "Celerity",
						activation: "Quick",
						frequency: "1/scene",
						detail: "允许感应范围与视线内的一名角色以一个<b>反应</b>执行<b>稳住阵脚</b>。",
					},
				],
			},
			{
				name: "奇异好运",
				en: "Uncanny Luck",
				description: "当樱红或邻接的盟友角色投掷准度骰时，任何掷出 1 的骰子都会重掷。后续掷出的 1 会继续触发此效果。",
			},
		],
		core_system: {
			name: "侥幸转机",
			en: "Lucky Break",
			active_name: "完美时机",
			active_en: "Perfect Moment",
			activation: "Reaction",
			efficient: true,
			trigger: "感应范围与视线内的一名角色即将为一次攻击掷骰、检定或豁免投掷 d20。",
			active_effect: "樱红可直接将该 d20 的出目设为 <b>1</b> 或 <b>20</b>，以此替代投掷该 d20。准度与难度仍照常投掷。",
			note: "尽管自由动作通常只能在你的回合内执行，但“寰宇兼容”仍可由本能力触发。",
			description: "“当我告诉别人敌人的炮管竟然就那样……卡壳了的时候，根本没人信我。我本该被轰得粉身碎骨，可那恰好给了我足够的空当引爆炸药。真难以想象如果当时没发生那件事，那场仗会变成什么样……”",
		},
		description: "单看纸面数据，樱红并无任何特别出众之处。作为一款旨在支援其他座天使的机型，它是一台称职够用的骨架——既能胜任机械维修，也能以娴熟的水准操控苍穹。然而，没有任何指标能够量化它的驾驶员们究竟有多好运。尽管无从测算，但许多驾驶员都言之凿凿地声称，那些最不可思议的巧合曾在战场上助他们一臂之力。",
	},
	{
		id: "sc_mf_virgo",
		slug: "virgo",
		name: "Virgo",
		zh_name: "室女",
		source: "HORUS",
		origin_faction_id: "PRISM",
		origin_faction: "棱镜 (Prism)",
		base_frame_id: "mf_balor",
		base_frame_zh: "巴罗尔",
		base_frame_en: "Balor",
		license_note: "隶属 巴罗尔（Balor）牌照 II · 变体骨架",
		mechtype: ["Defender"],
		pdf_page: 31,
		image: "assets/img/showcase/stellar-codex/virgo.png",
		stats: { size: 2, structure: 4, stress: 4, armor: 0, hp: 10, evasion: 8, edef: 8, heatcap: 5, repcap: 4, sensor_range: 5, tech_attack: 0, save: 10, speed: 4, sp: 5 },
		mounts: ["Main", "Heavy"],
		traits: [
			{
				name: "幻象发生器",
				en: "Phantasm Generator",
				description: "视线内距离“室女”最近的敌对非无人机角色将“室女”的所有盟友视为处于<b>隐形</b>状态。若有多名符合条件的角色与“室女”距离相等，则此效果对它们全部生效。",
			},
			{
				name: "闪烁形体",
				en: "Flickering Form",
				description: "“室女”对<b>动能伤害</b>具有<b>抗性</b>。",
			},
			{
				name: "投射底盘",
				en: "Projected Chassis",
				description:
					"<p>当“室女”的驾驶员下机或弹射，或者“室女”化为残骸时，“室女”会从战场上移除，直至驾驶员重新登机为止（对于能够维修被毁机甲的效果而言，它视为位于驾驶员所在空间）。当驾驶员重新登机时，将其尽可能贴近驾驶员所在位置放置。</p>" +
					"<p>若“室女”在以此方式从战场上移除时正处于<b>反应堆熔毁</b>状态，则终止熔毁过程，并改为直接化为残骸。</p>",
			},
		],
		core_system: {
			name: "幻象发生器",
			en: "Phantasm Generator",
			active_name: "幻影屏障",
			active_en: "Phantom Barrier",
			activation: "Protocol",
			efficient: true,
			active_effect: "直到使用者的下个回合开始前，敌对角色无法穿过使用者占据的空间或与使用者邻接的空间划定视线，除非目标为使用者本人。（只要不穿过其他任何受影响空间，视线仍可正常划入受影响空间内。）",
			description:
				"许多人质疑“棱镜”的骨架究竟算不算“真实”。毕竟，若非投射而出的硬光，它们又是什么呢？\n\n" +
				"另一方面，位于其核心的防护服若离开了这层投射，便无法调用它们的各项能力。那么，这又是否意味着它们是彻底真实的呢？\n\n" +
				"“室女”对这种非黑即白的二分法嗤之以鼻，并将其玩弄于股掌之间。现实只存在于人们达成共识之处——你只需说服他们相信恰当的事物即可。\n\n" +
				"相信那些幽灵是真实的。相信你的盟友身在别处。相信那堵墙并非墙壁。一切皆有可能。",
		},
		description: "“室女”是伪装成莽汉的诡术师，也是“棱镜”最新推出的产品之一。这款骨架的能力模糊了硬光与代码之间的界限，令观测者难以分辨何为真实、何为虚幻。",
	},
	{
		id: "sc_mf_dove",
		slug: "dove",
		name: "Dove",
		zh_name: "白鸽",
		source: "HORUS",
		origin_faction_id: "VOIDWEAVERS",
		origin_faction: "虚空织者 (Voidweavers)",
		base_frame_id: "mf_hydra",
		base_frame_zh: "多头蛇",
		base_frame_en: "Hydra",
		license_note: "隶属 多头蛇（Hydra）牌照 II · 变体骨架",
		mechtype: ["Striker", "Controller"],
		pdf_page: 33,
		image: "assets/img/showcase/stellar-codex/dove.png",
		stats: { size: 2, structure: 4, stress: 4, armor: 0, hp: 8, evasion: 7, edef: 10, heatcap: 5, repcap: 4, sensor_range: 10, tech_attack: 1, save: 10, speed: 5, sp: 7 },
		mounts: ["Main", "Heavy"],
		traits: [
			{
				name: "指引",
				en: "Guidance",
				description: "“白鸽”可以消耗自己的<b>标准移动</b>，改为令视线内的一架盟友无人机<b>飞行</b>等同于“白鸽”<b>速度</b>值的格数。该无人机必须在地面或其他坚实表面上结束此移动，否则会立即开始坠落。",
			},
			{
				name: "防卫星座",
				en: "Defense Constellation",
				description: "每当“白鸽”部署（或重新部署）一架无人机，或通过<b>指引</b>移动一架无人机时，“白鸽”在面对下一次针对自身发动的攻击时视为处于<b>隐形</b>状态。“白鸽”同一时间至多只能受益于该效果的一个实例。",
			},
		],
		core_system: {
			name: "执事无人机",
			en: "Seneschal Drone",
			passive_name: "执事无人机",
			passive_en: "Seneschal Drone",
			passive_effect:
				"<p>你的机甲内载有一架强大的<b>执事无人机</b>，它共享你的<b>电子防御</b>与<b>回避</b>。你可以消耗一个<b>快速动作</b>，将其部署至<b>感应范围</b>内的任意空间。在其处于部署状态期间，你获得<b>坚守阵地</b>反应。</p>" +
				"<p>你可以消耗一个<b>快速动作</b>回收或重新部署该无人机。当你<b>休息</b>或执行<b>全面维修</b>时，你的无人机回复全部 <b>HP</b>，且若已被摧毁则会自动修复。</p>",
			passive_actions: [
				{
					name: "坚守阵地",
					en: "Stand Your Ground",
					activation: "Reaction",
					frequency: "1/turn",
					trigger: "一名敌对角色在与你的执事无人机邻接的位置开始任意移动。",
					detail: "在对方移动前，使用该无人机对其发动一次<b>近战</b>攻击，此次攻击掷骰获得等同于你<b>毅力</b>值的加值，并造成 <b>4 点动能伤害</b>。",
				},
			],
			deployables: [
				{
					name: "执事无人机",
					en: "Seneschal Drone",
					type: "Drone",
					activation: "Quick",
					recall: "Quick",
					redeploy: "Quick",
					size: 2,
					hp: "8 + 毅力",
					evasion: "共享机身回避",
					edef: "共享机身电子防御",
					detail: "对所有伤害具有<b>抗性</b>。部署期间你获得<b>坚守阵地</b>（1/回合反应）。休息或全面维修时回满 HP 并自动修复。",
				},
			],
			active_name: "封锁",
			active_en: "Lockdown",
			activation: "Quick",
			efficient: false,
			active_effect: "“白鸽”选择一名与自身或其任意已部署的无人机邻接的角色。所选角色陷入<b>固定</b>状态，并对非自愿移动具有<b>免疫</b>，持续至其下个回合结束。",
			description: "你的全能助手。",
		},
		description: "“白鸽”最初是为虚空织者自己所锻造的，旨在协助他们在不令稀少族人涉险的前提下守卫家园。不过最终，它们还是沦为了又一件对外出售的商品……只是或许早已没了初版造物那般完整的威能——或是自主意志。",
	},

	// ==================== HA（5 台变体骨架） ====================
	{
		id: "sc_mf_tomyris",
		slug: "tomyris",
		name: "Tomyris",
		zh_name: "托米丽司",
		source: "HA",
		origin_faction_id: "BIG4",
		origin_faction: "HA 试验型变体",
		base_frame_id: "mf_barbarossa",
		base_frame_zh: "巴尔巴罗萨",
		base_frame_en: "Barbarossa",
		license_note: "隶属 巴尔巴罗萨（Barbarossa）牌照 II · 变体骨架",
		mechtype: ["Artillery"],
		pdf_page: 35,
		image: "assets/img/showcase/stellar-codex/tomyris.png",
		stats: { size: 3, structure: 4, stress: 4, armor: 2, hp: 8, evasion: 6, edef: 8, heatcap: 8, repcap: 4, sensor_range: 10, tech_attack: -2, save: 11, speed: 2, sp: 5 },
		mounts: ["Main", "Main", "Heavy"],
		traits: [
			{
				name: "压力波",
				en: "Pressure Wave",
				description:
					"<p><b>1/轮</b>，当托米丽司即将使用<b>大炮</b>进行远程攻击掷骰时，它可以改为迫使目标进行一次<b>机体豁免</b>（此举仍视为一次攻击）。若目标豁免失败，则视为被本次攻击命中；若目标豁免成功，则视为本次攻击失手。</p>" +
					"<p>本次攻击掷骰原本每承受 1 点难度，该豁免便获得 <b>+1 准度</b>；本次攻击掷骰原本每获得 1 点准度，该豁免便承受 <b>+1 难度</b>。</p>",
			},
			{
				name: "超密度弹药",
				en: "Hyperdense Munitions",
				description: "托米丽司的远程武器获得<b>击退 1</b>。若该武器带有<b>装填</b>标签，则改为获得<b>击退 2</b>。",
			},
			{
				name: "反重力镀层",
				en: "Antigrav Plating",
				description: "托米丽司忽略<b>困难地形</b>与<b>危险地形</b>。",
			},
		],
		core_system: {
			name: "压力波",
			en: "Pressure Wave",
			active_name: "高强度迸发",
			active_en: "High Intensity Burst",
			activation: "Protocol",
			efficient: true,
			active_effect: "直到托米丽司的回合结束前，其远程攻击获得<b>击退 2</b>，且即便失手仍会造成<b>击退 2</b>。",
			description:
				"压力波是一项迄今仍所知甚少的技术，有人认为它借用了苍穹之力——不过谁也无法确证。\n\n" +
				"压力波并不让弹药在物理上穿越中间空间，而是让物质“相信”弹体已经出现在指定位置——从而彻底绕过了实际投送弹药的繁琐过程。",
		},
		description: "与同门的巴尔巴罗萨不同，托米丽司并未搭载重力弹射器，而是配备了“压力波”——一种实验性的弹药投送装置。尽管这使其在交战高吨位目标时略显乏力，但人们仍寄望于该系统最终能够放大规格，适配更大口径的武装。",
	},
	{
		id: "sc_mf_onyx",
		slug: "onyx",
		name: "Onyx",
		zh_name: "曜黑",
		source: "HA",
		origin_faction_id: "ADY",
		origin_faction: "奥恩伊斯特设计工场 (ADY)",
		base_frame_id: "mf_sherman",
		base_frame_zh: "谢尔曼",
		base_frame_en: "Sherman",
		license_note: "隶属 谢尔曼（Sherman）牌照 II · 变体骨架",
		mechtype: ["Striker", "Support"],
		pdf_page: 37,
		image: "assets/img/showcase/stellar-codex/onyx.png",
		stats: { size: 1, structure: 4, stress: 4, armor: 1, hp: 10, evasion: 7, edef: 8, heatcap: 6, repcap: 4, sensor_range: 8, tech_attack: 0, save: 10, speed: 3, sp: 5 },
		mounts: ["Main", "Flex", "Heavy"],
		traits: [
			{
				name: "耗散镀层",
				en: "Dispersion Plating",
				description: "当“曜黑”即将获得热度时，其获得的热度减少 <b>1 点</b>（在计算<b>抗性</b>之前，最低减至 <b>1 点</b>）。",
			},
			{
				name: "祝祷",
				en: "Benediction",
				description: "当“曜黑”执行<b>稳住阵脚</b>并选择清除一名盟友角色的状态时，它可以改为选择<b>感应范围</b>内的一名盟友角色，而非仅限邻接的盟友角色。",
			},
		],
		core_system: {
			name: "合一矩阵",
			en: "Unity Matrix",
			active_name: "交织",
			active_en: "Entwine",
			activation: "Protocol",
			efficient: true,
			active_effect: "选择<b>感应范围</b>内的一名盟友角色。直到“曜黑”的本回合结束前，“曜黑”陷入<b>固定</b>状态，且其发起的任何武器攻击均可如同自身位于所选角色占据的空间一般从该处发出。",
			description:
				"合一矩阵能够将使用者机甲的本质有效投射至另一台机体之上——尽管此过程会消耗极其庞大的能量，大大限制了它的实用性。\n\n" +
				"虽然它并未完全达到预期，但它所生成的投射摹本依然足以让“曜黑”在片刻间将自身可观的火力借予盟友。",
		},
		description:
			"奥恩伊斯特设计工场生产的机甲专为奥恩部队打造，因此各条产品线原本仅以内部生产代号相称。尽管它们从未有过市场营销的必要，座天使驾驶员们还是很快为这些机体起了俗名。学员在受训期间驾驶的训练机被戏称为“空白机”——凡是还得驾驶它的人，甚至尚未赢得属于自己的“纯白”——而以色彩称呼各类骨架的习惯也由此流传开来。\n\n" +
			"“曜黑”是最基础型“空白机”的实战化改良型号，也因此成为战场上的常客——几乎每一位座天使都至少对驾驶它略有心得。",
	},
	{
		id: "sc_mf_ochre",
		slug: "ochre",
		name: "Ochre",
		zh_name: "赭黄",
		source: "HA",
		origin_faction_id: "ADY",
		origin_faction: "奥恩伊斯特设计工场 (ADY)",
		base_frame_id: "mf_iskander",
		base_frame_zh: "伊斯坎达尔",
		base_frame_en: "Iskander",
		license_note: "隶属 伊斯坎达尔（Iskander）牌照 II · 变体骨架",
		mechtype: ["Controller"],
		pdf_page: 39,
		image: "assets/img/showcase/stellar-codex/ochre.png",
		stats: { size: 0.5, structure: 4, stress: 4, armor: 1, hp: 8, evasion: 10, edef: 8, heatcap: 5, repcap: 4, sensor_range: 8, tech_attack: 1, save: 12, speed: 5, sp: 8 },
		mounts: ["Flex", "Heavy"],
		traits: [
			{
				name: "干扰阵列",
				en: "Disruption Array",
				description: "<b>1/轮</b>，当一名角色在由“赭黄”引发的豁免中失败，或“赭黄”对其施加<b>锁定</b>时，该角色直到其下个回合结束前将“赭黄”视为处于<b>隐形</b>状态。",
			},
			{
				name: "虚空特征",
				en: "Void Signature",
				description: "“赭黄”在进行<b>系统</b>检定与豁免时获得 <b>+1 准度</b>。",
			},
			{
				name: "亚空间武库",
				en: "Subspace Armory",
				description: "当你<b>休息</b>时，“赭黄”可为至多两项带有<b>受限</b>标签且当前使用次数低于上限的系统各恢复 <b>1 次</b>使用次数。",
			},
		],
		core_system: {
			name: "干扰阵列",
			en: "Disruption Array",
			active_name: "递归载荷",
			active_en: "Recursive Payload",
			activation: "Quick",
			efficient: true,
			active_effect: "选择视线与<b>感应范围</b>内的一名敌对角色。该目标陷入<b>晕眩</b>状态，持续至其下个回合开始。",
			description: "除了被动的虚空特征之外，“赭黄”还内置了种类繁多的工具，专门用于主动压垮敌对系统。尽管这些效果往往仅持续转瞬之间，却已足以令对方的反制措施出现破绽，或是让“赭黄”从严密的安保防网中悄然滑过。",
		},
		description: "“赭黄”专为隐秘行动而设计，其部分机体结构被半置入苍穹维度，借此在不牺牲武器搭载能力的前提下大幅缩减轮廓信号。它在电子系统面前隐匿行迹的能力，似乎源自“魂灵”的虚空特征——只不过这种效应会对所有观测者生效，而不仅限于火卫二系 NHP。",
	},
	{
		id: "sc_mf_sakura",
		slug: "sakura",
		name: "Sakura",
		zh_name: "樱",
		source: "HA",
		origin_faction_id: "ABT",
		origin_faction: "阿斯卡隆生物科技 (ABT)",
		base_frame_id: "mf_genghis",
		base_frame_zh: "成吉思",
		base_frame_en: "Genghis",
		license_note: "隶属 成吉思（Genghis）牌照 II · 变体骨架",
		mechtype: ["Striker"],
		pdf_page: 41,
		image: "assets/img/showcase/stellar-codex/sakura.png",
		stats: { size: 2, structure: 4, stress: 4, armor: 2, hp: 6, evasion: 6, edef: 8, heatcap: 8, repcap: 4, sensor_range: 5, tech_attack: -2, save: 10, speed: 4, sp: 5 },
		mounts: ["Main", "Main", "Heavy"],
		traits: [
			{
				name: "趋热生长",
				en: "Thermotrophic Growth",
				description: "每当“樱”在处于<b>超温危域</b>时清除热度（包括<b>过热</b>时），它获得等同于你<b>毅力</b>值的<b>护盾</b>。",
			},
			{
				name: "新生之焰",
				en: "Renewing Flames",
				description: "每当“樱”承受<b>压力伤害</b>时，它在进行<b>过热检定</b>之前，清除所有并非由自身系统、天赋等施加的状态。",
			},
			{
				name: "灰烬领主",
				en: "Ashen Lord",
				description: "“樱”在进行<b>过热检定</b>时少掷 <b>1 枚</b>骰子（最少为 <b>1 枚</b>）。",
			},
		],
		core_system: {
			name: "野火之园",
			en: "Wildfire Garden",
			active_name: "潮起潮落",
			active_en: "Ebb and Flow",
			activation: "Free",
			efficient: true,
			active_effect:
				"<p>“樱”获得或清除等同于其<b>超温危域</b>阈值的热度。</p>" +
				"<p>此动作也可以改为在任意角色的回合开始时作为<b>反应</b>触发，且即便你因其他效果受限而无法执行动作或反应，也依然可以执行。</p>",
			description:
				"“樱”始终处于毁灭与重生的永恒轮回之中——株株草木汲取着养分，而那正是焚毁它们的烈焰所散发的热量。\n\n" +
				"偶有片刻，这座园林会设法绽放，馥郁的花香短暂压过弥漫四野的烟尘与灰烬气息。但那终究只是转瞬即逝的一刹。要不了多久，烈火便会再度轰鸣复燃，几乎将整台骨架化作飞灰，随后园林又会重新编织弥合。\n\n" +
				"看着阿斯卡隆的造物，人们很容易以为园林才是这台骨架的真身，而火焰不过是表象。实则恰恰相反：烈焰只是需要一具容器罢了。",
		},
		description: "对植物而言，烈火始终是一种威胁，却未必全是坏事。新生往往在林火过境后的焦土中萌发，而“樱”正是围绕这一法则设计而成。与其说它是一台机甲，不如说它是自然元素的行走化身；“樱”的驾驶员们也常被同僚视作精神略微失常——毕竟，若非迫不得已，究竟是什么样的人会心甘情愿地钻进一场熊熊燃烧的森林大火里呢？",
	},
	{
		id: "sc_mf_nightingale",
		slug: "nightingale",
		name: "Nightingale",
		zh_name: "夜莺",
		source: "HA",
		origin_faction_id: "VOIDWEAVERS",
		origin_faction: "虚空织者 (Voidweavers)",
		base_frame_id: "mf_saladin",
		base_frame_zh: "萨拉丁",
		base_frame_en: "Saladin",
		license_note: "隶属 萨拉丁（Saladin）牌照 II · 变体骨架",
		mechtype: ["Defender"],
		pdf_page: 43,
		image: "assets/img/showcase/stellar-codex/nightingale.png",
		stats: { size: 2, structure: 4, stress: 4, armor: 0, hp: 12, evasion: 6, edef: 8, heatcap: 7, repcap: 4, sensor_range: 10, tech_attack: 0, save: 10, speed: 3, sp: 7 },
		mounts: ["Flex"],
		traits: [
			{
				name: "梦织飘行",
				en: "Dreamwrought Drifting",
				description: "在其回合结束时，“夜莺”可以朝任意方向移动至多 <b>2 格</b>。此移动忽略<b>交战</b>且不会触发<b>反应</b>，且即便处于<b>缓慢</b>、<b>晕眩</b>或<b>固定</b>状态时亦可进行。",
			},
			{
				name: "墓志铭之门",
				en: "Epitaph Gate",
				description: "<b>1/场景</b>，当视线内的一名盟友角色即将承受<b>结构伤害</b>时，改为将其 <b>HP</b> 设为 <b>1</b>，忽略所有剩余伤害，且你可以将其<b>瞬间移动</b>至与你邻接的一处空闲空间。",
			},
			{
				name: "守护者",
				en: "Guardian",
				description: "邻接的盟友角色可以将“夜莺”用作<b>硬性掩护</b>。",
			},
		],
		core_system: {
			name: "瞬空星象仪",
			en: "Blinkspace Orrery",
			active_name: "横渡虚空",
			active_en: "Traverse the Void",
			activation: "Quick",
			efficient: true,
			active_effect: "<b>瞬间移动</b>至多 <b>10 格</b>。你必须在与一名盟友非无人机角色邻接的位置结束此移动。",
			description:
				"“瞬空当然也能有星象仪。你以为那里空无一物吗？那儿有的东西可不止于此。\n\n" +
				"我指的也不是现实空间里的人们在其中修建的那些居所。在这件事上，那些根本无关紧要。不过是以太中的几粒微尘罢了——脆弱，转瞬即逝。\n\n" +
				"不，一无所有和‘虚无’之间是有区别的。后者会织就纹路，而只要懂得门道，你就能从中读出无穷奥秘，甚至能够循着它们安然穿行。\n\n" +
				"尽管试试吧。怀抱信念。星象仪会指引你找到归途。”",
		},
		description: "作为出自虚空织者锻炉的罕见造物之一，每一台“夜莺”都是为其最初的主人量身打造的独一无二之作。然而，织者们的馈赠向来难以安分守己——失去原主的“夜莺”往往会自行流转，终有一天寻到与初任驾驶员怀有相似梦境之人。",
	},
];

module.exports = { frames };

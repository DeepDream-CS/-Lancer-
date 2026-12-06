"use strict";

// 《星海法典 1.5.1》（Stellar Codex 1.5.1）展示库变体骨架（上半：IPS-N 5 台 + SSC 5 台）
// 全量保留原画路径、双语名称、工场派系、完整多段背景与核心系统风味、骨架特性与内建武器。

const frames = [
	// ==================== IPS-N（5 台变体骨架） ====================
	{
		id: "sc_mf_bonny",
		slug: "bonny",
		name: "Bonny",
		zh_name: "邦妮",
		source: "IPS-N",
		origin_faction_id: "BIG4",
		origin_faction: "IPS-N 本部",
		base_frame_id: "mf_ext_kidd",
		base_frame_zh: "基德",
		base_frame_en: "Kidd",
		license_note: "隶属 基德（Kidd）牌照 II · 变体骨架",
		mechtype: ["Support", "Artillery"],
		pdf_page: 5,
		image: "assets/img/showcase/stellar-codex/bonny.png",
		stats: { size: 2, structure: 4, stress: 4, armor: 2, hp: 6, evasion: 6, edef: 12, heatcap: 4, repcap: 5, sensor_range: 8, tech_attack: 1, save: 10, speed: 5, sp: 8 },
		mounts: ["Main", "Flex"],
		traits: [
			{
				name: "瞭望桅",
				en: "Crow's Nest",
				description:
					"<p>与邦妮的无人机和可展开物邻接的角色，视为处于邦妮的感应范围内。</p>" +
					"<p>除部署它们时以外，邦妮的无人机和可展开物始终视为处于其感应范围内。</p>",
			},
			{
				name: "阴谋诡计",
				en: "Skullduggery",
				description: "邦妮以角色为目标的科技动作不需要视线。",
			},
			{
				name: "系统链接",
				en: "System Link",
				description: "部署时，邦妮的可展开物与无人机获得 <b>+5 HP</b>。",
			},
		],
		core_system: {
			name: "远程部署弹射器",
			en: "Remote Deployment Catapult",
			active_name: "非常规弹药",
			active_en: "Unconventional Ammunition",
			activation: "Quick",
			efficient: true,
			integrated_weapons: [
				{
					id: "mw_sc_remote_deployment_catapult",
					name: "Remote Deployment Catapult",
					zh_name: "远程部署弹射器",
					mount: "Superheavy",
					type: "Launcher",
					range: [{ type: "Range", val: 20 }],
					damage: [{ type: "Kinetic", val: "2d6+4" }],
					tags: [{ id: "tg_arcing" }],
					effect: "作为本次动作的一部分，你可以部署一件通常需要快速动作来部署的无人机或可展开物。若以一处自由有效空间为目标，则将其部署于该空间；若以一名角色为目标，则将其部署于与该角色邻接的任意自由有效空间。",
				},
			],
			active_effect: "邦妮向任意方向推动一名邻接的盟友角色至多 <b>20 空间</b>。此移动视为<b>飞行</b>，并忽略途中的一切地形与角色。",
			description:
				"远程部署弹射器最初设计用于将装备投送至棘手位置——例如跨越裂谷或抛上悬崖——但人们很快发现，装填进去的物资充当临时弹药也同样颇为趁手。\n\n" +
				"颇具开拓精神的驾驶员们还热衷于将弹射器当作交通工具使用。尽管 IPS-N 声明如此使用弹射器将令一切相关保修失效，但坊间一直盛传那份配套的瞄准补丁其实是官方亲自维护的。",
		},
		description: "邦妮是 IPS-N 针对低情报环境下工程作业的解决方案——它为旗下的支援基础设施披上重重装甲，使其即便被实打实地抛射至常规地面部队难以企及的位置也能安然无恙。这层装甲还整合了低级感应节点，能够将邦妮的通信网络牢牢锚定在战场的各个关键位置。",
	},
	{
		id: "sc_mf_carmine",
		slug: "carmine",
		name: "Carmine",
		zh_name: "胭红",
		source: "IPS-N",
		origin_faction_id: "ADY",
		origin_faction: "奥恩伊斯特设计工场 (ADY)",
		base_frame_id: "mf_blackbeard",
		base_frame_zh: "黑胡子",
		base_frame_en: "Blackbeard",
		license_note: "隶属 黑胡子（Blackbeard）牌照 II · 变体骨架",
		mechtype: ["Striker"],
		pdf_page: 7,
		image: "assets/img/showcase/stellar-codex/carmine.png",
		stats: { size: 1, structure: 4, stress: 4, armor: 2, hp: 10, evasion: 8, edef: 7, heatcap: 6, repcap: 4, sensor_range: 5, tech_attack: -2, save: 10, speed: 4, sp: 5 },
		mounts: ["Flex", "Main", "Heavy"],
		traits: [
			{
				name: "幻影打击",
				en: "Phantasm Strike",
				description: "<b>1/轮</b>，当胭红使用近战武器发动攻击时，它可以视该武器拥有<b>投掷 5</b> 标签。攻击结束后，该武器自动返回你手中。",
			},
			{
				name: "苍穹穿引",
				en: "Firmament Threading",
				description: "当胭红使用<b>冲撞</b>、<b>擒拿</b>或<b>权宜攻击</b>时，其攻击掷骰针对目标回避与电子防御中较低的一项。",
			},
			{
				name: "弱效计算机",
				en: "Weak Computer",
				description: "胭红在进行系统检定与豁免时承受 <b>+1 难度</b>。",
			},
		],
		core_system: {
			name: "幻影武库",
			en: "Phantasm Armory",
			active_name: "处决",
			active_en: "Execution",
			activation: "Protocol",
			efficient: true,
			active_effect: "对一名正与你处于<b>擒拿</b>中的角色造成 <b>1 点结构伤害</b>。",
			description:
				"胭红骇人的近战能力在幻影的加持下更上一层楼。这些栖居于周遭空间的半实体武器复制体，赋予了驾驶员远超常人预期的攻击距离。\n\n" +
				"平时它们处于游离状态，仅受驾驶员潜意识思绪的牵引；但只要驾驶员将全部心神集中于单一目标，便能将它们协同调度，爆发出毁灭性的威力。",
		},
		description: "胭红旨在赋予前线座天使更强的战场控制力，同时也是磨砺心智、凝聚思绪的绝佳器物。该骨架所生成的幻影并非由传统操纵杆控制，而是由驾驶员的意念所引导；心神散漫之人会发现它们格外飘忽难测、极难驾驭。",
	},
	{
		id: "sc_mf_cerulean",
		slug: "cerulean",
		name: "Cerulean",
		zh_name: "蔚蓝",
		source: "IPS-N",
		origin_faction_id: "ADY",
		origin_faction: "奥恩伊斯特设计工场 (ADY)",
		base_frame_id: "mf_drake",
		base_frame_zh: "德瑞克",
		base_frame_en: "Drake",
		license_note: "隶属 德瑞克（Drake）牌照 II · 变体骨架",
		mechtype: ["Controller", "Defender"],
		pdf_page: 9,
		image: "assets/img/showcase/stellar-codex/cerulean.png",
		stats: { size: 2, structure: 4, stress: 4, armor: 2, hp: 7, evasion: 10, edef: 6, heatcap: 5, repcap: 4, sensor_range: 10, tech_attack: 0, save: 10, speed: 3, sp: 6 },
		mounts: ["Main", "Main", "Heavy"],
		traits: [
			{
				name: "硬光大盾",
				en: "Hardlight Pavise",
				description: "当蔚蓝处于<b>缓慢</b>或<b>固定</b>状态时，其视为拥有<b>软性掩护</b>。蔚蓝可以以一个<b>协定</b>使自身陷入缓慢状态，持续至其下一回合开始。",
				actions: [
					{
						name: "硬光大盾",
						activation: "Protocol",
						detail: "使自身陷入<b>缓慢</b>状态，持续至你的下一回合开始（借此获得软性掩护）。",
					},
				],
			},
			{
				name: "苍穹构筑物",
				en: "Firmament Constructs",
				description: "蔚蓝的可展开物如同盟友角色一般引发<b>交战</b>。",
			},
		],
		core_system: {
			name: "投射壁垒",
			en: "Projected Barriers",
			active_name: "投射壁垒",
			active_en: "Projected Barriers",
			activation: "Quick",
			efficient: true,
			active_effect: "蔚蓝在感应范围与视线内的自由空间中创造两座<b>大小 2</b> 的硬光壁垒可展开物。这些壁垒拥有 <b>10 HP</b>、提供<b>硬性掩护</b>，并持续存在直至被摧毁或场景结束。",
			active_deployables: [
				{
					name: "硬光壁垒",
					en: "Hardlight Barrier",
					type: "Deployable",
					size: 2,
					hp: 10,
					evasion: 5,
					detail: "一次创造两座，提供<b>硬性掩护</b>，并因「苍穹构筑物」如同盟友角色一般引发交战；持续存在直至被摧毁或场景结束。",
				},
			],
			description: "蔚蓝掌控战场的关键在于其内建的防御路障。尽管这些屏障比多数构筑物更为脆弱，但这台机甲依然能在亲身镇守一处要地的同时，将它们精准投射至其他关键位置。",
		},
		description: "蔚蓝骨架拥有无与伦比的控场能力，苍穹之力会在其构筑物周围发生扭曲，以此阻滞敌对势力。坊间常流传着一个笑话，说蔚蓝驾驶员只有两种：一种会把所有敌人引离自己，另一种则会把所有敌人引向自己——而无论哪一种，都会让你头疼欲裂。",
	},
	{
		id: "sc_mf_asimov",
		slug: "asimov",
		name: "Asimov",
		zh_name: "阿西莫夫",
		source: "IPS-N",
		origin_faction_id: "INDEX",
		origin_faction: "INDEX",
		base_frame_id: "mf_vlad",
		base_frame_zh: "弗拉德",
		base_frame_en: "Vlad",
		license_note: "隶属 弗拉德（Vlad）牌照 II · 变体骨架",
		mechtype: ["Defender"],
		pdf_page: 11,
		image: "assets/img/showcase/stellar-codex/asimov.png",
		stats: { size: 1, structure: 4, stress: 4, armor: 0, hp: 10, evasion: 8, edef: 8, heatcap: 7, repcap: 4, sensor_range: 5, tech_attack: -1, save: 11, speed: 4, sp: 5 },
		mounts: ["Main", "Main", "Heavy"],
		traits: [
			{
				name: "奇点力场",
				en: "Singularity Field",
				description: "当一名敌对角色对“阿西莫夫”或一名与其邻接的盟友角色发动<b>近战</b>或<b>远程</b>攻击时，“阿西莫夫”可以先将攻击者直接朝自身方向拉近 <b>2 格</b>。",
			},
			{
				name: "死灵科技神盾",
				en: "Necrotech Aegis",
				description: "<b>1/轮</b>，当“阿西莫夫”被一次攻击命中时，它可以对<b>射程 3</b> 内的一处残骸造成 <b>10 点穿甲（AP）爆炸伤害</b>。若如此做，它在承受该次攻击时视为拥有 <b>4 点装甲</b>。",
			},
			{
				name: "整合节点",
				en: "Synthesis Node",
				description: "“阿西莫夫”在进行<b>系统</b>检定与豁免时获得 <b>+1 准度</b>。",
			},
		],
		core_system: {
			name: "奇点力场",
			en: "Singularity Field",
			active_name: "事件视界",
			active_en: "Event Horizon",
			activation: "Quick",
			efficient: true,
			active_effect: "选择<b>射程 10</b> 且位于视线内的一名敌对角色。该角色会被直接朝使用者方向拉近，直至与使用者邻接或被障碍物阻挡为止。在此效果结算期间，使用者视为<b>大小 3</b>。",
			description:
				"尽管“阿西莫夫”的机体设计旨在容纳五花八门的科技，但它最核心的构筑支点，仍是收容于其核心之中的那颗奇点。\n\n" +
				"那正是 INDEX 理念浓缩至一点的写照：凡是误入其轨道者，休想从它的掌握中脱逃。",
		},
		description: "“阿西莫夫”由窃自十余个不同文明的技术拼合锻造而成，最初旨在充当 INDEX 秘密数据库藏的守卫者。随着时间推移，它展现出了足以胜任外勤行动的泛用性——每当隐秘手段失效时，便由它出面以强硬武力解决事端。",
	},
	{
		id: "sc_mf_libra",
		slug: "libra",
		name: "Libra",
		zh_name: "天秤",
		source: "IPS-N",
		origin_faction_id: "PRISM",
		origin_faction: "棱镜 (Prism)",
		base_frame_id: "mf_tortuga",
		base_frame_zh: "托尔图加",
		base_frame_en: "Tortuga",
		license_note: "隶属 托尔图加（Tortuga）牌照 II · 变体骨架",
		mechtype: ["Striker", "Defender"],
		pdf_page: 13,
		image: "assets/img/showcase/stellar-codex/libra.png",
		stats: { size: 0.5, structure: 4, stress: 4, armor: 2, hp: 8, evasion: 8, edef: 10, heatcap: 6, repcap: 4, sensor_range: 10, tech_attack: 0, save: 10, speed: 5, sp: 6 },
		mounts: ["Main", "Heavy"],
		traits: [
			{
				name: "陀螺推进器",
				en: "Gyrothrusters",
				description: "“天秤”在移动或执行<b>推进</b>时可以<b>飞行</b>，但必须在以此方式进行的任意移动结束时着陆，否则将会坠落。",
			},
			{
				name: "坚毅神盾",
				en: "Stalwart Aegis",
				description: "在判定<b>交战</b>以及执行<b>冲撞</b>时，“天秤”视为<b>大小 2</b>。",
			},
		],
		core_system: {
			name: "触觉接口套件",
			en: "Haptic Interface Suite",
			active_name: "完美同步",
			active_en: "Perfect Sync",
			activation: "Protocol",
			efficient: true,
			active_effect: "直到“天秤”的下个回合开始前，“天秤”视为处于<b>软性掩护</b>之中，来自<b>陀螺推进器</b>的<b>飞行</b>变为<b>悬浮</b>，且“天秤”无需在移动结束时着陆。若此效果结束时“天秤”仍身处空中，它将坠落但不会承受任何伤害。",
			description:
				"“在封闭底盘到触觉系统接入的那几秒是最难熬的。你满脑子只剩下一个念头——自己被困在了一口钢铁棺材里。”\n\n" +
				"“可紧接着，这一切便烟消云散了。没有骨架，只有你与外面的世界。你看不见也摸不着它，但它就在那里，托举着你，让你比任何人都更强壮、更迅捷。就像魔法一样。”\n\n" +
				"“……当然，你也得牢记，自己现在可是货真价实有一整吨重。”",
		},
		description: "“天秤”是“棱镜”最早推出的骨架，摒弃了在公司后续设计中占据主导地位的大规模硬光投射结构。尽管它对外宣称是一款快速响应安保平台，却意外在民间圈层中收获了大批拥趸，常被用于机甲定点跳伞运动。热衷此道的爱好者们纷纷改装自己的“天秤”骨架，以求从愈发惊险的高度安全着陆——同时还附带一个额外目标：别在落地时把周围环境夷为平地。",
	},

	// ==================== SSC（5 台变体骨架） ====================
	{
		id: "sc_mf_hummingbird",
		slug: "hummingbird",
		name: "Hummingbird",
		zh_name: "蜂鸟",
		source: "SSC",
		origin_faction_id: "BIG4",
		origin_faction: "LUX-Exotic / SSC",
		base_frame_id: "mf_metalmark",
		base_frame_zh: "蚬蝶",
		base_frame_en: "Metalmark",
		license_note: "隶属 蚬蝶（Metalmark）牌照 II · 变体骨架",
		mechtype: ["Controller"],
		pdf_page: 15,
		image: "assets/img/showcase/stellar-codex/hummingbird.png",
		stats: { size: 0.5, structure: 4, stress: 4, armor: 3, hp: 6, evasion: 6, edef: 10, heatcap: 5, repcap: 4, sensor_range: 10, tech_attack: 0, save: 10, speed: 6, sp: 7 },
		mounts: ["Main/Aux", "Main/Aux"],
		traits: [
			{
				name: "微光涂层",
				en: "Shimmercoat",
				description: "以蜂鸟为目标的科技攻击不能忽略<b>掩护</b>。",
			},
			{
				name: "水银装甲",
				en: "Quicksilver Armor",
				description: "若蜂鸟即将因自身系统、特征等以外的任意来源而陷入<b>固定</b>状态，则改为陷入同等持续时间的<b>缓慢</b>状态。",
			},
			{
				name: "DHIYED 折射",
				en: "DHIYED Refraction",
				description: "蜂鸟通常针对<b>回避</b>的攻击改为针对<b>电子防御</b>；蜂鸟通常针对<b>电子防御</b>的攻击改为针对<b>回避</b>。",
			},
		],
		core_system: {
			name: "畸变套件",
			en: "Distortion Suite",
			active_name: "黑障脉冲",
			active_en: "BLACKOUT Pulse",
			activation: "Quick",
			efficient: true,
			active_effect: "蜂鸟选择感应范围与视线内的一名角色。直到该目标的下一回合结束前，其仅对邻接空间拥有视线。",
			description:
				"“DHIYED 教给我们最伟大的一课，就是没有任何法则不可打破。我们所见不过是浅滩，也就是我们称之为物理学的东西……但在那之外，还有广袤得多的天地。你只需要放开自己的心智。”\n\n" +
				"“最终你会明白，感知与现实之间并无界限。只要你的信念足够坚定，你就能改变世界。”",
		},
		description:
			"蜂鸟是 LUX-Exotic 对蚬蝶骨架的深度重制，是一款紧凑型奇异科技平台。该骨架拆除了原本最沉重的武装，以腾出空间容纳源自 DHIYED 的瞄准与干扰系统，由此造就了一台交战模式难以预测的机甲底盘。\n\n" +
			"最受欢迎的蜂鸟型号以一层“水银”磁流体涂层取代了母型原有的防御性改装——这套装甲系统能够在承受冲击时迅速硬化为固态外壳，而在机甲转移位置时化作液态流动。",
	},
	{
		id: "sc_mf_azure",
		slug: "azure",
		name: "Azure",
		zh_name: "苍蓝",
		source: "SSC",
		origin_faction_id: "ADY",
		origin_faction: "奥恩伊斯特设计工场 (ADY)",
		base_frame_id: "mf_ext_emperor",
		base_frame_zh: "帝王蝶",
		base_frame_en: "Emperor",
		license_note: "隶属 帝王蝶（Emperor）牌照 II · 变体骨架",
		mechtype: ["Support"],
		pdf_page: 17,
		image: "assets/img/showcase/stellar-codex/azure.png",
		stats: { size: 2, structure: 4, stress: 4, armor: 1, hp: 8, evasion: 10, edef: 8, heatcap: 6, repcap: 3, sensor_range: 8, tech_attack: 1, save: 11, speed: 5, sp: 7 },
		mounts: ["Main", "Flex"],
		traits: [
			{
				name: "辉光",
				en: "Splendor",
				description:
					"<p>苍蓝可将其任意及全部移动视为<b>飞行</b>。</p>" +
					"<p>在苍蓝射程 3 内开始其回合的盟友角色，直到其回合结束前均可受益于此特征，但必须在其移动结束时落于坚实地面上。</p>",
			},
			{
				name: "感知帷幕",
				en: "Perception Veil",
				description: "<b>1/轮</b>，当你以科技动作或“天使救援”指定一名盟友角色为目标时，你可以以辉光笼罩该角色。在其下一回合结束前，针对该角色的首次攻击掷骰将其视为<b>隐形</b>。",
			},
		],
		core_system: {
			name: "辉光系链",
			en: "Radiant Tether",
			active_name: "天使救援",
			active_en: "Angelic Rescue",
			activation: "Quick",
			efficient: true,
			active_effect: "苍蓝选择<b>射程 20</b> 内的一名盟友角色（即使位于视线之外）。该角色可以清除一项并非由其自身天赋、系统等造成的状况，并瞬间移动至与苍蓝邻接的任意自由空间。若苍蓝正处于飞行中，则改为将其瞬间移动至地面上最近的自由空间。",
			description:
				"苍蓝如同一座锚点，在苍穹之中为盟友提供可供攀附的连接。\n\n" +
				"一旦所庇护的同伴身陷险境，苍蓝便能将他们短暂拽入苍穹，令其瞬间现身于自己身侧。",
		},
		description: "苍蓝是一台深度汲取苍穹之力的机甲，其程度甚至远超绝大多数座天使。它宛如威仪本身的化身，主宰着周遭的一切空间。就连重力与光线都会随其心意短暂扭曲——令身旁之人挣脱大地的桎梏，或将他们的身形掩于视线之外。",
	},
	{
		id: "sc_mf_sable",
		slug: "sable",
		name: "Sable",
		zh_name: "玄黑",
		source: "SSC",
		origin_faction_id: "ADY",
		origin_faction: "奥恩伊斯特设计工场 (ADY)",
		base_frame_id: "mf_ext_white_witch",
		base_frame_zh: "白巫蛾",
		base_frame_en: "White Witch",
		license_note: "隶属 白巫蛾（White Witch）牌照 II · 变体骨架",
		mechtype: ["Defender"],
		pdf_page: 19,
		image: "assets/img/showcase/stellar-codex/sable.png",
		stats: { size: 2, structure: 4, stress: 4, armor: 3, hp: 7, evasion: 9, edef: 8, heatcap: 6, repcap: 4, sensor_range: 5, tech_attack: 0, save: 10, speed: 5, sp: 5 },
		mounts: ["Flex", "Heavy"],
		traits: [
			{
				name: "棱镜壁垒",
				en: "Prism Barrier",
				description:
					"<p>射程 1 内的盟友角色在每次承受伤害时，均可用玄黑的装甲替代其自身的装甲。若玄黑处于<b>固定</b>状态，此范围扩大至<b>射程 3</b>。</p>" +
					"<p>玄黑可以以一个<b>协定</b>使自身陷入固定状态，持续至其下一回合开始。</p>",
				actions: [
					{
						name: "棱镜壁垒",
						activation: "Protocol",
						detail: "使自身陷入<b>固定</b>状态，持续至你的下一回合开始（将棱镜壁垒范围扩大至射程 3）。",
					},
				],
			},
			{
				name: "折射",
				en: "Refraction",
				description: "玄黑免疫<b>锁定</b>。",
			},
		],
		core_system: {
			name: "棱镜壁垒",
			en: "Prism Barrier",
			active_name: "钻石锚定",
			active_en: "Diamond Anchor",
			activation: "Quick",
			efficient: true,
			active_effect: "直到玄黑的下一回合开始前，其拥有<b>装甲 6</b>，但陷入<b>固定</b>状态。",
			description:
				"棱镜壁垒的运作原理实际上与标准奥恩硬光截然相反。硬光是将光线凝聚为实体物质，而棱镜壁垒则是将袭来物质所携带的能量削减并转化为无害的光芒。\n\n" +
				"受限于供能需求，这项技术此前仅见于星舰或固定式发射器；玄黑则是该平台首次成功搭载于单人机甲底盘之上。",
		},
		description: "玄黑骨架乍看之下脆弱得颇具欺骗性，既没有主力机甲常见的装甲镀层，也没有硬光力场防护。取而代之的是它搭载的“棱镜壁垒”——一套能同时庇护自身与附近盟友的防御系统，其中包括常与座天使协同作战的步兵部队。",
	},
	{
		id: "sc_mf_arbutus",
		slug: "arbutus",
		name: "Arbutus",
		zh_name: "浆果鹃",
		source: "SSC",
		origin_faction_id: "ABT",
		origin_faction: "阿斯卡隆生物科技 (ABT)",
		base_frame_id: "mf_deaths_head",
		base_frame_zh: "鬼面蛾",
		base_frame_en: "Death's Head",
		license_note: "隶属 鬼面蛾（Death's Head）牌照 II · 变体骨架",
		mechtype: ["Artillery"],
		pdf_page: 21,
		image: "assets/img/showcase/stellar-codex/arbutus.png",
		stats: { size: 1, structure: 4, stress: 4, armor: 0, hp: 12, evasion: 8, edef: 12, heatcap: 4, repcap: 2, sensor_range: 20, tech_attack: 0, save: 10, speed: 5, sp: 6 },
		mounts: ["Main", "Heavy"],
		traits: [
			{
				name: "精密瞄准",
				en: "Precision Targeting",
				description: "当“浆果鹃”为<b>远程攻击掷骰</b>计算最终的<b>准度</b>与<b>难度</b>时，每 <b>1 点准度</b>至多可以抵消 <b>2 点难度</b>。",
			},
			{
				name: "植生科技反应炉",
				en: "Floratech Reactor",
				description: "<b>1/轮</b>，当“浆果鹃”承受来自<b>超限</b>以外来源的热度时，它可以改为承受等量的<b>能量伤害</b>。该伤害绕过<b>护盾</b>，且无法以任何方式减免。",
			},
			{
				name: "再生长",
				en: "Regrowth",
				description: "当你<b>休息</b>时，“浆果鹃”无需消耗维修即可自动回复至满 <b>HP</b>。",
			},
		],
		core_system: {
			name: "猎手生物回路",
			en: "Hunter Biocircuit",
			active_name: "掠食本能",
			active_en: "Predator Instinct",
			activation: "Protocol",
			efficient: true,
			active_effect: "直到本回合结束前，使用者的攻击获得<b>导引</b>标签，且忽略<b>隐形</b>状态。",
			description:
				"阿斯卡隆向来对动物基生物科技心存戒备。此类技术虽然无疑更为高效、响应速度更快，却也被认为更具自主性、更容易出现故障。\n\n" +
				"尽管存有这些顾虑，“浆果鹃”仍内置了一套辅助性的动生科技瞄准模块，用以强化其原有的植物基瞄准系统——只是该模块每次只能短暂启动。\n\n" +
				"倘若“猎手（HUNTER）”回路能够证明自身价值，阿斯卡隆便期望将这一理念拓展至更高效的生物武器领域，甚至由此打造出完全属于自己的机甲底盘。",
		},
		description: "尽管阿斯卡隆生物科技对培育军用装备早已驾轻就熟，但“机甲”这一概念却是由来自星海的访客所引入的。“浆果鹃”正是阿斯卡隆复现这一概念的旗舰之作——它将公司原有的一款炮兵平台加以改造，以期效仿机甲底盘的机动性能。",
	},
	{
		id: "sc_mf_verne",
		slug: "verne",
		name: "Verne",
		zh_name: "凡尔纳",
		source: "SSC",
		origin_faction_id: "INDEX",
		origin_faction: "INDEX",
		base_frame_id: "mf_mourning_cloak",
		base_frame_zh: "黄蛱蝶",
		base_frame_en: "Mourning Cloak",
		license_note: "隶属 黄蛱蝶（Mourning Cloak）牌照 II · 变体骨架",
		mechtype: ["Striker"],
		pdf_page: 23,
		image: "assets/img/showcase/stellar-codex/verne.png",
		stats: { size: 2, structure: 4, stress: 4, armor: 1, hp: 10, evasion: 10, edef: 7, heatcap: 4, repcap: 3, sensor_range: 10, tech_attack: 1, save: 10, speed: 5, sp: 6 },
		mounts: ["Flex", "Main/Aux"],
		traits: [
			{
				name: "失谐之舞",
				en: "Dance of Discord",
				description: "<b>1/轮</b>，当“凡尔纳”以一次攻击命中<b>射程 5</b> 内的一名角色时，它可以标记该目标。若被标记的角色在自身下个回合结束前未能移动至少 <b>2 格</b>，则其承受 <b>3 点穿甲（AP）动能伤害</b>，随后该标记被移除。否则，该标记持续至场景结束，或直至“凡尔纳”标记了新的目标为止。",
			},
			{
				name: "碎裂力场",
				en: "Shatterfield",
				description: "<b>1/场景</b>，“凡尔纳”可以作为<b>自由动作</b>执行<b>脱离接触</b>。",
				actions: [
					{
						name: "碎裂力场",
						activation: "Free",
						frequency: "1/scene",
						detail: "执行<b>脱离接触</b>。",
					},
				],
			},
			{
				name: "脆弱",
				en: "Fragile",
				description: "“凡尔纳”在所有<b>机体</b>检定与豁免上承受 <b>+1 难度</b>。",
			},
		],
		core_system: {
			name: "欺妄之镜",
			en: "Mirror of Deceit",
			active_name: "扭曲倒影",
			active_en: "Warped Reflection",
			activation: "Quick",
			efficient: true,
			active_effect: "“凡尔纳”选择<b>射程 10</b> 且位于视线内的一名角色。该角色陷入<b>受损</b>与<b>离散</b>状态，持续至“凡尔纳”的下个回合开始。",
			description:
				"“有一天，恶魔锻造了一面镜子。它腐化了映照在其中的一切，令它们从内部枯萎凋零。”\n\n" +
				"“只不过，我撒了谎。那并不是恶魔所为。是别的存在造出了这样一面镜子，而它毁灭了他们的世界。我们在灰烬之中找到了它。它曾被深深锁起，如同一剂暗藏的剧毒。”\n\n" +
				"“它太强大了，实在过于强大。毕竟，我们之所以会发现它，正是因为它蚀穿了自己的囚笼——只为等待像我们这样的人到来，好重新开始。于是，我们这些幸存下来的人，在自身的一切彻底沦丧之前打碎了它。又或许，是它自己碎裂的。我已经分不清了。”\n\n" +
				"“然而，那些碎片各自仍蕴藏着力量。我们用它们铸造了武器，大大小小的武器。我不知道我们是怎么做到的，也不知道为何要这么做。我想，是那面镜子教我们这么做的。”\n\n" +
				"“别听它说话。求你了。”",
		},
		description: "“凡尔纳”由 INDEX 的一支回收小队在一颗死寂星球上发掘而来，原本计划仅供内部独占使用。尽管如此，它的打印代码仍不知何故流入了广域万物网，纵然 INDEX 屡次尝试封锁压制，这些代码依旧会周期性地重新浮现。",
	},
];

module.exports = { frames };

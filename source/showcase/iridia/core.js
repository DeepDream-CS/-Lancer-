"use strict";

// 《伊瑞迪亚实地指南 1.7.1》（Field Guide to Iridia 1.7.1 · DataNinja 著）展示库源数据：
// 书籍元信息、新制造商「伊瑞迪亚魔工坊（IRIDIA）」、自定义标签（宠物）、
// 9 项核心奖励（GMS 3 项 + 伊瑞迪亚 6 项）、13 项驾驶员武器/装备与星际宠物，以及 1 项休整动作（参与圣礼）。

const meta = {
	id: "iridia",
	name: "伊瑞迪亚实地指南 1.7.1",
	en: "Field Guide to Iridia 1.7.1",
	version: "1.7.1",
	author: "DataNinja",
	badge: "第三方扩充 · 仅阅览分享",
	accent: "#d234eb",
	cover_image: "assets/img/showcase/iridia/astraea.png",
	subtitle: "全新制造商伊瑞迪亚魔工坊 · 30 台机甲骨架与完整 I–III 级牌照 · 9 项核心奖励 · 4 项天赋 · 18 项奇异装备 · 13 项装备与宠物",
	summary:
		"由 DataNinja 创作的大型第三方扩展《Field Guide to Iridia 1.7.1》完整中文典藏版：收录全新制造商「伊瑞迪亚魔工坊（Iridia Demonworks）」与四大巨头合计 30 台机甲骨架（19 套全新 I–III 级完整牌照 + 11 台变体骨架，含全部 30 张官方原画）、9 项核心奖励、4 项天赋（含符文施法者内建符文集）、18 项奇异装备、13 项驾驶员武器/装备/宠物与 1 项休整动作「参与圣礼」。",
	intro_paragraphs: [
	"伊瑞迪亚（Iridia）曾是一颗和平安宁的星球，在他们神祇的注视下静静繁衍……但这一切并未长久。恶魔从群星之间降临，企图推翻女神，宣称她是暴君，并要扶立名为“联盟（Union）”的政权取而代之。",
	"为了保护她的子民，女神窃取了入侵者的技术，并以自己的魔法对其迭代重塑。然而归根结底，这依然远远不够——哪怕献祭伊瑞迪亚的纯真，也未能拯救他们。",
	"尽管真相远比这更加错综复杂，但这正是绝大多数伊瑞迪亚人所持的看法。失去女神后陷入迷惘的他们，只得心怀芥蒂地接受联盟踏足家园，同时摸索属于自己的前路。",
	"然而，和平的到来并不意味着信任。魔工坊（Demonworks）应运而生，旨在确保伊瑞迪亚永远具备自卫之力。女神留下的设计依然能够运转，她还留下了诸多尚未彻底完善、散落各处的蓝图。魔工坊的工程师或许并未完全参透其中的神圣奥秘，但直到今日，他们仍在延续她的遗志。伊瑞迪亚及其子民由此得以庇护。",
	"但受护佑的早已不止伊瑞迪亚。魔工坊的机甲骨架正缓缓流向群星深处，主要落入其他渴望保卫家园之人手中。伊瑞迪亚或许已被战火刻下永恒伤痕，但他们必将竭尽全力，绝不让同样的悲剧降临到他人身上。"
],
	manufacturers: [
		{
			id: "IRIDIA",
			name: "伊瑞迪亚魔工坊",
			en: "Iridia Demonworks",
			color: "#d234eb",
			quote: "“为了目的，不择手段。”（The ends justify the means.）",
			description: "伊瑞迪亚（Iridia）曾是一颗和平安宁的星球，在他们神祇的注视下静静繁衍……但这一切并未长久。恶魔从群星之间降临，企图推翻女神，宣称她是暴君，并要扶立名为“联盟（Union）”的政权取而代之。\n\n为了保护她的子民，女神窃取了入侵者的技术，并以自己的魔法对其迭代重塑。然而归根结底，这依然远远不够——哪怕献祭伊瑞迪亚的纯真，也未能拯救他们。\n\n尽管真相远比这更加错综复杂，但这正是绝大多数伊瑞迪亚人所持的看法。失去女神后陷入迷惘的他们，只得心怀芥蒂地接受联盟踏足家园，同时摸索属于自己的前路。\n\n然而，和平的到来并不意味着信任。魔工坊（Demonworks）应运而生，旨在确保伊瑞迪亚永远具备自卫之力。女神留下的设计依然能够运转，她还留下了诸多尚未彻底完善、散落各处的蓝图。魔工坊的工程师或许并未完全参透其中的神圣奥秘，但直到今日，他们仍在延续她的遗志。伊瑞迪亚及其子民由此得以庇护。\n\n但受护佑的早已不止伊瑞迪亚。魔工坊的机甲骨架正缓缓流向群星深处，主要落入其他渴望保卫家园之人手中。伊瑞迪亚或许已被战火刻下永恒伤痕，但他们必将竭尽全力，绝不让同样的悲剧降临到他人身上。",
		},
	],
	factions: [
		{ id: "IRIDIA", name: "伊瑞迪亚魔工坊", en: "Iridia Demonworks", note: "15 套全新本土牌照骨架与 7 台变体骨架（共 22 台），传承女神赫斯提亚遗留蓝图与元宝库科技。" },
		{ id: "BIG4", name: "四大巨头联动机型", en: "IPS-N / SSC / HORUS / HA", note: "白银、奋进（兰开斯特变体）、露娜、玫瑰枫蛾（珠弄蝶变体）、法涅、晶灵（狗头人变体）、卡斯蒂利亚、贞德（拿破仑变体），共 8 台。" },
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
	{
		"id": "cbb_iridia_gms_himalaya_reinforcement",
		"name": "Himalaya Reinforcement",
		"zh_name": "喜马拉雅结构强化",
		"source": "GMS",
		"pdf_page": 2,
		"description": "专为高强度恶劣战区作业骨架设计的非标强化套件。",
		"html": "<p>当你承受<b>结构伤害（Structure Damage）</b>时，你忽略在将 <b>HP</b> 重置后原本还会继续结算的所有溢出伤害，并将本回合内来自敌对角色的后续一切伤害降至 <b>0</b>。直接造成 <b>1 点结构伤害</b>的效果在结算结构损失后会将你的 <b>HP</b> 恢复至满值。</p><p>若你的骨架被摧毁，修复它仅需消耗 <b>2 点维修（Repairs）</b>，且即使反应堆已发生熔毁依然可以修复。</p>"
	},
	{
		"id": "cbb_iridia_gms_remixed_frequencies",
		"name": "Remixed Frequencies",
		"zh_name": "混频信号调制",
		"source": "GMS",
		"pdf_page": 2,
		"description": "借由合法性存疑的线路拼接，你得以大幅提升军团空间发射器的输出功率。",
		"html": "<p>你忽略由<b>生物（Biological）</b>标签赋予的对<b>科技动作（Tech Actions）</b>的免疫。</p><p><b>1/轮</b>，当你以一次<b>科技攻击</b>指定一名角色为目标时，目标陷入<b>受损（Impaired）</b>或<b>缓慢（Slowed）</b>，持续至其下个回合结束。</p>"
	},
	{
		"id": "cbb_iridia_gms_tactical_insertion",
		"name": "Tactical Insertion",
		"zh_name": "战术空降切入",
		"source": "GMS",
		"pdf_page": 2,
		"description": "无论你加装了喷射助推器、隐匿系统还是升级测绘模块，你总能轻松抵达最需要你的位置。",
		"html": "<p>每场战斗开始时，你获得<b>隐形（Invisible）</b>，持续至你的首个回合结束。</p><p><b>1/任务</b>，你可以选择以<b>战术切入（Tactical Insertion）</b>替代常规部署。若如此做，你可以部署至距离任意 NPC 至少 <b>5 格</b>、且距离任意任务目标至少 <b>10 格</b>的任意空间。</p>"
	},
	{
		"id": "cbb_iridia_gift_of_healing",
		"name": "Gift of Healing",
		"zh_name": "治愈恩赐",
		"source": "IRIDIA",
		"pdf_page": 3,
		"description": "为解决不同机甲间零件互不兼容而生的权宜之计——简易现场打印机让战地即时抢修成为可能。",
		"html": "<p>当你执行<b>稳住阵脚（Stabilize）</b>时，你可以选择额外消耗 <b>1 点维修（Repair）</b>，令你<b>射程 3</b>内的一名角色回复全部 <b>HP</b>。此效果额外附加于你选择的其他稳住阵脚选项之上。</p><p>此外，获得 <b>+2 维修上限（Repair Cap）</b>。</p>"
	},
	{
		"id": "cbb_iridia_holy_warden",
		"name": "Holy Warden",
		"zh_name": "神圣护卫",
		"source": "IRIDIA",
		"pdf_page": 3,
		"description": "最初专为教会打造以更周全地护卫要人，如今护卫模板已成为魔工坊最受欢迎的升级套装之一。",
		"html": "<p>将你的机甲<b>大小（Size）</b>提升 1 级（例如从 1/2 升至 1、1 升至 2 或 2 升至 3），最高升至 <b>大小 3</b>。</p><p>当你执行<b>标准移动（Standard Move）</b>时，一名与你相邻且<b>大小</b>小于或等于你的盟友角色可以随你同步镜像移动，只要全程不脱离与你的相邻状态。该盟友的移动忽略交战且不触发反应，但仍受障碍物阻挡。</p>"
	},
	{
		"id": "cbb_iridia_sacred_armaments",
		"name": "Sacred Armaments",
		"zh_name": "圣洁武装",
		"source": "IRIDIA",
		"pdf_page": 3,
		"description": "传说受女神祝圣的武器绝不会伤害无辜之人。部分伊瑞迪亚人已摸索出如何赋予凡铁一丝那种神力。",
		"html": "<p>获得 <b>+2 SP</b>。</p><p><b>1/场景</b>，当你即将对一名盟友角色掷攻击骰或迫使其进行豁免时，所有盟友角色均免疫该触发动作的效果。</p>"
	},
	{
		"id": "cbb_iridia_shimmering_barrier",
		"name": "Shimmering Barrier",
		"zh_name": "微光屏障",
		"source": "IRIDIA",
		"pdf_page": 3,
		"description": "怀抱虔诚信念之人总能深掘潜能，在生死关头榨出最后一分底蕴屹立不倒。",
		"html": "<p>你可以选择执行<b>超限（Overcharge）</b>来作为<b>自由动作</b>获得 <b>毅力 + 4 护盾（Overshield）</b>，以替代通常的“作为自由动作执行一次快速动作”。若如此做，你还可以选择任意数量与你相邻的角色，将其直接击退远离你 <b>2 格</b>，且直到本回合结束前你不会触发反应。</p>"
	},
	{
		"id": "cbb_iridia_subspace_tear",
		"name": "Subspace Tear",
		"zh_name": "亚空间裂隙",
		"source": "IRIDIA",
		"pdf_page": 3,
		"description": "内置亚空间发生器让机甲仅凭物理接触——无论是直接碰撞还是经由剑刃传导——便能瞬间置换惊人质量。",
		"html": "<p><b>1/轮</b>，当你使用近战攻击命中一名敌对角色时，你可以将其朝任意方向<b>瞬间移动（Teleport）</b>至多 <b>3 格</b>。</p>"
	},
	{
		"id": "cbb_iridia_unity_of_purpose",
		"name": "Unity of Purpose",
		"zh_name": "同心同德",
		"source": "IRIDIA",
		"pdf_page": 3,
		"description": "嵌入辅助伙伴系统的精密协定让驾驶员得以更高效地驰援战友——但此类通道也极易遭到滥用，因此需要深厚的互信方能启用。",
		"html": "<p><b>1/轮</b>，当你对一名盟友执行<b>强化（Bolster）</b>时，你可以清除其身上的一项并非由自身造成的<b>受损（Impaired）</b>、<b>固定（Immobilized）</b>、<b>缓慢（Slowed）</b>或<b>锁定（Lock On）</b>异常，并可额外将其朝任意方向推动至多 <b>2 格</b>。</p><p><b>1/场景</b>，你可以作为<b>自由动作</b>对一名盟友执行<b>强化</b>。</p>"
	}
];

const pilot_gear = [
	{
		"id": "pg_moff_fluxdagger",
		"name": "Fluxdagger",
		"zh_name": "流变匕首",
		"type": "Weapon",
		"pdf_page": 95,
		"range": [
			{
				"type": "Threat",
				"val": 1
			}
		],
		"damage": [
			{
				"type": "Energy",
				"val": 2
			}
		],
		"tags": [
			{
				"id": "tg_ap"
			},
			{
				"id": "tg_loading"
			}
		],
		"description": "采用与“赫墨拉”现实切割刃相同的材质打造，流变匕首并非严格意义上的实在之物。与其说它斩开物质，不如说物质主动为它让路……只是每次挥斩后刃身必然因承受不住反作用力而崩成漫天碎片。好在只需片刻凝神，便可逆转匕首自身的局部时间，令碎刃完好如初。"
	},
	{
		"id": "pg_moff_luminary_bracer",
		"name": "Luminary Bracer",
		"zh_name": "光辉护腕",
		"type": "Gear",
		"pdf_page": 95,
		"tags": [],
		"description": "这枚金色护腕可在约十分钟内与一件单手可轻松握持的小型物件（如手枪或门禁卡）完成同调。只要该物件位于佩戴者 30 米内，只需轻轻一抬手，物件便会在一道光芒中瞬间现身掌心。"
	},
	{
		"id": "pg_moff_lunar_ichor",
		"name": "Lunar Ichor",
		"zh_name": "月露琼浆",
		"type": "Gear",
		"pdf_page": 95,
		"tags": [],
		"description": "产自侍酒师家族（House Sommelier）水晶葡萄园的奇特银色美酒，是伊瑞迪亚诸多庆典——尤其是纪念亲友羁绊场合——不可或缺的佳酿。尽管口感温和，但共饮同一瓶酒的人会在一段时间内产生微弱的心灵共鸣，能隐约感知彼此的情绪。不过宿醉可是相当难受的。"
	},
	{
		"id": "pg_moff_silver_veil",
		"name": "Silver Veil",
		"zh_name": "银纱斗篷",
		"type": "Gear",
		"pdf_page": 95,
		"tags": [],
		"description": "源自银之女士门徒的法衣，这件流光银辉的斗篷在月光等间接光照下几可令穿戴者遁出一切生物与仪器观测；在强光下则变得耀眼夺目，令包括电子眼在内的所有观察者瞬间致盲；而在伸手不见五指的漆黑中，只要足够专注，穿戴者仿佛能穿过极度狭窄的缝隙——甚至从门缝间悄然溜过。"
	},
	{
		"id": "pg_moff_soulgem",
		"name": "Soulgem",
		"zh_name": "魂晶",
		"type": "Gear",
		"pdf_page": 95,
		"tags": [],
		"effect": "<p>靠近 <b>NHP</b> 或<b>超因果（paracausal）</b>活动时，魂晶会发出光芒。活动越剧烈，光芒越明亮，触发发光的距离也越远。</p>",
		"description": "一枚近乎毫无重量的半透明七彩宝石，透过它望去，世界显得黯淡虚幻。传说此晶为赫斯提亚所赐，自她苏醒以来便在伊瑞迪亚各地陆续现世。唯一可以确定的是，只要靠近她、她的天使或她的神迹，宝石便会自行发光。"
	},
	{
		"id": "pg_moff_vial_of_memories",
		"name": "Vial of Memories",
		"zh_name": "记忆小瓶",
		"type": "Gear",
		"pdf_page": 95,
		"tags": [
			{
				"id": "tg_limited",
				"val": 2
			}
		],
		"effect": "<p>在战斗外消耗 1 次使用次数以施展以下效果：</p><ul><li><b>忆视（Mnemosight）</b>：凝神注视眼前一件无生命物体，获取关于其近期过往的模糊印象（例如密码键盘上隐约的按键线索，或武器上一任持握者的朦胧样貌）。虽然无法提供确凿情报，却足以为你指明追查的起点。</li></ul>",
		"description": "一只盛着梦境之湖湖水的迷你密封瓶，从特定角度端详似乎闪烁着微弱内光——也许吧。许多人深信它蕴含一丝湖水神力，能为配得上的祈求者送去轻柔指引，随后暂时归于黯淡。"
	},
	{
		"id": "pg_moff_whisperstone",
		"name": "Whisperstone",
		"zh_name": "低语石",
		"type": "Gear",
		"pdf_page": 95,
		"tags": [],
		"description": "取自寂静山脉的拳头大小石块，唯一异状不过是表面微微荡漾的条纹。但运输时必须封装在金属容器内：一旦暴露在外，它会向外投射一个半径约 15 米的电磁畸变泡——唯有最强信号能够进出，未加屏蔽的机械更会运转失常。强烈建议驾驶员千万别在机甲舱内动用它。"
	},
	{
		"id": "pg_moff_dwarf_ephemeric",
		"name": "Dwarf Ephemeric",
		"zh_name": "侏儒幻蜥",
		"type": "Gear",
		"pdf_page": 96,
		"pet": true,
		"tags": [
			{
				"id": "tg_sc_pet"
			}
		],
		"description": "好奇又精力充沛的幻蜥（Ephemera）中体型最小的亚种，常在字面和比喻意义上活在更修长庞大的表亲阴影下。虽然永远长不到可供骑乘的体型，却极其聪慧，可训练用于追踪、衔取小物或前出侦察。\n\n养幻蜥的主人总得时刻留神周围动静，因为这种蜥蜴的虹彩鳞片只要不从正前方直视就会折射光线近乎隐身——而幻蜥自己对此心知肚明，驯熟的个体最爱突然从暗处蹦出来吓主人一跳讨要抚摸。"
	},
	{
		"id": "pg_moff_melp",
		"name": "Melp",
		"zh_name": "梅尔普狐",
		"type": "Gear",
		"pdf_page": 96,
		"pet": true,
		"tags": [
			{
				"id": "tg_sc_pet"
			}
		],
		"description": "毛茸茸的小巧狐形生物，毛色斑斓，似乎并不完全属于自然造物。它们习惯在脱离视线时——有时甚至就在你眨眼的一瞬——悄悄瞬移换位，总能钻进绝不该出现的地方。\n\n野生梅尔普狐性情跳脱爱恶作剧，喜欢戏弄靠近的人；可一旦它选定认准了某位主人，便会展现出惊人的忠诚。尽管坊间传闻它们会说人话，实际上只是鹦鹉学舌复读听来的词句——每只梅尔普狐都有几句挂在嘴边的口头禅，以及更多专用来惹毛饲主的俏皮话。"
	},
	{
		"id": "pg_moff_prismarach",
		"name": "Prismarach",
		"zh_name": "棱晶蛛",
		"type": "Gear",
		"pdf_page": 96,
		"pet": true,
		"tags": [
			{
				"id": "tg_sc_pet"
			}
		],
		"description": "主要栖息于寂静山脉深处的水晶蜘蛛，世人难得一见。它们借由复杂的体内发光语言交流，情绪最激动时宛如体内绽放绚丽极光。\n\n尽管生性腼腆孤僻，但只要用轻柔闪烁的光源——在它们眼中那相当于彬彬有礼的问候——便能诱使它们从藏身处探出头来。"
	},
	{
		"id": "pg_moff_psylex",
		"name": "Psylex",
		"zh_name": "灵蝶蛾",
		"type": "Gear",
		"pdf_page": 96,
		"pet": true,
		"tags": [
			{
				"id": "tg_sc_pet"
			}
		],
		"description": "外表不过是只家猫大小飞蛾的生物，却格外亲近人类。它们似乎具备微弱共情能力，总爱聚拢在遭遇困境之人身边设法逗人开心——有时甚至会衔来食物或花朵作为小礼物。\n\n驯养的灵蝶蛾是绝佳的危险预警器：只要空气中刚泛起敌意情绪，它们往往瞬间四散奔逃——精神支持当然给足，但安全距离绝不能少。"
	},
	{
		"id": "pg_moff_terala",
		"name": "Terala",
		"zh_name": "双头羽蛇",
		"type": "Gear",
		"pdf_page": 96,
		"pet": true,
		"tags": [
			{
				"id": "tg_sc_pet"
			}
		],
		"description": "常挂在枝头沐浴阳光的双头覆羽长蛇。传言它们的羽毛能行光合作用——事实上连饲养它们作宠物的人也从未见过这两张嘴吃过东西。\n\n双头羽蛇对亲近之人护短得近乎偏执：一旦饲主受威胁，平日温顺的它们会毫不犹豫爆发出反常攻击性，释放生物电器官产生的猛烈电击。"
	},
	{
		"id": "pg_moff_vorax",
		"name": "Vorax",
		"zh_name": "沃拉克斯蜂",
		"type": "Gear",
		"pdf_page": 96,
		"pet": true,
		"tags": [
			{
				"id": "tg_sc_pet"
			}
		],
		"description": "拳头大小、披覆乌黑亮泽甲壳的大蜂，野生族群沿伊瑞迪亚温带迁徙，一路为花木授粉。\n\n伊瑞迪亚人早已发现它们嗜甜如命，尽管尾针硕大却并不好斗——因此常见一小群沃拉克斯蜂簇拥在投喂甜浆果的人身旁飞舞，甚至被当成协助花园授粉的宠物饲养。万一真受到威胁（尽管极少发生），它们能向威胁者注射颇具效力的天然镇静剂，掩护蜂群或主人脱身。"
	}
];

const downtime_actions = [
	{
		"id": "act_moff_partake_in_liturgy",
		"name": "PARTAKE IN LITURGY",
		"zh_name": "参与圣礼",
		"activation": "Downtime",
		"pdf_page": 94,
		"html": "<p>当你执行<b>参与圣礼（Partake in Liturgy）</b>时，你与同道信徒共行仪典、向圣职者倾诉，或只是静坐冥思以期与神明通灵。无论采用何种形式，你都在寻求指引，以攻克一道单凭一己之力难以逾越或作答的难题。</p><p>陈述一道你尚无清晰答案的难题，然后掷骰：</p><ul><li><b>20+</b>：你获得了针对该难题的启示——或许来自一场梦境、一次巧合的偶遇、一位伸出援手的贵人或其他征兆；GM 为你指明达成所愿的路径，且你自选一项有助益的<b>储备（Reserve）</b>。</li><li><b>10–19</b>：你获得与 20+ 相同的启示，但须从以下两项中择一承担后果：<ul><li><b>答案源于私欲</b>：你所寻之道带有一丝亵渎或不敬，很可能会令同道信徒心生不满。在你作出弥补之前，你下一次在此动作掷出 10–19 时改为按 <b>9 或更低</b>结算。</li><li><b>答案并非你所欲</b>：尽管你自以为需要某物，真相却恰恰相反。改为由 GM 指定给予你一项储备，并揭示为何你真正需要的是它，而非你原先所求之物。</li></ul></li><li><b>9 或更低</b>：显而易见，神意玄奥难测，抑或神明正感不悦。为换取答案，你必须献上一份牺牲——无论是实体财物、自身珍视的某项特质、一段关系、深藏的情感，还是其他对你至关重要的事物。若你愿意献祭，则将本次结果改为按 <b>10–19</b> 结算。</li></ul>"
	}
];

module.exports = { meta, tags, core_bonuses, pilot_gear, downtime_actions };

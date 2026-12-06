"use strict";

// 《第六之声》（The Sixth Voice 中文版）第二/三部分：8 部核心变体骨架 + GMS 二型（埃弗勒斯变体）与 2 件核心内建武器。

const frames = [
	{
		"id": "mf_sv_grutte_pier",
		"name": "Grutte Pier",
		"zh_name": "格鲁特·皮尔",
		"source": "IPS-N",
		"mechtype": [
			"Defender",
			"Striker"
		],
		"pdf_page": 29,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 2,
			"hp": 8,
			"evasion": 8,
			"edef": 6,
			"heatcap": 4,
			"repcap": 6,
			"sensor_range": 5,
			"tech_attack": -1,
			"save": 10,
			"speed": 3,
			"sp": 5
		},
		"mounts": [
			"Main",
			"Heavy"
		],
		"traits": [
			{
				"name": "重铠披甲",
				"description": "格鲁特·皮尔对源自射程 10 以外的攻击所造成的所有伤害与热度具有抗性。"
			},
			{
				"name": "壁垒",
				"description": "每轮开始时，直至格鲁特·皮尔执行其回合为止，射程 3 内的所有友方角色均享有软性掩护。"
			}
		],
		"core_system": {
			"name": "必然核心",
			"description": "必然核心是整台格鲁特·皮尔运作的根基。启动后，它会在短时间内记录所有正在发生的刺激与态势，随后为其接下来的行动量身定制出最契合当下局势的应对方案。",
			"active_name": "万事贵在耐心",
			"activation": "Protocol",
			"active_effect": "在你的回合开始时，【黑团】额外获得 3 点充能，且你不再于回合结束时失去充能。每轮 1 次，当视线内的一名敌方角色掷出攻击掷骰后，你可以消耗任意数量的充能，使该次掷骰结果降低等量数值。",
			"passive_name": "黑团",
			"passive_effect": "在你的回合开始时，该系统获得等同于本轮中已发生的敌方激活（回合）次数的充能，至多 5 点。每轮当你发动首次攻击时，你可以消耗任意数量的充能。每消耗 1 点充能，从以下选项中选择一项：<br>• 该攻击获得 +1 稳定。<br>• 该攻击获得 +1 射程。<br>• 该攻击获得 +1 击退。<br>• 该攻击的攻击掷骰获得 +1。<br>• 命中时，你的护盾提高 +1。<br>• 命中时，清除 +1 热度。<br>同一选项至多可选择两次，且你在回合结束时会失去所有充能。"
		},
		"description": "<p>初看之下，格鲁特·皮尔像是IPS-N开的一个反讽玩笑。将一台小型机甲以史上驰骋海洋的最庞大海盗之一命名，在不了解其真意的人眼里简直荒诞可笑。不错，格鲁特·皮尔体格并不高大，但它带来的战果却极为宏大。它设计的每一分精髓都被浓缩、淬炼为独特的核心：</p><p>耐心。</p><p>枪林弹雨倾泻之前的那些须臾之秒，每一刻都被拉长至极限的潜能，宛如封存于铅与黄铜之中的可能性种子。战斗间隙里那些静谧的瞬间，暴力的韵律与起伏不断逼近那个不可避免的终局。就在此时此地，战争将一寸一寸、一里一里地赢下。完美急不得，格鲁特·皮尔同样急不得。</p>",
		"variant_of": "mf_drake",
		"license_level": 2,
		"license_id": "mf_drake"
	},
	{
		"id": "mf_sv_gloire",
		"name": "Gloire",
		"zh_name": "光荣号",
		"source": "IPS-N",
		"mechtype": [
			"Striker",
			"Defender"
		],
		"pdf_page": 31,
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 2,
			"hp": 8,
			"evasion": 6,
			"edef": 8,
			"heatcap": 6,
			"repcap": 6,
			"sensor_range": 8,
			"tech_attack": 0,
			"save": 11,
			"speed": 3,
			"sp": 6
		},
		"mounts": [
			"Main",
			"Main",
			"Heavy"
		],
		"traits": [
			{
				"name": "守护者",
				"description": "邻接的友方角色可将光荣号用作硬性掩护。"
			},
			{
				"name": "液压惩戒者",
				"description": "每轮 1 次，当光荣号使一名敌方角色陷入伏卧时，该角色陷入受损状态，直至其解除伏卧。"
			},
			{
				"name": "延伸控场",
				"description": "光荣号可以对射程 3 且视线内的目标执行冲撞。此外，它使用 CQB 武器时获得 +2 射程。",
				"bonuses": [
					{
						"id": "range",
						"val": 2,
						"weapon_types": [
							"CQB"
						],
						"range_types": [
							"Range"
						]
					}
				]
			}
		],
		"core_system": {
			"name": "反制协定增幅",
			"description": "反制协定让光荣号得以拓展其作战定位，提供了一种高效拉近距离、并将任何敌方目标始终控制在臂展范围内的手段。",
			"active_name": "RPA 强行拉回",
			"activation": "Protocol",
			"active_effect": "在本场景的剩余时间内，你的非超重型武器可以视同具有线形 5 攻击范围进行开火，且被命中的目标会立即沿最直接的路线被拉向你。若此移动会使某角色撞上另一台机甲或障碍物，其必须通过一次机体豁免，否则陷入伏卧。",
			"passive_name": "迅捷突进",
			"passive_effect": "- **【迅捷突进（RAPID RUSHDOWN）】**（快速动作，每轮 1 次） 你承受 2 点热度，并可以沿任意方向直线移动 5 格。此移动无视交战且不触发反应。随后，你可以作为一个自由动作执行冲撞。直至你的下个回合开始前，你获得 +1 装甲。"
		},
		"description": "<p>光荣号是IPS-N针对经典的托尔图加推出的替代型号。在保留原版令人瞩目的耐久性与厚重体量的同时，光荣号汲取了部分来自广播的新技术。该机型的主要特征是高功率液压臂以及与之联动的突进压制系统，借此拉近距离并将目标牢牢封锁。虽然它或许无法像“郑”那样将机甲一拳击飞得那么远，但其区域控制能力在不牺牲托尔图加可靠性的前提下，赋予了它无与伦比的实用性。它擅长迅速锁定威胁、长驱直入将其撞倒并踩成铁饼。其增幅系统将它化作一团狂暴而坚实的钢铁巨块——愿老天保佑任何企图逃跑的家伙吧。</p>",
		"variant_of": "mf_tortuga",
		"license_level": 2,
		"license_id": "mf_tortuga"
	},
	{
		"id": "mf_sv_maidens_blush",
		"name": "Maiden's Blush",
		"zh_name": "少女绯红",
		"source": "SSC",
		"mechtype": [
			"Striker"
		],
		"pdf_page": 33,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 8,
			"evasion": 10,
			"edef": 8,
			"heatcap": 5,
			"repcap": 3,
			"sensor_range": 10,
			"tech_attack": 0,
			"save": 12,
			"speed": 4,
			"sp": 6
		},
		"mounts": [
			"Aux/Aux",
			"Main/Aux"
		],
		"traits": [
			{
				"name": "撕裂",
				"description": "每轮 1 次，每当少女绯红使用近战武器造成会心一击时，目标必须进行一次机体豁免。若豁免失败，目标陷入受损与缓慢状态，直至其下个回合结束。"
			},
			{
				"name": "不确定性力场",
				"description": "每轮 1 次，当少女绯红即将瞬间移动时，它可以改为进入隐形状态，直至其下个回合开始。如果它受到任何伤害，则立即失去隐形。"
			},
			{
				"name": "隐袭",
				"description": "若少女绯红在回合开始时处于隐形状态，它可以重掷本回合进行的首次近战攻击掷骰，但必须保留第二次的结果。"
			}
		],
		"core_system": {
			"name": "C/A J 重构模块",
			"description": "",
			"active_name": "雾雷之步",
			"activation": "Quick",
			"active_effect": "投掷 2d6。你瞬间移动至等同于掷骰结果的射程内的一个空闲格子，无需视线。与你瞬间移动落点邻接的角色必须进行一次系统豁免，否则在本场景的剩余时间内视你为隐形。若你掷出两个 1，则由 GM 选择一个空格供你瞬间移动。此瞬间移动无法被阻止。此能力具有高效特征，在使用过此能力的场景结束时会返还 1 点核心能力。",
			"efficient": true,
			"passive_name": "金属弃绝",
			"passive_effect": "- **【金属弃绝（ABJURATION OF METAL）】**（反应，每轮 1 次） **触发**：你感应范围内的一名敌方角色对你发动的攻击未命中。 投掷 1d6：你可以朝向该攻击者的方向瞬间移动至多等同于掷骰结果的格数。若此次瞬间移动使攻击者进入你某件武器的威胁范围内，你可以立即使用该武器对其执行交火。"
		},
		"description": "<p>黄蛱蝶曾是一场设计的凯旋，是将诸多构想折叠、雕琢而成的完美整体杰作。然而在斯密—岛野财团，即便是完美也可以百尺竿头更进一步。每一个部件都可以被拆解改进，每一处活动机构都可以自成一段传奇。而当你将这些部件重新拼合在一起时，便可能得到比以往更加奇异、也更加瑰丽的造物——又或者，你会得到“少女绯红”：一台拼凑而成、过度设计、满是超因果理念的怪异缝合体。这当然不是说它效能不佳，甚至算不上糟糕的机体，只是它违背了SSC一贯的设计哲学。它之所以获得牌照量产，正是为了拓展SSC所能实现的边界。它并未沿袭前代在穹苍操控领域打下的根基，反而摒弃了数年的研究成果，转而依托奇异的未知技术——这一切只为证明，哪怕最离经叛道的构想也能化为现实。它宛如一声警醒：世上并没有“更完美”这回事，一切不过是同一理念的不同切面；而终有一日，SSC将窥见那完整全貌的真正模样。</p>",
		"variant_of": "mf_mourning_cloak",
		"license_level": 2,
		"license_id": "mf_mourning_cloak"
	},
	{
		"id": "mf_sv_black_mountain",
		"name": "Black Mountain",
		"zh_name": "黑山",
		"source": "SSC",
		"mechtype": [
			"Support",
			"Controller"
		],
		"pdf_page": 35,
		"stats": {
			"size": 0.5,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 6,
			"evasion": 8,
			"edef": 8,
			"heatcap": 6,
			"repcap": 3,
			"sensor_range": 10,
			"tech_attack": -2,
			"save": 10,
			"speed": 4,
			"sp": 6
		},
		"mounts": [
			"Flex"
		],
		"traits": [
			{
				"name": "万物终焉",
				"description": "每轮 2 次，作为一次反应，每当一名拥有你所赋予护盾的友方角色，对你感应范围且视线内的一名敌方角色成功命中攻击掷骰时，你可以承受 1 点热度，使其造成 +3 额外伤害。"
			},
			{
				"name": "恐惧先驱",
				"description": "每轮 1 次，每当黑山或位于你感应范围且视线内的一名友方角色造成会心一击时，目标陷入锁定。此外，当此锁定被消耗时，黑山获得 1d6 护盾。"
			},
			{
				"name": "脆弱",
				"description": "黑山在进行机体检定与豁免时承受 +1 难度。",
				"bonuses": [
					{
						"id": "hull",
						"accuracy": -1
					}
				]
			}
		],
		"core_system": {
			"name": "黑石之钟",
			"description": "",
			"active_name": "伐倒强敌",
			"activation": "Protocol",
			"active_effect": "选择你感应范围且视线内的一名敌方角色，其在本场景的剩余时间内陷入“厄运（DOOMED）”状态。友方对处于厄运状态的角色发动的攻击获得 +1 准度，且每当友方角色对其造成伤害时，该友方角色的护盾提高 1 点。此能力具有高效特征，在使用过此能力的场景结束时会返还 1 点核心能力。",
			"efficient": true,
			"passive_name": "荣耀使者",
			"passive_effect": "获得【赞颂】反应。<br>- **【赞颂（EXALT）】**（反应，每轮 3 次） **触发**：你感应范围且视线内的一名友方角色摧毁了一名敌方机甲角色，或对其造成了结构伤害。 触发该反应的友方角色获得等同于 1 + 毅力的护盾；若其已拥有护盾，则改为使其护盾提高等量数值。每名角色每轮仅能从此效果受益一次。"
		},
		"description": "<p>帝王蝶象征着进步，象征着开启门扉之法，以及将世界逐个原子拆解的伟力。而黑山则是另一种路径——那枚柔和的钥匙，轻轻扭动锁芯，将隐秘层层拨开。大广播为斯密—岛野财团送来了一整套完美的门扉供其撬启，而在门后尘封着长久以来隐匿于世的秘密。</p><p>看啊！就在这段代码之中，藏着通往真正不朽的钥匙，那扇困扰全人类如此漫长岁月的门扉。</p><p>这绝非易事。帝王蝶已矗立于成就的巅峰，是一头集一切最伟大造物之大成、无可阻挡的巨兽。人无法重新发明长弓，它本就是自身形态的极致。然而，世上永远还有另一座高峰等待攀登，另一处绝顶等待触及，另一段人生等待经历，另一个故事等待讲述。</p><p>来吧！拿起你的武器，振作你的精神，坚定心志吧，暴力的化身——攀上那座黑山，以烈火在苍穹之上铭刻你的名字！</p>",
		"variant_of": "mf_ext_emperor",
		"license_level": 2,
		"license_id": "mf_ext_emperor"
	},
	{
		"id": "mf_sv_rakshasa",
		"name": "Rakshasa",
		"zh_name": "罗刹",
		"source": "HORUS",
		"mechtype": [
			"Controller"
		],
		"pdf_page": 37,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 8,
			"evasion": 6,
			"edef": 11,
			"heatcap": 5,
			"repcap": 3,
			"sensor_range": 20,
			"tech_attack": 0,
			"save": 12,
			"speed": 4,
			"sp": 7
		},
		"mounts": [
			"Flex",
			"Main"
		],
		"traits": [
			{
				"name": "蠕虫代码",
				"description": "每轮 1 次，当一名敌方角色未能通过罗刹强制其进行的豁免时，罗刹可使其承受 2 点热度。"
			},
			{
				"name": "巧舌如簧",
				"description": "每轮 1 次，当罗刹的科技攻击未命中时，它可以承受 2 点热度，以感应范围且视线内的另一名不同目标为对象重掷该次攻击。"
			},
			{
				"name": "脆弱",
				"description": "罗刹在进行机体检定与豁免时承受 +1 难度。",
				"bonuses": [
					{
						"id": "hull",
						"accuracy": -1
					}
				]
			}
		],
		"core_system": {
			"name": "短波干扰器",
			"description": "//拥抱我//将尔之意志撞碎于礁石之上//戴上我的面容，向世间的质疑者降下厄运//抛却尔之自我与不洁之躯//归于我//归于我//归于我//归于我//归于我//归于我//归于",
			"active_name": "神经劫持",
			"activation": "Protocol",
			"active_effect": "你劫持了附近所有机甲的瞄准与威胁识别系统。在本场景的剩余时间内，每当你感应范围内的一名敌方角色以你为目标发动攻击、且存在另一名合法目标可供选择时，其必须先通过一次系统豁免。若豁免失败，其无法攻击你，且必须为该次攻击另选一名目标并承受 +1 难度。若某角色通过了此豁免，则在本回合剩余时间内不受此能力影响。",
			"passive_name": "千面面具",
			"passive_effect": "在你的每个回合开始时，从以下效果中选择一项。所选效果持续至你的下个回合开始，且你不能连续两个回合选择同一选项：<br>• 汲取（Drain）：你的入侵总是施加受损状态并额外造成 +1 热度。<br>• 困陷（Entrap）：作为一个自由动作，选择你感应范围且视线内的一名角色。其必须通过一次系统豁免，否则只能对邻接格子建立视线。受此影响的目标始终视你位于其射程、威胁与视线范围内。<br>• 稳定器覆写（Stabilizer Override）：每轮 1 次，当你以科技攻击命中一名角色时，其必须进行一次系统豁免，否则陷入伏卧。<br>• 魂缚（Soulbind）：选择你感应范围内的一名角色。每当你从其他任意来源承受热度时，该角色立即承受等量热度；每当其从其他任意来源承受热度时，你立即承受等量热度。<br>• 魅惑（Ensorcel）：当你执行扫描时，你可以承受 2 点热度，改为选择你的一项入侵选项并施加其效果，而非获取任何情报。此举不视为攻击，且无法施加任何热度。"
		},
		"description": "<p>罗刹是首个在第六之声广播中被辨识出的荷鲁斯样式群机体。虽然它仍归属于哥布林样式群旗下，却提供了比前代更偏重防御的版本。该机体搭载了集成神经链接系统，使其在遭遇无法逾越的反制措施时能够重定向控制权。更耐人寻味的是罗刹独有的“面具”功能，这些功能旨在增幅——而非取代——基础牌照的进攻能力。面具代码本身是一种强效干扰程序，其不断变幻的形态常被形容为“相当诡异”。更为离奇的则是它的短波干扰力场，不仅能直接干扰扫描仪与传感器，甚至能干涉敌方驾驶员的脑电波。这肯定不会闹出什么坏事的，对吧？</p>",
		"variant_of": "mf_goblin",
		"license_level": 2,
		"license_id": "mf_goblin"
	},
	{
		"id": "mf_sv_myconid",
		"name": "Myconid",
		"zh_name": "蕈人",
		"source": "HORUS",
		"mechtype": [
			"Defender"
		],
		"pdf_page": 39,
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 2,
			"hp": 8,
			"evasion": 6,
			"edef": 10,
			"heatcap": 5,
			"repcap": 4,
			"sensor_range": 8,
			"tech_attack": 0,
			"save": 10,
			"speed": 3,
			"sp": 6
		},
		"mounts": [
			"Flex",
			"Main"
		],
		"traits": [
			{
				"name": "共生",
				"description": "每轮 1 次，蕈人可以额外再使用一次某项反应。此特征不可用于 1/场景 或 1/任务 的反应。"
			},
			{
				"name": "光环",
				"description": "每轮 1 次，当蕈人受到伤害时，射程 3 内的一名友方角色获得等同于 2 + 毅力的护盾。"
			},
			{
				"name": "守护者",
				"description": "邻接的友方角色可将蕈人用作硬性掩护。"
			}
		],
		"core_system": {
			"name": "寂灭机械",
			"description": "",
			"active_name": "菌丝网络",
			"activation": "Protocol",
			"active_effect": "蕈人在自身周围释放出一团纳米孢子云。在本场景的剩余时间内，所有邻接友方获得对受损的免疫并获得 +1 装甲。位于蕈人爆发 2 范围内的敌方角色陷入缓慢与受损状态。",
			"integrated": [
				"mw_sv_psychopomp_fold_pike"
			]
		},
		"description": "<p>荷鲁斯的样式群向来是一个充满争议的话题，不同样式群之间的界限往往模糊不清，全联网上关于它们的激烈争论早已司空见惯。最初，人们以为蕈人是炎魔的分支，因其身躯由成千上万如流水般起伏涌动的微型纳米机器人构成。然而，在“绿潮”获得正式定名后，蕈人凭借其更具善意的特征而被更清晰地加以区分。与其他类型的纳米集群不同，绿潮无法撕裂物质，也不能自我复制，只会环绕并保护其指定的目标。这些相对温和的性质让许多人误解了蕈人，以为与它的同胞相比它颇为仁慈。他们大错特错。它是万千聚合之体，是一堆蹒跚前行的翻涌纳米潮团，是一位散发着微光纳米孢子光环的天使，是一台滋生与腐朽的机器。对任何危及网络的存在而言，它就是化为实体的梦魇。</p>",
		"variant_of": "mf_gorgon",
		"license_level": 2,
		"license_id": "mf_gorgon"
	},
	{
		"id": "mf_sv_subutai",
		"name": "Subutai",
		"zh_name": "速不台",
		"source": "HA",
		"mechtype": [
			"Artillery",
			"Defender"
		],
		"pdf_page": 41,
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 8,
			"evasion": 6,
			"edef": 8,
			"heatcap": 7,
			"repcap": 5,
			"sensor_range": 15,
			"tech_attack": 0,
			"save": 10,
			"speed": 3,
			"sp": 6
		},
		"mounts": [
			"Main",
			"Heavy"
		],
		"traits": [
			{
				"name": "主宰驱动",
				"description": "每轮 1 次，在其回合结束时作为一个自由动作，速不台可以无视地形与固定状态移动至多 3 格。它必须沿直线直接朝向视线内的一名友方角色移动。速不台仅在处于固定状态时方可执行此动作。"
			},
			{
				"name": "加固底盘",
				"description": "在计算装甲与抗性之前，速不台使自身受到的所有动能与爆炸伤害降低 1 点。"
			},
			{
				"name": "守护者",
				"description": "邻接的友方角色可将速不台用作硬性掩护。"
			},
			{
				"name": "迟缓",
				"description": "速不台在进行敏捷检定与豁免时承受 +1 难度。",
				"bonuses": [
					{
						"id": "agility",
						"accuracy": -1
					}
				]
			}
		],
		"core_system": {
			"name": "攻城器械",
			"description": "",
			"active_name": "聚拢阵线",
			"activation": "Protocol",
			"active_effect": "在本场景的剩余时间内，你获得【吸引火力】反应。<br>- **【吸引火力（DRAW FIRE）】**（反应，每轮 1 次） **触发**：位于牵制磁轨炮射程与视线内的一名敌方角色，对你感应范围内的一名友方角色发动远程攻击。 该次攻击改为以你为目标。在该次攻击结束后，你可以使用牵制磁轨炮对该敌方角色发动一次攻击。",
			"integrated": [
				"mw_sv_diversion_rail"
			]
		},
		"description": "<p>巴巴罗萨曾抛给敌人一道简单的选择题：要么先干掉它、然后被它的同伴淹没；要么不先杀它、然后挨上一记舰载级蓄能武器的致命轰击。随着广播开启，哈里逊兵工厂决定将这一原则推向更高层级——何必还要给敌人留出选择的余地？速不台便是迈出的下一步：它装备着实验性的牵制磁轨炮，封锁整片战场，并在身后留下一道毁灭的轨迹。当然，你确实没法隔着一道山脊把地堡轰得灰飞烟灭，但这就是换取无与伦比防御型炮击火力所付出的代价。说到底，你依然是一块坚不可摧的钢铁巨块，没有什么能挡得住你的去路。</p>",
		"variant_of": "mf_barbarossa",
		"license_level": 2,
		"license_id": "mf_barbarossa"
	},
	{
		"id": "mf_sv_vauban",
		"name": "Vauban",
		"zh_name": "沃邦",
		"source": "HA",
		"mechtype": [
			"Controller"
		],
		"pdf_page": 43,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 2,
			"hp": 8,
			"evasion": 6,
			"edef": 8,
			"heatcap": 7,
			"repcap": 4,
			"sensor_range": 8,
			"tech_attack": -1,
			"save": 12,
			"speed": 4,
			"sp": 6
		},
		"mounts": [
			"Flex",
			"Heavy"
		],
		"traits": [
			{
				"name": "硫孔裂口",
				"description": "获得【硫孔裂口】反应。<br>- **【硫孔裂口（SOLFATARIC BREACH）】**（反应，每轮 1 次） **触发**：你感应范围且视线内的一名敌方角色陷入缓慢或固定。 其受到 1d6 动能伤害，并陷入受损状态直至其下个回合结束。"
			},
			{
				"name": "掘蚀",
				"description": "当你感应范围且视线内的一名敌方角色进入困难地形区域，或在其回合开始时处于困难地形区域内，该角色必须进行一次机体豁免，否则陷入缓慢状态直至其下个回合结束。若某角色通过了此豁免，则直至其下个回合结束前不受此能力影响。"
			},
			{
				"name": "重力井",
				"description": "当沃邦至少占据 1 格困难地形时，所有针对它的远程与近战攻击承受 +1 难度。所有邻接的友方机甲同样受益于此能力。"
			}
		],
		"core_system": {
			"name": "震地重力发生器",
			"description": "",
			"active_name": "重力增幅干扰",
			"activation": "Protocol",
			"active_effect": "在本场景的剩余时间内，你获得以下增益：<br>• 敌方角色将沃邦爆发 1 范围内的所有格子视为困难地形。<br>• 由你强制触发的豁免承受 +1 难度。<br>• 当一名敌方角色未能通过你强制触发的豁免时，其受到 3 点 AP 动能伤害。每名角色每轮仅会受此效果影响一次。",
			"passive_name": "玛珥啮地",
			"passive_effect": "- **【玛珥啮地（MASTICATION OF THE MAAR）】**（快速动作） 选择你感应范围且视线内一个不包含任何敌方角色的溅射 1 区域。在本场景的剩余时间内，该区域变为困难地形。"
		},
		"description": "<p>大地生来就是为了被震碎，金属生来就是为了被熔炼、折断与捶打；世界生来就是为了被一点点摧毁。沃邦正是哈里逊兵工厂彰显统治霸权的见证，其每一处设计都屈从于进步与控制这独特的目标。随着大广播喷涌出海量的信息流，某种本该永远尘封于未知之中的真正毁灭性之物被释放出来，不过是时间问题——而沃邦正是建立在那种造物之上。重力操控向来是一块难啃的硬骨头，即便至今其潜在奥秘仍未完全揭晓，但哈里逊兵工厂已经发掘出足够加以利用的成果，并且将其发挥到了极致。凭借高度局域化的重力脉冲，沃邦能够撕裂地表，将其化作一片险峻碎岩，撕扯并拖垮大意的敌手。没有任何人能永远战胜重力。</p>",
		"variant_of": "mf_iskander",
		"license_level": 2,
		"license_id": "mf_iskander"
	},
	{
		"id": "mf_sv_mk2",
		"name": "M/K2",
		"zh_name": "二型",
		"source": "GMS",
		"mechtype": [
			"Artillery"
		],
		"pdf_page": 45,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 10,
			"evasion": 8,
			"edef": 8,
			"heatcap": 6,
			"repcap": 6,
			"sensor_range": 10,
			"tech_attack": 0,
			"save": 10,
			"speed": 4,
			"sp": 4
		},
		"mounts": [
			"Flex",
			"Main",
			"Heavy"
		],
		"traits": [
			{
				"name": "可替换组件",
				"description": "在休息期间，M/K2 可以按每 1 次维修恢复 1 点结构伤害的比率进行维修，而非 2 次维修。",
				"bonuses": [
					{
						"id": "cheap_struct",
						"val": 1
					}
				]
			},
			{
				"name": "快速稳定喷口",
				"description": "每场景 1 次，M/K2 可以无视重火器标签，直至当前回合结束。"
			},
			{
				"name": "混合射击",
				"description": "在你的回合中，你使用非超重型装填武器进行的首次攻击掷骰获得 +1 准度与 AP（穿甲）。"
			}
		],
		"core_system": {
			"name": "辅助动力重导器",
			"description": "",
			"active_name": "O.R.S 超载充能",
			"activation": "Protocol",
			"active_effect": "在本场景的剩余时间内，你无视武器的装填属性，但每次使用装填武器开火时都会承受 1d3 热度。"
		},
		"description": "<p>作为机械化战争最早期的原型机之一，二型（M/K2）诞生于弹药供弹系统尚未整合、每件武器都必须手动装填的时代。正因如此，这台机体的设计初衷完全围绕着规避这一重大局限展开——通过临时拼凑的混合式装填，甚至干脆直接换上一把新枪来维持火力。然而，这种方案最终以失败告终，因为实在无法解决随之而来的高温问题，以及 O.R.S 补给系统的脆弱性。通用重型系统（GMS）彻底废弃了该项目，转而专注于符合其品牌形象的更可靠替代方案。后来，清洁人员在一次档案清理中重新发现了 M/K2 的资料，并将其在全联网的爱好者群体中流传开来。如今，甚至有些大胆的驾驶员选择驾驶现代化改良版本奔赴战场，试图借现代军械库发挥它独一无二的能力。</p>",
		"variant_of": "mf_standard_pattern_i_everest",
		"license_level": 0,
		"license_id": "mf_standard_pattern_i_everest"
	}
];

const weapons = [
	{
		"id": "mw_sv_diversion_rail",
		"name": "Diversion Rail",
		"zh_name": "牵制磁轨炮",
		"mount": "Main",
		"type": "Rifle",
		"tags": [
			{
				"id": "tg_ap"
			}
		],
		"range": [
			{
				"type": "Range",
				"val": 15
			}
		],
		"damage": [
			{
				"type": "Kinetic",
				"val": "1d6"
			}
		],
		"on_attack": "你陷入固定状态，直至你的下个回合开始。",
		"on_hit": "直至目标的下个回合结束前，其针对除速不台以外任何角色的攻击承受 +2 难度。"
	},
	{
		"id": "mw_sv_psychopomp_fold_pike",
		"name": "PFP// \"Psychopomp\" Fold Pike",
		"zh_name": "PFP//“引魂者”折叠长矛",
		"mount": "Main",
		"type": "Melee",
		"range": [
			{
				"type": "Threat",
				"val": 8
			}
		],
		"effect": "获得【怪诞回旋】反应，且这是你独特能使用该武器发动攻击的方式。",
		"actions": [
			{
				"name": "怪诞回旋",
				"activation": "Reaction",
				"frequency": "1/round",
				"trigger": "你威胁范围内的一名友方角色开始移动。此触发无需你与目标之间存在视线或畅通路径。",
				"detail": "你可以针对回避 8 发动一次近战攻击；若命中，该友方角色获得 +2 装甲，直至其下个回合开始。"
			}
		]
	}
];

module.exports = { frames, weapons };

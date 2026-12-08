"use strict";

// 《短环带实地指南》（V2.1.1 玩家资料 中文版）边疆方案（FS）前半部：
// 赫里沃德（Hereward）、希科克（Hickok）、洪（Hong）、凯利（Kelly）共 4 款骨架与 24 件牌照装备。

const frames = [
	{
		"id": "mf_sr_hereward",
		"name": "Hereward",
		"zh_name": "赫里沃德",
		"source": "FS",
		"mechtype": [
			"Support",
			"Striker"
		],
		"pdf_page": 15,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 8,
			"repcap": 6,
			"evasion": 10,
			"speed": 5,
			"save": 10,
			"sensor_range": 5,
			"edef": 8,
			"tech_attack": 0,
			"sp": 6,
			"heatcap": 5
		},
		"mounts": [
			"Main",
			"Flex"
		],
		"traits": [
			{
				"name": "警醒尾流",
				"description": "针对赫里沃德，或针对位于赫里沃德射程 3 范围内的友方角色以反应发动的攻击承受 +1 难度。"
			},
			{
				"name": "顺带一提，他还与熊搏斗过",
				"description": "赫里沃德在避免或挣脱擒拿状态的检定与豁免中获得 +1 准度，且针对赫里沃德、会令其陷入擒拿状态的攻击承受 +1 难度。"
			}
		],
		"core_system": {
			"name": "OS-7 电子战旗长矛",
			"description": "身为掌旗手是一份与战争本身同样古老的荣耀。军官发号施令，士兵开火射击，但真正鼓舞着双方的，始终是那面战旗。严格来说，赫里沃德驾驶员们用来装点其标志性长矛的精巧旗帜并非必需之物——所有关键的引导系统全都收容于武器矛杆内部——然而，一面没有旗帜的战旗长矛却实在罕见。",
			"active_name": "插旗立帜",
			"activation": "Protocol",
			"active_effect": "在本场景剩余时间内，你可以以协定从任意距离取回战旗长矛；且当战旗长矛刺穿一名目标时，该目标陷入固定状态，并只能通过以快速动作通过一次机体豁免来拔出战旗长矛。",
			"integrated": [
				"mw_sr_banner_pike"
			]
		},
		"description": "<p>如果说资历更老的“凯利”是边疆方案小队可以依托的后盾，那么近期推出的“赫里沃德”便是冲锋陷阵的领军者。手持高度定制的战旗长矛，赫里沃德的驾驶员们无畏地纵身跃入战阵，借由一系列简明却高效的通信与控制组件，催动着身旁的盟友随自己一同突进。</p><p>更为敏锐的观察者会注意到，赫里沃德的系统与武器似乎专为机甲对机甲的战斗而设，而非边疆方案一贯主打宣传的殖民开拓任务。这正是刻意为之的结果：“莫雷拉”重新设计的成功，催生了一条旨在弥合边疆殖民战斗与全面机械化战争之间鸿沟的全新机甲骨架产品线。这一路线的首个成果便是赫里沃德——它既能顺畅融入边疆方案传统的微型小队战术体系，又极其明确地以迎战其他机甲为建造目的。作为先锋底盘的这一定位，令赫里沃德成为边疆方案高层高度瞩目的焦点——它的成败很可能将决定公司机甲设计的长期走向。</p>"
	},
	{
		"id": "mf_sr_hickok",
		"name": "Hickok",
		"zh_name": "希科克",
		"source": "FS",
		"mechtype": [
			"Striker"
		],
		"pdf_page": 17,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 8,
			"repcap": 6,
			"evasion": 10,
			"speed": 5,
			"save": 10,
			"sensor_range": 10,
			"edef": 8,
			"tech_attack": -1,
			"sp": 5,
			"heatcap": 6
		},
		"mounts": [
			"Flex",
			"Flex"
		],
		"traits": [
			{
				"name": "环带第一快手",
				"description": "每场景限一次，在一轮中希科克尚未行动时，当另一名角色即将开始其回合时，希科克可以改为立即进行自己的回合，打断并无视常规先攻顺序。此后回合按常规交替进行（即若仍有未行动的敌方角色，则接下来由一名敌方角色行动）。",
				"use": "Encounter"
			},
			{
				"name": "十步之距",
				"description": "每轮限一次，如果希科克与目标的距离恰好为 5 格，则其远程攻击命中时可以造成 +1d6 额外伤害。",
				"use": "Round"
			}
		],
		"core_system": {
			"name": "VK1 金刚杵转轮炮",
			"description": "由硬式挂载转轮炮与强力自动瞄准计算机结合而成的 VK1，正是希科克牌照的核心所在。它是对原始民用机甲唯一武器——一座低功率点防御炮塔——历经数十轮迭代改进的结晶。性能超群的计算机使金刚杵能够以令人赞叹的精度响应敌方动向，或在危急关头倾泻出快得惊人的连发齐射。",
			"active_name": "打靶场",
			"activation": "Full",
			"active_effect": "使用 VK1 金刚杵发动六次攻击，可以指定同一名敌人或不同的敌人。「十步之距」可以在其中任意次攻击中触发，但对每名目标至多触发一次。",
			"integrated": [
				"mw_sr_vk1_vajra"
			]
		},
		"description": "<p>与“萨拉迪尔”相似，“希科克”同样以原始设计者并非隶属于边疆方案而引人注目。相反，这一设计诞生于图威上一座小型殖民地以及一台通用巨型系统（GMS）民用型运输底盘。这座殖民地频遭海盗袭扰，当地工程师便改装了手头的 GMS 底盘——尽管它并非军用规格，却依然拥有相当可观的体量与耐用度——用以击退进犯之敌。随着早期战斗接连告捷，殖民者们不断为机体加装缴获的装备，历经一轮又一轮的修复与重新设计，最终锻造出一台高效的战术作战机甲，配有质朴却威力惊人的动能武器以及超频改造的机动套件。最终，边疆方案的高层听闻了这项非凡的设计，迅速出手将其收购、加以拓展，并作为商业牌照推向市场。</p><p>然而，与萨拉迪尔的境遇不同，边疆方案不仅为希科克的原始设计者们支付了报酬，还公开表彰了相关工程师与最初的驾驶员，并在项目后续推进期间持续向他们征询意见。这种与小型殖民者群体公开携手的姿态为公司带来了丰厚回报：它不仅巩固了边疆方案心系图威乃至整个短环带民众的良好声誉，也在很大程度上平息了关于萨拉迪尔出身来历的种种流言蜚语。</p>"
	},
	{
		"id": "mf_sr_hong",
		"name": "Hong",
		"zh_name": "洪",
		"source": "FS",
		"mechtype": [
			"Support"
		],
		"pdf_page": 19,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 6,
			"repcap": 6,
			"evasion": 8,
			"speed": 5,
			"save": 11,
			"sensor_range": 20,
			"edef": 10,
			"tech_attack": 0,
			"sp": 6,
			"heatcap": 4
		},
		"mounts": [
			"Main",
			"Flex"
		],
		"traits": [
			{
				"name": "弹药识别模块",
				"description": "每轮一次，当“洪”扫描一名敌人时，由你选择视线与感应范围内的一名友方角色：该友军在本场景中对那名敌人下一次向其发动的近战或远程攻击所造成的所有伤害、热度与燃烧获得抗性。",
				"use": "Round"
			},
			{
				"name": "捉迷藏算法",
				"description": "敌人在针对“洪”进行搜索检定时承受 +1 难度。“洪”在定位匿迹角色的检定中获得 +1 准度。"
			}
		],
		"core_system": {
			"name": "全谱扫描仪",
			"description": "以常规功率运转时，“洪”的扫描仪便已足够强大，能够辨识、编目并利用敌方机甲的弱点。但只要消耗“洪”的电池电量并让扫描套件超频运转，老练的“洪”驾驶员便能更进一步，执行重叠深度扫描，借此令敌方隐形系统失效、引导弹药命中目标，或找出敌人防御中近乎不可见的缝隙。",
			"active_name": "综合扫描套件",
			"activation": "Protocol",
			"active_effect": "在本场景剩余时间内，每当你扫描一名敌人时，你可以选择以下一项额外效果：<br>• 你的目标直至你下个回合开始前无法受益于匿迹或隐形状态。<br>• 你的目标获得锁定状态。<br>• 友方角色下一次对该目标造成的伤害无法以任何方式减免。"
		},
		"description": "<p>即便是放眼边疆方案的诸多机甲之中——这些机甲反映出该公司作为勘探企业的本业，普遍倾向于简洁轻量的设计——“洪”也格外显眼，仿佛从未打算踏上战场。它没有塞满武器或装甲，而是搭载了一整套通常只见于卫星之上的大规模感应套件；“洪”是一台朴素而不起眼的机甲，其低矮敦实的工业轮廓更强化了这一印象。</p><p>然而，表象往往具有欺骗性。尽管最初是作为勘探与扫描平台构想并推向市场的，但边疆方案的销售代表在向各国政府、雇佣兵或企业邦推销“洪”时，通常会将其标榜为首屈一指的隐秘谍报机甲。它强大的扫描仪能够在远距离收集情报，而近期型号更是集成了一系列旨在确保“洪”不被察觉、不被识别的系统。即便落到最坏的境地，“洪”在实战中同样出人意料地高效——它的感应器能够辨识出几乎任何机甲的弱点，让友军得以冷酷而精确地加以利用。</p>"
	},
	{
		"id": "mf_sr_kelly",
		"name": "Kelly",
		"zh_name": "凯利",
		"source": "FS",
		"mechtype": [
			"Defender",
			"Striker"
		],
		"pdf_page": 21,
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 3,
			"hp": 8,
			"repcap": 6,
			"evasion": 6,
			"speed": 3,
			"save": 10,
			"sensor_range": 10,
			"edef": 8,
			"tech_attack": -2,
			"sp": 5,
			"heatcap": 6
		},
		"mounts": [
			"Main",
			"Main",
			"Heavy"
		],
		"traits": [
			{
				"name": "外骨骼装甲",
				"description": "“凯利”每损失 1 点结构，便失去 1 点装甲，最低降至 0。"
			},
			{
				"name": "威压逼人",
				"description": "当“凯利”位于一名敌对角色的射程 3 内时，该敌对角色对“凯利”以外目标发动的攻击承受 +1 难度。"
			},
			{
				"name": "行动迟缓",
				"description": "“凯利”在敏捷检定与敏捷豁免中承受 +1 难度。"
			}
		],
		"core_system": {
			"name": "LYLAC 轨道轰炸",
			"description": "低当量低大气层震荡轨道轰炸系统（LYLAC）是边疆方案行星远征队的终极区域清场利器。该系统由一台瞬发护盾发生器与广域震荡打击装置组合而成，既能重创本土野生生物或敌对战斗人员，又能使周边地形基本保持完好，以供日后殖民定居。",
			"active_name": "建立立足点",
			"activation": "Quick",
			"tags": [
				{
					"id": "tg_shield"
				}
			],
			"active_effect": "在感应范围内指定一片溅射 2 区域作为你的立足点。所有角色均知晓被选定的区域。只要你保有该立足点，你便获得「启动轰炸」协定。你的立足点将在场景结束时移除。",
			"active_actions": [
				{
					"name": "启动轰炸",
					"activation": "Protocol",
					"frequency": "1/scene",
					"detail": "射程 50 内除你自身、邻接你的友方角色或完全处于你立足点内的角色之外，每名角色均必须通过一次机体豁免，否则直至其下个回合结束前陷入缓慢与受损状态、无法执行反应，并被击倒伏卧。豁免成功时，目标不会被击倒伏卧且可正常执行反应，但仍陷入缓慢与受损状态。此协定结算后，移除你的立足点。"
				}
			]
		},
		"description": "<p>作为边疆方案历史最悠久、也最为常见的机甲，“凯利”最初是专为公司内部勘察潜在殖民据点的探索小队而设计的。这类小队不时会遭遇其他公司、海盗势力或极具攻击性的野生动物的冲突，“凯利”正是为此应运而生。</p><p>成效可谓立竿见影。一座陷入重围的着陆场，只要有“凯利”坐镇固守，一夜之间便能化为立足点；立足点化为基地，基地化为定居点，而定居点则化为未来行动的前进集结地。这套底盘庞大的外骨骼厚重结构使其足以全然无视诸多敌人，而其短程却威力惊人的武器系统则能迅速解决更大或数量更多的目标。仅仅一台“凯利”，便足以终结危机四伏的荒野中旷日持久的僵局，在时间、补给与人员方面省下数以百万计的玛那。</p><p>这般卓著的效能自然引来了各方瞩目。当收购“凯利”设计图纸的邀约纷至沓来时，边疆方案转而投资组建了全新的机甲研发部门，开始直接向驾驶员与各组织出售“凯利”的个人牌照。时至今日，这款骨架的坚固耐用与易于上手——连同它宽敞的驾驶舱，以及兼作床铺与驾驶座的复合座椅——使其成为长期部署或在险恶环境中作战的驾驶员们青睐的热门之选。</p>"
	}
];

const weapons = [
	// --- Hereward (FS) ---
	{
		"id": "mw_sr_ripper_pistol",
		"name": "Ripper Pistol",
		"zh_name": "撕裂者手枪",
		"mount": "Auxiliary",
		"type": "CQB",
		"source": "FS",
		"license": "Hereward",
		"license_id": "mf_sr_hereward",
		"license_level": 1,
		"range": [
			{
				"type": "Range",
				"val": 5
			},
			{
				"type": "Threat",
				"val": 3
			}
		],
		"damage": [
			{
				"type": "Kinetic",
				"val": "3"
			}
		],
		"on_hit": "如果目标具有任意装甲，则将此武器造成的伤害降至 0。",
		"description": "作为对付野生生物——以及更令人毛骨悚然地，对付轻装甲或无装甲步兵——的热门之选，边疆方案的撕裂者手枪能够以极高射速倾泻出一连串相对微小的弹丸，在命中时足以将软目标彻底撕碎。"
	},
	{
		"id": "mw_sr_shillelagh_cannon",
		"name": "Shillelagh Cannon",
		"zh_name": "橡木棍加农炮",
		"mount": "Main",
		"type": "Melee",
		"source": "FS",
		"license": "Hereward",
		"license_id": "mf_sr_hereward",
		"license_level": 2,
		"profiles": [
			{
				"name": "近战挥击",
				"type": "Melee",
				"range": [
					{
						"type": "Threat",
						"val": 3
					}
				],
				"damage": [
					{
						"type": "Kinetic",
						"val": "1d6"
					}
				],
				"tags": []
			},
			{
				"name": "CQB 炮击",
				"type": "CQB",
				"no_bonuses": true,
				"no_mods": true,
				"no_core_bonus": true,
				"range": [
					{
						"type": "Range",
						"val": 5
					},
					{
						"type": "Threat",
						"val": 3
					}
				],
				"damage": [
					{
						"type": "Kinetic",
						"val": "2d6"
					}
				],
				"tags": [
					{
						"id": "tg_loading"
					}
				],
				"effect": "作为近战枪械（CQB）武器使用时，不会受益于或触发任何改装、天赋或核心奖励。以此方式使用一次后必须装填才能再次以此方式使用，但仍可照常作为近战武器使用。"
			}
		],
		"effect": "此武器也可以作为近战枪械（CQB）武器使用。以此方式使用时，它不会受益于或触发任何改装、天赋或核心奖励，但在命中时造成 2d6 动能伤害。以此方式使用一次后，必须经过装填才能再次以此方式使用，但你仍可照常将其作为近战武器使用。",
		"description": "凭借兼作棍柄的加固炮管与出奇顺手、可用作重锤的超大枪托，橡木棍加农炮是一款收放自如的武器；无论是在严整有序的冲锋中，还是在紧随其后的混乱肉搏里，它都因出色的实用性而深受赫里沃德驾驶员的青睐。"
	},
	// --- Hickok (FS) ---
	{
		"id": "mw_sr_pop_out_cannons",
		"name": "Pop-Out Cannons",
		"zh_name": "弹出炮",
		"mount": "Auxiliary",
		"type": "CQB",
		"source": "FS",
		"license": "Hickok",
		"license_id": "mf_sr_hickok",
		"license_level": 1,
		"range": [
			{
				"type": "Range",
				"val": 5
			},
			{
				"type": "Threat",
				"val": 3
			}
		],
		"damage": [
			{
				"type": "Kinetic",
				"val": "1d3"
			}
		],
		"effect": "在每个场景开始时以及每当你执行稳住阵脚时，你用此武器发动的下一次攻击获得 +1 准度。该效果不可叠加。（注：英文原书第 64 页该武器仅标明「1d3 Damage」，按希科克武器设定归类为动能伤害。）",
		"description": "尽管被较为做作的驾驶员斥为“有失骑士风度”，且常受地方政府管制，但各种在未启用时隐匿于机甲底盘之内的短程连发火炮，依然在短环带内外被形形色色的机甲广泛采用。"
	},
	{
		"id": "mw_sr_heavy_revolver",
		"name": "Heavy Revolver",
		"zh_name": "重型左轮炮",
		"mount": "Main",
		"type": "CQB",
		"source": "FS",
		"license": "Hickok",
		"license_id": "mf_sr_hickok",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_ap"
			}
		],
		"range": [
			{
				"type": "Range",
				"val": 8
			},
			{
				"type": "Threat",
				"val": 3
			}
		],
		"damage": [
			{
				"type": "Kinetic",
				"val": "1d3+1"
			}
		],
		"description": "边疆方案旗下各式型号的重型左轮炮发射的是采用最大机甲级口径装填的贫铀弹。由此打造的武器几乎能够穿透任何装甲——前提是使用者能驾驭其毁灭性的后坐力，并应对其过度穿透的倾向。"
	},
	{
		"id": "mw_sr_coachgun",
		"name": "Coachgun",
		"zh_name": "马车霰弹枪",
		"mount": "Main",
		"type": "CQB",
		"source": "FS",
		"license": "Hickok",
		"license_id": "mf_sr_hickok",
		"license_level": 3,
		"profiles": [
			{
				"name": "单管射击",
				"range": [
					{
						"type": "Range",
						"val": 3
					},
					{
						"type": "Threat",
						"val": 3
					}
				],
				"damage": [
					{
						"type": "Kinetic",
						"val": "1d6"
					}
				],
				"tags": [
					{
						"id": "tg_knockback",
						"val": 1
					},
					{
						"id": "tg_loading"
					}
				],
				"on_attack": "你会被直接推离目标 1 格。这把双管霰弹枪可以射击两次才需要装填。"
			},
			{
				"name": "双管齐射",
				"range": [
					{
						"type": "Range",
						"val": 3
					},
					{
						"type": "Threat",
						"val": 3
					}
				],
				"damage": [
					{
						"type": "Kinetic",
						"val": "2d6"
					}
				],
				"tags": [
					{
						"id": "tg_knockback",
						"val": 2
					},
					{
						"id": "tg_loading"
					}
				],
				"on_attack": "此次攻击承受 +1 难度，你会被直接推离目标 2 格而非 1 格，且随后必须照常进行装填。"
			}
		],
		"effect": "这把双管霰弹枪可以射击两次才需要装填。或者，你也可以双管齐射：此次攻击承受 +1 难度，伤害提升至 2d6 动能伤害，击退提升至击退 2，且你会被推离 2 格而非 1 格，但随后必须照常进行装填。",
		"description": "尽管在纯粹火力上逊色于竞争对手 IPS-N 的“食人魔”（Cannibal），边疆方案的马车霰弹枪依然是一款高效的近距作战武器，在懂得善用其猛烈后坐力化弊为利的机智驾驶员手中更是如此。"
	},
	// --- Hong (FS) ---
	{
		"id": "mw_sr_marker_nexus",
		"name": "Marker Nexus",
		"zh_name": "标记巢房",
		"mount": "Main",
		"type": "Nexus",
		"source": "FS",
		"license": "Hong",
		"license_id": "mf_sr_hong",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_smart"
			},
			{
				"id": "tg_ap"
			}
		],
		"range": [
			{
				"type": "Range",
				"val": 10
			}
		],
		"damage": [
			{
				"type": "Energy",
				"val": "1d3"
			}
		],
		"effect": "攻击处于满 HP 状态的角色时，此武器获得导引与精准标签。",
		"description": "最初是专为生物学家标记并追踪野生动物而定制设计的装备，如今已被足智多谋的驾驶员们改装利用，以求获得稳定可靠的先手打击能力。"
	},
	// --- Kelly (FS) ---
	{
		"id": "mw_sr_swarmer_missiles",
		"name": "Swarmer Missiles",
		"zh_name": "蜂群飞弹",
		"mount": "Main",
		"type": "Launcher",
		"source": "FS",
		"license": "Kelly",
		"license_id": "mf_sr_kelly",
		"license_level": 1,
		"sp": 1,
		"tags": [
			{
				"id": "tg_smart"
			},
			{
				"id": "tg_loading"
			}
		],
		"range": [
			{
				"type": "Burst",
				"val": 3
			}
		],
		"damage": [
			{
				"type": "Explosive",
				"val": "1d3"
			}
		],
		"description": "微型飞弹发射管通常装填在机甲的肩部或背部，为在敌对地形中陷入重围的“凯利”驾驶员提供了一项应急手段。这种武器重新装填缓慢且单发威力相对较低，但在广域爆炸饱和打击方面的潜力却无与伦比。"
	},
	{
		"id": "mw_sr_knuckle_repulsors",
		"name": "Knuckle Repulsors",
		"zh_name": "指节斥力器",
		"mount": "Main",
		"type": "Melee",
		"source": "FS",
		"license": "Kelly",
		"license_id": "mf_sr_kelly",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_knockback",
				"val": 2
			}
		],
		"range": [
			{
				"type": "Threat",
				"val": 1
			}
		],
		"damage": [
			{
				"type": "Kinetic",
				"val": "1d6"
			}
		],
		"effect": "即便处于受扰状态，你仍可使用此武器，但以此方式使用时不会触发击退效果。",
		"description": "将瞬发定向力场与纯粹的重量相结合，指节斥力器是对机甲机械手的一项简洁却高效的近战改装。"
	},
	{
		"id": "mw_sr_bushranger_shotgun",
		"name": "Bushranger Shotgun",
		"zh_name": "丛林游侠霰弹枪",
		"mount": "Heavy",
		"type": "CQB",
		"source": "FS",
		"license": "Kelly",
		"license_id": "mf_sr_kelly",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_inaccurate"
			},
			{
				"id": "tg_reliable",
				"val": 3
			}
		],
		"range": [
			{
				"type": "Range",
				"val": 3
			},
			{
				"type": "Threat",
				"val": 3
			}
		],
		"damage": [
			{
				"type": "Kinetic",
				"val": "2d6+2"
			}
		],
		"description": "边疆方案基础制式“丛林游侠”霰弹枪是远征机械底盘（EMC）小队前线人员的主力近战武器，无论是在布里森的沙尘暴中，还是在奥格雷尔令人目盲的暴风雪里，都能将近距离目标撕成碎片。"
	}
];

const systems = [
	// --- Hereward (FS) ---
	{
		"id": "ms_sr_marshal_module",
		"name": "Marshal Module",
		"zh_name": "元帅模块",
		"type": "Shield",
		"sp": 2,
		"source": "FS",
		"license": "Hereward",
		"license_id": "mf_sr_hereward",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_reaction"
			},
			{
				"id": "tg_shield"
			},
			{
				"id": "tg_overshield"
			}
		],
		"effect": "你获得「集结脉冲」反应。",
		"actions": [
			{
				"name": "集结脉冲",
				"activation": "Reaction",
				"frequency": "1/round",
				"tags": [
					{
						"id": "tg_shield"
					},
					{
						"id": "tg_overshield"
					}
				],
				"trigger": "你射程 3 范围内的一名敌方角色被摧毁。",
				"detail": "你以及你射程 3 范围内的所有友方机甲角色获得等同于被摧毁角色最大结构值（至少为 1）的护盾。"
			}
		],
		"description": "使用元帅模块的指挥官们总喜欢大肆称赞它在敌军覆灭时自动开启的语音频道有多适合发表鼓舞人心的演说，不过，随之迸发的那一阵强化护盾的脉冲频率显然也帮了大忙。"
	},
	{
		"id": "ms_sr_phalanx_auto_coordinator",
		"name": "Phalanx Auto-Coordinator",
		"zh_name": "方阵自动协调器",
		"type": "System",
		"sp": 3,
		"source": "FS",
		"license": "Hereward",
		"license_id": "mf_sr_hereward",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "当你在你的回合执行推进时，你可以选择射程 3 范围内的任意数量友方机甲角色。这些友方角色各自可以以反应移动至多等同于其速度的距离。所有以此方式被选中的友方角色总共移动的格数不得超过你的速度。你的友方角色以此方式进行的移动无视交战状态，且不会触发反应。",
		"description": "作为边疆方案目录中多款通过自动信号脉冲驱动友军机甲行动的系统之一，方阵自动协调器传递的正是那条最简洁、也最古老的军事指令：“动起来！”"
	},
	{
		"id": "ms_sr_linebreaker_pulse",
		"name": "Linebreaker Pulse",
		"zh_name": "破阵脉冲",
		"type": "System",
		"sp": 2,
		"source": "FS",
		"license": "Hereward",
		"license_id": "mf_sr_hereward",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_limited",
				"val": 3
			},
			{
				"id": "tg_quick_action"
			}
		],
		"actions": [
			{
				"name": "破阵脉冲",
				"activation": "Quick",
				"detail": "选择射程 3 范围内的一名敌方机甲角色。位于目标爆发 2 范围内的所有其他角色都会被推离至该爆发范围之外最近的合法空格。"
			}
		],
		"description": "任何稍像点样的赫里沃德驾驶员都懂得如何维持阵型。但唯有最顶尖的赫里沃德驾驶员才深谙如何将敌阵撕得粉碎，把敌方机甲震得像保龄球瓶一样四散飞溅。"
	},
	// --- Hickok (FS) ---
	{
		"id": "ms_sr_pinata_drone",
		"name": "Piñata Drone",
		"zh_name": "皮纳塔无人机",
		"type": "Drone",
		"sp": 2,
		"source": "FS",
		"license": "Hickok",
		"license_id": "mf_sr_hickok",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_limited",
				"val": 3
			},
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_quick_action"
			},
			{
				"id": "tg_drone"
			}
		],
		"effect": "消耗 1 次充能，在视线与感应范围内的一格部署一架皮纳塔无人机。该无人机会悬停于地面上方 5 格处，并在你的回合结束时进入武装状态。你可以在你的回合以快速动作摧毁该无人机。",
		"deployables": [
			{
				"name": "皮纳塔无人机",
				"type": "Drone",
				"activation": "Quick",
				"size": 0.5,
				"hp": 5,
				"evasion": 10,
				"edef": 10,
				"detail": "部署后悬停于地面上方 5 格处，并在你的回合结束时进入武装状态。当其在武装状态下被摧毁时，其正下方溅射 2 区域内的所有角色必须通过一次敏捷豁免，否则受到 1d6 爆炸伤害；其正下方溅射 1 区域内的角色则改为受到 2d6 爆炸伤害。豁免成功者伤害减半。你可以在你的回合以快速动作摧毁该无人机。"
			}
		],
		"description": "所谓皮纳塔无人机通常是深受匪帮喜爱的拼凑土造系统，本质上不过是一捆彼此炸散、进而引发连锁复式爆炸的榴弹簇。边疆方案的专有型号虽然更为先进且不易意外引爆，但在根本原理上仍如出一辙。"
	},
	{
		"id": "ms_sr_corrective_positioning_suite",
		"name": "Corrective Positioning Suite",
		"zh_name": "纠偏定位套件",
		"type": "System",
		"sp": 2,
		"source": "FS",
		"license": "Hickok",
		"license_id": "mf_sr_hickok",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_reaction"
			},
			{
				"id": "tg_unique"
			}
		],
		"effect": "获得「反应式变位」反应。",
		"actions": [
			{
				"name": "反应式变位",
				"activation": "Reaction",
				"frequency": "1/round",
				"tags": [
					{
						"id": "tg_heat_self",
						"val": 1
					}
				],
				"trigger": "另一名角色的回合开始时。",
				"detail": "承受 1 点热度（自身），你可以移动至多 2 格。"
			}
		],
		"description": "边疆方案的纠偏定位套件采用了一套自动驾驶子程序（尽管远不及完整的 NHP），用于修正驾驶员的细微操作失误，并确保机体占据最佳战场站位以应对敌方行动者。"
	},
	{
		"id": "ms_sr_ullr_class_nhp",
		"name": "ULLR-Class NHP",
		"zh_name": "乌勒尔级 NHP",
		"type": "AI",
		"sp": 3,
		"source": "FS",
		"license": "Hickok",
		"license_id": "mf_sr_hickok",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_ai"
			},
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_limited",
				"val": 2
			}
		],
		"effect": "获得 AI 属性与「正午决斗」协定。",
		"actions": [
			{
				"name": "正午决斗",
				"activation": "Protocol",
				"frequency": "1/scene",
				"detail": "消耗 1 次充能，在感应范围内指定一片溅射 2 区域。位于该影响区域内的敌方角色对除你以外的角色发动攻击时承受 +1 难度；但只要该区域内至少存在一名敌方角色，你对区域外的目标发动攻击时也承受 +1 难度。在本场景剩余时间内，你获得「拔枪！」反应。"
			},
			{
				"name": "拔枪！",
				"activation": "Reaction",
				"frequency": "1/round",
				"trigger": "位于你「正午决斗」区域内的一名角色攻击你或离开该区域。",
				"detail": "在其攻击你或离开该区域之前，对其执行一次交火。"
			}
		],
		"description": "作为边疆方案收购希科克牌照后增添的一项重磅配置，乌勒尔级是该公司首款完全自主设计的 NHP。在“赫菲斯托斯级（HEPHAESTUS）”惨遭失败并发生泄漏之后，尤洛维主管一度对批准研发新的专有 NHP 犹豫不决，但最终被希科克项目的负责人说服——后者力陈，一款 NHP 足以将这一牌照从尚算实用的殖民地防卫平台跃升为彻底的机甲作战底盘。对许多驾驶员而言，这些克隆体本身着实难以招架。乌勒尔级 NHP 经常像是纯粹为了找乐子而爱抬杠，因而极少受到搭档的喜爱。然而，它们绝不会让这类争执妨碍自己的战场职责——事实上，许多驾驶员都反映，一旦置身于专为它们打造的精准迅捷对决之中，自家的乌勒尔克隆体反而会变得格外配合。"
	},
	// --- Hong (FS) ---
	{
		"id": "ms_sr_adaptive_shroud",
		"name": "Adaptive Shroud",
		"zh_name": "自适应帷幕",
		"type": "System",
		"sp": 2,
		"source": "FS",
		"license": "Hong",
		"license_id": "mf_sr_hong",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "当你邻接大小等于或大于自身的地形时，你受益于软性掩护。",
		"description": "尽管机甲级隐形系统的最新进展前景可期，但目前大多数设计都饱受过热与巨额能耗的困扰。自适应帷幕是一种简单的伪装系统，会缓慢调整自身外观以映现使用者的周遭环境——尽管视觉效果没那么惊艳，却是一种高效得多的隐蔽手段。"
	},
	{
		"id": "ms_sr_nanite_charges",
		"name": "Nanite Charges",
		"zh_name": "纳米装药",
		"type": "Deployable",
		"sp": 2,
		"source": "FS",
		"license": "Hong",
		"license_id": "mf_sr_hong",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_limited",
				"val": 3
			},
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_grenade"
			},
			{
				"id": "tg_mine"
			}
		],
		"effect": "消耗 1 点充能以触发以下效果之一：",
		"actions": [
			{
				"name": "纳米榴弹",
				"activation": "Quick",
				"range": [
					{
						"type": "Range",
						"val": 5
					},
					{
						"type": "Blast",
						"val": 1
					}
				],
				"detail": "受影响区域内的所有敌人必须进行一次敏捷豁免，失败则获得锁定状态。受影响区域内的每名友军受益于软性掩护，持续至其下个回合结束。"
			}
		],
		"deployables": [
			{
				"name": "纳米地雷",
				"type": "Mine",
				"detail": "触发该地雷的角色会被纳米机械覆盖。若其为敌对角色，则针对其发动的攻击获得 +1 准度，直至其花费一个快速动作并通过一次工程检定来清除这些纳米机械。"
			}
		],
		"description": "边疆方案的“罐装扫描仪”纳米装药通过释放一群短寿命纳米机械，既能干扰也能增强来袭的目标瞄准信号，从而提供一种强力而灵活的战术工具。"
	},
	{
		"id": "ms_sr_seismic_sensors",
		"name": "Seismic Sensors",
		"zh_name": "地震感应器",
		"type": "System",
		"sp": 2,
		"source": "FS",
		"license": "Hong",
		"license_id": "mf_sr_hong",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_quick_action"
			},
			{
				"id": "tg_unique"
			}
		],
		"actions": [
			{
				"name": "地震感应器",
				"activation": "Quick",
				"detail": "你陷入固定状态，直至你作为一项协定结束此效果，但在此期间你获得以下增益：<br>• 你在射程 10 内拥有完全视野，但这不视作视线。<br>• 射程 10 内接触地面的敌方地雷与可展开物无法受益于匿迹或隐形状态。<br>• 你与友军使用反应对射程 10 内接触地面的敌人发动的攻击，均无视匿迹与隐形状态。"
			}
		],
		"description": "这套仪器阵列能够透过从沉积物到钢铁在内的各类固体介质探测周遭动静。边疆方案的地震扫描套件原本主要用于和平探索行动，但近来在对付隐秘敌人时展现出卓著的实战价值。"
	},
	{
		"id": "ms_sr_signal_scrambler_field",
		"name": "Signal Scrambler Field",
		"zh_name": "信号扰频场",
		"type": "System",
		"sp": 3,
		"source": "FS",
		"license": "Hong",
		"license_id": "mf_sr_hong",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_protocol"
			},
			{
				"id": "tg_unique"
			}
		],
		"actions": [
			{
				"name": "信号扰频场",
				"activation": "Protocol",
				"detail": "当你激活此协定时，选择承受 2 热度，或陷入固定状态直至你的下个回合开始。你在自身周围投射一片爆发 1、爆发 2 或爆发 3（由你选择）的力场，持续至你的下个回合开始，若你移动或被移动，该力场也会随之移动。当完全处于该力场内时，即便处于力场外敌人的视线之中，你与友军仍可尝试执行躲藏动作；只要没有任何完全处于该力场内的敌人对你拥有视线，处于力场外敌人的视线中便不会导致你或友军失去匿迹状态。此外，当完全处于该力场内时，你与友军获得「误认目标」反应。"
			},
			{
				"name": "误认目标",
				"activation": "Reaction",
				"frequency": "1/round",
				"trigger": "一名完全处于信号扰频场内的友军即将被来自力场外角色的远程攻击命中。",
				"detail": "该攻击改为命中你，即便它原本无法命中你。"
			}
		],
		"description": ">>> 正在扫描……\n>>> 侦测到敌对目标\n>>> 已录入驾驶员语音输入：“有多少敌人？他们在哪里？”\n>>> ……\n>>> 侦测到敌对目标"
	},
	{
		"id": "ms_sr_recursive_thermoreceptive_ping",
		"name": "Recursive Thermoreceptive Ping",
		"zh_name": "递归热感脉冲",
		"type": "Tech",
		"sp": 3,
		"source": "FS",
		"license": "Hong",
		"license_id": "mf_sr_hong",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_full_tech"
			}
		],
		"actions": [
			{
				"name": "递归热感脉冲",
				"activation": "Full Tech",
				"detail": "视线与感应范围内的一名敌人获得锁定状态。若该目标已处于锁定状态，则改为承受 2 热度。随后，以第一名目标射程 5 与视线内另一名当前热度低于第一名目标的敌人为目标，重复此流程。只要仍存在新的合法目标，你便可以不断重复此流程，并以最近一次指定的敌人作为基准来测量射程与视线。同一次使用本系统时，任何角色均不能被选为目标超过一次。"
			}
		],
		"description": "在太空中，通过热特征识别目标易如反掌——太空冰冷，而机甲炽热。在短环带的行星表面，机甲散发的热度没那么显眼，但同样的法则依然适用：哪里滚烫，哪里就有敌人。"
	},
	// --- Kelly (FS) ---
	{
		"id": "ms_sr_fatigue_field",
		"name": "Fatigue Field",
		"zh_name": "疲劳力场",
		"type": "System",
		"sp": 2,
		"source": "FS",
		"license": "Kelly",
		"license_id": "mf_sr_kelly",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_protocol"
			},
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_heat_self",
				"val": 1
			}
		],
		"actions": [
			{
				"name": "疲劳力场",
				"activation": "Protocol",
				"detail": "本系统激活期间，你陷入缓慢状态且在你的每个回合开始时承受 1 热度（自身），但你爆发 2 范围内的所有角色同样陷入缓慢状态。你可以作为一项协定关闭本系统。"
			}
		],
		"description": "“疲劳力场”泛指多种不同设计的机甲级投射力场，它们在具体干扰原理上各有千秋，却共享着相同的最终效果：将周遭的一切移动拖垮至步履维艰的龟速。"
	},
	{
		"id": "ms_sr_unyielding_combat_sheathe",
		"name": "“Unyielding” Combat Sheathe",
		"zh_name": "“不屈”战斗外鞘",
		"type": "Shield",
		"sp": 3,
		"source": "FS",
		"license": "Kelly",
		"license_id": "mf_sr_kelly",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_quick_action"
			},
			{
				"id": "tg_shield"
			},
			{
				"id": "tg_unique"
			}
		],
		"actions": [
			{
				"name": "“不屈”战斗外鞘",
				"activation": "Quick",
				"detail": "本系统激活期间，你陷入缓慢状态，但你对并非由你自身系统、天赋等造成的击退与固定状态获得免疫。你可以作为一个快速动作关闭本系统。"
			}
		],
		"description": "通过迅速将机甲的肌束结构重新配置为追求纯粹蛮力而非敏捷，“不屈”全身战斗外鞘能让驾驶员驱动机甲突破几乎一切物理束缚——当然，它自身沉重的份量除外。"
	},
	{
		"id": "ms_sr_redistributable_plating",
		"name": "Redistributable Plating",
		"zh_name": "可再分配装甲板",
		"type": "System",
		"sp": 3,
		"source": "FS",
		"license": "Kelly",
		"license_id": "mf_sr_kelly",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_reaction"
			},
			{
				"id": "tg_unique"
			}
		],
		"effect": "你获得「调配装甲」反应。",
		"actions": [
			{
				"name": "调配装甲",
				"activation": "Reaction",
				"frequency": "1/round",
				"tags": [
					{
						"id": "tg_heat_self",
						"val": 2
					}
				],
				"trigger": "你被一次近战或远程攻击命中。",
				"detail": "承受 2 点热度（自身），在对抗触发本次反应的攻击时，你的装甲值翻倍计算（每点装甲抵消 2 点伤害）。"
			}
		],
		"description": "源自一项旨在减轻“凯利”重量同时维持防御能力的改装方案，可再分配装甲板能迅速重新调配机甲表面装甲，以动态应对来袭攻击。"
	}
];

const mods = [
	{
		"id": "wm_sr_booster_rocklets",
		"name": "Booster Rocklets",
		"zh_name": "助推小火箭",
		"source": "FS",
		"license": "Hereward",
		"license_id": "mf_sr_hereward",
		"license_level": 1,
		"sp": 2,
		"tags": [
			{
				"id": "tg_mod"
			},
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_quick_action"
			}
		],
		"allowed_types": [
			"Melee"
		],
		"effect": "选择一件近战武器：除其常规伤害外，每轮限一次，当你以该武器命中一名角色时，你可以以快速动作启动助推小火箭，额外造成 1d6 动能伤害并将目标击倒为伏卧状态。",
		"description": "素有“穷人版打桩机”之称的助推小火箭是一种结构简单的近战武器改装件，能大幅强化武器的打击威力——代价则是重量也随之暴增。"
	}
];

module.exports = { frames, weapons, systems, mods };

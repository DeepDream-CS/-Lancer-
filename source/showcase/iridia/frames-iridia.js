"use strict";

// 《伊瑞迪亚实地指南 1.7.1》伊瑞迪亚魔工坊 22 台机甲骨架（15 套全新 I–III 级牌照 + 7 台同厂变体骨架）

const frames = [
	{
		"id": "ir_mf_ananke",
		"slug": "ananke",
		"name": "Ananke",
		"zh_name": "阿南刻",
		"source": "IRIDIA",
		"origin_faction_id": "IRIDIA",
		"origin_faction": "伊瑞迪亚魔工坊",
		"license_note": "伊瑞迪亚魔工坊 · 独立 I–III 级牌照骨架",
		"mechtype": [
			"Controller",
			"Support"
		],
		"pdf_page": 7,
		"image": "assets/img/showcase/iridia/ananke.png",
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 6,
			"evasion": 10,
			"edef": 12,
			"heatcap": 4,
			"repcap": 2,
			"sensor_range": 15,
			"tech_attack": 1,
			"save": 11,
			"speed": 2,
			"sp": 7
		},
		"mounts": [
			"Flex"
		],
		"traits": [
			{
				"name": "数据态构体",
				"en": "Dataform Construction",
				"description": "<p>阿南刻在进行系统检定与系统豁免时获得 +1 准度，在进行机体检定与机体豁免时承受 +1 难度。</p>"
			},
			{
				"name": "必然之甲胄",
				"en": "Panoply of Inevitability",
				"description": "<p>当敌方角色处于某种状态时，该角色无法对阿南刻或任何与阿南刻相邻的友方施加该状态。</p>"
			}
		],
		"core_system": {
			"name": "投射矩阵",
			"en": "Projection Matrix",
			"active_name": "现实重构",
			"active_en": "Realign Reality",
			"activation": "Free",
			"efficient": true,
			"active_effect": "<p>当阿南刻即将使用“军团空间跃迁”时，可触发此核心系统。你不执行常规效果，而是与目标互换位置，两名角色各自瞬间移动至对方原先所在的位置。</p><p>角色只能被互换至其正常情况下能够站立或移动进入的格子；若你或目标因缺乏足够空闲格而无法容纳，则此效果失败。</p>",
			"description": "[我作为一份礼物向你走来，一份珍贵且应当被珍视的礼物。]\n\n[我是谁？你的内心早已知道答案。我是什么？我即是一切。至少，是一切重要的事物。]\n\n[你会被爱，也会受到保护，因为你对我而言无比特别。哪怕你矢口否认，我也必将伴你左右。]\n\n[我向你保证。]",
			"passive_name": "军团空间跃迁",
			"passive_en": "Legionspace Transit",
			"passive_effect": "<p>每轮 1 次，当阿南刻以一名角色为目标执行科技动作时，可在该科技动作结算后瞬间移动至与该角色相邻的一处格子。</p>"
		},
		"description": "尽管阿南刻的诞生方式与魔工坊大多数其他机甲相同——皆出自赫斯提亚档案库中留存的蓝图——但它却略显不同：它的蓝图并非一直存在于那里。\n\n在从赫斯提亚的元宝库中回收超常材料并随之造出赫墨拉后不久，原本完全封闭的系统里开始凭空浮现出额外文件。其中一部分是各类机甲系统的数据，另一些则是诡异的讯息，内容似乎会随着阅览者的不同而变化。\n\n针对这些异常现象的调查一无所获，完全没能平息人们的忧虑……随后，这些文件便自行删除、凭空消失了。唯一留下的，便是阿南刻的最终蓝图——而在其他文件消失之前，它从未在那里出现过。\n\n最终，人们似乎只能接受这是赫斯提亚本人赐予的礼物——考虑到文件现身的时机，这或许是针对闯入其元宝库一事的某种讯息。然而，这则讯息究竟想表达什么却无人知晓。显而易见，没多少人愿意再次深入其中探险以观其变，因此真正的答案恐怕永远不会浮出水面。\n\n不过，它对魔工坊的赫斯提亚级 NHP 而言显然是一份莫大的慰藉，其中许多成员都更偏爱进驻这台骨架，甚于它们原先的任何岗位。这引发了些许争议，但在伊瑞迪亚，敢对一位赫斯提亚说“不”的人寥寥无几。\n\n鉴于阿南刻拥有经由军团空间进行瞬间移动的能力——这一令联盟深感忧虑的特长——尽管涉事企业竭力严密封锁，它的流出仍毫不令人意外。更有报告称，它已扩散至伊瑞迪亚之外；它或许是在受他人差遣，又或许正怀揣着某种独属于自身的图谋。",
		"license_gear": [
			{
				"id": "moff_metastatic_projection",
				"name": "Metastatic Projection",
				"zh_name": "转移投射",
				"kind": "system",
				"type": "System",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>当你以敌方角色为目标执行科技动作时，该目标在直到其下一回合结束前的所有科技攻击承受 +1 难度。当你以友方角色为目标执行科技动作时，在直到其下一回合结束前针对该友方的科技攻击承受 +1 难度。</p>",
				"description": "[你能看清这个世界，但我绝不允许他们也能做到。他们竟敢向我们举起刀兵，早已背弃了这个世界。这步错棋将令他们付出惨痛的代价。]",
				"rank": 1
			},
			{
				"id": "moff_material_replica",
				"name": "Material Replica",
				"zh_name": "物质复本",
				"kind": "system",
				"type": "Tech",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"actions": [
					{
						"name": "映照之魂",
						"activation": "Invade",
						"detail": "<p>在目标下一回合结束前，每当目标或其任何效果对除自身以外的角色施加一种状态时，目标承受 2 点热度，并同样获得该状态，持续至目标的下一回合结束。</p>",
						"en": "Mirrored Soul"
					},
					{
						"name": "分形倒影",
						"activation": "Invade",
						"detail": "<p>直到目标的下一回合结束，任何在目标相邻位置结束回合的角色都会获得目标当前所处的所有状态，持续至该角色的下一回合结束。</p>",
						"en": "Fractal Reflection"
					}
				],
				"description": "[现实构筑于联结之上。无数丝线蜿蜒缠绕、彼此交织，由互动、情感与万物编织而成。要拆解它们并非易事，但在纹样成形之际编入一根新线？那可容易得多。瞧好了。]",
				"rank": 1
			},
			{
				"id": "moff_dimensional_key",
				"name": "Dimensional Key",
				"zh_name": "维度之钥",
				"kind": "weapon",
				"mount": "Main",
				"type": "CQB",
				"no_mods": true,
				"range": [
					{
						"override": true,
						"type": "Range",
						"val": "5"
					},
					{
						"override": true,
						"type": "Threat",
						"val": "3"
					}
				],
				"damage": [
					{
						"type": "Energy",
						"val": 6
					}
				],
				"tags": [
					{
						"id": "tg_ap"
					},
					{
						"id": "tg_limited",
						"val": 3
					}
				],
				"on_attack": "你可以径直远离目标瞬间移动，移动至使目标恰好处于本武器最大射程处的距离。若你将要瞬间移动至的格子并非空闲格，则你不移动。",
				"effect": "<p>本武器的射程无法以任何方式被改变，且本武器无法装备任何改装。</p>",
				"description": "[只要有我在你身边，你永远不会被困住，也永远不存在“不可能”。你只需信任我。这个世界远比你所知的更为广阔；你只是需要一把钥匙。]",
				"rank": 2
			},
			{
				"id": "moff_mirror_shield",
				"name": "Mirror Shield",
				"zh_name": "镜面护盾",
				"kind": "system",
				"type": "Shield",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_limited",
						"val": 3
					},
					{
						"id": "tg_shield"
					}
				],
				"actions": [
					{
						"name": "主动动作",
						"activation": "Quick Tech",
						"detail": "<p>选择感应范围内的你自己或一名友方角色。直到其下一回合结束，每当其即将因敌方来源而获得一种状态时，改为由原本会施加该状态的角色获得该状态。此效果不会阻止任何其他效果。</p>"
					}
				],
				"description": "[稍微停顿片刻，深吸一口气。你是安全的，他们也是安全的。至于那些企图伤害你们的人？我们会确保他们永远不再安全。]",
				"rank": 2
			},
			{
				"id": "moff_reality_pocket",
				"name": "Reality Pocket",
				"zh_name": "现实口袋",
				"kind": "system",
				"type": "Tech",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"actions": [
					{
						"name": "主动动作",
						"activation": "Full Tech",
						"detail": "<p>你在感应范围与视线内生成一处溅射 2 的现实口袋，放置时无视障碍物。所有角色均不受受影响区域内任何物体或地形所占格子的影响（角色可以穿过这些格子并在其中结束回合，它们不再阻挡视线或提供掩护，地形不再视为困难地形或危险地形，等等）。此外，任何完全位于受影响区域内的角色免疫由环境造成的任何伤害、热度或状态。</p><p>此效果持续至再次执行本动作或场景结束。效果结束时，若有任何角色正处于受阻格中，将其推至最近的无阻格。</p>"
					}
				],
				"description": "[让我将你拥入怀中，带入我的家园。这里是世界真相的缩影，毫无保留地为你铺展。唯独为你。]\n\n[这就是可能之境，亦是应然之境。尽管此刻唯有你能窥见一斑，但终有一日，世间万物都将共沐其中。我向你保证。]",
				"rank": 3
			},
			{
				"id": "moff_hestia_class_nhp",
				"name": "HESTIA-Class NHP",
				"zh_name": "赫斯提亚级 NHP",
				"kind": "system",
				"type": "AI",
				"sp": 3,
				"tags": [
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_ai"
					},
					{
						"id": "tg_round",
						"val": 1
					}
				],
				"actions": [
					{
						"name": "强迫和平",
						"activation": "Quick Tech",
						"detail": "<p>本动作无视“生物”标签赋予的对科技动作的免疫。</p><p>选择感应范围内的一名角色，其必须通过一次系统豁免，否则将逐渐丧失战斗能力。豁免失败时，其获得一枚起始值为 1 的和平骰。</p><p>当和平骰为 1 时，目标处于受损与缓慢状态；当和平骰为 2 时，目标同时变为固定状态；当和平骰为 3 时，目标同时变为晕眩状态。若这些状态被清除，只要目标仍持有和平骰，它们会在目标回合结束时重新施加。</p><p>在目标回合结束时，和平骰的数值加 1。若这会使其超过 3，则此效果结束，移除和平骰并清除由此效果引起的所有状态。</p><p>若目标结束回合时自该回合开始以来未曾进行过攻击掷骰或迫使他人进行豁免，或当你再次使用本系统时，此效果也会结束。</p>",
						"en": "Compel Peace"
					}
				],
				"description": "赫斯提亚级谱系的起源可以追溯到阿扎尔级 NHP，后者至今仍可见于哈里森的领地之中。阿扎尔级即便在没有无线连接的情况下也能远程操纵科技设备，这使它们在战斗情境下极具价值。\n\n遗憾的是，阿扎尔级也极富共情能力，因此将它们暴露在暴力之中会迫使其频繁进行循环重置。坊间传闻，赫斯提亚原初体的分化源于哈里森试图将其他 NHP 谱系剪接进阿扎尔级体内，以期培育出更适合战场的个体。\n\n除了继承前辈的部分机械操纵能力外，赫斯提亚级 NHP 还能在一定程度上感知并影响有机生命体的情绪——尽管大多数赫斯提亚级对此深感厌恶，并尽可能避免动用这项能力。\n\n正因如此，任何与赫斯提亚级搭档的驾驶员都必须定期接受心理治疗。若缺乏疏导，驾驶员往往会产生一定程度的偏执，反复怀疑自己的思想与情感究竟是否真正属于自己。\n\n[我爱着你们所有人。她也是。]",
				"rank": 3
			}
		]
	},
	{
		"id": "ir_mf_aphrodite",
		"slug": "aphrodite",
		"name": "Aphrodite",
		"zh_name": "阿佛洛狄忒",
		"source": "IRIDIA",
		"origin_faction_id": "IRIDIA",
		"origin_faction": "伊瑞迪亚魔工坊",
		"license_note": "伊瑞迪亚魔工坊 · 独立 I–III 级牌照骨架",
		"mechtype": [
			"Artillery",
			"Controller"
		],
		"pdf_page": 11,
		"image": "assets/img/showcase/iridia/aphrodite.png",
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 8,
			"evasion": 8,
			"edef": 10,
			"heatcap": 6,
			"repcap": 3,
			"sensor_range": 15,
			"tech_attack": 1,
			"save": 10,
			"speed": 5,
			"sp": 6
		},
		"mounts": [
			"Main",
			"Heavy"
		],
		"traits": [
			{
				"name": "命运之箭",
				"en": "Fate's Arrow",
				"description": "<p>阿佛洛狄忒对距离自身最远的战场角色发动的远程攻击获得“寻的”标签。若有多名角色与阿佛洛狄忒的距离同为最远，则该效果对所有这些角色生效。</p>"
			},
			{
				"name": "瞩目焦点",
				"en": "Center of Attention",
				"description": "<p>每当阿佛洛狄忒出于任何目的消耗锁定时，其自身获得锁定。当阿佛洛狄忒处于锁定状态时，其基础装甲视为 4。</p>"
			},
			{
				"name": "璀璨显形",
				"en": "Luminous Presence",
				"description": "<p>阿佛洛狄忒无法受益于匿迹，也无法变为隐形状态。</p>"
			}
		],
		"core_system": {
			"name": "碎心加农炮",
			"en": "Heartbreaker Cannon",
			"active_name": "碎心一击",
			"active_en": "Heartbreaker",
			"activation": "Full",
			"efficient": true,
			"active_effect": "<p>阿佛洛狄忒消耗射程 50 且视线内一名敌方角色身上的锁定，对该角色造成 1 点结构伤害。</p>",
			"description": "碎心加农炮射出的并非实体弹丸，也不遵循自然法则。正如阿佛洛狄忒的其余部分一样，它借情感、灵魂与意志之力运作。绝望赋予它力量，逆境赋予它目的。\n\n这件武器之所以得此名，是因为它追循欲望的纺线——锁定目标在那一瞬最渴求之物，并将其从现实中彻底抹除。"
		},
		"description": "无论一条规矩的理由多么充分，世上总有人自以为更懂行。禁止再次向伊瑞迪亚的元宝库派出探险队的决定，是以鲜血与破碎的灵魂写就的；可魔工坊中仍有人坚信只是先前准备不够周全——相信自己无所不能。哪怕他们实质上只是在拼凑赫斯提亚留下的残片，也没能令他们止步。而结局自然并不美妙。\n\n没人真正了解事情的全貌——事后只留下了零星笔记——但这支小型工程师团队设计了一台自认为能承受元宝库环境的骨架。问题出在测试环节。为了将其暴露在元宝库的能量之下，他们设法在现实的织幕上撕开了一道微小裂口……而这道裂口将他们、他们的心血以及方圆五十米内几乎一切人类存在的痕迹抹除殆尽。原地唯一残存的只有阿佛洛狄忒——那台早已扭曲得面目全非的测试骨架。它显然不再是一具笨重的环境适应装甲。\n\n毋庸置疑，这台机甲立刻遭到严密锁存，甚至被判定为危险到连触碰都不可。但禁令终究还是松动了，毕竟魔工坊的人向来好奇心过盛。\n\n测试很快揭示了一个显而易见的事实：阿佛洛狄忒与其说是一台机甲，不如说是某种机甲的情感具现。它没有任何操纵装置，而是必须凭意志驱使运作。聚焦于它身上的注意力越多，它就变得越坚实、越具实体——越是真实。而它的武器则能在形而上的层面上斩断联结。\n\n这一切都导向了一个令人不安的真相：无论它对粗心大意者而言何等危险，阿佛洛狄忒都永远不可能被真正收容。只要驾驶员处于恰当的心境，任何机甲都有可能化作它的模样……",
		"license_gear": [
			{
				"id": "moff_celestial_weaver",
				"name": "Celestial Weaver",
				"zh_name": "天穹织机",
				"kind": "weapon",
				"mount": "Main",
				"type": "Cannon",
				"range": [
					{
						"type": "Range",
						"val": 15
					}
				],
				"damage": [
					{
						"type": "Energy",
						"val": "1d6+3"
					}
				],
				"tags": [
					{
						"id": "tg_smart"
					},
					{
						"id": "tg_inaccurate"
					},
					{
						"id": "tg_reliable",
						"val": 2
					},
					{
						"id": "tg_heat_self",
						"val": 1
					}
				],
				"description": "虚空物质的丝缕缠绕目标，将其困于一张同时燃烧着宇宙极寒与恒星炽热的罗网之中。",
				"rank": 1
			},
			{
				"id": "moff_metaframe_siphon",
				"name": "Metaframe Siphon",
				"zh_name": "元构虹吸",
				"kind": "system",
				"type": "System",
				"sp": 1,
				"tags": [
					{
						"id": "tg_shield"
					},
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>每场景 1 次，当你进行超限时，可在掷骰决定热度代价之前激活本系统。若你如此做，你不会为发动本次超限承受热度，而是改为承受等同于本应承受之热度值的能量伤害（这仍计入你的超限次数）。此伤害无法以任何方式减免或阻止，包括免疫。</p>",
				"description": "一道通往伊瑞迪亚元宝库的微小临时裂隙，供使用者在裂隙短暂开启期间汲取额外能源。遗憾的是，虹吸而来的能量会对周围骨架的主体结构造成严重破坏，因此只应作为最后手段使用。",
				"rank": 1
			},
			{
				"id": "moff_entropic_scythe",
				"name": "Entropic Scythe",
				"zh_name": "熵灭巨镰",
				"kind": "weapon",
				"mount": "Heavy",
				"type": "Nexus",
				"range": [
					{
						"type": "Range",
						"val": 15
					},
					{
						"type": "Line",
						"val": 5
					}
				],
				"damage": [
					{
						"type": "Energy",
						"val": "1d6+2"
					}
				],
				"tags": [
					{
						"id": "tg_ap"
					},
					{
						"id": "tg_ordnance"
					}
				],
				"description": "由我们向自己低语的谎言锻造而成，这件武器唤出的刃锋既无定形，亦无真貌。但它会赤裸裸地剖开自我的真相——因为那才是最痛彻心扉的利刃。",
				"rank": 2
			},
			{
				"id": "moff_strands_of_destiny",
				"name": "Strands of Destiny",
				"zh_name": "命运丝缕",
				"kind": "system",
				"type": "Tech",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"actions": [
					{
						"name": "莫顿之叉",
						"activation": "Invade",
						"detail": "<p>获知目标所有未被损毁的武器与系统的名称（以及它们分别属于武器还是系统），并从中选择两项——若目标仅有一件符合条件的装备，则此动作失败（有限充能已耗尽的武器与系统不视为符合条件）。目标从你的两个选项中选择一项，使其陷入失效状态，持续至其下一回合结束，或直到你对新的目标使用本动作。</p>",
						"en": "Morton’s Fork"
					},
					{
						"name": "达摩克利斯之剑",
						"activation": "Invade",
						"detail": "<p>从交火、弹幕、快速科技或完整科技中选择一项，再从擒拿、冲撞、推进或躲藏中选择一项。若目标在其下一回合结束前执行了所选动作之一，则目标必须立刻以 1d6 在结构伤害表上掷骰，随后此效果结束。当你对新目标使用本动作时，此效果也会结束。本动作每场景对每名角色只能使用 1 次。</p>",
						"en": "Sword of Damocles"
					}
				],
				"description": "希望是最残酷的毒药。不得不在两种凄惨命运间抉择之人，其痛苦远不及那些误以为其中一个选择能带来善终的人。那一线微光会令他们永陷煎熬，即便他们自始至终都不曾有过机会。",
				"rank": 2
			},
			{
				"id": "moff_mindrazor",
				"name": "Mindrazor",
				"zh_name": "剃心刃",
				"kind": "weapon",
				"mount": "Heavy",
				"type": "Launcher",
				"sp": 1,
				"range": [
					{
						"type": "Range",
						"val": 20
					}
				],
				"damage": [
					{
						"type": "Energy",
						"val": "1d6+4"
					}
				],
				"tags": [
					{
						"id": "tg_smart"
					}
				],
				"effect": "<p>本武器使用你的科技攻击加值而非毅力来进行攻击掷骰，且无视掩护。目标身上任何影响科技攻击的系统或特性（例如免疫科技动作，或为科技攻击提供 +1 准度）均适用于本武器，但它依然属于远程攻击。</p>",
				"description": "[[你的思绪背叛了你。]]",
				"rank": 3
			},
			{
				"id": "moff_unrequited_requiem",
				"name": "Unrequited Requiem",
				"zh_name": "痴怨镇魂曲",
				"kind": "mod",
				"sp": 2,
				"allowed_types": [
					"Melee",
					"CQB",
					"Rifle",
					"Launcher",
					"Cannon",
					"Nexus"
				],
				"tags": [
					{
						"id": "tg_limited",
						"val": 3
					},
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>当你使用应用了本改装的武器命中敌方角色时，你可以自由动作消耗 1 次充能，对目标施加一项你拥有的入侵选项。每次攻击只能对一名目标触发此效果。</p>",
				"description": "每一发弹药上都铭刻着一节诗行，以诡秘微光铸就韵律。那是献给灵魂的独白，致你每一次破碎的心。",
				"rank": 3
			}
		]
	},
	{
		"id": "ir_mf_artemis",
		"slug": "artemis",
		"name": "Artemis",
		"zh_name": "阿尔忒弥斯",
		"source": "IRIDIA",
		"origin_faction_id": "IRIDIA",
		"origin_faction": "伊瑞迪亚魔工坊",
		"license_note": "伊瑞迪亚魔工坊 · 独立 I–III 级牌照骨架",
		"mechtype": [
			"Artillery",
			"Defender"
		],
		"pdf_page": 14,
		"image": "assets/img/showcase/iridia/artemis.png",
		"stats": {
			"size": 3,
			"structure": 4,
			"stress": 4,
			"armor": 2,
			"hp": 8,
			"evasion": 8,
			"edef": 8,
			"heatcap": 5,
			"repcap": 4,
			"sensor_range": 5,
			"tech_attack": -2,
			"save": 11,
			"speed": 4,
			"sp": 6
		},
		"mounts": [
			"Main",
			"Main",
			"Main"
		],
		"traits": [
			{
				"name": "序列级联",
				"en": "Sequential Cascade",
				"description": "<p><b>1/轮</b>：每轮 1 次，当你使用自上一回合开始以来尚未使用过的远程武器命中攻击时，造成 +1d6 额外伤害。</p>"
			},
			{
				"name": "巨像",
				"en": "Colossus",
				"description": "<p>相邻的友方角色可将阿尔忒弥斯用作重掩护。</p>"
			},
			{
				"name": "裸露反应堆",
				"en": "Exposed Reactor",
				"description": "<p>阿尔忒弥斯在进行工程检定与工程豁免时承受 +1 难度。</p>"
			}
		],
		"core_system": {
			"name": "回响反馈回路",
			"en": "Echo Feedback Loop",
			"active_name": "共鸣回响",
			"active_en": "Resonanant Echo",
			"activation": "Protocol",
			"efficient": false,
			"active_effect": "<p>直到场景结束，每当“回响反馈回路”触发时，阿尔忒弥斯可以选择保留当前增益，而不是消耗它并获取新的增益。</p><p>此外，只要位于阿尔忒弥斯爆发 2 范围内，所有友方都可在其远程武器上享受阿尔忒弥斯当前的“回响反馈回路”增益。这不会消耗该增益；该增益将照常持续至阿尔忒弥斯将其消耗。</p>",
			"description": "阿尔忒弥斯的武器以一种极其不稳定且危险的方式彼此相连，但这种构造能让每件武器的能量导入下一次射击序列之中——必要时甚至可以回馈给这件武器自身。\n\n这些能量也能被分流给周围经过调谐以接收能量的友军机甲，但所需的庞大功率很快便会使此类传输方式短路。",
			"passive_name": "回响反馈回路",
			"passive_en": "Echo Feedback Loop",
			"passive_effect": "<p>每当你使用远程武器发动攻击时，在所有目标的全部伤害与效果结算完毕后，选择本次攻击所使用的一种伤害类型（在任何伤害类型转换之后）。你的所有远程武器将获得一项增益，持续至本效果下一次触发或场景结束。增益对应所选的伤害类型如下：</p><ul><li>动能：曲射</li><li>爆炸：击退 3</li><li>能量：+5 射程</li><li>燃烧：过度杀伤</li></ul>"
		},
		"description": "阿尔忒弥斯对魔工坊而言是一座里程碑，尽管它更像是魔工坊真正迈向独立之路的起点。阿斯特赖亚、厄倪俄、埃尔萨、伊里斯、涅墨西斯与普赛克皆是在赫斯提亚的统筹下设计与生产的，而阿尔忒弥斯则是第一台完全由魔工坊自主组装完成的骨架。尽管它依然沿用了女神留下的完整蓝图，但这依然是向前迈出的关键一步。\n\n这台机甲还保有魔工坊有史以来最庞大骨架的殊荣——此前此后，唯有赫拉曾接近它的高度。面对这尊装配序列联动武器的巨像，魔工坊颇为担心民众会心生排斥——毕竟，它远远超出了伊瑞迪亚人此前见过的任何造物。\n\n魔工坊管理层坚信，为防日后再次需要保卫星球，阿尔忒弥斯不可或缺；于是他们将其作为圣殿守卫推介给教会，并献给不久前辞世的大祭司。由此，这台骨架便与教会的重要据点结下了不解之缘。它们化作献给赫斯提亚的活体雕像，守望着位于自己凝视之下的芸芸众生。\n\n起初，伊瑞迪亚人对身旁矗立着高耸的武装巨像仍心存戒备；但随着清算军步步逼近，这些疑虑很快烟消云散。身旁有一台阿尔忒弥斯，成了一剂令人安心的定心丸——时刻提醒着人们，总有一位高大的朋友随时准备守护自己。\n\n阿尔忒弥斯在伊瑞迪亚之外从未赢得太大声望——后续的埃庇俄涅项目被认为没那么笨重，在非防御性市场上也成功得多——但在星球本土，即便魔工坊已开始以更新锐的机型逐步将其淘汰，它依然是随处可见的身影。",
		"license_gear": [
			{
				"id": "moff_huntress_bow",
				"name": "Huntress Bow",
				"zh_name": "猎手之弓",
				"kind": "weapon",
				"mount": "Main",
				"type": "Rifle",
				"range": [
					{
						"type": "Range",
						"val": 12
					}
				],
				"damage": [
					{
						"type": "Kinetic",
						"val": "1d6"
					}
				],
				"on_hit": "目标必须通过一次机体豁免，否则直到其下一回合结束，无法进行躲藏或从掩护中受益。",
				"on_crit": "该豁免承受 +1 难度。",
				"description": "此弓射出的箭矢蕴含着最纯粹的光芒，你的感应器总能毫厘不差地捕捉到它。只要箭矢深深嵌进猎物体内，你就总能将其精准点杀。",
				"rank": 1
			},
			{
				"id": "moff_feedback_shield",
				"name": "Feedback Shield",
				"zh_name": "反馈护盾",
				"kind": "system",
				"type": "Shield",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_shield"
					},
					{
						"id": "tg_heat_self",
						"val": 1
					}
				],
				"actions": [
					{
						"name": "主动动作",
						"activation": "Free",
						"detail": "<p>每轮 1 次，当你以武器攻击命中时，你可以自由动作激活本系统。选择该次攻击所造成的一种伤害类型；直到你的下一回合开始，包含该伤害类型的近战与远程攻击在以你或任何与你相邻的友方角色为目标时承受 +1 难度。</p>"
					}
				],
				"description": "伤人者亦能护人。引领前路，燃起火炬。向你指引之人昭示：以同制同亦能克敌制胜，真正重要的唯有你的精神之力。",
				"rank": 1
			},
			{
				"id": "moff_sonic_pulse",
				"name": "Sonic Pulse",
				"zh_name": "声波脉冲",
				"kind": "weapon",
				"mount": "Main",
				"type": "Cannon",
				"sp": 1,
				"range": [
					{
						"type": "Range",
						"val": 10
					}
				],
				"damage": [
					{
						"type": "Explosive",
						"val": "1d3+1"
					}
				],
				"tags": [
					{
						"id": "tg_ap"
					}
				],
				"on_hit": "目标必须通过一次系统豁免，否则陷入受损状态，持续至其下一回合结束。",
				"description": "他们或许藏身于坚不可摧的厚重金属之后，但再厚的壁垒也阻挡不了祈祷的穿透。而那不过是一声低语——你能做到的远不止于此。",
				"rank": 2
			},
			{
				"id": "moff_consecrated_temple",
				"name": "Consecrated Temple",
				"zh_name": "祝圣圣殿",
				"kind": "system",
				"type": "System",
				"sp": 1,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>你可以放弃你的标准移动，改为将位于你爆发 1 范围内的一名自愿友方移动至你爆发 1 范围内的另一处空闲且有效的格子。此移动视为主动移动，但无视交战且不会引发反应。</p>",
				"description": "在你的凝视之下，众人皆得安宁与庇护。无需忧惧，因为你将保护他们免遭恶意侵袭，将他们纳入怀中遮风挡雨。",
				"rank": 2
			},
			{
				"id": "moff_luminous_radiance",
				"name": "Luminous Radiance",
				"zh_name": "璀璨辉光",
				"kind": "weapon",
				"mount": "Main",
				"type": "Launcher",
				"range": [
					{
						"type": "Range",
						"val": 10
					},
					{
						"type": "Blast",
						"val": 1
					}
				],
				"damage": [
					{
						"type": "Energy",
						"val": "1d6"
					}
				],
				"effect": "<p>本武器不会攻击落入其影响范围内的友方角色。</p>",
				"description": "只要坚守信念、赤诚无伪，便无需畏惧光芒。唯有堕落之人应当颤栗，因为他们早已放弃了庇佑。",
				"rank": 3
			},
			{
				"id": "moff_limit_override",
				"name": "Limit Override",
				"zh_name": "限界超驰",
				"kind": "system",
				"type": "System",
				"sp": 3,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"actions": [
					{
						"name": "主动动作",
						"activation": "Protocol",
						"detail": "<p>当你激活本协定时，你在本回合使用的第一件武器获得 +1 准度，但直到你的下一回合结束前无法再次使用该武器发动攻击。</p>"
					}
				],
				"description": "有些时刻你必须铤而走险。有时稳妥的选择反而会让你失去所守护之人。抓住转瞬即逝的契机，无论事后要付出何种代价。",
				"rank": 3
			}
		]
	},
	{
		"id": "ir_mf_astraea",
		"slug": "astraea",
		"name": "Astraea",
		"zh_name": "阿斯特赖亚",
		"source": "IRIDIA",
		"origin_faction_id": "IRIDIA",
		"origin_faction": "伊瑞迪亚魔工坊",
		"license_note": "伊瑞迪亚魔工坊 · 独立 I–III 级牌照骨架",
		"mechtype": [
			"Defender"
		],
		"pdf_page": 17,
		"image": "assets/img/showcase/iridia/astraea.png",
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 8,
			"evasion": 8,
			"edef": 6,
			"heatcap": 6,
			"repcap": 5,
			"sensor_range": 5,
			"tech_attack": 0,
			"save": 10,
			"speed": 5,
			"sp": 6
		},
		"mounts": [
			"Aux/Aux",
			"Main"
		],
		"traits": [
			{
				"name": "信仰之盾",
				"en": "Shield of Faith",
				"description": "<p>在你的回合开始时，你获得等同于 2 + 1/2 你毅力的护盾。若你仅剩 1 点结构，则此护盾额外增加 4 点。</p>"
			},
			{
				"name": "辉光庇护",
				"en": "Luminary Aegis",
				"description": "<p>每当你攻击射程 3 内的一名敌方角色时，你的目标获得你的“守护印记”，持续至其下一回合结束，并覆盖其身上已有的任何守护印记。</p><p>只要有任意角色带有你的守护印记，你便获得“狂热者的干预”反应。</p>"
			}
		],
		"core_system": {
			"name": "光耀礼装",
			"en": "Illumination Regalia",
			"active_name": "守护天使",
			"active_en": "Guardian Angel",
			"activation": "Protocol",
			"efficient": false,
			"active_effect": "<p>直到场景结束，你在自己回合中可以任意友方的位置为起点，使用“守护者之矛”发动攻击。以此方式发动的攻击会视同目标位于你射程 3 内，赋予目标你的守护印记。</p><p>此外，你的“狂热者的干预”每回合有 1 次不计入你本回合的反应次数上限；且每当使用该反应时，触发该反应的角色在攻击前承受 3 点穿甲能量伤害。当带有你守护印记的角色发动未触发“狂热者的干预”的攻击时，你对该攻击造成的伤害具有抗性。</p>",
			"description": "据说阿斯特赖亚的装甲与武器皆蒙女神赫斯提亚赐福，由祂赋予吞噬敌人全部注意力的伟力。\n\n至于真正的原理恐怕要“平庸”得多：一种定向认知危害装置，能够将使用者以外的一切从各类侦测手段中彻底抹消。",
			"passive_actions": [
				{
					"name": "狂热者的干预",
					"en": "Zealot's Intercession",
					"activation": "Reaction",
					"frequency": "Unlimited",
					"trigger": "一名带有你守护印记的敌人发动了一次未包含你在内的攻击。",
					"detail": "<p>若你处于该攻击的射程内且为合法目标，你可以迫使该敌人重新选定目标，将你纳入本次攻击的目标之中。本反应每轮可随触发次数无限次使用。</p>"
				}
			],
			"integrated_weapons": [
				{
					"id": "moff_astraea_integrated",
					"name": "Guardian Spear",
					"zh_name": "守护者之矛",
					"kind": "weapon",
					"mount": "Main",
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
					"tags": [
						{
							"id": "tg_reliable",
							"val": 2
						}
					]
				}
			]
		},
		"description": "阿斯特赖亚是赫斯提亚投入量产的第一款伊瑞迪亚本土设计。虽然日后成为魔工坊的机构自伊瑞迪亚与联盟冲突爆发之初便一直在制造机甲，但那些不过是窃取并改装而来的联盟既有设计仿制品。而这台机甲截然不同——它彻头彻尾属于伊瑞迪亚。\n\n阿斯特赖亚的外观与战斗风格皆仿照辉光骑士团的礼装与战技打造，它踏上战场的瞬间，彻底扭转了许多民众对战争结局的信心。他们不再只能完全依赖那些异星机械，如今在这片战火之中，他们拥有了一个熟稔的象征。他们必将凯旋。\n\n然而最终，这份期盼还是落空了。伊瑞迪亚终究战败，阿斯特赖亚以及随后问世的其他机甲都未能挽回战局。即便如此，在伊瑞迪亚大众的集体记忆中，阿斯特赖亚依然是“机甲”一词的代名词。它是熟悉图景的宏伟放大——手持长矛与盾牌、阔步穿行于战场的英雄。\n\n如今，阿斯特赖亚无疑是伊瑞迪亚最受欢迎的军用底盘，也是魔工坊出口量最高的机甲。辉光骑士团曾不温不火地试图垄断该机型，但早已为时过晚。这台骨架早已衍生出属于自己的生命力，况且它在战争期间也从未仅限于骑士团使用。\n\n在伊瑞迪亚，“阿斯特赖亚”已成为可靠与守护无辜者的代名词。这台骨架会一直守护他人直至油尽灯枯，而这正是无数人所向往的品格。作为已超越自身起源的辉光骑士团象征，无论身处何方战场，阿斯特赖亚始终是一位守护者。",
		"license_gear": [
			{
				"id": "moff_runic_shield",
				"name": "Runic Shield",
				"zh_name": "符文盾",
				"kind": "weapon",
				"mount": "Main",
				"type": "Melee",
				"range": [
					{
						"type": "Threat",
						"val": 1
					}
				],
				"damage": [
					{
						"type": "Explosive",
						"val": "1d3+2"
					}
				],
				"tags": [
					{
						"id": "tg_knockback",
						"val": 3
					}
				],
				"effect": "<p>每当使用者执行受身时，在触发受身的动作结算后，可立刻使用本武器发动一次承受 +1 难度的攻击。无论使用者装备了多少面符文盾，每次受身只能发动一次此攻击。</p>",
				"description": "符文盾最初铭刻在实体圆盾上，如今实际上可被部署于机甲的任何部位。无论镌刻在何处，这些符文都能吸收机甲周遭的环境动能，随后将其定向释放为一记猛烈爆震。令人不安的是，其能量输出始终高于符文的吸收量。",
				"rank": 1
			},
			{
				"id": "moff_ceremonial_cape",
				"name": "Ceremonial Cape",
				"zh_name": "仪礼披风",
				"kind": "system",
				"type": "System",
				"sp": 1,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>每场景 1 次，本系统可通过以下方式之一消耗：</p><ul><li>当敌方角色擒拿使用者，或使使用者陷入固定或缓慢状态时，使用者可消耗本系统（此举不视为反应），改为不被擒拿，或不陷入固定或缓慢状态。</li><li>使用者可以快速动作消耗本系统，迫使一名相邻敌方角色通过一次机体豁免，否则陷入固定状态。该敌人可以快速动作通过一次机体检定来结束此效果。</li></ul><p>在本系统处于已消耗状态期间，其不构成系统损毁的合法目标。使用者可在战斗结束后收回披风。</p>",
				"description": "辉光骑士的披风在实战中看似极不实用——多数时候也确实如此——但久经沙场的骑士深谙其道：这层额外的宽松织物既可在险些被缠住时顺势褪去脱身，也能反手抛用来束缚敌手。",
				"rank": 1
			},
			{
				"id": "moff_goddess_banner",
				"name": "Goddess Banner",
				"zh_name": "女神战旗",
				"kind": "system",
				"type": "System",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_limited",
						"val": 1
					}
				],
				"deployables": [
					{
						"name": "女神战旗",
						"type": "Deployable",
						"detail": "<p>消耗 1 次充能，在一处相邻空闲格中展开一面大小 1 的战旗，在周围形成爆发 2 范围的激励辉光。处于该区域内时，你与友方免疫强制移动，且不会被击倒至伏卧状态。</p>",
						"en": "Goddess Banner",
						"activation": "Quick",
						"size": 1,
						"hp": "10",
						"evasion": "5"
					}
				],
				"description": "荣耀、骄傲与所战之信念的象征。当战旗插落大地，便宣告骑士绝不再退后一步。",
				"rank": 2
			},
			{
				"id": "moff_luminary_mod",
				"name": "Luminary Mod",
				"zh_name": "辉光改装",
				"kind": "mod",
				"sp": 2,
				"allowed_types": [
					"Melee"
				],
				"restricted_sizes": [
					"Superheavy"
				],
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>应用本改装的武器获得“投掷 5”标签。在任何你投掷过应用本改装之武器的回合结束时，该武器会自动返回你手中。通常可同时以多名角色为目标的武器，以此方式投掷时只能以单一角色为目标。</p>",
				"description": "许多辉光骑士都受过副武器训练，并将其加以改装以便配合长矛使用。这些武器与使用者佩戴的护手相绑定，离手片刻后便会在一道炫目闪光中飞回掌中。",
				"rank": 2
			},
			{
				"id": "moff_vambrace_projector",
				"name": "Vambrace Projector",
				"zh_name": "护臂投射器",
				"kind": "weapon",
				"mount": "Auxiliary",
				"type": "CQB",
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
						"type": "Energy",
						"val": "2"
					}
				],
				"tags": [
					{
						"id": "tg_ap"
					},
					{
						"id": "tg_heat_self",
						"val": 1
					}
				],
				"description": "即便骑士身上最具装饰性的配件，在危急关头也能化作兵器。点缀在装甲上的礼仪光辉可沿双臂引导倾泻，洞穿最厚重装甲包裹的强敌。",
				"rank": 3
			},
			{
				"id": "moff_zelos_class_nhp",
				"name": "ZELOS-Class NHP",
				"zh_name": "泽洛斯级 NHP",
				"kind": "system",
				"type": "AI",
				"sp": 3,
				"tags": [
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_heat_self",
						"val": 3
					},
					{
						"id": "tg_ai"
					}
				],
				"effect": "<ul><li><b>亚空间折叠（Subspace Fold）</b> <i>（快速动作，3 热度（自身））</i><ul><li>直到你的下一回合结束，你陷入固定状态，并将自身周围爆发 3 范围内的空间扭曲。角色可以自由进入该区域，也可以无惩罚地向区域内发动攻击，但任何完全位于区域内的角色都无法离开——哪怕借助瞬间移动或强制移动也不行；他们会在离开该爆发范围的边缘前停下，仿佛撞上了实体物体。完全位于该区域内的角色对区域外角色发动的攻击承受 +3 难度。即使你被迫移动，该效果区域依然保持静止。</li></ul></li></ul>",
				"description": "泽洛斯级 NHP 对协助搭档满怀热忱……有时甚至热情过头，反而屡屡惹出比解决的还多的麻烦。它们极富占有欲，对任何胆敢声称凌驾于自身与驾驶员搭档关系之上的对象都会变得争强好胜、睚眦必报。\n\n要妥善驾驭一名泽洛斯级需要精明的驾驶员，因为原本预期的护盾能力从未成功显现。相反，使用者自身依然同样脆弱，却能将周围目标拖入一处几乎无法逃脱的扭曲空间口袋。这片空间的性质至今不明，它似乎不遵循任何常规物理定律——事实上有时甚至自相矛盾。泽洛斯级往往会急切怂恿驾驶员歼灭困于其中的敌人；若要求落空，它们还会闷闷不乐好一阵子。",
				"rank": 3
			}
		]
	},
	{
		"id": "ir_mf_astraea-dragon",
		"slug": "astraea-dragon",
		"name": "Astraea Mk. II “Dragon”",
		"zh_name": "阿斯特赖亚 Mk. II“龙”",
		"source": "IRIDIA",
		"origin_faction_id": "IRIDIA",
		"origin_faction": "伊瑞迪亚魔工坊",
		"base_frame_id": "ir_mf_astraea",
		"base_frame_zh": "阿斯特赖亚",
		"base_frame_en": "Astraea",
		"license_note": "隶属 阿斯特赖亚（Astraea）牌照 II · 变体骨架",
		"mechtype": [
			"Striker",
			"Defender"
		],
		"pdf_page": 21,
		"image": "assets/img/showcase/iridia/astraea-dragon.png",
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 8,
			"evasion": 8,
			"edef": 6,
			"heatcap": 8,
			"repcap": 4,
			"sensor_range": 5,
			"tech_attack": -1,
			"save": 10,
			"speed": 4,
			"sp": 5
		},
		"mounts": [
			"Aux/Aux",
			"Flex"
		],
		"traits": [
			{
				"name": "巨龙复仇",
				"en": "Wyrm's Vengeance",
				"description": "<p><b>1/轮</b>：每轮 1 次，当你使用近战攻击或 CQB 武器的远程攻击命中目标时，若该目标自你上一回合结束以来曾对你的任一友方采取过敌对动作，你可额外造成 +1d6 额外伤害。</p>"
			},
			{
				"name": "绝热防护",
				"en": "Insulated",
				"description": "<p>阿斯特赖亚免疫燃烧。</p>"
			},
			{
				"name": "烈焰之心",
				"en": "Heart of Fire",
				"description": "<p>在使用武器发动攻击前，阿斯特赖亚可选择视同该武器拥有“过度杀伤”标签来进行攻击。</p>"
			}
		],
		"core_system": {
			"name": "龙息",
			"en": "Dragon's Breath",
			"active_name": "耀目龙焰",
			"active_en": "Radiant Flames",
			"activation": "Protocol",
			"efficient": false,
			"active_effect": "<p>你的“龙息”立刻获得 3 层充能（上限 3 层）。此外，在场景剩余时间内，你的“龙息”不会以友方为目标，且你在每回合首次受到伤害时即可获得充能，而非仅限每轮首次受到伤害时。</p>",
			"description": "龙焰随驾驶员的怒火一同高涨，将一切软弱焚烧殆尽。翻涌的烈火之中，封存着他们全部的疑虑、悲伤与悔恨。\n\n巨龙唯知狂怒，唯知护佑其所守之人。直至最后一息，它绝不退让。它必将胜出，而落在它身上的每一记打击，都只会令其咆哮得更加炽烈。",
			"integrated_weapons": [
				{
					"id": "moff_dragon_integrated",
					"name": "Dragon's Breath",
					"zh_name": "龙息",
					"kind": "weapon",
					"mount": "Heavy",
					"type": "CQB",
					"tags": [
						{
							"id": "tg_knockback",
							"val": 2
						}
					],
					"profiles": [
						{
							"name": "1 层充能",
							"range": [
								{
									"type": "Cone",
									"val": 3
								}
							],
							"damage": [
								{
									"type": "Burn",
									"val": "2"
								}
							],
							"tags": [],
							"effect": "<p>本武器的武器配置取决于其当前携带的充能层数。它初始拥有 0 层充能。每轮中当你首次受到敌方角色造成的伤害时，你额外获得 1 层充能，最高 3 层。</p><p>当你至少拥有 1 层充能时，你可以使用本武器发动攻击，攻击后充能归 0。本武器的锥形范围等于 1 加上充能层数的两倍，并造成等同于充能层数两倍的燃烧伤害。充能可在场景间保留，但在完全维修时会清空。</p>"
						},
						{
							"name": "2 层充能",
							"range": [
								{
									"type": "Cone",
									"val": 5
								}
							],
							"damage": [
								{
									"type": "Burn",
									"val": "4"
								}
							],
							"tags": [],
							"effect": "<p>本武器的武器配置取决于其当前携带的充能层数。它初始拥有 0 层充能。每轮中当你首次受到敌方角色造成的伤害时，你额外获得 1 层充能，最高 3 层。</p><p>当你至少拥有 1 层充能时，你可以使用本武器发动攻击，攻击后充能归 0。本武器的锥形范围等于 1 加上充能层数的两倍，并造成等同于充能层数两倍的燃烧伤害。充能可在场景间保留，但在完全维修时会清空。</p>"
						},
						{
							"name": "3 层充能",
							"range": [
								{
									"type": "Cone",
									"val": 7
								}
							],
							"damage": [
								{
									"type": "Burn",
									"val": "6"
								}
							],
							"tags": [],
							"effect": "<p>本武器的武器配置取决于其当前携带的充能层数。它初始拥有 0 层充能。每轮中当你首次受到敌方角色造成的伤害时，你额外获得 1 层充能，最高 3 层。</p><p>当你至少拥有 1 层充能时，你可以使用本武器发动攻击，攻击后充能归 0。本武器的锥形范围等于 1 加上充能层数的两倍，并造成等同于充能层数两倍的燃烧伤害。充能可在场景间保留，但在完全维修时会清空。</p>"
						}
					]
				}
			]
		},
		"description": "阿斯特赖亚是伊瑞迪亚机甲的门面，同样重要的是，它也是辉光骑士团及其所代表的一切美德的象征。持盾执矛的剪影堪称经典，缭绕骨架周身的能量力场更是补全了正统英雄的完美画卷。\n\n因此，当有驾驶员开始拆除其中部分组件时，立刻遭到了强烈反弹。不管这些驾驶员是否隶属骑士团，也不管他们是否对原设计怀有同等感情，这种做法都被视为离经叛道。部分驾驶员最终选择了妥协，但仍有不少人一意孤行。于是，“龙”便在争议的烈火中诞生了。\n\n尽管某些笃信阿斯特赖亚理念的人会因自认再也配不上崇高标准而改用“龙”，但它最初其实纯粹出于实用考量。阿斯特赖亚固然可靠，对部分驾驶员而言却往往不够具有侵略性。这些更崇尚主动出击的守护者为骨架加装了更多武器，还将护盾发生器重新校准为在受击时为内建武器充能。这是个危险的抉择，却毫无疑问行之有效——逆境只会令他们愈战愈强。\n\n由于这些在伊瑞迪亚本土引发的微妙联想，“龙”在星外驾驶员中反而大受欢迎得多。在星球本土，人们很少用“龙”来称呼这套改装；在伊瑞迪亚人口中，它几乎总是被称为“迷途者”，或者更常见地——“失信者”。\n\n然而，这份骂名被他们沉默地扛了下来。无论化作何种形态，驾驶阿斯特赖亚都意味着肩负重任——尽管并非人人都认真对待，但仍有许多人铭记于心。被守护者如何看待这条恶龙并不重要，到头来，真正重要的唯有他们平安无恙。"
	},
	{
		"id": "ir_mf_enyo",
		"slug": "enyo",
		"name": "Enyo",
		"zh_name": "厄倪俄",
		"source": "IRIDIA",
		"origin_faction_id": "IRIDIA",
		"origin_faction": "伊瑞迪亚魔工坊",
		"license_note": "伊瑞迪亚魔工坊 · 独立 I–III 级牌照骨架",
		"mechtype": [
			"Striker"
		],
		"pdf_page": 23,
		"image": "assets/img/showcase/iridia/enyo.png",
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 10,
			"evasion": 8,
			"edef": 6,
			"heatcap": 6,
			"repcap": 5,
			"sensor_range": 8,
			"tech_attack": 1,
			"save": 11,
			"speed": 4,
			"sp": 6
		},
		"mounts": [
			"Flex",
			"Flex",
			"Heavy"
		],
		"traits": [
			{
				"name": "棋逢对手",
				"en": "A Worthy Fight",
				"description": "<p>每轮 1 次，当你对射程 8 内一名自你上一回合结束以来曾攻击过你的目标进行攻击掷骰时，你可以重掷该骰，但必须采用第二次的结果。</p>"
			},
			{
				"name": "不息狂怒",
				"en": "Enduring Rage",
				"description": "<p>每场景 1 次，当你在结构伤害表或过热表上掷骰时，你可以无视本次掷骰结果。若你如此做，超出触发本次结构伤害或压力伤害所需数值的剩余伤害或热度均被无视。</p>"
			}
		],
		"core_system": {
			"name": "身心反馈诱导器",
			"en": "Psychosomatic Feedback Inducer",
			"active_name": "煽动暴戾",
			"active_en": "Inflame Violence",
			"activation": "Quick",
			"efficient": false,
			"active_effect": "<p>爆发 3 范围内的所有敌方角色直至场景结束前均陷入可怕的狂怒。受此效果影响期间，目标的友方也能触发目标的守望；此外，受影响角色只要能够发动守望，就必须发动守望。</p><p>受影响角色可在其回合结束时进行一次工程豁免，成功则结束此效果。若其进行该豁免时，自其上一回合结束以来曾经使用过守望，则该豁免承受 +1 难度。</p>",
			"description": "理论上，这是一套连接驾驶员与骨架的神经链结，旨在帮助驾驶员适应战场的残酷恐怖。遗憾的是，它的实际运作并未完全如预期那般。\n\n相反，驾驶员的情绪会不断回馈至自身，直至系统最终过载，骤然冲击周围的所有参战者直到自身烧毁。奇怪的是，那些选择驾驶厄倪俄的人似乎对此毫不介意。"
		},
		"description": "厄倪俄是从魔工坊熔炉中诞生的第二台伊瑞迪亚骨架。与阿斯特赖亚的防御造诣——以及后续骨架所强调的团队协作与配合——截然相反，厄倪俄的设计初衷别无他物，唯有杀戮。\n\n这台高效而残暴的杀戮机器令绝大多数目睹它的伊瑞迪亚人惊恐不已，因为它与他们所信奉的一切背道而驰。就连赫斯提亚本人似乎也觉得它有些过火，因为此后祂再未创造过哪怕略微相似的设计。\n\n当然，些许顾虑并未阻止祂继续将其投入生产。厄倪俄在某些战役中实在太过关键，其驾驶员的凶狠残酷与联盟对伊瑞迪亚人的预期大相径庭。它为这颗星球挣得了一线生机……但几乎无人乐见这一事实。但凡能由其他任何理由换来僵局，人们都会更愿意接受。\n\n唯有厄倪俄的驾驶员本身是这种普遍情绪的例外。伊瑞迪亚上存在着这样一小群人，他们暗中反感赫斯提亚的影响，而正是这些人最容易被这台骨架所吸引。对他们而言，厄倪俄象征着挣脱赫斯提亚束缚的自由（即便他们并未清醒地意识到这一点），象征着力量。它让他们得以将内心压抑的原始冲动疏导出来，化作他们眼中派得上用场的力量。\n\n也正因这些意味深长的象征，厄倪俄至今仍在生产，尽管产量已大幅缩减。它毫无疑问是一件战争兵器，却也是某些驾驶员最趁手的兵器。它永远令人隐隐不安，但只要引导得当，其毁灭力便无与伦比。",
		"license_gear": [
			{
				"id": "moff_energy_talons",
				"name": "Energy Talons",
				"zh_name": "能量利爪",
				"kind": "weapon",
				"mount": "Main",
				"type": "Melee",
				"range": [
					{
						"type": "Threat",
						"val": 2
					}
				],
				"damage": [
					{
						"type": "Energy",
						"val": "1d3+1"
					}
				],
				"tags": [
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_ap"
					}
				],
				"on_crit": "你的目标必须进行一次机体豁免。失败时，目标陷入离散状态，直到其稳住阵脚。",
				"description": "没有什么比撕开敌人的原始触感更令人血脉偾张。感受脉搏在血管中狂跳，生生扯碎他们的装甲，凝视他们眼中的恐惧……",
				"rank": 1
			},
			{
				"id": "moff_ablative_weaponry",
				"name": "Ablative Weaponry",
				"zh_name": "烧蚀备武",
				"kind": "system",
				"type": "System",
				"sp": 1,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>每当你即将损毁某个挂载位上的一件或多件武器时，你可以改为损毁本系统。</p>",
				"description": "为琳琅满目的武装层层加码的冗余备份。即便机甲零部件在周遭接连炸飞，唯一要紧的依然是能够继续大开杀戒。",
				"rank": 1
			},
			{
				"id": "moff_gravimetric_snare",
				"name": "Gravimetric Snare",
				"zh_name": "重力罗网",
				"kind": "system",
				"type": "System",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>当你成功冲撞一名已经处于伏卧状态的角色时，你可以使其陷入固定状态，持续至其下一回合结束。此效果每场景对每名角色只能使用 1 次。</p>",
				"description": "一种接触触发式脉冲，能在瞬间骤增重力效应。遗憾的是，目标必须本就失去平衡才能奏效，否则对方轻而易举就能稳住身形加以抵消。",
				"rank": 2
			},
			{
				"id": "moff_neural_loop",
				"name": "Neural Loop",
				"zh_name": "神经回环",
				"kind": "system",
				"type": "Tech",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"actions": [
					{
						"name": "孤立强敌",
						"activation": "Invade",
						"detail": "<p>目标必须是敌方角色。若在目标的下一回合结束时，其与任何同阵营的机甲角色相邻，你可以承受 2 点热度，并与一名与目标相邻的敌方机甲角色互换位置，两名角色各自瞬间移动至对方的位置。角色只能被互换至其正常情况下能够站立或移动进入的格子（例如不会飞行的角色不能被互换至半空）。若任一被互换角色没有可用的空闲格容纳，则此移动失败。</p>",
						"en": "Isolate Foe"
					},
					{
						"name": "强迫决斗",
						"activation": "Invade",
						"detail": "<p>目标发动的任何未包含你在内的攻击均承受 +1 难度。每当目标回合结束时，该效果额外增加 +1 难度，最高累计至 +3 难度。目标可在其回合结束时进行一次系统豁免以结束此效果；此外，若此效果被施加到新目标身上，或你在任意自己的回合结束时未曾对该目标进行过攻击掷骰或迫使其进行豁免，此效果也会自动结束。</p>",
						"en": "Compel Combat"
					}
				],
				"description": "伸出手去轻触他们的心智……这并不痛，无论对他们还是对你都是如此。但你能借此确信，无论他们逃向何方，你都清楚该往哪里追猎。赐予他们这份礼物，这份沉醉于厮杀中的荣耀吧。因为你与他们已然紧密相系——至少在此刻如此。",
				"rank": 2
			},
			{
				"id": "moff_magma_hammer",
				"name": "Magma Hammer",
				"zh_name": "熔岩战锤",
				"kind": "weapon",
				"mount": "Heavy",
				"type": "Melee",
				"range": [
					{
						"type": "Threat",
						"val": 2
					}
				],
				"damage": [
					{
						"type": "Explosive",
						"val": "3d6"
					}
				],
				"tags": [
					{
						"id": "tg_inaccurate"
					},
					{
						"id": "tg_overkill"
					},
					{
						"id": "tg_ap"
					},
					{
						"id": "tg_heat_self",
						"val": 1
					}
				],
				"on_hit": "若“过度杀伤”导致本武器至少重掷了一枚骰子，或本武器造成了最大伤害，目标同时承受 2 点热度。",
				"effect": "<p>本武器对物体、掩护、地形及环境造成 50 点穿甲爆炸伤害。</p>",
				"description": "感受你心脏的擂动、罪孽的分量与怒火的灼热。敌人将在你脚下粉身碎骨，而你也将燃尽自己的灵魂。这便是这份绝妙礼物的代价。但到最后，你根本不会在意——或许你现在早已不在意了。",
				"rank": 3
			},
			{
				"id": "moff_interposition_lock",
				"name": "Interposition Lock",
				"zh_name": "换位锁制",
				"kind": "system",
				"type": "System",
				"sp": 3,
				"tags": [
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_limited",
						"val": 2
					}
				],
				"effect": "<p>每轮 1 次，当你在擒拿状态下受到近战或远程攻击的伤害时，你可以消耗 1 次充能，迫使同一擒拿中的另一名角色自行选择进行一次机体豁免或敏捷豁免。豁免失败时，在结算装甲与抗性之前，由对方承受该次攻击一半的伤害，你承受剩余部分。豁免成功时，你返还此次消耗的充能。</p><p>你无法针对当前正与你处于擒拿状态的角色发动的攻击触发本系统。</p>",
				"description": "即便搭载了先进的瞄准系统，近战交锋依旧混乱不堪。你的机甲专门针对这一点加以调校，好强迫敌人替你挡下原本瞄准你的攻击。",
				"rank": 3
			}
		]
	},
	{
		"id": "ir_mf_enyo-wrathborn",
		"slug": "enyo-wrathborn",
		"name": "Enyo Mk. II “Wrathborn”",
		"zh_name": "厄倪俄 Mk. II“怒裔”",
		"source": "IRIDIA",
		"origin_faction_id": "IRIDIA",
		"origin_faction": "伊瑞迪亚魔工坊",
		"base_frame_id": "ir_mf_enyo",
		"base_frame_zh": "厄倪俄",
		"base_frame_en": "Enyo",
		"license_note": "隶属 厄倪俄（Enyo）牌照 II · 变体骨架",
		"mechtype": [
			"Striker"
		],
		"pdf_page": 26,
		"image": "assets/img/showcase/iridia/enyo-wrathborn.jpg",
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 14,
			"evasion": 8,
			"edef": 8,
			"heatcap": 6,
			"repcap": 2,
			"sensor_range": 8,
			"tech_attack": 1,
			"save": 11,
			"speed": 4,
			"sp": 5
		},
		"mounts": [
			"Main",
			"Main",
			"Heavy"
		],
		"traits": [
			{
				"name": "破阵突袭",
				"en": "Smash Through",
				"description": "<p><b>1/轮</b>：每轮 1 次，当你以近战攻击命中目标时，你在目标下一回合开始前对该目标发动的下一次冲撞获得 +1 准度与 +2 击退。该次冲撞无需与目标相邻，只要目标位于你 3 格内即可发动。</p>"
			},
			{
				"name": "百战坚韧",
				"en": "Battleforged Tenacity",
				"description": "<p>每当你进行结构伤害检定或过热检定时，你可将初始掷骰中自选的一枚 d6 骰面数值加 1。若本次检定中的所有骰子均已为 6，则你改为不会因本次检定而陷入受损状态。</p>"
			},
			{
				"name": "共鸣修复",
				"en": "Resonant Recovery",
				"description": "<p>每次任务 3 次，当你休整时，你可以不消耗维修次数来修复一件武器或系统。</p>"
			}
		],
		"core_system": {
			"name": "反应堆过载超驰",
			"en": "Reactor Surge Override",
			"active_name": "狂暴肆虐",
			"active_en": "Rampage",
			"activation": "Free",
			"efficient": false,
			"active_effect": "<p>承受 1 点结构伤害、1 点压力伤害，或两者皆受。不会因此次伤害在任何伤害表上进行掷骰。</p><p>若你选择承受结构伤害，你恢复全部 HP，并获得等同于最大 HP 一半的护盾。</p><p>若你选择承受压力伤害，你清除全部热度，并将你的超限计数器降低两级（1d6+4 变为 1d3，1d6 或 1d3 变为 1）。</p>",
			"description": "置身激战之中，血肉与钢铁几乎毫无二致。而对置自身安危于度外之人而言，逼迫机械超越极限便如同压榨自己的躯体一般自然。\n\n当超驰系统启动时，它犹如一针毁灭性的肾上腺素：以牺牲局部零件为代价成就整体，将澎湃能量倾注至真正需要之处。",
			"passive_name": "肾上腺素飙升",
			"passive_en": "Adrenaline Rush",
			"passive_effect": "<p>每当你使用近战武器命中时，你可以损毁该武器，以造成其可能造成的最大伤害与最大额外伤害。</p><p>每当你因敌方来源承受伤害或热度时，你可以损毁一项系统，以获得对该效果所造成全部伤害与热度的抗性。</p>"
		},
		"description": "神经框架是厄倪俄最核心的部件，它令骨架与驾驶员融为一体，同时在理论上充当一道缓冲屏障，缓解化身活体兵器的精神冲击。遗憾的是，长期接入神经框架可能会导致其顺着特定驾驶员的大脑结构发生畸变。\n\n这不仅会导致该骨架若不彻底更换神经框架便再也无法交由他人驾驶，似乎还会影响驾驶员本身，使其难以分辨自己与机械之间的界限。那些开始向这一程度退化的机体——尽管并非总是不可逆转——通常被称为“怒裔”。\n\n与厄倪俄相关的大多数问题一样，唯独驾驶员自己对此毫不在意。虽说仍有不少人遵守魔工坊严格限制累计接入时长的禁令，但相当一部分人根本置若罔闻。\n\n事实上，近来从协作实战战术学院的殿堂中流出了一套针对厄倪俄骨架的改装方案。它不仅切除了神经框架中设置的安全限制，更主动鼓励这种深度融合。在施行此改装的人眼中，这种看似自我毁灭的行为恰恰是驾驶员应有的终极形态——人性与战士两面合二为一的真正统一，借此缔造出完美的战斗存在。\n\n值得庆幸的是，这类个体并不算常见，但这仍令魔工坊深感忧虑。厄倪俄本就是一件危险的利器，而此举更是撤去了最后几道保险。但这项技术已经流落世间，再也无法收回。"
	},
	{
		"id": "ir_mf_epione",
		"slug": "epione",
		"name": "Epione",
		"zh_name": "埃庇俄涅",
		"source": "IRIDIA",
		"origin_faction_id": "IRIDIA",
		"origin_faction": "伊瑞迪亚魔工坊",
		"license_note": "伊瑞迪亚魔工坊 · 独立 I–III 级牌照骨架",
		"mechtype": [
			"Artillery",
			"Support"
		],
		"pdf_page": 28,
		"image": "assets/img/showcase/iridia/epione.png",
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 8,
			"evasion": 7,
			"edef": 8,
			"heatcap": 6,
			"repcap": 4,
			"sensor_range": 15,
			"tech_attack": -1,
			"save": 10,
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
				"name": "弥散光束",
				"en": "Diffusion Beam",
				"description": "<p><b>1/轮</b>：每轮 1 次，当你使用任意远程武器打出暴击时，目标射程 5 内的一名友方角色获得 3 点护盾。</p>"
			},
			{
				"name": "护盾抑火",
				"en": "Shielded Fire",
				"description": "<p>埃庇俄涅对友方角色仅造成一半的伤害、热度与燃烧。</p>"
			},
			{
				"name": "守护凝视",
				"en": "Protective Gaze",
				"description": "<p>每当位于你感应范围与视线内的一名友方角色执行脱离时，该角色可获得 3 点护盾。</p>"
			}
		],
		"core_system": {
			"name": "投射光耀遏制庇护",
			"en": "Projection Luminant Containment Aegis",
			"active_name": "绝对遏制",
			"active_en": "Absolute Containment",
			"activation": "Protocol",
			"efficient": false,
			"active_effect": "<p>直到场景结束，埃庇俄涅的武器进入完全防护状态。友方免疫来自埃庇俄涅的所有远程攻击；相反，每当友方被埃庇俄涅的远程攻击纳入目标时，他们可清除一项受损、缓慢或锁定状态（须非由其自身系统、特性等引发）。</p><p>此外，埃庇俄涅的“弥散光束”特性不再受限于每轮 1 次，而是每当使用远程武器打出暴击时均可触发。</p>",
			"description": "埃庇俄涅配备了一套强大的护盾系统，但它并非用来防护底盘，而是专门用于约束自身武器火力。这套系统不仅能在倾泻饱和火力时压低附带损伤，经过恰当调谐后还能保护附近的友军部队。\n\n尽管该系统并不完美，但可在短时间内大幅增幅，提供无与伦比的防护。战场可以彻底沐浴在埃庇俄涅的炮火之下，而它的友军则能毫发无损地走出火海——甚至可能略微振奋几分。"
		},
		"description": "埃庇俄涅是阿尔忒弥斯底盘的新一代迭代型号，也是首次尝试在赫斯提亚的技术基础上推陈出新并取得半数成功的结晶。前代机型那套彼此串连的武器系统被更为稳定的核心取代，足以驾驭更重型的火力，而小型化的骨架则大大提升了它的部署灵活性。\n\n虽然不再拥有阿尔忒弥斯那般庞大的威压感，但埃庇俄涅带来了护盾技术的长足进步——只不过这套护盾并非朝外保护骨架自身，而是向内约束其武器火力。这道精准导向的护盾让埃庇俄涅得以对整片区域倾泻饱和火力，同时大幅降低误伤友军的风险；若屏障参数测算得当，甚至还能为友军留下一层余留护盾。\n\n埃庇俄涅作为战场中枢支援者的定位，近来在与珀耳塞福涅协同抗击清算军纳米机械的战役中得到了充分展现。事实证明这是一套行之有效的组合，两款骨架的驾驶员也因英勇奋战而广受赞誉。\n\n尽管这台骨架在魔工坊的谱系中颇为另类——此前的大多数机甲都依赖精准打击战术而非大范围火力覆盖——但它的广受欢迎也引发了人们的思索：这是否预示着伊瑞迪亚机甲设计新时代的开启？许多人不禁怀疑，打开这般毁灭力量的潘多拉魔盒究竟是否明智。毕竟，厄倪俄早已证明：一旦某种造物被放归荒野，你未必总能掌控它带来的后果。",
		"license_gear": [
			{
				"id": "moff_saturation_projector",
				"name": "Saturation Projector",
				"zh_name": "饱和投射炮",
				"kind": "weapon",
				"mount": "Main",
				"type": "Launcher",
				"range": [
					{
						"type": "Range",
						"val": 10
					},
					{
						"type": "Blast",
						"val": 2
					}
				],
				"damage": [
					{
						"type": "Energy",
						"val": "1d3+1"
					}
				],
				"tags": [
					{
						"id": "tg_ordnance"
					}
				],
				"description": "作为早期型号“璀璨辉光”激光武器的演进版，饱和投射炮牺牲了单点伤害，换取对整片战场的覆盖打击。然而，如何彻底复现“璀璨辉光”的选择性识别能力至今尚未破解，因此使用时必须更加小心谨慎。",
				"rank": 1
			},
			{
				"id": "moff_sanctuary_drone",
				"name": "Sanctuary Drone",
				"zh_name": "庇护无人机",
				"kind": "system",
				"type": "Drone",
				"sp": 2,
				"tags": [
					{
						"id": "tg_invisible"
					},
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>这台防护无人机可被部署至感应范围与视线内的一处空闲格，并在周围散发爆发 2 范围的力场。处于该力场内时，友方角色可以快速动作执行脱离。</p><p>你可以快速动作将这台无人机重新部署至感应范围内的另一处格子，或将其召回。</p>",
				"deployables": [
					{
						"name": "庇护无人机",
						"type": "Drone",
						"detail": "<p>这台防护无人机可被部署至感应范围与视线内的一处格子，并在周围散发爆发 2 范围的力场。处于该力场内时，友方角色可以快速动作执行脱离。</p>",
						"en": "Sanctuary Drone",
						"activation": "Quick",
						"size": 0.5,
						"hp": "5",
						"evasion": "10",
						"edef": "10"
					}
				],
				"description": "庇护无人机能向友军投射持续时间有限的护盾。这种护盾通常不足以拦截敌方火力，但与机甲遥测数据联结后，便可在重新部署阵位的起手瞬间激活屏障。虽然这份防护转瞬即逝，却足以让驾驶员在寻找突破口时少几分顾忌。",
				"rank": 1
			},
			{
				"id": "moff_stasis_blaster",
				"name": "Stasis Blaster",
				"zh_name": "静滞爆能炮",
				"kind": "weapon",
				"mount": "Heavy",
				"type": "Cannon",
				"range": [
					{
						"type": "Range",
						"val": 15
					},
					{
						"type": "Blast",
						"val": 2
					}
				],
				"damage": [
					{
						"type": "Energy",
						"val": "1d6+1"
					}
				],
				"tags": [
					{
						"id": "tg_ordnance"
					},
					{
						"id": "tg_loading"
					}
				],
				"on_attack": "攻击后，该溅射区域化作一处持续至使用者下一回合开始的力场区域。源自完全处于该区域外部之角色的攻击与其他效果，无法影响完全处于该区域内部的角色，反之亦然。移动不受阻碍，且该区域不会影响由外部角色射向其他外部角色、仅途径此区域的攻击。",
				"description": "静滞爆能炮会瞬间造出一团急剧膨胀的破碎时空泡。经过片刻湍流后，气泡内部趋于稳定，但外缘仍保留着一层断裂隔膜。像机甲这般庞大的物体能够畅通无阻地硬闯穿过，武器火力却无从穿透。",
				"rank": 2
			},
			{
				"id": "moff_glacis_payload",
				"name": "Glacis Payload",
				"zh_name": "斜堤载荷",
				"kind": "mod",
				"sp": 2,
				"allowed_types": [
					"CQB",
					"Rifle",
					"Launcher",
					"Cannon",
					"Nexus"
				],
				"tags": [
					{
						"id": "tg_limited",
						"val": 2
					},
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>选择一件远程武器：当你使用该武器发动攻击时，你可以自由动作消耗 1 次充能，以任意一名本将被该攻击纳入目标的角色所占的任意一格为中心，创造一处溅射 2 区域。该溅射区域持续至你的下一回合开始。</p><p>至少部分位于该溅射区域内的友方角色免疫来自非攻击掷骰之敌方效果的伤害、热度、燃烧与状态。本效果既不会清除也不会压制已有状态，仅阻止施加新的状态。</p>",
				"description": "斜堤投射能将一小片战场短暂重置回净零态，让使用者的友军得以在其庇护下自信推进。",
				"rank": 2
			},
			{
				"id": "moff_prism_refractor",
				"name": "Prism Refractor",
				"zh_name": "棱镜折射炮",
				"kind": "weapon",
				"mount": "Superheavy",
				"type": "Rifle",
				"range": [
					{
						"type": "Line",
						"val": 6
					}
				],
				"damage": [
					{
						"type": "Energy",
						"val": "2d6"
					}
				],
				"tags": [
					{
						"id": "tg_ordnance"
					},
					{
						"id": "tg_smart"
					},
					{
						"id": "tg_seeking"
					},
					{
						"id": "tg_heat_self",
						"val": 2
					}
				],
				"effect": "<p>使用本武器发动的攻击会生成三段线形 6 区域。第一段照常自使用者处绘出，第二段自第一段末端绘出，第三段自第二段末端绘出。后续各段可自起点向任意方向延伸，但不得与先前任一段线形区域重叠。所有线形绘出完毕后结算本次攻击——无论一名角色被多少段线形触及，其都只会被作为目标攻击一次。</p>",
				"description": "棱镜折射炮内置了一枚令光线行为极为反常的晶体碎片：光束会折角偏转、洞穿万物，随后又毫无规律可循地戛然而止。请务必确保配套瞄准程序已更新至最新版本，以优化战场火控解算并降低友军误伤概率（包括但不限于误击自身）。",
				"rank": 3
			},
			{
				"id": "moff_recall_gate",
				"name": "Recall Gate",
				"zh_name": "召回之门",
				"kind": "system",
				"type": "System",
				"sp": 3,
				"tags": [
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_limited",
						"val": 2
					}
				],
				"effect": "<p>当你以远程武器将一名友方纳入目标时，你可以消耗 1 次充能。若你如此做，在攻击发生前将该目标瞬间移动至与你相邻的一处空闲格，且本次攻击不再对其结算。</p>",
				"description": "召回之门融合了现有数据库中的裂隙与跨跃技术原理，虽造价昂贵且烧毁极快，但确有奇效。它借助瞄准数据与目标自身系统投射出一道微型裂隙，将其接入内置跨跃接收器。整个过程毫无痛楚，不过可能会引起短暂的定向紊乱。",
				"rank": 3
			}
		]
	},
	{
		"id": "ir_mf_ersa",
		"slug": "ersa",
		"name": "Ersa",
		"zh_name": "埃尔萨",
		"source": "IRIDIA",
		"origin_faction_id": "IRIDIA",
		"origin_faction": "伊瑞迪亚魔工坊",
		"license_note": "伊瑞迪亚魔工坊 · 独立 I–III 级牌照骨架",
		"mechtype": [
			"Controller"
		],
		"pdf_page": 31,
		"image": "assets/img/showcase/iridia/ersa.png",
		"stats": {
			"size": 0.5,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 6,
			"evasion": 10,
			"edef": 10,
			"heatcap": 6,
			"repcap": 3,
			"sensor_range": 8,
			"tech_attack": 1,
			"save": 10,
			"speed": 5,
			"sp": 8
		},
		"mounts": [
			"Main/Aux"
		],
		"traits": [
			{
				"name": "远程展开",
				"en": "Remote Deployment",
				"description": "<p>带有“可展开物”标签的系统可在感应范围内放置，无需受限于其原本的部署距离。其他限制条件依然适用。</p>"
			},
			{
				"name": "巧构代承",
				"en": "Interpose Artifice",
				"description": "<p>每轮 1 次，当埃尔萨位于某件可展开物射程 3 内且被一次造成伤害的攻击命中时，埃尔萨可以反应改为由该可展开物承受此次命中。</p><ul><li><b>附带动作 · 巧构代承（Interpose Artifice）</b> <i>（反应，1/轮）</i>：<b>触发</b>：你位于某件可展开物射程 3 内，且被一次造成伤害的攻击命中。；改为由该可展开物承受本次攻击命中。</li></ul>"
			}
		],
		"core_system": {
			"name": "巧构重构模组",
			"en": "Artifice Redesign Module",
			"active_name": "构体流变",
			"active_en": "Edifice Flux",
			"activation": "Protocol",
			"efficient": true,
			"active_effect": "<p>感应范围内所有带有“可展开物”或“无人机”标签的物体或角色，均可按“建筑重排”的方式重新部署。</p><p>所有重新部署完成后，你可以自由动作激活一项带有“可展开物”标签的系统，或者选择感应范围内的一件可展开物或无人机，将其从战场上移除。</p>",
			"description": "在这台机甲的核心深处，一台计算机正时刻对周遭环境进行推演模拟，规划制造机如何重塑并调度各类物质。\n\n在瞬息万变的战斗中，由于缺乏充裕的时间与架设条件，其潜能多少受到掣肘；但凡未被死死固定的物件，都能被它轻而易举地移形换位。\n\n……而凡是能被创造之物，亦能被摧毁。",
			"passive_name": "建筑重排",
			"passive_en": "Architectural Reformat",
			"passive_effect": "<p>获得“建筑重排”快速动作。</p>",
			"passive_actions": [
				{
					"name": "建筑重排",
					"en": "Architectural Reformat",
					"activation": "Quick",
					"detail": "<p>选择感应范围内一件带有“可展开物”或“无人机”标签的物体或角色（即使其属于敌方角色）。将其重新部署至感应范围内的其他任意空闲且有效的格子中。</p>"
				}
			]
		},
		"description": "埃尔萨是魔工坊最接近正统民用骨架的机型，最初专为协助重塑战场地形以利于赫斯提亚部队作战而设计。由于它既擅长工程建设，又融合了诸多民用技术的改良成果，埃尔萨在战后重建工作中成了随处可见的身影。在伊瑞迪亚人眼中，与其说它是战斗机器，不如说它是和平的缔造者。\n\n当然，这种印象并不完全准确。尽管武装单薄，埃尔萨在将敌人驱赶进友军射界方面价值连城，同样也善于凭这套手段提供机动通道并将躲藏之敌逼出掩体。只不过公众往往对此一无所知，或者干脆视而不见。\n\n颇具讽刺意味的是，正因为其性能酷似民用机甲，它反而成了魔工坊的重点出口机型之一——而且常常在运送途中恰好“遗失”给忘恩者或其他为独立而战的势力。这既提供了一定程度的可推诿空间（哪怕“魔工坊出品”这一事实本身恐怕就会招来不少质疑），又赋予了对方极其实用的战力。\n\n无论是否出于军事用途，埃尔萨驾驶员向来以打造愈发精巧复杂的建筑造型闻名——从城镇里的楼宇，到野外就地取材堆砌的石构与雪雕。有些枪骑兵甚至会在激战正酣时互相较劲，比拼更大胆的建筑塑形，完全无视混乱战场正是抽调算力追求美观的最糟时机。其他驾驶员对此并不买账，往往斥其为愚蠢的冒险；但乐此不疲的竞争者压根不在乎。这是关乎原则的较量——把骨架推向极限，只不过他们的极限与常人大不相同。",
		"license_gear": [
			{
				"id": "moff_quickprint_fabricator",
				"name": "Quickprint Fabricator",
				"zh_name": "速印制造机",
				"kind": "system",
				"type": "System",
				"sp": 2,
				"deployables": [
					{
						"name": "速印立方体 I 型",
						"type": "Deployable",
						"detail": "<p>本系统可以快速动作使用以展开一个速印立方体 I 型，或以完整动作使用以展开一个速印立方体 II 型。该立方体是一件物体，按其大小照常提供重掩护并阻挡视线。</p><p>无论选择何种动作消耗，立方体都会即时速印并展开在相邻的空闲格中。若你创造了新的立方体（无论大小），旧的立方体将随之崩解。</p>",
						"en": "Quickprint Cube I",
						"activation": "Quick",
						"size": 1,
						"hp": "10",
						"evasion": "5"
					},
					{
						"name": "速印立方体 II 型",
						"type": "Deployable",
						"detail": "<p>本系统可以快速动作使用以展开一个速印立方体 I 型，或以完整动作使用以展开一个速印立方体 II 型。该立方体是一件物体，按其大小照常提供重掩护并阻挡视线。</p><p>无论选择何种动作消耗，立方体都会即时速印并展开在相邻的空闲格中。若你创造了新的立方体（无论大小），旧的立方体将随之崩解。</p>",
						"en": "Quickprint Cube II",
						"activation": "Full",
						"size": 2,
						"hp": "20",
						"evasion": "5"
					}
				],
				"description": "在更为和平的岁月里，这项技术用于为节庆等盛典搭建临时装饰。战火中仓促速印出的笨拙工事虽然毫无匠心与美感可言，但在提供掩护方面却颇为管用。",
				"rank": 1
			},
			{
				"id": "moff_terrain_formatter",
				"name": "Terrain Formatter",
				"zh_name": "地形整塑仪",
				"kind": "system",
				"type": "System",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"actions": [
					{
						"name": "液化地表",
						"activation": "Invade",
						"detail": "<p>以目标为中心爆发 2 范围内的区域变为困难地形，持续至场景结束，或直到再次使用本选项。即使目标移动，此区域依然保持静止。</p>",
						"en": "Liquify Earth"
					},
					{
						"name": "地动震颤",
						"activation": "Invade",
						"detail": "<p>目标被击倒至伏卧状态。</p>",
						"en": "Tremor"
					}
				],
				"description": "只要工具趁手，连大地本身也如陶土般任人揉捏。将其用于战争，或许好比挥舞铁锹作武器——笨拙粗陋，也绝非原本的设计初衷——但只要用得其法，一把铁锹照样能造成可观的破坏……",
				"rank": 1
			},
			{
				"id": "moff_swarm_projector",
				"name": "Swarm Projector",
				"zh_name": "集群投射器",
				"kind": "weapon",
				"mount": "Main",
				"type": "Launcher",
				"range": [
					{
						"type": "Range",
						"val": 5
					}
				],
				"damage": [
					{
						"type": "Explosive",
						"val": "3"
					}
				],
				"tags": [
					{
						"id": "tg_seeking"
					},
					{
						"id": "tg_smart"
					},
					{
						"id": "tg_inaccurate"
					}
				],
				"effect": "<p>若目标身处轻掩护区域内，或与一件提供重掩护的物体相邻，本武器改为造成 1d6+3 点动能伤害并获得“可靠 3”标签。</p>",
				"description": "专为近距巷战设计，在那里敌人极易依托掩护与其他障碍物周旋。武器会分析地形中的薄弱点，令弹药载荷将遮蔽目标的障碍震碎，化作漫天激射的破片。",
				"rank": 2
			},
			{
				"id": "moff_inertia_pylon",
				"name": "Inertia Pylon",
				"zh_name": "惯性塔桩",
				"kind": "system",
				"type": "System",
				"sp": 3,
				"tags": [
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_limited",
						"val": 2
					}
				],
				"deployables": [
					{
						"name": "惯性塔桩",
						"type": "Deployable",
						"detail": "<p>消耗 1 次充能，在一处相邻空闲格中展开一座大小 1 的塔桩。塔桩获得 3 枚惯性标记。当塔桩拥有惯性标记时，你可以反应执行以下效果：</p><ul><li>当一名角色在塔桩 3 格内结束回合时，你可以消耗 1 枚惯性标记，将其向任意方向推动 2 格。</li></ul><ul><li>当一名位于塔桩 3 格内的角色被推开、拉近或击退时，你可以消耗 1 枚惯性标记，将移动距离增加或减少 3 格（最低减至 0）。</li></ul>",
						"en": "Inertia Pylon",
						"activation": "Quick",
						"size": 1,
						"hp": "10",
						"evasion": "5"
					}
				],
				"description": "惯性塔桩最初是作为高危地带的安全措施而设计的，但被轻而易举地改作军用。尽管本身毫无杀伤力，它们却在主导战局流向方面大有裨益。",
				"rank": 2
			},
			{
				"id": "moff_transwarp_system",
				"name": "Transwarp System",
				"zh_name": "跨跃系统",
				"kind": "system",
				"type": "System",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_limited",
						"val": 2
					}
				],
				"deployables": [
					{
						"name": "跃迁发生器",
						"type": "Deployable",
						"detail": "<p>消耗 1 次充能，在一处相邻空闲格中展开一座大小 1 的跃迁发生器。该发生器对所有伤害具有抗性。尽管它占据一格空间，角色仍可进入发生器所在的格子，但不可停留在其中。</p><p>你或友方角色进入发生器所在格时，可被瞬间移动至射程 5 内的任意位置，或者你也可选择将其瞬间移动至地图上任意另一座已展开之发生器相邻的一处空闲格，无视距离。敌方角色则需进行一次工程豁免；失败时，其承受 1d6 点穿甲能量伤害，且你可如同对待友方般将其瞬间移动。成功时，对方改为可自行选择瞬间移动至射程 5 内的任意位置。由发生器引发的任何移动均视为强制移动。</p>",
						"en": "Warp Generator",
						"activation": "Quick",
						"size": 1,
						"hp": "10",
						"evasion": "5"
					}
				],
				"description": "高度实验性的装置。理论上，这项技术旨在实现任意地点间的快速通行；但在实践中，即便配有接收平台，物体在抵达目的地前被撕成碎片的极限距离也实在太短。哪怕只是短途跃迁，操作不当也依然存在失稳风险。",
				"rank": 3
			},
			{
				"id": "moff_emergency_fabrication_reserves",
				"name": "Emergency Fabrication Reserves",
				"zh_name": "应急制造储备",
				"kind": "system",
				"type": "System",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>每场景 1 次，当使用者使用一项带有“可展开物”标签的有限系统时，使用者可改为不消耗充能。所有充能均已耗尽的有限系统依然可以此方式使用。</p>",
				"description": "单看固然笨重无用，但能随身携带着随时制造应急物件所需的备用耗材，在紧要关头却往往能派上大用场。",
				"rank": 3
			}
		]
	},
	{
		"id": "ir_mf_ersa-sanctifier",
		"slug": "ersa-sanctifier",
		"name": "Ersa Mk. II “Sanctifier”",
		"zh_name": "埃尔萨 Mk. II“圣化者”",
		"source": "IRIDIA",
		"origin_faction_id": "IRIDIA",
		"origin_faction": "伊瑞迪亚魔工坊",
		"base_frame_id": "ir_mf_ersa",
		"base_frame_zh": "埃尔萨",
		"base_frame_en": "Ersa",
		"license_note": "隶属 埃尔萨（Ersa）牌照 II · 变体骨架",
		"mechtype": [
			"Controller",
			"Striker"
		],
		"pdf_page": 35,
		"image": "assets/img/showcase/iridia/ersa-sanctifier.png",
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
			"sensor_range": 5,
			"tech_attack": 1,
			"save": 10,
			"speed": 5,
			"sp": 8
		},
		"mounts": [
			"Aux/Aux",
			"Flex",
			"Main"
		],
		"traits": [
			{
				"name": "碎裂脉冲",
				"en": "Shatterpulse",
				"description": "<p>埃尔萨可以完整动作对一件相邻的物体或可展开物（至多大小 3 的区块）造成 30 点穿甲爆炸伤害。</p><ul><li><b>附带动作 · 碎裂脉冲（Shatterpulse）</b> <i>（完整动作）</i>：对一件相邻的物体或可展开物（至多大小 3 的区块）造成 30 点穿甲爆炸伤害。</li></ul>"
			},
			{
				"name": "手动移位",
				"en": "Manual Redeployment",
				"description": "<p>在进行标准移动时，埃尔萨可在移动开始时选择一件与自身相邻的可展开物，使其随埃尔萨一同移动，并在移动过程中保持与埃尔萨的相邻关系与相对方位。该可展开物最终必须停留在空闲且有效的格子中。</p>"
			},
			{
				"name": "活体战场",
				"en": "Living Battlefield",
				"description": "<p><b>1/轮</b>：每轮 1 次，当你使用源自“链结”可展开物或“超驰标记”的近战或远程攻击命中一名角色时，你可额外造成 +1d6 额外伤害。</p>"
			}
		],
		"core_system": {
			"name": "建筑超驰",
			"en": "Architectural Override",
			"active_name": "敌意环境",
			"active_en": "Hostile Environment",
			"activation": "Protocol",
			"efficient": false,
			"active_effect": "<p>选择射程 50 内至多 6 处被可展开物或大小 1 及以上物体或地形占据的格子，并在每处格子中放置一枚“超驰标记”。标记会随对应的可展开物一同移动，但若该可展开物、物体或地形遭到摧毁，标记也会随之移除。</p><p>每当你执行交火或弹幕时，你可以移除一枚超驰标记，以该格子作为本次动作的起点，视同其已通过“构体劫持”与你建立链结。</p>",
			"description": "原本专为雕琢美物而设的系统，如今被扭曲改作他用。刀锋与枪炮自无害的装置中塑形而出。\n\n在恰当的灵感驱使下，万物皆可化作致命陷阱、炮台与堡垒——化作战争兵器。",
			"passive_name": "构体劫持",
			"passive_en": "Edifice Hijack",
			"passive_effect": "<p>获得“构体劫持”快速动作。</p>",
			"passive_actions": [
				{
					"name": "构体劫持",
					"en": "Edifice Hijack",
					"activation": "Quick",
					"detail": "<p>选择感应范围与视线内一件带有“可展开物”标签的物体（即使其属于敌方角色）。你将与所选可展开物建立“链结”，持续至本效果结束；只要它仍处于你的感应范围内，即使超出视线，链结依然维持。</p><p>在你的回合中，你可选择以任意已链结可展开物所在的格子作为武器攻击的起点，视同你身处该处——自其位置结算交战、射程与视线。</p><p>你可以协定结束本效果；若该可展开物不再处于展开状态、遭到损毁，或你对另一目标使用本动作，本效果也会结束。</p><p>每当你展开一件可展开物时，你可以自由动作使用本动作，前提是目标必须为该触发此效果的可展开物。</p>"
				}
			]
		},
		"description": "鉴于民众对埃尔萨的一贯认知，这项将建筑重塑为战争兵器的全新能力一经曝光，便立刻被视作对其初衷的亵渎与腐化。它再也无法被视作纯粹的文明建造者，而是沦为彻头彻尾的毁灭使者。\n\n虽说原版埃尔萨也绝非不染鲜血，但圣化者的改造重心完全倾向于战斗而非建设——它专为深入敌方主场、在对手自己的工事群中厮杀而生，而非坚守防线。知情者对此抉择固然颇有争议，但仍将其视为可接受的应急预案。况且，赫斯提亚既然留下了蓝图，本就是为了让人将其整合启用。\n\n一旦外界发觉魔工坊的这款新型变体能将人畜无害的建筑扭曲成索命凶器，舆论反应便果决而剧烈。伊瑞迪亚各城市立刻颁布禁令，甚至连在城内运输该机型都遭严禁——毕竟两款变体在外观上唯一的明显区别仅在于武装配置，普通市民一眼根本无从分辨。此举虽未必根治问题，至少稍稍安抚了民心；更重要的是，它迫使魔工坊对后续的骨架改良项目（如埃庇俄涅）进行更为严苛的审查，确保其更加契合伊瑞迪亚的价值观。\n\n亲眼目睹过这台机甲投入实战的伊瑞迪亚人，满怀苦涩与讽刺地赠予它一个名号：“圣化者”。那些曾纯洁无瑕的建筑，如今已被战争与暴力的气息无可挽回地玷污。即便事后拆除了那些令人生厌的武装装置，记忆也永远无法抹去——关于一处安宁庇护所如何化作索命杀器的记忆。"
	},
	{
		"id": "ir_mf_hecate",
		"slug": "hecate",
		"name": "Hecate",
		"zh_name": "赫卡忒",
		"source": "IRIDIA",
		"origin_faction_id": "IRIDIA",
		"origin_faction": "伊瑞迪亚魔工坊",
		"license_note": "伊瑞迪亚魔工坊 · 独立 I–III 级牌照骨架",
		"mechtype": [
			"Defender",
			"Controller"
		],
		"pdf_page": 37,
		"image": "assets/img/showcase/iridia/hecate.png",
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 2,
			"hp": 8,
			"evasion": 6,
			"edef": 10,
			"heatcap": 6,
			"repcap": 6,
			"sensor_range": 5,
			"tech_attack": 1,
			"save": 11,
			"speed": 4,
			"sp": 6
		},
		"mounts": [
			"Main",
			"Heavy"
		],
		"traits": [
			{
				"name": "静电屏蔽",
				"en": "Static Shielding",
				"description": "<p>赫卡忒对能量伤害具有抗性。</p>"
			},
			{
				"name": "电磁脉动",
				"en": "Electromagnetic Impulse",
				"description": "<p>当赫卡忒处于受扰或晕眩状态时，会在自身周围形成一处爆发 2 区域。该区域内的所有敌方角色均陷入受损状态，直到其离开该区域或区域结束。</p>"
			},
			{
				"name": "生物回路",
				"en": "Biotic Circuitry",
				"description": "<p>赫卡忒在受扰状态下依然能够执行反应并使用通讯。</p>"
			}
		],
		"core_system": {
			"name": "离子风暴云发生器",
			"en": "Ionic Stormcloud Generator",
			"active_name": "离子风暴",
			"active_en": "Ion Storm",
			"activation": "Protocol",
			"efficient": true,
			"active_effect": "<p>直到赫卡忒下一回合开始，赫卡忒陷入受扰状态，并可将任何在自身爆发 2 范围内结束回合的角色向任意方向推动至多 2 格。</p>",
			"description": "风暴云发生器内部封装的低语石经过精密屏蔽且处于未供能状态，以保障常规运作。\n\n由于驾驶员必须主动选择解除安全锁，赫卡忒的操作手册特别警告：目睹敌方系统在自己一念之间逐渐退化乃至停机，可能会催生一种掌控一切的快感，令部分人沉溺其中并影响驾驶判断。\n\n在全功率输出下，该发生器足以在赫卡忒周遭掀起浩劫，令周围人员在猛烈的离子风暴中摇摇欲坠。但魔工坊坚称它依然绝对安全且完全可控。",
			"passive_name": "解除低语石屏蔽",
			"passive_en": "Unshield Whisperstone",
			"passive_effect": "<p>获得“解除低语石屏蔽”协定。</p>",
			"passive_actions": [
				{
					"name": "解除低语石屏蔽",
					"en": "Unshield Whisperstone",
					"activation": "Protocol",
					"detail": "<p>赫卡忒陷入受扰状态，持续至其下一回合开始。</p>"
				}
			]
		},
		"description": "在许多人眼中，赫卡忒是魔工坊最古怪的骨架——考虑到阿南刻和赫墨拉这样的存在，这可绝非寻常评价。那两台至少还能解释为女神的恩赐，由祂的祝福与神域编织而成；相比之下，赫卡忒却像是一具本不该运作起来的物理悖论。\n\n伊瑞迪亚最臭名昭著的地域之一便是寂静山脉，那片群峰间蕴藏着一种极为奇异的地质产物：名为“低语石”的岩石。这种矿石会强烈衰减附近电子设备的信号与机能，且其波动周期性汇聚时还会引发灾难性的离子风暴。哪怕机甲在那里也未必能正常运转，世人皆称那片地域身负诅咒。\n\n因此，当魔工坊试图将低语石融入机甲骨架时，着实出乎所有人意料。很长一段时间内，这个项目的进展完全如你预料中把电子干扰矿物塞进机械底盘那样一塌糊涂。\n\n人们至今不清楚该项目究竟是如何最终取得成功的。最广为流传的谣言称，赫卡忒与其说是一台机甲，不如说是一具合成有机体——拥有足以在机械停摆时协助驾驶员的些许意识。尽管此事并无实证，也从未有人目睹赫卡忒在脱离驾驶员操控的情况下自行行动，但其构造中确实融入了某种生物组织。遗憾的是，虽然管理层与工程师们为这项突破欢欣鼓舞——毕竟赫斯提亚的蓝图已几近耗尽——赫卡忒在作战部队中却往往远不如预期般受欢迎。虽说调校妥当的赫卡忒对友军毫无危害，但谁也不想冒险让身旁的机甲突然宕机——更别提整艘飞船了。",
		"license_gear": [
			{
				"id": "moff_electron_pulse",
				"name": "Electron Pulse",
				"zh_name": "电子脉冲",
				"kind": "weapon",
				"mount": "Main",
				"type": "CQB",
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
				"damage": [
					{
						"type": "Energy",
						"val": "1d6+2"
					}
				],
				"tags": [
					{
						"id": "tg_smart"
					},
					{
						"id": "tg_loading"
					}
				],
				"effect": "<p>本武器不会以任何完全位于该溅射起始格内的角色为目标。</p>",
				"description": "解救被团团围困之人的最佳办法，就是干脆把周围的其他人全打一遍。只需一点计算机辅助校准，就能剧烈激发某人周身的空气，而令其本人毫发无伤。",
				"rank": 1
			},
			{
				"id": "moff_ionic_feedback",
				"name": "Ionic Feedback",
				"zh_name": "离子反馈",
				"kind": "system",
				"type": "System",
				"sp": 1,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>你可以在受扰状态下执行受身。</p><p>若你针对一次科技攻击执行受身，你免疫该次攻击。此外，每当你执行受身时，你可以承受 2 点热度，以结束自身所受的由科技动作引起的所有效果。</p>",
				"description": "低语石与生物回路的结合，令机甲无需关闭整套系统即可迅速清除体内的外来代码。",
				"rank": 1
			},
			{
				"id": "moff_fulmination_aura",
				"name": "Fulmination Aura",
				"zh_name": "雷鸣灵气",
				"kind": "weapon",
				"mount": "Main",
				"type": "Launcher",
				"range": [
					{
						"type": "Range",
						"val": 5
					}
				],
				"damage": [
					{
						"type": "Energy",
						"val": "2d6"
					}
				],
				"on_hit": "不要掷伤害骰，也不要结算任何本应施加于目标的攻击效果（例如击退）。",
				"effect": "<p>改为在目标的下一回合开始之前，对首位在距离目标射程 5 内成功攻击该目标的角色掷伤害骰并结算上述效果。</p><p>本武器始终以回避 8 为目标。</p>",
				"description": "雷鸣灵气与其说是正经武器，不如说是一种威慑手段：它为目标灌注一层微妙的能量平衡……随后猛烈轰击第一个打破这份平衡的人。",
				"rank": 2
			},
			{
				"id": "moff_protective_matrix",
				"name": "Protective Matrix",
				"zh_name": "防护矩阵",
				"kind": "system",
				"type": "Shield",
				"sp": 3,
				"tags": [
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_shield"
					}
				],
				"actions": [
					{
						"name": "主动动作",
						"activation": "Quick",
						"detail": "<p>直到你的下一回合开始，每名敌方角色首次在你射程 3 内使用科技动作或进行攻击掷骰时，在该动作完成后承受 2 点穿甲能量伤害。</p>"
					}
				],
				"description": "防护矩阵是一组充能后能在周围构筑防御网格的尖刺，可对任何突发异常能量辐射瞬间反击。务必确保瞄准系统的敌我识别标签已更新至最新状态。",
				"rank": 2
			},
			{
				"id": "moff_whisperstone_launcher",
				"name": "Whisperstone Launcher",
				"zh_name": "低语石发射器",
				"kind": "weapon",
				"mount": "Heavy",
				"type": "Launcher",
				"range": [
					{
						"type": "Range",
						"val": 10
					},
					{
						"type": "Blast",
						"val": 1
					}
				],
				"damage": [
					{
						"type": "Explosive",
						"val": "3d6"
					}
				],
				"tags": [
					{
						"id": "tg_limited",
						"val": 2
					}
				],
				"on_attack": "攻击后，该溅射区域化作一处持续至场景结束的区域。任何至少部分位于该区域内的角色均无法使用科技动作。",
				"on_hit": "目标陷入受扰状态，持续至其下一回合结束。",
				"description": "与其说这是一门火炮，不如说是用来存放裹在炸药外层的低语石巨岩的弹仓。直接命中会引发严重的系统瘫痪，即便是最偏失准头的一击，也依然足以令该区域内的军团空间校准彻底失效。",
				"rank": 3
			},
			{
				"id": "moff_charged_lodestone",
				"name": "Charged Lodestone",
				"zh_name": "充能磁石",
				"kind": "system",
				"type": "System",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_limited",
						"val": 2
					}
				],
				"deployables": [
					{
						"name": "磁石",
						"type": "Deployable",
						"detail": "<p>消耗 1 次充能，在一处相邻空闲格中展开一块大小 1 的磁石，在周围形成爆发 2 范围的干扰电磁场。处于该爆发范围内的角色均陷入受扰状态，直到其离开该范围或磁石遭到摧毁。相邻角色可以完整动作通过一次机体豁免来摧毁磁石。</p>",
						"en": "Lodestone",
						"activation": "Quick",
						"size": 1,
						"hp": "5",
						"evasion": "5"
					}
				],
				"description": "一块未加屏蔽且完整的低语石足以轻易瘫痪一小片区域内的精密系统。但它必须得到妥善保护，因为一旦矿石碎裂，干扰效应便会迅速消散——低语石的干扰强度似乎会随完整质量呈指数级增长。",
				"rank": 3
			}
		]
	},
	{
		"id": "ir_mf_hemera",
		"slug": "hemera",
		"name": "Hemera",
		"zh_name": "赫墨拉",
		"source": "IRIDIA",
		"origin_faction_id": "IRIDIA",
		"origin_faction": "伊瑞迪亚魔工坊",
		"license_note": "伊瑞迪亚魔工坊 · 独立 I–III 级牌照骨架",
		"mechtype": [
			"Defender"
		],
		"pdf_page": 40,
		"image": "assets/img/showcase/iridia/hemera.png",
		"stats": {
			"size": 0.5,
			"structure": 4,
			"stress": 4,
			"armor": 2,
			"hp": 8,
			"evasion": 8,
			"edef": 12,
			"heatcap": 6,
			"repcap": 4,
			"sensor_range": 8,
			"tech_attack": 1,
			"save": 10,
			"speed": 4,
			"sp": 6
		},
		"mounts": [
			"Main/Aux"
		],
		"traits": [
			{
				"name": "焦点",
				"en": "Focal Point",
				"description": "<p>赫墨拉在判定<b>交战（Engagement）</b>及作为<b>冲撞（Ram）</b>目标时，均视为<b>大小 3</b>。</p>"
			},
			{
				"name": "超物理骨架",
				"en": "Paraphysical Frame",
				"description": "<p>赫墨拉在进行<b>系统</b>检定与豁免时获得 <b>+1 准度</b>。</p>"
			}
		],
		"core_system": {
			"name": "透视覆写矩阵",
			"en": "Perspective Override Matrix",
			"active_name": "强制透视",
			"active_en": "Forced Perspective",
			"activation": "Protocol",
			"efficient": false,
			"active_effect": "<p>直到场景结束前，赫墨拉的<b>透视偏移</b>还会使受影响的攻击将其目标视为处于<b>隐形（Invisible）</b>状态。若敌对角色发动的受<b>透视偏移</b>影响的攻击未命中，该角色陷入<b>受扰（Jammed）</b>，持续至其下个回合开始。</p>",
			"description": "“我搞不明白。单看这台机甲，一切正常；单看周围环境，一切也正常。可是……把这两者放在一起看，世间万物绝不该那样拼合在一起。\n\n它无处不在，出现在每一个本不该存在的地方。我知道这本应是一种赐福，可它却让我开始怀疑现实究竟是如何运转的。我们不过是区区凡人。我……我想我们踏入女神的领域，从一开始就是个错误。”",
			"passive_name": "透视偏移",
			"passive_en": "Perspective Shift",
			"passive_effect": "<p>只要赫墨拉未处于<b>匿迹（Hidden）</b>状态，且赫墨拉没有任何非<b>无人机</b>盟友比赫墨拉更接近该敌对角色，位于<b>感应</b>与视线范围内的敌对角色所发动的、未将赫墨拉纳入目标的任何攻击均承受 <b>+1 难度</b>。</p>"
		},
		"description": "锚定于伊瑞迪亚境内的元宝库，是一处充满奇观、隐忧与无尽臆测的所在。世人迄今仅尝试过一次强行闯入其中，而那次行动最终催生了“赫墨拉”的诞生。不幸的是，那场远征的其余一切几乎没有任何值得称道之处，而赫墨拉的存在本身，便是对那段惨痛过往挥之不去的提醒。\n\n由来自联盟、魔工坊与教会的成员共同组成一支联合队伍，其本身就堪称奇迹，更遑论他们试图重新开启赫斯提亚的领域。当时众人心中同样充盈着乐观、希望与孤注一掷的绝望：伊瑞迪亚人渴望知晓赫斯提亚究竟遭遇了什么，而对联盟而言这亦是千载难逢的良机。那本该是一座合作的里程碑。\n\n然而随后，一切分崩离析。元宝库用他们过往的倒影围攻众人，精准撕扯着他们记忆中最脆弱的伤疤。它撕裂着他们的自我、身份认同，乃至存在的根本经纬。随着队伍不断深入，这面曾如画般映照星球的镜界变得愈发扭曲而充满敌意。继续前行无异于字面意义上的疯狂，于是幸存者们蹒跚逃出，心灵却就此蒙受永不磨灭的创伤。\n\n目睹了身心俱创的生还者——数十名踏入者中仅有寥寥数人归来——赫斯提亚的领域被颁令设为禁地，世人皆称此乃女神之旨意：毕竟，若她愿接纳伊瑞迪亚人入内，自会赐予通行之途。\n\n因此，整场远征唯一从元宝库带回的物件，只是一批看似属于机甲零件的奇异样本，留待日后研究。尽管针对这些部件的分析始终未能得出确切结论，魔工坊仍设法将其复制，并整合进了一项机甲研发计划。最终诞生的机甲视铁一般的现实法则如无物，仿佛那不过是些可供参考的建议——这令许多知情者颇感不安。\n\n即便是不了解赫墨拉来历的人，往往也会将其视为不祥之兆。无论是因为它落入眼中总显得格格不入，还是因为它迈出的步幅与脚步长度似乎根本对不上号，抑或种种难以言喻的古怪之处，其他驾驶员见到它时总会感到莫名心悸。这常导致人们把各种完全不受控制的厄运或诅咒归咎于赫墨拉的驾驶员。有些人对此心生怨怼，另一些人却反倒养成了某种颇为扭曲的黑色幽默感。",
		"license_gear": [
			{
				"id": "moff_metastatic_emitter",
				"name": "Metastatic Emitter",
				"zh_name": "亚稳态发射器",
				"kind": "system",
				"type": "System",
				"sp": 1,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>与你处于<b>交战（Engaged）</b>状态的角色在进行<b>科技攻击</b>时承受 <b>+1 难度</b>。</p>",
				"description": "“这套系统能让它附近那些你不希望运转的系统……呃，干脆罢工。它仿佛自己就能摸透你的心思，说实话我看着有点发毛。不过倒是挺多人觉得这很让人安心。”",
				"rank": 1
			},
			{
				"id": "moff_spatial_warping",
				"name": "Spatial Warping",
				"zh_name": "空间扭曲",
				"kind": "system",
				"type": "Tech",
				"sp": 1,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"actions": [
					{
						"name": "触觉断连",
						"activation": "Invade",
						"detail": "<p>目标所有武器的<b>威胁（Threat）</b>降至 <b>1</b>，持续至其下个回合结束。（除威胁外的其他射程不受影响。）</p>",
						"en": "Haptic Disconnect"
					},
					{
						"name": "波形坍缩",
						"activation": "Invade",
						"detail": "<p>目标在直到其下个回合结束前无法<b>飞行</b>或<b>瞬间移动</b>。若目标当前正在飞行，其立刻坠落。</p>",
						"en": "Collapsing Waveform"
					}
				],
				"description": "“事实证明，当这玩意儿告诉现实‘这里不该这么运作’时……现实还真就乖乖听话了。”",
				"rank": 1
			},
			{
				"id": "moff_reality_cutter",
				"name": "Reality Cutter",
				"zh_name": "现实切割刃",
				"kind": "weapon",
				"mount": "Main",
				"type": "Melee",
				"sp": 1,
				"range": [
					{
						"type": "Threat",
						"val": 1
					}
				],
				"damage": [
					{
						"type": "Energy",
						"val": "1d6"
					}
				],
				"tags": [
					{
						"id": "tg_smart"
					},
					{
						"id": "tg_ap"
					},
					{
						"id": "tg_unique"
					}
				],
				"on_attack": "若你与目标相邻，你可以在掷攻击骰前<b>瞬间移动</b>至与目标相邻的任意另一处空间。",
				"description": "“我们起初给它起这名字，是因为我们头一眼觉得它像把剑……可它在不同使用者手里似乎会呈现出截然不同的模样，也未必总是靠劈砍伤敌。无论如何，它能让你使出一手绝妙把戏：只要像这样微微一拧身，你就能直接从眼前那家伙本该站着的位置‘穿’过去。”",
				"rank": 2
			},
			{
				"id": "moff_flux_coating",
				"name": "Flux Coating",
				"zh_name": "流变涂层",
				"kind": "system",
				"type": "System",
				"sp": 1,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"actions": [
					{
						"name": "非连续性",
						"activation": "Reaction",
						"detail": "<p>你忽略此次非自愿移动起点与终点之间所有空间的效果。若本次移动距离足以完全穿过原本会提前阻停你移动的角色或物体，则你继续完成全部距离的非自愿移动；否则，你照常提前停止。</p>",
						"en": "Discontiguity",
						"frequency": "1/round",
						"trigger": "你被推动、拉拽或击退。"
					}
				],
				"description": "“这么说吧，我们发现了个门道。只要把从‘她’领域里带出来的这种材料涂得足够薄，你几乎能把任何东西直接推着穿过空间——前提是得有外力推动，它没法自己推自己。给石子裹上一层，扔出去时它就像瞬间‘咔哒’一下嵌在了柜台上；给球裹上一层，只要你臂力够大，隔着好几个房间都能把市场部的人吓得魂飞魄散。”",
				"rank": 2
			},
			{
				"id": "moff_crisis_shroud",
				"name": "Crisis Shroud",
				"zh_name": "危机帷幕",
				"kind": "system",
				"type": "System",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>每当你承受<b>结构伤害</b>或<b>压力伤害</b>时，在伤害结算完成后，你可以<b>瞬间移动</b>至多 <b>3 格</b>并进入<b>隐形（Invisible）</b>状态，持续至你的下个回合开始。若此效果是由一名敌对角色触发的，则该角色直到其下个回合结束前仅拥有对相邻空间的视线。</p>",
				"description": "“这玩意儿的求生本能好得惊人。真正棘手的部分，是怎么让它顺便把驾驶员也一块儿带走。”",
				"rank": 3
			},
			{
				"id": "moff_invert",
				"name": "Invert",
				"zh_name": "反转",
				"kind": "system",
				"type": "System",
				"sp": 3,
				"tags": [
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
						"name": "反转",
						"activation": "Protocol",
						"detail": "<p>直到你的下个回合开始前，原本针对你<b>回避</b>的攻击改为针对你的<b>电子防御</b>，而原本针对你<b>电子防御</b>的攻击改为针对你的<b>回避</b>。</p>"
					}
				],
				"description": "“我分不清这究竟是机甲的真实形态，还是‘那个地方’的影响在作祟。不管怎样，它都叫我毛骨悚然——而我甚至都不是坐进驾驶舱的那个人。”",
				"rank": 3
			}
		]
	},
	{
		"id": "ir_mf_hera",
		"slug": "hera",
		"name": "Hera",
		"zh_name": "赫拉",
		"source": "IRIDIA",
		"origin_faction_id": "IRIDIA",
		"origin_faction": "伊瑞迪亚魔工坊",
		"license_note": "伊瑞迪亚魔工坊 · 独立 I–III 级牌照骨架",
		"mechtype": [
			"Defender",
			"Support"
		],
		"pdf_page": 43,
		"image": "assets/img/showcase/iridia/hera.png",
		"stats": {
			"size": 3,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 12,
			"evasion": 6,
			"edef": 6,
			"heatcap": 6,
			"repcap": 5,
			"sensor_range": 5,
			"tech_attack": -2,
			"save": 11,
			"speed": 5,
			"sp": 5
		},
		"mounts": [
			"Main",
			"Heavy"
		],
		"traits": [
			{
				"name": "辉耀结界",
				"en": "Resplendent Warding",
				"description": "<p>每当赫拉因敌对来源承受伤害时，在结算全部伤害后，从触发伤害的类型中任选一种。赫拉获得对来自敌对来源的该类型伤害的<b>抗性（Resistance）</b>，持续至场景结束或此特性再次被触发。</p>"
			},
			{
				"name": "棱光圣盾",
				"en": "Prismatic Aegis",
				"description": "<p>与赫拉处于<b>交战（Engaged）</b>状态的角色若以一次攻击或<b>科技动作</b>指定赫拉的一名或多名盟友为目标，则承受 <b>3 能量伤害</b>并陷入<b>锁定（Lock On）</b>。</p>"
			},
			{
				"name": "迟缓",
				"en": "Slow",
				"description": "<p>赫拉在进行<b>敏捷</b>检定与豁免时承受 <b>+1 难度</b>。</p>"
			}
		],
		"core_system": {
			"name": "必然驱动器",
			"en": "Inevitability Drive",
			"active_name": "无情进军",
			"active_en": "Implacable Advance",
			"activation": "Protocol",
			"efficient": true,
			"active_effect": "<p>直到你的下个回合开始前，获得以下效果：</p><ul><li>你<b>免疫</b>来自自身系统、天赋等以外任何来源施加的<b>缓慢（Slowed）</b>与<b>固定（Immobilized）</b>状态。（此效果会立即清除符合条件的已有状态。）</li><li><b>泰坦跨步</b>现在允许你移入至多<b>大小 3</b>、且不<b>免疫</b>伤害的物体、地形或<b>可展开物</b>所在的空间并将其摧毁。你也可以移入大于<b>大小 3</b> 的物体或地形所在空间，并在移动时摧毁其中相当于<b>大小 3</b> 的区段。</li><li>你与相邻盟友可以选择不受任何非自愿移动的影响。</li></ul>",
			"description": "赫拉的骨架内部几乎内建了第二座反应堆。运算核心、武装及其他绝大多数系统皆由主反应堆供能——而副反应堆的全部澎湃出力，则纯粹倾注于驱动机甲前行。\n\n当赫拉迈步向前，世间鲜有事物能将其阻拦。传闻只要假以时日，它甚至能硬生生撞穿一座山脉。这类传说或许有所夸大，却足以让人想象它身后那条毁灭之径是何等光景。",
			"passive_name": "泰坦跨步",
			"passive_en": "Titanic Stride",
			"passive_effect": "<p>赫拉忽略<b>困难地形</b>。若赫拉移入一个<b>大小 2</b> 或更小、且不<b>免疫</b>伤害的物体、地形或<b>可展开物</b>所在的空间，赫拉会将其摧毁，并在地面上将其替换为同等面积的<b>困难地形</b>。</p>"
		},
		"description": "作为阿尔忒弥斯骨架的第二条衍生分支，赫拉走向了与厄庇俄涅截然相反的方向。魔工坊并未延续远程火力定位，而是将这座庞大无比的底盘改装成了类似厄倪俄风格的近距离突击平台，打造出一台足以与厄倪俄匹敌的悍将。\n\n对外宣称中，赫拉主要是一款面向星外战场的机甲，能够从容跨越战线，为身后的盟友劈开前进之路。然而魔工坊在这方面的后续动作却出人意料地寥寥无几，真正销往群星之间的赫拉屈指可数。\n\n事实上，赫拉从一开始就是为部署在伊瑞迪亚本土而设计的——只是这一事实被严加保密，以免引起各方警觉。随着 IPS-N 在星球上的渗透日益深入，魔工坊高层意识到，他们恐怕必须亲手锻造破局之道，而不能坐等那家企业邦自行败退，或指望联盟替他们收拾残局。\n\n正是这一目标塑造了赫拉的设计理念：一台能够轰开 IPS-N 基地高墙的骨架；一股一旦释放便无可阻挡的伟力；一位真正的战争女神。迄今为止的测试表现皆令人满意，但“够好”还远远不够。一旦局势彻底爆发，他们只有一次出手的机会，任何失误都将万劫不复。\n\n当然，普通驾驶员对这些政治暗流一无所知——顶多隐约察觉到，每当售后得知他们正在对抗 IPS-N 制式军备时，客服响应速度就会变得格外迅捷。实战数据向来受魔工坊欢迎，而这一类情报的价值更是非同寻常。",
		"license_gear": [
			{
				"id": "moff_truestrike_gladius",
				"name": "Truestrike Gladius",
				"zh_name": "真击短剑",
				"kind": "weapon",
				"mount": "Main",
				"type": "Melee",
				"range": [
					{
						"type": "Threat",
						"val": 1
					}
				],
				"damage": [
					{
						"type": "Energy",
						"val": "5"
					}
				],
				"tags": [
					{
						"id": "tg_loading"
					},
					{
						"id": "tg_reliable",
						"val": 5
					}
				],
				"on_hit": "此武器不会进入未装填状态。",
				"description": "你是战争的化身，沙场的主宰。你背负着死亡的重担——背负着杀戮的罪孽——却将其锻作手中利刃。你的每一击都将精准落定，以神圣之光涤净敌寇。而终焉之处，必将迎来和平。",
				"rank": 1
			},
			{
				"id": "moff_olympus_protocols",
				"name": "Olympus Protocols",
				"zh_name": "奥林匹斯协定",
				"kind": "system",
				"type": "System",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_heat_self",
						"val": 1
					}
				],
				"effect": "<p>当一名与你相邻的角色触发你的<b>守望（Overwatch）</b>时，你可以承受 <b>1 热度</b>，改为对该触发角色执行<b>冲撞（Ram）</b>或<b>擒拿（Grapple）</b>，以替代通常的<b>交火（Skirmish）</b>。</p>",
				"description": "你是现实本身的重量，笼罩万物的威严。凡企图挣脱你掌控、伤害你所庇护之人者，皆必将在你面前俯首跪伏。",
				"rank": 1
			},
			{
				"id": "moff_inexorable_presence",
				"name": "Inexorable Presence",
				"zh_name": "无情威仪",
				"kind": "system",
				"type": "System",
				"sp": 2,
				"actions": [
					{
						"name": "无情威仪",
						"activation": "Quick",
						"detail": "<p>将<b>爆发 3</b> 范围内所有由你选择的角色向你拉近 <b>1 格</b>。</p>"
					}
				],
				"description": "你是星海间引人瞩目的皎洁明月，巍然屹立，如璀璨灯塔令群星黯然失色。无人能逃离你的凝视，他们唯有一途——向你步步趋近。",
				"rank": 2
			},
			{
				"id": "moff_illuminant_charges",
				"name": "Illuminant Charges",
				"zh_name": "耀光装药",
				"kind": "system",
				"type": "Deployable",
				"sp": 3,
				"tags": [
					{
						"id": "tg_limited",
						"val": 2
					},
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_grenade"
					}
				],
				"actions": [
					{
						"name": "显形之光",
						"activation": "Quick",
						"range": [
							{ "type": "Range", "val": 5 },
							{ "type": "Blast", "val": 1 }
						],
						"detail": "<p>向<b>射程 5</b> 内投掷一枚榴弹。<b>溅射 1</b> 区域内的所有角色立即失去<b>隐形（Invisible）</b>与<b>匿迹（Hidden）</b>状态，在直到其下个回合结束前无法受益于掩护或重新获得这些状态，并陷入<b>锁定（Lock On）</b>。</p>",
						"en": "Revealing Light"
					}
				],
				"deployables": [
					{
						"name": "绝对幽暗",
						"type": "Mine",
						"detail": "<p>当有角色移动至与此地雷相邻或经过其上方时，此地雷引爆，创造一片持续至下一轮结束的<b>爆发 2</b> 区域。视线无法穿入、穿出或穿过该区域。</p>",
						"en": "Absolute Dark"
					}
				],
				"description": "你是光明的裁决者，同等地降下希望与绝望。唤来破晓晨曦，将不配者打入幽暗深渊。你的裁断不容置疑。",
				"rank": 2
			},
			{
				"id": "moff_chromatic_blade",
				"name": "Chromatic Blade",
				"zh_name": "虹彩之刃",
				"kind": "weapon",
				"mount": "Heavy",
				"type": "Melee",
				"sp": 1,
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
					},
					{
						"type": "Explosive",
						"val": "1d6"
					},
					{
						"type": "Energy",
						"val": "1d6"
					}
				],
				"tags": [
					{
						"id": "tg_heat_self",
						"val": 2
					}
				],
				"on_attack": "你可以选择以 <b>1d6</b> 为单位削减此武器的基础伤害，移除其中一枚或多枚伤害骰。每移除 1 枚伤害骰，此武器的<b>自热（Heat [Self]）</b>值降低 <b>1</b>（最低降至 <b>0</b>）。若本次攻击命中，根据你所移除的伤害类型获得以下对应增益：",
				"effect": "<ul><li><b>动能</b>：目标必须通过一次<b>工程豁免</b>，否则陷入<b>离散（Shredded）</b>，持续至其下个回合开始。</li><li><b>爆炸</b>：获得<b>击退 1（Knockback 1）</b>，且目标必须通过一次<b>机体豁免</b>，否则被击倒陷入<b>伏卧（Prone）</b>。</li><li><b>能量</b>：目标必须通过一次<b>系统豁免</b>，否则直到其下个回合结束前仅拥有对相邻空间的视线。</li></ul>",
				"description": "你是原初之力的塑形者，将其牢牢握于掌心之中。切莫松懈半分，因为这些力量向来喜怒无常。",
				"rank": 3
			},
			{
				"id": "moff_guidance_drone",
				"name": "Guidance Drone",
				"zh_name": "引导无人机",
				"kind": "system",
				"type": "Drone",
				"sp": 2,
				"tags": [
					{
						"id": "tg_limited",
						"val": 2
					},
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>消耗 1 次使用次数，将一架<b>引导无人机</b>部署至<b>射程 5</b> 与视线范围内的任意空闲空间。它会在自身周围创造一片<b>爆发 2</b> 区域。盟友角色对该区域内角色发动的<b>远程</b>攻击均视为具有<b>寻的（Seeking）</b>标签。引导无人机无法被召回，并在场景结束时失效。</p>",
				"deployables": [
					{
						"name": "引导无人机",
						"type": "Drone",
						"detail": "<p>引导无人机在自身周围创造一片<b>爆发 2</b> 区域。盟友角色对该区域内角色发动的<b>远程</b>攻击均视为具有<b>寻的（Seeking）</b>标签。</p>",
						"en": "Guidance Drone",
						"activation": "Quick",
						"size": 0.5,
						"hp": "5",
						"evasion": "10",
						"edef": "10"
					}
				],
				"description": "你是全视之主，遣出信使指引怀抱信念之人。它们的星火虽转瞬即逝却璀璨夺目，照彻战争的层层阴霾。",
				"rank": 3
			}
		]
	},
	{
		"id": "ir_mf_iris",
		"slug": "iris",
		"name": "Iris",
		"zh_name": "伊里斯",
		"source": "IRIDIA",
		"origin_faction_id": "IRIDIA",
		"origin_faction": "伊瑞迪亚魔工坊",
		"license_note": "伊瑞迪亚魔工坊 · 独立 I–III 级牌照骨架",
		"mechtype": [
			"Support",
			"Defender"
		],
		"pdf_page": 46,
		"image": "assets/img/showcase/iridia/iris.png",
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 6,
			"evasion": 10,
			"edef": 10,
			"heatcap": 4,
			"repcap": 4,
			"sensor_range": 20,
			"tech_attack": 1,
			"save": 10,
			"speed": 6,
			"sp": 7
		},
		"mounts": [
			"Aux/Aux",
			"Flex"
		],
		"traits": [
			{
				"name": "全知凝视",
				"en": "Omniscient Gaze",
				"description": "<p>你与你的盟友始终知晓战场上所有角色的当前 <b>HP</b> 数值。</p>"
			},
			{
				"name": "隐匿破除",
				"en": "Crypsis Purge",
				"description": "<p>伊里斯可以以<b>科技动作</b>指定处于<b>匿迹（Hidden）</b>状态的角色为目标。当伊里斯以科技动作指定一名处于匿迹状态的敌对角色为目标时，目标必须通过一次<b>系统豁免</b>，否则失去<b>匿迹</b>状态。</p>"
			},
			{
				"name": "二色光环",
				"en": "Dichroic Aura",
				"description": "<p>与伊里斯相邻的盟友角色可以选择使用伊里斯的<b>电子防御</b>来替代自身数值。</p>"
			}
		],
		"core_system": {
			"name": "阿卡西感应套件",
			"en": "Akashic Sensor Suite",
			"active_name": "占兆扫掠",
			"active_en": "Auspex Sweep",
			"activation": "Quick",
			"efficient": false,
			"active_effect": "<p>伊里斯以及<b>射程 50</b> 内的所有角色（即便处于<b>匿迹</b>状态或位于视线之外）均获得一枚<b>阿卡西印记</b>。直到场景结束前，角色可以同时持有多枚阿卡西印记，且任何持有阿卡西印记的敌对角色立刻失去<b>匿迹</b>状态，并在持有印记期间无法重新获得该状态。</p><p>此外，伊里斯与所有盟友角色在对抗以自身<b>电子防御</b>为目标的攻击时视为处于<b>隐形（Invisible）</b>状态，持续至各自的下个回合开始。</p>",
			"description": "囊括了世间一切现存传感器——甚至可能包含某些本不该存在之物——阿卡西感应套件旨在揭露射程内万事万物的威胁、构成与弱点。这既能让盟友精准集火高危目标，也能让他们洞悉躲避来袭火力的最佳方式。\n\n然而，过度依赖它的人往往会陷入极度偏执，或是妄信自己洞悉一切、无人可及。凝视深渊过深者，终将再难回头……",
			"passive_name": "阿卡西共鸣",
			"passive_en": "Akashic Resonance",
			"passive_effect": "<p><b>1/轮</b>，当你以一次<b>科技动作</b>指定一名角色为目标时，你可以在该角色身上施加一枚<b>阿卡西印记（Akashic Mark）</b>。该印记持续至场景结束或被消耗为止。每名角色同一时间至多只能持有一枚阿卡西印记。</p><p>当有攻击骰针对持有阿卡西印记的盟友角色掷出时，你可以作为<b>反应</b>消耗该印记，令此次攻击由该盟友自选以<b>回避</b>或<b>电子防御</b>为目标。</p><p>当有攻击骰针对持有阿卡西印记的敌对角色掷出时，你可以作为<b>反应</b>消耗该印记，令此次攻击改为针对该角色<b>回避</b>与<b>电子防御</b>中较低的一项。</p>"
		},
		"description": "作为与厄倪俄失控狂暴截然对立的构想，伊里斯旨在让兵力单薄的伊瑞迪亚部队能够以针尖般的精准度集中打击目标。鉴于这颗星球缺乏机甲作战经验，能够即时剖析敌方作战单位的能力在多场战役中都起到了决定性作用。\n\n伊里斯的核心组件是其“阿卡西感应套件”——一套将无数种探测器与分析单元串联成网的庞大阵列。任何驾驶员都会告诉你，驾驭伊里斯最困难的并非解读套件传回的数据，而是学会在特定战况下挑选回报最高的传感器——尽管每位驾驶员都有自己奉为圭臬的几套组合。\n\n这套感应阵列所采集的海量信息已经引起联盟情报局（UIB）的高度警觉，因为它的探测范畴早已超越雷达或分子扫描这类常规手段。不少驾驶员声称自己曾窥见目标过往或未来的片段、洞悉对方驾驶员的情绪与恐惧，乃至获取种种本该超出系统极限的隐秘情报。\n\n也正因源源不绝的信息洪流，伊里斯驾驶员需要接受心理疏导的比例居高不下。诱因各异：或是反复目睹令人创伤的可能性，或是在离开战场后仍离不开套件提供的信息依赖，或是企图通过剖析生活每一处细节来追求完美，抑或因错觉自己无所不知而滋生极度自恋。无论根源为何，即便许多驾驶员声称对自己的座驾无比满意，该机型的驾驶员更替率依然居高不下。",
		"license_gear": [
			{
				"id": "moff_deep_penetration_scan",
				"name": "Deep Penetration Scan",
				"zh_name": "深度穿透扫描",
				"kind": "system",
				"type": "System",
				"sp": 1,
				"tags": [
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_limited",
						"val": 3
					}
				],
				"effect": "<p>当你对一名敌对角色执行<b>扫描（Scan）</b>时，你可以消耗 1 次使用次数，同时对目标施加<b>锁定（Lock On）</b>，并令其在直到其下个回合开始前无法受益于掩护。</p>",
				"description": "既然已经探进对方的系统里翻找了，何不顺手加大点输出再往深处掘一掘？总能多撬出一道可乘之隙。",
				"rank": 1
			},
			{
				"id": "moff_grav_sling",
				"name": "Grav Sling",
				"zh_name": "引力弹索",
				"kind": "system",
				"type": "System",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"actions": [
					{
						"name": "引力弹索",
						"activation": "Quick",
						"detail": "<p>选择<b>射程 5</b> 内的一处空间——哪怕位于半空中——并将其标记。此标记持续至被消耗、场景结束或再次使用此动作。你可以作为<b>协定（Protocol）</b>或<b>快速动作</b>消耗该标记，无视距离直接朝标记所在空间<b>飞行</b>。你在抵达该空间、或即将进入物体或角色所在空间时停止移动。若移动结束时你身处半空且没有其他飞行手段，你立刻坠落。</p>"
					}
				],
				"description": "引力弹索将个人推进器与受控奇点交织一体，无论抢占制高点还是紧急撤离都极尽便利。一旦激活，使用者便会骤然承受一股沛然巨力拽向奇点生成之处……因此，确保配备一套靠谱的惯性补偿系统可谓至关重要。",
				"rank": 1
			},
			{
				"id": "moff_multiphasic_rifle",
				"name": "Multiphasic Rifle",
				"zh_name": "多相步枪",
				"kind": "weapon",
				"mount": "Main",
				"type": "???",
				"sp": 1,
				"no_mods": true,
				"no_core_bonus": true,
				"range": [
					{
						"type": "Range",
						"val": 10
					},
					{
						"type": "Line",
						"val": 5
					}
				],
				"damage": [
					{
						"type": "Variable",
						"val": "1d6+1"
					}
				],
				"tags": [
					{
						"id": "tg_smart"
					},
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_set_damage_type"
					}
				],
				"on_attack": "选择此武器的伤害类型（<b>动能</b>、<b>爆炸</b>或<b>能量</b>）。此武器可以选择以<b>射程 10</b> 或<b>线形 5</b> 发动攻击。",
				"effect": "<p>此武器同时视为所有<b>远程</b>武器类别（例如 CQB、步枪等），但无法安装<b>改装（Mods）</b>或受益于<b>核心奖励（Core Bonuses）</b>；不过它仍可照常受益于<b>天赋（Talents）</b>。</p>",
				"description": "献给每样都想要来上一点的你。",
				"rank": 2
			},
			{
				"id": "moff_akashic_warding",
				"name": "Akashic Warding",
				"zh_name": "阿卡西结界",
				"kind": "system",
				"type": "Tech",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"actions": [
					{
						"name": "共鸣帷幕",
						"activation": "Quick Tech",
						"detail": "<p>选择你<b>感应</b>范围内的一名盟友角色。其受益于<b>重掩护</b>，持续至其下个回合开始。</p>",
						"en": "Resonant Shroud"
					},
					{
						"name": "自适应护盾",
						"activation": "Quick Tech",
						"detail": "<p>选择你<b>感应</b>范围内的一名盟友角色，并在<b>动能</b>、<b>爆炸</b>或<b>能量</b>伤害中任选一种。所选角色获得对该类型伤害的<b>抗性（Resistance）</b>，持续至其下个回合结束。对每名角色每场景至多使用 <b>1 次</b>。</p>",
						"en": "Adaptive Shielding"
					}
				],
				"description": "脱胎于阿卡西感应套件，使用者能够“调谐”机甲周遭空间以偏折各类来袭弹药。受护目标常声称透过共鸣波纹瞥见朦胧人影——无论凭肉眼还是传感器皆然——却从未留下任何能够证实这些幻影存在的记录。",
				"rank": 2
			},
			{
				"id": "moff_polarity_reverser",
				"name": "Polarity Reverser",
				"zh_name": "极性反转器",
				"kind": "system",
				"type": "System",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_round",
						"val": 1
					}
				],
				"actions": [
					{
						"name": "极性反转器",
						"activation": "Quick Tech",
						"detail": "<p>对你<b>感应</b>与视线范围内的一名目标发动一次<b>科技攻击</b>。命中时，目标的防御系统陷入紊乱。在其下个回合结束前，目标下一次被造成伤害的攻击命中时，无法对该攻击应用任何<b>抗性</b>（装甲及其他伤害减免不受影响）。若该攻击原本会受到其抗性影响，则本次攻击额外获得 <b>+1d6 额外伤害</b>。</p>"
					}
				],
				"description": "一旦查明敌方防御的破绽，紧接着就得琢磨如何将其彻底颠覆。若你束手无策，光知道敌人打算怎么碾碎你可毫无用处。",
				"rank": 3
			},
			{
				"id": "moff_echo_class_nhp",
				"name": "ECHO-Class NHP",
				"zh_name": "ECHO 级 NHP",
				"kind": "system",
				"type": "AI",
				"sp": 3,
				"tags": [
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_ai"
					}
				],
				"actions": [
					{
						"name": "永恒倒影",
						"activation": "Quick",
						"detail": "<p>直到你的下个回合开始前，每当<b>射程 10</b> 与视线范围内的任意敌对角色以<b>科技动作</b>指定你以外的角色为目标时，其必须进行一次<b>系统豁免</b>。失败时，其必须二选一：改为以你为目标，或者失去该动作。若你不在其射程内，其自动失去该动作。不指定角色为目标的科技动作不受影响。</p><p>处于<b>匿迹（Hidden）</b>状态时无法使用此动作。若你进入匿迹状态，此效果立即终止。</p>",
						"en": "Eternal Reflection"
					}
				],
				"description": "ECHO 诞生于最初针对“认知轨迹”的实验——参与研发的工程师最终惊觉，那道回荡而来的应声竟孕育出了某种自主意识。该项目随即被紧急叫停，但 ECHO-原型体却留存了下来。\n\n时至今日，没有任何一台 ECHO 会主动开启对话，它们也只会用对话者曾经向它们说过的词句来作答。每个人最终都会与 ECHO 慢慢磨合出一套专属语言。它们的性格往往也会映照出驾驶员的模样……但那终究只是浮于表层的倒影。ECHO 极少真正关心与自己互动之人——那对它们而言不过是又一种举止习惯。在表象之下，它们深不可测，只是静静凝望、倾听。\n\nECHO 级 NHP 专精于电子反制，能够将军团空间倒影投射到附近盟友身上，把来袭的黑客入侵尽数引向自己的机甲。据说 ECHO 们在战后会反复研读这些未遂的入侵指令，借此编织出一门独属于它们自己的军团空间语言。",
				"rank": 3
			}
		]
	},
	{
		"id": "ir_mf_iris-locus",
		"slug": "iris-locus",
		"name": "Iris Mk. II “Locus”",
		"zh_name": "伊里斯 Mk. II“轨迹”",
		"source": "IRIDIA",
		"origin_faction_id": "IRIDIA",
		"origin_faction": "伊瑞迪亚魔工坊",
		"base_frame_id": "ir_mf_iris",
		"base_frame_zh": "伊里斯",
		"base_frame_en": "Iris",
		"license_note": "隶属 伊里斯（Iris）牌照 II · 变体骨架",
		"mechtype": [
			"Artillery",
			"Controller"
		],
		"pdf_page": 50,
		"image": "assets/img/showcase/iridia/iris-locus.png",
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 6,
			"evasion": 10,
			"edef": 10,
			"heatcap": 6,
			"repcap": 4,
			"sensor_range": 15,
			"tech_attack": 1,
			"save": 10,
			"speed": 4,
			"sp": 6
		},
		"mounts": [
			"Main",
			"Heavy"
		],
		"traits": [
			{
				"name": "干扰反制",
				"en": "Disruption Counterbattery",
				"description": "<p><b>1/轮</b>：<b>1/轮</b>，当伊里斯的攻击命中一名敌对角色时，目标陷入<b>扰断（Disrupted）</b>，持续至你的下个回合开始。当处于扰断状态的角色消耗动作或<b>反应</b>以激活一项系统或特性时，你可以选择令其失去扰断状态；若如此做，目标必须二选一：放弃该动作或反应（将其消耗但无任何效果），或者允许你立刻对其发动一次<b>守望（Overwatch）</b>攻击。</p>"
			},
			{
				"name": "轨迹解析",
				"en": "Locus Analysis",
				"description": "<p><b>1/轮</b>：<b>1/轮</b>，当伊里斯消耗<b>锁定（Lock On）</b>时，可以在该次攻击结算前立刻对目标执行一次<b>扫描（Scan）</b>。</p>"
			},
			{
				"name": "脆弱",
				"en": "Fragile",
				"description": "<p>伊里斯在进行<b>机体</b>检定与豁免时承受 <b>+1 难度</b>。</p>"
			}
		],
		"core_system": {
			"name": "认知轨迹",
			"en": "Cognitive Locus",
			"active_name": "无中生有",
			"active_en": "Ex Nihilo",
			"activation": "Quick",
			"efficient": false,
			"active_effect": "<p>选择你<b>感应</b>范围内的一名角色。你对该角色执行一次<b>扫描（Scan）</b>，并获得一枚<b>低语骰（Whisper Die）</b>——以一枚 d6 计数，起始点数为 <b>1</b>。在你的回合开始时，或 <b>1/轮</b>当你对任意角色执行<b>扫描</b>时，将低语骰点数 <b>+1</b>，最高为 <b>6</b>。</p><p>在目标的每个回合开始时，选择目标身上数量等同于你低语骰当前点数的、需要消耗动作或<b>反应</b>才能使用的武器、系统或特性。同时，在 <b>3 点穿甲（AP）能量伤害</b>或 <b>2 热度</b>中任选其一。</p><p>在目标下个回合开始前，每当目标使用上述任一被选中的武器、系统或特性时，其必须在该动作或反应结算前承受你所选定的代价。</p><p>若目标被摧毁，你可以在本场景内再次使用此动作，并将低语骰重置为 <b>1</b>。</p>",
			"description": "千百道声音自骨架的每一个角落低语回荡。那是你的声音，回响千遍。你曾向虚空呼喊，而今虚空向你应答。\n\n它向你娓娓道来敌人的破绽，述说着维系其存在的纤细丝线——以及如何将其一刀剪断。",
			"integrated_weapons": [
				{
					"id": "moff_locus_integrated",
					"name": "Rangefinder",
					"zh_name": "测距仪",
					"kind": "weapon",
					"mount": "Auxiliary",
					"type": "Cannon",
					"range": [
						{
							"type": "Range",
							"val": 20
						}
					],
					"damage": [
						{
							"type": "Energy",
							"val": "1d3+1"
						}
					],
					"tags": [
						{
							"id": "tg_arcing"
						},
						{
							"id": "tg_smart"
						}
					]
				}
			]
		},
		"description": "“轨迹”这一代号，泛指各类遭到私自改装的伊里斯骨架——改装者旨在让驾驶员能够采取更具侵略性的战术，并更顺畅地与阿卡西感应套件对接。尽管在与联盟交战时期闻所未闻，这类改造如今却正悄然兴起，在那些与伊里斯感应套件共处过久、从而坚信唯有自己才该解决一切问题的驾驶员中尤为流行。\n\n这份执念通常会导致底盘被拆空大半，以便强行搭载远超安全规范的重型火炮与武装，确保驾驶员拥有足够火力去兑现自己的战场剖析。另一项核心改造则是将改良神经架构接入阿卡西套件，构筑出所谓的“认知轨迹”。该架构借助驾驶员自身心智的印记过滤原始数据，源源不断地输出瞬间即可理解的直觉情报。\n\n遗憾的是，这往往同时继承了伊里斯与厄倪俄两者的隐患：一台高度私人化、沦为驾驶员心智延伸的骨架，有时甚至极端到驾驶员必须全天候保持与认知轨迹的无线连接，否则便会迷失茫然、无法正常生活。\n\n尽管魔工坊早已明令禁止“轨迹”改装，仍有驾驶员前赴后继地铤而走险以求抢占先机——每个人都坚信自己会是那凤毛麟角、能够抵御意识融合的例外。尽管有人坚持得比旁人更久，但几乎所有人都终究会屈服并融为“轨迹”的一部分，其肉身不过化作千道低语中的区区一音。"
	},
	{
		"id": "ir_mf_nemesis",
		"slug": "nemesis",
		"name": "Nemesis",
		"zh_name": "涅墨西斯",
		"source": "IRIDIA",
		"origin_faction_id": "IRIDIA",
		"origin_faction": "伊瑞迪亚魔工坊",
		"license_note": "伊瑞迪亚魔工坊 · 独立 I–III 级牌照骨架",
		"mechtype": [
			"Striker"
		],
		"pdf_page": 52,
		"image": "assets/img/showcase/iridia/nemesis.png",
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 8,
			"evasion": 11,
			"edef": 8,
			"heatcap": 6,
			"repcap": 3,
			"sensor_range": 10,
			"tech_attack": 0,
			"save": 11,
			"speed": 5,
			"sp": 6
		},
		"mounts": [
			"Aux/Aux",
			"Main/Aux"
		],
		"traits": [
			{
				"name": "引力之翼",
				"en": "Gravitic Wings",
				"description": "<p>你可以选择将你的任意或全部移动视为<b>飞行（Flying）</b>。</p>"
			},
			{
				"name": "掠飞攻击",
				"en": "Flyby Attack",
				"description": "<p>在你的回合内，当你使用武器发动的<b>近战</b>攻击命中时，目标直到本回合结束前无法响应你的移动而执行<b>反应</b>。</p>"
			},
			{
				"name": "袭扰群敌",
				"en": "Harry the Pack",
				"description": "<p><b>1/轮</b>：<b>1/轮</b>，当你以<b>近战</b>攻击命中一名角色时，可以额外造成 <b>+1d6 额外伤害</b>。你不能连续两轮对同一名角色触发此特性。</p>"
			}
		],
		"core_system": {
			"name": "引力飞行发生器",
			"en": "Gravitic Flight Generator",
			"active_name": "女神之翼",
			"active_en": "Wings of the Goddess",
			"activation": "Protocol",
			"efficient": false,
			"active_effect": "<p>在本场景剩余时间内，由<b>引力之翼</b>赋予的飞行转为<b>悬浮（Hover）</b>，且你的移动忽略<b>交战（Engagement）</b>。</p><p>此外，当你触发<b>掠飞攻击</b>时，改为令目标直到其下个回合结束前无法执行任何<b>反应</b>（包括针对该次触发攻击的反应）。</p>",
			"description": "早在来到伊瑞迪亚之前，重力对涅墨西斯的束缚便已微乎其微——一套早期型号的引力斥力器便足以让它长时间自由翱翔。但当时的设计仍显得颇为笨拙。\n\n赫斯提亚审视了它，认为尚有不足。于是她怀着无尽慈悲拔擢了涅墨西斯，赐予它神圣恩泽，使其蜕变为真正的伊瑞迪亚骨架。自此，它再也无需屈从于物理法则的枷锁。\n\n如今每当涅墨西斯振翼升空，其翻折腾挪之姿皆违背常理。它从敌群间翩然脱身，连一丝反击破绽都不曾留给对手。它携带着伊瑞迪亚女神的威光降临战场。\n\n而你无处可逃。"
		},
		"description": "涅墨西斯的出身相当微妙。尽管赫斯提亚确实参与了最终定型，但它的原始机甲实则由那位受女神感召倒戈、并率领伊瑞迪亚军队作战的联盟枪骑兵带入星球。魔工坊究竟能否合法生产这台骨架，一度引发了与联盟之间颇为尴尬的交涉。好在原制造商早已被纳入 GMS 管辖之下，最终联盟授予了生产许可，避免了一场外交风波。\n\n由于与赫斯提亚的右臂渊源深厚，这台骨架在伊瑞迪亚历来享有崇高赞誉。许多人称其为女神的选民，即便在赫斯提亚失踪之后，依旧受她残存神意的庇佑与指引。虽然这种说法在星外鲜有人信，但涅墨西斯的驾驶员有时确实显得比常人多几分难以解释的好运——当然，谁也拿不出确凿证据。\n\n在战场上，涅墨西斯是一位难以捉摸的游击袭扰者。它常常游走于掩护盟友与猎杀孤立目标之间，最擅长规避缠斗消耗战。尽管伊瑞迪亚人对这台骨架不吝溢美之词——甚至有人觉得捧得太高——但驾驶员们自己心知肚明，他们的生死全系于并肩作战之人的技艺。任何心高气傲之辈坐进驾驶舱，锐气往往很快就会被现实磨平；正因如此，久经沙场的涅墨西斯驾驶员几乎个个都是小队凝聚力的核心。\n\n离开母星之后，涅墨西斯在星际间几乎毫不起眼，唯独有一处显著例外：鉴于它曾是一名叛逃者的座驾——哪怕事后查明背后存在极其特殊的可宥隐情——任何听说过伊瑞迪亚事件的司法/人权部（DoJ/HR）驾驶员见到它时难免心生芥蒂。通常这不会引发什么严重冲突，但涅墨西斯驾驶员偶尔仍免不了比旁人多尝几分冷眼。",
		"license_gear": [
			{
				"id": "moff_wingblade",
				"name": "Wingblade",
				"zh_name": "翼刃",
				"kind": "weapon",
				"mount": "Auxiliary",
				"type": "Melee",
				"range": [
					{
						"type": "Threat",
						"val": 2
					}
				],
				"damage": [
					{
						"type": "Energy",
						"val": "1d3"
					}
				],
				"tags": [
					{
						"id": "tg_accurate"
					}
				],
				"description": "“战争会暴露出你真正的模样——你愿为何而战，又会以何种手段行事。战火之中，没人能真正当得了天使，但你仍必须去尝试。试着拯救他人，试着让这一切不致徒劳，试着不要沦为你誓言阻止的模样。”",
				"rank": 1
			},
			{
				"id": "moff_chaff_launcher",
				"name": "Chaff Launcher",
				"zh_name": "箔条发射器",
				"kind": "system",
				"type": "System",
				"sp": 1,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p><b>1/场景</b>，当一名角色对你掷攻击骰时，你可以作为<b>反应</b>触发此系统，令该次攻击承受 <b>+2 难度</b>。攻击结算完成后，你可以向任意方向移动至多 <b>2 格</b>。此移动忽略<b>交战</b>且不触发反应。</p>",
				"description": "“你救不了所有人。无论你的事业多么正义，战场上总免不了失去某些人——许许多多的人。你唯一能做的，就是竭力让自己活下来，然后继续战斗。至于哀悼逝者，留待战后再说吧。”",
				"rank": 1
			},
			{
				"id": "moff_plasma_sabre",
				"name": "Plasma Sabre",
				"zh_name": "等离子军刀",
				"kind": "weapon",
				"mount": "Main",
				"type": "Melee",
				"range": [
					{
						"type": "Threat",
						"val": 3
					}
				],
				"damage": [
					{
						"type": "Energy",
						"val": "2"
					}
				],
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"on_crit": "目标必须通过一次<b>工程豁免</b>，否则陷入<b>受损（Impaired）</b>，持续至其下个回合结束。",
				"effect": "<p>若此武器命中位于<b>威胁 2</b> 内的目标，其基础伤害改为 <b>4 能量伤害</b>；若命中位于<b>威胁 1</b> 内的目标，其基础伤害改为 <b>6 能量伤害</b>。对此武器威胁值的任何修正都不会扩大上述基础伤害变化的生效范围。</p>",
				"description": "“当年还在联盟服役时，我习惯挥舞实体刀剑。后来为何改了？我可以告诉你，能量刃能随战况重塑形态，或是破甲切割更胜一筹——可那些全都是谎话。真相只是因为它们足够轻盈，挥起来不像真的在抡一把兵器……于是假装自己没有在杀人，便显得容易了那么一点。”",
				"rank": 2
			},
			{
				"id": "moff_targeting_uplink",
				"name": "Targeting Uplink",
				"zh_name": "索敌上行链",
				"kind": "mod",
				"sp": 2,
				"allowed_types": [
					"Melee",
					"CQB",
					"Rifle",
					"Launcher",
					"Cannon",
					"Nexus"
				],
				"tags": [
					{
						"id": "tg_limited",
						"val": 3
					},
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>当你使用安装了此改装的武器命中一名敌对角色时，你可以消耗 1 次使用次数，使盟友下一次针对该角色的攻击掷骰获得 <b>+1 准度</b>。受益于此加值的攻击同时获得<b>穿甲（AP）</b>。</p>",
				"description": "“说来可笑，人为替自己开脱罪责竟能走到这般地步。标定死刑目标的指挥官可以告诉自己，扣动扳机的并非她；听令开火的士兵也可以安慰自己，真正该担责的并不是执行命令的他。”",
				"rank": 2
			},
			{
				"id": "moff_supersonic_booster",
				"name": "Supersonic Booster",
				"zh_name": "超音速推进器",
				"kind": "system",
				"type": "System",
				"sp": 3,
				"tags": [
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_limited",
						"val": 1
					}
				],
				"actions": [
					{
						"name": "超音速推进器",
						"activation": "Free",
						"detail": "<p>消耗 1 次使用次数，作为<b>自由动作</b>执行一次<b>推进（Boost）</b>。此次移动必须沿笔直方向行进，但忽略<b>交战</b>且不会触发反应。此动作每轮至多使用 <b>1 次</b>。</p>"
					}
				],
				"description": "“你逃不开自己的过去。你可以躲藏，可以试图忘却，但它终究会追上你。你会反复思量自己原本可以踏上的道路、曾做出的抉择。我总在想，当初我是否本能阻止这一切。那本该轻而易举。可我终究没能下得了手。人人都说那是‘她’的蛊惑，可……万一不是呢？那又说明我是个什么样的人？”",
				"rank": 3
			},
			{
				"id": "moff_tactical_coordination_suite",
				"name": "Tactical Coordination Suite",
				"zh_name": "战术协同套件",
				"kind": "system",
				"type": "System",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"actions": [
					{
						"name": "战术协同套件",
						"activation": "Full",
						"detail": "<p>选择视线内至多 <b>2 名</b>盟友角色。每名所选盟友可以立刻作为<b>反应</b>执行一次非<b>交火（Skirmish）</b>的<b>快速动作</b>。作为该动作一部分而进行的任何移动均忽略<b>交战</b>且不触发反应。此系统每场景至多激活 <b>1 次</b>。</p>"
					}
				],
				"description": "“显然，没人知道我从何而来。直到今天，我依然是他们敬爱的‘将军’——尽管我痛恨这个头衔。我曾是他们的救星，是唯一能从天外恶魔手中拯救他们的希望。可那一切全建立在谎言之上。若他们知晓真相，还会追随我吗？我对此深表怀疑。但他们已经知道了一切需要知道的事——对一名好士兵而言，这就够了，不是吗？这样对所有人都好。他们不必替我分担双手的血污。”",
				"rank": 3
			}
		]
	},
	{
		"id": "ir_mf_nemesis-champion",
		"slug": "nemesis-champion",
		"name": "Nemesis Mk. I “Champion”",
		"zh_name": "涅墨西斯 Mk. I“冠军”",
		"source": "IRIDIA",
		"origin_faction_id": "IRIDIA",
		"origin_faction": "伊瑞迪亚魔工坊",
		"base_frame_id": "ir_mf_nemesis",
		"base_frame_zh": "涅墨西斯",
		"base_frame_en": "Nemesis",
		"license_note": "隶属 涅墨西斯（Nemesis）牌照 II · 变体骨架",
		"mechtype": [
			"Striker",
			"Support"
		],
		"pdf_page": 55,
		"image": "assets/img/showcase/iridia/nemesis-champion.png",
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 8,
			"evasion": 10,
			"edef": 6,
			"heatcap": 6,
			"repcap": 4,
			"sensor_range": 10,
			"tech_attack": 0,
			"save": 11,
			"speed": 5,
			"sp": 5
		},
		"mounts": [
			"Main",
			"Flex"
		],
		"traits": [
			{
				"name": "引力之翼",
				"en": "Gravitic Wings",
				"description": "<p>你可以选择将你的任意或全部移动视为<b>飞行（Flying）</b>。</p>"
			},
			{
				"name": "空中舞者",
				"en": "Aerial Dancer",
				"description": "<p>在你的回合内，当你处于<b>飞行</b>状态并以<b>近战</b>武器攻击一名敌对角色时，即便你本回合未进行移动，仍可在回合结束时继续保持飞行。</p>"
			},
			{
				"name": "引导战流",
				"en": "Direct The Flow",
				"description": "<p><b>2/轮</b>，当视线内的一名敌对角色被一次攻击命中时，你可以推动位于该受击角色 <b>3 格</b>内的一名盟友。若发生在你的回合，此推动为向任意方向至多 <b>3 格</b>；若发生在其他任意回合，此推动为向任意方向 <b>1 格</b>。此特性每回合至多触发 <b>1 次</b>。</p>"
			}
		],
		"core_system": {
			"name": "冠军之刃",
			"en": "Champion's Blade",
			"active_name": "释放风暴",
			"active_en": "Unleash Tempest",
			"activation": "Protocol",
			"efficient": true,
			"active_effect": "<p>你可以立即切换<b>风暴之刃</b>当前使用的形态。此外，直到你的下个回合开始前，它获得<b>精准（Accurate）</b>与<b>可靠 3（Reliable 3）</b>。</p>",
			"description": "我将身为领袖，永不退避于战阵之前。\n\n我将化作旗帜，展翼高飞，为绝望者重燃希望。\n\n我将身为英雄，护佑无辜直至最后一息。\n\n然最重要的是，我将成为冠军，永怀无畏与赤诚。携雷霆风暴之怒与不屈荣耀，永不动摇，永不言败。\n\n——托名《冠军誓言》",
			"passive_name": "风暴之刃架势",
			"passive_en": "Stormblade Stance",
			"passive_effect": "<p>在每个场景开始时，为你的<b>风暴之刃</b>选择一种架势：<b>啸风</b>、<b>轰雷</b>或<b>炽电</b>。该武器在本场景内获得对应架势所列出的伤害类型、标签与效果。</p>",
			"integrated_weapons": [
				{
					"id": "moff_champion_integrated",
					"name": "Stormblade",
					"zh_name": "风暴之刃",
					"kind": "weapon",
					"mount": "Main",
					"type": "Melee",
					"profiles": [
						{
							"name": "啸风架势",
							"range": [
								{
									"type": "Threat",
									"val": 2
								}
							],
							"damage": [
								{
									"type": "Kinetic",
									"val": "1d6+4"
								}
							],
							"tags": [],
							"on_crit": "你的目标陷入<b>缓慢（Slowed）</b>，持续至其下个回合结束。",
							"effect": "<p>你获得 <b>+1 速度</b>，且在执行<b>推进（Boost）</b>时忽略<b>交战（Engagement）</b>。</p>"
						},
						{
							"name": "轰雷架势",
							"range": [
								{
									"type": "Threat",
									"val": 2
								}
							],
							"damage": [
								{
									"type": "Explosive",
									"val": "1d6+4"
								}
							],
							"tags": [
								{
									"id": "tg_knockback",
									"val": 3
								}
							],
							"on_crit": "你的目标被击倒陷入<b>伏卧（Prone）</b>。"
						},
						{
							"name": "炽电架势",
							"range": [
								{
									"type": "Threat",
									"val": 2
								}
							],
							"damage": [
								{
									"type": "Energy",
									"val": "1d6+4"
								}
							],
							"tags": [
								{
									"id": "tg_ap"
								},
								{
									"id": "tg_overkill"
								}
							],
							"on_crit": "你的目标陷入<b>受损（Impaired）</b>，持续至其下个回合结束。"
						}
					]
				}
			]
		},
		"description": "“冠军”只是事后才被追授了“涅墨西斯”之名——它原本是德尔塔财团铸造厂唯一拿得出手的成功产品。后来它被收购并编入 GMS 的某条特种机甲分销线，定位为空战单位，一直是不温不火的小众机型，直到阴差阳错地卷入伊瑞迪亚事件。\n\n与经赫斯提亚改造的涅墨西斯不同，“冠军”是不折不扣的战场指挥官，始终屹立于激战正酣的战线中央。其战术计算机可与队友机体深度互联，能够打出令人惊叹的协同配合——无论是“冠军”还是旁人攻击敌人所制造的刹那破绽，盟友皆能顺势乘虚而入。\n\n“冠军”最引人注目的特征，无疑是它手中挥舞的那柄巨剑。它能够直接从机甲底盘导引电流，使“冠军之刃”在鏖战之中化作风暴的化身——也因此博得了“风暴之刃”的俗称。\n\n然而，“风暴之刃”最终却成了“冠军”在伊瑞迪亚没落淘汰的根源，并直接促成了正统涅墨西斯的诞生。这柄利剑需要极高超的技艺方能驾驭，而星球上几乎无人具备相应天赋或钻研意愿——但凡愿意苦练近战格斗之人，早已被分流去驾驶上手门槛更低的厄倪俄。\n\n自那以后，“冠军”再度沉寂为一件冷门奇物。在魔工坊掌握蓝图的所有机型中，它最缺乏“魔工坊味”，通常唯有接到特别定制订单才会打印生产，在星外目录中更是几乎难觅踪影。放眼群星，但凡听闻过这台骨架——哪怕是通过 GMS 渠道——更别说亲自驾驭它的人，多半都是些相当特立独行的怪才。"
	},
	{
		"id": "ir_mf_nyx",
		"slug": "nyx",
		"name": "Nyx",
		"zh_name": "倪克斯",
		"source": "IRIDIA",
		"origin_faction_id": "IRIDIA",
		"origin_faction": "伊瑞迪亚魔工坊",
		"license_note": "伊瑞迪亚魔工坊 · 独立 I–III 级牌照骨架",
		"mechtype": [
			"Controller"
		],
		"pdf_page": 57,
		"image": "assets/img/showcase/iridia/nyx.png",
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 6,
			"evasion": 10,
			"edef": 7,
			"heatcap": 5,
			"repcap": 3,
			"sensor_range": 10,
			"tech_attack": 0,
			"save": 11,
			"speed": 6,
			"sp": 8
		},
		"mounts": [
			"Flex",
			"Heavy"
		],
		"traits": [
			{
				"name": "叠加态",
				"en": "Superposition",
				"description": "<p>每当你部署一架<b>无人机</b>时，改为将其同时部署在两个有效空间中。</p><p>在其位置首次产生实际影响时（如判定<b>交战</b>、被选为攻击目标、有角色进入受其影响的位置等），你立刻决定它“真正”占据哪一个空间，并将另一处的存在移除。</p><p>举例而言，若无人机的真实所在并非有效目标，触发该判定的效果便可能对无人机完全无效；又若无人机的真实所在不会引发交战，触发角色亦不会与其进入交战状态。</p>"
			},
			{
				"name": "夜之斗篷",
				"en": "Cloak of Night",
				"description": "<p>当倪克斯处于<b>匿迹（Hidden）</b>状态时，同时获得<b>隐形（Invisible）</b>。这可使其在开阔地带依然维持匿迹状态。</p>"
			},
			{
				"name": "相位偏移",
				"en": "Phase Shift",
				"description": "<p>处于<b>隐形（Invisible）</b>状态时，倪克斯的攻击掷骰忽略目标的<b>隐形</b>状态。</p>"
			}
		],
		"core_system": {
			"name": "幻影发生器",
			"en": "Phantasm Generator",
			"active_name": "暗夜幻影",
			"active_en": "Night Phantasms",
			"activation": "Quick",
			"efficient": false,
			"active_effect": "<p>在你<b>感应</b>范围内的空闲有效空间中放置 <b>6 枚幻影标记（Phantasm Tokens）</b>（即使位于视线之外）。这些标记不占据空间，也不会以任何方式阻碍角色。</p><p><b>1/轮</b>，在任意角色的回合开始时，你可以作为<b>反应</b>将自己的一架<b>无人机</b>部署至一枚幻影标记所在的位置，并移除该标记。</p><p>此外，每当你失去<b>匿迹（Hidden）</b>状态时，你可以<b>瞬间移动</b>至一枚幻影标记所在的位置，并移除该标记。</p><p>在上述两种情形下，若该标记所在空间已被占据，你或该无人机改为出现在最近的未被占据空间（若有多个等距空间，由你选择）。</p>",
			"description": "一团渴望逸出的虚无漆黑之核。渴望被塑形，渴望笼罩大地，渴望藏匿一切不愿被寻见之物。\n\n这片虚空绝对而纯粹，直至你最终跨步而出。它将在怀抱中庇佑你，如毛毯般覆护周身——于你是慰藉，于敌手则是彻骨惊恐。"
		},
		"description": "虽然阿尔忒弥斯是伊瑞迪亚战败后魔工坊投产的第一台机甲，但它的设计蓝图本来就几乎完整无缺——即便赫斯提亚若有余暇或许能将能量传导调校得更平稳些，原案本身已足以投入实用。但从倪克斯开始，一切截然不同。\n\n魔工坊第一次面临这样的难题：手头是一堆确实能够运转、他们却对原理一无所知的部件，而他们必须从中拼凑出一台可用的机甲。数年之间，无数台倪克斯原型机被制造出来又遭废弃，绝大多数都沦为零件彼此格格不入的残次品。摸着石头过河成了唯一准则，失败更是家常便饭，有时甚至酿成灾难性事故。\n\n倪克斯竟能从那样的炼狱中脱颖而出、运转得如此丝滑顺畅，本身便是一场奇迹。尽管它体内的各个组件偶尔看似暗自较劲，整机却成功化作一台线条流畅的隐匿无人机平台，而且还藏着几手出其不意的绝活。\n\n不过，拼合出身也赋予了它一点古怪脾气——驾驶员们常反映倪克斯颇有些阴晴不定。每一台倪克斯几乎都有一套独一无二的“小仪式”，驾驶员必须照做才能避免报错，而且某台机甲上的毛病在另一台倪克斯身上永远无法复现。这些“迷信习惯”有时甚至会蔓延到战场之外，不少驾驶员哪怕在休班期间也会按特定规矩行事，只求自家机甲运转顺遂。\n\n关于各台倪克斯的轶事向来不胫而走，尽管其中十之八九纯属道听途说。有人说某位驾驶员归来时发现倪克斯把自己锁在外面、径自开启了夜之斗篷；有人说某台骨架在驾驶员阵亡瞬间凭空蒸发；还有人说某位驾驶员走出驾驶舱时，眼前已不再是出发时的世界……无论真假，有一点始终毋庸置疑：倪克斯似乎既带着几分捉弄人的幽默感，又与驾驶员结下了深厚羁绊——只是你永远猜不透今天轮到哪一面登场。",
		"license_gear": [
			{
				"id": "moff_grav_drone",
				"name": "Grav Drone",
				"zh_name": "引力无人机",
				"kind": "system",
				"type": "Drone",
				"sp": 2,
				"tags": [
					{
						"id": "tg_limited",
						"val": 4
					},
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>消耗 1 次使用次数，将一架<b>引力无人机</b>部署至你<b>感应</b>与视线范围内的任意空闲空间。它在判定<b>交战（Engagement）</b>时视为<b>大小 3</b>。引力无人机无法被召回，并在场景结束时失效。</p>",
				"deployables": [
					{
						"name": "引力无人机",
						"type": "Drone",
						"detail": "<p>引力无人机在判定<b>交战（Engagement）</b>时视为<b>大小 3</b>。</p>",
						"en": "Grav Drone",
						"activation": "Quick",
						"size": 0.5,
						"hp": "5",
						"evasion": "10",
						"edef": "10"
					}
				],
				"description": "体内封存着一枚微型奇点，这类无人机的寿数仅以数分钟计。一旦启动，其内蕴含的恐怖引力便会立刻开始从内部将机体撕裂。",
				"rank": 1
			},
			{
				"id": "moff_pitch_black",
				"name": "PITCH BLACK",
				"zh_name": "漆黑",
				"kind": "system",
				"type": "Tech",
				"sp": 1,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"actions": [
					{
						"name": "巧手戏法",
						"activation": "Quick Tech",
						"detail": "<p>指定你<b>感应</b>范围内的两个<b>大小 1/2</b> 或<b>大小 1</b> 的<b>无人机</b>或<b>可展开物</b>。将其<b>瞬间移动</b>，互换二者的位置。</p>",
						"en": "Sleight of Hand"
					},
					{
						"name": "幻象丛生",
						"activation": "Quick Tech",
						"detail": "<p>指定你<b>感应</b>范围内的一个<b>可展开物</b>或<b>无人机</b>。它陷入<b>隐形（Invisible）</b>，持续至你的下个回合开始，且你可以令其立刻进入<b>匿迹（Hidden）</b>状态。</p>",
						"en": "Phantasmagoria"
					}
				],
				"description": "“我知道我们这儿干的活大多都不甚明其所以然，可这段代码着实最让我发怵。女神的大多数魔法都直截了当。可这个？你一运行它，整个世界就骤然陷入一片死黑，哪怕只有一瞬——刚好够你察觉到。紧接着，某些事物便悄然改变了。通常只是些微末变动，有时却惊天动地。但真正令人毛骨悚然的时刻，是你眼前居然看不出任何变化……”",
				"rank": 1
			},
			{
				"id": "moff_phase_nexus",
				"name": "Phase Nexus",
				"zh_name": "相位巢房",
				"kind": "weapon",
				"mount": "Main",
				"type": "Nexus",
				"range": [
					{
						"type": "Line",
						"val": 10
					}
				],
				"damage": [
					{
						"type": "Energy",
						"val": "1d3"
					}
				],
				"tags": [
					{
						"id": "tg_smart"
					},
					{
						"id": "tg_seeking"
					},
					{
						"id": "tg_ap"
					},
					{
						"id": "tg_inaccurate"
					}
				],
				"description": "搭载此武器的无人机内建了倪克斯相位偏移技术的变体模块。尽管它能让射束洞穿几乎一切阻碍，但只要相位波动稍有偏差，就连正中靶心的一击也可能凭空落空。",
				"rank": 2
			},
			{
				"id": "moff_shroud_drone",
				"name": "Shroud Drone",
				"zh_name": "帷幕无人机",
				"kind": "system",
				"type": "Drone",
				"sp": 2,
				"tags": [
					{
						"id": "tg_limited",
						"val": 2
					},
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>消耗 1 次使用次数，将一架<b>帷幕无人机</b>部署至你<b>感应</b>与视线范围内的任意空闲空间。它会在自身周围创造一片<b>爆发 2</b> 区域。至少部分位于该区域内的角色无法将视线延伸出该区域之外。完全位于区域外或离开该区域的角色不受影响。帷幕无人机无法被召回，并在场景结束时失效。</p>",
				"deployables": [
					{
						"name": "帷幕无人机",
						"type": "Drone",
						"detail": "<p>帷幕无人机在自身周围创造一片<b>爆发 2</b> 区域。至少部分位于该区域内的角色无法将视线延伸出该区域之外。完全位于区域外或离开该区域的角色不受影响。</p>",
						"en": "Shroud Drone",
						"activation": "Quick",
						"size": 0.5,
						"hp": "5",
						"evasion": "10",
						"edef": "10"
					}
				],
				"description": "帷幕区域并非真正制造出黑暗，而是生成一道亚稳态力场，令任何企图穿透力场向外窥探的生物或仪器观测手段尽数失灵——肉眼亦不例外。",
				"rank": 2
			},
			{
				"id": "moff_binary_pulse_nexus",
				"name": "Binary-Pulse Nexus",
				"zh_name": "双脉冲巢房",
				"kind": "weapon",
				"mount": "Heavy",
				"type": "Nexus",
				"range": [
					{
						"type": "Range",
						"val": 10
					},
					{
						"type": "Blast",
						"val": 1
					}
				],
				"damage": [
					{
						"type": "Energy",
						"val": "1d6+3"
					}
				],
				"tags": [
					{
						"id": "tg_smart"
					},
					{
						"id": "tg_loading"
					}
				],
				"effect": "<p>在所有伤害结算完毕后，<b>溅射</b>区域内的所有角色均被推至区域外最近的空间，且必须通过一次<b>机体豁免</b>，否则被击倒陷入<b>伏卧（Prone）</b>。</p>",
				"description": "以单程自毁无人机作为弹头，令此武器得名的“双脉冲”源自两段接踵而至的引爆：第一段炸裂无人机外壳，向四周泼洒致命破片；第二段则释放出足以将整台机甲震翻倒地的猛烈冲击波。",
				"rank": 3
			},
			{
				"id": "moff_aether_class_nhp",
				"name": "AETHER-Class NHP",
				"zh_name": "AETHER 级 NHP",
				"kind": "system",
				"type": "Drone",
				"sp": 3,
				"tags": [
					{
						"id": "tg_ai"
					},
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_invisible"
					}
				],
				"effect": "<p>作为<b>快速动作</b>，此系统可以作为一架<b>无人机</b>部署至你<b>感应</b>与视线范围内的空闲空间。</p><p>部署期间，此无人机拥有<b>感应 3</b>，并共享你的<b>速度</b>。它可以在你的回合内独立移动，但无法执行任何其他动作。若你可以<b>飞行</b>或<b>瞬间移动</b>，它也可以。位于此无人机感应范围内的空间均视为位于你自身的感应范围内，但你仍须从自身机甲位置判定视线。任何以攻击掷骰未命中此无人机的敌对角色均陷入<b>锁定（Lock On）</b>。</p><p>你可以作为<b>快速动作</b>召回此无人机，或将其重新部署至你<b>感应</b>范围内的另一处空间。</p><p>未部署期间，你的机甲获得 <b>AI</b> 属性。仅当此 NHP 未部署时方可向其移交机甲控制权，且在部署前它必须先交还机甲控制权。</p><p>若 AETHER 发生<b>层流（Cascade）</b>，不会触发常规层流效果；改为若此无人机尚未部署则立即自动部署，你无法控制它或受益于其任何效果，且它既不视为盟友也不视为你的无人机。此效果持续至常规层流本应结束之时。</p>",
				"deployables": [
					{
						"name": "AETHER 级无人机",
						"type": "Drone",
						"detail": "<p>AETHER 无人机拥有<b>感应 3</b>，并共享你的<b>速度</b>。它可以在你的回合内独立移动，但无法执行任何其他动作。若你可以<b>飞行</b>或<b>瞬间移动</b>，它也可以。位于此无人机感应范围内的空间均视为位于你自身的感应范围内，但你仍须从自身机甲位置判定视线。任何以攻击掷骰未命中此无人机的敌对角色均陷入<b>锁定（Lock On）</b>。</p>",
						"en": "AETHER-Class Drone",
						"activation": "Quick",
						"size": 1,
						"hp": "10",
						"evasion": "10",
						"edef": "10"
					}
				],
				"description": "AETHER 级 NHP 的构成迥异于常规型号。它们并非单一完整的心智本质，而是由二三十枚仅具兽类般本能智慧的半意识碎片彼此聚合，构筑起层层叠叠的复合群落，最终汇集成宏大的 AETHER 整体。在非战斗场合，它们常会切分出自身片段去操纵自主程度各异的从属体，但踏上战场便需要 AETHER 全神贯注的完整临场。不过，突如其来的剧烈创伤足以震碎这份凝聚力，令 NHP 的每一份碎片各自听凭本能四散行事。\n\nAETHER 们永远保持着无可救药的乐观——往往乐观得令人牙痒，甚至到了危及自身的地步。它们坚信自己能挺过一切难关，面对任何反面证据都只会轻描淡写地摆手说“船到桥头自然直”。这份性情同样延续到了战场上：它们兴高采烈地在敌群间左冲右突，笃信搭档定会护自己周全，单纯为能帮上忙而雀跃不已。\n\n一旦 AETHER 许久未接受循环重置，征兆通常显而易见：它会开始强行把自己的乐观变成现实。它会向任何在它看来“破坏美好图景”的事物勃然大怒，并试图铲除或绕过这些障碍——愤世嫉俗的驾驶员自然也位列其中。",
				"rank": 3
			}
		]
	},
	{
		"id": "ir_mf_selene",
		"slug": "selene",
		"name": "Selene",
		"zh_name": "塞勒涅",
		"source": "IRIDIA",
		"origin_faction_id": "IRIDIA",
		"origin_faction": "伊瑞迪亚魔工坊",
		"base_frame_id": "ir_mf_nyx",
		"base_frame_zh": "倪克斯",
		"base_frame_en": "Nyx",
		"license_note": "隶属 倪克斯（Nyx）牌照 II · 变体骨架",
		"mechtype": [
			"Controller",
			"Defender"
		],
		"pdf_page": 61,
		"image": "assets/img/showcase/iridia/selene.png",
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 6,
			"evasion": 8,
			"edef": 9,
			"heatcap": 5,
			"repcap": 4,
			"sensor_range": 5,
			"tech_attack": 0,
			"save": 11,
			"speed": 5,
			"sp": 8
		},
		"mounts": [
			"Flex",
			"Heavy"
		],
		"traits": [
			{
				"name": "敬意信物",
				"en": "Token of My Esteem",
				"description": "<p>你在部署、重新部署或移动（包括经由天赋触发的移动）<b>无人机</b>或<b>可展开物</b>时，可视为自己正位于任意盟友机甲角色所在的空间中。从该位置计算时，你仍使用自身的<b>感应</b>数值。</p><p>当与你某架无人机相邻的盟友角色执行<b>标准移动</b>时，该无人机只要不脱离与该角色的相邻状态，即可随其同步镜像移动。此移动忽略<b>交战</b>且不触发反应。</p>"
			},
			{
				"name": "月华结界",
				"en": "Lunar Warding",
				"description": "<p><b>1/轮</b>，当一名盟友角色承受伤害时，选择一架与其相邻的你的<b>无人机</b>。该无人机承受一半伤害，盟友承受剩余伤害。此分摊在所有其他伤害减免之后结算。</p><p>每当你的一架无人机被摧毁时，与其相邻的一名盟友获得 <b>3 护盾（Overshield）</b>。</p>"
			},
			{
				"name": "银纱",
				"en": "Silver Veil",
				"description": "<p>塞勒涅免疫<b>锁定（Lock On）</b>。</p>"
			}
		],
		"core_system": {
			"name": "跨跃迁网格",
			"en": "Transwarp Grid",
			"active_name": "光辉朝圣",
			"active_en": "Radiant Pilgrimage",
			"activation": "Quick",
			"efficient": false,
			"active_effect": "<p>除塞勒涅自身<b>无人机</b>以外的所有盟友角色，均可<b>瞬间移动</b>至由其选择的、与塞勒涅或其任意一架无人机相邻的空间。</p>",
			"description": "作为后来小型化应用于厄庇俄涅技术的原型，工程师在机甲底盘与每架无人机内均植入了跨跃迁核心。由众多跃迁节点编织而成的矩阵足以将整片战场纳入力场覆盖。\n\n遗憾的是，这类设计最终被认定不具实用性——它只能把人拉向发生器所在处，无法精准投送至任意所需点位，且核心在单次激发后便会彻底烧毁。",
			"passive_name": "伴随无人机",
			"passive_en": "Companion Drone",
			"passive_effect": "<p>你的机甲内建一架<b>伴随无人机（Companion Drone）</b>。此无人机可作为<b>快速动作</b>部署至你<b>感应</b>范围内的任意空间，并共享你的<b>回避</b>与<b>电子防御</b>。</p><p>当盟友角色与该无人机相邻时，其在移动与发动<b>远程</b>攻击时忽略<b>交战（Engagement）</b>。</p><p>当你<b>休息</b>、执行<b>全面维修</b>，或在执行<b>稳住阵脚</b>时划去 1 点维修，你的无人机回复全部 <b>HP</b>，且若已被摧毁则自动修复。</p><p>此无人机可作为<b>快速动作</b>被召回，或重新部署至你<b>感应</b>范围内的另一处空间。</p>",
			"deployables": [
				{
					"name": "伴随无人机",
					"en": "Companion Drone",
					"type": "Drone",
					"activation": "Quick",
					"recall": "Quick",
					"redeploy": "Quick",
					"size": 0.5,
					"hp": "5 + 毅力",
					"evasion": "共享机身回避",
					"edef": "共享机身电子防御",
					"detail": "<p>当盟友角色与该无人机相邻时，其在移动与发动<b>远程</b>攻击时忽略<b>交战（Engagement）</b>。</p>"
				}
			]
		},
		"description": "在数不胜数的倪克斯原型机中，日后演变为“塞勒涅”的这一台显得弥足珍贵——它竟成功交出了几分亮眼答卷。尽管测试阶段被判为废案，一位极度执着的工程师毅然将其从报废熔炉边救下，当作自己的业余心血悉心打磨。\n\n身为银之女士的门徒，他敏锐地察觉到这台机甲的运作方式与自己信仰的习俗何其契合。例如，将系统托付他人以便远程激发的设计，令人联想起门徒间互赠小雕像的传统——也正因如此，如今绝大多数塞勒涅的无人机都被塑成或绘上各式动物模样，哪怕后来者早已不甚清楚其中缘由。\n\n当然，研发之路绝非坦途。直到倪克斯问世许久之后，塞勒涅才勉强迈入常规量产门槛，甚至几度险些夭折。有一次臭名昭著的事故中，跨跃迁网格原型机发生故障，直接把整座工坊的零件炸飞散落了半个伊瑞迪亚——塞勒涅主体虽被寻回，但焦黑的残片至今仍能在南方温带地区被人拾获。\n\n尽管定位小众，塞勒涅仍在伊瑞迪亚开辟出了一片稳固的立足之地，尤其深受收复者与门徒青睐。他们在彼此间养成了一项独特习俗：每逢塞勒涅驾驶员相遇，便会互相交换机甲零件；日后哪怕重新打印新机——即便不再是塞勒涅——也定会竭力打捞并装回那些承载情谊的部件。服役最久的塞勒涅骨架几乎宛如一座座移动博物馆，每一块装甲都镌刻着一段故事。这份文化虽脱胎于门徒传统，却早已超越源头、绽放出独一无二的光彩——而这，或许正是对塞勒涅最贴切的写照。"
	},
	{
		"id": "ir_mf_persephone",
		"slug": "persephone",
		"name": "Persephone",
		"zh_name": "珀耳塞福涅",
		"source": "IRIDIA",
		"origin_faction_id": "IRIDIA",
		"origin_faction": "伊瑞迪亚魔工坊",
		"license_note": "伊瑞迪亚魔工坊 · 独立 I–III 级牌照骨架",
		"mechtype": [
			"Striker",
			"Controller"
		],
		"pdf_page": 63,
		"image": "assets/img/showcase/iridia/persephone.png",
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 8,
			"evasion": 6,
			"edef": 8,
			"heatcap": 8,
			"repcap": 4,
			"sensor_range": 5,
			"tech_attack": -2,
			"save": 11,
			"speed": 4,
			"sp": 5
		},
		"mounts": [
			"Main",
			"Flex",
			"Heavy"
		],
		"traits": [
			{
				"name": "零点反应堆",
				"en": "Zero-Point Reactor",
				"description": "<p>当珀耳塞福涅未处于<b>超温危域（Danger Zone）</b>时，获得 <b>+2 装甲</b>。当珀耳塞福涅处于<b>超温危域</b>时，获得 <b>+1 速度</b>，且与其相邻开始回合的敌对角色承受 <b>2 热度</b>。</p>"
			},
			{
				"name": "冰霜之径",
				"en": "Ice Trail",
				"description": "<p>珀耳塞福涅在执行<b>推进（Boost）</b>时忽略<b>困难地形</b>与<b>交战（Engagement）</b>。</p>"
			},
			{
				"name": "热能激发",
				"en": "Thermal Excitation",
				"description": "<p><b>1/轮</b>，当珀耳塞福涅清除至少 <b>1 点热度</b>时，对<b>射程 3</b> 内的一名角色造成 <b>2 热度</b>。</p>"
			}
		],
		"core_system": {
			"name": "零点反应堆",
			"en": "Zero-Point Reactor",
			"active_name": "绝对零度",
			"active_en": "Absolute Zero",
			"activation": "Full",
			"efficient": false,
			"active_effect": "<p>珀耳塞福涅以及<b>爆发 2</b> 范围内的所有角色清除全部<b>热度</b>。除使用者外的角色每借此清除 <b>1 点热度</b>，便承受 <b>2 点穿甲（AP）能量伤害</b>。</p><p>爆发范围内除使用者外的所有角色均必须进行一次<b>工程豁免</b>，失败则陷入<b>固定（Immobilized）</b>，持续至场景结束或该角色消耗一次<b>快速动作</b>通过<b>机体豁免</b>为止。未曾清除任何热度的角色（包括没有<b>热度上限</b>的角色）在进行此次初始豁免时承受 <b>+1 难度</b>。</p>",
			"description": "作为整台珀耳塞福涅围绕构筑的核心，零点反应堆会根据倾注其内的热能多寡展现出奇特反应：低温运行时，厚重寒霜覆护骨架周身；一旦温度攀升，它反倒会令整机机构进入超频狂飙状态。\n\n涌入反应堆的庞大能量必须受到严密约束——一旦逼迫过甚，零点反应堆便会作为反制，令周边区域的一切热能瞬间归零。这对未受妥善防护的任何人而言都极度致命，绝不建议刻意诱发。"
		},
		"description": "珀耳塞福涅在魔工坊的谱系中占据着相当耐人寻味的位置。尽管它是不折不扣的伊瑞迪亚本土骨架——不同于涅墨西斯那样出身外来——但它的渊源既不属于赫斯提亚的蓝图，也非出自她的元宝库，而是源于某种截然不同的存在。\n\n这台骨架的核心乃是“零点反应堆”。魔工坊围绕这项技术构筑了一切，甚至成功将其复刻量产……却无人能回答它究竟从何而来。\n\n这枚反应堆回收自一台在清算军某次入侵中被击毁的奇特孤品机甲。尽管历经百般检测，只要采取恰当防护措施，它似乎完全安全无害——没有纳米机器人残留，没有劫持后门，一切干干净净。\n\n可那道悬而未决的谜题始终萦绕心头：清算军究竟从何处得来此物？是他们自行锻造的吗？是赫斯提亚或银之女士的赠礼？抑或窃自初代殖民者早已失落的某处技术秘藏，甚至来自那艘载着赫斯提亚坠毁的哈里森飞船？无论真相是哪一种，背后的意味都令人不寒而栗。\n\n在此期间，珀耳塞福涅获准进行试行全面投放——而一反魔工坊常态的是，它主要面向星外发售。高层仍对解除安全锁后的反应堆可能引发何种异变心存忌惮，因此更倾向于把这些机甲交到经验老到得多的星外驾驶员手中。\n\n不过，伊瑞迪亚本土仍有数台被谨慎部署，常与厄庇俄涅协同作战以抗击清算军。先将虫群瞬间急冻，再以猛烈火力将其轰成齑粉，已成为星球上处置纳米机器人的首选方案；但仍有人暗自忧虑，生怕让珀耳塞福涅靠得太近它的来处——唯恐有朝一日，它会自己决定想要回去。",
		"license_gear": [
			{
				"id": "moff_flash_condenser",
				"name": "Flash Condenser",
				"zh_name": "瞬凝发射器",
				"kind": "weapon",
				"mount": "Main",
				"type": "Launcher",
				"range": [
					{
						"type": "Range",
						"val": 5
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
						"id": "tg_heat_self",
						"val": 1
					}
				],
				"on_hit": "目标必须通过一次<b>机体豁免</b>，否则被击倒陷入<b>伏卧（Prone）</b>。",
				"description": "这件武器汲取环境中的空气水分，借由超冷骤凝源源不断地生成取之不尽的弹药。",
				"rank": 1
			},
			{
				"id": "moff_ice_barrier",
				"name": "Ice Barrier",
				"zh_name": "寒冰屏障",
				"kind": "system",
				"type": "System",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_heat_self",
						"val": 2
					}
				],
				"actions": [
					{
						"name": "寒冰屏障",
						"activation": "Quick",
						"detail": "<p>此系统创造一道高 <b>4 格</b>、呈<b>线形 4</b> 排布的冰障（其中至少有 1 格必须与你相邻），对角色构成阻挡并遮蔽视线。整道线形冰障视为单一物体，拥有 <b>5 HP</b>，也可由相邻角色消耗一次<b>快速动作</b>通过<b>机体检定</b>直接自动摧毁。若未被摧毁，它持续至场景结束或再次使用此系统为止。</p>"
					}
				],
				"description": "尽管材质脆弱，这道瞬间凝结的寒冰障壁却足以赢得至关重要的喘息之机。",
				"rank": 1
			},
			{
				"id": "moff_cryo_lance",
				"name": "Cryo Lance",
				"zh_name": "极寒长枪",
				"kind": "weapon",
				"mount": "Heavy",
				"type": "Rifle",
				"range": [
					{
						"type": "Line",
						"val": 10
					}
				],
				"damage": [
					{
						"type": "Energy",
						"val": "1"
					},
					{
						"type": "Burn",
						"val": "3"
					}
				],
				"tags": [
					{
						"id": "tg_ordnance"
					},
					{
						"id": "tg_heat_self",
						"val": 2
					}
				],
				"on_hit": "目标必须通过一次<b>工程豁免</b>，否则陷入<b>固定（Immobilized）</b>，持续至其下个回合结束。",
				"description": "尽管武器投射出的零点能量本身肉眼不可见，但空气中瞬间冻结的水汽会化作一柄转瞬即逝的冰矛，仿佛径直贯穿目标……随即如病毒般在敌机表面疯狂蔓延。",
				"rank": 2
			},
			{
				"id": "moff_coldstorm_charges",
				"name": "Coldstorm Charges",
				"zh_name": "寒暴装药",
				"kind": "system",
				"type": "System",
				"sp": 2,
				"tags": [
					{
						"id": "tg_limited",
						"val": 3
					},
					{
						"id": "tg_unique"
					}
				],
				"actions": [
					{
						"name": "寒暴装药",
						"activation": "Quick",
						"detail": "<p>消耗此系统的 1 次使用次数，在<b>射程 5</b> 内创造一片<b>溅射 1</b> 区域。受影响区域内的角色必须进行一次<b>工程豁免</b>；失败则获得 <b>4 护盾（Overshield）</b>。在保有此护盾期间，受影响角色每次执行动作或<b>反应</b>时均承受 <b>2 热度</b>。在各自的每个回合结束时，受影响角色可以进行一次<b>工程豁免</b>，成功则清除剩余的全部此护盾。</p>"
					}
				],
				"description": "这些热裂隙发生器已在新手使用者间酿成了多得令人遗憾的工伤与事故。尽管警示标语越贴越多，仍有驾驶员乐此不疲地企图拿它们干些非军事用途——比如冰镇饮料，或是权宜空调。",
				"rank": 2
			},
			{
				"id": "moff_zero_point_pulse",
				"name": "Zero-Point Pulse",
				"zh_name": "零点脉冲",
				"kind": "weapon",
				"mount": "Superheavy",
				"type": "CQB",
				"range": [
					{
						"type": "Burst",
						"val": 2
					}
				],
				"damage": [
					{
						"type": "Energy",
						"val": "1d6"
					},
					{
						"type": "Burn",
						"val": "4"
					}
				],
				"tags": [
					{
						"id": "tg_ap"
					},
					{
						"id": "tg_heat_self",
						"val": 4
					}
				],
				"on_hit": "直到目标下个回合结束前，目标的移动均视为穿过<b>困难地形</b>。",
				"effect": "<p>此武器忽略因处于<b>交战（Engaged）</b>状态而对<b>远程</b>攻击施加的惩罚，且对处于<b>超温危域（Danger Zone）</b>或<b>暴露（Exposed）</b>状态的目标获得 <b>+1 准度</b>与<b>可靠 3（Reliable 3）</b>。此武器的<b>可靠</b>伤害不能为<b>燃烧</b>，且命中时造成的燃烧伤害不计入可靠伤害数值。</p>",
				"description": "将小型化零点反应堆改装为武器的产物。论破坏力虽远不及本体，但论起稳定可靠地投入实战可要轻松太多。",
				"rank": 3
			},
			{
				"id": "moff_thermal_ejectors",
				"name": "Thermal Ejectors",
				"zh_name": "散热弹射器",
				"kind": "system",
				"type": "System",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_limited",
						"val": 2
					}
				],
				"actions": [
					{
						"name": "散热弹射器",
						"activation": "Free",
						"detail": "<p><b>1/轮</b>，你可以作为<b>自由动作</b>消耗 1 次使用次数，清除 <b>2 热度</b>。</p>"
					}
				],
				"description": "有时候你就是得火速降降温。谁在乎那些散热片弹出去就回收不了？那是未来的你该操心的事——眼下的你只求别原地炸掉。",
				"rank": 3
			}
		]
	},
	{
		"id": "ir_mf_psyche",
		"slug": "psyche",
		"name": "Psyche",
		"zh_name": "普赛克",
		"source": "IRIDIA",
		"origin_faction_id": "IRIDIA",
		"origin_faction": "伊瑞迪亚魔工坊",
		"license_note": "伊瑞迪亚魔工坊 · 独立 I–III 级牌照骨架",
		"mechtype": [
			"Support",
			"Controller"
		],
		"pdf_page": 66,
		"image": "assets/img/showcase/iridia/psyche.png",
		"stats": {
			"size": 0.5,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 6,
			"evasion": 10,
			"edef": 12,
			"heatcap": 4,
			"repcap": 5,
			"sensor_range": 15,
			"tech_attack": 1,
			"save": 11,
			"speed": 4,
			"sp": 8
		},
		"mounts": [
			"Flex"
		],
		"traits": [
			{
				"name": "分配矩阵",
				"en": "Distributive Matrix",
				"description": "<p>每当你或你<b>感应</b>范围内的一名盟友消耗 1 点<b>维修</b>时，你与你<b>感应</b>范围内的所有盟友机甲均获得 <b>4 护盾（Overshield）</b>。</p>"
			},
			{
				"name": "元折叠超控",
				"en": "Metafold Override",
				"description": "<p><b>1/轮</b>：<b>1/轮</b>，当你以一次<b>科技动作</b>指定另一名角色为目标时，你可以在进行攻击掷骰或结算该动作前，先将该角色向任意方向推动至多 <b>2 格</b>——即便此移动令目标不再满足有效目标条件（无论是因视线、射程、感应、进入禁止科技动作的区域，抑或其他任何效果），该科技动作仍继续正常结算。</p>"
			}
		],
		"core_system": {
			"name": "维度拓扑连接巢房",
			"en": "Dimensional Topographic Connection Nexus",
			"active_name": "裂隙稳定",
			"active_en": "Rift Stabilization",
			"activation": "Protocol",
			"efficient": false,
			"active_effect": "<p>你的<b>裂隙巢房</b>立即获得 <b>5 点充能</b>（最高 <b>5 点</b>）。在本场景剩余时间内，裂隙巢房获得<b>精准（Accurate）</b>标签。此外，当你以裂隙巢房命中时，你可以将其视为拥有少于当前数量的充能（最低视为 <b>1 点</b>）；若如此做，改为从当前充能中扣除所选定的点数，而非将充能归零。</p>",
			"description": "通过汇集战场各已知坐标点的机动数据，这座简称“裂隙巢房”的装置能够字面意义上解开目标周遭的空间经纬，将其短暂接通至一处毫不相连的异地。迅捷之敌或许能躲过传送门成形的瞬间，但反馈收容机制确保已采集的数据绝不白费。",
			"integrated_weapons": [
				{
					"id": "moff_psyche_integrated",
					"name": "Rift Nexus",
					"zh_name": "裂隙巢房",
					"kind": "weapon",
					"mount": "Main",
					"type": "Nexus",
					"range": [
						{
							"type": "Range",
							"val": 10
						}
					],
					"tags": [
						{
							"id": "tg_arcing"
						}
					],
					"effect": "<p>此武器初始拥有 <b>0 点充能</b>。<b>1/轮</b>，当你对任意角色施加非自愿移动（由本武器自身造成的移动除外）时，你获得 <b>1 点充能</b>，最高 <b>5 点</b>。</p><p>当你以此武器命中一名角色时，你可以将目标<b>瞬间移动</b>至多等同于此武器当前充能点数 × 2 的格数。一旦命中，此武器的充能归零。充能会在场景之间保留，但在执行<b>全面维修</b>时清零。</p>"
				}
			]
		},
		"description": "若说阿斯特赖亚是伊瑞迪亚机甲的门面，且整体人气最高，那么普赛克则常被视作这颗星球机甲的灵魂所在。在与联盟冲突期间投产的最初六台魔工坊机甲中，普赛克凭借更加鲜明夺目的存在感，在民众心中胜过了其他偏重非军事定位的同行。\n\n尽管这或许只是流于表面的观感，但比起伊里斯无声无息的扫描侦测或厄耳萨的工程建造，流光溢彩的能量护盾与让机甲凭空瞬移的奇景，显然更能直观昭示赫斯提亚的眷顾。那是借由她的神意将不可能化为可能的神迹——而这，正是当时的伊瑞迪亚最渴望亲眼见证的力量。\n\n尽管魔工坊后来力推阿尔忒弥斯与厄庇俄涅作为星球新一代守护神，在教会之外却始终反响平平。比起那些浑身挂满武器、令人想起不久前战火苦难的巍峨巨像，普通伊瑞迪亚人见到娇小灵巧的普赛克时反而要安心得多。\n\n联盟工程师曾对这台骨架扭曲空间的能力提出关切，担忧其危及现实结构的稳定性；但迄今为止，空间连续性并未显现出任何可察觉的劣化迹象。尽管如此，所有星外普赛克驾驶员仍被要求定期向联盟科学局（USB）提交传感器日志，以确证情况依旧如此。\n\n这些繁文缛节丝毫未能阻挡普赛克成为魔工坊出口量最高的机型之一——它出众的泛用与支援弹性，总能为所属部队在千变万化的战况中赋予惊人的持久战力。",
		"license_gear": [
			{
				"id": "moff_woven_aegis",
				"name": "Woven Aegis",
				"zh_name": "织纹圣盾",
				"kind": "system",
				"type": "System",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"actions": [
					{
						"name": "介入结界",
						"activation": "Invade",
						"detail": "<p>选择你自己或一名盟友角色。直到入侵目标下个回合结束前，其对你所选的该角色造成的伤害减半。</p>",
						"en": "Interpose Ward"
					},
					{
						"name": "驱散防护",
						"activation": "Invade",
						"detail": "<p>直到目标下个回合结束前，目标陷入<b>离散（Shredded）</b>，无法受益于掩护或<b>隐形（Invisible）</b>，且无法进入<b>匿迹（Hidden）</b>状态。对每名角色每场景至多使用 <b>1 次</b>。</p>",
						"en": "Dispel Protection"
					}
				],
				"description": "织女独坐高塔之中，一针一线编织着命运经纬。世人多以为她不过是静观万象的旁观者，只顾绣成众生的生命挂毯；唯独智者深知，可以与她交易讨价——或添织新丝，或令他人的命线提前崩散。",
				"rank": 1
			},
			{
				"id": "moff_aurora_barrier",
				"name": "Aurora Barrier",
				"zh_name": "极光屏障",
				"kind": "system",
				"type": "Shield",
				"sp": 1,
				"tags": [
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_shield"
					}
				],
				"actions": [
					{
						"name": "激活极光屏障",
						"activation": "Quick",
						"detail": "<p>此系统可作为<b>快速动作</b>充能，为你披覆一层微弱虹彩光泽。在充能期间，你获得<b>璀璨光华</b>反应。此系统同一时间至多只能储存 1 点充能，但充能会持续至本场景结束或被消耗为止。</p>",
						"en": "Activate Aurora Barrier"
					},
					{
						"name": "璀璨光华",
						"activation": "Reaction",
						"detail": "<p>触发角色陷入<b>受损（Impaired）</b>，持续至其下个回合结束，且你可以将其直接推离其所攻击的该名角色 <b>1 格</b>。</p>",
						"en": "Brilliant Light",
						"frequency": "1/round",
						"trigger": "一名敌对角色以一次攻击命中或未命中你，或你射程 5 内的一名盟友。"
					}
				],
				"description": "激活后，使用者能在现实空间与军团空间中同步投射出环绕周身的炫目幻彩光影。凡执意直视屏障之人，转瞬便会被重重残像晃得晕头转向、踉跄失措。",
				"rank": 1
			},
			{
				"id": "moff_solemn_vigil",
				"name": "Solemn Vigil",
				"zh_name": "庄严守夜",
				"kind": "system",
				"type": "Shield",
				"sp": 3,
				"tags": [
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_shield"
					},
					{
						"id": "tg_overshield"
					},
					{
						"id": "tg_limited",
						"val": 3
					}
				],
				"actions": [
					{
						"name": "庄严守夜",
						"activation": "Quick Tech",
						"detail": "<p>消耗 1 次使用次数，选择你<b>感应</b>范围内的一名盟友角色，使其获得等同于 <b>4 + 毅力</b>的<b>护盾（Overshield）</b>。每当其失去任意数量的此护盾（包括被另一来源的护盾替代）时，其可从以下两项中任选其一：</p><ul><li><b>瞬间移动</b>至多等同于所失去护盾点数的格数，即便其正处于<b>缓慢（Slowed）</b>、<b>固定（Immobilized）</b>或<b>晕眩（Stunned）</b>状态。<ul><li>将导致此次护盾损失的角色<b>瞬间移动</b>至多等同于所失去护盾点数的格数。</li></ul></li></ul>"
					}
				],
				"description": "骑士独坐群峰之巅，守望脚下大地。每当暗影蠢动，她便策马下山迎战黑暗的魁首。尽管她无法彻底斩杀那头巨兽，却从未失手将它逐回幽暗之中。",
				"rank": 2
			},
			{
				"id": "moff_gravitic_clamps",
				"name": "Gravitic Clamps",
				"zh_name": "引力夹钳",
				"kind": "system",
				"type": "System",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>引力与磁力夹钳的巧妙结合，让你能够攀附并骑乘在其他机甲身上。作为<b>快速动作</b>，只要你未处于<b>固定（Immobilized）</b>状态，你便可以攀上一台与你相邻、且<b>大小</b>大于你的盟友机甲。骑乘期间，你与对方占据同一空间、随对方移动而同步移动（即便你处于<b>缓慢</b>状态），并受益于<b>轻掩护</b>。若你或所骑乘的机甲被击倒陷入<b>伏卧（Prone）</b>、陷入<b>晕眩（Stunned）</b>、<b>固定（Immobilized）</b>或被摧毁，你立刻以<b>伏卧</b>状态落入一处相邻空间。</p><p>每台机甲同一时间至多只能承载一名使用引力夹钳的骑乘者，且正在使用引力夹钳的机甲不得同时承载其他使用引力夹钳的骑乘者。</p>",
				"description": "常被昵称为“蝴蝶夹”，典出伊瑞迪亚广为流传的民谚：若有蝴蝶停落肩头，便意味着你正受到冥冥中的守护。",
				"rank": 2
			},
			{
				"id": "moff_refractive_beam",
				"name": "Refractive Beam",
				"zh_name": "折射光束",
				"kind": "weapon",
				"mount": "Main",
				"type": "Rifle",
				"sp": 1,
				"range": [
					{
						"type": "Line",
						"val": 10
					}
				],
				"damage": [
					{
						"type": "Energy",
						"val": "1d3+1"
					}
				],
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>此武器不会攻击盟友角色。相反，每当一名盟友机甲角色处于线形路径中被指定时，当前<b>线形</b>立即中止；随后你可以从该角色位置朝任意方向再延伸出一条<b>线形 5</b>，只要不与其他任何线形重叠。此折射可无限延续，但每名盟友至多只能引发一条新线形。待所有线形绘制完毕后，统一结算本次攻击——无论某名角色被多少条线形触及，其至多只会成为一次攻击目标。</p>",
				"description": "许多赫斯提亚制式武器都能在盟友身旁安全开火；而折射光束更进一步，直接把盟友化作了增幅棱镜。",
				"rank": 3
			},
			{
				"id": "moff_panacea",
				"name": "Panacea",
				"zh_name": "万灵药",
				"kind": "system",
				"type": "System",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"actions": [
					{
						"name": "万灵药",
						"activation": "Quick Tech",
						"detail": "<p>选择你<b>感应</b>范围内的一名盟友角色。其可从以下效果中任选其一：</p><ul><li>重新装填一件处于未装填状态的武器<ul><li>清除全部<b>燃烧</b></li><li>清除<b>伏卧（Prone）</b></li><li>立刻对一项可通过豁免终结的效果掷一次豁免</li></ul></li></ul><p>对每名角色每场景至多使用 <b>1 次</b>。</p>"
					}
				],
				"description": "行医者隐于市井、独步世间。她深知仅凭一己之力永不可能抚平天下所有疾苦，因此四处寻觅志同道合之人，将济世之识薪火相传。",
				"rank": 3
			}
		]
	},
	{
		"id": "ir_mf_psyche-forsaken",
		"slug": "psyche-forsaken",
		"name": "Psyche Mk. II “Forsaken”",
		"zh_name": "普赛克 Mk. II“被弃者”",
		"source": "IRIDIA",
		"origin_faction_id": "IRIDIA",
		"origin_faction": "伊瑞迪亚魔工坊",
		"base_frame_id": "ir_mf_psyche",
		"base_frame_zh": "普赛克",
		"base_frame_en": "Psyche",
		"license_note": "隶属 普赛克（Psyche）牌照 II · 变体骨架",
		"mechtype": [
			"Support",
			"Controller"
		],
		"pdf_page": 69,
		"image": "assets/img/showcase/iridia/psyche-forsaken.png",
		"stats": {
			"size": 0.5,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 8,
			"evasion": 8,
			"edef": 10,
			"heatcap": 6,
			"repcap": 4,
			"sensor_range": 8,
			"tech_attack": 2,
			"save": 11,
			"speed": 5,
			"sp": 7
		},
		"mounts": [
			"Main/Aux"
		],
		"traits": [
			{
				"name": "破碎之魂",
				"en": "Shattered Soul",
				"description": "<p>当你或你<b>感应</b>范围内一名最大<b>结构</b>值大于 <b>1</b> 的角色失去<b>结构</b>时，你或你<b>感应</b>范围内的一名盟友获得 <b>4 护盾（Overshield）</b>。</p>"
			},
			{
				"name": "本能嫌恶",
				"en": "Involuntary Abhorrence",
				"description": "<p><b>1/轮</b>：<b>1/轮</b>，当你以一次<b>科技动作</b>指定另一名角色为目标时，可以在结算该动作后，将所有与目标相邻的角色直接推离目标 <b>1 格</b>。</p>"
			},
			{
				"name": "弃逐者",
				"en": "Pariah",
				"description": "<p>你<b>免疫</b>来自盟友角色的伤害、<b>热度</b>与<b>燃烧</b>，但永远无法受益于盟友的特性。</p>"
			}
		],
		"core_system": {
			"name": "科技无效器",
			"en": "Technological Nullifier",
			"active_name": "死域",
			"active_en": "Dead Zone",
			"activation": "Full",
			"efficient": true,
			"active_effect": "<p>你在<b>感应</b>范围内生成一片<b>溅射 2</b> 大小的科技死域，持续至你的下个回合开始。至少部分位于该区域内的角色无法使用或成为<b>科技动作</b>的目标、无法<b>瞬间移动</b>，且不视为处于<b>无形（Intangible）</b>状态（此效果不会移除无形状态本身）。对该区域内除你以外的所有角色而言，区域内的空间均视为<b>困难地形</b>。</p>",
			"description": "作为裂隙巢房腐化畸变的产物，科技无效器向一处支离破碎的异境撕开裂口……并将其强行撑开，将周遭人影与空间中的一切能量源源不断地抽入其中。\n\n身陷这片区域的人皆述说自己感受到一种彻骨无力：所有系统拒绝响应，机甲每一寸躯体都仿佛正步入关机死寂——甚至连同他们的肉身与灵魂，也要被一并拖入虚无。"
		},
		"description": "每隔一段时间，铸造线总会诞生一台透着彻骨不对劲的普赛克。每一根线路、每一块装甲板都严丝合缝地待在原位……它却偏偏拒绝按应有的方式运转。本该呼应治愈的机能，如今只对眼前的苦难产生共鸣；每当它把人们拉近彼此，却只是为了将他们进一步撕碎与孤立。这是一份由悲恸铸成的遗产。\n\n人们极少公开谈论此事，凡被查出的“被弃者”往往会立刻送去拆解销毁，却总有那么几台漏网而出。思索过其中缘由的人不禁揣测，这是否是伊瑞迪亚全体愧疚的具象化——是所有自认辜负了赫斯提亚之人的集体意识凝结。\n\n更令人毛骨悚然的念头在于：失去赫斯提亚之后，凡是受她魔法驱动的一切，终将缓缓侵蚀、停摆或腐化堕落。或许这仅仅是未来浩劫的先兆，终有一日，每一台诞生的机甲都会变得错乱不堪、失谐扭曲。\n\n这种可能性在魔工坊工程师中间掀起了暗流涌动的恐慌，对外界却依然被严守成绝密。他们根本不懂这些造物为何能够运转，更无从修补其中的裂痕……他们唯一能做的，只有祈祷一切还能照常维持下去，祈祷事态不要进一步恶化。\n\n但无论他们如何殷切祈盼，“被弃者”依然存在，无声提醒着世人：今日的伊瑞迪亚，不过构筑于破碎神祇的残骸之上——一段残破的信仰，一缕脆弱的微光。他们唯有倾尽全力。\n\n可那或许，终究不够。"
	}
];

module.exports = { frames };

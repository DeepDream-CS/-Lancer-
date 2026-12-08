"use strict";

// 《短环带实地指南》（V2.1.1 玩家资料 中文版）边疆方案（FS）后半部：
// 莫雷拉（Moreira）、奥克利（Oakley）、萨拉迪尔（Saradiel）共 3 款骨架与 18 件牌照装备。

const frames = [
	{
		"id": "mf_sr_moreira",
		"name": "Moreira",
		"zh_name": "莫雷拉",
		"source": "FS",
		"mechtype": [
			"Striker"
		],
		"pdf_page": 23,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 8,
			"repcap": 5,
			"evasion": 12,
			"speed": 5,
			"save": 10,
			"sensor_range": 10,
			"edef": 6,
			"tech_attack": -2,
			"sp": 6,
			"heatcap": 5
		},
		"mounts": [
			"Main",
			"Aux/Aux",
			"Flex"
		],
		"traits": [
			{
				"name": "翻滚/疾爬肌束",
				"description": "莫雷拉在伏卧状态下仍可执行推进，且针对莫雷拉的近战攻击不会因其处于伏卧状态而获得准度。"
			},
			{
				"name": "盲区站位",
				"description": "莫雷拉可将邻接的敌方机甲角色视作硬性掩护（但这些角色不会为对抗其自身的攻击提供掩护）。"
			},
			{
				"name": "不稳定切割器",
				"description": "莫雷拉在进行工程检定与豁免时承受 +1 难度。"
			}
		],
		"core_system": {
			"name": "自动锚定切割器",
			"description": "一项边疆方案的绝密研发项目。一支精锐机甲小队被空投至图威的某处未公开地点。一则据传来自伏拉多尔人的严厉申斥。六个月后，法康级（Facón-Class）自动锚定霎间切割器正式发布，它无疑是边疆方案迄今最先进的技术成果。作为超越现有机甲级霎间技术的一大飞跃，锚定切割器以附近的敌方行动个体作为参照点，得以实施精度惊人的短距跃迁——尽管这是以牺牲非锚定系统所具备的自由落点选择为代价的。",
			"passive_name": "目标锚定霎跃",
			"passive_effect": "每轮 1 次，当你以近战攻击命中一名敌人时，在该攻击结算后，你可以立即瞬间移动至与该敌人邻接的一处有效空格。",
			"active_name": "启动全域锚定",
			"activation": "Protocol",
			"active_effect": "在当前场景的剩余时间内，「目标锚定霎跃」每轮可使用的次数不再受限，且可用于瞬间移动至感应范围内任意一名敌人邻接的任意一处有效空格。"
		},
		"description": "<p>作为边疆方案较为古老的设计之一，莫雷拉最初以“萨德蒂（Sardetti）”之名问世，定位为一款能够与当地巨型生物或敌方机甲正面周旋的轻型侦察骨架。该型号仅进行了有限数量的生产与销售，且主要销往短环带之外，但普遍被认为逊色于其他同类方案，未能提供驾驶员们所渴求的高速机动与先手打击能力。</p><p>然而，随着经过重塑并更名的莫雷拉正式推出，这些批评声音便烟消云散——它配备了一套极具革命性、尽管略显不稳定的霎间切割器。边疆方案对该重制项目的相关信息管控极严，但万物网上早已流言四起，各方纷纷猜测这家甚至缺乏任何前沿研发部门的公司究竟是从何处获得了如此强大的霎间技术。</p><p>无论其来源为何，这次重制让莫雷拉牌照重焕生机，使其成为短环带内外都颇受欢迎的侦察与战斗骨架。尽管其主要客户群依旧是最初的目标市场——寻求迅捷近距战力倍增器的探险家与拓荒者——但它在黑市上也日益走红，犯罪组织尤为青睐其迅速切入与撤离的能力。虽然尤洛维主管已公开否认并撇清此类用途，但不断拓宽的市场以及屡见不鲜的浪漫化传闻，显然并未对莫雷拉的销量造成任何负面影响。</p>"
	},
	{
		"id": "mf_sr_oakley",
		"name": "Oakley",
		"zh_name": "奥克利",
		"source": "FS",
		"mechtype": [
			"Artillery"
		],
		"pdf_page": 25,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 8,
			"repcap": 4,
			"evasion": 10,
			"speed": 5,
			"save": 10,
			"sensor_range": 15,
			"edef": 8,
			"tech_attack": -1,
			"sp": 6,
			"heatcap": 6
		},
		"mounts": [
			"Flex",
			"Heavy"
		],
		"traits": [
			{
				"name": "神枪手",
				"description": "奥克利使用步枪造成会心一击时，总是造成可能的最大伤害（额外伤害按正常规则计算）。"
			},
			{
				"name": "弧线弹道",
				"description": "每轮 1 次，当奥克利进行承受难度的远程攻击时，它可以承受 1 点热度以无视 1 点难度。",
				"use": "Round"
			}
		],
		"core_system": {
			"name": "满堂彩超控系统",
			"description": "“满堂彩”是一种瞬发执行型瞄准超控系统，它会在刹那间将机甲的全部算力——甚至包括通常用于维持其他机能的算力，从而将使用者的机甲短暂锁定在原地——全部倾注于校准一发完美无瑕的射击。",
			"active_name": "正中靶心",
			"activation": "Full",
			"active_effect": "对视线与感应范围内的一名敌方角色发动一次远程攻击。命中时，目标承受 1 点结构伤害；如果其在结构伤害表上掷骰并得到擦伤（Glancing Blow）或系统创伤（System Trauma）的结果，则由你选择并摧毁其一项武器或系统以替代正常效果。未命中时，或目标未承受结构伤害时，由你选择并摧毁其一项武器或系统。"
		},
		"description": "<p>作为边疆方案较新的专有设计之一，奥克利极为擅长快节奏的中距离作战。凭借能够消耗大型目标或歼灭整支小队的持续精准火力，奥克利是寻求强大、务实步枪骨架的短环带驾驶员的可靠之选。</p><p>奥克利的实战效能早已在短环带之外得到验证，常作为可胜任多种射程的火力支援平台投入战场。尽管总体而言该平台并不算太常见，但在那些需要放倒庞大目标的人群中——无论他们是追寻巨型战利品的猎人，还是怀揣更险恶企图的战士——奥克利正变得越来越受欢迎。</p>"
	},
	{
		"id": "mf_sr_saradiel",
		"name": "Saradiel",
		"zh_name": "萨拉迪尔",
		"source": "FS",
		"mechtype": [
			"Support"
		],
		"pdf_page": 27,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 8,
			"repcap": 8,
			"evasion": 8,
			"speed": 4,
			"save": 10,
			"sensor_range": 10,
			"edef": 8,
			"tech_attack": -1,
			"sp": 6,
			"heatcap": 6
		},
		"mounts": [
			"Flex"
		],
		"traits": [
			{
				"name": "防爆装甲板",
				"description": "萨拉迪尔对来自溅射、爆发、线形与锥形攻击的伤害、热度与燃烧拥有抗性。"
			},
			{
				"name": "疾步换位",
				"description": "在萨拉迪尔的回合结束时，如果它在本回合未发动任何攻击且未迫使任何角色进行豁免，它可以消耗一个自由动作移动至多 3 格。本次移动无视交战且不会触发反应。"
			}
		],
		"core_system": {
			"name": "SK-31 磁撕臂",
			"description": "作为萨拉迪尔在研发历程中少数几乎未曾变动过的部件之一，SK-31 磁撕臂既简洁又高效：一对接入萨拉迪尔核心电池、布满电磁铁的细长铰接臂杆。磁撕臂能在数秒内将一具残骸拆解殆尽，并将残存的废料收纳起来，以备临时拼凑复用。",
			"passive_name": "快速打捞作业",
			"passive_effect": "萨拉迪尔至多可储存 6 点废料（你可以用一枚骰子来记录）。萨拉迪尔在邻接一具残骸时，可消耗一个快速动作摧毁该残骸并获得 1 点废料。储存的废料可在场景间保留，但在一次全面维修后重置为 0。<br>萨拉迪尔可消耗一个快速动作，按所列消耗花费废料执行以下任一项：<br>• <b>废料抢修（2）</b>：你或一名邻接的盟友机甲角色可以消耗 1 次维修，以恢复该角色的全部 HP。<br>• <b>废铁堆（3）</b>：在你邻接的一处空格中部署一块大小 1 的硬性掩护。它是一个具有 5 回避与 5 HP 的物体。<br>• <b>应急拼装替换（4）</b>：消耗 1 次维修，以修复你自身或一名邻接盟友机甲角色的一项已摧毁的系统或挂载点。<br>• <b>临时拼装装甲（5）</b>：一名邻接盟友获得 +1 装甲（最高不超过 4），持续至当前场景结束。<br>• <b>弗兰肯斯坦（6）</b>：消耗 4 次维修，以修复一台邻接的已摧毁机甲，使其恢复至 1 点结构、1 点压力与 1 点 HP。",
			"active_name": "展开磁撕臂",
			"activation": "Protocol",
			"active_effect": "在当前场景的剩余时间内，摧毁一具残骸会为你提供 1d3 点废料而非 1 点，且你「快速打捞作业」中原本以邻接盟友角色为目标的选项，可改为以射程 3 格内的盟友角色为目标。每轮 1 次，在打捞一具残骸后，你可以消耗一个自由动作使用你「快速打捞作业」中的一项选项。"
		},
		"description": "<p>与边疆方案绝大多数专为勘探打造的机甲不同，萨拉迪尔的研发历程可谓坎坷。最初构想为一款用于探测并清除铁质杂质、协助采矿作业的小型太空船，萨拉迪尔一度鲜有人问津，直到它在梅尔矿工之间作为打捞与维修作业艇打开了局面——矿工们重新利用了其大功率磁力操纵臂，在深空虚空中执行机械作业。</p><p>察觉到这一潜在市场后，刚赴任短环带不久的尤洛维主管下令打造新版萨拉迪尔。经过彻底重构、从零开始专为打捞与维修作业设计的机甲版萨拉迪尔 v2，很快在整个短环带淘汰了旧型号，不仅受到个体小行星作业者的青睐，也广泛应用于地表与太空的各类矿业公司。</p><p>然而，尤洛维和她的工程师并非现代萨拉迪尔的唯一缔造者。尽管舰船级反应堆与磁撕臂确属边疆方案的专有系统，但萨拉迪尔牌照中的许多附属组件，其实是梅尔独立小行星矿工们的民间巧思——如今已被边疆方案搜集整合、重新包装并公开发售，而原设计者既未获得报酬，也未得到任何署名。</p>"
	}
];

const weapons = [
	// --- Moreira (FS) ---
	{
		"id": "mw_sr_retractable_urumi",
		"name": "Retractable Urumi",
		"zh_name": "伸缩乌鲁米软剑",
		"mount": "Main",
		"type": "Melee",
		"source": "FS",
		"license": "Moreira",
		"license_id": "mf_sr_moreira",
		"license_level": 1,
		"range": [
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
		"on_hit": "在你的视线范围内，除你的目标之外、且与你距离等同于目标与你距离的所有角色，必须通过一次敏捷豁免，否则承受 1d3 动能伤害。",
		"description": "作为可变长剑更简洁、更可靠的版本，伸缩乌鲁米软剑仍是边疆方案产品目录中罕见的优雅武器——当使用者在繁复的步法中旋转腾挪时，它如缎带般向复数目标挥斩而去。"
	},
	{
		"id": "mw_sr_guided_kukri",
		"name": "Guided Kukri",
		"zh_name": "制导廓尔喀弯刀",
		"mount": "Auxiliary",
		"type": "Melee",
		"source": "FS",
		"license": "Moreira",
		"license_id": "mf_sr_moreira",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_thrown",
				"val": 3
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
				"val": "1d3"
			}
		],
		"effect": "投掷该武器时，视同其具有导引标签。",
		"description": "尽管在近身格斗中并不比其他军刀更出众，但莫雷拉标志性的制导廓尔喀弯刀在刀柄中装有一组微型修正推进器，使其能够以惊人的精度打击更远处的目标。"
	},
	// --- Oakley (FS) ---
	{
		"id": "mw_sr_v21_derringer",
		"name": "V21 Derringer",
		"zh_name": "V21 德林杰短枪",
		"mount": "Auxiliary",
		"type": "CQB",
		"source": "FS",
		"license": "Oakley",
		"license_id": "mf_sr_oakley",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_loading"
			},
			{
				"id": "tg_knockback",
				"val": 3
			},
			{
				"id": "tg_reliable",
				"val": 1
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
				"val": "1d3"
			}
		],
		"description": "V21 德林杰短枪介于霰弹枪与手枪之间，是渴望避免近身交战的短环带驾驶员的常用工具。尽管其短管中喷射出的弹丸难以穿透多数机甲的装甲，但在达成其首要目的——在战场上强行拉开空间——方面却极为有效。"
	},
	{
		"id": "mw_sr_trapper_dmr",
		"name": "Trapper DMR",
		"zh_name": "捕兽人 DMR",
		"mount": "Heavy",
		"type": "Rifle",
		"source": "FS",
		"license": "Oakley",
		"license_id": "mf_sr_oakley",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_accurate"
			},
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
				"type": "Variable",
				"val": "1d6+2"
			}
		],
		"on_attack": "选择本武器的伤害类型（动能伤害、爆炸伤害或能量伤害）。",
		"description": "捕兽人精准射手步枪的基座不过是标准边疆方案民用制式猎枪的放大版，但它同时配备了一套快速换装系统，使该武器能够兼容种类繁多的异种弹药。"
	},
	{
		"id": "mw_sr_rebound_rifle",
		"name": "Rebound Rifle",
		"zh_name": "跳弹步枪",
		"mount": "Superheavy",
		"type": "Rifle",
		"source": "FS",
		"license": "Oakley",
		"license_id": "mf_sr_oakley",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_ap"
			},
			{
				"id": "tg_heat_self",
				"val": 3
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
				"type": "Kinetic",
				"val": "3d6"
			}
		],
		"on_attack": "在你自身与目标之间生成一条线形。你可以在第一名目标与其射程 10 格内的第二名不同目标之间生成第二条线形。你可以在第二名目标与其射程 10 格内的第三名不同目标之间生成第三条线形。你对所有选定目标以及位于任意一条线形内的所有角色发动攻击。这些线形可以重叠，但同时位于多条线形内的角色仅会被攻击一次。",
		"description": "作为边疆方案迄今最先进的设计之一，跳弹步枪发射的特制铸造异种弹丸既能穿透目标，也能自其表面弹射折射，让老练的驾驶员得以射出宛如魔法般的弹道。"
	},
	// --- Saradiel (FS) ---
	{
		"id": "mw_sr_weaponized_jumpers",
		"name": "Weaponized Jumpers",
		"zh_name": "武装搭电缆",
		"mount": "Main",
		"type": "Melee",
		"source": "FS",
		"license": "Saradiel",
		"license_id": "mf_sr_saradiel",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_overshield"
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
				"type": "Energy",
				"val": "1d6"
			}
		],
		"on_hit": "你或你选择的射程 3 格内一名盟友机甲角色获得 2 点护盾。",
		"description": "武装搭电缆是一种简陋粗犷却毫无疑问行之有效的武器。它不过是由机甲级电池供电的一对电缆，但不仅具备不容小觑的电击伤害潜力，还能将能量重新导向，为盟友的护盾电池充能。"
	}
];

const systems = [
	// --- Moreira (FS) ---
	{
		"id": "ms_sr_slide_hide_routines",
		"name": "Slide/Hide Routines",
		"zh_name": "滑步/隐蔽程序",
		"type": "System",
		"sp": 1,
		"source": "FS",
		"license": "Moreira",
		"license_id": "mf_sr_moreira",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "当你在邻接硬性掩护时执行受身，你在下一回合仍可正常移动，但移动期间必须始终保持与硬性掩护邻接。",
		"description": "“听着，我知道人们不把‘缩头躲闪’当成一种技术，但那纯粹是因为他们躲得太烂了。”——马修·“旅人”·凡尔纳（Matthew “Voyageur” Verne）"
	},
	{
		"id": "ms_sr_springboard_module",
		"name": "Springboard Module",
		"zh_name": "跳板模块",
		"type": "System",
		"sp": 2,
		"source": "FS",
		"license": "Moreira",
		"license_id": "mf_sr_moreira",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_quick_action"
			},
			{
				"id": "tg_heat_self",
				"val": 2
			}
		],
		"actions": [
			{
				"name": "跳板模块",
				"activation": "Quick",
				"detail": "当你邻接一处大小等于或大于你的硬性掩护时，你可以启动该系统，飞行至多 3 格。本次移动无视交战且不会触发反应。你必须在本次移动结束时着陆。如果你着陆在与另一名角色邻接的位置，你可以对其发动一次近战攻击，命中时使其陷入伏卧。"
			}
		],
		"description": "跳板模块是对机甲接地面的简易改造，其内置的特化速缩肌束无需沉重燃料或不可靠的推进器，便能实现迅猛的机动。"
	},
	{
		"id": "ms_sr_automatic_escape_subsystems",
		"name": "Automatic Escape Subsystems",
		"zh_name": "自动脱逃子系统",
		"type": "System",
		"sp": 3,
		"source": "FS",
		"license": "Moreira",
		"license_id": "mf_sr_moreira",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_reaction"
			}
		],
		"effect": "你获得「伏地避险」反应。",
		"actions": [
			{
				"name": "伏地避险",
				"activation": "Reaction",
				"frequency": "1/round",
				"trigger": "一名敌人对你发动远程攻击。",
				"detail": "该攻击承受 +1 难度。在该攻击结算后，你可以移动至多等同于你速度一半的格数。你必须在掩护中结束本次移动。"
			}
		],
		"description": "“有时候，单靠人类的反应速度远远不够。边疆方案很荣幸向您推出自动脱逃套件，它能以远超您自身极限的速度，将您的机甲——以及您本人——带离火线！”"
	},
	// --- Oakley (FS) ---
	{
		"id": "ms_sr_lighthouse_drone",
		"name": "Lighthouse Drone",
		"zh_name": "灯塔无人机",
		"type": "Drone",
		"sp": 2,
		"source": "FS",
		"license": "Oakley",
		"license_id": "mf_sr_oakley",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_quick_action"
			},
			{
				"id": "tg_drone"
			}
		],
		"effect": "你可以将灯塔无人机部署至感应与视线范围内的一处空格，它将在该处悬停。你与盟友角色对位于灯塔无人机射程 3 格内、且处于灯塔无人机视线范围内的目标发动的远程攻击获得抛射标签。你可以消耗一个快速动作回收或重新部署灯塔无人机。除非被回收或重新部署，否则它将保持部署状态直至当前场景结束。",
		"deployables": [
			{
				"name": "灯塔无人机",
				"type": "Drone",
				"activation": "Quick",
				"recall": "Quick",
				"redeploy": "Quick",
				"size": 0.5,
				"hp": 5,
				"evasion": 10,
				"edef": 10,
				"detail": "部署至感应与视线范围内的一处空格并悬停。你与盟友角色对位于灯塔无人机射程 3 格内、且处于灯塔无人机视线范围内的目标发动的远程攻击获得抛射标签。"
			}
		],
		"description": "凭借高速演算伙伴/礼宾单元（COMP/CON）与电磁闪光投影器，“灯塔”无人机能够综合考量大气环境、风向、弹丸成分以及射手与目标双方的速度，分毫不差地引导射击。"
	},
	{
		"id": "ms_sr_trickshot_suite",
		"name": "Trickshot Suite",
		"zh_name": "花式射击套件",
		"type": "System",
		"sp": 2,
		"source": "FS",
		"license": "Oakley",
		"license_id": "mf_sr_oakley",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "如果你与目标之间存在另一名角色，或你的目标处于交战状态，你的远程攻击获得 +1 准度。",
		"description": "许多奥克利驾驶员都以能命中棘手目标而自豪，他们将弹道穿行于混乱战局之中以精确击中要害。边疆方案最新款瞄准套件将这一理念推向极致，利用环境中的其他机甲作为参照点，打出近乎不可能的绝妙射击。"
	},
	// --- Saradiel (FS) ---
	{
		"id": "ms_sr_electrified_razorwire",
		"name": "Electrified Razorwire",
		"zh_name": "通电刀片铁丝网",
		"type": "Deployable",
		"sp": 2,
		"source": "FS",
		"license": "Saradiel",
		"license_id": "mf_sr_saradiel",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_limited",
				"val": 2
			},
			{
				"id": "tg_quick_action"
			},
			{
				"id": "tg_deployable"
			}
		],
		"effect": "消耗 1 次充能，在射程 3 格内由你选择的 3 处空格中布设通电刀片铁丝网，每处所选格子都必须与至少 1 处其他所选格子邻接。",
		"deployables": [
			{
				"name": "通电刀片铁丝网（单段）",
				"type": "Deployable",
				"activation": "Quick",
				"size": 0.5,
				"hp": 5,
				"evasion": 5,
				"detail": "每段铁丝网都是一个大小 1/2、具有 5 回避与 5 HP 的物体，可被单独作为目标并攻击。铁丝网既不构成障碍物，也不提供掩护。每轮中，每名角色首次进入包含铁丝网的格子或在该格子中结束回合时，承受 1 点动能伤害与 1 点 AP 能量伤害，随后陷入固定状态，直至其消耗一个快速动作并通过一次机体检定以挣脱。"
			}
		],
		"description": "无论是太空战还是地表战，战争的核心始终在于拒止敌方的立足之地。最初由试图守护珍贵矿脉的矿工所设计，通电刀片铁丝网能够轻易缠住来袭的机甲，继而释放虽微弱却接连不断的电击。"
	},
	{
		"id": "ms_sr_sympathetic_mag_lock",
		"name": "Sympathetic Mag-Lock",
		"zh_name": "共振磁锁",
		"type": "System",
		"sp": 1,
		"source": "FS",
		"license": "Saradiel",
		"license_id": "mf_sr_saradiel",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "当你与一名盟友机甲角色邻接时，你们双方在进行旨在避免被迫远离彼此的检定与豁免时，均获得 +1 准度。",
		"description": "在更早的时代，太空航行者会用系绳将自己绑在飞船、空间站或同伴身上，以防坠入无垠虚空。梅尔的部分小行星矿工偏爱更现代的磁力方案，但道理是一样的：紧挨在一起，否则就可能再也回不来了。"
	},
	{
		"id": "ms_sr_emergency_shock",
		"name": "Emergency Shock",
		"zh_name": "紧急电击",
		"type": "System",
		"sp": 2,
		"source": "FS",
		"license": "Saradiel",
		"license_id": "mf_sr_saradiel",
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
				"name": "紧急电击",
				"activation": "Quick",
				"detail": "射程 3 格内的一名盟友机甲角色清除所有并非由其自身系统、天赋等造成的缓慢、受损与受扰异常状态。你与该盟友各自承受 1 点热度，且每以此方式清除一项异常状态再额外承受 1 点热度。"
			}
		],
		"description": "“闪开！”"
	},
	{
		"id": "ms_sr_magnetic_fracture_induction",
		"name": "Magnetic Fracture Induction",
		"zh_name": "磁致断裂诱导",
		"type": "Tech",
		"sp": 3,
		"source": "FS",
		"license": "Saradiel",
		"license_id": "mf_sr_saradiel",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_quick_tech"
			},
			{
				"id": "tg_unique"
			}
		],
		"actions": [
			{
				"name": "磁致断裂诱导",
				"activation": "Quick Tech",
				"detail": "视线与感应范围内的一名机甲角色必须通过一次工程豁免，否则陷入离散状态直至你的下一回合开始。与你的目标邻接的所有角色承受等同于目标装甲值的伤害。"
			}
		],
		"description": "“那些花里胡哨的装甲？哈，说到底大部分不还是金属嘛。我是说，当然啦，里头兴许掺了点陶瓷、几块塑料，但归根结底就是金属。而金属嘛，只要你使够了劲，说白了也就只是一堆废铁。”——穆拉蒂·亚马什（Muraty Yamash），评新月采掘公司（Crescent Extractions）雇佣兵"
	},
	{
		"id": "ms_sr_hephaestus_class_nhp",
		"name": "HEPHAESTUS-Class NHP",
		"zh_name": "赫菲斯托斯级 NHP",
		"type": "AI",
		"sp": 3,
		"source": "FS",
		"license": "Saradiel",
		"license_id": "mf_sr_saradiel",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_ai"
			},
			{
				"id": "tg_shield"
			},
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_reaction"
			}
		],
		"effect": "你获得 AI 特性与「发明之母」反应。",
		"actions": [
			{
				"name": "发明之母",
				"activation": "Reaction",
				"frequency": "1/round",
				"tags": [
					{
						"id": "tg_shield"
					}
				],
				"trigger": "你或位于你视线与感应范围内的一名盟友机甲角色承受结构伤害。",
				"detail": "触发本反应的角色在当前场景的剩余时间内获得 +1 装甲（最高不超过 4）。"
			}
		],
		"description": "“没事，没事的，你很好。这种事难免会发生。有时候我们会受伤，会哭泣，但没关系的。”\n与萨拉迪尔的许多部件一样，赫菲斯托斯级的起源同样难以考证。记录显示，作为原型萨拉迪尔的一部分，曾存在过一个早期版本，但该项目在研发初期便被中止。然而仅仅数年后，多份同期信源均指出，矿工议会（Miners’ Assembly）的维修舰上出现了赫菲斯托斯克隆体的踪迹，其中许多还带有某种未知次级人格的影响。尽管边疆方案的专家们耗费了大量时间与精力来精炼并研究这批经过改动的赫菲斯托斯，但他们似乎仍未更接近查明其确切本质——不过，他们已认定其可安全投入外勤使用。赫菲斯托斯克隆体在绝大多数情况下都承袭了其原本的人格——一位沉稳可靠的父母般长者。至于它们偶尔会在驾驶员不知情的情况下对机甲私自改装的传闻，则纯属未经证实的消息。反正那些改装全都有益无害。\n“但擦干你的眼泪吧。你已做好准备。向前迈进吧，有大地、城邦与原野守卫着你，你将不再受创。”"
	}
];

const mods = [
	{
		"id": "wm_sr_jaunt_key",
		"name": "Jaunt Key",
		"zh_name": "瞬跃密钥",
		"source": "FS",
		"license": "Moreira",
		"license_id": "mf_sr_moreira",
		"license_level": 3,
		"sp": 2,
		"tags": [
			{
				"id": "tg_mod"
			},
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_limited",
				"val": 3
			}
		],
		"allowed_types": [
			"Melee"
		],
		"effect": "选择一件近战武器：每轮 1 次，当该武器命中时，你可以消耗 1 次充能作为自由动作，迫使你的目标被瞬间移动至其原位置射程 5 格内由你选择的一处有效空格。随后，你可以瞬间移动至与其新位置邻接的一处有效空格。",
		"description": "瞬跃密钥是一种嵌入近战武器结构中的不稳定一次性霎间切割器，启动时会将使用者与目标一同抛入一次短距霎跃之中。边疆方案建议避免对本身就能瞬间移动的目标使用该装置，理由是其历史上曾引发过多次意料之外的反应。"
	},
	{
		"id": "wm_sr_overcharger_rifling",
		"name": "Overcharger Rifling",
		"zh_name": "超压膛线",
		"source": "FS",
		"license": "Oakley",
		"license_id": "mf_sr_oakley",
		"license_level": 1,
		"sp": 2,
		"tags": [
			{
				"id": "tg_mod"
			},
			{
				"id": "tg_limited",
				"val": 3
			},
			{
				"id": "tg_unique"
			}
		],
		"allowed_types": [
			"CQB",
			"Rifle",
			"Cannon"
		],
		"no_aoe": true,
		"effect": "选择一件不具有线形、锥形、溅射或爆发，且无法攻击多个目标的近战枪械（CQB）、步枪或大炮武器：当你使用该武器发动攻击时，你可以消耗 1 次充能，将本次攻击改为长度等同于该武器射程的线形攻击，但只造成一半的伤害、热度与燃烧。",
		"description": "在边疆方案的一次性装备产品目录中，最受欢迎的单品之一便是超压枪管——一种兼容绝大多数武器、能将弹丸加速至远超标准速度的延伸组件。由此射出的弹药拥有惊人的穿透威力，但这种旋接式枪管附件有一个令人遗憾的毛病：开火时往往会自行崩解。"
	}
];

module.exports = { frames, weapons, systems, mods };

"use strict";

// 《短环带实地指南》（V2.1.1 玩家资料 中文版）四大制造商新机甲：
// 罗伯茨（IPS-N）、粉蝶（SSC）、锈蚀怪（HORUS）、晴信（HA）共 4 款骨架与 24 件牌照装备。

const frames = [
	{
		"id": "mf_sr_roberts",
		"name": "Roberts",
		"zh_name": "罗伯茨",
		"source": "IPS-N",
		"mechtype": [
			"Artillery"
		],
		"pdf_page": 5,
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 8,
			"repcap": 4,
			"evasion": 6,
			"speed": 3,
			"save": 10,
			"sensor_range": 15,
			"edef": 8,
			"tech_attack": -2,
			"sp": 5,
			"heatcap": 5
		},
		"mounts": [
			"Main",
			"Main",
			"Main"
		],
		"traits": [
			{
				"name": "密集排射",
				"description": "当罗伯茨执行弹幕时，它可以改为使用三件远程武器进行攻击而非两件。若如此做，此次弹幕中的所有攻击均承受 +1 难度。"
			},
			{
				"name": "迟缓",
				"description": "罗伯茨在敏捷检定和敏捷豁免上承受 +1 难度。"
			}
		],
		"core_system": {
			"name": "炮击稳姿",
			"description": "罗伯茨的四足构型与动能缓冲器使其能够在倾泻海量齐射火力时保持稳定，但即便如此，后坐力依然是一大难题。通过将机甲的伺服机构与稳定器推向极限，罗伯茨的驾驶员能够短暂倾泻出一轮精准、震耳、毫不留情的猛烈弹幕。",
			"active_name": "效力射",
			"activation": "Protocol",
			"active_effect": "在本场战斗的剩余时间内，密集排射不再造成难度；且每当你在同一回合内以两次远程攻击命中一名角色时，该角色陷入缓慢和受损，持续至其下回合结束。"
		},
		"description": "<p>IPS-N 罗伯茨是一场漫长而繁复的攻关流程所结出的硕果，而它最终给出的答案却简单至极：枪炮越多，通常越好。</p><p>随着市场对 IPS-N 战斗机体的需求不断攀升，其产品线中缺少专用炮击机甲骨架的短板——这是早年以狭窄星舰内部为主要战场的历史遗留——变得愈发显眼。IPS-N 机甲越来越多地投入行星表面作战，但设计一台在星舰内部毫无用武之地的骨架，对于需要签字拍板的 IPS-N 高管们而言仍步子迈得太大。他们需要的是一款既能在地面担任炮火支援、又能在太空战中保持实用价值的机甲骨架。</p><p>无数构想被提交又遭否决。设计师们折腾过各种点子，从加农炮/霰弹枪复合武器到长蓄能星舰舰炮不一而足。然而最终方案却远没有那么曲折：给一台机甲挂上一大堆炮，然后把它部署在星舰外壳上而非舰舱内部。由此诞生的 IPS-N 罗伯茨是一款能够在极其多样的战场上大显身手的多面手战斗骨架。与典型炮击机甲所倚重的精密磁轨炮或导弹点杀截然不同，罗伯茨凭借纯粹的火力密度，既能在登舰突击机着陆前将其凌空击落，也能为行星表面行动提供火力支援。这种灵活多变的作战适应性令罗伯茨深受追求高性价比武备的中小型企业青睐——例如短环带上的那些势力——它正稳步迈向 IPS-N 最受欢迎机型之一的宝座。</p>"
	},
	{
		"id": "mf_sr_sulphur",
		"name": "Sulphur",
		"zh_name": "粉蝶",
		"source": "SSC",
		"mechtype": [
			"Controller"
		],
		"pdf_page": 7,
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 10,
			"repcap": 4,
			"evasion": 6,
			"speed": 3,
			"save": 12,
			"sensor_range": 15,
			"edef": 10,
			"tech_attack": 1,
			"sp": 6,
			"heatcap": 5
		},
		"mounts": [
			"Main",
			"Flex"
		],
		"traits": [
			{
				"name": "统御引擎",
				"description": "粉蝶在移动时可以悬停。"
			},
			{
				"name": "指挥/控制网络",
				"description": "粉蝶已展开的无人机，其电子防御和回避均受益于粉蝶的系统属性值（每 1 点系统属性为无人机提供 +1 电子防御和 +1 回避）。"
			},
			{
				"name": "信安引爆",
				"description": "每轮 1 次，当粉蝶的一架已展开无人机被摧毁时，粉蝶可以作为一项反应令该无人机自爆，迫使该无人机爆发 1 范围内的所有角色进行一次敏捷豁免，否则受到 1d6 点爆炸伤害。",
				"use": "Round",
				"actions": [
					{
						"name": "信安引爆",
						"activation": "Reaction",
						"frequency": "1/round",
						"trigger": "粉蝶的一架已展开无人机被摧毁时。",
						"detail": "令该无人机自爆，迫使该无人机爆发 1 范围内的所有角色进行一次敏捷豁免，否则受到 1d6 点爆炸伤害。"
					}
				]
			}
		],
		"core_system": {
			"name": "主观控制子网",
			"description": "“我从没见过指挥者，只看见了无人机。它们就像一群飞鸟，或是一群游鱼。无论我看向哪里，总有东西在俯冲、扑击，以天衣无缝的同步节奏将我们一一屠戮。没有机器能做到那种地步。不管那驾驶员是谁，他一定在同时驾驶着每一架无人机，我敢肯定。”",
			"active_name": "完整网络激活",
			"activation": "Protocol",
			"active_effect": "你可以立即修复至多两件已被摧毁的无人机系统（不消耗维修次数），然后展开或重新展开至多两架你已装备的无人机。<br>在本场战斗的剩余时间内，你的无人机会投射爆发 3 的力场。你与友方对处于这些力场中的目标进行的科技攻击获得 +1 准度，而敌方角色对处于这些力场中的目标进行的科技攻击承受 +1 难度。"
		},
		"description": "<p>作为 SSC 隐秘安保小队口耳相传的秘密武器，对绝大多数人而言，粉蝶更像是一则骇人鬼话而非真实存在。在那些贪杯的老兵和宇航员口中，关于它的传闻层出不穷：一道无声悬停的身影，随着非自然的黑暗降临而伸出手掌；甚至根本没有机甲，只有一大群以诡异默契响应驾驶员指令的无人机；它就是化作实体的死神，被 SSC 纵放出去追猎敌人。</p><p>对于正焦头烂额地试图查明其底细的联盟情报局（UIB）调查员来说，粉蝶的神秘程度丝毫不减。寥寥几份经证实的粉蝶出击报告除了呈现出防御工事诡异完好、死者尸身枯槁的共同模式外，几乎没有留下任何线索。对零星情报的搜寻仍在继续，而种种迹象暗示，粉蝶那致命的无人机系统仅仅是一整套更为恐怖的武备中的冰山一角——这套武备甚至可能违反了《初次接触协定》。</p><p>粉蝶的牌照本身就是传奇。坊间传言它从不会被随手授予，每一份牌照都附带着一个 SSC 欲除之而后快的目标姓名；又或者，唯一拥有它的非 SSC 驾驶员其实是偷来的，从此不得不东躲西藏以躲避星宿（Constellar）安保小队的追杀。这些传闻恐怕短期内都不会平息：手握这份牌照的驾驶员们，显然都不是什么喜欢多嘴的人。</p><p>［抄录者注：这是我们仅有的目击者证词。受访对象戈登·梅恩（Gordon Mayne）是来自 AR-RC-14 的一名三流海盗，他声称在抢劫了一艘 SSC 飞船的货物后，他们的营地遭到了袭击。完整详情请参阅 UIB 报告《断拳（BROKEN FIST）》。］</p>"
	},
	{
		"id": "mf_sr_rust_monster",
		"name": "Rust Monster",
		"zh_name": "锈蚀怪",
		"source": "HORUS",
		"mechtype": [
			"Defender",
			"Controller"
		],
		"pdf_page": 9,
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 10,
			"repcap": 4,
			"evasion": 6,
			"speed": 4,
			"save": 11,
			"sensor_range": 5,
			"edef": 10,
			"tech_attack": 1,
			"sp": 7,
			"heatcap": 6
		},
		"mounts": [
			"Flex",
			"Main"
		],
		"traits": [
			{
				"name": "腐蚀之握",
				"description": "被锈蚀怪擒拿的角色陷入离散，且针对这些角色的科技攻击获得 +1 准度。"
			},
			{
				"name": "持续故障",
				"description": "锈蚀怪在工程检定和工程豁免上承受 +1 难度。"
			}
		],
		"core_system": {
			"name": "失效引擎",
			"description": "失效引擎是一个令人毛骨悚然的准因果时间操纵黑盒，它会导致锈蚀怪近距离内的武器系统迅速朽坏，使其变得极不稳定甚至彻底瘫痪。",
			"passive_name": "磨损朽蚀",
			"passive_effect": "每轮 1 次，当你被射程 3 格内的一名敌方角色以武器进行的近战或远程攻击命中时，你可以作为一项反应令本次攻击所使用的武器陷入锈蚀（RUSTED）。<br>使用锈蚀武器进行的攻击承受 +1 难度。锈蚀武器将持续处于锈蚀状态，直至其使用者执行稳住阵脚。锈蚀状态不可叠加。",
			"passive_actions": [
				{
					"name": "磨损朽蚀",
					"activation": "Reaction",
					"frequency": "1/round",
					"trigger": "被射程 3 格内的一名敌方角色以武器进行的近战或远程攻击命中时。",
					"detail": "令本次攻击所使用的武器陷入锈蚀（RUSTED）。使用锈蚀武器进行的攻击承受 +1 难度，直至其使用者执行稳住阵脚。锈蚀状态不可叠加。"
				}
			],
			"active_name": "尘归尘",
			"activation": "Protocol",
			"active_effect": "在本场战斗的剩余时间内，任何角色均无法使用处于锈蚀状态的武器进行攻击。"
		},
		"description": "<p>由次阳会（Second Suns）各分会设计、制造并首次投入奥格雷尔战局以对抗 GG_uncle 入侵的锈蚀怪，是每一名机甲工程师噩梦中的造物。锈蚀怪样式群的机甲始终处于加速朽坏状态——它们自身的失效引擎正不断将其撕裂，全靠礼仪代码教条与物理部件一同维系，才不至于自我毁灭。维修一台锈蚀怪是令人抓狂的过程：与其说是在更换受损机械，不如说是在微调失效引擎的准因果参数，祈望能借此逆转部分损伤，同时还要不停祈祷——对次阳会而言是字面意义上的祈祷——祈祷这台机甲别就此彻底解体。</p><p>然而，即便锈蚀怪自身正在分崩离析，其战力却毋庸置疑。在锈蚀怪周遭，敌方机体会迅速枯朽，武器会自行卡壳，计算机则会陷入满屏乱码的崩溃。尽管缺陷重重，但该样式群在战场上掀起浩劫的潜能仍令它成为极其可怖的劲敌。</p><p>虽然锈蚀怪生而为战，它的驾驶员们却对荣耀或勋功毫无幻想。它是绝境中的利器，是那些已一无所有、无所畏惧之人的工具。新一代锈蚀怪驾驶员——次阳会已将其打印代码公开发布至万物网——大多是游击队员或忘恩负义者，是走投无路、除毁灭压迫者外别无他求的殉道者。这些注定沉沦的战士毫不畏惧与远强于己的敌人正面交锋：他们唯有一战，且必将死战到底，直至获胜，或直至周遭万物皆化尘埃。</p>"
	},
	{
		"id": "mf_sr_harunobu",
		"name": "Harunobu",
		"zh_name": "晴信",
		"source": "HA",
		"mechtype": [
			"Support"
		],
		"pdf_page": 11,
		"stats": {
			"size": 0.5,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 8,
			"repcap": 4,
			"evasion": 10,
			"speed": 5,
			"save": 11,
			"sensor_range": 10,
			"edef": 8,
			"tech_attack": 0,
			"sp": 6,
			"heatcap": 6
		},
		"mounts": [
			"Flex"
		],
		"traits": [
			{
				"name": "轻灵护卫",
				"description": "晴信可以将邻接的友方机甲用作硬性掩护。"
			},
			{
				"name": "硬光翼投射器",
				"description": "晴信在移动或推进时可以飞行，并在如此做时获得 2 点热度。"
			}
		],
		"core_system": {
			"name": "大天使协定",
			"description": "大天使协定是晴信最具代表性的标志，展现了该机甲硬光护盾系统的全部威力。附近的机甲会被包裹在一层保护性硬光护盾之中——依照军械库一贯的审美风格，其外观形似经过风格化处理的古代铠甲——与此同时，晴信振翼升空，激励并引领着同袍们投身战场。",
			"active_name": "守护天使",
			"activation": "Quick",
			"active_effect": "你以及你选择的、位于你 5 格内的所有角色立即获得 8 点护盾。<br>在本场战斗的剩余时间内，硬光翼投射器允许你悬停且不再令你获得热度；且当你的友方拥有护盾时，其在所有豁免上获得 +1 准度。此外，每当一名友方机甲角色在与你邻接的位置开始其回合时，其可以作为一项协定获得 2 点护盾。"
		},
		"description": "<p>哈里森军械库的晴信，将银河各地枪骑兵在极度恐惧中生出的幻象化为了现实：宛如守卫基督佛陀的天使降临，将他们从烈火熊熊的驾驶舱中拉出，或是替他们挡下足以摧毁机甲的致命一击。晴信与萨拉丁并肩部署在司法与人权部（DoJ/HR）的解放者小队中，同时也为各独立援助组织所用，这为它赢得了希望、正义与坚韧象征的盛誉——在无数承蒙晴信驾驶员救命之恩的枪骑兵心中更是如此。</p><p>当然，现实远没有那般一尘不染。晴信的辐射光辉武器杀伤力丝毫不逊于常规动能兵器，它更常扮演的支援角色也绝不意味着缺乏进攻性。但去问问任何一位曾被晴信的系统从必死绝境中救回的枪骑兵；去问问任何一位因深信自己受其庇佑而无畏冲锋的枪骑兵；去问问任何一位曾与晴信在敌潮中背靠背并肩死守的枪骑兵吧。他们都会给你同样的答案：无论胜算几何，无论代价多大，驾驶晴信的战友永远都会为你挺身而出。</p>"
	}
];

const weapons = [
	// --- Roberts (IPS-N) ---
	{
		"id": "mw_sr_battery_cannon",
		"name": "Battery Cannon",
		"zh_name": "炮列加农炮",
		"mount": "Main",
		"type": "Cannon",
		"source": "IPS-N",
		"license": "Roberts",
		"license_id": "mf_sr_roberts",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_arcing"
			},
			{
				"id": "tg_accurate"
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
				"type": "Explosive",
				"val": "3"
			}
		],
		"description": "改装自 IPS-N 护卫舰炮塔的炮列加农炮是一款精准而稳定的武器，即使大多数同类武器早已因过热或故障而停摆，它依然能够持续开火。"
	},
	{
		"id": "mw_sr_marker_mortar",
		"name": "Marker Mortar",
		"zh_name": "标定迫击炮",
		"mount": "Main",
		"type": "Cannon",
		"source": "IPS-N",
		"license": "Roberts",
		"license_id": "mf_sr_roberts",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_arcing"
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
				"type": "Burn",
				"val": "2"
			}
		],
		"on_hit": "若目标身上已有 3 点或以上的燃烧，其获得锁定状态。",
		"description": "IPS-N 标定迫击炮是罗伯茨牌照中为数不多的全新设计之一，它采用特制燃烧化学配方，能够释放出醒目的彩色烟柱，为后续打击精确标定目标。"
	},
	{
		"id": "mw_sr_detonator_spike",
		"name": "Detonator Spike",
		"zh_name": "起爆钢钉",
		"mount": "Main",
		"type": "Launcher",
		"source": "IPS-N",
		"license": "Roberts",
		"license_id": "mf_sr_roberts",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_ap"
			},
			{
				"id": "tg_limited",
				"val": 3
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
				"val": "1d3+1"
			}
		],
		"effect": "使用本武器进行攻击不消耗受限充能，即使没有剩余充能也可照常使用本武器。当本武器命中时，你可以消耗 1 点充能，放弃照常造成伤害，改为令目标陷入离散，持续至其下回合开始。",
		"description": "起爆钢钉是一种硕大的碳化钨金属棒，内部留有可观的空间以填装二次炸药。尽管它最初是为采矿爆破作业而设计，却极其擅长由内而外震碎敌方装甲。"
	},
	// --- Sulphur (SSC) ---
	{
		"id": "mw_sr_piercer_nexus",
		"name": "Piercer Nexus",
		"zh_name": "穿刺巢房",
		"mount": "Main",
		"type": "Nexus",
		"source": "SSC",
		"license": "Sulphur",
		"license_id": "mf_sr_sulphur",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_smart"
			}
		],
		"range": [
			{
				"type": "Range",
				"val": 10
			},
			{
				"type": "Line",
				"val": 3
			}
		],
		"damage": [
			{
				"type": "Kinetic",
				"val": "1d3+1"
			}
		],
		"description": "“我听见的只有一阵啸声，几乎像鸟鸣一样。我正手忙脚乱地想搞清发生了什么，接着就响起一声突兀的尖啸，然后惨叫就开始了。”"
	},
	{
		"id": "mw_sr_repulsor_nexus",
		"name": "Repulsor Nexus",
		"zh_name": "斥力巢房",
		"mount": "Auxiliary",
		"type": "Nexus",
		"source": "SSC",
		"license": "Sulphur",
		"license_id": "mf_sr_sulphur",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_smart"
			},
			{
				"id": "tg_knockback",
				"val": 1
			}
		],
		"range": [
			{
				"type": "Range",
				"val": 5
			}
		],
		"damage": [
			{
				"type": "Kinetic",
				"val": "1"
			}
		],
		"effect": "你可以将本武器的攻击视同从你感应范围内的任意一架你的无人机处发起。",
		"description": "“我当时想还击。结果步枪都还没端起来，我就仰面摔倒在地，耳鸣得厉害极了。那架无人机从我头顶飞过，继续冲进了营地。我猜它以为我已经死了。”［这个我们倒是认得，因为在其他几款 SSC 机甲上见过。微型化震荡武器，对机甲来说不算太吓人，但足以把大活人折腾得够呛。而且小巧到能塞进无人机里。］"
	},
	// --- Rust Monster (HORUS) ---
	{
		"id": "mw_sr_corrosion_panels",
		"name": "Corrosion Panels",
		"zh_name": "腐蚀面板",
		"mount": "Auxiliary",
		"type": "Melee",
		"source": "HORUS",
		"license": "Rust Monster",
		"license_id": "mf_sr_rust_monster",
		"license_level": 1,
		"range": [
			{
				"type": "Threat",
				"val": 1
			}
		],
		"damage": [
			{
				"type": "Energy",
				"val": "1d3"
			}
		],
		"on_hit": "若目标处于离散状态，则本武器造成的伤害改为燃烧。",
		"description": "大多数正规维修厂根本不愿碰装有腐蚀面板的机甲——这种拼凑改装的系统会将易挥发的引擎流体直接引至机甲外表面，普遍被视为脾气古怪、极易故障，而且对机械师而言十分危险。"
	},
	{
		"id": "mw_sr_grasper_tendrils",
		"name": "Grasper Tendrils",
		"zh_name": "抓握触须",
		"mount": "Main",
		"type": "Melee",
		"source": "HORUS",
		"license": "Rust Monster",
		"license_id": "mf_sr_rust_monster",
		"license_level": 2,
		"sp": 1,
		"range": [
			{
				"type": "Threat",
				"val": 3
			}
		],
		"damage": [
			{
				"type": "Kinetic",
				"val": "1d6+1"
			}
		],
		"effect": "当你使用本武器执行守望并命中时，你可以放弃造成伤害，改为将目标拉至离其最近且与你邻接的一处有效空格，并自动将其擒拿。若目标无法被拉动或没有可供放置的空格，则其不会被擒拿。",
		"description": "抓握触须对小型机甲而言是致命威胁，它们会猛然伸出，将敌人拖入锈蚀怪那充满腐蚀性的魔掌。传闻源自“本能（INSTINCT）”分叉的低级智能并非嵌入整套抓握触须系统，而是分别植入每一根机械触手之中，使其能够以惊人而致命的自主性对附近敌对目标做出反应。"
	},
	// --- Harunobu (HA) ---
	{
		"id": "mw_sr_aura_projector",
		"name": "Aura Projector",
		"zh_name": "光环投射器",
		"mount": "Main",
		"type": "CQB",
		"source": "HA",
		"license": "Harunobu",
		"license_id": "mf_sr_harunobu",
		"license_level": 1,
		"range": [
			{
				"type": "Burst",
				"val": 1
			}
		],
		"damage": [
			{
				"type": "Energy",
				"val": "1d6"
			}
		],
		"effect": "你可以将本武器的攻击中心定于你自身，或定于视线和感应范围内的一名友方机甲角色。处于其影响区域内的友方不会被攻击。",
		"description": "“日光束”光环投射器的效果在某些条件下难以察觉——顶多是一瞬间的骤然增亮。然而在黑夜或太空中，这件武器的特征却无比鲜明：一道灼热的光浪从机甲装甲的缝隙与接口倾泻而出，将周围的一切吞没其中。"
	}
];

const systems = [
	// --- Roberts (IPS-N) ---
	{
		"id": "ms_sr_rubblemaker_cannonade",
		"name": "Rubblemaker Cannonade",
		"zh_name": "碎垣炮击",
		"type": "System",
		"sp": 2,
		"source": "IPS-N",
		"license": "Roberts",
		"license_id": "mf_sr_roberts",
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
				"name": "碎垣炮击",
				"activation": "Quick",
				"detail": "选择一个位于你视线内、且处于你至少一件远程武器射程范围内的物体或一段地形：其受到 10 点 AP 爆炸伤害。每轮 1 次，当你原本将在弹幕中以一件远程武器发起攻击时，你可以改为作为一个自由动作执行本动作。"
			}
		],
		"description": "“碎垣炮击”既指一种战术，也指一套专门用于将敌方固定防御工事——无论是行星地堡还是星舰舱壁——轰成冒烟废墟的系统。"
	},
	{
		"id": "ms_sr_battery_configuration",
		"name": "Battery Configuration",
		"zh_name": "炮列构型",
		"type": "System",
		"sp": 3,
		"source": "IPS-N",
		"license": "Roberts",
		"license_id": "mf_sr_roberts",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_protocol"
			},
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
				"name": "炮列构型",
				"activation": "Protocol",
				"detail": "选择一名位于你感应范围内的目标：直到你下回合开始，你对该目标进行的远程攻击掷骰获得 +1 准度，但你陷入固定，且对其他目标进行的攻击承受 +1 难度。"
			}
		],
		"description": "炮列构型能将机甲锁定于原地，同时超频其瞄准处理器，是摧毁高价值目标——或者单纯确保某个敌人死得透透的——的强力战术工具。"
	},
	// --- Sulphur (SSC) ---
	{
		"id": "ms_sr_lightsout_suite",
		"name": "Lightsout Suite",
		"zh_name": "熄灯套件",
		"type": "Tech",
		"sp": 2,
		"source": "SSC",
		"license": "Sulphur",
		"license_id": "mf_sr_sulphur",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_invade"
			},
			{
				"id": "tg_quick_tech"
			}
		],
		"effect": "获得以下入侵选项：",
		"actions": [
			{
				"name": "孤立",
				"activation": "Invade",
				"tech_attack": true,
				"detail": "直到其下回合结束，目标无法向其友方建立视线，其友方也无法向其建立视线。"
			},
			{
				"name": "渗透",
				"activation": "Invade",
				"tech_attack": true,
				"detail": "直到其下回合结束，目标将由你选择的一名除你以外的角色视为隐形。若所选角色为你的一架无人机，则目标也将你其他所有已展开的无人机视为隐形，持续至其下回合结束。"
			}
		],
		"description": "“最后只剩我一个人活了下来。四周安静得几乎称得上祥和。我埋葬了尸体，竭尽所能清理了现场。”［我们勘查了现场，他说的话全都对得上。整个营地依然完好无损——我是说连帐篷都还好端端立着，一切如常——但到处都是血。］"
	},
	{
		"id": "ms_sr_siren_drone",
		"name": "Siren Drone",
		"zh_name": "塞壬无人机",
		"type": "Drone",
		"sp": 2,
		"source": "SSC",
		"license": "Sulphur",
		"license_id": "mf_sr_sulphur",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_drone"
			},
			{
				"id": "tg_quick_action"
			}
		],
		"effect": "你可以作为一个快速动作将塞壬无人机展开至视线和感应范围内的一处空格，它会在原地悬停。你获得「歌声」反应。你可以作为一个快速动作召回或重新展开塞壬无人机。除非被召回或摧毁，否则它将保持展开状态直至本场战斗结束。",
		"deployables": [
			{
				"name": "塞壬无人机",
				"type": "Drone",
				"activation": "Quick",
				"recall": "Quick",
				"redeploy": "Quick",
				"size": 0.5,
				"hp": 5,
				"evasion": 10,
				"edef": 10,
				"detail": "展开至视线和感应范围内的一处空格并悬停于原地。你获得「歌声」反应。除非被召回或摧毁，否则保持展开状态直至本场战斗结束。",
				"actions": [
					{
						"name": "歌声",
						"activation": "Reaction",
						"frequency": "1/round",
						"trigger": "一名对塞壬无人机具有视线的角色开始主动移动时。",
						"detail": "触发该反应的角色必须进行一次系统豁免，否则被迫利用本次触发移动，沿最直接的路线尽可能向该无人机靠近。此移动属于强制移动，但仍照常触发反应与交战，且不计为击退、推离或拉近。"
					}
				]
			}
		],
		"description": "“我还记得那阵歌声。我觉得那才是最可怕的部分。我眼睁睁看着无人机来回盘旋，听见惨叫、枪声和垂死的哀嚎，而在这一切之下，始终回荡着那该死的歌声，恰恰压在刚刚听不清的边缘。天哪，我现在还能听见。”"
	},
	{
		"id": "ms_sr_blackout_drone",
		"name": "BLACKOUT Drone",
		"zh_name": "黑幕无人机",
		"type": "Drone",
		"sp": 2,
		"source": "SSC",
		"license": "Sulphur",
		"license_id": "mf_sr_sulphur",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_drone"
			},
			{
				"id": "tg_quick_action"
			}
		],
		"effect": "你可以作为一个快速动作将黑幕无人机展开至视线和感应范围内的一处空格，它会在原地悬停并生成一个爆发 2 的黑暗力场。任何角色均无法向该力场内、力场外、穿过该力场或在力场内部建立视线，除非其建立视线的目标是该无人机本身。你可以作为一个快速动作召回或重新展开黑幕无人机。除非被召回或摧毁，否则它将保持展开状态直至本场战斗结束。",
		"deployables": [
			{
				"name": "黑幕无人机",
				"type": "Drone",
				"activation": "Quick",
				"recall": "Quick",
				"redeploy": "Quick",
				"size": 0.5,
				"hp": 5,
				"evasion": 10,
				"edef": 10,
				"detail": "悬停于原地并生成一个爆发 2 的黑暗力场。任何角色均无法向该力场内、力场外、穿过该力场或在力场内部建立视线，除非其建立视线的目标是该无人机本身。"
			}
		],
		"description": "“我记得的第一件事就是黑暗。当时我在站岗。我试着点烟，却根本看不见打火机着火，于是我转身想问马丁借他的，结果发现我也看不见他了。”"
	},
	{
		"id": "ms_sr_selene_class_nhp",
		"name": "SELENE-Class NHP",
		"zh_name": "塞勒涅级 NHP",
		"type": "AI",
		"sp": 3,
		"source": "SSC",
		"license": "Sulphur",
		"license_id": "mf_sr_sulphur",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_ai"
			},
			{
				"id": "tg_unique"
			}
		],
		"effect": "获得 AI 属性，并获得「本体渗透」快速科技动作。",
		"actions": [
			{
				"name": "本体渗透",
				"activation": "Quick Tech",
				"tags": [
					{
						"id": "tg_heat_self",
						"val": 2
					}
				],
				"detail": "承受 2 点热度（自身），选择一名位于你视线和感应范围内的角色。目标必须进行一次系统豁免，否则在本场战斗的剩余时间内，你获知其全部数值以及关于该角色或其机甲的一切隐藏信息，且你始终将其视为处于你的感应范围内。每轮 1 次，当该目标以你或你的一名友方为目标执行一项敌对动作时，你可以作为一项反应迫使其通过一次系统豁免，否则失去该动作。此效果同一时间只能影响一名角色，若你成功影响另一名角色，先前的效果立即结束。生物角色对该动作不具备免疫。"
			}
		],
		"description": "“滚出我的脑子滚出我的脑子滚出我的脑子滚出我的脑子滚出我的脑子滚出我的脑子滚出我的脑子滚出我的脑子滚出——”［这可怜家伙在审讯途中崩溃了，开始尖叫个不停。我们把他转送到了医疗室，但他晕过去之后就一直没醒过。医生说情况很不乐观。］"
	},
	// --- Rust Monster (HORUS) ---
	{
		"id": "ms_sr_ironseeker_armor",
		"name": "Ironseeker Armor",
		"zh_name": "寻铁装甲",
		"type": "System",
		"sp": 2,
		"source": "HORUS",
		"license": "Rust Monster",
		"license_id": "mf_sr_rust_monster",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_reaction"
			},
			{
				"id": "tg_unique"
			}
		],
		"effect": "你获得「难解难分」反应。",
		"actions": [
			{
				"name": "难解难分",
				"activation": "Reaction",
				"frequency": "1/round",
				"trigger": "一名角色以近战攻击命中你时。",
				"detail": "视同该角色与你邻接（即便实际并未邻接），对其执行擒拿动作。若你成功且其原先不与你邻接，则先将其拉至与你邻接的一处有效空格，再使其被擒拿。若其无法被拉动或没有可供放置的空格，则其不会被擒拿。"
			}
		],
		"description": "寻铁装甲利用埋藏在装甲板下的强力磁化衬层，将敌方武器死死吸锁到位，从而创造出巨大的战术优势——当然，前提是使用者自己的机甲得先扛住最初那一击。"
	},
	{
		"id": "ms_sr_10destone_suite",
		"name": "10destone Suite",
		"zh_name": "10destone 磁石套件",
		"type": "Tech",
		"sp": 2,
		"source": "HORUS",
		"license": "Rust Monster",
		"license_id": "mf_sr_rust_monster",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_quick_tech"
			},
			{
				"id": "tg_invade"
			}
		],
		"effect": "获得以下入侵选项：",
		"actions": [
			{
				"name": "铁腕束缚",
				"activation": "Invade",
				"tech_attack": true,
				"detail": "直到目标下回合结束，目标每主动向远离你的方向移动 1 格，便获得 1 点热度。"
			},
			{
				"name": "难抗引力",
				"activation": "Invade",
				"tech_attack": true,
				"detail": "在目标下回合结束前，其下一次攻击除你以外的角色时，获得 3 点热度。"
			}
		],
		"description": "由次阳会设计并发布的 10destone 磁石套件会投射出复杂的病毒信标，能在两台机甲之间制造出虚假的系统联动感知，迫使目标机甲的各个部件在抗拒这种联系时嘶鸣着彼此撕扯。"
	},
	{
		"id": "ms_sr_override_aura",
		"name": "Override Aura",
		"zh_name": "覆写灵光",
		"type": "System",
		"sp": 3,
		"source": "HORUS",
		"license": "Rust Monster",
		"license_id": "mf_sr_rust_monster",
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
				"name": "覆写灵光",
				"activation": "Protocol",
				"detail": "对你正在擒拿的一名角色执行入侵。"
			}
		],
		"description": "锈蚀怪样式群的大多数机甲所投射的破坏力场绝不仅仅停留在物理层面，往往还伴随着强力而短距的被动骇入信标，能够对近身敌人造成持续且毁灭性的数字损伤。"
	},
	{
		"id": "ms_sr_ozymandias_class_nhp",
		"name": "OZYMANDIAS-Class NHP",
		"zh_name": "奥斯曼狄斯级 NHP",
		"type": "AI",
		"sp": 3,
		"source": "HORUS",
		"license": "Rust Monster",
		"license_id": "mf_sr_rust_monster",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_ai"
			},
			{
				"id": "tg_unique"
			}
		],
		"effect": "获得 AI 属性，并获得「万王之王」完整科技选项。",
		"actions": [
			{
				"name": "万王之王",
				"activation": "Full Tech",
				"tech_attack": true,
				"detail": "对一名位于你视线和感应范围内的目标发动一次科技攻击。命中时，在本场战斗的剩余时间内，目标每回合开始时都必须选择其一项尚未被摧毁、且此前未以此方式选择过、带有协定、自由动作、快速动作或完整动作标签的系统或特性。被选中的系统或特性将无法使用，且不为其进行充能（RECHARGE）掷骰。当目标已选尽所有可用选项时，此效果立即结束。一旦你使用本动作成功影响了一名目标，你在本场战斗的剩余时间内便不能再次使用本动作。"
			}
		],
		"description": "> 初始化完成\n> 奥斯曼狄斯已上线\n> 伟业在此，强者们啊，凝视并绝望吧！\n即便与其他荷鲁斯 NHP 相比，奥斯曼狄斯级的真正本质对联盟调查员而言仍是未解之谜。极少数在与它接触后幸存下来的驾驶员往往归来时意志消沉，既无意回答任何质询，也不愿重返岗位。而在更为罕见的、携带有该级 NHP 的驾驶员被俘受审的案例中，他们会表现出极端深重的抑郁，几乎陷入木僵状态，对揭开奥斯曼狄斯真相的一切尝试既不反抗，也不配合。目前唯一可以确定的是：奥斯曼狄斯级 NHP 动用了荷鲁斯武库中最强大的病毒代码套件之一。它的效果清晰无误且无可阻挡——目标机甲的每一套系统都将同时、缓慢而不可逆转地走向崩解。无从防范。无计可施。唯有黄沙与废墟。"
	},
	// --- Harunobu (HA) ---
	{
		"id": "ms_sr_coolant_shield_infusion",
		"name": "Coolant-Shield Infusion",
		"zh_name": "冷却护盾灌注",
		"type": "Shield",
		"sp": 2,
		"source": "HA",
		"license": "Harunobu",
		"license_id": "mf_sr_harunobu",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_quick_action"
			},
			{
				"id": "tg_limited",
				"val": 3
			},
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_shield"
			},
			{
				"id": "tg_overshield"
			}
		],
		"actions": [
			{
				"name": "冷却护盾灌注",
				"activation": "Quick",
				"detail": "你或视线与感应范围内的一名友方机甲角色获得 毅力+1 点护盾。在持有此护盾期间，该角色对并非由自身系统、天赋等来源造成的热度获得免疫，但会将所有以此方式免除的热度改为承受等量的 AP 能量伤害。"
			}
		],
		"description": "冷却护盾系统将传统机甲级盾牌与军械库顶尖的热管理系统融为一体，打造出一套高效多能的设计，足以保护机甲免受常规武器与高温武器的双重威胁。"
	},
	{
		"id": "ms_sr_cooperative_shield",
		"name": "Cooperative Shield",
		"zh_name": "协同护盾",
		"type": "Shield",
		"sp": 2,
		"source": "HA",
		"license": "Harunobu",
		"license_id": "mf_sr_harunobu",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_quick_action"
			},
			{
				"id": "tg_shield"
			},
			{
				"id": "tg_overshield"
			}
		],
		"actions": [
			{
				"name": "协同护盾",
				"activation": "Quick",
				"detail": "选择感应范围内的两名友方机甲角色，或选择感应范围内的一名友方机甲角色与你自身：每名目标均获得 毅力+3 点护盾。当两名目标均持有此护盾时，每当其中一方失去护盾，另一方也失去等量的护盾（此效果不会触发其自身）。若任一目标离开你的感应范围，或任一目标失去全部护盾，此效果立即结束，且所有剩余护盾一并消失。"
			}
		],
		"description": "哈里森军械库的协同护盾通过将两台机体的盾牌电池并联在一起，为双方都提供了来自彼此的防御加成——但与此同时，任何一方也会同步消耗对方的护盾。"
	},
	{
		"id": "ms_sr_brilliant_aegis",
		"name": "Brilliant Aegis",
		"zh_name": "辉煌圣盾",
		"type": "Shield",
		"sp": 2,
		"source": "HA",
		"license": "Harunobu",
		"license_id": "mf_sr_harunobu",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_quick_action"
			},
			{
				"id": "tg_shield"
			},
			{
				"id": "tg_overshield"
			}
		],
		"actions": [
			{
				"name": "辉煌圣盾",
				"activation": "Quick",
				"detail": "选择视线和感应范围内的一名友方机甲角色。该目标获得 毅力+2 点护盾。在其下回合开始时，若其仍持有任何护盾，则会释放一道爆发 1 的能量脉冲，并失去 毅力+2 点护盾（若其持有的护盾少于 毅力+2，则失去全部护盾）。处于该爆发范围内的所有敌方角色均获得等同于以此方式所失护盾值的热度。"
			}
		],
		"description": "晴信的圣盾硬光护盾系统既是物理装备，也是心理武器：当披覆由纯粹日光铸就的装甲时，即便是最不起眼的机甲也会化身为复仇天使，引领友军向着胜利发起荣耀冲锋。"
	},
	{
		"id": "ms_sr_guardian_engagement_suite",
		"name": "Guardian Engagement Suite",
		"zh_name": "守卫接战套件",
		"type": "System",
		"sp": 3,
		"source": "HA",
		"license": "Harunobu",
		"license_id": "mf_sr_harunobu",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_quick_action"
			},
			{
				"id": "tg_reaction"
			}
		],
		"effect": "以一个快速动作选择视线和感应范围内的一名友方角色：你获得「一行足迹」反应，持续至你下回合开始。",
		"actions": [
			{
				"name": "一行足迹",
				"activation": "Reaction",
				"frequency": "1/round",
				"tags": [
					{
						"id": "tg_heat_self",
						"val": 2
					}
				],
				"trigger": "针对你的目标执行了一项敌对动作时。",
				"detail": "承受 2 点热度（自身），你可以立即瞬间移动至与你目标邻接的一处有效空格。目标在本回合的下一次豁免上获得 +1 准度。"
			}
		],
		"description": "守卫接战套件是晴信有记录以来的第一项战地改装，其原型由一对被编入同一支解放小队的丈夫共同研制。因苦恼于战局需求常常将两人分隔两地，其中一人改装了自己的机甲，以确保每当丈夫陷入险境时自己都能立刻赶到身边。"
	},
	{
		"id": "ms_sr_brynhildr_class_nhp",
		"name": "BRYNHILDR-Class NHP",
		"zh_name": "布伦希尔德级 NHP",
		"type": "AI",
		"sp": 3,
		"source": "HA",
		"license": "Harunobu",
		"license_id": "mf_sr_harunobu",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_ai"
			},
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_reaction"
			}
		],
		"effect": "你的机甲获得 AI 标签，并获得「神圣干预」反应。",
		"actions": [
			{
				"name": "神圣干预",
				"activation": "Reaction",
				"frequency": "1/round",
				"trigger": "与你邻接的一名友方机甲角色即将承受结构或压力损伤时。",
				"detail": "改为由你承受此次结构或压力损伤。该目标照常重置其 HP 或清除全部热度，然后对造成此次结构或压力损伤的同一来源所产生的任何溢出伤害或热度获得免疫。你不会重置 HP 或清除热度。"
			}
		],
		"description": "作为晴信牌照的旗舰系统，布伦希尔德级是军械库最新近的 NHP 研发成果之一。坊间传闻其原始设计源自一个严重损坏的塞赫迈特（SEKHMET）克隆体，经修复重构后，其攻击性被导向了一种近乎自毁般的保护友军执念。无论传闻属实与否，布伦希尔德级这份纯粹的执着使其在军械库测试中取得了斐然佳绩。据驾驶员们反映，布伦希尔德克隆体虽然略显过度保护，但整体上相当友善——许多人都把自己的克隆体比作格外热心肠的兄姐。"
	}
];

const mods = [
	{
		"id": "wm_sr_shattershot_submunitions",
		"name": "Shattershot Submunitions",
		"zh_name": "破片子母弹",
		"source": "IPS-N",
		"license": "Roberts",
		"license_id": "mf_sr_roberts",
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
				"id": "tg_limited",
				"val": 3
			}
		],
		"restricted_types": [
			"Melee"
		],
		"effect": "选择一件远程武器：当该武器命中时，你可以作为一个自由动作消耗 1 点充能，从被本次攻击命中的一名目标出发，向任意方向绘制一个锥形 3 区域。处于该锥形区域内的角色受到 1 点动能伤害；生物角色改为受到 3 点动能伤害。",
		"description": "破片子母弹属于 IPS-N 较为残酷的设计之一，它通过二次引信引爆并释放一片致命箭弹。该弹药最初专为穿透舰体破口、撕碎集结中的步兵而研发，如今也常装配在罗伯茨机甲上，用于在地面战中实施大范围杀伤。"
	}
];

module.exports = { frames, weapons, systems, mods };

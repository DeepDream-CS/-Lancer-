"use strict";

// 《奥德翁实地指南》（V1.5 中文版）：GMS 斯泰廷德（埃弗勒斯变体）与四大巨头 4 部骨架、1 件核心内建武器与 24 件牌照装备

const frames = [
	{
		"id": "mf_ode_stetind",
		"name": "Stetind",
		"zh_name": "斯泰廷德",
		"source": "GMS",
		"mechtype": [
			"Striker"
		],
		"pdf_page": 58,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 6,
			"evasion": 8,
			"edef": 12,
			"heatcap": 5,
			"repcap": 4,
			"sensor_range": 10,
			"tech_attack": -1,
			"save": 10,
			"speed": 4,
			"sp": 5
		},
		"mounts": [
			"Main",
			"Main/Aux"
		],
		"traits": [
			{
				"name": "可替换组件",
				"description": "休息期间，斯泰廷德每修复 1 点结构伤害只需消耗 1 次维修，而非 2 点修复。",
				"bonuses": [
					{
						"id": "cheap_struct",
						"val": 1
					}
				]
			},
			{
				"name": "高加速伺服",
				"description": "每场景一次，斯泰廷德可以以自由动作执行擒拿、冲撞或权宜攻击。"
			},
			{
				"name": "极简",
				"description": "斯泰廷德每有一个未安装武器的武器挂载点，其装甲与 HP 便各 +1。"
			},
			{
				"name": "再生能量循环",
				"description": "当你重新打印斯泰廷德时，机体上每有 1 点未使用的 SP，你便可选择使其速度、豁免目标或感应范围 +1。通过此方式，每项属性最多只能提升 +3。"
			}
		],
		"core_system": {
			"name": "全架协同",
			"description": "“每台机甲都有其极限。这……就是突破极限的模样。而这……便是迈向更加超越的彼方！”",
			"active_name": "再生循环过载",
			"activation": "Protocol",
			"active_effect": "你的机甲将所有储存的能量倾泻至基础驱动系统中。在本场景的剩余时间内，你在擒拿或冲撞检定上获得 +1 准度。你的权宜攻击获得威胁 2、杀绝与 AP。",
			"integrated": [
				"mw_ode_hands_of_steel"
			]
		},
		"description": "<p>斯泰廷德是一款专为机甲竞技赛场打造的极简化埃弗勒斯变体，其极致精简的设计更偏重机动性，而非正面交战。精密的能量管理套件与再生伺服系统，使其大幅度冗余强化的关节能够以惊人的爆发力加速。</p>",
		"variant_of": "mf_standard_pattern_i_everest",
		"license_level": 0,
		"license_id": "mf_standard_pattern_i_everest"
	},
	{
		"id": "mf_ode_calais",
		"name": "Calais",
		"zh_name": "加莱",
		"source": "IPS-N",
		"mechtype": [
			"Defender"
		],
		"pdf_page": 59,
		"stats": {
			"size": 0.5,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 8,
			"evasion": 8,
			"edef": 8,
			"heatcap": 6,
			"repcap": 6,
			"sensor_range": 10,
			"tech_attack": 0,
			"save": 10,
			"speed": 4,
			"sp": 6
		},
		"mounts": [
			"Main/Aux"
		],
		"traits": [
			{
				"name": "贵族义务",
				"description": "加莱可以阻挡指向邻接的大小 1/2 友方角色，以及处于伏卧状态的大小 1 或 2 友方角色的视线。当友方角色与加莱邻接时，可以以反应主动伏卧。"
			},
			{
				"name": "全向塔盾",
				"description": "在回合结束时，加莱可以以自由动作，从与其邻接的一格出发划定一片锥形 9 区域。若加莱移动，该区域随之移动。直至其下个回合开始前，加莱无法执行反应，但对源自该区域内所有攻击造成的全部伤害获得抗性。"
			}
		],
		"core_system": {
			"name": "隐修院级伙伴/礼宾单元",
			"description": "隐修院远比其衍生自的“看门狗”系统更加精密，它在基础战术程序之外增补了一套繁复的伦理/模糊逻辑套件，以期在最大限度提高敌方抓捕目标生还率的同时，将友军伤亡风险降至最低。",
			"active_name": "守卫城堡",
			"activation": "Protocol",
			"active_effect": "在本场景的剩余时间内，每当你使用全向塔盾特征时，你可以为该特征划定第二片锥形 9 影响区域。这第二片区域不得与第一片区域重叠。"
		},
		"description": "<p>作为托尔图加与德瑞克的近亲，加莱是专门为抓捕行动设计的机甲。它配备了一系列瘫痪机动力系统与专为限制致死率作战打造的自适应武器系统，因而作为海盗猎手闯出了令人生畏的名声——将高价值目标从其防护服与驾驶舱中生生剥离出来，以供后续处置与“强硬审讯”。整支整支专精加莱的准法务资产追缴中队已被部署至奥德翁星域，以便更好地应对当地正在上演的微妙法务局势。</p>"
	},
	{
		"id": "mf_ode_adonis",
		"name": "Adonis",
		"zh_name": "阿多尼斯",
		"source": "SSC",
		"mechtype": [
			"Defender"
		],
		"pdf_page": 63,
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 8,
			"evasion": 12,
			"edef": 8,
			"heatcap": 4,
			"repcap": 5,
			"sensor_range": 10,
			"tech_attack": 0,
			"save": 10,
			"speed": 5,
			"sp": 6
		},
		"mounts": [
			"Main",
			"Main/Aux"
		],
		"traits": [
			{
				"name": "无可忽视的气场",
				"description": "每轮一次，阿多尼斯可以以快速动作宣告存在：选择视线内的一名角色，该角色必须进行一次系统豁免，失败则在直至其下个回合结束前无法对阿多尼斯以外的任何角色建立视线。此动作结算完毕后，阿多尼斯获得锁定状况。"
			},
			{
				"name": "守护者",
				"description": "邻接的友方角色可以将阿多尼斯用作硬性掩护。"
			},
			{
				"name": "渴慕追捧",
				"description": "每轮一次，当消耗锁定的攻击命中阿多尼斯或邻接的友方角色时，阿多尼斯可以以反应选择一项：将此次攻击造成的伤害减少 1d3+1（在应用抗性之前计算）；或使受击目标在对抗此次攻击所强制触发的任何豁免时获得 +1 准度。"
			}
		],
		"core_system": {
			"name": "蓝码激励器",
			"description": "SSC 投入了近十年的研发精力试图逆向工程飞天财阀（AZAI）的情绪效应器技术，却收效甚微。他们最接近的替代方案便是“蓝码”——一套融入了源自 DHIYED 记忆印痕的低级分形石化怪套件，能够在短距离内对个体心智诱发剧烈的情绪变动。",
			"active_name": "处处皆[属于你]",
			"activation": "Free",
			"active_effect": "你的机甲不再遵循标准回合顺序行动。取而代之的是，你机甲的所有常规动作（一次移动、两个快速动作或一个完整动作）均变为在任意友方或敌方角色回合结束时触发的反应。这些反应无视常规的“每回合限一次反应”限制，但你的常规反应仍受此限制。你可以在每轮执行的第一个反应中激活协定。在执行任意反应后，你可以立即激活一个或多个自由动作。<br>若你施加或启动了一项持续至“你下个回合结束时”的效果，该效果改为在你所反应的友方或敌方角色的下个回合结束时结算。若你获得了一项持续至“你下个回合结束时”的效果，该效果改为持续至“下一轮结束时”。<br>你可以在任意友方或敌方角色回合结束时以反应终止此效果；否则，该效果将持续至场景结束。",
			"passive_name": "永动[情]引擎",
			"passive_effect": "每轮最多等于你毅力的次数，当任意友方或敌方角色的回合开始时，你可以以反应立即移动 1 格，无视交战与反应。<br>你可以放弃此次移动，改为对感应范围内的一个目标执行锁定或扫描动作，但每次这样做你都会承受 2 点热度。"
		},
		"description": "<p>传统上，SSC（斯密—岛野财团）从未将自身定位为一家媒体机构；事实上，它很少涉足所谓的“大众营销”，更倾向于将广告精准投向足够富足、买得起其产品的组织与上流社会。然而在战斗偶像崇拜的新时代里，随着飞天财阀（AZAI）将触手缓缓伸入全人类的集体意识，SSC 的体验营销团队再也无法坐视不管。</p><p>他们的应对方案是什么？“奢华典范（LUX-Iconic）”产品线上一颗璀璨夺目、华丽非凡的新星。一台令飞天财阀（AZAI）相形见绌的演出骨架。机械化、体系化的极致之美。</p><p>阿多尼斯。</p>"
	},
	{
		"id": "mf_ode_dungeonmaster",
		"name": "Dungeonmaster",
		"zh_name": "地下城主",
		"source": "HORUS",
		"mechtype": [
			"Support",
			"Controller"
		],
		"pdf_page": 66,
		"stats": {
			"size": 3,
			"structure": 4,
			"stress": 4,
			"armor": 3,
			"hp": 6,
			"evasion": 6,
			"edef": 8,
			"heatcap": 5,
			"repcap": 4,
			"sensor_range": 15,
			"tech_attack": 1,
			"save": 10,
			"speed": 2,
			"sp": 8
		},
		"mounts": [
			"Main/Aux"
		],
		"traits": [
			{
				"name": "漂游噩梦",
				"description": "地下城主在移动时可以悬浮。"
			},
			{
				"name": "博闻大师",
				"description": "当地下城主执行扫描快速科技动作时，它可以选择获取所列信息中的 2 项，而非 1 项。"
			},
			{
				"name": "叙事主义者",
				"description": "在任意战斗的第一轮开始前且在任何部署进行前，地下城主可以在地图上非部署区的一格中放置一片溅射 1 区域。该区域内包含核心规则书第 278 页所列的其中一种环境。此区域赋予的任何抗性均不适用于自身造成的伤害或热度。<br>使用此特征时，请与你的 GM 协商以确定合适的内容。"
			},
			{
				"name": "迟缓",
				"description": "地下城主在敏捷豁免上承受 +1 难度。",
				"bonuses": [
					{
						"id": "agility",
						"accuracy": -1
					}
				]
			}
		],
		"core_system": {
			"name": "阿内森-卡尔异常",
			"description": "“——这远不止是维度断裂。它强大到足以将高维膜强行与我们的主观世界相交，其烈度本应将绝大多数物质撕得粉碎；却又精妙到足以让一个毫无防护的人类径直步入力场而毫发无损。前提是，另一侧的东西没把他们干掉。”",
			"active_name": "GRPS 引擎",
			"activation": "Protocol",
			"active_effect": "选择核心规则书第 278 页所列的其中一种环境。在本场景的剩余时间内，除位于「叙事主义者」所创造的溅射 1 区域内的角色外，该环境适用于所有角色。"
		},
		"description": "<p>沙场之上我遇见一台机甲，</p><p>它强逼着我立时屈服降下。</p><p>我执意不肯将武器抛掉，</p><p>它便向着四面八方宣告：</p><p>上即是左，底下尽皆错妄，</p><p>往昔弱者，如今化作刚强；</p><p>后退飞快，前迈却慢如蜗，</p><p>天大地大，我已无处可躲。</p><p>忽而一瞬，它的狂怒停歇，</p><p>独留我一人，仰卧在草野，</p><p>思索着和平，思索着烽烟，</p><p>身处这歪斜世间，直至永远。</p>"
	},
	{
		"id": "mf_ode_mendel",
		"name": "Mendel",
		"zh_name": "孟德尔",
		"source": "HA",
		"mechtype": [
			"Defender",
			"Controller"
		],
		"pdf_page": 69,
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 10,
			"evasion": 6,
			"edef": 8,
			"heatcap": 8,
			"repcap": 5,
			"sensor_range": 10,
			"tech_attack": -1,
			"save": 11,
			"speed": 3,
			"sp": 7
		},
		"mounts": [
			"Flex",
			"Heavy"
		],
		"traits": [
			{
				"name": "嗜辐射装甲板",
				"description": "当孟德尔处于超温危域时，额外获得 +1 装甲。"
			},
			{
				"name": "喂养菌群",
				"description": "孟德尔可以以协定减少自身 4 点 HP，以清除至多 4 点热度。"
			}
		],
		"core_system": {
			"name": "真菌辐射分流器",
			"description": "“很多人都会问：‘你们是在哪颗奇异星球上找到球孢枝孢菌的？长环带上哪个遥远星系藏着它？’对此我的回答是：‘它就在我们自家门前被发现；深埋在人类的故乡，坐标北纬 51°23′21″、东经 30°5′58″。智库耗费了数年光阴才将其培育并驯化为己用，但成果绝对物超所值。’”",
			"active_name": "解除菌群束缚",
			"activation": "Quick",
			"active_effect": "激活后，「菌群宿主」的爆发 1 区域变为困难地形，且敌方角色每轮首次进入该区域或在该区域内开始其回合时，都会受到 3 点 AP 爆炸伤害。<br>在本场景的剩余时间内，每当孟德尔一次清除 4 点或更多热度时，该爆发半径便扩大 1 格，最大扩至爆发 3。",
			"passive_name": "菌群宿主",
			"passive_effect": "孟德尔周身环绕着一片随其移动的爆发 1 软性掩护区域。只有友方角色可以从该掩护中受益。"
		},
		"description": "<p>受 SSC 在异种材料领域大获成功的刺激，哈里逊兵工厂（HA）智库推出了孟德尔。作为军械库科技与基因工程的结晶，孟德尔将一种名为球孢枝孢菌（Cladosporium sphaerospermum）的活体嗜辐射真菌融入了自身的装甲板中，既充当隔热层，又能在装甲真菌被充分“喂饱”时化作额外装甲。为了达成一石二鸟之效，军械库将孟德尔投放到奥德翁星域——一方面在这片监管相对松弛的联盟星域测试其性能，另一方面维系军械库与域内激进势力之间的边界。</p>"
	}
];

const weapons = [
	{
		"id": "mw_ode_hands_of_steel",
		"name": "Hands of Steel",
		"zh_name": "钢铁之手",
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
				"type": "Kinetic",
				"val": "1d6"
			}
		],
		"effect": "每轮一次，当你成功执行冲撞或权宜攻击时，你可以以反应使用此武器发动攻击。<br>• 本次攻击视为具有击退 2。<br>• 目标必须进行一次敏捷豁免，失败则陷入伏卧。若目标已处于伏卧状态，则必须进行豁免，失败则陷入固定，持续至其下个回合结束。",
		"on_hit": "选择以下一项："
	},
	{
		"id": "mw_ode_line_driver_slug_shotgun",
		"name": "Line-Driver Slug Shotgun",
		"zh_name": "线驱独头霰弹枪",
		"mount": "Main",
		"type": "CQB",
		"source": "IPS-N",
		"license": "Calais",
		"license_id": "mf_ode_calais",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_inaccurate"
			},
			{
				"id": "tg_reliable",
				"val": 1
			},
			{
				"id": "tg_ap"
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
				"val": "1d3+2"
			}
		],
		"on_crit": "从你的目标所在格出发，沿你的攻击相同方向划定一条线形 3。该线形内的所有敌人都会受到此武器的稳定伤害。",
		"description": "线驱独头霰弹枪本质上不过是改膛换装线膛枪管的甲板清扫者，更擅长通过精准的高冲击火力瘫痪防护服与机甲级目标并摧毁其机动能力。"
	},
	{
		"id": "mw_ode_hecatoncheires_smg",
		"name": "Hecatoncheires SMG",
		"zh_name": "百臂巨人冲锋枪",
		"mount": "Auxiliary",
		"type": "CQB",
		"source": "IPS-N",
		"license": "Calais",
		"license_id": "mf_ode_calais",
		"license_level": 3,
		"mod_sp_discount": 1,
		"mod_sp_min": 0,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"profiles": [
			{
				"name": "后坐抑制",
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
				"tags": [
					{
						"id": "tg_reliable",
						"val": 1
					}
				]
			},
			{
				"name": "射速优化",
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
						"type": "Explosive",
						"val": "1d3+1"
					}
				],
				"tags": [
					{
						"id": "tg_overkill"
					},
					{
						"id": "tg_knockback",
						"val": 2
					}
				]
			},
			{
				"name": "冷核引流",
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
						"type": "Energy",
						"val": "1d3"
					},
					{
						"type": "Burn",
						"val": "2"
					}
				],
				"tags": [
					{
						"id": "tg_heat_self",
						"val": 2
					}
				]
			}
		],
		"effect": "安装于此武器上的模块 SP 消耗 -1（最低降至 0）。在场景开始时，选择一种武器模式使用。每当你装填武器时（例如稳住阵脚、场景结束等），都可以切换武器模式。",
		"description": "随着扎莱夫斯基兵工厂的“碧玉快帆（Jade Clipper）”与 C&H 的“卡拉拉尼（Kallarani）”等非官方海盗专用机械底盘相继问世，IPS-N 传统的CQB武器显得过于僵化，难以应对海盗威胁的极大多样性。他们给出的应对方案便是百臂巨人冲锋枪——一款配备多种热插拔枪管选项的轻量化次口径武器，赋予驾驶员在近距离交战中的战术灵活性。"
	},
	{
		"id": "mw_ode_sphaerospermum_nexi",
		"name": "Sphaerospermum Nexi",
		"zh_name": "球孢巢房",
		"mount": "Main",
		"type": "Nexus",
		"source": "HA",
		"license": "Mendel",
		"license_id": "mf_ode_mendel",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_heat_self",
				"val": "1/2/3"
			},
			{
				"id": "tg_smart"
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
				"type": "Explosive",
				"val": "1d3+1"
			}
		],
		"on_attack": "你可以选择承受 0、1、2 或 3 点热度。以此方式每承受 1 点热度，球孢巢房便造成 1 点额外能量伤害。当你选择以此方式承受 3 点热度时，此武器获得精准标签。",
		"description": "智库早在研发初期就发现，经过基因工程改造的球孢枝孢菌吸收辐射的能力存在上限——任何超出此上限的辐射都会引发爆炸性细胞死亡。智库向来如此，当即就看出了将其武器化的潜力。"
	},
	{
		"id": "mw_ode_thermite_launcher",
		"name": "Thermite Launcher",
		"zh_name": "铝热剂发射器",
		"mount": "Heavy",
		"type": "Cannon",
		"source": "HA",
		"license": "Mendel",
		"license_id": "mf_ode_mendel",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_loading"
			},
			{
				"id": "tg_heat_self",
				"val": 2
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
				"val": "1d6"
			},
			{
				"type": "Burn",
				"val": "4"
			}
		],
		"on_attack": "使用此武器发动的任何攻击完全结算后，你可以在目标爆发 1 范围内的一格中放置一块大小 1、造成能量伤害的危险地形。该危险地形遵循危险地形的常规规则，并在你的下个回合开始时消散。",
		"description": "铝热剂发射器最初是作为成吉思二型（Genghis Mk. II）的遗留武装而诞生的，后被打包编入孟德尔的牌照之中，以补足其强悍的区域封锁能力。"
	},
	{
		"id": "mw_ode_tide_nexus",
		"name": "Tide Nexus",
		"zh_name": "潮汐巢房",
		"mount": "Superheavy",
		"type": "Nexus",
		"source": "HA",
		"license": "Mendel",
		"license_id": "mf_ode_mendel",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_smart"
			},
			{
				"id": "tg_accurate"
			}
		],
		"range": [
			{
				"type": "Burst",
				"val": 2
			},
			{
				"type": "Cone",
				"val": 5
			}
		],
		"damage": [
			{
				"type": "Explosive",
				"val": "2d6"
			}
		],
		"effect": "此武器的攻击范围可视为爆发 2 或锥形 5，每次使用此武器发动攻击时由你选择。此外，此武器无视因交战带来的远程攻击惩罚。",
		"on_attack": "此武器的影响区域将持续滞留至你的下个回合开始。在该区域内结束其回合的敌方角色会被回流向你机甲的集群所卷入，受到 1d6 能量伤害。",
		"description": "潮汐巢房的运作逻辑与伊斯坎达尔的广域播撒器（Broad Sweep Seeder）颇为相似。尽管其影响区域相较播撒器更为紧凑，但潮汐巢房凭借以球孢巢房彻底饱和整片区域的能力弥补了这一点。当未引爆的巢房被召回时，它们还有机会对愚蠢到仍逗留在杀伤区内的目标造成二次打击。"
	},
	{
		"id": "mw_ode_munchkin_pattern_simulated_weapon",
		"name": "Munchkin-Pattern Simulated Weapon",
		"zh_name": "强卡党式模拟武器",
		"mount": "Main",
		"type": "Cannon",
		"source": "HORUS",
		"license": "Dungeonmaster",
		"license_id": "mf_ode_dungeonmaster",
		"license_level": 2,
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
		"on_crit": "在本次攻击完全结算后，你可以以自由动作对你的目标执行扫描快速科技动作。",
		"description": "“把你的书面手续办齐。只要数值算得够狠，什么都能圆得过去。”"
	}
];

const systems = [
	{
		"id": "ms_ode_rapid_deploy_ceramics",
		"name": "Rapid Deploy Ceramics",
		"zh_name": "速展陶瓷板",
		"source": "IPS-N",
		"license": "Calais",
		"license_id": "mf_ode_calais",
		"license_level": 1,
		"type": "Shield",
		"sp": 1,
		"tags": [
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
				"id": "tg_deployable"
			}
		],
		"effect": "你可以以快速动作消耗此系统的 1 次充能将其预备，使一台陶瓷闪速打印机保持待命直至场景结束。在预备状态下，你获得「赤陶盾」反应。",
		"actions": [
			{
				"name": "赤陶盾",
				"activation": "Reaction",
				"frequency": "1/round",
				"trigger": "你成为源自你视线范围内的远程攻击目标，但攻击掷骰尚未掷出。",
				"detail": "在本次攻击结算期间，你视为处于硬性掩护中。若你被触发本反应的攻击命中，或因此受到稳定伤害，你可以在最靠近攻击者的邻接空格中部署一块陶瓷掩护。这是你部署陶瓷掩护的独特方式。你可以消耗此系统的 1 次充能以维持速展陶瓷板的充能待命状态，否则它将失去待命状态。<br>- **可展开/无人机 · 陶瓷掩护（Ceramic Cover）**（大小 1 · 可展开 · HP 3 · 回避 5）<br>由「赤陶盾」反应部署的大小 1 掩护。"
			}
		],
		"description": "闪速打印而成的陶瓷板通常不足以承受持续的重型动能轰击，但在逼近设防严密的敌方据点时，仍能提供行之有效的烧蚀缓冲来源。"
	},
	{
		"id": "ms_ode_lachryma_nanite_canisters",
		"name": "Lachryma Nanite Canisters",
		"zh_name": "催泪纳米微粒罐",
		"source": "IPS-N",
		"license": "Calais",
		"license_id": "mf_ode_calais",
		"license_level": 2,
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "向射程 5 内的一格发射一枚催泪纳米微粒罐。该格周围爆发 1 范围内的区域会被腐蚀性气体笼罩。在角色的回合期间，处于该区域内的角色会陷入受损状态，直至离开其影响区域，或直至气体在你的下个回合结束时消散。<br>除上述效果外，带有生物标签的单位每轮首次在该系统的影响区域内开始其回合或进入该区域时，都会受到 2 点 AP 能量伤害。",
		"description": "威力足以伤及机械底盘的化学武器，通常对下马步兵具有瞬间致死性；而在混合制剂中引入灰潮“调节剂”，则能实现一定程度的目标优先级区分。"
	},
	{
		"id": "ms_ode_hellbreacher_bunker",
		"name": "Hellbreacher Bunker",
		"zh_name": "破狱堡垒",
		"source": "IPS-N",
		"license": "Calais",
		"license_id": "mf_ode_calais",
		"license_level": 3,
		"type": "Deployable",
		"sp": 2,
		"tags": [
			{
				"id": "tg_limited",
				"val": 3
			},
			{
				"id": "tg_deployable"
			}
		],
		"effect": "消耗 1 次充能，并在感应范围内选择一片未被任何角色占据的 2×2 格区域。在你的回合结束时，一座破狱堡垒坠落着陆，摧毁完全位于其部署区域内的所有可破坏地形或掩护，并清除区域内所有地雷、标记格以及困难或危险地形。",
		"deployables": [
			{
				"name": "破狱空降舱堡垒",
				"type": "Deployable",
				"activation": "Full",
				"size": 2,
				"hp": 20,
				"evasion": 5,
				"detail": "所有完全处于该堡垒 2×2 格区域内的角色，在对抗源自堡垒外部的攻击时均获得硬性掩护。此堡垒具有实体顶盖，可阻挡堡垒外部人员以堡垒内部格为目标的攻击（例如抛射攻击）。大小小于或等于其自身的角色可以自由进出或穿过该堡垒。"
			}
		],
		"description": "镜烟佣兵公司（MSMC）与 IPS-N 的联合经济学分析显示，在向设防营地或火力平台推进时，驾驶员伤亡率最高。为改善这类代价高昂的交战，IPS-N 开发了破狱轨道部署平台。它沿袭了与基德“海盗旗（Jolly Roger）”相近的运作逻辑，发射经模块的空降舱，在着陆后展开为一座紧凑而密封的堡垒。作为附带效果，破狱堡垒着陆时的猛烈冲击足以扫清沿途的一切障碍地形、地雷或环境危害。"
	},
	{
		"id": "ms_ode_heartspike_v2",
		"name": "Heartspike v2",
		"zh_name": "心刺 v2",
		"source": "SSC",
		"license": "Adonis",
		"license_id": "mf_ode_adonis",
		"license_level": 1,
		"type": "Tech",
		"sp": 3,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "获得以下入侵选项：",
		"actions": [
			{
				"name": "琴鸟代码",
				"activation": "Invade",
				"detail": "直至目标的下个回合结束前，目标每次攻击你以外的角色时，都会先承受 3 点热度。"
			},
			{
				"name": "迷魅幻光",
				"activation": "Invade",
				"detail": "直至目标的下个回合结束前，目标在攻击你以外的角色时承受 +2 难度，除非它消耗锁定。"
			}
		],
		"description": "“我需要她。我必须为她欢呼喝彩。她知道的——她肯定知道吧？没有她我宁可去死。她就是一切——明眼人都能看出来。要是有人看不出来，他们根本不配真实存在。”"
	},
	{
		"id": "ms_ode_beauty_of_form",
		"name": "Beauty of Form",
		"zh_name": "形体之美",
		"source": "SSC",
		"license": "Adonis",
		"license_id": "mf_ode_adonis",
		"license_level": 1,
		"type": "System",
		"sp": 1,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "你获得「万众瞩目」反应。",
		"actions": [
			{
				"name": "万众瞩目",
				"activation": "Reaction",
				"frequency": "1/round",
				"trigger": "感应范围内的一名友方角色在你尚未处于锁定状态时获得锁定状况。",
				"detail": "改为由你获得该锁定状况。"
			}
		],
		"description": "订购一台阿多尼斯时并不提供配色方案选项；相反，机甲的感色反应外壳表层会微妙地变幻色调与质感，使其在任何环境中都具备极高的视觉（与电子）辨识度。"
	},
	{
		"id": "ms_ode_fracton_barrier",
		"name": "Fracton Barrier",
		"zh_name": "分形子屏障",
		"source": "SSC",
		"license": "Adonis",
		"license_id": "mf_ode_adonis",
		"license_level": 2,
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_shield"
			}
		],
		"effect": "当你机甲爆发 2 范围内的一名角色执行受身时，你可以选择替其承受它在计算抗性后原本会受到的伤害。随后，你可以对该伤害应用你自身的抗性。<br>当你执行受身时，你爆发 2 范围内的友方角色视为处于软性掩护中，持续至你的下个回合开始。",
		"description": "SSC 先进的分形子声波发生系统利用量子纠缠在远处诱发谐振，无需摆弄那些脏乱且不稳定的声子等离子体，便能输出强力声波。"
	},
	{
		"id": "ms_ode_saraswati_class_nhp",
		"name": "Saraswati-Class NHP",
		"zh_name": "萨拉斯瓦蒂级 NHP",
		"source": "SSC",
		"license": "Adonis",
		"license_id": "mf_ode_adonis",
		"license_level": 3,
		"type": "AI",
		"sp": 3,
		"tags": [
			{
				"id": "tg_ai"
			},
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_heat_self",
				"val": 2
			}
		],
		"effect": "获得 AI 属性以及「神圣歌姬」完整科技动作。",
		"actions": [
			{
				"name": "神圣歌姬",
				"activation": "Full Tech",
				"detail": "直至你的下个回合结束前，你机甲爆发 3 范围内的所有友方角色无法获得锁定，且任何进入该半径内的友方角色都会清除其身上的锁定。每当你或该爆发范围内的任意角色即将获得或施加锁定时，你获得 2 点护盾，且此护盾可与来自此能力的其他护盾叠加。",
				"tags": [
					{
						"id": "tg_heat_self",
						"val": 2
					}
				]
			}
		],
		"description": "作为特拉洛克级 NHP 的半民用化分支，解除武装的萨拉斯瓦蒂级 NHP 遍布整个星群域（Constellar），担任策划师、数据档案员，以及最重要的——意见领袖与营销专家。她们对多层次心理与文化模因的精深把握，结合星群域中关于市场细分、目标受众与社会思潮变迁的海量数据，使其成为终极巡演经纪人。至少广告文案上是这么写的。"
	},
	{
		"id": "ms_ode_hypnospangle_weave",
		"name": "Hypnospangle Weave",
		"zh_name": "催眠亮片织层",
		"source": "SSC",
		"license": "Adonis",
		"license_id": "mf_ode_adonis",
		"license_level": 3,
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
		"effect": "在本协定激活期间，在你的任意回合结束时，若你自上个回合结束以来尚未被任何攻击命中，则感应范围内距离你最近的敌人必须通过一次系统豁免，否则受到等同于 1d6 + 你的毅力的能量伤害。",
		"description": "DHIYED 宝库特有的一些类植物生命体展现出令人惊异的视觉与嗅觉特征；经过轻度基因编辑后，由此制成的外壳涂层材料不仅具有趋光性、在嗅觉上对绝大多数基准人类极具吸引力，而且在通过一系列常见图像处理算法观测时，还会自然生成低级石化怪分形。"
	},
	{
		"id": "ms_ode_fungal_overgrowth",
		"name": "Fungal Overgrowth",
		"zh_name": "真菌疯长",
		"source": "HA",
		"license": "Mendel",
		"license_id": "mf_ode_mendel",
		"license_level": 1,
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_limited",
				"val": 3
			}
		],
		"effect": "选择射程 8 内的 1 个可展开物、或大小 1 的残骸或地形块，并对其发动一次远程攻击掷骰。命中时，你的目标获得地雷标签，但拆除该地雷需要通过一次工程检定，而非系统检定。当这枚模块地雷被触发时，爆发 1 范围内的敌人必须进行一次工程豁免，失败则受到 2d6 AP 能量伤害，成功则伤害减半；同时，本系统所选定的该可展开物或地形块将被摧毁。",
		"description": "基于球孢枝孢菌的爆炸特征，智库构想了一种方案：将其他真菌物种“弃机”孢子的能力嫁接到球孢枝孢菌身上，使其可用作临时地雷。他们的实验产出了可行的系统，唯一的限制在于它需要一块明确的附着载体才能生长。"
	},
	{
		"id": "ms_ode_directed_mycelial_barriers",
		"name": "Directed Mycelial Barriers",
		"zh_name": "定向菌丝屏障",
		"source": "HA",
		"license": "Mendel",
		"license_id": "mf_ode_mendel",
		"license_level": 2,
		"type": "Deployable",
		"sp": 3,
		"tags": [
			{
				"id": "tg_heat_self",
				"val": "2/4/6"
			},
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_deployable"
			}
		],
		"effect": "你可以以快速动作承受 2、4 或 6 点热度，并在邻接你或邻接现有菌丝掩护的空格中部署 3 块大小 1 的菌丝掩护。在本次动作期间部署的各段菌丝掩护彼此间亦满足本系统的邻接条件。依据你选择承受的热度消耗，菌丝掩护获得更高的 HP。<br>菌丝掩护视为硬性掩护，其 HP 等于激活本系统时所承受的自身热度乘以 5。",
		"deployables": [
			{
				"name": "菌丝掩护",
				"type": "Deployable",
				"size": 1,
				"hp": 10,
				"evasion": 5,
				"detail": "视为硬性掩护。"
			}
		],
		"description": "尽管球孢巢房已成功研发，军械库却始终无法彻底控制这种改性真菌的生长，导致其生物散热槽既不稳定又不可靠。直到一名代号“阿米娜塔（Aminata）”的神秘真菌学家与其 NHP 副驾驶加入军械库研发部门，他们才得以令人满意地驯服并约束球孢枝孢菌的生长。"
	},
	{
		"id": "ms_ode_fungal_infestation_primers",
		"name": "Fungal Infestation Primers",
		"zh_name": "真菌侵染引剂",
		"source": "HA",
		"license": "Mendel",
		"license_id": "mf_ode_mendel",
		"license_level": 3,
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "对射程 10 内的一个目标发动一次远程攻击。命中时，其底盘将被贪婪的嗜辐射真菌侵染，并陷入受损状态，直至该目标以完整动作通过一次工程豁免。此受损状态无法通过除此豁免外的任何手段清除。在该侵染被清除前，你的目标在每次其回合结束时受到 1d6 AP 爆炸伤害。",
		"description": "在阿米娜塔加入之前培育出的初版改性球孢枝孢菌株曾作为潜在生化武器封存，如今也仅向资质极高的驾驶员开放配发。误用这些真菌引剂曾经、也确实导致过整台整台的机械底盘沦陷在漆黑的菌潮之下。"
	},
	{
		"id": "ms_ode_fudge_reality_exe",
		"name": "FUDGE_Reality.exe",
		"zh_name": "暗箱_现实.exe",
		"source": "HORUS",
		"license": "Dungeonmaster",
		"license_id": "mf_ode_dungeonmaster",
		"license_level": 1,
		"type": "Tech",
		"sp": 1,
		"effect": "选择你自己或感应范围内的一名友方角色。你的目标的下一次攻击将受益于以下由你选择的一项效果：<br>• 掩护带来的惩罚发生反转：相对于目标自身而言，攻击处于软性掩护中的目标时改为获得 +1 准度（而非 +1 难度），攻击处于硬性掩护中的目标时改为获得 +2 准度（而非 +2 难度）。<br>• 你的目标每次在准度骰或难度骰上掷出 1 或 2 时，都可以清除 1 点热度，每回合最多清除 4 点热度。",
		"description": "ʍou noʎ ǝʌɐs ʇ,uɐɔ ǝɔᴉp ǝɥʇ\n（此刻骰子也救不了你）"
	},
	{
		"id": "ms_ode_serene_eminence",
		"name": "Serene Eminence",
		"zh_name": "静谧高阁",
		"source": "HORUS",
		"license": "Dungeonmaster",
		"license_id": "mf_ode_dungeonmaster",
		"license_level": 1,
		"type": "System",
		"sp": 3,
		"tags": [
			{
				"id": "tg_heat_self",
				"val": 2
			}
		],
		"effect": "激活此协定时，选择你机甲上的一个挂载点，或感应范围内一名友方机甲上的一个挂载点。该挂载点上所有尚不具备抛射标签的武器均获得抛射标签。<br>你还可以选择你机甲射程 2 范围内的至多 2 名角色（包括你自己）。他们在自己的回合中视为处于悬浮状态，此效果持续至其下个回合结束。",
		"description": "“将军，咱们真确定这玩意儿算地面武装吗？我是说，它确实长着腿没错，可它上面那几层都快有五百英尺高了。”"
	},
	{
		"id": "ms_ode_dimensional_squash",
		"name": "Dimensional Squash",
		"zh_name": "维度挤压",
		"source": "HORUS",
		"license": "Dungeonmaster",
		"license_id": "mf_ode_dungeonmaster",
		"license_level": 2,
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_heat_self",
				"val": 1
			},
			{
				"id": "tg_unique"
			}
		],
		"effect": "选择当前地图的两条相对边缘，并在两者之间沿所用战棋网格的平行方向划定一条轴线。当你沿平行于该轴线的方向移动时，你的速度翻倍；向其他方向移动时，你的速度减半。每次激活此协定时，你都可以划定一条新的轴线以取代旧轴线。<br>激活此协定时，你可以改为选择你机甲射程 2 范围内的一名角色，使其在下个回合中受益于此效果。",
		"description": "跑 得 更 快\ng o f a s t e r"
	},
	{
		"id": "ms_ode_dimensional_torus",
		"name": "Dimensional Torus",
		"zh_name": "维度环面",
		"source": "HORUS",
		"license": "Dungeonmaster",
		"license_id": "mf_ode_dungeonmaster",
		"license_level": 3,
		"type": "Tech",
		"sp": 2,
		"effect": "选择感应范围内的一名友方角色。其下一次远程或近战攻击可以将战斗地图的边缘视为闭合且连续的——若该攻击越出地图边缘，则会从地图对侧边缘的对应平行点继续沿相同方向延伸计算。<br>以此方式发动的攻击承受 +1 难度。",
		"description": "【空间环面·循环瞄准】\nTARGETING\nGTARGETIN\nNGTARGETI\nINGTARGET\nTINGTARGE\nETINGTARG\nGETINGTAR\nRGETINGTA\nARGETINGT"
	},
	{
		"id": "ms_ode_worldgen",
		"name": "Worldgen",
		"zh_name": "世界生成",
		"source": "HORUS",
		"license": "Dungeonmaster",
		"license_id": "mf_ode_dungeonmaster",
		"license_level": 3,
		"type": "Tech",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "获得以下入侵选项：",
		"actions": [
			{
				"name": "强制按轨",
				"activation": "Invade",
				"detail": "直至目标的下个回合结束前，目标将所有地形均视为困难地形，即便处于飞行状态亦然。"
			},
			{
				"name": "漏斗试炼",
				"activation": "Invade",
				"detail": "目标超出其标准移动之外的所有移动，均视为穿过危险地形与困难地形，即便处于飞行状态亦然。"
			}
		],
		"description": "“第 4 营他妈的跑哪儿去了？什么？不——可——那他们到底怎么跑到那儿去的？听着——我——我他妈哪儿知道啊！我连我自己在哪儿都不知道！”"
	}
];

const mods = [
	{
		"id": "mm_ode_can_opener_concussive_rounds",
		"name": "\"Can Opener\" Concussive Rounds",
		"zh_name": "“开罐器”震荡弹",
		"source": "IPS-N",
		"license": "Calais",
		"license_id": "mf_ode_calais",
		"license_level": 2,
		"sp": 1,
		"tags": [
			{
				"id": "tg_mod"
			},
			{
				"id": "tg_unique"
			}
		],
		"effect": "使用装备此模块的武器时，你可以在掷攻击掷骰前声明使用开罐器弹药。如此声明时，你的攻击在命中时伤害 -3（最低降至 1），但获得 AP 标签，并获得下方会心一击效果。<br>若目标在受到开罐器弹药攻击时原本会被摧毁，则改为陷入关机状态，且其驾驶员（若适用）陷入昏迷状态直至场景结束。若你的目标是小队或生物单位，使用开罐器弹药将其 HP 降至 0 时，同样会使其陷入昏迷状态直至场景结束。",
		"allowed_types": [
			"Rifle",
			"CQB",
			"Cannon"
		],
		"description": "准确来说，开罐器是一种豆袋弹，只不过其尺寸远超常规低致命弹药的范畴。开罐器弹头会在发射后重构形态，化为能将最大冲击力均匀分布至目标最大表面积上的冲击弹体。"
	},
	{
		"id": "mm_ode_beauty_of_function",
		"name": "Beauty of Function",
		"zh_name": "机能之美",
		"source": "SSC",
		"license": "Adonis",
		"license_id": "mf_ode_adonis",
		"license_level": 2,
		"sp": 2,
		"tags": [
			{
				"id": "tg_mod"
			}
		],
		"effect": "选择一件武器：当你使用此武器发动攻击并消耗锁定时，你可以选择额外获得 +1 准度。若你如此做，你的机甲获得锁定状况。",
		"description": "“装弹系统的伺服机构已经过精密校准，能够与你的音响系统同频共振。我们也平衡了枪管结构，确保每次开火都能传递出恰到好处的低音谐波。如果这都不算美，那我真不知道什么才算美了。”"
	}
];

module.exports = { frames, weapons, systems, mods };

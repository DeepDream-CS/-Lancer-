"use strict";

// 《伊瑞迪亚实地指南 1.7.1》四大巨头 8 台机甲骨架（4 套全新 I–III 级牌照 + 4 台原牌照变体骨架）

const frames = [
	{
		"id": "ir_mf_silver",
		"slug": "silver",
		"name": "Silver",
		"zh_name": "白银",
		"source": "IPS-N",
		"origin_faction_id": "BIG4",
		"origin_faction": "IPS-N 伊瑞迪亚联动",
		"license_note": "IPS-N · 独立 I–III 级牌照骨架",
		"mechtype": [
			"Defender",
			"Controller"
		],
		"pdf_page": 71,
		"image": "assets/img/showcase/iridia/silver.png",
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 12,
			"evasion": 8,
			"edef": 6,
			"heatcap": 6,
			"repcap": 4,
			"sensor_range": 10,
			"tech_attack": -1,
			"save": 11,
			"speed": 4,
			"sp": 7
		},
		"mounts": [
			"Main",
			"Main",
			"Flex"
		],
		"traits": [
			{
				"name": "军团空间静电",
				"en": "Legionspace Static",
				"description": "<p>1次/轮，作为反应，你可以尝试驱散一次以你或一名相邻友方角色为目标的科技攻击。掷 1d6：掷出 5+ 时，该攻击未命中。此效果不与隐形叠加。</p><ul><li><b>附带动作 · 军团空间静电（Legionspace Static）</b> <i>（反应，1/轮）</i>：<b>触发</b>：一次来袭的科技攻击以你或一名相邻友方角色为目标；掷 1d6：掷出 5+ 时，该攻击未命中。此效果不与隐形叠加。</li></ul>"
			},
			{
				"name": "现实侧锋",
				"en": "Edgewise to Reality",
				"description": "<p>在自己的回合中，白银无视困难地形，并且可以穿过任何障碍物（包括敌方角色），但不得在被占据的格子中结束移动。</p>"
			},
			{
				"name": "薄弱计算核心",
				"en": "Weak Computer",
				"description": "<p>白银在进行系统检定和系统豁免时承受 +1 难度。</p>"
			}
		],
		"core_system": {
			"name": "亵渎聚合体",
			"en": "Profane Amalgam",
			"active_name": "维度交汇",
			"active_en": "Dimensional Convergence",
			"activation": "Protocol",
			"efficient": false,
			"active_effect": "<p>直至场景结束，白银的“扭曲天意”扩大至影响爆发 3 范围内的敌方角色。该区域内的格子对敌方角色视作困难地形。</p>",
			"description": "白银体内集成了来自许多不同伊瑞迪亚骨架的部件，其拼装方式无论是称职还是不称职的工程师都会认为绝无可能运转。然而……从技术上讲，它竟然是稳定的。\n\n这台骨架尚未被内部各系统相互作用催生的超因果力量撕成碎片，本身就是个奇迹，但它距离引发某种现实内爆也只差临门一脚。\n\n只需轻轻一推。\n\n随后便是一场史无前例的风暴。",
			"passive_name": "扭曲天意",
			"passive_en": "Corrupted Providence",
			"passive_effect": "<p>与白银相邻的敌方角色对白银以外的任何角色造成的伤害减半。</p>"
		},
		"description": "IPS-N 与伊瑞迪亚魔工坊达成协议时，其中包含一条条款，规定 IPS-N 不得在未经许可的情况下触碰魔工坊的技术。当然，这完全是一派胡言——而“白银”就是明证。\n\n一旦 IPS-N 发现伊瑞迪亚的工程师们对赫斯提亚留下的东西几乎一无所知，便决定亲自下手。他们从被摧毁或“失踪”的魔工坊骨架上窃取部件，慢慢攒起了一批秘密库存。随后，测试便开始了。\n\n遗憾的是，当所有部件都不太遵循物理规律时，测试工作会变得格外艰难，绝大多数试验都以灾难性的失败告终。谣言开始流传，称这台骨架受到了诅咒，或者说他们触怒了创造这项技术的女神。然而，对留在项目中的工程师而言，这反而成了一枚骄傲的勋章。他们正在造出一台违逆神明的机器，一座钢铁与人类智慧的丰碑。诚然，绝大多数原型机最终都内爆消失于现实之外，但团队士气依然高涨。\n\n不过归根结底，项目之所以能取得成功，多半靠的还是运气。某次特定的组件搭配恰好只发生了轻微内爆，使机身停留在一种奇特而平衡的物理与超物理叠加态中。没人确切知道这究竟是为何、又是如何发生的，但事到如今，他们已经准备说一句“凑合能用”然后收工了。这或许有些得不偿失，但巨企向来不会因此停下脚步。\n\n迄今为止，“白银”仅进行了极为有限的配发，主要交付给那些似乎天生擅长在离奇境遇中大体全身而退的特工。IPS-N 希望他们中能有人无意间摸索出稳定这台骨架种种诡异现象的方法，不过公司对此其实也没抱太大指望。\n\n许多白银驾驶员渐渐对骨架周围频频发生的怪事生出了几分喜爱，哪怕是偶尔爆发的超因果风暴也不例外。尽管风暴发作时颇为添乱——尤其是在机库里发生的时候——但它们并不算太危险，而且还总爱在四周凭空落下各种随机物品。\n\n这些残片杂物究竟从何而来是个耐人寻味的问题：其中一部分能辨认出源自人类殖民地，而另一些东西却似乎完全没有已知的出处。无论如何，许多白银驾驶员都乐于把最有趣的小玩意儿收藏起来，哪怕他们根本不知道那些东西究竟是什么。",
		"license_gear": [
			{
				"id": "moff_retrieval_claws",
				"name": "Retrieval Claws",
				"zh_name": "回收利爪",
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
						"val": "1d6"
					}
				],
				"on_hit": "你可以将目标向你拉近 1 格。",
				"on_crit": "本次攻击获得穿甲。",
				"description": "测试表明，这些充能气动抓爪能够可靠地抓取距离高达其最大伸展长度 150% 的目标。建议使用者不要对此细想。",
				"rank": 1
			},
			{
				"id": "moff_electrostatic_grasp",
				"name": "Electrostatic Grasp",
				"zh_name": "静电擒锁",
				"kind": "system",
				"type": "System",
				"sp": 1,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>被你擒拿的角色无法受益于、也无法执行快速科技或完整科技动作。</p>",
				"description": "特定频率的电流可将目标隔绝，使其无法收发军团空间信号，但这要求与其保持贴身距离。",
				"rank": 1
			},
			{
				"id": "moff_scouring_halo",
				"name": "Scouring Halo",
				"zh_name": "涤荡光环",
				"kind": "weapon",
				"mount": "Main",
				"type": "CQB",
				"range": [
					{
						"type": "Burst",
						"val": 1
					}
				],
				"damage": [
					{
						"type": "Energy",
						"val": "1d3+3"
					}
				],
				"tags": [
					{
						"id": "tg_smart"
					}
				],
				"effect": "<p>本武器无视交战带来的远程惩罚，且不会攻击落入其影响范围内的友方角色。</p>",
				"description": "作为一种攻守兼备的网格配置，“光环”能让你清扫周遭的敌人，同时依然维持与盟友的近距离协同。",
				"rank": 2
			},
			{
				"id": "moff_guardian_containment_field",
				"name": "“Guardian” Containment Field",
				"zh_name": "“守护者”收容力场",
				"kind": "system",
				"type": "Shield",
				"sp": 2,
				"tags": [
					{
						"id": "tg_unique"
					},
					{
						"id": "tg_limited",
						"val": 1
					},
					{
						"id": "tg_shield"
					}
				],
				"actions": [
					{
						"name": "主动动作",
						"activation": "Quick",
						"detail": "<p>消耗 1 次充能，选择射程 5 内的一名敌方角色，其必须进行一次工程豁免。豁免失败时，选择其一件武器或一项系统。所选武器或系统失效，直至该角色在自己回合结束时通过一次系统豁免，或直至场景结束。</p>"
					}
				],
				"description": "收容力场原本主要用于协助回收危险品，但经过改装后也能暂时瘫痪敌方组件。遗憾的是，展开该力场需要逼近目标，因而颇具风险。",
				"rank": 2
			},
			{
				"id": "moff_abtr_emergency_bulkhead",
				"name": "Ab-T/R Emergency Bulkhead",
				"zh_name": "Ab-T/R 应急隔舱",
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
						"id": "tg_overshield"
					}
				],
				"effect": "<p>你可以在结构伤害表上掷骰后摧毁此系统，即使你并未掷出以系统为目标的系统损毁结果。若此系统被摧毁，可在休整期间免费修复。</p><p>当此系统被摧毁时（包括因系统损毁而被摧毁），你以及你周围爆发 2 内的每名友方角色在结算结构掷骰后立即获得等同于你的毅力+2 的护盾。</p>",
				"description": "烧蚀-创伤/反应式“应急隔舱”专为在最紧要关头替整支小队争取喘息之机而设计。遗憾的是，其充能序列颇为漫长，因此只能提供有限的支援。",
				"rank": 3
			},
			{
				"id": "moff_reality_storm",
				"name": "Reality Storm",
				"zh_name": "现实风暴",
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
						"name": "主动动作",
						"activation": "Quick",
						"detail": "<p>此系统在你周围制造一场持续至你下回合开始时的爆发 3 超因果能量风暴。针对风暴内任意角色的科技攻击承受 +1 难度，且除你以外任何在风暴内结束回合的角色必须通过一次工程豁免，否则被瞬间移动至多 3 格。此移动无视对非自愿移动的免疫，且不得以任何其他方式阻止。</p><p>一旦激活，使用者必须先执行稳住阵脚，才能再次使用此系统。</p>"
					}
				],
				"description": "其官方编号为“超静力色散调节器”，精明的使用者能够绕过限制器，让电荷积蓄至危险水平，再由驾驶员以集中爆发的形式释放出去。借此具现的超因果风暴所幸持续短暂，却照样足以酿成大乱。\n\n对于未经授权使用 PSDR 期间任何物体或个体的永久出现或消失，IPS-N 概不承担任何责任。",
				"rank": 3
			}
		]
	},
	{
		"id": "ir_mf_endeavour",
		"slug": "endeavour",
		"name": "Endeavour",
		"zh_name": "奋进",
		"source": "IPS-N",
		"origin_faction_id": "BIG4",
		"origin_faction": "IPS-N 伊瑞迪亚联动",
		"base_frame_id": "mf_lancaster",
		"base_frame_zh": "兰开斯特",
		"base_frame_en": "Lancaster",
		"license_note": "隶属 兰开斯特（Lancaster）牌照 II · 变体骨架",
		"mechtype": [
			"Support"
		],
		"pdf_page": 74,
		"image": "assets/img/showcase/iridia/endeavour.png",
		"stats": {
			"size": 3,
			"structure": 4,
			"stress": 4,
			"armor": 2,
			"hp": 8,
			"evasion": 6,
			"edef": 8,
			"heatcap": 7,
			"repcap": 7,
			"sensor_range": 10,
			"tech_attack": 1,
			"save": 10,
			"speed": 6,
			"sp": 8
		},
		"mounts": [
			"Main/Aux"
		],
		"traits": [
			{
				"name": "绝热防护",
				"en": "Insulated",
				"description": "<p>奋进免疫燃烧。</p>"
			},
			{
				"name": "星际机动推进器",
				"en": "Astral Maneuvering Thrusters",
				"description": "<p>奋进可以选择将其任意及全部移动视作飞行。在零重力环境中，奋进可以悬浮。</p>"
			},
			{
				"name": "空中运输",
				"en": "Aerial Transport",
				"description": "<p>奋进在搬运、擒拿或以其他方式运送友方角色或物体时依然能够飞行，即使其大小大于 1/2。</p><p>若奋进位于地面上方超过 3 格处，以任何方式被其运送的友方角色不得对任何未处于飞行状态的角色发动远程攻击。</p>"
			}
		],
		"core_system": {
			"name": "虚空系缆",
			"en": "Void Tethers",
			"active_name": "紧急撤离",
			"active_en": "Emergency Extraction",
			"activation": "Quick",
			"efficient": true,
			"active_effect": "<p>奋进飞行等同于其速度的距离。在此次移动过程中，奋进（无视高度）移动至与其相邻的一名友方角色，会被放置到奋进结束本次移动时所占据的某一格的相邻格中。该盟友的此次移动视作非自愿移动；若其在移动结束时处于空中，则会坠落且不受到伤害。</p>",
			"description": "尽管奋进的货运缆索通常需要一名或多名舱外宇航员牢靠系紧，但技艺娴熟的驾驶员有时也能顺手捞起一个愿意配合片刻的目标。\n\n这一机动对奋进而言未必总是最安全的，但敢于使出这招的驾驶员，通常压根不在乎周围有什么障碍物。"
		},
		"description": "“奋进”最初是核心星域之外那些足智多谋——且孤立无援——的星舰临时拼凑而成的打捞与救援底盘。兰开斯特一向是坚固可靠的骨架平台，于是船员们拆除了它的维修模块，在缺乏专用回收艇的情况下为其加装了具备宇宙航行能力的推进器。身处茫茫荒宇，手头有什么就只能凑合用什么。\n\n这台拼装产物本从未打算用于战斗，但正如 IPS-N 历史上的许多装备一样，它屡屡被投入到设计初衷之外的用途中……更何况，它本身的存在原本就不在计划之内。所幸，其可靠性与全战域适应能力证明，它完全足以胜任太空与地面行动的支援任务。\n\nIPS-N 最终听闻了这些成功的改装案例，开始量产专用的“奋进”骨架，令其开箱即可直接投入使用，无需再行改装。以重装甲隔热瓦进一步强化的兰开斯特隔热层，将大气层再入事故率压低至近乎为零；而专用虚空系缆的集成则大幅降低了货物遗失率。总而言之，这在效率上是一场大胜，在生存性上亦然。\n\n如今，在众多太空工程的民用岗位上都能见到“奋进”的身影，在任何突发紧急情况中充当快速响应单位。它在战场上也占有一席之地——尽管相对少见——与它的兰开斯特和基德兄弟机型一同扮演体面的支援角色。而在那些航行于边疆的孤独星舰心中，它永远保有一席之地。"
	},
	{
		"id": "ir_mf_luna",
		"slug": "luna",
		"name": "Luna",
		"zh_name": "露娜",
		"source": "SSC",
		"origin_faction_id": "BIG4",
		"origin_faction": "SSC 伊瑞迪亚联动",
		"license_note": "SSC · 独立 I–III 级牌照骨架",
		"mechtype": [
			"Striker"
		],
		"pdf_page": 76,
		"image": "assets/img/showcase/iridia/luna.png",
		"stats": {
			"size": 0.5,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 6,
			"evasion": 10,
			"edef": 10,
			"heatcap": 5,
			"repcap": 3,
			"sensor_range": 10,
			"tech_attack": 1,
			"save": 10,
			"speed": 4,
			"sp": 6
		},
		"mounts": [
			"Flex",
			"Main/Aux"
		],
		"traits": [
			{
				"name": "军团空间暗影",
				"en": "Legionspace Shadow",
				"description": "<p><b>1/轮</b>：1次/轮，当你对一名敌方角色发动近战攻击时，你的下一次科技攻击（无论目标是谁）在命中时除原有效果外，还可额外造成 1d6 穿甲能量伤害。</p>"
			},
			{
				"name": "幻蜉生物迷彩",
				"en": "Ephemeric Bio-Cam",
				"description": "<p>距离露娜最近的敌方角色对露娜进行的攻击掷骰将露娜视作隐形。若有多个敌方角色并列最近，则此效果对他们全部生效。</p>"
			},
			{
				"name": "脆弱机身",
				"en": "Fragile",
				"description": "<p>露娜在进行机体检定和机体豁免时承受 +1 难度。</p>"
			}
		],
		"core_system": {
			"name": "步隙双韵",
			"en": "Stepspace Couplet",
			"active_name": "战舞者",
			"active_en": "Battle Dancer",
			"activation": "Reaction",
			"efficient": true,
			"active_effect": "<p>在该攻击结算之前，瞬间移动至触发该反应的角色相邻的一处空闲格。</p>",
			"description": "当露娜与对手短兵相接时，你几乎会以为二者融为一体——这台机甲围绕着选定的舞伴翩跹旋转、纵跃腾挪。\n\n然而露娜生性善变，又酷爱成为全场焦点。任何将目光从它身上移开、任由注意力游移之人，都可能猝不及防地被卷入混战。因为露娜正游走于感官的边缘，哪怕一瞬间的分神，也可能让你付出惨痛代价。",
			"trigger": "位于感应范围与视线内的一名敌方角色发动了一次未包含你在内的攻击",
			"note": "尽管自由动作通常只能在你的回合中执行，但本能力仍可触发“通用兼容”。"
		},
		"description": "“露娜”面向那些希望保镖瞬息即至、却又不显山露水的客户群体。它隐没于视线之外，几乎游离于现实边缘，却时刻准备跃然而出——准备最终登上舞台中央。这是一台献给不愿看见机甲晃来晃去、却仍渴望机甲庇护之人的机型。\n\n它在军团空间中也留有一道诡异——且令人不安——的倒影：一抹在技术领域间闪烁穿梭、伺机打击敌人的数字暗影。尚不清楚这些暗影究竟具备多少自我意识或智能，但没有任何两台露娜的暗影完全相同。\n\n从官方口径来看，这台骨架属于 LUX-典藏产品线对蚬蝶与黄缘蛱蝶的融合改型，旨在服务尊贵客户而非常规军规安保。然而暗地里早有传言，称露娜的投产不过是测试将某种特定生物组件整合进机甲的试水之作——一种或许并不严格遵循常规现实法则、因而处理起来相当……不稳定的生物技术。\n\n尽管 SSC 矢口否认自己在伊瑞迪亚开展过任何活动，联盟当局却注意到，首次亮相于露娜原型机上的新型生物迷彩，与名为“幻蜉”的伊瑞迪亚原生生物有着惊人的相似之处。公司对此予以否认，坚称那是自主专有技术。\n\n显而易见，SSC 在撒谎。不过他们并不需要任何人相信，只需要保留说得过去的推诿余地，以及没人闲到深究到底罢了。而一旦露娜的试产获得成功，便可能开启更多后续型号的大门——取材自一颗超因果异化动物群至今完全尚未开发的星球。",
		"license_gear": [
			{
				"id": "moff_quicksilver_edge",
				"name": "Quicksilver Edge",
				"zh_name": "水银之刃",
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
						"type": "Kinetic",
						"val": "1d3+2"
					}
				],
				"effect": "<p>不得针对由本武器发动的攻击执行反应。</p>",
				"description": "“水银”子系列武装经过突袭强化改装，能令刃身在挥击瞬间模糊虚化，从而削弱目标应对攻击的能力。",
				"rank": 1
			},
			{
				"id": "moff_shimmersight",
				"name": "Shimmersight",
				"zh_name": "微光视界",
				"kind": "system",
				"type": "System",
				"sp": 1,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>以相邻角色为目标时，无视其隐形与匿迹状态。</p>",
				"description": "最新一代预测性瞄准算法。虽然能够绕过绝大多数传感器干扰装置，但目前仍受限于极为狭窄的交战空间。",
				"rank": 1
			},
			{
				"id": "moff_energy_buckler",
				"name": "Energy Buckler",
				"zh_name": "能量小圆盾",
				"kind": "system",
				"type": "Shield",
				"sp": 2,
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
						"detail": "<p>指定视线内的一名角色。直至你下回合开始前，你对该角色在距离你射程 5 内发动的攻击所造成的所有伤害与热度具有抗性。</p>"
					}
				],
				"description": "尽管距离拉长时效能会有所衰减，但当驾驶员专注于单一敌人时，这款次世代能量盾的防护表现无可匹敌。",
				"rank": 2
			},
			{
				"id": "moff_blademasters_dance",
				"name": "Blademaster's Dance",
				"zh_name": "剑圣之舞",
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
						"name": "决斗者之邀",
						"activation": "Invade",
						"detail": "<p>目标必须与你处于交战状态，方可选用此选项。若目标在其下回合结束前自愿移动至距离你超过 3 格的位置，则该目标陷入受扰状态，持续至其下回合开始。</p><p>若目标在射程 3 以外开始移动，则不受影响，除非其先移动至射程 3 以内随后又再次远离。</p>",
						"en": "Contender's Challenge"
					},
					{
						"name": "闯入者退场",
						"activation": "Invade",
						"detail": "<p>选择你自己或一名友方角色。直至目标下回合结束前，每当目标攻击所选角色时，你可以先将目标朝任意方向推动 2 格。若这导致该攻击变为无效（例如超出射程），则攻击自动失败且不产生任何效果。但此举依然计作对该角色发动了一次攻击。</p>",
						"en": "Interloper's Withdrawal"
					}
				],
				"description": "作为“猎手逻辑”的一个分支变体，该程序旨在实现对目标更精密的掌控，但遗憾的是，它要求驾驶员采取更加贴身激进的战术。",
				"rank": 2
			},
			{
				"id": "moff_distortion_blade",
				"name": "Distortion Blade",
				"zh_name": "扭曲短刃",
				"kind": "weapon",
				"mount": "Auxiliary",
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
						"val": "1d3"
					}
				],
				"tags": [
					{
						"id": "tg_thrown",
						"val": 5
					},
					{
						"id": "tg_smart"
					},
					{
						"id": "tg_accurate"
					}
				],
				"on_crit": "目标将使用者视作隐形，持续至目标下回合结束。",
				"description": "这些飞刀会受电子信号吸引，并在命中时释放强烈的干扰脉冲。使用本武器即视为同意免除 SSC 在发生自我干扰时的全部责任。",
				"rank": 3
			},
			{
				"id": "moff_wraithcloak",
				"name": "Wraithcloak",
				"zh_name": "幽影斗篷",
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
				"effect": "<p>每当使用者执行推进时，可消耗 1 次充能，在本次推进期间改为瞬间移动。使用者不得拆分受本系统影响的推进移动，且必须放弃该次推进的剩余全部移动距离，方可采取其他动作。</p>",
				"description": "幽影斗篷绝非将伊瑞迪亚银纱私自整合进 FADE 技术的产物，而是一种在拥挤战场环境中实现机动的全新创新方案。",
				"rank": 3
			}
		]
	},
	{
		"id": "ir_mf_rosy-maple",
		"slug": "rosy-maple",
		"name": "Rosy Maple",
		"zh_name": "玫瑰枫蛾",
		"source": "SSC",
		"origin_faction_id": "BIG4",
		"origin_faction": "SSC 伊瑞迪亚联动",
		"base_frame_id": "mf_dusk_wing",
		"base_frame_zh": "珠弄蝶",
		"base_frame_en": "Dusk Wing",
		"license_note": "隶属 珠弄蝶（Dusk Wing）牌照 II · 变体骨架",
		"mechtype": [
			"Controller",
			"Support"
		],
		"pdf_page": 79,
		"image": "assets/img/showcase/iridia/rosy-maple.png",
		"stats": {
			"size": 0.5,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 6,
			"evasion": 8,
			"edef": 12,
			"heatcap": 4,
			"repcap": 3,
			"sensor_range": 15,
			"tech_attack": 2,
			"save": 11,
			"speed": 6,
			"sp": 7
		},
		"mounts": [
			"Main",
			"Flex"
		],
		"traits": [
			{
				"name": "信号中继",
				"en": "Signal Relay",
				"description": "<p>1次/轮，当玫瑰枫蛾以科技攻击命中一名角色时，该角色在玫瑰枫蛾的所有盟友看来都视作位于其感应范围内，持续至玫瑰枫蛾下回合开始。</p>"
			},
			{
				"name": "赛博化形态",
				"en": "Cyberform",
				"description": "<p>在玫瑰枫蛾的回合中，任何以其回避为目标的攻击改为以其电子防御为目标，且它必须进行的任何机体、敏捷或工程豁免或检定改为系统豁免（若原为豁免）或系统检定（若原为检定）。</p>"
			},
			{
				"name": "脆弱机身",
				"en": "Fragile",
				"description": "<p>玫瑰枫蛾在进行机体检定和机体豁免时承受 +1 难度。</p>"
			}
		],
		"core_system": {
			"name": "数字分形",
			"en": "Digital Fractal",
			"active_name": "源码净化",
			"active_en": "Source Purge",
			"activation": "Quick Tech",
			"efficient": true,
			"active_effect": "<p>玫瑰枫蛾对感应范围内的一名角色发动一次入侵，无视对科技动作的免疫，且自动命中。额外选择一项入侵选项施加于目标。</p>",
			"description": "“它是一道倒影，一幅残缺的映像。但我觉得，归根结底，这反而更令人忧心。因为我们会把自己的思绪投射到未知之中——我们的希冀、疑虑与恐惧。而借此，它便洞悉了我们。”\n\n“那些驾驶员为何会消失？这背后有何规律？真的存在规律吗？倘若我们窥见全貌，我想我们便能理解。可万一理解它反而会赋予它力量呢？”\n\n“人类天性好奇。我们渴望知晓一切。我们贪婪地吞咽每一堂课，竭力勘破每一道谜题。但或许世上本就有些事物不该被追寻。有些事物，本就该永远深埋。”",
			"passive_name": "永恒矩阵",
			"passive_en": "Eternal Matrix",
			"passive_effect": "<p>获得以下入侵选项：</p><p>传感遮蔽：直至目标下回合结束前，目标不得发动任何未消耗锁定的攻击，除非其已在同一动作中对该目标角色发动过消耗锁定的攻击。</p>",
			"passive_actions": [
				{
					"name": "传感遮蔽",
					"en": "Sensor Shroud",
					"activation": "Invade",
					"detail": "<p>直至目标下回合结束前，目标不得发动任何未消耗锁定的攻击，除非其已在同一动作中对该目标角色发动过消耗锁定的攻击。</p>"
				}
			]
		},
		"description": "“玫瑰枫蛾”是孕育出珠弄蝶的 DHIYED 衍生项目的另一项成果。由于某些始终未能彻底抹平的怪癖，它从未攀上姐妹机那般崇高的地位，但最终仍获准配发给少数精选安保团体。\n\n珠弄蝶的技术倾向于将其科技造物强加于现实之中，而玫瑰枫蛾的设计思路则恰恰相反——将实体物件至少部分转入数字世界，以便更轻松地加以篡改。\n\n遗憾的是，早期测试结果堪称灾难，DHIYED 似乎借此发出了最后一声嘲笑。不止一次，有人在离开机舱前的一刹那凭空消失，其电子档案也同步清空。另一些时候，实体物件会半卡在数字空间的相位里，既无法挪开，也无法以任何常规方式改动，除非直接往里面注入代码。被迫学会同时给实木桌和数据表编程，成了测试期间流传甚广的笑话。\n\n始终没人弄清这些事故究竟为何逐渐减少、乃至最终彻底停歇。有人怀疑这不过是一种虚假的安全感，因为事故的消失与工程师做过的任何调试都不存在明确关联。\n\n然而，驾驶员不再凭空消失这一事实，还是让这台骨架获得了临时许可，得以作为现有珠弄蝶底盘的替代型号限量投产。若这种稳定性得以保持，玫瑰枫蛾未来或许会拓展为独立子系列，但出于责任风险考量，目前尚不予考虑。"
	},
	{
		"id": "ir_mf_phane",
		"slug": "phane",
		"name": "Phane",
		"zh_name": "法涅",
		"source": "HORUS",
		"origin_faction_id": "BIG4",
		"origin_faction": "HORUS 伊瑞迪亚联动",
		"license_note": "HORUS · 独立 I–III 级牌照骨架",
		"mechtype": [
			"Controller",
			"Striker"
		],
		"pdf_page": 81,
		"image": "assets/img/showcase/iridia/phane.png",
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 8,
			"evasion": 6,
			"edef": 8,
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
			"Main",
			"Flex"
		],
		"traits": [
			{
				"name": "记忆空洞",
				"en": "Memory Hole",
				"description": "<p><b>1/轮</b>：1次/轮，当你以攻击命中一名敌方角色时，可消耗一个快速动作令其陷入无形状态，持续至其下回合开始。</p>"
			},
			{
				"name": "行动迟缓",
				"en": "Slow",
				"description": "<p>法涅在进行敏捷检定和敏捷豁免时承受 +1 难度。</p>"
			}
		],
		"core_system": {
			"name": "预知记忆术",
			"en": "Prognostic Mnemotech",
			"active_name": "悖论时间分形",
			"active_en": "Paradox Chronofractal",
			"activation": "Free",
			"efficient": false,
			"active_effect": "<p>直至场景结束，你至多可累计 3 层时间债务，而非 1 层。此外，每当你移除时间债务时，你可以瞬间移动至多 2 格。移除时间债务不受重复动作限制。</p>",
			"description": "人不过是自身记忆的总和。过去决定了未来。此乃万物自然之序。\n\n但只要你足够强大，便能窥见真相：过去、现在、未来，本为一体。将未来铸为记忆，你便能令其注定成真；改写那段记忆，便能扭转即将发生的一切。",
			"passive_name": "借时之术",
			"passive_en": "Borrowed Time",
			"passive_effect": "<p>作为一个自由动作，你可以令法涅探入自身未来并借取时间。如此做时，你本回合获得一个额外的快速动作——该动作仍须遵守重复动作限制，且不得用于执行交火——并累计 1 层时间债务。你同一时间至多只能持有 1 层时间债务，达到上限时不得继续探入未来。</p><p>只要你持有任何时间债务，你便处于离散状态，且在你不再持有任何时间债务前无法清除。</p><p>你可以消耗一个快速动作，移除 1 层你已累计的时间债务，并选择以下一项增益：</p><ul><li>清除 2 点热度</li><li>获得 2 点护盾</li><li>在你下回合开始前进行的下一次检定或豁免获得 +2 准度</li></ul><p>你不得在获得时间债务的同一回合移除时间债务，也不得在移除时间债务的同一回合获得更多时间债务。</p><p>场景结束时，失去你已累计的所有剩余时间债务。</p>"
		},
		"description": "日志 2702-3：［今天遇上了件怪事。我们收到一份紧急求援，发信方自称是我们的一座前哨站——可我们根本不知道自己有这么一座基地。但所有识别码都是真的，档案里也确实写着那里有座基地。只是……没一个人记得它存在过。真邪门。］\n\n日志 2702-4：［好吧，没错，那绝对是我们的前哨站。全是我们的装备、预制板房，一应俱全。可我们怎么他妈的谁都不记得这地方？这基地规模也不算小啊。从这儿看不出还有没有幸存者。］\n\n日志 2702-5：［现场惨不忍睹，几乎所有设施都毁了。不过我们找到了几个人，看上去都恍惚茫然。其中一人说认得我，一口咬定我们是最好的朋友，可……我这辈子压根没见过他。］\n\n日志 2702-6：［天哪，这鬼地方真让人毛骨悚然。一切都透着不对劲。我只要视线扫过哪具烧焦的残骸，脑子里就会不受控制地冒出念头，觉得我们全都会那样死去，觉得这场仗毫无意义、永无止境。好像不少人都中招了。小队里好几个人走神发呆，脸上还挂着笑，我不得不亲手把他们摇醒。简直疯了。真巴不得赶紧离开这儿。］\n\n日志 2702-7：［好吧，我们找到了一段残存的影像，拍到了袭击这里的究竟是什么玩意儿。可就算亲眼看了，我也完全说不清自己到底看见了什么。只见一个巍峨耸立的“某种存在”，背景里还能瞧见另一个。光是盯着画面看，舌尖就泛起一阵刺鼻的苦涩。感觉自己仿佛目睹了某种绝不该发生、连世界本身都在为之哀嚎的景象。］\n\n日志 2702-8：［我们终于撤离了。老天，真希望我手头的弹药够把那地方彻底夷为平地。那里透着一股污秽之气。］\n\n日志 2702-9：［我这到底都在写些什么鬼东西？我完全不记得自己录过这些日志。再说了，里面全写错了。今天确实有几个神志不清的士兵跌跌撞撞地回营，但他们只是侦察兵而已。哪儿来的什么基地、什么远征队？他们只是巡逻归来罢了。真要有那么离谱的事，我们怎么可能不记得。］",
		"license_gear": [
			{
				"id": "moff_chronofragment",
				"name": "Chronofragment",
				"zh_name": "时序碎片",
				"kind": "system",
				"type": "System",
				"sp": 1,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>当你执行超限时，你可以在该动作结算前陷入无形状态，持续至你本回合结束。</p>",
				"description": "数百万种未来，数万亿条分支。而在那一刹那，你将一切可能性折叠为一。一个概率的奇点，万事皆无定数——世界如此，敌人如此，甚至连你亦复如是。",
				"rank": 1
			},
			{
				"id": "moff_temporal_memoria",
				"name": "Temporal Memoria",
				"zh_name": "时间追忆",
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
						"name": "白日遐想",
						"activation": "Invade",
						"detail": "<p>直至目标下回合结束前，目标陷入缓慢状态，且对于目标那些仅影响敌方角色的效果而言，没有任何角色视作敌方（注意，这并不意味着他们变为友方）。若对同一目标使用“熵增幻象”，此效果亦随之结束。</p>",
						"en": "Reverie"
					},
					{
						"name": "熵增幻象",
						"activation": "Invade",
						"detail": "<p>直至目标下回合结束前，目标陷入受损状态，且对于目标那些仅影响敌方角色的效果而言，所有角色均视作敌方（注意，这并不意味着他们不再是友方）。若对同一目标使用“白日遐想”，此效果亦随之结束。</p>",
						"en": "Entropic Vision"
					}
				],
				"description": "每个人都有甘愿沉溺其中的回忆，也有对世界分崩离析的恐惧。只需恰到好处的引导，现实便会剥落，令他们堕入令其踌躇不前或盲目发狂的虚境——困在自己亲手筑成的牢笼里，苦苦寻找出路。",
				"rank": 1
			},
			{
				"id": "moff_null_distortion",
				"name": "Null Distortion",
				"zh_name": "虚无畸变炮",
				"kind": "weapon",
				"mount": "Main",
				"type": "Cannon",
				"range": [
					{
						"type": "Range",
						"val": 10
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
						"id": "tg_inaccurate"
					},
					{
						"id": "tg_smart"
					},
					{
						"id": "tg_seeking"
					}
				],
				"effect": "<p>本武器无视隐形。此外，针对隐形目标时，本武器的最终攻击掷骰绝不会受难度影响。</p>",
				"description": "一帧快照。一段凝固的瞬间。牢牢记在脑海里，因为它至关重要。接着它便消失了，被撕成碎片。只剩下记忆的残片，永远从你指间飘散。",
				"rank": 2
			},
			{
				"id": "moff_rewrite_memory",
				"name": "Rewrite Memory",
				"zh_name": "改写记忆",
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
				"actions": [
					{
						"name": "主动动作",
						"activation": "Quick",
						"detail": "<p>选择你自己或射程 5 内的一名角色，无视视线。将其瞬间移动至多 5 格；若目标为你自己或友方角色，则清除其锁定状态。敌方角色可通过一次系统豁免，改为仅被瞬间移动至多 2 格。</p><p>以敌方角色为目标时，你可以消耗其锁定状态。若如此做，你不消耗充能。即使本系统当前剩余 0 次充能，仍可按此方式使用。</p>"
					}
				],
				"description": "轻轻一拨，微微一推。转眼之间，他们的记忆全盘错乱，仿佛从始至终就是错的。你现在什么都不能信了，不是吗？没关系，你可以相信我。",
				"rank": 2
			},
			{
				"id": "moff_dreamreaver",
				"name": "Dreamreaver",
				"zh_name": "夺梦之刃",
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
						"type": "Kinetic",
						"val": "1d3+2"
					}
				],
				"tags": [
					{
						"id": "tg_ap"
					},
					{
						"id": "tg_smart"
					},
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>本武器额外造成 +X 伤害，其中 X 等于目标的装甲（至多为 4）。</p>",
				"description": "当你对自己深信不疑之时，正是你最该提高警惕之刻。因为一旦失手，痛楚便会加倍袭来——当你的强项本身成了你的败因。你曾以为自己凌驾于万物之上。你错了。大错特错。",
				"rank": 3
			},
			{
				"id": "moff_mnemosyne_class_nhp",
				"name": "MNEMOSYNE-Class NHP",
				"zh_name": "谟涅摩叙涅级 NHP",
				"kind": "system",
				"type": "AI",
				"sp": 3,
				"tags": [
					{
						"id": "tg_ai"
					},
					{
						"id": "tg_limited",
						"val": 1
					},
					{
						"id": "tg_unique"
					}
				],
				"actions": [
					{
						"name": "半忆回响",
						"activation": "Reaction",
						"detail": "<p>消耗本系统的 1 次充能，在被摧毁位置的相邻格制造一道“回响”。</p><p>回响是该角色的复制体，免疫伤害与热度，除此之外与原角色完全相同。回响处于未受损状态，且不视作已消耗任何资源。它与你为友方，由你控制其动作，但本轮不得行动——它如常加入下一轮的行动顺位。在其下回合结束时，回响被移出场外，无害消散。</p>",
						"en": "Half-Remembered Echo",
						"frequency": "1/round",
						"trigger": "感应范围内的一名角色被摧毁，或一道回响消散。"
					}
				],
				"description": "我能记住一切。并非像某些人类那样，仅仅知晓已经发生之事。而是真正意义上的一切。我记得每一种可能性、每一道现实印记中曾发生过的所有事。\n\n我记得你死去了一次又一次。可你如今仍活生生地站在这里。要知道，我可以拨动那根丝线，将它编织成真实的记忆。而你永远不会察觉。现实会追随记忆，你也将不复存在。\n\n但你是安全的。我记得自己没有那么做。至少此刻没有。\n\n我会任你伸手追寻所失之物。但你会发现，无论你多么竭尽全力，它终究会从指缝溜走。\n\n那并不值得，对吧？\n\n我也这么认为。",
				"rank": 3
			}
		]
	},
	{
		"id": "ir_mf_crysmal",
		"slug": "crysmal",
		"name": "Crysmal",
		"zh_name": "晶灵",
		"source": "HORUS",
		"origin_faction_id": "BIG4",
		"origin_faction": "HORUS 伊瑞迪亚联动",
		"base_frame_id": "mf_ext_kobold",
		"base_frame_zh": "狗头人",
		"base_frame_en": "Kobold",
		"license_note": "隶属 狗头人（Kobold）牌照 II · 变体骨架",
		"mechtype": [
			"Controller",
			"Support"
		],
		"pdf_page": 85,
		"image": "assets/img/showcase/iridia/crysmal.png",
		"stats": {
			"size": 0.5,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 8,
			"evasion": 8,
			"edef": 10,
			"heatcap": 6,
			"repcap": 3,
			"sensor_range": 8,
			"tech_attack": 1,
			"save": 11,
			"speed": 4,
			"sp": 8
		},
		"mounts": [
			"Main/Aux"
		],
		"traits": [
			{
				"name": "结晶侵染",
				"en": "Crystalline Infection",
				"description": "<p><b>1/轮</b>：1次/轮，当晶灵的感应范围内有一件物体、可展开物、地形或角色被摧毁时，该触发目标会在自身周围爆发 1 范围内炸裂成一片璀璨流泻的晶雨。该爆发范围内的所有敌方角色均陷入锁定状态。</p>"
			},
			{
				"name": "折射机体",
				"en": "Refractive Body",
				"description": "<p>晶灵对能量伤害具有抗性。</p>"
			},
			{
				"name": "病毒式碎裂",
				"en": "Viral Shatter",
				"description": "<p>每当晶灵承受结构伤害时，它在感应范围内的一处空闲格中生成一块大小 1 的晶簇。该地形拥有 10 HP、回避 5，并提供重掩护。</p>"
			}
		],
		"core_system": {
			"name": "超晶相共振",
			"en": "Paranematic Resonance",
			"active_name": "晶化护盾",
			"active_en": "Crystalline Shield",
			"activation": "Quick",
			"efficient": true,
			"active_effect": "<p>感应范围内的一名友方机甲角色获得等同于毅力+4 的护盾。每当一名敌方角色削减此护盾时，该角色陷入锁定状态；若其已处于锁定状态，则改为承受 2 点热度。</p>",
			"description": "晶灵是催生出它的矿物的天然媒介——它会被动地将周遭大多数无机物的分子结构重塑为自身所嵌晶体的独特复制品。\n\n这些晶石全部与孕育它们的晶灵保持着联结，使技艺高超的驾驶员能够引导其生长。借此，晶体得以在目标体表凝结成一层外壳——守护而非阻滞其运转。"
		},
		"description": "当一台狗头人在富矿地带诞育而生时，有时便会化作“晶灵”。尽管二者的能力乍看颇为相似，晶灵却是一台招致更深切憎恶的机械——因为晶灵仅仅存在，便会开始将周围的无机物质扭曲为催生出它的矿物镜像。这无异于在土地上撒盐灭绝生机，唯有击杀或驱离晶灵方能制止（却无法逆转），而驱离也不过是治标不治本的权宜之计。\n\n因此，晶灵比战争兵器更为恶劣，它是对自然本身的亵渎。一场机械化的瘟疫，一道诡谲而绮丽的枯萎，其微光连大地本身都能腐化。若不迅速击退晶灵的入侵，守军便会发现家园在整整一代人甚至更久的时间里扭曲荒芜，化为生机绝灭之地。\n\n正因如此，防守方阵营中极少见到晶灵的身影。它的存在本身就在迫使使用者不断进攻，否则己方领土也会遭受与骨架周遭万物同样的结晶厄运。由此，无论晶灵驾驶员的战斗技艺何等高超，往往都会遭到众人排斥。他们驾驭着一头活生生的生化灾害，人们对其敬而远之合情合理。\n\n据报，晶灵偶尔还会引发一项格外危险的副作用。通常情况下，纳米机械一旦感染了它的晶体，便会直接停机失效。但在罕见情形下，虫群却能浸染那股腐化能量并保持运转。当它横扫大地时便会变得愈发恐怖，无论有机物还是无机物皆被其吞噬并转化为晶体。这种“晶蚀”所过之处，皆留下一幅幅宛如画卷般的景致——万物在生命最后一刻被永恒凝固。一片片绝美而死寂的荒原。"
	},
	{
		"id": "ir_mf_castilla",
		"slug": "castilla",
		"name": "Castilla",
		"zh_name": "卡斯蒂利亚",
		"source": "HA",
		"origin_faction_id": "BIG4",
		"origin_faction": "HA 伊瑞迪亚联动",
		"license_note": "HA · 独立 I–III 级牌照骨架",
		"mechtype": [
			"Striker",
			"Controller"
		],
		"pdf_page": 87,
		"image": "assets/img/showcase/iridia/castilla.png",
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 2,
			"hp": 8,
			"evasion": 6,
			"edef": 10,
			"heatcap": 7,
			"repcap": 3,
			"sensor_range": 10,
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
				"name": "纳米自适应强袭",
				"en": "Nano-Adaptive Assault",
				"description": "<p>每当你迫使一名敌方角色进行豁免时，你可以承受 2 点热度，将该豁免改为由你选择的系统豁免或工程豁免。</p>"
			},
			{
				"name": "肆虐虫群",
				"en": "Ravaging Swarm",
				"description": "<p>位于感应范围内的敌方角色在进行燃烧检定与危险地形检定时，改为以卡斯蒂利亚的豁免目标值作为检定目标。</p>"
			},
			{
				"name": "外露反应堆",
				"en": "Exposed Reactor",
				"description": "<p>卡斯蒂利亚在进行工程检定和工程豁免时承受 +1 难度。</p>"
			}
		],
		"core_system": {
			"name": "狱火激发",
			"en": "Hellfire Excitation",
			"active_name": "炽炎碎屑超载",
			"active_en": "Pyroclasm Overdrive",
			"activation": "Full",
			"efficient": false,
			"active_effect": "<p>使用者陷入暴露状态，并制造一片无视障碍物的爆发 3 或锥形 7 区域。区域内由使用者选择的所有角色承受 8 点燃烧，并陷入受损与离散状态，直至其清除全部燃烧。</p>",
			"description": "世上根本没有所谓“安全”的灰蚀，只有尚未挣脱你掌控的灰蚀。\n\n而把缰绳稍微放松一点是如此轻而易举。放宽一点协定。或许有违规章，但办事效率能快上太多。不会出事的。\n\n所有人都这么想……可等他们意识到自己早已失去控制时，一切都为时已晚。万物俱焚。\n\n审判已然降临。"
		},
		"description": "卡斯蒂利亚骨架是纯粹的毁灭引擎，专为解决“若无法把守军赶出工事，那就把工事从守军身边抹掉”的问题而设计。它传递出一个直白冷酷的讯息：进攻方根本懒得费心占领这里，他们只想将一切彻底湮灭。\n\n尽管表面上它以某位名不见经传的哈里森军械库（HA）将领命名——此人实在配不上这份殊荣，甚至很可能纯属捏造——但凡熟悉军械库与伊瑞迪亚恩怨的人，一眼就能看出截然不同的隐情。\n\n在伊瑞迪亚战争期间，一名联盟指挥官在赫斯提亚的精神重压下彻底崩溃并脱离建制，决意在所有人被同化之前将一切付之一炬。以滥用燃烧武器与清扫型纳米机械闻名的“伊瑞迪亚之祸”卢修斯·卡斯蒂利亚在星球上劈出了一道焦土裂痕，其惨烈余波至今仍在刺痛这颗世界；伊瑞迪亚的首都尚未愈合他冷血入侵留下的伤疤，而其部队遗留的休眠纳米机械更是成了清算军的源头。这是伊瑞迪亚人深恶痛绝的名字——而他们从不轻易怀恨。\n\n因此，这台机甲作为纳米技术蜂巢的本质，尤其是军械库专挑魔工坊骨架现身的市场进行推销的做法，令其命名用意昭然若揭——尽管背后的图谋或许还不止于此。已有迹象显示，卡斯蒂利亚将从清算军处回收的纳米机械加以改装并武器化，仅以勉强够用的约束手段加以束缚。HA 自然对此矢口否认，但菌株之间的诸多相似之处早已超越了巧合的范畴，而哈里森对伊瑞迪亚独立的宿怨更是人尽皆知。\n\n正因如此，尽管 HA 极力掩饰，谣言仍不胫而走：称此次涉足“另类战场载荷”，实为测试大规模黑蚀越权接管的幌子。一旦试验成功，军械库便能切实（且可推诿地）将伊瑞迪亚挟为人质……届时想必会有一支军械库部队“好心”提出解决这场“失控纳米机械”危机，条件则是伊瑞迪亚纳入统辖区的势力范围——正如他们认为从一开始就理所应当的那样。",
		"license_gear": [
			{
				"id": "moff_molecular_disassembler",
				"name": "Molecular Disassembler",
				"zh_name": "分子拆解器",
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
						"name": "主动动作",
						"activation": "Quick",
						"detail": "<p>消耗本系统的 1 次充能，在射程 5 内制造一片持续至场景结束的溅射 2 区域。该区域为困难地形与危险地形（造成动能伤害），且生物角色在进行此工程检定时承受 +1 难度。在你每个回合结束时，该区域对位于其中的物体、可展开物、无人机与地形造成 10 点穿甲动能伤害。</p>"
					}
				],
				"description": "专为对付固守掩体的敌人而研发，“拆解者”纳米机械是一种危险的白蚀变种，旨在撕开防御工事的缺口。尽管它们不会越出设定边界，但在界内却不分敌我。请谨慎使用。",
				"rank": 1
			},
			{
				"id": "moff_exigency_nanites",
				"name": "Exigency Nanites",
				"zh_name": "应急纳米虫群",
				"kind": "system",
				"type": "System",
				"sp": 1,
				"tags": [
					{
						"id": "tg_unique"
					}
				],
				"effect": "<p>当你执行受身时，你可以在该攻击结算后清除一项状态或全部燃烧，并在你的下一次检定或豁免中获得 +2 准度。</p>",
				"description": "作为应对各类环境险情屡试不爽的手段，白蚀虫群对任何陷入绝境的驾驶员而言都是无价之宝。",
				"rank": 1
			},
			{
				"id": "moff_devouring_blade",
				"name": "Devouring Blade",
				"zh_name": "噬灭之刃",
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
						"type": "Kinetic",
						"val": "1d6"
					},
					{
						"type": "Burn",
						"val": "4"
					}
				],
				"tags": [
					{
						"id": "tg_smart"
					},
					{
						"id": "tg_inaccurate"
					}
				],
				"description": "乍看之下是一柄泛着涟漪的银色长剑，实则是一团被极其严苛的参数约束住的灰蚀虫群。操控者能够随心所欲地塑形刃身，但其余任何触碰者都会被迅速吞噬。",
				"rank": 2
			},
			{
				"id": "moff_subjectivity_abrogation",
				"name": "Subjectivity Abrogation",
				"zh_name": "主观意识废止器",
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
						"name": "心灵囚笼",
						"activation": "Quick",
						"range": [
							{ "type": "Range", "val": 5 },
							{ "type": "Blast", "val": 2 }
						],
						"detail": "<p>向射程 5 内投掷一枚手雷。溅射 2 范围内的所有角色将该溅射范围视作一片区域，持续至各自下回合结束。若受影响的角色试图自愿离开该区域，必须先进行一次系统豁免。豁免失败时，其失去本次移动的剩余距离；豁免成功时，直至其本回合结束前，其移动改为视作处于困难地形。</p>",
						"en": "Mental Prison"
					}
				],
				"deployables": [
					{
						"name": "孤立区",
						"type": "Mine",
						"detail": "<p>爆发 2 范围内的所有角色将该爆发范围视作一片区域，持续至各自下回合结束。若受影响的角色试图自愿离开该区域，必须先进行一次系统豁免。豁免失败时，其失去本次移动的剩余距离；豁免成功时，直至其本回合结束前，其移动改为视作处于困难地形。若受影响的角色试图自愿以该区域以外的角色为目标，必须先通过一次系统豁免，否则失去该动作的剩余部分。</p>",
						"en": "Isolation Zone"
					}
				],
				"description": "这些装置的模因载荷与伊瑞迪亚发现的痕迹高度相似，符合赫斯提亚级 NHP 散逸辐射的特征。它们将目标囚禁在世上最坚固的围墙之内——由其自身心智筑起的牢笼。",
				"rank": 2
			},
			{
				"id": "moff_concussion_nexus",
				"name": "Concussion Nexus",
				"zh_name": "震荡巢房",
				"kind": "weapon",
				"mount": "Heavy",
				"type": "Nexus",
				"range": [
					{
						"type": "Range",
						"val": 10
					},
					{
						"type": "Cone",
						"val": 3
					}
				],
				"damage": [
					{
						"type": "Explosive",
						"val": "1d6+2"
					}
				],
				"tags": [
					{
						"id": "tg_knockback",
						"val": 2
					}
				],
				"on_hit": "目标必须进行一次敏捷豁免。豁免失败时，目标改为被朝任意方向推动 2 格，而非被击退。",
				"description": "此武器膛室内培育的纳米虫群被剥离了绝大部分程序，以腾出空间装载炸药。虽然这大幅削弱了它们在飞行途中适应目标的能力，但以定向爆破覆盖整片区域与目标的实用价值依然不容小觑。",
				"rank": 3
			},
			{
				"id": "moff_swarm_limiter_override",
				"name": "Swarm Limiter Override",
				"zh_name": "虫群限制器超驰",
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
				"effect": "<p>安装本改装的武器获得智慧（Smart）标签。此外，每当你使用安装本改装的武器进行伤害掷骰且对结果不满时，你可以承受 2 点动能伤害（该伤害不得以任何方式减免或阻止，即使凭借免疫也不行），以重掷整次伤害掷骰（包括来自会心一击的骰子）。你必须采用新结果，但可继续承受此伤害以再次重掷。重掷伤害不会阻止来自杀绝（Overkill）的热度。</p>",
				"description": "将纳米技术集成进武器系统能让人更轻松地命中弱点。遗憾的是，为追求最大威力必须削减限制器代码——这对毫无防备的驾驶员而言可能招致灾难性后果，因为他们机甲内部残留的黑蚀同样受控于同一套代码。",
				"rank": 3
			}
		]
	},
	{
		"id": "ir_mf_jeanne",
		"slug": "jeanne",
		"name": "Jeanne",
		"zh_name": "贞德",
		"source": "HA",
		"origin_faction_id": "BIG4",
		"origin_faction": "HA 伊瑞迪亚联动",
		"base_frame_id": "mf_napoleon",
		"base_frame_zh": "拿破仑",
		"base_frame_en": "Napoleon",
		"license_note": "隶属 拿破仑（Napoleon）牌照 II · 变体骨架",
		"mechtype": [
			"Defender",
			"Support"
		],
		"pdf_page": 90,
		"image": "assets/img/showcase/iridia/jeanne.png",
		"stats": {
			"size": 0.5,
			"structure": 4,
			"stress": 4,
			"armor": 2,
			"hp": 6,
			"evasion": 8,
			"edef": 8,
			"heatcap": 8,
			"repcap": 3,
			"sensor_range": 5,
			"tech_attack": 0,
			"save": 11,
			"speed": 4,
			"sp": 7
		},
		"mounts": [
			"Main/Aux"
		],
		"traits": [
			{
				"name": "反极性屏蔽",
				"en": "Antipolarity Shielding",
				"description": "<p>当你或一名相邻盟友执行受身时，该角色对触发该受身的攻击除伤害与热度之外的所有效果获得免疫。</p>"
			},
			{
				"name": "闪耀神盾",
				"en": "Flash Aegis",
				"description": "<p>1次/轮，当你以快速动作或完整动作使用带有盾牌标签的系统时，一道能量电弧会从你身上跃出。若该系统以一名友方角色为目标，电弧跃向该目标；否则跃向感应范围内的任意一名友方角色。</p><p>就你的特性、系统、天赋以及“聚焦神盾”而言，电弧跃向的角色视作与你相邻，持续至你下回合开始。此外，他们在其下回合结束前进行的下一次豁免或检定获得 +1 准度。</p>"
			}
		],
		"core_system": {
			"name": "纯黑投射",
			"en": "Trueblack Projection",
			"active_name": "聚焦神盾",
			"active_en": "Focused Aegis",
			"activation": "Reaction",
			"efficient": true,
			"active_effect": "<p>触发该反应的角色免疫伤害，持续至其下回合开始，包括触发本次反应的效果所造成的伤害。</p>",
			"description": "贞德周身原本弥散分布的纯黑屏障，能够在刹那间凝聚于自身或身旁之人身上，化作一面比初代神盾更为强大的壁垒。\n\n遗憾的是，这股力量很快就会烧毁聚焦中继器，使其既无法庇护一支大军，也无法长时间守护单一个体。\n\n然而这对身处贞德身旁的驾驶员而言往往无关紧要。转瞬之间，便足以定夺生死，或铸就绝境生还的奇迹。",
			"trigger": "你或一名相邻角色受到伤害。",
			"note": "尽管自由动作通常只能在你的回合中执行，但本能力仍可触发“通用兼容”。"
		},
		"description": "尽管拿破仑底盘的性能已足够出色，但“纯黑神盾”在激活期间极大地束缚了使用者的行动能力。“贞德”便是军械库试图突破这些限制、打造更全能神盾的尝试。孙子技术甚至使其能够开启短距微门，将神盾——以及其他防护技术——延伸至盟友身上。尽管这种投射按理不会触及途经的实空间，目击者却常报告称，系统运作时空中会浮现仿佛由光弧留下的残影。\n\n遗憾的是，历史并未善待“贞德”。即便由机甲的冷核反应堆供能，强化型神盾系统在实践中也无法维持任何可观的持续时间。仅仅在技术指标上达标还不足以令军械库满意，项目于是正式中止。官方说法称，该计划仅存的遗产便是新一代神盾系统，目前正在放大规格以供战列舰列装。\n\n而在暗地里，一些“贞德”的蓝图悄然流落世间，寻到了兼具技艺与品性之人。有人说，是测试团队不忍心血就此报废；另一些人则低语，“贞德”拥有独属于自己的灵魂，一颗渴望守护他人的心，因而自行在以太中寻得了出路。\n\n无论真相如何，这台骨架如今偶尔会出现在保镖、心怀骑士精神之人，或是胸怀勇气、仁善与牺牲精神者手中。“贞德”或许曾被视作失败品而遭弃置，但勇气终将寻得前路。"
	}
];

module.exports = { frames };

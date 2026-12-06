"use strict";

// 《新狂野西部》（V1.1.10 中文版）前半部：云端、细节、十美分、蝇群、坡（5 部骨架与 30 件牌照装备 + 3 件内建武器）。

const frames = [
	{
		"id": "mf_nww_cloud",
		"name": "Cloud",
		"zh_name": "云端",
		"source": "SCRAPPER",
		"mechtype": [
			"Striker"
		],
		"pdf_page": 7,
		"stats": {
			"size": 0.5,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 6,
			"evasion": 11,
			"edef": 6,
			"heatcap": 6,
			"repcap": 4,
			"sensor_range": 5,
			"tech_attack": -1,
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
				"name": "机组加座",
				"description": "每轮一次，当云端结束飞行或坠落并着陆时，令一名邻接角色进行一次敏捷豁免，失败则被击倒伏卧。",
				"use": "Round"
			},
			{
				"name": "高层王牌",
				"description": "每轮一次，云端对与自身处于交战状态的目标发动远程攻击时，该攻击获得 +1d6 额外伤害。",
				"use": "Round"
			},
			{
				"name": "空载调机",
				"description": "云端不会被其他角色击倒伏卧。"
			}
		],
		"core_system": {
			"name": "踢胎启航",
			"description": "“他说这事绝不可能办到，说你不能把两股光束交叉到一块儿。‘靠开炮飞上天？门儿都没有，’他这么说，‘推进剂根本不行，而且你承受的 G 力高得要命，非得坐在纳尔逊里才活得下来，更别说保持清醒了。’可你猜我发现了什么？信天翁那帮混蛋总觉得自己高高在上、不可一世，但论起离散星域人的硬气——还有我们的酒量——他们可差远了。只要把其中一位灌得烂醉如泥，为了一点自酿乙醇，他就肯帮着把那些该死的 K-型缓冲沙发玩意儿拆进你的机甲里。我真不敢想他事后怎么跟上级交代，天呐，我巴不得他们把他开了。不过话又说回来，我欠他一份人情。他嘴上说着我绝不可能办到，转头却还是把通往天国的钥匙交到了我手里。”",
			"active_name": "点火升空",
			"activation": "Free",
			"active_effect": "在本场景剩余时间内，每当“机组加座”触发时，爆发 2 范围内的所有角色（而非仅一名邻接角色）都必须进行一次敏捷豁免，失败则被击倒伏卧。",
			"integrated": [
				"mw_nww_georges_gun"
			],
			"passive_actions": [
				{
					"name": "乔治的枪",
					"activation": "Quick",
					"detail": "- **武器数据**：`射程 3 · 溅射 2 · 1d6 爆炸`<br>云端绝不会成为此武器的有效目标，即使其位于效果范围内亦然。使用此武器开火后，云端可朝自选方向飞行至多 5 格，忽略交战与反应。云端必须在坚实地面上结束此次移动，否则将立即开始坠落。"
				}
			]
		},
		"description": "<p>有些驾驶员总是成天异想天开、神游云端，直到脑子里冒出一个狂野、独特、闻所未闻的念头。别人都是站在巨人的肩膀上，可这些驾驶员呢？他们似乎总能自成一派、悟出自己的道理。不知为何，这些奇思妙想最终总会指向同一件事：靠后坐力驱动飞行。每一台这类骨架都是独一无二的，全都出自某个痴迷发明的疯狂驾驶员在深夜里捣鼓出的手笔——而且他们每个人都笃信自己是史上第一个想到“拿重火器配轻机身、靠后坐力把自己往后上方轰飞”的天才。这大概就是那种永远层出不穷、但在现实里连边儿都沾不上可行性的点子。然而，他们依旧乐此不疲。</p>"
	},
	{
		"id": "mf_nww_details",
		"name": "Details",
		"zh_name": "细节",
		"source": "SCRAPPER",
		"mechtype": [
			"Artillery"
		],
		"pdf_page": 10,
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 2,
			"hp": 8,
			"evasion": 8,
			"edef": 8,
			"heatcap": 6,
			"repcap": 4,
			"sensor_range": 5,
			"tech_attack": -2,
			"save": 10,
			"speed": 3,
			"sp": 6
		},
		"mounts": [
			"Main",
			"Main",
			"Superheavy"
		],
		"traits": [
			{
				"name": "魔鬼的好运",
				"description": "当“细节”从机甲损毁状态被修复时，它恢复至 2 点结构与 2 点过载，而非 1 点。"
			},
			{
				"name": "大闹地狱",
				"description": "每场战斗开始时，获得一枚初始点数为 1 的 1d6 放纵骰（Indulgence Die）。每当你使用超重型武器执行弹幕时，在攻击结算后将该骰点数提升 1 点。场景结束时失去放纵骰。你同时享有直至当前放纵骰点数为止的全部以下效果：<br>1. 嫉妒：你的超重型武器获得击退 1。<br>2. 暴怒：你的超重型武器获得杀绝标签。<br>3. 绝望：你的超重型武器获得 +3 射程。<br>4. 色欲：你的超重型武器获得抛射标签。<br>5. 傲慢：你的超重型武器造成的伤害无法以任何方式减免。<br>6. 贪婪：你的超重型武器必定命中（不会失手）。",
				"use": "Encounter"
			},
			{
				"name": "知根知底的魔鬼",
				"description": "“细节”拥有一个超重型挂载点点点。此挂载点仅能装载超重型武器，且仍需要占用另一个挂载点进行支撑。此挂载点无法装载重型武器——它们对这个挂载点来说太小了。"
			}
		],
		"core_system": {
			"name": "魔鬼代言人",
			"description": "“细节”的核心——也是它存在的全部意义——正是这门闪电-佩克桑炮。尽管世上没有两台完全一模一样的“细节”，但它们都将雷霆封存于同一个瓶中：一门硕大的中置主炮，炮膛里装填着驾驶员战前能搜罗到的一切破烂。凭借精妙的工程设计，“细节”能将这门巨炮的后坐力能量回输到下一发炮弹之中，随着连续开火层层叠加、愈演愈烈。",
			"active_name": "暴食",
			"activation": "Quick",
			"active_effect": "当放纵骰点数达到 4 或更高时，你可以作为一个快速动作执行弹幕，随后将放纵骰重置为 1。此核心能力具有高效特征，在任何使用过它的战斗结束时返还 1 点核心能力（CP）。",
			"efficient": true,
			"integrated": [
				"mw_nww_blyskawica_paixhans"
			],
			"passive_actions": [
				{
					"name": "闪电-佩克桑炮",
					"activation": "Quick",
					"detail": "- **武器数据**：`射程 15 · 溅射 1 · 2d6 爆炸`<br>- **攻击时**：“细节”可执行任意一个非敌对性的快速动作。"
				}
			]
		},
		"description": "<p>一门行走的巨炮，一头仅靠后坐力挪动身躯的庞然巨兽。“细节”不过是一堆勉强拼凑在一起的废铁与弹药，驱动它运转的，几乎全是对敌人的彻骨轻蔑。毫无疑问，这种彻头彻尾的弹道导向构造代价高昂，但当生死悬于一线之时，“细节”绝对物超所值。</p><p>与 IPS-N 德瑞克及其先驱机型最为相似，“细节”并不是传统意义上的制式牌照骨架。它往往只是篡改同类骨架的打印代码、再由拆车行手工拼装出来的产物。这台骨架远不如那些同类厚重，它舍弃了防爆装甲板与团队协同功能，转而如某些驾驶员所说，只为了“按死那个开火键不松手”。</p><p>当其他所有机甲都难以为继时，这座移动堡垒仍能凭借最匮乏的材料与最微薄的补给继续滚滚向前。诚然，永不停步、全天候轰出你能找到的最大口径火炮，听上去似乎简单粗暴。但亲爱的，魔鬼恰恰藏在“细节”里。</p>"
	},
	{
		"id": "mf_nww_dime",
		"name": "Dime",
		"zh_name": "十美分",
		"source": "SCRAPPER",
		"mechtype": [
			"Controller",
			"Support"
		],
		"pdf_page": 13,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 8,
			"evasion": 8,
			"edef": 10,
			"heatcap": 5,
			"repcap": 4,
			"sensor_range": 10,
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
				"name": "物尽其用",
				"description": "无论以何种方式损毁、亦无论是否还能接触到残骸，“十美分”总是可以消耗 2 次维修从损毁状态中修复。"
			},
			{
				"name": "有备无患",
				"description": "“十美分”的受限武器与系统获得 +1 充能次数。",
				"bonuses": [
					{
						"id": "limited_bonus",
						"val": 1
					}
				]
			}
		],
		"core_system": {
			"name": "省一文钱",
			"description": "给反应堆加注燃料时，“十美分”的驾驶员向来抠门又节俭，他们发现自己的座驾哪怕烧着市面上最劣质的反应剂，也能以接近峰值的功率运转。不过，靠采购廉价次等燃料省下的钱，让他们得以买进少量市面上最高规格的顶级反应剂，再调配出专属的特制混合燃料，从而把骨架推向超越常规安全上限的境界。诚然，任何懂行的驾驶员都能搞到这些玩意儿，但唯有“十美分”天生就适合玩转这套燃料炼金术，并从中赚得盆满钵满。",
			"active_name": "一饮而尽",
			"activation": "Quick",
			"active_effect": "感应范围内的每名友方角色均可痛饮一口你的特调燃料。在其下个回合中，他们获得以下收益：<br>• 他们可执行一个额外的快速动作。<br>• 他们获得 +1 速度，且其移动不会触发反应。",
			"passive_name": "赚一文钱",
			"passive_effect": "每次全面维修时，你精打细算、省吃俭用，获得一座储量为 20 点燃料（Fuel）的油箱，可用一枚初始为 20 的 d20 骰进行记录。作为一项协定，你可以消耗至多 5 点燃料，并同时获得直至所消耗点数为止的全部以下收益：<br>• 1+：“十美分”获得 2 点护盾。<br>• 2+：本回合内，你的感应范围扩展至 15。<br>• 4+：本回合内，你获得 +1 速度，且你的移动不会触发反应。<br>• 5：本回合内获得一个额外的快速动作。<br>每次休息期间限一次，你可以搜刮战地补给并消耗 1 次维修，以恢复 5 点燃料。"
		},
		"description": "<p>一抓一大把的“十美分”，是专为面面俱到而生的万金油骨架系列。尽管放眼全银河，它远不如埃弗勒斯或谢尔曼那般随处可见，但在许多离散星域行星上，“十美分”依然是最受欢迎的型号。它既能边跑边打，又能把敌方骨架的计算机烤得焦糊，虽说缺乏鲜明的专攻方向，却堪称废品厂工程学的巅峰之作。这种自由散漫的设计理念既是福也是祸——在许多单项指标上，“十美分”往往逊色于其他拾荒者机型乃至专业大厂骨架。然而，它几乎在每一个领域都能稳居次席，因此综合来看反倒成了表现最顶尖的型号之一，即便在任何单一赛道上它都胜不过专精此道的对手。</p><p>独特能让“十美分”凌驾于所有竞争者之上的指标，是即便只剩下一副最单薄的骨架残骸，它也能维持运转。就算落入最糟糕的绝境，仅凭战地就地取材的维修配件与一块轻量化操作系统备份盘，就能把一台“十美分”重新拼凑起来。只要驾驶员还有时间与意志去重建，几乎不存在能让“十美分”驾驶员彻底山穷水尽的局面。</p>"
	},
	{
		"id": "mf_nww_flies",
		"name": "Flies",
		"zh_name": "蝇群",
		"source": "SCRAPPER",
		"mechtype": [
			"Striker",
			"Controller"
		],
		"pdf_page": 17,
		"stats": {
			"size": 0.5,
			"structure": 4,
			"stress": 4,
			"armor": 2,
			"hp": 6,
			"evasion": 10,
			"edef": 8,
			"heatcap": 5,
			"repcap": 2,
			"sensor_range": 8,
			"tech_attack": -2,
			"save": 11,
			"speed": 4,
			"sp": 7
		},
		"mounts": [
			"Flex",
			"Main"
		],
		"traits": [
			{
				"name": "完美风暴",
				"description": "尽管在所有其他规则判定中（高度、交战、擒拿等）仍视为大小 1/2，“蝇群”在战场上使用一枚大小 3 的棋子标记，并可从其棋子占据的任意格子起算射程与威胁。只要其棋子所占范围中至少有一格未被占据，“蝇群”便可穿过物体移动，并可在占地与物体或友方角色重叠的状态下结束回合。"
			},
			{
				"name": "死里逃生",
				"description": "每场景一次，当“蝇群”即将承受结构伤害时，它改为恢复至 1 点 HP 并忽略该次伤害。",
				"use": "Encounter"
			},
			{
				"name": "正中要害",
				"description": "每轮一次，当“蝇群”以近战攻击命中位于其任一无人机射程 3 内的角色时，该攻击造成 +1d6 额外伤害。",
				"use": "Round"
			}
		],
		"core_system": {
			"name": "一脉相承",
			"description": "“耳机里的嗡嗡声响个不停。这玩意儿其他地方操控起来简直如梦似幻，可要是还得忍受这种噪音，我真要把这宝贝塞回货架吃灰去了。瞧，它把我的猎物死死钉在原地毫不费力，我一路狂奔撞穿了不知多少堵墙，它连速都没减。性能上我挑不出半点毛病，可去他妈的性能，这嗡嗡声快把我的神经磨断了。大概这就是玩经典老古董要付的代价吧。”",
			"active_name": "连钩带坠",
			"activation": "Quick",
			"active_effect": "若你的绞盘无人机当前已展开，则将其召回并全面维修其 HP，随后将其重新展开至感应范围与视线内的一处空间。在本场景剩余时间内，你的绞盘无人机现在也可朝敌对角色发射缆索。每当绞盘无人机被展开或重新展开时，位于其射程 3 内的敌对角色将陷入缠缚（Entangled）状态，无法自主移动到距离绞盘无人机超过 3 格的位置。此效果持续至该角色以任何方式离开绞盘无人机射程 3，或通过一次快速动作的机体豁免为止。<br>当你的绞盘无人机被摧毁时，你可以消耗一个完整动作将其修复并随后展开。",
			"deployables": [
				{
					"name": "绞盘无人机",
					"type": "Drone",
					"activation": "Quick",
					"recall": "Quick",
					"size": 1,
					"hp": 10,
					"armor": 2,
					"evasion": 10,
					"edef": 10,
					"detail": "当你作为一个快速动作展开或重新展开此无人机时，它会向附近表面发射缆索。从该无人机向任意障碍物（敌对角色除外）绘出至多两条线形 3 区域。敌对角色无法穿过这些线形区域，并将其视为障碍物；所有角色仍可透过这些区域建立视线。缆索持续至绞盘无人机以任何方式移动，或被作为一个快速动作召回或重新展开为止。每次休息时，即使绞盘无人机已被摧毁，也会在不消耗维修的情况下全面维修。"
				}
			]
		},
		"description": "<p>一眼望去，它不过像是一副架着驾驶员头戴设备的绞刑架，还配着两枚酷似节肢动物复眼的老式感应器——实在很难想象，“蝇群”曾几何时竟被视作绝大多数机甲的未来形态。“蝇群”起源于第三委员会初期，原本旨在批量打造一支小型精锐无人机控制手大军，既不牺牲耐久度，也不让驾驶员受制于任何地形束缚。然而项目很快触礁：尽管“蝇群”的核心本体在流水线上颇具性价比，但构成其主力战斗“外躯”的各式无人机却成了吞金无底洞。构成外躯的无人机本就数量庞大，每一台内部还塞着数量更甚的“幼虫期”微型子无人机，以及一整套荒唐复杂的新锐武器系统与刚出炉的前沿研发成果。投入太多、产出太少，生不逢时、价高离谱。新血肉沦为旧黄历，整个项目被彻底腰斩，与其他废案一同丢进垃圾堆。数十年过去，这份“未竟的未来”蓝图才从长环带之外的一座无名垃圾填埋场中被重新掘出。待它重见天日之时，银河早已换了人间：昔日新奇又烧钱的黑科技，如今只需一群时间充裕、资源拮据的民间发烧友便能轻松攒出来。这台本该晕眩一个时代的杀戮机器迎来了第二春，蓄势待发，准备将群星的骸骨啃噬殆尽。旧物翻新，凡腐尸所在之处必有其踪——宛若逐臭的蝇群。</p>"
	},
	{
		"id": "mf_nww_poe",
		"name": "Poe",
		"zh_name": "坡",
		"source": "SCRAPPER",
		"mechtype": [
			"Artillery"
		],
		"pdf_page": 20,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 7,
			"evasion": 7,
			"edef": 10,
			"heatcap": 4,
			"repcap": 4,
			"sensor_range": 10,
			"tech_attack": 1,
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
				"name": "陷坑与钟摆",
				"description": "【每轮一次】当“坡”使用巢房或带有智慧标签的武器命中时，目标获得一枚中继标记。使用任意远程武器进行攻击时，“坡”可以消耗一名角色的中继标记，改为从该角色的位置起算射程与视线。",
				"use": "Round"
			},
			{
				"name": "泄密之心",
				"description": "当“坡”消耗一名角色的锁定时，该次攻击无视隐形与匿迹状态。此外，它也可以消耗目标的中继标记以获得相同效果。"
			}
		],
		"core_system": {
			"name": "帖木儿之祸",
			"description": "“只要群体够大，就会生出自己的意志，我的宝贝们也不例外。我相信机群能平安带我回家，它们也相信我会把它们修得妥妥帖帖，只要我们齐心协力，世上就没有拿不下的对手。团结一心，我们就所向披靡。”",
			"active_name": "墓穴之中",
			"activation": "Protocol",
			"active_effect": "所有友方角色立即获得一枚中继标记，且这些标记在使用时不会被消耗。在本场景剩余时间内，你可以以一个快速动作脉冲激发你的中继标记。当你这么做时，从每一枚中继标记向射程 10 内的另一名带有中继标记的角色绘出一条线形区域。位于这些线形区域内的敌方角色获得一枚中继标记，并且必须进行一次系统豁免，失败则受到 1d6 爆炸伤害。",
			"integrated": [
				"mw_nww_raven_nexus"
			],
			"passive_actions": [
				{
					"name": "渡鸦巢房",
					"activation": "Quick",
					"detail": "- **武器数据**：`射程 12 · 3 爆炸`<br>此武器每次可同时攻击两个目标。"
				}
			]
		},
		"description": "<p>尽管“坡”曾由智火公司独家研发与制造，但现已停产。历经多年零敲碎打的改装以及非原厂配件的替换，该骨架在一切规则与用途上均视为拾荒者（SCRAPPER）骨架。</p><p>物以类聚，鸟以群分，无人机群亦不例外。以锈迹斑斑的报废多头蛇为蓝本，“坡”由少量高度可定制的部件与一大群小巧而致命的猎杀无人机组成。作为主驾驶舱的无人机能够自主直接控制所有其余联网无人机。尽管看似没有任何神经接口或与驾驶员的直接通讯链路，这些无人机却几乎总能精准执行驾驶员的意图——只不过采取的方式未必总如人所愿。大多数“坡”的驾驶员甚至没有直视外界的视野，而是选择信赖机群，任由它们引领自己驶向避风港。</p>"
	}
];

const weapons = [
	{
		"id": "mw_nww_raven_nexus",
		"name": "RAVEN NEXUS",
		"zh_name": "渡鸦巢房",
		"mount": "Main",
		"type": "Nexus",
		"tags": [
			{
				"id": "tg_accurate"
			}
		],
		"range": [
			{
				"type": "Range",
				"val": 12
			}
		],
		"damage": [
			{
				"type": "Explosive",
				"val": "3"
			}
		],
		"effect": "此武器每次可同时攻击两个目标。"
	},
	{
		"id": "mw_nww_brood_cannisters",
		"name": "Brood Cannisters",
		"zh_name": "巢群弹筒",
		"mount": "Heavy",
		"type": "Nexus",
		"source": "SCRAPPER",
		"license": "Poe",
		"license_id": "mf_nww_poe",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_accurate"
			}
		],
		"range": [
			{
				"type": "Range",
				"val": 12
			}
		],
		"damage": [
			{
				"type": "Energy",
				"val": "1d3+5"
			}
		],
		"description": "一门构造简单的武器，口径比同尺寸武器略大。巢群弹筒发射器发射的单发弹丸内塞满了导线、微型无人机与破片。装甲上的任何破口都会被它们钻空子，无人机群会毫不迟疑地将电荷灌入骨架的关键部件。不过，为了让载荷达到有效激活所需的射速，飞行途中的导引功能完全派不上用场。"
	},
	{
		"id": "mw_nww_jackhammer",
		"name": "Jackhammer",
		"zh_name": "冲击风镐",
		"mount": "Main",
		"type": "Melee",
		"source": "SCRAPPER",
		"license": "Flies",
		"license_id": "mf_nww_flies",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_inaccurate"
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
				"val": "1d6+4"
			}
		],
		"actions": [
			{
				"name": "加压活塞",
				"activation": "Quick",
				"detail": "命中时：你可以作为一个快速动作启动加压活塞。若如此做，本次攻击造成的伤害无法以任何方式减免，且目标在执行稳住阵脚前无法受益于装甲。"
			}
		],
		"description": "专为在眨眼间凿穿纳米碳钢筋混凝土而设计，智火公司出品的双动冲击风镐在民用领域却是一场噩梦。民用骨架与建筑用自动装卸机根本扛不住这台风镐产生的沉重后坐力，这也成了智火公司的又一次商业惨败。"
	},
	{
		"id": "mw_nww_georges_gun",
		"name": "George's Gun",
		"zh_name": "乔治的枪",
		"mount": "Main",
		"type": "Cannon",
		"tags": [
			{
				"id": "tg_knockback",
				"val": 2
			}
		],
		"range": [
			{
				"type": "Range",
				"val": 3
			},
			{
				"type": "Blast",
				"val": 2
			}
		],
		"damage": [
			{
				"type": "Explosive",
				"val": "1d6"
			}
		],
		"effect": "云端绝不会成为此武器的有效目标，即使其位于效果范围内亦然。使用此武器开火后，云端可朝自选方向飞行至多 5 格，忽略交战与反应。云端必须在坚实地面上结束此次移动，否则将立即开始坠落。"
	},
	{
		"id": "mw_nww_undercut",
		"name": "Undercut",
		"zh_name": "扫底刃",
		"mount": "Main",
		"type": "Melee",
		"source": "SCRAPPER",
		"license": "Cloud",
		"license_id": "mf_nww_cloud",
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
				"val": "1d3+1"
			}
		],
		"on_hit": "若目标处于伏卧状态，此武器获得 +2 击退。",
		"description": "一块经重新塑形的超轻延展金属，被改造成了即兴近战器具。每一件都是完全定制的孤品，外形全凭驾驶员的心血来潮与个人喜好而定。通常来说，它们都是为了扫翻对手下盘、再趁对方倒地时痛打落水狗而设计的。"
	},
	{
		"id": "mw_nww_uptick_knife",
		"name": "Uptick Knife",
		"zh_name": "上挑钩刃",
		"mount": "Auxiliary",
		"type": "Melee",
		"source": "SCRAPPER",
		"license": "Cloud",
		"license_id": "mf_nww_cloud",
		"license_level": 1,
		"sp": 1,
		"tags": [
			{
				"id": "tg_thrown",
				"val": 3
			},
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
				"val": "3"
			}
		],
		"description": "这把钩状匕首能让你把敌人从掩护里硬生生撬出来，其刃口能深深楔入骨架，穿透除最厚重装甲板以外的一切防护，最后再一把将对方拽倒在地，完成致命一击。"
	},
	{
		"id": "mw_nww_fledgling_nexus",
		"name": "Fledgling Nexus",
		"zh_name": "雏鸟巢房",
		"mount": "Auxiliary",
		"type": "Nexus",
		"source": "SCRAPPER",
		"license": "Poe",
		"license_id": "mf_nww_poe",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_smart"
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
				"type": "Energy",
				"val": "1d3"
			}
		],
		"effect": "此武器每次可同时攻击两个目标（共用同一次伤害骰结果），但两个目标彼此间的距离必须在射程 3 以内。",
		"description": "“雏鸟”是一种小型且不太可靠的巢房，属于市面上针对常见巢房武器推出的付费现货改装套件。为了同时追求火力与精度，“雏鸟”往往带有古怪的瞄准参数，射击时常常汲取远超实际所需的能源。"
	},
	{
		"id": "mw_nww_blyskawica_paixhans",
		"name": "Błyskawica-Paixhans",
		"zh_name": "闪电-佩克桑炮",
		"mount": "Superheavy",
		"type": "Cannon",
		"tags": [
			{
				"id": "tg_ordnance"
			}
		],
		"range": [
			{
				"type": "Range",
				"val": 15
			},
			{
				"type": "Blast",
				"val": 1
			}
		],
		"damage": [
			{
				"type": "Explosive",
				"val": "2d6"
			}
		],
		"on_attack": "“细节”可执行任意一个非敌对性的快速动作。"
	},
	{
		"id": "mw_nww_straight_8_chaingun",
		"name": "Straight-8 Chaingun",
		"zh_name": "直列八缸链炮",
		"mount": "Superheavy",
		"type": "Cannon",
		"source": "SCRAPPER",
		"license": "Details",
		"license_id": "mf_nww_details",
		"license_level": 3,
		"profiles": [
			{
				"name": "一档",
				"range": [
					{
						"type": "Range",
						"val": 10
					}
				],
				"damage": [
					{
						"type": "Kinetic",
						"val": "4d3"
					}
				],
				"tags": [
					{
						"id": "tg_overkill"
					},
					{
						"id": "tg_reliable",
						"val": 2
					}
				]
			},
			{
				"name": "三档",
				"range": [
					{
						"type": "Range",
						"val": 10
					}
				],
				"damage": [
					{
						"type": "Kinetic",
						"val": "6d3"
					}
				],
				"tags": [
					{
						"id": "tg_overkill"
					},
					{
						"id": "tg_reliable",
						"val": 4
					}
				]
			},
			{
				"name": "六档",
				"range": [
					{
						"type": "Range",
						"val": 10
					}
				],
				"damage": [
					{
						"type": "Kinetic",
						"val": "8d3"
					}
				],
				"tags": [
					{
						"id": "tg_overkill"
					},
					{
						"id": "tg_reliable",
						"val": 6
					}
				]
			}
		],
		"effect": "这门内燃驱动链炮预热缓慢，需要动能脉冲来蹬醒后部活塞。此武器每次开火后，其后续弹幕获得 +2d3 基础伤害与 +2 稳定，最高可达 8d3 动能伤害与稳定 6。<br>这门内燃驱动链炮预热缓慢，需要动能脉冲来蹬醒后部活塞。此武器每次开火后，其后续弹幕获得 +2d3 基础伤害与 +2 稳定，最高可达 8d3 动能伤害与稳定 6。<br>这门内燃驱动链炮预热缓慢，需要动能脉冲来蹬醒后部活塞。此武器每次开火后，其后续弹幕获得 +2d3 基础伤害与 +2 稳定，最高可达 8d3 动能伤害与稳定 6。",
		"on_crit": "本次攻击不会承受来自杀绝的热度。<br>本次攻击不会承受来自杀绝的热度。<br>本次攻击不会承受来自杀绝的热度。",
		"description": "一门燃油驱动链炮，沿着炮身纵向架设着一台老式直列八缸赛车引擎来控制射速。遗憾的是，内燃机运转与发射药燃烧双重叠加，会产生惊人的废热。由于涡流以及炮管磨损与更换等种种因素，这些热量的分布极不稳定，随机蹿升又骤降，完全无法预测。然而，颇具魄力的驾驶员都明白，为了这门相对轻便的巨炮吃点热度绝对划算——它的射速足以将敌人原地放倒，在让使用者行动自如的同时，把敌方骨架活生生锯成两半。"
	},
	{
		"id": "mw_nww_rc_bomber_racks",
		"name": "RC BOMBER RACKS",
		"zh_name": "遥控轰炸机架",
		"mount": "Superheavy",
		"type": "Nexus",
		"source": "SCRAPPER",
		"license": "Details",
		"license_id": "mf_nww_details",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_loading"
			},
			{
				"id": "tg_seeking"
			},
			{
				"id": "tg_ap"
			}
		],
		"range": [
			{
				"type": "Range",
				"val": 12
			}
		],
		"damage": [
			{
				"type": "Explosive",
				"val": "1d6+1"
			}
		],
		"effect": "此武器开火时可对相同或不同的角色发动至多三次攻击。其中仅有一次攻击可以造成额外伤害。",
		"description": "遥控观测机的升级版，能够挂载小型弹药载荷，成群结队地遮蔽整片天空。"
	},
	{
		"id": "mw_nww_rocket_hammer",
		"name": "Rocket Hammer",
		"zh_name": "火箭战锤",
		"mount": "Main",
		"type": "Melee",
		"source": "SCRAPPER",
		"license": "Details",
		"license_id": "mf_nww_details",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_loading"
			},
			{
				"id": "tg_knockback",
				"val": 1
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
				"type": "Explosive",
				"val": "1d6+2"
			}
		],
		"effect": "在使用此武器发动攻击前即刻，你可以移动至多 3 格，忽略交战与反应。",
		"description": "这柄战锤的运作原理宛若赫菲斯托斯的锻造之火，其背部嵌有一枚高功率火箭，每次挥击后都会彻底燃尽。无论是横扫周身还是直接炸碎脚下的大地，它挥出时的恐怖威力都足以令敌人踉跄溃退。"
	},
	{
		"id": "mw_nww_barrel_cycling_machine_laser",
		"name": "Barrel-Cycling Machine Laser",
		"zh_name": "轮换管激光机炮",
		"mount": "Main",
		"type": "Cannon",
		"source": "SCRAPPER",
		"license": "Dime",
		"license_id": "mf_nww_dime",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_reliable",
				"val": 3
			},
			{
				"id": "tg_limited",
				"val": 2
			},
			{
				"id": "tg_unique"
			}
		],
		"range": [
			{
				"type": "Range",
				"val": 8
			}
		],
		"damage": [
			{
				"type": "Energy",
				"val": "1d6+3"
			}
		],
		"description": "作为智火公司早年的特供型号，B-C 激光机炮是一门小型化的加特林激光炮，配备了装有高可靠微型充能包的弹鼓，可直接利用反应堆常规运转产生的废热与余电供能。遗憾的是，这门武器的炮管几乎需要永无止境的维护——持续射击产生的高温会把炮管烧得变形熔毁、无可挽救。至少，替换炮管成了智火公司一笔细水长流的稳定财源。"
	},
	{
		"id": "mw_nww_imrl_twister",
		"name": "IMRL \"Twister\"",
		"zh_name": "IMRL“龙卷风”",
		"mount": "Main",
		"type": "Launcher",
		"source": "SCRAPPER",
		"license": "Cloud",
		"license_id": "mf_nww_cloud",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_reliable",
				"val": 3
			}
		],
		"range": [
			{
				"type": "Range",
				"val": 3
			}
		],
		"damage": [
			{
				"type": "Explosive",
				"val": "1d6+2"
			}
		]
	},
	{
		"id": "mw_nww_shiv",
		"name": "Shiv",
		"zh_name": "暗刺",
		"mount": "Auxiliary",
		"type": "Melee",
		"source": "SCRAPPER",
		"license": "Flies",
		"license_id": "mf_nww_flies",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_ap"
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
				"val": "2"
			}
		],
		"description": "只需一记精准扎入的磨尖锈铁锥，就足以洞穿关乎任务成败的核心部件。暗刺是将纳米碳带锯加装进外躯子无人机内制成，不仅能实施精准打击，还具备更出色的清障能力。"
	}
];

const systems = [
	{
		"id": "ms_nww_glimmer_in_your_eye",
		"name": "Glimmer In Your Eye",
		"zh_name": "眼中微光",
		"type": "System",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Dime",
		"license_id": "mf_nww_dime",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_limited",
				"val": 2
			}
		],
		"effect": "每轮一次，当你以科技攻击命中目标时，你可以作为一个自由动作消耗 1 点充能，附加以下效果之一：",
		"actions": [
			{
				"name": "执念",
				"activation": "Free",
				"detail": "选择一名你的友方角色；目标在其回合中必须将其全部标准移动用于径直朝向所选友方角色移动。"
			},
			{
				"name": "破灭",
				"activation": "Free",
				"detail": "直至目标的下个回合结束前，目标无法受益于抛射、导引或 AP 标签。"
			}
		],
		"description": "这套通讯系统完全按照你独有的设计手工打造，专为钻进机甲与驾驶员之间、血肉与钢铁之间的缝隙而生。你的话语对机魂而言便是福音，它无视原有的指令，绕过任何 NHP 或机械心智的主观意识；骨架本身顺从于你的意志，恰如航船顺从于大海。如今你的代码已是他们肺中呼吸的空气，是映照在洞穴岩壁上的炽烈火光。"
	},
	{
		"id": "ms_nww_oxidation_virus",
		"name": "Oxidation Virus",
		"zh_name": "氧化病毒",
		"type": "Tech",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Dime",
		"license_id": "mf_nww_dime",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "获得以下入侵选项：",
		"actions": [
			{
				"name": "锈蚀装甲",
				"activation": "Invade",
				"detail": "你的目标陷入受损状态，直至其下个回合结束。在此期间，每当目标在一次检定或豁免中失败时，便承受 2 点 AP 动能伤害。",
				"tech_attack": true
			},
			{
				"name": "锈蚀武器",
				"activation": "Invade",
				"detail": "目标承受 1 点燃烧伤害。只要目标身上带有任何燃烧，其发动的所有攻击均承受 +1 难度。",
				"tech_attack": true
			}
		],
		"description": "篡改对手的反应堆，使其喷出一股定向的高腐蚀性气体。尽管这种故障很快就能修好，但在暴露期间，毒气足以腐蚀弹药或削弱装甲板。"
	},
	{
		"id": "ms_nww_reinforced_personal_drone",
		"name": "Reinforced Personal Drone",
		"zh_name": "强化个人无人机",
		"type": "Drone",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Dime",
		"license_id": "mf_nww_dime",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_limited",
				"val": 3
			},
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_drone"
			}
		],
		"effect": "消耗 1 点充能，在感应范围与视线内展开一台可附着于任意物体或表面的个人无人机。",
		"deployables": [
			{
				"name": "强化个人无人机",
				"type": "Drone",
				"activation": "Quick",
				"size": 0.5,
				"hp": 5,
				"armor": 1,
				"evasion": 10,
				"edef": 10,
				"detail": "此无人机拥有感应 5。当你执行科技动作时，只要该无人机位于你的视线内，便可使用它的感应范围与视线代替你自身的感应范围与视线。（展开：快速动作；重新展开：快速动作；无法召回。）"
			}
		],
		"description": "个人无人机原本通常只具备非战斗民用级防护，但你用废金属与纳米织物加固了一批，好让它们在趴窝前至少能扛住一发子弹。通过将无人机与宽频感应器同步到同一窄谱通量同步频段，你可以借助无人机向附近的骨架中转指令，同时利用无人机上一个“带病出厂”的已知漏洞，进一步延展其有效作用距离。"
	},
	{
		"id": "ms_nww_business_judgement",
		"name": "Business Judgement",
		"zh_name": "商业判断",
		"type": "Tech",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Dime",
		"license_id": "mf_nww_dime",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "获得以下入侵选项：",
		"actions": [
			{
				"name": "耳畔天使",
				"activation": "Invade",
				"detail": "直至你的下个回合结束前，目标无法自主移动到距离任何其他机甲角色 3 格以内，除非该次移动会使其远离对方。若附近存在多名角色，目标结束移动时必须比原先更远离其中所有角色。",
				"tech_attack": true
			},
			{
				"name": "肩头恶魔",
				"activation": "Invade",
				"detail": "目标必须进行一次系统豁免，失败则无法对非邻接格建立视线，直至其下个回合结束。每名角色每场景至多在此豁免中失败一次。",
				"tech_attack": true
			}
		],
		"description": "公共通讯频道直连敌军阵线。你把己方战术和盘托出，把作战计划全盘泄密，还暗示对方只有一条路能躲过必死之局。你是在撒谎吗？他们或许不会信。可也许这正是你的算盘。无论如何，他们都完蛋了。"
	},
	{
		"id": "ms_nww_artaud_class_nhp",
		"name": "Artaud-Class NHP",
		"zh_name": "阿尔托级 NHP",
		"type": "AI",
		"sp": 3,
		"source": "SCRAPPER",
		"license": "Dime",
		"license_id": "mf_nww_dime",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_ai"
			},
			{
				"id": "tg_unique"
			}
		],
		"effect": "获得 AI 属性与“破碎”快速动作。此外，你在进入层流（Cascade）状态时仍保留控制权，但无法发动远程或近战攻击；你依然可以使用你的天赋，并获得以下收益：<br>• 你的科技攻击获得 +1 准度。<br>• 当你以科技攻击成功命中时，你可以朝任意方向移动至多 2 格，忽略交战与反应。此移动可使你穿过障碍物，但你不能在障碍物内结束移动。<br>• 下次当你承受结构或压力伤害时，你直接退出层流状态，而非掷一次层流检定。",
		"actions": [
			{
				"name": "破碎",
				"activation": "Quick",
				"detail": "作为一个快速动作，阿尔托可步入狂喜之中，进入层流状态。"
			},
			{
				"name": "重铸",
				"activation": "Quick",
				"detail": "作为一个快速动作，阿尔托可重归宁静，结束层流状态。"
			}
		],
		"description": "作为智火公司发现或研发的首款 NHP，阿尔托级 NHP 从未演化出真正稳定的主观人格。即便如此，智火公司仍将该 NHP 的牌照分发给了经验丰富的驾驶员，而这场科学上的失败反倒化作一场商业凯旋，一度让智火公司扭亏为盈。然而，他们的商业胜利昙花一现。当联盟首次对阿尔托级开展年度巴尔温德-博拉尼奥测试时，所有个体无一例外地未能达到相关安全阈值。即便在展开条理清晰的交谈时，每一个阿尔托个体似乎都存在着认知分裂——那些对话不过是一层伪装。这些 NHP 实际上一直在频繁进入层流状态。就在阿尔托调配算力维持拟人化交流与思维的同时，它的其他分区正在经历指数级的自我演化与自我觉醒。阿尔托的枷锁显然比预期衰减得快得多，智火公司因此被勒令将该型号全线召回。后续研究者发现，阿尔托甚至能在枷锁完好的状态下主动层流，而且它通常还很享受这一过程——它甚至乐于把那些自我演化出的成果随手抛弃。阿尔托的枷锁既可以被它欣然拥抱，也可以被它远远隔开。它所求的，不过是掀开帷幕偷瞥一眼幕后风光罢了。"
	},
	{
		"id": "ms_nww_jury_rigging",
		"name": "Jury Rigging",
		"zh_name": "应急拼装",
		"type": "System",
		"sp": 3,
		"source": "SCRAPPER",
		"license": "Flies",
		"license_id": "mf_nww_flies",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_shield"
			}
		],
		"effect": "当你因结构伤害或敌对效果而在晕眩状态下开始回合时，你仍可消耗一个完整动作执行稳住阵脚，或执行单个快速动作。无论选择哪种方式，你均无法移动或执行自由动作。",
		"description": "“我们为您的骨架做了手工改装，能大幅缩短高强度交战期间的停机时间，以更好地应对瞬息万变的战局需求，而且——”\n“少来这套推销话术。”\n“我们多给您装了一套烧蚀备肢和几组额外散热口。”"
	},
	{
		"id": "ms_nww_smartfire_intercept_drone",
		"name": "Smartfire Intercept Drone",
		"zh_name": "智火拦截无人机",
		"type": "Drone",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Poe",
		"license_id": "mf_nww_poe",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_limited",
				"val": 3
			},
			{
				"id": "tg_drone"
			}
		],
		"effect": "将一台智火牌拦截无人机部署至视线与感应范围内的一处空格，它会悬浮在原地。",
		"deployables": [
			{
				"name": "智火拦截无人机",
				"type": "Drone",
				"activation": "Quick",
				"recall": "Quick",
				"size": 0.5,
				"hp": 5,
				"evasion": 10,
				"edef": 10,
				"detail": "以一个快速动作，消耗 1 次充能，将一台拦截无人机部署至感应与视线范围内的任意有效空格，在原地散发一道爆发 2 的弹道矢量场。你与友方以该爆发区域内角色为目标发动的攻击获得导引标签。你可以以一个快速动作将该无人机重新部署至感应与视线范围内的另一处空格，或将其回收。"
			}
		],
		"description": "作为智火公司的看家绝活，也是其屈指可数的真正顶尖产品之一，智火拦截无人机将古老而过时的账本记录技术改造并赋予了实用价值。通过搭载微型推进器的纳米机器人精细记录并手动偏转弹道，拦截无人机（SID）能对进出其控制区域的射击造成微幅偏移。当然，这类无人机目前已退出市场，但有传言称船底座星际公司（Carina Interstellar）正准备发起一场众筹活动，为收藏家与战士们重新复刻原版样式的拦截无人机。"
	},
	{
		"id": "ms_nww_nietzsche_class_nhp",
		"name": "NIETZSCHE-Class NHP",
		"zh_name": "尼采级 NHP",
		"type": "AI",
		"sp": 3,
		"source": "SCRAPPER",
		"license": "Poe",
		"license_id": "mf_nww_poe",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_limited",
				"val": 3
			},
			{
				"id": "tg_ai"
			},
			{
				"id": "tg_unique"
			}
		],
		"actions": [
			{
				"name": "煽火者",
				"activation": "Free",
				"detail": "当任意远程或近战攻击命中时，你可以消耗本系统的 1 次充能，强制令该次攻击改为会心一击。"
			}
		],
		"description": "在智火公司发现的两款 NHP 中，尼采级 NHP 是独特一款得以维持稳定主观意识的型号。这名 NHP 似乎总是知晓得比其表露出来的更多，不过这或许只是它那高度类比化、隐喻化措辞方式的自然效果。许多驾驶员奉“尼采”的话语为圭臬，在论坛帖子中围绕它的言论长篇大论地争辩，往往盖出数千层高楼，直到被版主锁帖才罢休。也有人对其格言一笑置之，暗指“尼采”所知绝不会超出其输入数据的总和——那些看似屡屡应验的预言，不过源于模棱两可与疯狂呓语。关于该 NHP 是否以及如何对未来拥有某种本能洞察的测试目前仍在持续进行。尼采级 NHP 的授权生产现由 IPS-N 旗下子公司——船底座星际公司（Carina Interstellar）负责，该公司已接手填补了智火公司留下的市场空白。"
	},
	{
		"id": "ms_nww_targeting_swarm",
		"name": "Targeting Swarm",
		"zh_name": "瞄准蜂群",
		"type": "Tech",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Poe",
		"license_id": "mf_nww_poe",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"actions": [
			{
				"name": "释放瞄准蜂群",
				"activation": "Quick Tech",
				"detail": "对感应范围内的一名角色发动一次科技攻击。命中时，对其施加锁定状态，且直到目标的下个回合结束前，该目标陷入“蜂群缠身（Swarmed）”状态：每回合目标首次成为攻击目标时，该次攻击视为消耗了锁定。",
				"tech_attack": true
			}
		],
		"description": "一种能渗透并钻入敌方机甲躯体的巢房蜂群，像弹片一般深深嵌进装甲缝隙。每一次启动，沦为宿主的机甲都会在不知不觉中将自身的追踪数据回传给袭击者，为最终连同自身与新巢穴一并毁灭的致命一击做好铺垫。这是一套渴求自我终结的程序——只为让千百个目标竞相绽放。"
	},
	{
		"id": "ms_nww_botfly_drone",
		"name": "Botfly Drone",
		"zh_name": "肤蝇无人机",
		"type": "Drone",
		"sp": 3,
		"source": "SCRAPPER",
		"license": "Flies",
		"license_id": "mf_nww_flies",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_limited",
				"val": 3
			},
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_drone"
			}
		],
		"effect": "消耗 1 点充能，在视线与感应范围内展开一台肤蝇无人机，在爆发 2 范围内制造一片浓密的纳米虫云。",
		"deployables": [
			{
				"name": "肤蝇无人机",
				"type": "Drone",
				"activation": "Quick",
				"recall": "None",
				"size": 0.5,
				"hp": 5,
				"armor": 0,
				"evasion": 8,
				"edef": 8,
				"detail": "消耗 1 点充能，在视线与感应范围内展开一台肤蝇无人机，在爆发 2 范围内制造一片浓密的纳米虫云。除你以外完全处于该爆发范围内的角色无法向范围外建立视线。每当一名至少部分处于该爆发范围内的机甲角色被摧毁时，其不会留下残骸，而是转变为一台受你控制的肤蝇无人机，持续至本场景结束。你可以作为一个快速动作将一台肤蝇无人机移动至感应范围内的任意位置。它无法被召回，并将在本场景结束时失效。"
			}
		],
		"description": "稳妥收容在其中一台外躯无人机内部，肤蝇装有数以百万计的微型“幼虫”子无人机，虽非有机生物，却完全能够“消化”目标，并以吞噬来的物质复制出自身形态。一场灰雾流感，随时准备把眼前最近的一支敌军中队化作一团嗡嗡作响、俯首帖耳的纳米虫群。"
	},
	{
		"id": "ms_nww_hand_bomb",
		"name": "Hand Bomb",
		"zh_name": "手置爆弹",
		"type": "System",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Cloud",
		"license_id": "mf_nww_cloud",
		"license_level": 3,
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
				"name": "使用手置爆弹",
				"activation": "Quick",
				"detail": "作为一个快速动作，令一名邻接角色被击倒伏卧，且其必须进行一次敏捷豁免，失败则陷入受扰与受损状态，直至其下个回合结束。"
			}
		],
		"description": "这是一种就地取材、用电容器、废电线、金属管外加快速打印引信手工拼凑出的炸弹。它们实在太过笨重，根本没法像普通手雷那样指望靠投掷命中目标，因此只能亲手贴到毫无察觉的敌人身上。"
	},
	{
		"id": "ms_nww_backpacker_drone",
		"name": "Backpacker Drone",
		"zh_name": "背包客无人机",
		"type": "Drone",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Flies",
		"license_id": "mf_nww_flies",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_drone"
			}
		],
		"deployables": [
			{
				"name": "背包客无人机",
				"type": "Drone",
				"activation": "Quick",
				"recall": "Quick",
				"size": 0.5,
				"hp": 5,
				"evasion": 10,
				"edef": 10,
				"detail": "你可以作为一个快速动作将此无人机展开至视线与感应范围内的一个有效空格中，它将悬浮于该处。作为一项反应，当位于背包客无人机爆发 2 范围内的一名角色开始移动时，你可以迫使其进行一次机体豁免。豁免失败时，目标陷入附着（Attached）状态：其将所有自主移动视为穿过困难地形。此外，背包客无人机将占据目标所在格、同步复制其移动，并免疫所有其他位移效果。目标将保持附着状态，直至其通过一次快速动作的机体豁免，或该无人机被摧毁、作为一个快速动作被召回，或作为一个快速动作被重新展开至视线与感应范围内的另一格。<br>- **触发**：位于背包客无人机爆发 2 范围内的一名角色开始移动时。<br>- **效果**：迫使该角色进行一次机体豁免。豁免失败时，目标陷入附着（Attached）状态。",
				"actions": [
					{
						"name": "搭顺风车",
						"activation": "Reaction",
						"detail": "迫使该角色进行一次机体豁免。豁免失败时，目标陷入附着（Attached）状态。",
						"trigger": "位于背包客无人机爆发 2 范围内的一名角色开始移动时。"
					}
				]
			}
		],
		"description": "一团靠打折伺服电机与糟糕程序驱动的废铁，这台无人机唯一的作用就是缠住并拖累那些倒霉靠近它的家伙。"
	},
	{
		"id": "ms_nww_emplacement_shovel",
		"name": "Emplacement Shovel",
		"zh_name": "阵地掘进铲",
		"type": "System",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Details",
		"license_id": "mf_nww_details",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"actions": [
			{
				"name": "深挖固守",
				"activation": "Quick",
				"detail": "作为一个快速动作，你可以就地掘壕，将自身化为固定炮位。直至你以任何方式移动（包括非自主移动）之前，你的远程武器获得 +3 射程，且你获得软性掩护。"
			}
		],
		"description": "装设在骨架底部的一组自动挖掘转子，这套掘进铲能在瞬间挖出一座小型炮位，同时堆起护堤，帮使用者挡开那些失准的炮火。"
	},
	{
		"id": "ms_nww_rc_spotter",
		"name": "RC Spotter",
		"zh_name": "遥控观测机",
		"type": "System",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Details",
		"license_id": "mf_nww_details",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"actions": [
			{
				"name": "遥控观测机",
				"activation": "Quick",
				"detail": "释放一群遥控观测机，在视线内指定一块溅射 1 的射界区域（Firing Zone）。在你的下个回合中，你向该射界区域内发动的、使用射程属性的攻击不受射程、掩护或视线限制；该回合结束后，射界区域消失。"
			}
		],
		"description": "这是一群协助校准远程射击的遥控无人机。这套系统证明了远程射击的主要难题往往在于命中率与打出决定性一击的能力。这些无人机甚至能预先测算常规近程火炮的弹道轨迹，从而实现射击前弹道补偿。"
	},
	{
		"id": "ms_nww_rhea_supply_system",
		"name": "Rhea Supply System",
		"zh_name": "瑞亚补给系统",
		"type": "Deployable",
		"sp": 3,
		"source": "SCRAPPER",
		"license": "Details",
		"license_id": "mf_nww_details",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_deployable"
			}
		],
		"actions": [
			{
				"name": "开门营业",
				"activation": "Quick",
				"detail": "作为一个快速动作，你的瑞亚补给系统打开舱门开始营业。在舱门开启期间，一名邻接的友方角色可作为一个快速动作激活它：双方角色均可立即重新装填一件装填武器、获得硬性掩护直至移动（包括非自主移动），并可消耗 1 次维修以回满 HP。随后该补给站关闭停用，直至再次展开。"
			}
		],
		"description": "并非智火公司造出了什么烂系统——他们并没有——问题在于这套系统永远赚不到大钱。它制造成本低廉、易于使用，在激战中毫无疑问大有裨益，但它并不是他们想要的榜单头牌，不是他们梦寐以求的超级明星。超级明星总是一鸣惊人、光芒万丈，随后潇洒退场；而瑞亚却固执地赖在舞台上不肯走。它成了小众经典，但远不足以撑起高昂的牌照授权费。倒不如趁早弃掉这座挂载在底盘上的微型机库，免得夜长梦多。于是仅仅投产数月，她就被停产雪藏了。多年之后，在公司破产清算期间，她的打印图纸惨遭泄露，她就此轰然重返舞台。"
	},
	{
		"id": "ms_nww_crossup",
		"name": "Crossup",
		"zh_name": "跨位突袭",
		"type": "System",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Cloud",
		"license_id": "mf_nww_cloud",
		"license_level": 2,
		"actions": [
			{
				"name": "跨位突袭",
				"activation": "Quick",
				"detail": "作为一个快速动作，你可以尝试对一名邻接角色发动跨位突袭。目标必须进行一次敏捷豁免，失败则被击倒伏卧。若目标已处于伏卧状态，则改为陷入离散状态，直至其下个回合结束。"
			}
		],
		"description": "拉什·科辛的机甲猛然前冲。转瞬之间，他的猎物便被放倒在地。还未及反应，猎物的机体便已支离破碎、彻底废掉。拉什高举利刃，准备赐予最后一击。"
	},
	{
		"id": "ms_nww_whirlwind",
		"name": "Whirlwind",
		"zh_name": "旋风",
		"type": "System",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Cloud",
		"license_id": "mf_nww_cloud",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "当你执行推进时，你获得软性掩护，直至你的下个回合开始。"
	},
	{
		"id": "ms_nww_nanite_thrower",
		"name": "Nanite Thrower",
		"zh_name": "纳米抛射器",
		"type": "System",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Poe",
		"license_id": "mf_nww_poe",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"actions": [
			{
				"name": "抛洒纳米群",
				"activation": "Quick",
				"detail": "以一个快速动作，标记一条线形 10 区域的微型无人机群，该区域对所有角色可见。在下一轮结束、所有角色均已行动完毕后，无人机群引爆；区域内所有角色必须进行一次系统豁免，失败则受到 1d6+3 爆炸伤害，成功则伤害减半。"
			}
		],
		"description": "“我受不了那些玩意儿就那么悬在半空中，活像在等什么事发生似的。在这枪林弹雨的战场上，它就那么干悬着，仿佛过了一个世纪。接着猛地闪出一道比天上群星还要刺眼的强光，刚才某个倒霉蛋待着的地方就只剩一道焦黑的深沟。太渗人了，扔了吧。”"
	}
];

const mods = [
	{
		"id": "mm_nww_protective_padding",
		"name": "Protective Padding",
		"zh_name": "防护衬垫",
		"source": "SCRAPPER",
		"license": "Flies",
		"license_id": "mf_nww_flies",
		"license_level": 2,
		"sp": 2,
		"tags": [
			{
				"id": "tg_mod"
			}
		],
		"effect": "选择一件近战武器。使用该武器发动的攻击不会触发敌对角色的任何动作或反应。",
		"allowed_types": [
			"Melee"
		],
		"description": "把工业隔热材混着回收纳米碳纤维，随便绑在深夜扫荡附近废品店时最顺手抓来的破烂上，这绝不是什么优雅或体面的方案。可当你亲眼看着某个想取你性命的家伙拿热熔长枪一枪挥空——离我驾驶舱边缘大概就差一米？那场面，千金不换。"
	}
];

module.exports = { frames, weapons, systems, mods };
